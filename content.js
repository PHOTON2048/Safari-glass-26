(() => {
  const KEY='sg26-style';
  const defaults={enabled:true,blur:18,shine:55,motion:true};
  function apply(settings){
    let node=document.getElementById(KEY);
    if(!node){node=document.createElement('style');node.id=KEY;(document.head||document.documentElement).appendChild(node);}
    if(!settings.enabled){node.textContent='';document.documentElement.removeAttribute('data-sg26');return;}
    document.documentElement.setAttribute('data-sg26','on');
    const alpha=Math.max(0,Math.min(1,settings.shine/100));
    node.textContent=`
      :root{--sg26-blur:${settings.blur}px;--sg26-shine:${alpha};}
      @media (prefers-reduced-motion:no-preference){
        html[data-sg26="on"] body{scroll-behavior:smooth}
        html[data-sg26="on"] a,html[data-sg26="on"] button,html[data-sg26="on"] [role="button"]{
          transition:filter .22s ease,transform .22s ease,box-shadow .22s ease!important;
        }
        html[data-sg26="on"] a:active,html[data-sg26="on"] button:active,html[data-sg26="on"] [role="button"]:active{transform:scale(.985)}
      }
      html[data-sg26="on"] dialog,html[data-sg26="on"] [role="dialog"],
      html[data-sg26="on"] [role="menu"],html[data-sg26="on"] [role="listbox"]{
        backdrop-filter:blur(var(--sg26-blur)) saturate(1.35);
        -webkit-backdrop-filter:blur(var(--sg26-blur)) saturate(1.35);
        border:1px solid rgba(255,255,255,.28)!important;
        box-shadow:inset 0 1px rgba(255,255,255,calc(var(--sg26-shine)*.7)),0 12px 40px rgba(0,0,0,.16)!important;
      }
    `;
  }
  chrome.storage.sync.get(defaults,apply);
  chrome.storage.onChanged.addListener((changes,area)=>{if(area==='sync')chrome.storage.sync.get(defaults,apply);});
})();