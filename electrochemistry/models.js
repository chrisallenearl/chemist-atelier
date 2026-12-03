/* Quantitative teaching models. SI unless a field explicitly states otherwise. */
(function(root){'use strict';const F=96485.33212,R=8.314462618,T=298.15,rt=R*T/F;
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i));
function electrode(p,u){const b=p.counter/1000, ru=p.resistance, target=p.voltage*u;let i,e,drive;
if(p.mode===2){i=target/(500+ru+p.counter);e=i*500;drive=target;}else{i=target/(500+ru*.15);drive=i*(500+ru+p.counter);if(drive>2){drive=2;i=2/(500+ru+p.counter);}e=i*500;}
return {i:i*1000,e,sensed:e+i*ru*.15,drive,target,limited:p.mode===3&&drive>=2-1e-9};}
function cv(p,kind='cv'){
 const v=p.scan/1000,c=p.conc,D=p.diff*1e-10,A=7e-6,amp=(p.amplitude||40)/1000,Npulse=61;
 const dur=kind==='cv'?1.2/v:kind==='dpv'?Npulse*.2:Npulse/(p.frequency||10);
 const steps=kind==='cv'?12000:Npulse*200,dt=dur/steps,dx=Math.sqrt(D*dur)/60,lam=D*dt/(dx*dx),N=401;
 // Pulse modes have lambda <= 0.3. Nernst boundary; equal diffusion coefficients.
 let a=new Float64Array(N).fill(1),b=new Float64Array(N),rows=[],samples=[],raw=[];
 const potential=t=>{if(kind==='cv')return t<=dur/2?.3-v*t:-.3+v*(t-dur/2);
 const period=dur/Npulse,k=Math.min(Npulse-1,Math.floor(t/period)),f=t/period-k,base=.3-k*.01;
 return kind==='dpv'?base-(f>=1-(p.width||50)/200?amp:0):base+(f>=.5?amp:-amp);};
 for(let k=0;k<=steps;k++){const t=k*dt,E=potential(Math.min(t,dur-1e-10));a[0]=1/(1+Math.exp(-E/rt));a[N-1]=1;
 const i=F*A*D*c*(a[1]-a[0])/dx*1e6;
 if(k%20===0){rows.push({x:E,y:i,t,E,surface:a[0],profile:Array.from(a.slice(0,121)).filter((_,j)=>j%4===0)});raw.push({x:t,y:E});}
 if(kind!=='cv'){let q=k%200;if((kind==='dpv'&&(q===199-(p.width||50)||q===Math.min(199,200-(p.width||50)+Math.round((p.width||50)*(p.sample||98)/100))))||(kind==='swv'&&(q===99||q===199)))samples.push({i,t,E,k:Math.floor(k/200),phase:q});}
 for(let j=1;j<N-1;j++)b[j]=a[j]+lam*(a[j-1]-2*a[j]+a[j+1]);b[0]=a[0];b[N-1]=1;[a,b]=[b,a];}
 if(kind==='cv')return {rows,raw,dur,dx};
 const paired=[];for(let j=0;j+1<samples.length;j+=2){let s=samples[j],r=samples[j+1];paired.push({x:.3-s.k*.01,y:kind==='dpv'?r.i-s.i:s.i-r.i,t:r.t,first:s.i,second:r.i,E:r.E,surface:1/(1+Math.exp(-r.E/rt))});}
 return {rows:paired,raw,dur,samples};
}
function simulate(id,p){let rows,dur=10,xlabel,ylabel,extra=null;
if(['cv','dpv','swv'].includes(id)){let r=cv(p,id);return {...r,xlabel:'Potential vs E°′ (V)',ylabel:'Reduction-positive current (µA)',extra:null};}
rows=range(301,(u)=>{let t=u*dur,x=t,y=0,o={};
switch(id){
case 'electrodes':o=electrode(p,u);y=o.e;break;
case 'polarization':{let I=u*p.limit*.995,act=2*rt*Math.asinh(I/(2*p.exchange)),con=-rt*Math.log(1-I/p.limit),ohm=I*p.resistance/1000;x=I;y=act+con+ohm;o={act,con,ohm,i:I,surface:1-I/p.limit};break;}
case 'transport':{let delta=200/Math.sqrt(1+p.stir),diff=1/delta,mig=diff*5/(1+p.salt),conv=diff*Math.sqrt(p.stir)/3; x=u*500;y=p.conc*Math.min(1,x/delta);o={delta,diff,mig,conv,surface:0};break;}
case 'layer':{let delta=200/Math.sqrt(1+p.stir),il=F*(p.area*1e-4)*1e-9*p.conc/(delta*1e-6)*1e6;x=-.3+.6*u;y=il/(1+Math.exp(-x/rt));o={il,delta,surface:1-y/il};break;}
case 'deposition':{let Ecu=.337+rt/2*Math.log(p.copper),Epb=-.126+rt/2*Math.log(p.lead),E=(p.potential+(p.reference||0))/1000,frac=Math.min(1,Math.exp((E-.337)*2/rt)/p.copper);y=p.copper*(1-u*(1-frac));o={Ecu,Epb,E,remaining:y,copper:E<Ecu,lead:E<Epb,surface:y/p.copper};break;}
case 'coulometry':{dur=600;t=u*dur;x=t;let k=p.rate/1000,N=p.conc*.05/1000,qi=2*F*N*(1-Math.exp(-k*t)),eff=p.efficiency/100;y=2*F*N*k*Math.exp(-k*t)/eff*1000;o={q:qi/eff,qUseful:qi,mass:qi/(2*F)*63.546*1000,surface:Math.exp(-k*t)};break;}
case 'titration':{dur=300;t=u*dur;x=t;let n=p.amount/1000,I=p.current/1000,gen=I*t/F;y=Math.max(0,(gen-n)*1e6);o={generated:gen*1e6,remaining:Math.max(0,n-gen)*1e6,endpoint:n*F/I,q:I*t,surface:Math.max(0,1-gen/n)};break;}
case 'charging':{dur=.5;t=.001+u*dur;x=t;let ic=.1/100*Math.exp(-t/(100*p.capacitance*1e-6))*1e6,if_=F*7e-6*p.conc*Math.sqrt(1e-9/(Math.PI*t))*1e6;y=ic+if_;o={ic,if_,surface:0};break;}
case 'stripping':{dur=p.deptime+20;t=u*dur;x=t;let collected=p.conc*1e-6*.01*(1-Math.exp(-.001*Math.sqrt(1+p.stir)*p.deptime)),E=-.8+Math.max(0,t-p.deptime)/20*.8,sigma=.035,Q=2*F*collected;
y=t<p.deptime?0:Q*.04/(sigma*Math.sqrt(2*Math.PI))*Math.exp(-.5*((E+.4)/sigma)**2)*1e6;o={E,collected,deposit:Math.min(1,t/p.deptime),inventory:t<p.deptime?Math.min(1,t/p.deptime):Math.max(0,1-(E+.6)/.4),surface:1};break;}
case 'rde':{x=100+u*2400;let omega=x*2*Math.PI/60;y=.620*F*7e-6*(1e-9)**(2/3)*(1e-6)**(-1/6)*Math.sqrt(omega)*p.conc*1e6;o={rpm:x,surface:0};break;}
case 'micro':{dur=5;t=.01+u*dur;x=t;let a=p.radius*1e-6,D=1e-9,iss=4*F*D*p.conc*a*1e6,planar=F*Math.PI*a*a*p.conc*Math.sqrt(D/(Math.PI*t))*1e6;y=iss+planar;o={iss,planar,surface:0};break;}
}return {x,y,t,...o};});
const labels={electrodes:['Applied ramp time (s)','WE interfacial shift (V)'],polarization:['Current magnitude (mA)','Required potential magnitude (V)'],transport:['Distance from electrode (µm)','Concentration (mM)'],layer:['Reduction driving force (V)','Current (µA)'],deposition:['Illustrative progress (s)','Bulk Cu²⁺ concentration (M)'],coulometry:['Time (s)','Total current (mA)'],titration:['Time (s)','Excess Ce⁴⁺ (µmol)'],charging:['Time after step (s)','Current (µA)'],stripping:['Time (s)','Stripping current (µA)'],rde:['Rotation rate (rpm)','Limiting current (µA)'],micro:['Time after step (s)','Current (µA)']};
[xlabel,ylabel]=labels[id];return {rows,dur,xlabel,ylabel,extra};}
root.Echem={simulate,electrode,cv,F,rt};if(typeof module!=='undefined')module.exports=root.Echem;
})(typeof window!=='undefined'?window:globalThis);
