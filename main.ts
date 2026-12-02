import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Z='#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|'),Y=i=>({e:Z[i]}),k=v=>v?.e!==undefined,T=v=>k(v)?v:Math.trunc(v),j=x=>Number.isFinite(x)?x:Y(5),H=Date.UTC(1899,11,30),M=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,D=v=>typeof v=='number',E=v=>typeof v=='string',L=v=>typeof v=='boolean',z=v=>D(v)?0:E(v)?1:2;
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const A=s=>[s.charCodeAt()-64,+s.slice(1)];
let NS=[],NR=[],_m;
function P(s){
const t=[...s.matchAll(X)];let i=0;NS=[];NR=[];
const o=v=>t[i]?.[5]===v,G=['=<><=>=','&','+-','*/','^'];
const ex=d=>{let a=d<5?ex(d+1):un();while(t[i]&&G[d]?.includes(t[i][5]))a=['b',t[i++][5],a,ex(d+1)];return a};
const un=()=>{let a=o('-')||o('+')?['u',t[i++][5],un()]:pr();for(;o('%');i++)a=['p',a];return a};
const pr=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(A),n=q?['r',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]];(q?NR:NS).push(n);return n}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(ex(0));i++;return['f',w,a]}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w]}
const e=ex(0);i++;return e;
};
return ex(0);
}
function W(text){
const cells={},fs=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=A(ref),x={c,r,f:ref};if(s[0]==='='){x.a=P(s.slice(1));x.s=NS;x.w=NR;fs.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells[r*32+c]=x}
const u=new Map();
for(const f of fs){const o=new Set();for(const x of f.s){const y=cells[x[2]*32+x[1]];if(y?.a)o.add(y)}for(const q of f.w)for(const y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);u.set(f,o)}
const w=new Set();
for(const f of fs){const s=[f],q=[...u.get(f)];while(q.length){const v=q.pop();if(v===f){w.add(f);break}if(!s.includes(v)){s.push(v);q.push(...u.get(v))}}}
const g=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.a?x.v:w.has(x)?Y(6):x.v===undefined?x.v=e(x.a)??0:x.v};
const N=v=>D(v)?v:v===null?0:k(v)?v:L(v)?v?1:0:(_m=M.exec(v))?+_m[1]/(_m[2]?100:1):Y(1);
const S=v=>E(v)?v:v===null?'':k(v)?v:L(v)?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const B=v=>L(v)?v:k(v)?v:v===null?false:D(v)?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:Y(1);
const Q=(a,b)=>{if(a===null)a=D(b)?0:E(b)?'':false;if(b===null)b=D(a)?0:E(a)?'':false;const x=z(a),y=z(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),v=b.toLowerCase();return u<v?-1:u>v?1:0}return a<b?-1:a>b?1:0};
const R=n=>n[0]==='r'?[n[1],n[2],n[3]??n[1],n[4]??n[2]]:null;
const V=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=R(n);if(q)for(const v of V(q)){if(k(v))return v;if(D(v))o.push(v)}else{const v=N(e(n));if(k(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1;const y=z(v);for(let n=0;n<l.length;n++){const x=l[n];if(x===null||k(x)||z(x)!==y)continue;const o=Q(x,v);if(t===0){if(o===0)return n}else if(t===1?o<=0:o>=0)f=n;else break}return f};
const mm=(a,f)=>{const x=U(a);return k(x)?x:x.reduce(f,x[0]??0)};
function s(a,l){const t=S(e(a[0]));if(k(t))return t;const n=a.length===2?T(N(e(a[1]))):1;if(k(n))return n;if(n<0)return Y(1);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function t(a,n){let v=N(e(a[0]));if(k(v))return v;v=T(v);if(v<61||v>2958465)return Y(5);const d=new Date(H+v*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][n]}
const F={
SUM:a=>{const x=U(a);return k(x)?x:j(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=U(a);if(k(x))return x;if(!x.length)return Y(0);return j(x.reduce((s,y)=>s+y,0)/x.length)},
MIN:a=>mm(a,(m,y)=>y<m?y:m),
MAX:a=>mm(a,(m,y)=>y>m?y:m),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of V(q))if(D(v))n++}else{const v=e(x);if(D(v))n++;else if(L(v)||(E(v)&&!k(N(v))))n++}}return n},
IF:[2,3,a=>{const c=B(e(a[0]));if(k(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=e(a[0]);if(k(v))return v;if(v===null)return Y(4);const q=R(a[1]);if(!q)return Y(1);const col=T(N(e(a[2])));if(k(col))return col;const ap=a.length===4?B(e(a[3])):true;if(k(ap))return ap;if(col<1)return Y(1);if(col>q[2]-q[0]+1)return Y(2);const n=K(v,V([q[0],q[1],q[0],q[3]]),ap?1:0);if(n<0)return Y(4);return g(q[0]+col-1,q[1]+n)}],
INDEX:[2,3,a=>{const q=R(a[0]);if(!q)return Y(1);let row=T(N(e(a[1])));if(k(row))return row;let col=1;if(a.length===3){col=T(N(e(a[2])));if(k(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return Y(1);if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return Y(2);return g(q[0]+col-1,q[1]+row-1)}],
MATCH:[2,3,a=>{const v=e(a[0]);if(k(v))return v;if(v===null)return Y(4);const q=R(a[1]);if(!q)return Y(1);let t=1;if(a.length===3){t=T(N(e(a[2])));if(k(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return Y(4);const n=K(v,V(q),t);return n<0?Y(4):n+1}],
CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?V(q):[e(n)]){const t=S(v);if(k(t))return t;s+=t}}return s},
LEFT:[1,2,a=>s(a,true)],
RIGHT:[1,2,a=>s(a,false)],
LEN:[1,1,a=>{const t=S(e(a[0]));return k(t)?t:t.length}],
DATE:[3,3,a=>{const p=[];for(const n of a){const x=T(N(e(n)));if(k(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return Y(5);const v=(Date.UTC(y,m-1,d)-H)/864e5;return v<61||v>2958465||v!==v?Y(5):v}],
YEAR:[1,1,a=>t(a,0)],
MONTH:[1,1,a=>t(a,1)],
DAY:[1,1,a=>t(a,2)],
};
function e(n){
switch(n[0]){
case'l':return n[1];
case'r':return n.length>3?Y(1):g(n[1],n[2]);
case'n':return Y(3);
case'u':{if(n[1]==='+')return e(n[2]);const x=N(e(n[2]));return k(x)?x:-x||0}
case'p':{const x=N(e(n[1]));return k(x)?x:x/100}
case'f':{if(!Object.hasOwn(F,n[1]))return Y(3);const f=F[n[1]],a=n[2];return f.length===3?(a.length<f[0]||a.length>f[1]?Y(1):f[2](a)):f(a)}
case'b':return h(n[1],e(n[2]),e(n[3]));
}
}
function h(o,a,b){
if(o==='&'){const s=S(a);if(k(s))return s;const t=S(b);return k(t)?t:s+t}
if('=<>'.includes(o[0])){if(k(a))return a;if(k(b))return b;const q=Q(a,b);return o==='='?q===0:o==='<>'?q!==0:o==='<'?q<0:o==='>'?q>0:o==='<='?q<=0:q>=0}
const x=N(a);if(k(x))return x;const y=N(b);if(k(y))return y;
return o==='+'?j(x+y):o==='-'?j(x-y):o==='*'?j(x*y):o==='/'?y===0?Y(0):j(x/y):x===0&&y===0?Y(5):x===0&&y<0?Y(0):Number.isNaN(_m=Math.pow(x,y))?Y(5):j(_m);
}
const m=v=>k(v)?v.e:E(v)?JSON.stringify(v):D(v)?''+(v||0):v===null?'0':v?'TRUE':'FALSE';
return fs.map(x=>x.f+'\t'+m(g(x.c,x.r))+'\n').join('');
}
for(const id of b(I).sort())a(O+'/'+id,{recursive:!0}),d(O+'/'+id+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')));
