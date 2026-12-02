import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[DV,VA,RF,NM,NA,NU,CI]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(x=>'\x01#'+x);
const E=v=>v?.[0]=='\x01';
const fl=Math.floor,fin=x=>isFinite(x)?x:NU;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let M,Fs,T,i,D,m;
const num=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(E(v))return v;if(typeof v=='boolean')return v?1:0;const[,a,b]=NT.exec(v)||[];return a?b?+a/100:+a:VA;};
const txt=v=>{if(typeof v=='string')return v;if(v===null)return'';if(E(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15);};
const bln=v=>{if(typeof v=='boolean')return v;if(E(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:VA;};
const W=v=>E(v)?v:Math.trunc(v);
const N=a=>W(num(ev(a)));
const C=(a,l,h)=>a.length<l||a.length>h;
function ord(a,b){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const k=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0],x=k(a),y=k(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);}
function get(c,r){const x=M[r*32+c];if(!x)return null;if('v'in x)return x.v;const v=ev(x.a);return x.v=v===null?0:v;}
const rect=a=>Array.isArray(a)?a[0]==1?a.slice(1):a[0]==0?[a[1],a[2],a[1],a[2]]:null:null;
function cells(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;}
function nums(a){const o=[];for(const x of a){const q=rect(x);for(const v of q?cells(q):[num(ev(x))]){if(E(v))return v;if(typeof v=='number')o.push(v);}}return o;}
function lookup(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(E(x)||typeof x!=typeof v)continue;const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;}
function side(a,left){if(C(a,1,2))return VA;const t=txt(ev(a[0]));if(E(t))return t;const n=a.length==2?N(a[1]):1;if(E(n))return n;if(n<0)return VA;return left?t.slice(0,n):n==0?'':t.slice(-n);}
function part(a,k){if(C(a,1,1))return VA;let n=num(ev(a[0]));if(E(n))return n;n=fl(n);if(n<61||n>2958465)return NU;const q=new Date((n-25569)*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k];}
const sm=x=>x.reduce((s,y)=>s+y,0);
const ex=(a,h)=>{const x=nums(a);if(E(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const FN={
SUM:a=>{const x=nums(a);return E(x)?x:fin(sm(x));},
AVERAGE:a=>{const x=nums(a);return E(x)?x:x.length?fin(sm(x)/x.length):DV;},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))if(typeof v=='number')n++;}else{const v=ev(x);if(typeof v=='number')n++;else if(v!==null&&!E(num(v)))n++;}}return n;},
IF:a=>{if(C(a,2,3))return VA;const c=bln(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(C(a,3,4))return VA;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rect(a[1]);if(!q)return VA;const c=N(a[2]);if(E(c))return c;const p=a.length==4?bln(ev(a[3])):true;if(E(p))return p;if(c<1)return VA;if(c>q[2]-q[0]+1)return RF;const k=lookup(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:get(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(C(a,2,3))return VA;const q=rect(a[0]);if(!q)return VA;let r=N(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=N(a[2]);if(E(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return VA;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return get(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(C(a,2,3))return VA;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rect(a[1]);if(!q)return VA;let t=1;if(a.length==3){t=N(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lookup(v,cells(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)]){const t=txt(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(C(a,1,1))return VA;const t=txt(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(C(a,3,3))return VA;const p=a.map(N);for(const v of p)if(E(v))return v;const y=p[0];if(y<1900||y>9999)return NU;const mo=y*12+p[1]-1,yy=fl(mo/12),s=new Date(0).setUTCFullYear(yy,mo-yy*12,1)/864e5+25569+p[2]-1;return s<61||s>2958465||s!=s?NU:s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
};
function bin(op,a,b){
if(op=='&'){const s=txt(a);if(E(s))return s;const t=txt(b);return E(t)?t:s+t;}
if('=<>'.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=num(a);if(E(x))return x;const y=num(b);if(E(y))return y;let p;
return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):op=='/'?y==0?DV:fin(x/y):x==0?y==0?NU:y<0?DV:0:(p=x**y)!=p?NU:fin(p);
}
function ev(n){
if(!Array.isArray(n))return n;
const t=n[0];
if(t==0)return get(n[1],n[2]);
if(t==1)return VA;
if(t==2)return NM;
if(t==3){const v=ev(n[2]);if(n[1]=='+')return v;const x=num(v);return E(x)?x:x==0?0:-x;}
if(t==4){const x=num(ev(n[1]));return E(x)?x:x/100;}
if(t==5){const f=FN[n[1]];return f?f(n[2]):NM;}
return bin(n[1],ev(n[2]),ev(n[3]));
}
const isOp=v=>T[i]&&T[i][4]==v;
function binary(n,ops){return()=>{let a=n(),t;while((t=T[i])&&ops.includes(t[4])){i++;a=[6,t[4],a,n()];}return a;};}
function cc(s){return[s.charCodeAt(0)-64,+s.slice(1)];}
function prim(){
const t=T[i++];
if(t[0]!==undefined)return+t[0];
if(t[1]!==undefined)return t[1].slice(1,-1).replaceAll('""','"');
if(t[2]!==undefined){const p=t[2].replaceAll('$','').split(':'),a=cc(p[0]);if(p.length<2)return[0,a[0],a[1]];const b=cc(p[1]);return[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(t[3]!==undefined){
if(isOp('(')){i++;const g=[];if(!isOp(')')){g.push(cmp());while(isOp(',')){i++;g.push(cmp());}}i++;return[5,t[3],g];}
return t[3]=='TRUE'?true:t[3]=='FALSE'?false:[2];
}
const e=cmp();return i++,e;
}
function pct(){let a=isOp('-')||isOp('+')?[3,T[i++][4],pct()]:prim();while(isOp('%')){i++;a=[4,a];}return a;}
let cmp=pct;for(const o of['^','*/','+-','&'])cmp=binary(cmp,[...o]);cmp=binary(cmp,['=','<>','<','>','<=','>=']);
function parse(s){
T=[];RX.lastIndex=0;
while(RX.lastIndex<s.length&&(m=RX.exec(s)))T.push((m[3]=m[3]&&m[3].toUpperCase(),m.slice(1)));
i=0;return cmp();
}
function names(n){
if(!Array.isArray(n))return;
const t=n[0];
if(t==0){const x=M[n[2]*32+n[1]];if(x&&x.a)D.push(x);return;}
if(t==1){for(const f of Fs)if(f.c>=n[1]&&f.c<=n[3]&&f.r>=n[2]&&f.r<=n[4])D.push(f);return;}
for(const k of n)names(k);
}
const fmt=v=>E(v)?v.slice(1):typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
for(const id of fs.readdirSync(I).sort()){
const text=fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8');
M={};const order=[];Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={};
if(s[0]=='='){x.a=parse(s.slice(1));x.c=c;x.r=r;order.push([ref,c,r]),Fs.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x;
}
for(const f of Fs){const s=[],q=[f];while(q.length){const x=q.pop();if(x===f&&s.length){f.v=CI;break;}if(s.includes(x))continue;s.push(x);if(!x.d){D=[];names(x.a);x.d=D;}q.push(...x.d);}}
let out='';
for(const o of order)out+=o[0]+'\t'+fmt(get(o[1],o[2]))+'\n';
fs.mkdirSync(`${O}/${id}`,{recursive:true});
fs.writeFileSync(`${O}/${id}/values.txt`,out);
}
