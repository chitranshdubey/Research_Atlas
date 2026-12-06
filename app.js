// Research Atlas: data and behaviour.
// To add a paper, append an entry to the `papers` list (id, title, authors, first, year, topic, level, simple, why, url).
const papers = [
  { id:"alexnet", title:"ImageNet Classification with Deep Convolutional Neural Networks", authors:"Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton", first:"Krizhevsky, Alex", year:2012, topic:"Vision", level:"Beginner",
    simple:"A deep neural network won an image recognition contest by a huge margin and restarted the deep learning boom.",
    why:"It showed that big networks, lots of data and GPUs beat hand built methods.",
    url:"https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html" },
  { id:"dqn", title:"Playing Atari with Deep Reinforcement Learning", authors:"Volodymyr Mnih et al.", first:"Mnih, Volodymyr", year:2013, topic:"Learning", level:"Intermediate",
    simple:"One neural network learned to play several Atari games from screen pixels and scores alone.",
    why:"It kicked off modern deep reinforcement learning.", url:"https://arxiv.org/abs/1312.5602" },
  { id:"gan", title:"Generative Adversarial Networks", authors:"Ian Goodfellow et al.", first:"Goodfellow, Ian", year:2014, topic:"Vision", level:"Intermediate",
    simple:"Two networks compete. One makes fake data, the other tries to spot it, and both improve.",
    why:"It opened the door to realistic AI generated images.", url:"https://arxiv.org/abs/1406.2661" },
  { id:"adam", title:"Adam: A Method for Stochastic Optimization", authors:"Diederik P. Kingma, Jimmy Ba", first:"Kingma, Diederik P.", year:2014, topic:"Learning", level:"Intermediate",
    simple:"A training method that adapts the step size for each parameter automatically.",
    why:"It became one of the most widely used ways to train neural networks.", url:"https://arxiv.org/abs/1412.6980" },
  { id:"resnet", title:"Deep Residual Learning for Image Recognition", authors:"Kaiming He et al.", first:"He, Kaiming", year:2015, topic:"Vision", level:"Beginner",
    simple:"Shortcut connections let networks grow far deeper without becoming harder to train.",
    why:"Residual connections now appear in almost every modern architecture.", url:"https://arxiv.org/abs/1512.03385" },
  { id:"debt", title:"Hidden Technical Debt in Machine Learning Systems", authors:"D. Sculley et al.", first:"Sculley, D.", year:2015, topic:"Learning", level:"Beginner",
    simple:"Shows that the code around a model, such as data, pipelines and monitoring, causes most real world problems.",
    why:"A reminder that building AI products takes more than training a model.",
    url:"https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html" },
  { id:"transformer", title:"Attention Is All You Need", authors:"Ashish Vaswani et al.", first:"Vaswani, Ashish", year:2017, topic:"Language", level:"Beginner",
    simple:"Introduces the Transformer, which reads a whole sentence at once using attention instead of word by word.",
    why:"It is the foundation of today's large language models.", url:"https://arxiv.org/abs/1706.03762" },
  { id:"bert", title:"BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding", authors:"Jacob Devlin et al.", first:"Devlin, Jacob", year:2018, topic:"Language", level:"Intermediate",
    simple:"Trains a model on lots of text by hiding words and predicting them, then tunes it for many tasks.",
    why:"It made large scale pretraining the standard approach in language AI.", url:"https://arxiv.org/abs/1810.04805" },
  { id:"gpt3", title:"Language Models are Few-Shot Learners", authors:"Tom B. Brown et al.", first:"Brown, Tom B.", year:2020, topic:"Language", level:"Intermediate",
    simple:"A very large language model can pick up new tasks from a few examples written in the prompt.",
    why:"It showed what scale can do and popularised prompting.", url:"https://arxiv.org/abs/2005.14165" },
  { id:"vit", title:"An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale", authors:"Alexey Dosovitskiy et al.", first:"Dosovitskiy, Alexey", year:2020, topic:"Vision", level:"Advanced",
    simple:"Cuts an image into patches and feeds them to a Transformer, like words in a sentence.",
    why:"It brought Transformers into computer vision.", url:"https://arxiv.org/abs/2010.11929" },
  { id:"clip", title:"Learning Transferable Visual Models From Natural Language Supervision", authors:"Alec Radford et al.", first:"Radford, Alec", year:2021, topic:"Vision", level:"Advanced",
    simple:"Learns from images paired with captions, so one model can recognise many concepts described in words.",
    why:"It connects vision and language and powers many image tools.", url:"https://arxiv.org/abs/2103.00020" },
  { id:"instructgpt", title:"Training language models to follow instructions with human feedback", authors:"Long Ouyang et al.", first:"Ouyang, Long", year:2022, topic:"Learning", level:"Advanced",
    simple:"Uses human ratings to tune a language model so it follows what users actually ask.",
    why:"This is the idea behind making chatbots helpful and safer.", url:"https://arxiv.org/abs/2203.02155" },
  { id:"cot", title:"Chain-of-Thought Prompting Elicits Reasoning in Large Language Models", authors:"Jason Wei et al.", first:"Wei, Jason", year:2022, topic:"Language", level:"Beginner",
    simple:"Showing a model worked out steps in the prompt makes it far better at maths and logic questions.",
    why:"It turned step by step reasoning into a standard way of using language models.", url:"https://arxiv.org/abs/2201.11903" },
  { id:"llama", title:"LLaMA: Open and Efficient Foundation Language Models", authors:"Hugo Touvron et al.", first:"Touvron, Hugo", year:2023, topic:"Language", level:"Beginner",
    simple:"A family of language models trained on public data that rivalled much larger ones and could be run by researchers.",
    why:"It sparked the open model ecosystem that followed.", url:"https://arxiv.org/abs/2302.13971" },
  { id:"dpo", title:"Direct Preference Optimization: Your Language Model is Secretly a Reward Model", authors:"Rafael Rafailov et al.", first:"Rafailov, Rafael", year:2023, topic:"Learning", level:"Intermediate",
    simple:"Tunes a model directly from pairs of preferred and rejected answers, with no separate reward model or reinforcement learning loop.",
    why:"It made preference tuning simpler and is now widely used.", url:"https://arxiv.org/abs/2305.18290" },
  { id:"mamba", title:"Mamba: Linear-Time Sequence Modeling with Selective State Spaces", authors:"Albert Gu, Tri Dao", first:"Gu, Albert", year:2023, topic:"Language", level:"Advanced",
    simple:"A sequence model that decides what to remember as it reads, and grows in cost in step with length instead of with its square.",
    why:"It is a leading alternative to attention for long inputs.", url:"https://arxiv.org/abs/2312.00752" },
  { id:"dsv3", title:"DeepSeek-V3 Technical Report", authors:"DeepSeek-AI et al.", first:"DeepSeek-AI", year:2024, topic:"Language", level:"Advanced",
    simple:"Describes a very large mixture of experts model where only a small part of the network runs for each token.",
    why:"It showed frontier level results with efficient training and open weights.", url:"https://arxiv.org/abs/2412.19437" },
  { id:"r1", title:"DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", authors:"DeepSeek-AI et al.", first:"DeepSeek-AI", year:2025, topic:"Learning", level:"Intermediate",
    simple:"Trains a model with reinforcement learning on problems that have checkable answers, and long step by step reasoning emerges.",
    why:"It made reasoning models an open research area.", url:"https://arxiv.org/abs/2501.12948" }
];
const PATH = ["alexnet","resnet","transformer","instructgpt"];
const byId = Object.fromEntries(papers.map(p => [p.id, p]));
const TOPICS = ["All", ...new Set(papers.map(p => p.topic))];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const pdfUrl = u => u.includes("arxiv.org/abs/") ? u.replace("/abs/","/pdf/")
  : u.replace("/hash/","/file/").replace("-Abstract.html","-Paper.pdf");
