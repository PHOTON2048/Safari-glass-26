const defaults={enabled:true,blur:18,shine:55,motion:true};
const $=id=>document.getElementById(id);
function paint(s){$('enabled').checked=s.enabled;$('blur').value=s.blur;$('shine').value=s.shine;$('motion').checked=s.motion;$('blurValue').textContent=s.blur+' px';$('shineValue').textContent=s.shine+'%';}
chrome.storage.sync.get(defaults,paint);
$('blur').addEventListener('input',e=>$('blurValue').textContent=e.target.value+' px');
$('shine').addEventListener('input',e=>$('shineValue').textContent=e.target.value+'%');
$('save').addEventListener('click',()=>{const s={enabled:$('enabled').checked,blur:+$('blur').value,shine:+$('shine').value,motion:$('motion').checked};chrome.storage.sync.set(s,()=>{$('save').textContent='Сохранено ✓';setTimeout(()=>$('save').textContent='Сохранить настройки',1200);});});