const $=s=>document.querySelector(s);
const menu=$('#menu'),nav=$('nav');
function menuState(expand){
  menu.setAttribute('aria-expanded',expand);
  nav.classList.toggle('open',expand);
  $('#menu use').setAttribute('href',expand?'#cross':'#bars');
}
menu.onclick=()=>menuState(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus()}});
const links=[...nav.querySelectorAll('a')];
function activeLink(){
  const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=window.innerHeight*.3).pop()||links[0];
  links.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',activeLink,{passive:true});activeLink();
function syncTheme(){
  const dark=document.documentElement.classList.contains('dark');
  $('#theme').setAttribute('aria-pressed',dark);
  $('#theme use').setAttribute('href',dark?'#sun':'#moon');
  try{localStorage.setItem('colorMode',dark?'dark':'light')}catch{}
}
$('#theme').onclick=()=>{document.documentElement.classList.toggle('dark');syncTheme()};
syncTheme();
$('#copyEmail').onclick=async()=>{
  const a=$('.email a');
  try{await navigator.clipboard.writeText(a.textContent);$('#notice').textContent='Email address copied.'}
  catch{const r=document.createRange();r.selectNodeContents(a);getSelection().removeAllRanges();getSelection().addRange(r);$('#notice').textContent='Email selected. Use your device’s Copy command.'}
  setTimeout(()=>$('#notice').textContent='',4000);
};

const filters=[...document.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('article[data-type]')];
$('.filters').hidden=false;
function selectFilter(type){
  filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===type));
  projects.forEach(project=>project.hidden=type!=='all'&&!project.dataset.type.split(' ').includes(type));
}
filters.forEach(b=>b.onclick=()=>{
  selectFilter(b.dataset.filter);
  const count=projects.filter(p=>!p.hidden).length;
  $('#projectCount').textContent=count+' project'+(count===1?'':'s')+' shown for '+b.textContent;
  if(location.hash!=='#projects') history.replaceState(null,'','#projects');
});
function showLinkedProject(hash){
  const project=projects.find(p=>'#'+p.id===hash);
  if(!project)return;
  if(project.hidden)selectFilter('all');
  project.querySelector('details').open=true;
}
document.querySelectorAll('.quick a').forEach(a=>a.addEventListener('click',()=>showLinkedProject(a.hash)));
addEventListener('hashchange',()=>showLinkedProject(location.hash));
showLinkedProject(location.hash);

const range=$('#horizon');
function updateForecast(){
  const minutes=Number(range.value);
  const top=[],bottom=[],line=[];
  for(let i=0;i<=minutes;i++){
    const x=133+3.55*i;
    const y=50+.33*i+10*Math.sin(i/10);
    const width=Math.sqrt(i)*5;
    line.push([x,y]);top.push([x,y-width]);bottom.unshift([x,y+width]);
  }
  const [x,y]=line[line.length-1];
  $('#band').setAttribute('d','M'+top.concat(bottom).join('L')+'Z');
  $('#projection').setAttribute('d','M'+line.join('L'));
  $('#end').setAttribute('cx',x);
  $('#end').setAttribute('cy',y);
  $('output').textContent=minutes+' minutes';
  range.setAttribute('aria-valuetext',minutes+' minutes');
}
range.addEventListener('input',updateForecast);updateForecast();
