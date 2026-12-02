import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>typeof v=='string'&&v[0]==='#';
const NT=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):'#VALUE!';};
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:v===true?'TRUE':v===false?'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?!!v:{TRUE:true,FALSE:false}[v.toUpperCase()]??'#VALUE!';
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(a,b)=>a??(typeof b=='number'?0:typeof b=='string'?'':b&&false);
const C=(a,b)=>{a=z(a,b);b=z(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0;}return a<b?-1:a>b?1:0;};
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|.))/y;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let Y;
function P(s,u,v){
 const T=[];let m,i=0;TK.lastIndex=0;Y=0;
 while(i<s.length){m=TK.exec(s);if(!m)break;i=TK.lastIndex;T.push(m[1]?+m[1]:m[2]??m[3]?.replaceAll('$','')??m[4]?.toUpperCase()??m[5]);}
 i=0;
 const pm=()=>{
  const t=T[i++];
  if(typeof t=='number')return['l',t];
  if(t[0]==='"')return['l',t.slice(1,-1).replaceAll('""','"')];
  if(t==='('){const x=pc(1);i++;return x;}
  if(/^[A-Z]\d/.test(t)){const p=t.split(':'),x=p[0],y=p[1]||x,a=x.charCodeAt(0)-64,r=+x.slice(1),b=y.charCodeAt(0)-64,s=+y.slice(1);if(a<=u&&u<=b&&r<=v&&v<=s)Y=1;return p[1]?['g',a,r,b,s]:['r',a,r];}
  if(T[i]==='('){i++;const g=[];while(T[i]!==')'){g.push(pc(1));i+=T[i]===',';}i++;return['f',t,g];}
  if(t==='TRUE'||t==='FALSE')return['l',t==='TRUE'];
  return['w',t];
 };
 const pc=d=>{let a=T[i]==='-'?(i++,['-',pc(6)]):pm();while(T[i]==='%'){i++;a=['%',a];}for(;;){const p=PR[T[i]];if(!p||p<d)break;a=['b',T[i++],a,pc(p+1)];}return a;};
 return pc(1);
}
let A;
const g=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(x.b)return'#CIRC!';if(!x.f||x.v!==undefined)return x.v;x.b=1;x.v=ev(x.a)??0;x.b=0;return x.v;};
const q=n=>n&&n[0]==='g'?n:n&&n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=r=>{const o=[];for(let y=r[2],c;y<=r[4];y++)for(c=r[1];c<=r[3];c++)o.push(g(c,y));return o;};
const ns=a=>{const o=[];for(const n of a){const r=q(n);if(r){for(const v of cs(r)){if(e(v))return v;typeof v=='number'&&o.push(v);}}else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;const w=R(v);for(let k=0;k<l.length;k++){const x=l[k];if(e(x)||R(x)!==w)continue;const o=C(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k;}else if(t!==0)break;}return f;};
const W=a=>N(ev(a));
const sd=(a,l)=>{const t=T(ev(a[0]));if(e(t))return t;const n=a[1]?W(a[1]):1;return l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,k)=>{const v=N(ev(a[0]));if(e(v))return v;const d=new Date((v-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const SA=(a,u)=>{const x=ns(a);if(e(x))return x;if(u&&!x.length)return'#DIV/0!';let s=0;for(const v of x)s+=v;return u?s/x.length:s;};
const MM=(a,d)=>{const x=ns(a);if(e(x))return x;let m=x.length?x[0]:0;for(const v of x)if(d>0?v>m:v<m)m=v;return m;};
const VM=(a,u)=>{const v=ev(a[0]);if(e(v))return v;const r=q(a[1]);if(!r)return'#VALUE!';if(u){const col=W(a[2]);const ap=a.length===4?B(ev(a[3])):true;if(col>r[3]-r[1]+1)return'#REF!';const k=lk(v,cs(['g',r[1],r[2],r[1],r[4]]),ap?1:0);return k<0?'#N/A':g(r[1]+col-1,r[2]+k);}let t=a.length===3?W(a[2]):1;const k=lk(v,cs(r),t);return k<0?'#N/A':k+1;};
const H={
 SUM:a=>SA(a,0),AVERAGE:a=>SA(a,1),MIN:a=>MM(a,-1),MAX:a=>MM(a,1),
 COUNT:a=>{let n=0;for(const x of a){const r=q(x);if(r){for(const v of cs(r))typeof v=='number'&&n++;continue;}const v=ev(x);if(v!==null&&!e(v)&&!e(N(v)))n++;}return n;},
 IF:a=>{const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
 VLOOKUP:a=>VM(a,1),
 INDEX:a=>{const r=q(a[0]);if(!r)return'#VALUE!';let row=W(a[1]),col=a.length===3?W(a[2]):1;if(row<1)return'#VALUE!';if(row+r[2]>r[4]+1||col+r[1]>r[3]+1)return'#REF!';return g(r[1]+col-1,r[2]+row-1);},
 MATCH:a=>VM(a,0),
 CONCAT:a=>{let s='';for(const x of a){const r=q(x);for(const v of r?cs(r):[ev(x)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
 LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
 LEN:a=>{const t=T(ev(a[0]));return e(t)?t:t.length;},
 DATE:a=>{const p=a.map(W);if(p[0]<1900||p[0]>9999)return'#NUM!';const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s!==s?'#NUM!':s;},
 YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
const bo=(op,a,b)=>{
 if(op==='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t;}
 if(PR[op]===1){if(e(a))return a;if(e(b))return b;const o=C(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
 const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
 if(op==='/')return y===0?'#DIV/0!':x/y;
 if(op==='^'){if(x===0&&y===0)return'#NUM!';if(x===0&&y<0)return'#DIV/0!';const p=Math.pow(x,y);return p!==p?'#NUM!':p;}
 return op==='+'?x+y:op==='-'?x-y:x*y;
};
const ev=n=>{if(!n)return'#VALUE!';switch(n[0]){
 case'l':return n[1];case'r':return g(n[1],n[2]);case'g':return'#VALUE!';case'w':return'#NAME?';
 case'-':case'%':{const x=N(ev(n[1]));return e(x)?x:n[0]==='-'?-x:x/100;}
 case'b':return bo(n[1],ev(n[2]),ev(n[3]));
 case'f':{const f=H[n[1]];return f?f(n[2]):'#NAME?';}
}};
const fm=v=>e(v)?v:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
const cn=s=>s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?[\d.]+$/.test(s)?+s:s;
function run(t){
 const fs=[];A={};
 for(const l of t.split('\n')){if(!l)continue;const[r,ct]=l.split('\t');const x={ref:r,c:r.charCodeAt(0)-64,r:+r.slice(1)};x.f=ct[0]==='=';if(x.f){x.a=P(ct.slice(1),x.c,x.r);x.b=Y;fs.push(x);}else x.v=cn(ct);A[x.r*32+x.c]=x;}
 return fs.map(f=>f.ref+'\t'+fm(g(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
