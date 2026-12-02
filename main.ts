import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,J,A,U,Y]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(x=>'\x01#'+x);
const E=v=>v?.[0]=='\x01';
const fl=Math.floor,fin=x=>isFinite(x)?x:U;
const tn=v=>typeof v=='number';
const ts=v=>typeof v=='string';
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([_A-Za-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let M,Fs,T,i;
const num=v=>tn(v)?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(a=>a?a[2]?+a[1]/100:+a[1]:V)(NT.exec(v));
const txt=v=>ts(v)?v:v==null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const bln=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:tn(v)?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??V);
const W=v=>E(v)?v:Math.trunc(v);
const N=a=>W(num(ev(a)));
const C=(a,l,h)=>a.length<l|a.length>h;
const od=(a,b)=>{const z=(v,w)=>v??(tn(w)?0:ts(w)?'':false);a=z(a,b);b=z(b,a);const k=v=>tn(v)?[0,v]:ts(v)?[1,v.toLowerCase()]:[2,+!!v],x=k(a),y=k(b);return x[0]-y[0]||(x[1]>y[1])-(x[1]<y[1]);};
const get=(c,r)=>{const x=M[r*32+c];return!x?null:x.v??(x.v=ev(x.a)??0);};
const rc=a=>Array.isArray(a)?a[0]?a[0]==1?a.slice(1):null:[a[1],a[2],a[1],a[2]]:null;
const cs=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?cs(q):[num(ev(x))]){if(E(v))return v;if(tn(v))o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(E(x)||typeof x!=typeof v)continue;const o=od(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break;}}return f;};
const sd=(a,left)=>{if(C(a,1,2))return V;const t=txt(ev(a[0]));if(E(t))return t;const n=a.length==2?N(a[1]):1;return E(n)?n:n<0?V:left?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(C(a,1,1))return V;let n=num(ev(a[0]));if(E(n))return n;n=fl(n);if(n<61|n>2958465)return U;const q=new Date((n-25569)*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k];};
const G=f=>a=>{const x=ns(a);return E(x)?x:f(x);};
const FN={
SUM:G(x=>fin(x.reduce((s,y)=>s+y,0))),AVERAGE:G(x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:G(x=>x.reduce((m,y)=>y<m?y:m,x[0]??0)),MAX:G(x=>x.reduce((m,y)=>y>m?y:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){if(tn(v))n++;else if(!q&&v!=null&&!E(num(v)))n++;}}return n;},
IF:a=>{if(C(a,2,3))return V;const c=bln(ev(a[0]));return E(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(C(a,3,4))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=N(a[2]);if(E(c))return c;const p=a.length==4?bln(ev(a[3])):true;if(E(p))return p;if(c<1|c>q[2]-q[0]+1)return c<1?V:R;const k=L(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:get(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(C(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=N(a[1]);if(E(r))return r;let c=a.length==3?N(a[2]):1;if(E(c))return c;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1|c<1|r>q[3]-q[1]+1|c>q[2]-q[0]+1)return r<1|c<1?V:R;return get(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(C(a,2,3))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=a.length==3?N(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=L(v,cs(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=txt(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(C(a,1,1))return V;const t=txt(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(C(a,3,3))return V;const p=a.map(N);if(p.some(E))return p.find(E);const y=p[0];if(y<1900|y>9999)return U;const mo=y*12+p[1]-1,yy=fl(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+25569+p[2]-1;return s<61|s>2958465|s!=s?U:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
const bin=(op,a,b)=>{if(op=='&'){const s=txt(a),t=txt(b);return E(s)?s:E(t)?t:s+t;}
if(op[0]>'9'&&op[0]<'@'){if(E(a))return a;if(E(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=num(a);if(E(x))return x;const y=num(b);if(E(y))return y;return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):op=='/'?y==0?D:fin(x/y):x==0?y==0?U:y<0?D:0:x**y!=x**y?U:fin(x**y);};
const ev=n=>{if(!Array.isArray(n))return n;const t=n[0];if(t<3)return t?t==1?V:J:get(n[1],n[2]);
if(t<5){const v=ev(n[t==3?2:1]);if(t==3&&n[1]=='+')return v;const x=num(v);return E(x)?x:t==3?-x||0:x/100;}
if(t==5)return(FN[n[1]]||(_=>J))(n[2]);return bin(n[1],ev(n[2]),ev(n[3]));};
const io=v=>T[i]&&T[i][4]==v;
const bn=(n,ops)=>()=>{let a=n(),t;while((t=T[i])&&ops.includes(t[4])){i++;a=[6,t[4],a,n()];}return a;};
const pr=()=>{const t=T[i++];if(t[0]!=null)return+t[0];if(t[1]!=null)return t[1].slice(1,-1).replaceAll('""','"');
if(t[2]!=null){const[a,b]=t[2].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);if(!b)return[0,a[0],a[1]];return[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(t[3]!=null){if(io('(')){i++;const g=[];if(!io(')')){g.push(cmp());while(io(',')){i++;g.push(cmp());}}i++;return[5,t[3],g];}
return{TRUE:true,FALSE:false}[t[3]]??[2];}
return[cmp(),i++][0];};
const pc=()=>{let a=io('-')||io('+')?[3,T[i++][4],pc()]:pr();while(io('%')){i++;a=[4,a];}return a;};
let cmp=pc;for(const o of'^|*/|+-|&|=<> < > <= >='.split('|'))cmp=bn(cmp,o);
const parse=s=>{T=[];RX.lastIndex=0;for(let m;m=RX.exec(s);)T.push(m.slice(1));i=0;return cmp();};
const nm=(n,o=[])=>{if(!Array.isArray(n))return o;const t=n[0];if(t==0){const x=M[n[2]*32+n[1]];if(x&&x.a)o.push(x);}else if(t==1)o.push(...Fs.filter(f=>f.c>=n[1]&&f.c<=n[3]&&f.r>=n[2]&&f.r<=n[4]));else for(const k of n)nm(k,o);return o;};
const fmt=v=>E(v)?v.slice(1):typeof v=='boolean'?(v?'TRUE':'FALSE'):ts(v)?JSON.stringify(v):''+v;
for(const id of fs.readdirSync(I)){const text=fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8');M={};Fs=[];
for(const line of text.split('\n'))if(line){
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={};
if(s[0]=='='){x.a=parse(s.slice(1));x.c=c;x.r=r;x.ref=ref;Fs.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x;
}
for(const f of Fs){const s=new Set,q=[f];while(q.length){const x=q.pop();if(x===f&&s.size){f.v=Y;break;}if(s.has(x))continue;s.add(x);if(!x.d)x.d=nm(x.a);q.push(...x.d);}}
let out='';for(const o of Fs)out+=o.ref+'\t'+fmt(get(o.c,o.r))+'\n';
fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,out);}
