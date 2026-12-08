
(()=>{
'use strict';

const OWNER='mdsomratff3-svg';
const REPO='somrat-font-library';
const BRANCH='main';

const RAW=`https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/`;
const API=`https://api.github.com/repos/${OWNER}/${REPO}/git/trees/${BRANCH}?recursive=1`;
const PAGE=12;

const $=id=>document.getElementById(id);

let fonts=[];
let filtered=[];
let category='all';
let query='';
let page=1;
let selected=null;

const fav=new Set(JSON.parse(localStorage.getItem('somrat-font-favorites')||'[]'));
const cache=new Map();

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({
'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

function title(path){
const filename=path.split('/').pop();
return filename
.replace(/\.(ttf|otf|woff2?)$/i,'')
.replace(/[_-]+/g,' ');
}

function cat(path){
const c=(path.split('/')[1]||'').toLowerCase();
return ['bangla','english','calligraphy','stylish'].includes(c)?c:'other';
}

function family(f){
return 'sf_'+f.id.replace(/[^a-z0-9]/gi,'_');
}

function url(path){
return RAW+path.split('/').map(encodeURIComponent).join('/');
}

async function face(f){
if(!cache.has(f.id)){
cache.set(f.id,(async()=>{
try{
const font=new FontFace(family(f),`url("${f.url}")`);
await font.load();
document.fonts.add(font);
return true;
}catch(e){
console.error('Font loading error:',f.name,e);
return false;
}
})());
}
return cache.get(f.id);
}

async function load(){
try{
const response=await fetch(API,{
headers:{'Accept':'application/vnd.github+json'}
});

if(!response.ok){
throw new Error('GitHub API error: '+response.status);
}

const data=await response.json();

if(!Array.isArray(data.tree)){
throw new Error('GitHub repository tree পাওয়া যায়নি');
}

const seen=new Set();

fonts=data.tree
.filter(item=>
item.type==='blob' &&
/^fonts\/.+\.(ttf|otf|woff2?)$/i.test(item.path)
)
.filter(item=>{
if(seen.has(item.sha))return false;
seen.add(item.sha);
return true;
})
.map(item=>{
const category=cat(item.path);

return {
id:item.sha,
name:title(item.path),
file:item.path,
url:url(item.path),
category,
language:category==='bangla'?'Bangla':
category==='english'?'English':'Mixed',
format:item.path.split('.').pop().toUpperCase(),
size:item.size||0,
license:'Check the original font licence before commercial use.'
};
});

if($('fontCount')){
$('fontCount').textContent=fonts.length.toLocaleString();
}

filter();

}catch(error){
console.error(error);

if($('grid')){
$('grid').innerHTML=
`<p class="loading">ফন্ট লোড করা যায়নি: ${esc(error.message)}। একটু পরে আবার চেষ্টা করো।</p>`;
}

if($('count')){
$('count').textContent='Catalogue unavailable';
}
}
}

function filter(){
const q=query.toLowerCase();

filtered=fonts.filter(f=>
(category==='all' ||
(category==='saved'?fav.has(f.id):f.category===category)) &&
[f.name,f.language,f.category,f.format,f.file]
.join(' ')
.toLowerCase()
.includes(q)
);

if($('sort')?.value==='newest'){
filtered.reverse();
}else{
filtered.sort((a,b)=>a.name.localeCompare(b.name));
}

page=1;
render();
}

function render(){
const shown=filtered.slice(0,page*PAGE);

if($('count')){
$('count').textContent=`${filtered.length} fonts found`;
}

if($('empty')){
$('empty').hidden=filtered.length!==0;
}

if(!$('grid'))return;

$('grid').innerHTML=shown.map(f=>`
<article class="font-card" data-id="${esc(f.id)}" tabindex="0">
<div class="card-top">
<span class="tag">${esc(f.category)}</span>
<button class="save ${fav.has(f.id)?'saved':''}" data-save="${esc(f.id)}">
${fav.has(f.id)?'♥':'♡'}
</button>
</div>
<div class="sample" id="s-${esc(f.id)}">
${f.language==='Bangla'?'বাংলা অক্ষর':'Aa Bb Cc 123'}
</div>
<h3>${esc(f.name)}</h3>
<div class="sub">
<span>${esc(f.language)}</span>
<span>${esc(f.format)}</span>
</div>
<div class="card-foot">
<span>${(f.size/1024).toFixed(1)} KB</span>
<b>VIEW DETAILS ↗</b>
</div>
</article>
`).join('');

if($('more')){
$('more').hidden=shown.length>=filtered.length;
}

document.querySelectorAll('.font-card').forEach(el=>{
const f=filtered.find(x=>x.id===el.dataset.id);
if(!f)return;

face(f).then(ok=>{
if(ok){
const sample=$('s-'+f.id);
if(sample)sample.style.fontFamily=family(f);
}
});

el.onclick=e=>{
if(!e.target.closest('[data-save]'))details(f);
};

el.onkeydown=e=>{
if(e.key==='Enter')details(f);
};
});

document.querySelectorAll('[data-save]').forEach(button=>{
button.onclick=e=>{
e.stopPropagation();

const id=button.dataset.save;

if(fav.has(id)){
fav.delete(id);
}else{
fav.add(id);
}

localStorage.setItem(
'somrat-font-favorites',
JSON.stringify([...fav])
);

render();
};
});
}

async function details(f){
selected=f;

if($('detailName'))$('detailName').textContent=f.name;

if($('meta')){
$('meta').innerHTML=[
f.language,
f.category,
f.format,
(f.size/1024).toFixed(1)+' KB'
].map(x=>`<span>${esc(x)}</span>`).join('');
}

if($('detailPreview')){
$('detailPreview').textContent=
f.language==='Bangla'?'বাংলা ভাষার সৌন্দর্য।':'Beautiful typography.';
}

if($('description')){
$('description').textContent='Preview this typeface before downloading.';
}

if($('license')){
$('license').textContent='Licence: '+f.license;
}

if($('download')){
$('download').href=f.url;
$('download').download=f.name+'.'+f.format.toLowerCase();
}

const loaded=await face(f);

if(loaded && $('detailPreview')){
$('detailPreview').style.fontFamily=family(f);
}

if($('details'))$('details').showModal();
}

function use(f){
selected=f;

if($('selectedName')){
$('selectedName').textContent=f.name;
}

if($('previewText')){
$('previewText').value=
f.language==='Bangla'?'বাংলা ভাষার সৌন্দর্য।':'Beautiful typography.';
}

face(f).then(ok=>{
if($('previewText')){
$('previewText').style.fontFamily=ok?family(f):'inherit';
}

if($('previewNote')){
$('previewNote').textContent=ok?
'Real font file loaded from GitHub.':
'Font preview could not be loaded.';
}
});

if($('preview')){
$('preview').scrollIntoView({behavior:'smooth'});
}
}

if($('filters')){
$('filters').onclick=e=>{
const button=e.target.closest('[data-cat]');
if(!button)return;

category=button.dataset.cat;

document.querySelectorAll('[data-cat]').forEach(item=>{
item.classList.toggle('active',item===button);
});

filter();
};
}

if($('search')){
$('search').oninput=e=>{
query=e.target.value;
filter();
};
}

if($('sort'))$('sort').onchange=filter;

if($('more')){
$('more').onclick=()=>{
page++;
render();
};
}

if($('clear')){
$('clear').onclick=()=>{
if($('search'))$('search').value='';
query='';
category='all';

document.querySelectorAll('[data-cat]').forEach(item=>{
item.classList.toggle('active',item.dataset.cat==='all');
});

filter();
};
}

if($('size')){
$('size').oninput=e=>{
if($('previewText')){
$('previewText').style.fontSize=e.target.value+'px';
}
if($('sizeLabel')){
$('sizeLabel').textContent=e.target.value+'px';
}
};
}

if($('align')){
$('align').onchange=e=>{
if($('previewText')){
$('previewText').style.textAlign=e.target.value;
}
};
}

if($('reset')){
$('reset').onclick=()=>{
if($('previewText')){
$('previewText').value='বাংলা ভাষার সৌন্দর্য। Beautiful typography.';
$('previewText').style.fontSize='42px';
$('previewText').style.textAlign='center';
}

if($('size'))$('size').value=42;
if($('sizeLabel'))$('sizeLabel').textContent='42px';
};
}

if($('close')){
$('close').onclick=()=>{
if($('details'))$('details').close();
};
}

if($('use')){
$('use').onclick=()=>{
const f=selected;
if($('details'))$('details').close();
if(f)use(f);
};
}

if($('copy')){
$('copy').onclick=async()=>{
if(!selected)return;

try{
await navigator.clipboard.writeText(selected.url);
$('copy').textContent='Copied!';
}catch(e){
$('copy').textContent='Copy unavailable';
}
};
}

if($('theme')){
$('theme').onclick=()=>{
document.body.classList.toggle('light');

localStorage.setItem(
'somrat-theme',
document.body.classList.contains('light')?'light':'dark'
);
};
}

if(localStorage.getItem('somrat-theme')==='light'){
document.body.classList.add('light');
}

if($('year')){
$('year').textContent=new Date().getFullYear();
}

load();

})();
