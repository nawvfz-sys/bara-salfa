import torch,timm,torch.nn.functional as F
class Dino:
    def __init__(s,pre=True):
        s.m=timm.create_model('vit_large_patch16_dinov3.lvd1689m',pretrained=pre,num_classes=0,dynamic_img_size=True).eval();s.image_size=512
        s.mean=torch.tensor([.485,.456,.406]).view(1,3,1,1);s.std=torch.tensor([.229,.224,.225]).view(1,3,1,1)
    def to(s,d):s.m.to(d);return s
    def cuda(s):return s.to('cuda')
    def cpu(s):return s.to('cpu')
    @torch.no_grad()
    def __call__(s,L):
        import numpy as np
        from PIL import Image
        p=next(s.m.parameters());x=torch.stack([torch.from_numpy(np.array(i.resize((s.image_size,)*2,Image.LANCZOS).convert('RGB')).astype('float32')/255).permute(2,0,1) for i in L]).to(p.device)
        x=((x-s.mean.to(p.device))/s.std.to(p.device)).to(p.dtype)
        x=s.m.patch_embed(x);x,rot=s.m._pos_embed(x)
        for b in s.m.blocks:x=b(x,rope=rot)
        return F.layer_norm(x,x.shape[-1:]).float()
