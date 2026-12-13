'use strict';
const titles=['Full course','Gravimetric analysis','Activity and coupled equilibria','Weak-acid equilibria','Titration fundamentals','Monoprotic titrations and buffers','Polyprotic acids and bases','Complexation and precipitation titrations','Electrochemical cells','Redox titrations','Potentiometry'];
const all=CHEM205.flatMap((group,g)=>group.questions.map((q,i)=>({...q,id:g+'-'+i,unit:group.unit,title:group.title})));
const storageKey='chemist-atelier-chem205-practice-v1';
let saved={};
try{saved=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
let current=Number.isInteger(saved.current)&&titles[saved.current]?saved.current:1;
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}}
function element(tag,text,cls){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node}
const byId=id=>document.getElementById(id);
const questions=()=>all.filter(q=>current===0||q.unit===current);
function attempt(){return saved[current]??=( {answers:{},revealed:false} )}
function changeTopic(i){current=i;saved.current=i;persist();render()}
const mobile=element('select',undefined,'mobile');mobile.setAttribute('aria-label','Choose a practice topic');
byId('topics').after(mobile);
for(const i of [...titles.keys()].slice(1).concat(0)){
 const b=element('button');b.dataset.unit=i;b.append(element('span',i?String(i).padStart(2,'0'):'∑'),titles[i]);b.onclick=()=>changeTopic(i);byId('topics').append(b);
 const o=element('option',titles[i]);o.value=i;mobile.append(o)
}
mobile.onchange=()=>changeTopic(Number(mobile.value));
byId('stats').textContent='10 topics   ·   '+CHEM205.length+' concepts   ·   '+all.length+' questions';
function updateProgress(set,state){
 const done=set.filter(q=>Number.isInteger(state.answers[q.id])).length;
 const meter=element('progress');meter.max=set.length;meter.value=done;meter.setAttribute('aria-label','Questions answered');
 byId('progress').replaceChildren(meter,element('span',done+' of '+set.length+' answered'));
}
function feedback(q,pick){
 const node=element('div',undefined,'feedback'),correct=String.fromCharCode(65+q.answer);
 const status=pick===undefined?'Unanswered':pick===q.answer?'Correct':'Incorrect';
 node.append(element('strong',status+' · '+correct+'. '+q.choices[q.answer]));
 const list=element('ol');q.steps.forEach(s=>list.append(element('li',s)));node.append(list);return node;
}
function questionCard(q,index,state,set){
 const box=element('fieldset'),stem=element('p',q.stem,'stem');stem.id='stem-'+q.id;box.setAttribute('aria-labelledby',stem.id);
 box.append(element('div','QUESTION '+(index+1)+'  /  '+q.type.toUpperCase(),'kind'),stem);
 const choices=element('div',undefined,'choices');const pick=state.answers[q.id];
 q.choices.forEach((choice,j)=>{
  const label=element('label',undefined,'choice'),input=element('input');input.type='radio';input.name='question-'+q.id;input.value=j;input.checked=pick===j;input.disabled=state.revealed;
  input.onchange=()=>{state.answers[q.id]=j;persist();updateProgress(set,state)};
  if(state.revealed){if(j===q.answer)label.classList.add('right');else if(pick===j)label.classList.add('wrong')}
  label.append(input,element('span',String.fromCharCode(65+j),'letter'),element('span',choice));choices.append(label)
 });
 box.append(choices);if(state.revealed)box.append(feedback(q,pick));return box
}
function render(){
 const set=questions(),state=attempt();mobile.value=current;
 for(const btn of byId('topics').children)btn.setAttribute('aria-current',String(Number(btn.dataset.unit)===current));
 byId('setHead').replaceChildren(element('div',current?'TOPIC '+String(current).padStart(2,'0')+' / 10':'COMPREHENSIVE PRACTICE','kicker dark'),element('h2',titles[current]),element('p',set.length+' questions · One point per question. Unanswered items earn zero.','meta'));
 updateProgress(set,state);const list=byId('questions');list.replaceChildren();let section,last;
 set.forEach((q,i)=>{if(q.title!==last){section=element('section',undefined,'concept');section.append(element('h3',q.title));list.append(section);last=q.title}section.append(questionCard(q,i,state,set))});
 const result=byId('results');result.hidden=!state.revealed;
 if(state.revealed){
 const score=set.filter(q=>state.answers[q.id]===q.answer).length,blank=set.filter(q=>state.answers[q.id]===undefined).length;
 result.replaceChildren(element('h3','Your score · '+score+' / '+set.length),element('p',Math.round(100*score/set.length)+'% correct · '+(set.length-score-blank)+' incorrect · '+blank+' unanswered'),element('p','Review the marked answers and worked steps below.'));
 }
 byId('retry').hidden=!state.revealed;byId('reveal').hidden=state.revealed
}
byId('reveal').onclick=()=>{attempt().revealed=true;persist();render();byId('results').focus()};
byId('retry').onclick=()=>{saved[current]={answers:{},revealed:false};persist();render();byId('workspace').focus()};
render();
