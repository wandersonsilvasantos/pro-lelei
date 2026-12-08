// Pró Lelei™ — storage.js

const $=id=>document.getElementById(id),blank=()=>Array.from({length:3},()=>['','','','']);let d={materia:'',unit:0,tab:false,turma:'Turma A',cut:6,counts:[3,3,3],students:[],cn:3,cv:['','','','']},u=0;const key='pro-lelei-v1';
function valid(x){return x===''||typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=10}
function verify(o){return o&&typeof o.turma==='string'&&typeof o.cut==='number'&&valid(o.cut)&&Array.isArray(o.counts)&&o.counts.length===3&&o.counts.every(n=>n===3||n===4)&&Array.isArray(o.students)&&o.students.every(s=>typeof s.name==='string'&&typeof s.absent==='boolean'&&Array.isArray(s.g)&&s.g.length===3&&s.g.every(a=>Array.isArray(a)&&a.length===4&&a.every(valid)))&&[3,4].includes(o.cn)&&Array.isArray(o.cv)&&o.cv.length===4&&o.cv.every(valid)}try{let x=JSON.parse(localStorage.getItem(key));if(verify(x))d={...d,...x}}catch(e){}u=[0,1,2,3].includes(d.unit)?d.unit:0;

function title(){return "Tabelas de média de "+(d.materia||"...")}

function updateTitle(){$("heading").textContent=title();document.title=title()+" | Pró Lelei™"}

function save(){try{localStorage.setItem(key,JSON.stringify(d));$('saved').textContent='✓ Salvo neste dispositivo automaticamente.';$('storageStatus').textContent='✓ Dados salvos neste dispositivo.'}catch(e){$('saved').textContent='Armazenamento indisponível. Faça um backup.';$('storageStatus').textContent=$('saved').textContent}}
