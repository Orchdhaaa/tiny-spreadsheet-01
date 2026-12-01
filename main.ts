import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as e}from'node:fs';
const T=x=>{throw{e:x}},I=v=>v&&v.e,D=Date.UTC(1899,11,30),V='#VALUE!',Z='#DIV/0!',N='#NUM!',Y='#REF!',X='#N/A',W='#NAME?',Q='#CIRC!',RR=/^\$?([A-Za-z])\$?([1-9]\d{0,2})/;
let S,P,RF,cells;
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
function cv(v,m){if(I(v))throw v;if(v==null)return m?m==1?'':false:0;if(typeof v=='number')return m?m==1?+v.toPrecision(15)+'':v!==0:v;if(typeof v=='boolean')return m?m==1?v?'TRUE':'FALSE':v:+v;if(m==1)return v;
if(m==2){let s=v.toLowerCase();return{true:true,false:false}[s]??T(V)}let s=v.trim(),w=/^([+-]?(\d*\.?\d+)([eE][+-]?\d+)?)(%?)$/.exec(s);if(!w)T(V);return +w[1]/(w[4]?100:1)}
function typ(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cmp(x,y){let z=[0,'',false];if(x==null)x=z[typ(y)];if(y==null)y=z[typ(x)];let u=typ(x),w=typ(y);if(u-w)return u<w?-1:1;if(u==1){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0}
function sk(){while(S[P]==' ')P++}
const OP=[['<>','<=','>=','=','<','>'],['&'],['+','-'],['*','/'],['^']];
function pe(l){let n=l<5?pe(l+1):pr();for(;l<5;){sk();let o=OP[l].find(o=>S.startsWith(o,P));if(!o)break;P+=o.length;n=[o,n,pe(l+1)]}return n}
function rf(){let q=RR.exec(S.slice(P));if(!q)return null;P+=q[0].length;return[(q[1].charCodeAt(0)&31)-1,+q[2]]}
function pr(){sk();let c=S[P],z=S.slice(P),l;
if(c=='-'|c=='+'){P++;return[c,pr()]}
if(c>='0'&c<='9'){let e=P;while(S[e]>='0'&S[e]<='9'|S[e]=='.')e++;l=['n',+S.slice(P,e)];P=e}
else if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(z);P+=m[0].length;l=['s',m[1].replace(/""/g,'"')]}
else if(c=='('){P++;l=pe(0);sk();if(S[P]==')')P++}
else{let r=rf();if(r){let[col,row]=r;sk();if(S[P]==':'){P++;sk();let[c2,r2]=rf(),e=Math.min(col,c2),g=Math.min(row,r2),h=Math.max(col,c2),j=Math.max(row,r2);for(let y=g;y<=j;y++)for(let x=e;x<=h;x++)RF.push(x*1000+y);l=['R',e,g,h,j]}else{RF.push(col*1000+row);l=['r',col,row]}}
else{let m=/^[A-Za-z]\w*/.exec(z);if(m){P+=m[0].length;let u=m[0].toUpperCase();if(u=='TRUE'|u=='FALSE')l=['b',u=='TRUE'];else{sk();if(S[P]=='('){P++;let a=[];sk();while(S[P]!=')'){a.push(pe(0));sk();if(S[P]==',')P++}P++;l=['c',u,a]}else l=['N']}}else l=['N']}}
for(sk();S[P]=='%';sk()){P++;l=['%',l]}
return l}
function G(n){return n[0]=='r'?[n[1],n[2],n[1],n[2]]:n.length==5?n.slice(1):null}
function K(n){let g=G(n),k=[];if(g)for(let r=g[1],c;r<=g[3];r++)for(c=g[0];c<=g[2];c++)k.push(c*1000+r);return g?k:null}
function th(v){if(I(v))throw v;return v}
function it(x,f,g){let ks=K(x);if(ks)ks.forEach(k=>f(th(cellVal(k))));else(g||f)(th(ev(x)))}
function ac(a,l,h){if(a.length<l|a.length>h)T(V)}
function gi(x){return Math.trunc(cv(ev(x),0))}
function lk(v,ks,t){let b=-1,i=-1;for(const k of ks){i++;let c=cellVal(k);if(typeof c!==typeof v)continue;let d=cmp(c,v);if(!t){if(!d)return i}else if(t>0?d<=0:d>=0)b=i;else break}return b}
function call(f,a){
if('SUM AVERAGE MIN MAX'.includes(f)){let s=0,c=0,mn=1/0,mx=-1/0,ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};for(const x of a)it(x,v=>typeof v=='number'&&ad(v),v=>ad(cv(v,0)));if(f=='SUM')return isFinite(s)?s:T(N);if(f=='AVERAGE'){if(!c)T(Z);let y=s/c;return isFinite(y)?y:T(N)}return c?(f=='MIN'?mn:mx):0}
if(f=='COUNT'){let c=0;for(const x of a){let ks=K(x);if(ks){for(const k of ks)if(typeof cellVal(k)=='number')c++}else try{let v=ev(x);if(v===+v|typeof v=='boolean')c++;else if(typeof v=='string'){cv(v,0);c++}}catch(e){}}return c}
if(f=='CONCAT'){let s='';for(const x of a)it(x,v=>s+=cv(v,1));return s}
if(f=='IF'){ac(a,2,3);let c=cv(ev(a[0]),2);if(c)return ev(a[1]);return a[2]?ev(a[2]):false}
if(f=='LEFT'|f=='RIGHT'){ac(a,1,2);let t=cv(ev(a[0]),1),n=a[1]?gi(a[1]):1;if(n<0)T(V);return f=='LEFT'?t.slice(0,n):t.slice(t.length-n)}
if(f=='LEN'){ac(a,1,1);return cv(ev(a[0]),1).length}
if(f=='DATE'){ac(a,3,3);let y=gi(a[0]),m=gi(a[1]),d=gi(a[2]),s=(Date.UTC(y,m-1,d)-D)/864e5;if(y<1900|y>9999|!isFinite(s)|s<61|s>2958465)T(N);return s}
if('YEAR MONTH DAY'.includes(f)){ac(a,1,1);let s=Math.floor(cv(ev(a[0]),0));if(s<61|s>2958465)T(N);let dt=new Date(D+s*864e5);return f=='YEAR'?dt.getUTCFullYear():f=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(f=='VLOOKUP'){ac(a,3,4);let v=th(ev(a[0]));if(v==null)T(X);let g=G(a[1]);if(!g)T(V);let col=gi(a[2]),ap=a[3]?cv(ev(a[3]),2):true;if(col<1)T(V);if(col>g[2]-g[0]+1)T(Y);let p=lk(v,K(['R',g[0],g[1],g[0],g[3]]),ap);if(p<0)T(X);return cellVal((g[0]+col-1)*1000+g[1]+p)}
if(f=='INDEX'){ac(a,2,3);let g=G(a[0]);if(!g)T(V);let v=gi(a[1]),row,col;if(!a[2]){let w=g[1]==g[3]&g[2]>g[0];row=w?1:v;col=w?v:1}else{row=v;col=gi(a[2])}if(row<1|col<1)T(V);if(row>g[3]-g[1]+1|col>g[2]-g[0]+1)T(Y);return cellVal((g[0]+col-1)*1000+g[1]+row-1)}
if(f=='MATCH'){ac(a,2,3);let v=th(ev(a[0]));if(v==null)T(X);let g=G(a[1]);if(!g)T(V);let t=a[2]?Math.sign(gi(a[2])):1;if(g[3]>g[1]&g[2]>g[0])T(X);let p=lk(v,K(a[1]),t);return p<0?{e:X}:p+1}
T(W)}
function ev(n){if(n.length==2){let t=n[0];if(t>'-')return n[1];let v=ev(n[1]);return t=='+'?v:cv(v,0)*(t=='-'?-1:.01)}if(n.length==1)T(W);let t=n[0];
if(t=='r')return cellVal(n[1]*1000+n[2]);if(t=='R')T(V);if(t=='c')return call(n[1],n[2]);let o=t,l=th(ev(n[1])),r=th(ev(n[2]));
if(o=='&')return cv(l,1)+cv(r,1);if(o[0]=='='|o[0]=='<'|o[0]=='>'){let c=cmp(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}l=cv(l,0);r=cv(r,0);
if(o=='^'&!l){r?r<0&&T(Z):T(N)}let x=o=='+'?l+r:o=='-'?l-r:o=='*'?l*r:o=='/'?(r?l/r:T(Z)):l**r;if(!isFinite(x))T(N);return x}
function cellVal(k){let c=cells[k];if(!c||c.v!==undefined)return c?c.v:null;try{return c.v=ev(c.f)}catch(e){return c.v=e}}
for(const id of a(IN)){cells={};let ord=[];
for(const ln of b(IN+'/'+id+'/workbook.txt','utf8').split('\n').filter(l=>l)){let[ref,ct]=ln.split('\t');let k=(ref.charCodeAt(0)-65)*1000+ +ref.slice(1);if(ct[0]=='='){S=ct.slice(1);P=0;RF=[];cells[k]={f:pe(0),rf:RF};ord.push([ref,k])}else cells[k]={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'|ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}}
for(const[r,k]of ord){let s=new Set(),q=[k];while(q.length){let u=q.pop();for(const v of cells[u].rf)if(cells[v]?.f&&!s.has(v))s.add(v),q.push(v)}if(s.has(k))cells[k].v={e:Q}}
let out='',d=OU+'/'+id;for(const[r,k]of ord){let v=cellVal(k);out+=r+'\t'+(v==null?'0':I(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n'}
e(d,{recursive:true});c(d+'/values.txt',out)}