const short = t => t.split(":")[0];

let activeFilter = "All", compare = [], saved = new Set(load("research-atlas-saved-v2"));
function load(k){ try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; } }
function store(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
const $ = s => document.querySelector(s);
const grid=$("#paper-grid"), search=$("#search"), count=$("#result-count"), empty=$("#empty-state");

function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove("show"),2200); }

// theme
const root=document.documentElement, themeBtn=$("#theme-toggle");
function setTheme(t){
  root.dataset.theme=t;
  themeBtn.innerHTML = ic(t==="dark"?"sun":"moon");
  themeBtn.setAttribute("aria-label", t==="dark"?"Switch to light mode":"Switch to dark mode");
  try{ localStorage.setItem("research-atlas-theme",t); }catch{}
}
let st=null; try{ st=localStorage.getItem("research-atlas-theme"); }catch{}
setTheme(st || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));

// mobile menu
const menuBtn=$("#menu-btn"), panel=$("#mobile-panel");
function setMenu(open){ menuBtn.setAttribute("aria-expanded",open); menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu"); panel.classList.toggle("open",open); panel.setAttribute("aria-hidden",!open); document.body.style.overflow=open?"hidden":""; }
menuBtn.addEventListener("click",()=>setMenu(menuBtn.getAttribute("aria-expanded")!=="true"));
panel.addEventListener("click",e=>{ if(e.target.closest("a")) setMenu(false); });
addEventListener("keydown",e=>{ if(e.key==="Escape") setMenu(false); });

// cards
function cardHTML(p){
  const s=saved.has(p.id), c=compare.includes(p.id);
  return `<article class="card paper-card" id="card-${p.id}">
    <div class="card-top"><div class="tags caption-4"><span class="tag">${p.topic}</span><span class="tag level">${p.level}</span></div>
      <button class="star ${s?"on":""}" data-action="save" data-id="${p.id}" aria-pressed="${s}" aria-label="${s?"Remove from reading list":"Add to reading list"}">${ic("star")}</button></div>
    <h3 class="title-2">${p.title}</h3>
    <p class="authors caption-2">${p.authors} &middot; ${p.year}</p>
    <p class="body-3">${p.simple}</p>
    <p class="why body-6"><strong>Why it matters:</strong> ${p.why}</p>
    <div class="card-actions">
      <button class="mini button-sm ${c?"on":""}" data-action="compare" data-id="${p.id}" aria-pressed="${c}">${c?"Comparing":"Compare"}</button>
      <a class="read button-sm" href="${p.url}" target="_blank" rel="noreferrer">Read paper ${ic("arrow")}</a>
    </div></article>`;
}
function render(focusSel){
  const q=search.value.trim().toLowerCase();
  const vis=papers.filter(p=>(activeFilter==="All"||p.topic===activeFilter)&&`${p.title} ${p.authors} ${p.topic} ${p.simple} ${p.why} ${p.year}`.toLowerCase().includes(q));
  count.textContent=`${vis.length} ${vis.length===1?"paper":"papers"}`;
  empty.hidden=vis.length>0;
  grid.innerHTML=vis.map(cardHTML).join("");
  if(focusSel){ const el=grid.querySelector(focusSel); if(el) el.focus(); }
  renderSaved(); renderCompareBar();
}
function renderFilters(){ $("#filters").innerHTML=TOPICS.map(t=>`<button class="filter ${t===activeFilter?"on":""}" data-filter="${t}" aria-pressed="${t===activeFilter}">${t}</button>`).join(""); }
$("#filters").addEventListener("click",e=>{ const b=e.target.closest("[data-filter]"); if(!b) return; activeFilter=b.dataset.filter; renderFilters(); render(); });
search.addEventListener("input",()=>render());
$("#reset-btn").addEventListener("click",()=>{ search.value=""; activeFilter="All"; renderFilters(); render(); });

// actions
grid.addEventListener("click",async e=>{
  const btn=e.target.closest("[data-action]"); if(!btn) return;
  const id=btn.dataset.id, a=btn.dataset.action, sel=`[data-action="${a}"][data-id="${id}"]`;
  if(a==="save"){ const had=saved.has(id); had?saved.delete(id):saved.add(id); store("research-atlas-saved-v2",[...saved]); render(sel); toast(had?"Removed from your reading list":"Added to your reading list"); }
  else if(a==="compare"){
    if(compare.includes(id)) compare=compare.filter(x=>x!==id);
    else if(compare.length>=2){ toast("You can compare two papers at a time. Remove one first."); return; }
    else compare.push(id);
    render(sel);
  }
});

// compare
function renderCompareBar(){
  $("#compare-bar").classList.toggle("show",compare.length>0);
  $("#compare-text").textContent=compare.length===1?"1 of 2 selected. Choose one more":`${compare.length} of 2 selected`;
  $("#compare-go").disabled=compare.length<2;
}
$("#compare-clear").addEventListener("click",()=>{ compare=[]; render(); });
$("#compare-go").addEventListener("click",()=>{
  const [a,b]=compare.map(id=>byId[id]);
  const rows=[["Year",p=>p.year],["Area",p=>p.topic],["Level",p=>p.level],["Authors",p=>p.authors],["In simple words",p=>p.simple],["Why it matters",p=>p.why],["Link",p=>`<a href="${p.url}" target="_blank" rel="noreferrer">Open paper</a> &middot; <a href="${pdfUrl(p.url)}" target="_blank" rel="noreferrer">Direct PDF</a>`]];
  $("#compare-body").innerHTML=`<table class="cmp"><thead><tr><th></th><td>${a.title}</td><td>${b.title}</td></tr></thead><tbody>${rows.map(([l,f])=>`<tr><th scope="row">${l}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`).join("")}</tbody></table>`;
  $("#compare-dialog").showModal();
});
$("#compare-close").addEventListener("click",()=>$("#compare-dialog").close());

// reading list
function renderSaved(){
  const list=papers.filter(p=>saved.has(p.id));
  $("#saved-empty").hidden=list.length>0; $("#saved-list").hidden=!list.length;
  $("#saved-list").innerHTML=list.map(p=>`<li><div><strong class="title-3">${p.title}</strong><small class="caption-2">${p.authors} &middot; ${p.year}</small></div><a class="read button-sm" href="${p.url}" target="_blank" rel="noreferrer">Open ${ic("arrow")}</a></li>`).join("");
}
$("#export-btn").addEventListener("click",()=>{
  const list=papers.filter(p=>saved.has(p.id));
  if(!list.length){ toast("Your list is empty. Save a paper first."); return; }
  const text="AI RESEARCH READING LIST (Research Atlas)\n\n"+list.map((p,i)=>`${i+1}. ${p.title}\n   ${p.authors} (${p.year})\n   ${p.url}\n`).join("\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:"text/plain"})); a.download="my-reading-list.txt"; a.click(); URL.revokeObjectURL(a.href);
  toast(`Downloaded ${list.length} ${list.length===1?"paper":"papers"}`);
});
$("#clear-btn").addEventListener("click",()=>{ if(!saved.size){ toast("Your list is already empty"); return; } saved.clear(); store("research-atlas-saved-v2",[]); render(); toast("Reading list cleared"); });

// path, surprise, timeline, stats
function showCard(id){
  activeFilter="All"; search.value=""; renderFilters(); render();
  const el=document.getElementById("card-"+id); if(!el) return;
  el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"});
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
}
$("#path-list").innerHTML=PATH.map(id=>{ const p=byId[id]; return `<li><a href="#card-${id}" data-show="${id}"><span><strong class="title-3">${short(p.title).split(" with ")[0]}</strong><small class="body-6">${p.year} &middot; ${p.simple}</small></span></a></li>`; }).join("");
$("#path-list").addEventListener("click",e=>{ const a=e.target.closest("[data-show]"); if(!a) return; e.preventDefault(); showCard(a.dataset.show); });
["#start-btn","#final-btn"].forEach(s=>$(s).addEventListener("click",()=>showCard(PATH[0])));
$("#random-btn").addEventListener("click",()=>showCard(papers[Math.floor(Math.random()*papers.length)].id));
$("#timeline-list").innerHTML=[...papers].sort((a,b)=>a.year-b.year).map(p=>`<li><span class="yr caption-3">${p.year}</span><strong class="title-3">${short(p.title)}</strong><span class="sm body-6">${p.why}</span></li>`).join("");
const yrs=papers.map(p=>p.year);
$("#stats").innerHTML=[[papers.length,"Papers"],[TOPICS.length-1,"Research areas"],[Math.min(...yrs)+" to "+Math.max(...yrs),"Years covered"]].map(([n,l])=>`<div><dt>${n}</dt><dd class="body-6">${l}</dd></div>`).join("");

// legal dialogs
const LEGAL={
  privacy:["Privacy","<p>Research Atlas has no accounts and no tracking code of its own. Your reading list, theme choice and filters stay in this browser's local storage and are never sent anywhere by this page.</p><p>The page loads fonts from Google Fonts, and paper links open on third party sites with their own policies.</p>"],
  terms:["Terms","<p>Research Atlas is a reading guide. Summaries are short plain language descriptions written for orientation, not replacements for the papers.</p><p>Papers belong to their authors and publishers. Check each paper page before you cite it.</p>"]
};
document.querySelectorAll("[data-legal]").forEach(b=>b.addEventListener("click",()=>{ const [t,h]=LEGAL[b.dataset.legal]; $("#legal-title").textContent=t; $("#legal-body").innerHTML=h; $("#legal-dialog").showModal(); }));
$("#legal-close").addEventListener("click",()=>$("#legal-dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{ if(e.target===d) d.close(); }));

// keyboard
document.addEventListener("keydown",e=>{
  const typing=["INPUT","TEXTAREA"].includes(document.activeElement.tagName);
  if(e.key==="/"&&!typing){ e.preventDefault(); search.focus(); }
  if(e.key==="Escape"&&document.activeElement===search){ search.value=""; search.blur(); render(); }
});

// nav current section + scroll reveals + tagline words (IntersectionObserver only)
const links=[...document.querySelectorAll(".nav-link")];
if("IntersectionObserver" in window){
  const nio=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting) links.forEach(l=>{ const on=l.getAttribute("href")==="#"+en.target.id; on?l.setAttribute("aria-current","true"):l.removeAttribute("aria-current"); }); }),{rootMargin:"-40% 0px -55% 0px"});
  links.map(l=>document.querySelector(l.getAttribute("href"))).filter(Boolean).forEach(s=>nio.observe(s));
  const rio=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); rio.unobserve(en.target); } }),{threshold:.08});
  document.querySelectorAll(".reveal").forEach(el=>rio.observe(el));
} else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));
const tl=$("#tagline-text");
tl.innerHTML=tl.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(" ");
const words=[...tl.querySelectorAll(".w")];
if(REDUCED||!("IntersectionObserver" in window)) words.forEach(w=>w.classList.add("on"));
else { const wio=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("on"); wio.unobserve(en.target); } }),{rootMargin:"0px 0px -40% 0px"}); words.forEach(w=>wio.observe(w)); }

// first paint: skeleton cards, then real cards
renderFilters();
grid.innerHTML=Array.from({length:6},()=>'<div class="skel" aria-hidden="true"></div>').join("");
count.textContent="Loading papers";
setTimeout(()=>render(),350);
