const projects = [
  {
    type:'Time-series forecasting', title:'Blood glucose forecasting',
    summary:'How much confidence should we place in a glucose forecast? I estimate a range of possible readings alongside each prediction.',
    detail:'I built transformer models that use continuous glucose monitor readings to forecast several time points ahead. The models account for differences in individual glucose histories.',
    focus:'I compared ways to estimate uncertainty, including deep ensembles, Monte Carlo dropout and evidential regression. I also used rolling and adaptive conformal calibration to adjust prediction intervals over time.',
    note:'I’m exploring how to estimate the probability of low glucose from a forecast. This work is for research use only.'
  },
  {
    type:'Graph learning', title:'Antimicrobial resistance',
    summary:'I study how patterns in bacterial genomes relate to antibiotic resistance and which genetic features may help explain a prediction.',
    detail:'My work on Bio-AI for OneHealth combines genomic data with graph neural networks to study antibiotic resistance.',
    focus:'I used model interpretation to examine which features contributed to predictions. The goal is to identify candidate biomarkers for further study.',
    note:'An association in a model does not establish a biological cause.'
  },
  {
    type:'Multimodal learning', title:'Alzheimer’s classification',
    summary:'I combined brain scans with genetic data to study how the two sources of information contribute to Alzheimer’s classification.',
    detail:'I used T1-weighted MRI scans and genetic variants from the Alzheimer’s Disease Neuroimaging Initiative. I fine-tuned a 3D ResNet to represent the scans and used an autoencoder to represent genetic data.',
    focus:'I compared combining the features for random forest and XGBoost classifiers with a gated model that learns how much weight to give each data source.',
    repo:'Multimodal-MRI-Genetic-Fusion-for-Early-Alzheimer-s-Detection'
  },
  {
    type:'Medical imaging', title:'Breast cancer classification',
    summary:'For my postgraduate dissertation, I compared ways to combine medical images for breast cancer classification.',
    detail:'I adapted convolutional neural networks pretrained on RadImageNet. I compared merging features extracted from images with combining predictions from individual models.',
    focus:'Dr. Kshipra Chauhan supervised the dissertation at Gujarat Technological University. I presented the work at CDBBI 2025.',
    repo:'Multimodal-Breast-Cancer-Classification-with-Medical-Based-Transfer-Learning'
  },
  {
    type:'Computer vision', title:'Legal documents and video',
    summary:'I built tools to extract text from legal PDFs and combine what a video shows with what its speakers say.',
    detail:'At Claw Legaltech, I automated text extraction from legal PDFs. For video, I combined text recognized in frames with information from the audio track.',
    focus:'The resulting summary brings on-screen text and spoken content together in a single account of the video.',
    repo:'PDF-Documents-Extraction-translation-Multimodal-Video-Summarization-Pipelines'
  }
];
const $=s=>document.querySelector(s);
const dialog=$('dialog');
projects.forEach((p,i)=>{
  const card=document.createElement('article');
  card.className='card';
  card.innerHTML='<div class="art" aria-hidden="true"><canvas></canvas></div><div class="cardbody"><div class="category">'+p.type+'</div><h3>'+p.title+'</h3><p>'+p.summary+'</p><button aria-haspopup="dialog" aria-label="Read about '+p.title+'">Project details</button></div>';
  card.querySelector('button').onclick=()=>{
    $('#content').innerHTML='<div class="category">'+p.type+'</div><h2 id="title">'+p.title+'</h2><p>'+p.detail+'</p><h3>'+['Estimating uncertainty','Interpreting the model','Combining data sources','Dissertation and presentation','Combined summary'][i]+'</h3><p>'+p.focus+'</p>'+(p.repo?'<a class="button primary" href="https://github.com/Sanket10j/'+p.repo+'"><svg><use href="#git"/></svg>View on GitHub</a>':'<p>'+p.note+'</p>');
    dialog.showModal();
    dialog.scrollTop=0;
  };
  $(i<3?'#featured':'#more').append(card);
});
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#showAll').onclick=function(){
  const expand=$('#more').hidden;
  $('#more').hidden=!expand;
  this.setAttribute('aria-expanded',expand);
  this.innerHTML=expand?'Show fewer <span>−</span>':'View all projects <span>+</span>';
  if(expand){
    $('#more button').focus({preventScroll:true});
    $('#more').scrollIntoView({block:'center'});
  }
};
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
$('#theme').onclick=()=>{document.documentElement.classList.toggle('dark');syncTheme();window.dispatchEvent(new Event('palette'))};
syncTheme();
$('#copyEmail').onclick=async()=>{
  const a=$('.email a');
  try{await navigator.clipboard.writeText(a.textContent);$('#notice').textContent='Email address copied.'}
  catch{const r=document.createRange();r.selectNodeContents(a);getSelection().removeAllRanges();getSelection().addRange(r);$('#notice').textContent='Email selected. Use your device’s Copy command.'}
  setTimeout(()=>$('#notice').textContent='',4000);
};
