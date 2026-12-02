import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',J=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],L=Math.floor;
function P(s){const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,bn=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=[7,t[i++][5],a,n()];return a};
const pr=()=>{const e=t[i++];if(e[1]!==undefined)return[0,+e[1]];if(e[2]!==undefined)return[0,e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]!==undefined){const u=e[3].replaceAll('$','').split(':'),a=cc(u[0]),b=cc(u[1]||u[0]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(e[4]!==undefined){const W=e[4].toUpperCase();if(o('(')){i++;const a=[];for(;!o(')');o(',')&&i++)a.push(cp());i++;return[3,W,a]}return({TRUE:[0,true],FALSE:[0,false]})[W]||[4,W]}
const n=cp();i++;return n};
const pc=()=>{let a=o('-')||o('+')?[5,t[i++][5],pc()]:pr();while(o('%')){i++;a=[6,'%',a]}return a};
let cp=pc;for(const z of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cp=bn(cp,z);
return cp()}
const D=(y,m,d)=>{y-=m<=2;const e=L(y/400),o=y-e*400;return e*146097+o*365+L(o/4)-L(o/100)+L((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const Y=z=>{z+=719468;const e=L(z/146097),o=z-e*146097,a=L((o-L(o/1460)+L(o/36524)-L(o/146096))/365),n=o-(365*a+L(a/4)-L(a/100)),p=L((5*n+2)/153),m=p+(p<10?3:-9);return[a+e*400+(m<=2),m,n-L((153*p+2)/5)+1]};
const X=c=>{throw{e:c}},Z=v=>v?.e,fin=x=>Number.isFinite(x)?x:X('#NUM!');
const G=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,u;
const N=v=>typeof v=='number'?v:v==null?0:Z(v)?X(v.e):typeof v=='boolean'?+v:(m=G.exec(v))?m[2]=='%'?+m[1]/100:+m[1]:X('#VALUE!');
const S=v=>typeof v=='string'?v:v==null?'':Z(v)?X(v.e):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:Z(v)?X(v.e):v==null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())==='TRUE'||u==='FALSE'?u==='TRUE':X('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,b)=>v==null?(typeof b=='number'?0:typeof b=='string'?'':false):v;
const O=(a,b)=>{a=nz(a,b);b=nz(b,a);const r=rk(a),q=rk(b);if(r!==q)return r<q?-1:1;if(r===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
function W(t){const M={},Q=[];for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,ref:f};if(s[0]==='='){x.a=P(s.slice(1));Q.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
const nm=(n,T)=>{const k=n[0];if(k===2)T.push(n);else if(k===3)for(const a of n[2])nm(a,T);else if(k>4){nm(n[2],T);if(k===7)nm(n[3],T)}};
for(const f of Q){const T=[],o=new Set();nm(f.a,T);for(const q of T)for(const g of Q)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);f.d=[...o]}
const cy=f=>{const s=[f],v=new Set();while(s.length){const x=s.pop();for(const w of x.d){if(w===f)return 1;if(!v.has(w)){v.add(w);s.push(w)}}}return 0};
for(const f of Q)if(cy(f))f.v={e:'#CIRC!'};
const gv=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.v===undefined){let v;try{v=ev(x.a)}catch(e){v=e?.e?e:{e:'#VALUE!'}}x.v=v??0}return x.v};
const H=n=>n[0]===2?n:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=H(n);if(q!==null){for(const v of cs(q)){if(Z(v))X(v.e);if(typeof v=='number')o.push(v)}}else o.push(N(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||Z(x)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const ac=(a,l,h)=>{if(a.length<l||a.length>h)X('#VALUE!')},wn=a=>Math.trunc(N(ev(a)));
const sd=(a,l)=>{ac(a,1,2);const t=S(ev(a[0]));const n=a.length===2?wn(a[1]):1;if(n<0)X('#VALUE!');return l?t.slice(0,n):t.slice(-n||t.length)};
const pt=(a,k)=>{ac(a,1,1);let n=L(N(ev(a[0])));if(n<61||n>2958465)X('#NUM!');return Y(n-25569)[k]};
const F={SUM:a=>{const x=ns(a);let s=0;for(const v of x)s+=v;return fin(s)},
AVERAGE:a=>{const x=ns(a);if(!x.length)X('#DIV/0!');let s=0;for(const v of x)s+=v;return fin(s/x.length)},
MIN:a=>{const x=ns(a);let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m},
MAX:a=>{const x=ns(a);let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m},
COUNT:a=>{let n=0;for(const x of a){const q=H(x);if(q!==null){for(const v of cs(q))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch{v=null}if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&G.test(v))n++}return n},
IF:a=>{ac(a,2,3);const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{ac(a,3,4);const v=ev(a[0]);if(Z(v))X(v.e);if(v==null)X('#N/A');const q=H(a[1]);if(q===null)X('#VALUE!');const c=wn(a[2]);const p=a.length===4?B(ev(a[3])):true;if(c<1)X('#VALUE!');if(c>q[3]-q[1]+1)X('#REF!');const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)X('#N/A');return gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{ac(a,2,3);const q=H(a[0]);if(q===null)X('#VALUE!');let r=wn(a[1]);let c=1;if(a.length===3)c=wn(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)X('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)X('#REF!');return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{ac(a,2,3);const v=ev(a[0]);if(Z(v))X(v.e);if(v==null)X('#N/A');const q=H(a[1]);if(q===null)X('#VALUE!');let t=1;if(a.length===3)t=Math.sign(wn(a[2]));if(q[2]!==q[4]&&q[1]!==q[3])X('#N/A');const k=lk(v,cs(q),t);return k<0?X('#N/A'):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=H(n);for(const v of q!==null?cs(q):[ev(n)])s+=S(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ac(a,1,1);return S(ev(a[0])).length},
DATE:a=>{ac(a,3,3);const p=a.map(wn),y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)X('#NUM!');const t=y*12+m-1,z=L(t/12),s=D(z,t-z*12+1,1)+d-1+25569;if(s<61||s>2958465)X('#NUM!');return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k===0)return n[1];
if(k===2)return n[1]-n[3]||n[2]-n[4]?X('#VALUE!'):gv(n[1],n[2]);
if(k===4)X('#NAME?');
if(k===3){const f=F[n[1]];return f?f(n[2]):X('#NAME?')}
if(k===5){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return -x}
if(k===6)return N(ev(n[2]))/100;
const a=ev(n[2]);return Z(a)?a:bn(n[1],a,ev(n[3]))}
const bn=(o,a,b)=>{
if(o==='&')return S(a)+S(b);
if('<><=>='.includes(o)){if(Z(a))X(a.e);if(Z(b))X(b.e);const c=O(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a),y=N(b);
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
if(o==='/')return y===0?X('#DIV/0!'):fin(x/y);
if(x===0&&y===0)X('#NUM!');if(x===0&&y<0)X('#DIV/0!');
const p=Math.pow(x,y);return Number.isNaN(p)?X('#NUM!'):fin(p)};
const fmt=v=>Z(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):(v||0)+'';
return Q.map(f=>f.ref+'\t'+fmt(gv(f.c,f.r))+'\n').join('')}
for(const id of d(I).sort()){k(J+'/'+id,{recursive:true});w(J+'/'+id+'/values.txt',W(r(I+'/'+id+'/workbook.txt','utf8')))}
