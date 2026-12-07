/* A readable command reference. Larger official examples are evidence for the
   whole workflow, never attributed to a particular command. */
(function(){
'use strict';
const data=window.GUIDE_DATA, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const videos=new Set(['bolder','clarify','distill','adapt','colorize','typeset','quieter','layout']);
const visual=new Set(['typeset','layout','colorize','bolder','quieter','distill','animate','delight','overdrive','clarify','adapt','polish','harden','onboard']);
const reports=new Set(['critique','audit']);
let view='examples', active='critique', caseId=data.cases[0].id, state='with';
const oldAliases=new Set(data.commands.map(c=>c.id));
function url(){const hash=view==='commands'?'command/'+active:'example/'+caseId;history.replaceState(null,'','#'+hash);}
function setView(v,write=true){view=v;['examples','commands'].forEach(x=>{$('#'+x).hidden=x!==v;$('#tab-'+x).setAttribute('aria-selected',String(x===v));$('#tab-'+x).tabIndex=x===v?0:-1;});if(write)url();}
$$('.view-tabs button').forEach(b=>{b.onclick=()=>setView(b.id.slice(4));b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const target=e.key==='Home'?'examples':e.key==='End'?'commands':view==='commands'?'examples':'commands';setView(target);$('#tab-'+target).focus();};});
function openImage(src,title){$('#zoom-image').src=src;$('#zoom-image').alt=title;$('#zoom-title').textContent=title;$('#zoom').showModal();}
$('#zoom-close').onclick=()=>$('#zoom').close();
$('#zoom').addEventListener('click',e=>{if(e.target===$('#zoom'))$('#zoom').close();});
function renderCase(){
const c=data.cases.find(x=>x.id===caseId);$('#case-select').value=caseId;
$('#case-brief').textContent=c.brief;
$$('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===state)));
const side=$('#side-by-side').checked;
$('#case-pictures').classList.toggle('side',side);
const states=side?['without','with']:[state];
$('#case-pictures').innerHTML=states.map(s=>`<figure><figcaption><b>${s==='with'?'With':'Without'} Impeccable</b><span>Click picture to enlarge</span></figcaption><button class="image-open" data-image="${s}" aria-label="Enlarge ${esc(c.title)}, ${s} Impeccable"><img src="../media/${c.id}-${s}.webp" alt="Official gallery: ${esc(c.title)}, ${s} Impeccable, run 1"></button></figure>`).join('');
$$('[data-image]').forEach(b=>b.onclick=()=>openImage('../media/'+c.id+'-'+b.dataset.image+'.webp',c.title+' — '+b.dataset.image+' Impeccable'));
$('#case-notes').innerHTML=`<div><b>Without</b><p>${esc(c.before)}</p></div><div><b>With Impeccable</b><p>${esc(c.after)}</p></div><p class="takeaway">${esc(c.lesson)}</p><p><a href="${esc(c.source)}" target="_blank" rel="noopener">View original example</a></p>`;
if(view==='examples')url();
}
$('#case-select').innerHTML=data.cases.map(c=>`<option value="${c.id}">${esc(c.title)}</option>`).join('');
$('#case-select').onchange=e=>{caseId=e.target.value;renderCase();};
$$('[data-state]').forEach(b=>b.onclick=()=>{state=b.dataset.state;renderCase();});
$('#side-by-side').onchange=renderCase;
function renderList(){
const query=$('#command-search').value.trim().toLowerCase();
const filtered=data.commands.filter(c=>(c.id+' '+c.title+' '+c.problem+' '+c.does+' '+c.group).toLowerCase().includes(query));
const groups=[...new Set(filtered.map(c=>c.group))];
$('#command-list').innerHTML=filtered.length?groups.map(g=>`<p class="list-group">${esc(g)}</p>`+filtered.filter(c=>c.group===g).map(c=>`<button class="cmd-button" data-command="${c.id}" aria-current="${c.id===active}"><span>${esc(c.title)}</span><code>${c.id}</code></button>`).join('')).join(''):'<p class="no-results">No match. Try “phone”, “text” or “slow”.</p>';
$('#command-select').innerHTML=filtered.length?groups.map(g=>`<optgroup label="${esc(g)}">`+filtered.filter(c=>c.group===g).map(c=>`<option value="${c.id}">${esc(c.title)} · ${c.id}</option>`).join('')+'</optgroup>').join(''):'<option value="">No match — try another word</option>';
$('#command-select').disabled=!filtered.length;
if(filtered.some(c=>c.id===active))$('#command-select').value=active;
$$('[data-command]').forEach(b=>b.onclick=()=>selectCommand(b.dataset.command));
}
function selectCommand(id,write=true){
const c=data.commands.find(x=>x.id===id);if(!c)return;active=id;
const raw='/impeccable '+c.request;
const effect=reports.has(id)?'Only reports · does not edit your app':['init','document','extract','shape'].includes(id)?'Saves context, a plan or shared parts':'Changes your page when you run it';
$('#command-detail').innerHTML=`<h2>${esc(c.title)}</h2><p class="command-id">/impeccable ${c.id==='impeccable'?'…':c.id}</p><span class="result-tag">${effect}</span><p class="command-summary">${esc(c.problem)}</p><div class="does"><b>What it does</b><p>${esc(c.does)}</p></div><div class="request-box"><label for="request-text" class="request-label">Copy this to your coding AI. Change the page name to yours.</label><textarea id="request-text" spellcheck="false">${esc(raw)}</textarea><div class="request-actions"><button id="copy-request">Copy request</button><span id="copy-status" role="status">Editable example for Jaserie</span></div></div><p class="tip"><b>Use it well.</b> ${esc(c.tip)}</p><div class="next-links"><a href="https://impeccable.style/${id==='impeccable'?'docs':'docs/'+id}" target="_blank" rel="noopener">Read the official ${esc(id)} guide</a><button id="next-command">Then try: ${esc(c.next)}</button></div>${visual.has(id)?`<details class="demo"><summary>Optional: see the small homepage demo</summary><p>This is the official sample card, not a full website redesign. Some changes are subtle.</p><div class="mini-pair"><figure><figcaption>Before</figcaption><img src="../media/before.webp" alt="Homepage demo before any command" loading="lazy"></figure><figure><figcaption>After ${esc(id)}</figcaption><img src="../media/${id}.webp" alt="Homepage demo after ${esc(id)}" loading="lazy"></figure></div>${videos.has(id)?`<video controls playsinline preload="none" poster="../media/${id}.webp"><source src="../media/${id}.webm" type="video/webm"><source src="../media/${id}.mp4" type="video/mp4"></video>`:''}</details>`:''}`;
$('#copy-request').onclick=async()=>{const text=$('#request-text').value;try{await navigator.clipboard.writeText(text);$('#copy-status').textContent='Copied. Paste it into your coding AI.';}catch(e){$('#request-text').focus();$('#request-text').select();$('#copy-status').textContent='Text selected. Copy it from this box.';}};
$('#next-command').onclick=()=>selectCommand(c.next);
renderList();if(write&&view==='commands')url();
}
$('#command-search').oninput=()=>{renderList();const opts=[...$('#command-select').options];if(innerWidth<681&&opts.length&&opts[0].value&&!opts.some(o=>o.value===active))selectCommand(opts[0].value);};
$('#command-select').onchange=e=>selectCommand(e.target.value);
$('#start-design').onclick=()=>{setView('commands');selectCommand('impeccable');$('#tab-commands').scrollIntoView({block:'start',behavior:'smooth'});};
function route(){const parts=location.hash.slice(1).split('/');if(parts[0]==='command'&&oldAliases.has(parts[1])){active=parts[1];view='commands';}else if(parts[0]==='example'&&data.cases.some(c=>c.id===parts[1])){caseId=parts[1];view='examples';}else if(oldAliases.has(parts[0])){active=parts[0];view='commands';}setView(view,false);renderCase();selectCommand(active,false);url();}
window.addEventListener('hashchange',route);route();
})();
