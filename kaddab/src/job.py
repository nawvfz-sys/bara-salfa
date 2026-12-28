import os,sys,time,subprocess as sp,urllib.request as U
T0=time.time();log=lambda *a:print(round(time.time()-T0),*a,flush=True)
os.makedirs('/tmp/k',exist_ok=True);os.chdir('/tmp');from huggingface_hub import snapshot_download,HfApi,hf_hub_url,get_hf_file_metadata
S=snapshot_download('microsoft/TRELLIS.2',repo_type='space',local_dir='/tmp/sp',ignore_patterns=['assets/*']);sys.path[:0]=['/tmp/sp','/tmp/k'];os.chdir('/tmp/sp')
os.environ.update(PYTORCH_CUDA_ALLOC_CONF='expandable_segments:True',ATTN_BACKEND='flash_attn',FLEX_GEMM_AUTOTUNE_CACHE_PATH='/tmp/sp/autotune_cache.json')
import torch,numpy as np;from PIL import Image
RAW=os.environ['RAW'];os.makedirs('/tmp/k',exist_ok=True);U.urlretrieve(RAW+'ext.py','/tmp/k/ext.py')
import importlib;importlib.invalidate_caches();from ext import Dino
from trellis2.modules import image_feature_extractor as fe
from trellis2.pipelines import rembg
fe.DinoV3FeatureExtractor=lambda **k:Dino()
rembg.BiRefNet=lambda **k:None
from trellis2.pipelines import Trellis2ImageTo3DPipeline as P
import o_voxel
p=P.from_pretrained('microsoft/TRELLIS.2-4B');p.low_vram=False;p.cuda();log('loaded')
api=HfApi();repo=os.environ['REPO'];api.create_repo(repo,private=True,exist_ok=True,repo_type='dataset');out=[]
for it in os.environ['ITEMS'].split(','):
    n,seed,res,dec,tex=(it.split(':')+['1','1024_cascade','60000','2048'][len(it.split(':'))-1:])[:5]
    try:
        U.urlretrieve(RAW+n+'.webp','/tmp/k/i.webp');im=p.preprocess_image(Image.open('/tmp/k/i.webp').convert('RGBA'))
        m=p.run(im,seed=int(seed),preprocess_image=False,pipeline_type=res)[0];m.simplify(16777216)
        g=o_voxel.postprocess.to_glb(vertices=m.vertices,faces=m.faces,attr_volume=m.attrs,coords=m.coords,attr_layout=p.pbr_attr_layout,grid_size=round(1/m.voxel_size),aabb=[[-.5]*3,[.5]*3],decimation_target=int(dec),texture_size=int(tex),remesh=True,remesh_band=1,remesh_project=0,use_tqdm=False)
        f=f'{n}_{seed}.glb';g.export('/tmp/k/'+f,extension_webp=True);api.upload_file(path_or_fileobj='/tmp/k/'+f,path_in_repo=f,repo_id=repo,repo_type='dataset')
        md=get_hf_file_metadata(hf_hub_url(repo,f,repo_type='dataset'),token=os.environ['HF_TOKEN']);log(n,os.path.getsize('/tmp/k/'+f));print('URL',f,md.location,flush=True)
    except Exception as e:
        import traceback;log('ERR',n,repr(e)[:300]);traceback.print_exc(limit=-3)
    torch.cuda.empty_cache()
log('end')
