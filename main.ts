import{readFileSync as rf,writeFileSync as wf,mkdirSync as md,existsSync as ex}from'node:fs';const E=c=>[c],IE=Array.isArray,IR=v=>IE(v)&&v[0]=='R',M=Math,ty=v=>typeof v,th=c=>{throw E(c);},
VL='#VALUE!',NM='#NUM!',NA='#N/A',RF='#REF!',DV='#DIV/0!',NE='#NAME?',CI='#CIRC!',V=()=>E(VL),
iN=v=>ty(v)=='number',iS=v=>ty(v)=='string',iB=v=>ty(v)=='boolean',
PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
FN='SU3 AV7 MI3 MA3 CO5 CO6 IF2 VL7 IN5 MA5 LE4 RI5 LE3 DA4 YE4 MO5 DA3'.split(' ');
let T=[],p=0,cr=[];const io=v=>T[p]==v;const ps=src=>{T=src.match(/"(?:[^"]|"")*"|[\d.]+|<>|<=|>=|[-+*/^&%(),:=<>]|\$?[A-Za-z]+\$?\d*/g)||[];p=0;cr=[];const a=e1(1);return[a,cr];},
e1=mn=>{let a=un();while(PR[T[p]]>=mn){const o=T[p++];a=['o',o,a,e1(PR[o]+1)];}return a;},
un=()=>{if(io('-')||io('+')){const o=T[p++];return['u',o,un()];}let a=pr();while(io('%')){p++;a=['p',a];}return a;},
ro=w=>{const m=iS(w)&&/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m?[m[1].charCodeAt(0)%32,+m[2]]:null;},
pr=()=>{const t=T[p++];if(t==undefined)return E(NE);if(/^[\d.]/.test(t))return['n',+t];if(t[0]=='"')return['s',t.slice(1,-1).replace(/""/g,'"')];
if(t=='('){const a=e1(1);if(io(')'))p++;return a;}
const up=t.toUpperCase();
if(io('(')){p++;const A=[];if(!io(')'))for(;;){A.push(io(',')||io(')')?['0']:e1(1));if(io(',')){p++;continue;}break;}
if(io(')'))p++;return['c',FN.indexOf(up.slice(0,2)+up.length),A];}
if(up=='TRUE'||up=='FALSE')return['b',up=='TRUE'];
const r=ro(t);if(!r)return E(NE);
if(io(':')){p++;const r2=ro(T[p++]);if(!r2)return E(RF);
const nd=['R',M.min(r[0],r2[0]),M.min(r[1],r2[1]),M.max(r[0],r2[0]),M.max(r[1],r2[1])];cr.push(nd);return nd;}
const nd=['r',r[0],r[1]];cr.push(nd);return nd;};
const tn=v=>{if(IE(v))throw v;if(iN(v))return v;if(iB(v))return v?1:0;if(v==null)return 0;const s=v.trim();if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?%?$/i.test(s))th(VL);return parseFloat(s)/(s.endsWith('%')?100:1);},
tt=v=>iS(v)?v:v==null?'':iB(v)?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15))),
tb=v=>iB(v)?v:iN(v)?v!=0:v==null?false:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:th(VL),
cmp=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=iN(b)?0:iS(b)?'':false;if(b==null)b=iN(a)?0:iS(a)?'':false;
const ra='nsb'.indexOf(ty(a)[0]),rb='nsb'.indexOf(ty(b)[0]);if(ra!=rb)return ra<rb?-1:1;
if(iS(a)){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}
return a<b?-1:a>b?1:0;},
EP=-25569,fin=r=>{if(!isFinite(r))th(NM);return r==0?0:r;},ok=v=>{try{tn(v);return 1;}catch{return 0;}};
const so=tx=>{const cs={},ord=[];for(const line of tx.split('\n')){const[ref,ct]=line.split('\t');if(!ref||ct==undefined)continue;
const c=ref.charCodeAt(0)-64,r=+ref.slice(1);let ce;
if(ct[0]=='='){const[ast,refs]=ps(ct.slice(1));ce=[ref,c,r,1,ast,refs];ord.push(ce);}
else ce=[ref,c,r,0,ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?parseFloat(ct):ct];
cs[c+','+r]=ce;}
const cc=new Set(),xp=ce=>{const ou=[];for(const n of ce[5]){if(n[0]=='r'){const t=cs[n[1]+','+n[2]];if(t&&t[3])ou.push(t);}
else for(const t of ord)if(t[1]>=n[1]&&t[1]<=n[3]&&t[2]>=n[2]&&t[2]<=n[4])ou.push(t);}return ou;};
for(const st0 of ord){const sn=new Set(),st=xp(st0);while(st.length){const x=st.pop();if(x==st0){cc.add(st0);break;}if(sn.has(x))continue;sn.add(x);st.push(...xp(x));}}
const gv=(c,r)=>{const ce=cs[c+','+r];if(!ce)return null;if(!ce[3])return ce[4];if(cc.has(ce))return E(CI);if(ce[7])return ce[6];
ce[7]=1;ce[6]=E(CI);try{ce[6]=ev(ce[4]);}catch(e){ce[6]=IE(e)&&!IR(e)?e:V();}return ce[6];},
isR=n=>n[0]=='r'||n[0]=='R',
rg=n=>{if(n[0]=='r')return[[gv(n[1],n[2])],1,1];
const vs=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)vs.push(gv(c,r));return[vs,n[3]-n[1]+1,n[4]-n[2]+1];},
sc=n=>{const v=ev(n);if(IR(v))th(VL);if(IE(v))throw v;return v;},
ia=n=>M.trunc(tn(sc(n))),
lk=(v,vs,tp)=>{let f=-1;for(let i=0;i<vs.length;i++){const c=vs[i];if(c==null||IE(c)||ty(c)!=ty(v))continue;
const m=cmp(c,v);if(tp==0){if(m==0)return i;}else if(tp==1?m>0:m<0)break;else f=i;}return f;},
AR='1919191919192334232312121133111111',
ca=(fi,A)=>{const al=A.length;if(fi<0)return E(NE);const ar=+AR.substr(fi*2,2);if(al<(ar/10|0)||(ar%10<9&&al>ar%10))th(VL);
if(fi==6)return tb(sc(A[0]))?ev(A[1]):al>2?ev(A[2]):false;
if(fi<6){const ns=[];let ct=0,ou='';const fn=(v,fr)=>{if(fi==4){if(fr){if(iN(v))ct++;}else if(!IE(v)&&!IR(v)&&v!=null&&(!iS(v)||ok(v)))ct++;return;}
if(fi==5){if(IE(v))throw v;if(!fr&&IR(v))th(VL);ou+=tt(v);return;}
if(fr){if(IE(v))throw v;iN(v)&&ns.push(v);}
else{if(IR(v))th(VL);ns.push(tn(v));}};
for(const a of A){if(isR(a))for(const v of rg(a)[0])fn(v,true);else{let v;try{v=ev(a);}catch(e){if(fi==4)continue;throw e;}fn(v,false);}}
const sm=ns.reduce((a,b)=>a+b,0);fin(sm);return fi==4?ct:fi==5?ou:fi==2?ns.length?M.min(...ns):0:fi==3?ns.length?M.max(...ns):0:fi==0?sm:ns.length?sm/ns.length:E(DV);}
if(fi==7||fi==9){const v=sc(A[0]);if(v==null)th(NA);if(!isR(A[1]))th(VL);if(fi==9){const tp=al>2?M.sign(ia(A[2])):1,g=rg(A[1]);if(g[2]>1&&g[1]>1)th(NA);const pos=lk(v,g[0],tp);return pos<0?E(NA):pos+1;}
const cl=ia(A[2]),ap=al>3?tb(sc(A[3])):true,g=rg(A[1]);if(cl<1)th(VL);if(cl>g[1])th(RF);const rw=lk(v,g[0].filter((_,i)=>i%g[1]==0),ap?1:0);return rw<0?E(NA):g[0][rw*g[1]+cl-1];}
if(fi==8){if(!isR(A[0]))th(VL);const a=ia(A[1]),b=al>2?ia(A[2]):null,g=rg(A[0]);const rw=b==null?(g[2]==1&&g[1]>1?1:a):a,cl=b==null?(g[2]==1&&g[1]>1?a:1):b;if(rw<1||cl<1)th(VL);if(rw>g[2]||cl>g[1])th(RF);return g[0][(rw-1)*g[1]+cl-1];}
if(fi>9&&fi<13){const s=tt(sc(A[0]));if(fi==12)return s.length;const n=al>1?ia(A[1]):1;if(n<0)th(VL);return fi==10?s.slice(0,n):s.slice(M.max(0,s.length-n));}
if(fi==13){const pt=A.map(ia);if(pt[0]<1900||pt[0]>9999)th(NM);const dt=new Date(0);dt.setUTCFullYear(pt[0],pt[1]-1,pt[2]);const sr=dt.getTime()/864e5-EP;if(sr<61||sr>2958465)th(NM);return sr;}
const sr=M.floor(tn(sc(A[0])));if(sr<61||sr>2958465)th(NM);const dt=new Date((sr+EP)*864e5);return fi==14?dt.getUTCFullYear():fi==15?dt.getUTCMonth()+1:dt.getUTCDate();},
ev=n=>{const[tg,x,y,z]=n;if('nsb'.includes(tg))return x;if(tg=='0'||tg[0]=='#'||tg=='R')return tg=='0'?null:n;if(tg=='r')return gv(x,y);
if(tg=='p'||tg=='u'){const v=sc(tg=='p'?x:y);if(tg=='u'&&x=='+')return v;return fin(tg=='p'?tn(v)/100:-tn(v));}
if(tg=='c')return ca(x,y);
const lv=sc(y);if(PR[x]==1){const m=cmp(lv,sc(z));return x=='='?m==0:x=='<>'?m!=0:x=='<'?m<0:x=='>'?m>0:x=='<='?m<=0:m>=0;}
if(x=='&')return tt(lv)+tt(sc(z));const ln=tn(lv),rn=tn(sc(z));if(x=='/'&&rn==0)th(DV);if(x=='^'&&ln==0&&rn==0)th(NM);if(x=='^'&&ln==0&&rn<0)th(DV);
return fin(x=='+'?ln+rn:x=='-'?ln-rn:x=='*'?ln*rn:x=='/'?ln/rn:M.pow(ln,rn));},
ls=[];for(const ce of ord){let v=cc.has(ce)?E(CI):gv(ce[1],ce[2]);if(IR(v))v=V();ls.push(ce[0]+'\t'+(v==null?'0':IE(v)?v[0]:iB(v)?(v?'TRUE':'FALSE'):iS(v)?JSON.stringify(v):isFinite(v)?''+(v==0?0:v):NM));}
return ls.length?ls.join('\n')+'\n':'';};const pe=process.env,iR=pe.MAKEFUN_INPUT_DIR||'/input',oR=pe.MAKEFUN_OUTPUT_DIR||'/output';
for(let i=1;i<=10;i++){const id='i'+(''+i).padStart(3,0),inp=iR+'/'+id+'/workbook.txt';
if(!ex(inp))continue;md(oR+'/'+id,{recursive:true});wf(oR+'/'+id+'/values.txt',so(rf(inp,'utf8')));}
