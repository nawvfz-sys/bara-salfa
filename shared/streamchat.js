/* قراءة شات البث المباشر (Twitch وKick) لصفحة «مع الشات». قراءة بس، ما نرسل شي للشات.
   StreamChat.open({twitch,kick,onMsg,onState})   أي وحدة منهم أو الثنتين مع بعض
     onMsg({u,n,x,p})   u رقم المشاهد الثابت (t:123 أو k:55)، n اسمه، x الرسالة، p المنصة
     onState({twitch,kick})  كل وحدة: "" مو مستخدمة | wait | on | no_channel | not_ready | down
   StreamChat.close()
   StreamChat.slug(نص)  يطلع اسم القناة من رابط أو @اسم
   Twitch: المتصفح يتصل بشات Twitch مباشرة كزائر (بدون حساب). Kick: عن طريق سيرفرنا kick/worker.js
   للتجربة: ?tirc=ws://… و?kws=ws://… يغيرون عناوين السيرفرات */
(()=>{
  const Q=new URLSearchParams(location.search),local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const TW=local&&Q.get("tirc")||"wss://irc-ws.chat.twitch.tv:443",KW=local&&Q.get("kws")||"wss://estraha-chat.estraha.workers.dev";
  let gen=0,socks=[],O=null,S={twitch:"",kick:""},timers=[];
  const set=(k,v)=>{if(S[k]===v)return;S={...S,[k]:v};try{O&&O.onState&&O.onState(S)}catch(e){console.error(e)}};
  const emit=m=>{m.x=String(m.x||"").replace(/[\u{E0000}-\u{E007F}\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFE0F]/gu,"").replace(/\s+/g," ").trim().slice(0,300);if(m.x&&m.u&&O)try{O.onMsg(m)}catch(e){console.error(e)}};
  const untag=s=>s.replace(/\\(.)/g,(_,c)=>({s:" ",":":";",n:" ",r:" "}[c]||c));

  // اتصال يرجع لحاله لو انقطع، وكل مرة ينتظر أكثر (2 ثانية لين 30)
  function keep(url,k,hook){
    const g=gen;let fails=0,dead=0;
    (function go(){
      if(g!==gen||dead)return;let ws;
      try{ws=new WebSocket(url)}catch(e){set(k,"down");return}
      socks.push(ws);let last=Date.now(),beat;
      const again=()=>{clearInterval(beat);socks=socks.filter(x=>x!==ws);if(g!==gen||dead)return;fails++;set(k,fails>2?"down":"wait");timers.push(setTimeout(go,Math.min(30000,2000*2**Math.min(fails-1,4))))};
      const api={send:s=>ws.readyState===1&&ws.send(s),up(){fails=0;set(k,"on")},stop(v){dead=1;clearInterval(beat);set(k,v);ws.close()},again(){ws.close()}};
      ws.onopen=()=>{last=Date.now();hook.open(api);beat=setInterval(()=>{if(Date.now()-last>90000)return ws.close();hook.ping(api)},30000)};
      ws.onmessage=e=>{if(g!==gen)return;last=Date.now();hook.msg(String(e.data),api)};
      ws.onclose=again;ws.onerror=()=>{};
    })();
  }
  function twitch(ch){
    set("twitch","wait");
    keep(TW,"twitch",{
      open(a){a.send("CAP REQ :twitch.tv/tags twitch.tv/commands");a.send("NICK justinfan"+(10000+Math.floor(Math.random()*80000)));a.send("JOIN #"+ch);
        // Twitch ما يرد بشي لو القناة مو موجودة
        a.t=setTimeout(()=>{if(S.twitch!=="on"&&!a.got)a.stop("no_channel")},9000);timers.push(a.t)},
      ping:a=>a.send("PING :x"),
      msg(d,a){for(const l of d.split("\r\n")){
        if(l.startsWith("PING")){a.send("PONG"+l.slice(4));continue}
        const m=l.match(/^(?:@(\S+) )?:(\S+) (\S+)(?: (.*))?$/);if(!m)continue;
        if(m[3]==="ROOMSTATE"){a.got=1;clearTimeout(a.t);a.up()}
        else if(m[3]==="RECONNECT")a.again();
        else if(m[3]==="PRIVMSG"){
          const t={};(m[1]||"").split(";").forEach(s=>{const i=s.indexOf("=");if(i>0)t[s.slice(0,i)]=s.slice(i+1)});
          const login=m[2].split("!")[0],i=(m[4]||"").indexOf(" :");if(i<0)continue;
          let x=m[4].slice(i+2);const me=x.match(/^\u0001ACTION (.*)\u0001$/);if(me)x=me[1];
          emit({u:"t:"+(t["user-id"]||login),n:untag(t["display-name"]||"").trim()||login,l:login,x,p:"twitch"});
        }}}
    });
  }
  function kick(ch){
    set("kick","wait");
    keep(KW.replace(/\/$/,"")+"/kick/ws?c="+encodeURIComponent(ch),"kick",{
      open(){},ping:a=>a.send('{"t":"ping"}'),
      msg(d,a){let m;try{m=JSON.parse(d)}catch(e){return}
        if(m.t==="on")a.up();
        else if(m.t==="err"){if(m.e==="kick_down")set("kick","down");else a.stop(m.e)}
        else if(m.t==="m")emit({u:"k:"+m.u,n:m.n,l:String(m.n).toLowerCase(),x:m.x,p:"kick"})}
    });
  }
  window.StreamChat={
    get state(){return S},
    open(o){this.close();O=o;const t=this.slug(o.twitch),k=this.slug(o.kick);if(t)twitch(t);if(k)kick(k)},
    close(){gen++;timers.forEach(clearTimeout);timers=[];socks.forEach(w=>{try{w.close()}catch(e){}});socks=[];O=null;S={twitch:"",kick:""}},
    slug(s){s=String(s||"").trim().toLowerCase();const m=s.match(/(?:twitch\.tv|kick\.com)\/(?:popout\/)?([a-z0-9_-]+)/);return(m?m[1]:s.replace(/^@/,"")).replace(/[^a-z0-9_-]/g,"")},
  };
})();
