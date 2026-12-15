const $=s=>document.querySelector(s)
const symbols=[
'<circle cx="16" cy="16" r="13" fill="#ffb584" stroke="none"/><g stroke="#582618"><circle cx="16" cy="16" r="5"/><path d="M7 16a9 9 0 019-9m0 18a9 9 0 009-9"/></g><ellipse rx="21" ry="5" cx="16" cy="16" transform="rotate(-27 16 16)" stroke-width="1"/><circle cx="16" cy="16" r="1.5" fill="#0d0e16"/>',
'<circle cx="16" cy="16" r="13" fill="#242338"/><path d="M8 11h16M6 16h20M8 21h16" stroke-width="1.9"/><circle cx="28" cy="4" r="1.6" fill="currentColor"/>',
'<path d="m4 23 10-17 13 9-10 12Z" stroke-dasharray="2 2"/><g fill="#28273e"><circle cx="4" cy="23" r="3"/><circle cx="14" cy="6" r="4"/><circle cx="27" cy="15" r="3.5"/><circle cx="17" cy="27" r="2"/></g>',
'<circle cx="16" cy="16" r="13" fill="#242338"/><path stroke-width="2.1" d="M9 19v-5m5 9V8m5 13V11m5 6v-3"/><path d="M4 3l2 2m-6 4 2 1m24 17 2 2"/>'
]
document.querySelectorAll('nav a').forEach((a,i)=>{
 const text=a.textContent
 a.innerHTML='<svg viewBox="-4 -4 40 40" aria-hidden="true">'+symbols[i]+'</svg><span>'+text+'</span>'
})
const paper=[['#ff6742','#381113'],['#b29aff','#211344'],['#ffcb51','#262012'],['#a4d5ec','#15214a'],['#f794b8','#431330'],['#ddea64','#13342a'],['#154937','#e7fa9a'],['#393895','#fff1ce'],['#29262c','#ffdaae']]
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function sleeve(r){
 const [bg,ink]=paper[r.colour]
 return '<span class="sleeve" aria-hidden="true" style="background-color:'+bg+';color:'+ink+'"><span class="imprint"><span>◉　TGA　/　'+escape((r.classification||'DJ').split(' & ')[0])+'</span> Nº '+r.number+'</span><span class="celestial" style="background-image:url(../../../../public/celestial/H'+String(r.object).padStart(3,'0')+'.webp)"></span><span class="print-name" style="font-size:'+Math.min(14,176/r.artist.length)+'cqw">'+escape(r.artist)+'</span><span class="imprint"><span>'+escape(r.caption)+'</span>'+(/^\d{4}$/.test(r.code)?r.code:'DJ SET')+'</span></span>'
}
const form=$('form')
let all=[],list=[],index=0
function tile(row,search){
 const b=document.createElement('button')
 b.title=row.set
 b.setAttribute('aria-label',row.set)
 b.innerHTML=sleeve(row)+(search?escape(row.set):'')
 b.onclick=()=>{
  if(search){$('dialog').close();list=all;form.reset();$('#filters span').textContent='Filters'}
  show(list.indexOf(row))
  window.scrollTo(0,0)
 }
 return b
}
function show(i){
 $('section').hidden=!list.length;
 if(!list.length){$('#shelf').textContent='No matches. Try another filter.';return}
 index=(i+list.length)%list.length
 const r=list[index], h=$('h1')
 h.className=r.artist.length>13?'long':''
 h.innerHTML=escape(r.artist).replace(/ ft (.+)$/i,'<em>ft. $1</em>')
 const pos=r.set.toLowerCase().indexOf(r.artist.toLowerCase())
 $('#venue').textContent=r.number==='045'?'Beyond Festival · Cappadocia':pos<0?r.caption:(r.set.slice(0,pos)+r.set.slice(pos+r.artist.length)).replace(/^[\s|@:-]+|[\s|@:-]+$/g,'')||r.caption
 $('#genre').textContent=[r.classification,r.secondaryGenre].filter(Boolean).join(' · ')
 $('.space').style.setProperty('--glow',['#fc8757','#ad8bff','#ffbf67','#87affc','#f899ce','#95d2ac','#63cbad','#9f8afe','#ffaa78'][r.colour])
 $('#record').innerHTML='<div class="turntable"><span class="vinyl"><span style="background-color:'+paper[r.colour][0]+'"></span></span>'+sleeve(r)+'</div>'
 $('#play').href=[r.soundcloud,r.youtube].find(url=>url?.startsWith('https://')) || '#'
 $('#shelf').replaceChildren(...Array.from({length:Math.min(15,list.length-1)},(_,k)=>tile(list[(index+k+1)%list.length])))
}
function filter(){
 const rules=Array.from(new FormData(form)).filter(([,v])=>v)
 list=all.filter(r=>rules.every(([k,v])=>r[k]===v||(k==='classification'&&r.secondaryGenre===v)))
 $('#filters span').textContent=rules.length?'Filters · '+rules.length:'Filters'
 show(0)
}
function search(){
 const term=$('input').value.trim().toLowerCase()
 $('#results').replaceChildren(...all.filter(r=>r.set.toLowerCase().includes(term)).slice(0,6).map(r=>tile(r,true)))
}
async function start(){
 const [rows,prints]=await Promise.all(['sets','../../../../src/lib/pressings'].map(k=>fetch(k+'.json').then(r=>r.json())))
 const first=['045','121','030','077','136','102','001','002','003','004','005']
 const rank=r=>first.includes(r.number)?first.indexOf(r.number):11+Number(r.number)
 all=rows.map(r=>({...r,...prints[r.id]})).sort((a,b)=>rank(a)-rank(b))
 list=all
 for(const s of form.querySelectorAll('select')){
  s.add(new Option(s.ariaLabel,''))
  for(const v of [...new Set(all.flatMap(r=>s.name==='classification'?[r[s.name],r.secondaryGenre]:[r[s.name]]).filter(Boolean))].sort()) s.add(new Option(v,v))
 }
 form.onchange=filter;form.onreset=()=>{if(list!==all)queueMicrotask(filter)}
 $('#filters').onclick=()=>{$('#filters').setAttribute('aria-expanded',String(form.hidden));form.hidden=!form.hidden}
 $('#search').onclick=()=>{$('dialog').showModal();search()}
 $('input').oninput=search
 $('#shuffle').onclick=()=>show(index+1+Math.floor(Math.random()*(list.length-1)))
 show(0)
}
start()
