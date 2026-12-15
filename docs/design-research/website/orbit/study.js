const $=s=>document.querySelector(s)
const paper=[['#fdf652','#343014'],['#f9b972','#341b0b'],['#f57565','#381113'],['#34a8c3','#082230'],['#278674','#020605'],['#296216','#fffbe4'],['#761878','#ffe9fd'],['#2d0f6d','#fff1ce'],['#0d1012','#ffdaae']]
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function sleeve(r){
 const [bg,ink]=paper[r.colour]
 const imprint=(left,right)=>'<span class="imprint" style="font-size:'+Math.min(3,140/(left.length+right.length+2))+'cqw"><span>'+escape(left)+'</span><span>'+escape(right)+'</span></span>'
 const size=r.artist.length>20?Math.min(9.5,280/r.artist.length):Math.min(14,176/r.artist.length)
 return '<span class="sleeve" aria-hidden="true" style="background-color:'+bg+';color:'+ink+'">'+imprint([r.mood,r.intensity].filter(Boolean).join(' / '),r.classification||'')+'<span class="celestial" style="background-image:url(../../../../public/celestial/'+r.object+'.webp)"></span><span class="print-name" style="font-size:'+size+'cqw">'+escape(r.artist)+'</span>'+imprint(r.caption,r.date==='9999'?'':r.date)+'</span>'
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
 $('.space').style.setProperty('--glow',paper[r.colour][0])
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
