/**
* @vue/shared v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function ns(e){
const t=Object.create(null);

for(const n of e.split(",")){
t[n]=1;
}

return n=>n in t
}const X={},wt=[],Be=()=>{},Ao=()=>!1,_n=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),ss=e=>e.startsWith("onUpdate:"),fe=Object.assign,rs=(e,t)=>{
const n=e.indexOf(t);n>-1&&e.splice(n,1)
},Eo=Object.prototype.hasOwnProperty,z=(e,t)=>Eo.call(e,t),O=Array.isArray,St=e=>vn(e)==="[object Map]",or=e=>vn(e)==="[object Set]",D=e=>typeof e=="function",re=e=>typeof e=="string",ot=e=>typeof e=="symbol",ne=e=>e!==null&&typeof e=="object",ir=e=>(ne(e)||D(e))&&D(e.then)&&D(e.catch),lr=Object.prototype.toString,vn=e=>lr.call(e),Io=e=>vn(e).slice(8,-1),cr=e=>vn(e)==="[object Object]",os=e=>re(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Dt=ns(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),yn=e=>{
const t=Object.create(null);

return n=>t[n]||(t[n]=e(n))
},Po=/-(\w)/g,st=yn(e=>e.replace(Po,(t,n)=>n?n.toUpperCase():"")),Mo=/\B([A-Z])/g,it=yn(e=>e.replace(Mo,"-$1").toLowerCase()),ar=yn(e=>e.charAt(0).toUpperCase()+e.slice(1)),Mn=yn(e=>e?`on${ar(e)}`:""),nt=(e,t)=>!Object.is(e,t),nn=(e,...t)=>{
for(let n=0;n<e.length;n++){
e[n](...t)
}
},fr=(e,t,n,s=!1)=>{
Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})
},Vn=e=>{
const t=parseFloat(e);

return isNaN(t)?e:t
},Fo=e=>{
const t=re(e)?Number(e):NaN;

return isNaN(t)?e:t
};let Cs;const Cn=()=>Cs||(Cs=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ce(e){
if(O(e)){
const t={};

for(let n=0;n<e.length;n++){
const s=e[n],r=re(s)?Do(s):ce(s);

if(r){
for(const o in r){
t[o]=r[o]
}
}
}

return t
}else if(re(e)||ne(e)){
return e
}
}const Oo=/;(?![^(]*\))/g,Lo=/:([^]+)/,Ro=/\/\*[^]*?\*\//g;function Do(e){
const t={};

return e.replace(Ro,"").split(Oo).forEach(n=>{
if(n){
const s=n.split(Lo);s.length>1&&(t[s[0].trim()]=s[1].trim())
}
}),t
}function Bt(e){
let t="";

if(re(e)){
t=e;
}else if(O(e)){
for(let n=0;n<e.length;n++){
const s=Bt(e[n]);s&&(t+=s+" ")
}
}else if(ne(e)){
for(const n in e){
e[n]&&(t+=n+" ");
}
}

return t.trim()
}const Ho="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",ko=ns(Ho);function ur(e){
return!!e||e===""
}const dr=e=>!!(e&&e.__v_isRef===!0),cn=e=>re(e)?e:e==null?"":O(e)||ne(e)&&(e.toString===lr||!D(e.toString))?dr(e)?cn(e.value):JSON.stringify(e,hr,2):String(e),hr=(e,t)=>dr(t)?hr(e,t.value):St(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,r],o)=>(n[Fn(s,o)+" =>"]=r,n),{})}:or(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Fn(n))}:ot(t)?Fn(t):ne(t)&&!O(t)&&!cr(t)?String(t):t,Fn=(e,t="")=>{
var n;

return ot(e)?`Symbol(${(n=e.description)!=null?n:t})`:e
};/**
* @vue/reactivity v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Te;class No{
constructor(t=!1){
this.detached=t,this._active=!0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Te,!t&&Te&&(this.index=(Te.scopes||(Te.scopes=[])).push(this)-1)
}get active(){
return this._active
}pause(){
if(this._active){
this._isPaused=!0;let t,n;

if(this.scopes){
for(t=0,n=this.scopes.length;t<n;t++){
this.scopes[t].pause();
}
}

for(t=0,n=this.effects.length;t<n;t++){
this.effects[t].pause()
}
}
}resume(){
if(this._active&&this._isPaused){
this._isPaused=!1;let t,n;

if(this.scopes){
for(t=0,n=this.scopes.length;t<n;t++){
this.scopes[t].resume();
}
}

for(t=0,n=this.effects.length;t<n;t++){
this.effects[t].resume()
}
}
}run(t){
if(this._active){
const n=Te;

try{
return Te=this,t()
}finally{
Te=n
}
}
}on(){
Te=this
}off(){
Te=this.parent
}stop(t){
if(this._active){
this._active=!1;let n,s;

for(n=0,s=this.effects.length;n<s;n++){
this.effects[n].stop();
}

for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++){
this.cleanups[n]();
}

if(this.cleanups.length=0,this.scopes){
for(n=0,s=this.scopes.length;n<s;n++){
this.scopes[n].stop(!0);
}

this.scopes.length=0
}

if(!this.detached&&this.parent&&!t){
const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)
}

this.parent=void 0
}
}
}function $o(){
return Te
}let te;const On=new WeakSet;class pr{
constructor(t){
this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Te&&Te.active&&Te.effects.push(this)
}pause(){
this.flags|=64
}resume(){
this.flags&64&&(this.flags&=-65,On.has(this)&&(On.delete(this),this.trigger()))
}notify(){
this.flags&2&&!(this.flags&32)||this.flags&8||mr(this)
}run(){
if(!(this.flags&1)){
return this.fn();
}

this.flags|=2,xs(this),br(this);const t=te,n=Re;te=this,Re=!0;

try{
return this.fn()
}finally{
_r(this),te=t,Re=n,this.flags&=-3
}
}stop(){
if(this.flags&1){
for(let t=this.deps;t;t=t.nextDep){
cs(t);
}

this.deps=this.depsTail=void 0,xs(this),this.onStop&&this.onStop(),this.flags&=-2
}
}trigger(){
this.flags&64?On.add(this):this.scheduler?this.scheduler():this.runIfDirty()
}runIfDirty(){
Wn(this)&&this.run()
}get dirty(){
return Wn(this)
}
}let gr=0,Ht,kt;function mr(e,t=!1){
if(e.flags|=8,t){
e.next=kt,kt=e;

return
}

e.next=Ht,Ht=e
}function is(){
gr++
}function ls(){
if(--gr>0){
return;
}

if(kt){
let t=kt;

for(kt=void 0;t;){
const n=t.next;t.next=void 0,t.flags&=-9,t=n
}
}

let e;

for(;Ht;){
let t=Ht;

for(Ht=void 0;t;){
const n=t.next;

if(t.next=void 0,t.flags&=-9,t.flags&1){
try{
t.trigger()
}catch(s){
e||(e=s)
}
}

t=n
}
}

if(e){
throw e
}
}function br(e){
for(let t=e.deps;t;t=t.nextDep){
t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t
}
}function _r(e){
let t,n=e.depsTail,s=n;

for(;s;){
const r=s.prevDep;s.version===-1?(s===n&&(n=r),cs(s),jo(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r
}

e.deps=t,e.depsTail=n
}function Wn(e){
for(let t=e.deps;t;t=t.nextDep){
if(t.dep.version!==t.version||t.dep.computed&&(vr(t.dep.computed)||t.dep.version!==t.version)){
return!0;
}
}

return!!e._dirty
}function vr(e){
if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Vt)){
return;
}

e.globalVersion=Vt;const t=e.dep;

if(e.flags|=2,t.version>0&&!e.isSSR&&e.deps&&!Wn(e)){
e.flags&=-3;

return
}

const n=te,s=Re;te=e,Re=!0;

try{
br(e);const r=e.fn(e._value);(t.version===0||nt(r,e._value))&&(e._value=r,t.version++)
}catch(r){
throw t.version++,r
}finally{
te=n,Re=s,_r(e),e.flags&=-3
}
}function cs(e,t=!1){
const{dep:n,prevSub:s,nextSub:r}=e;

if(s&&(s.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){
n.computed.flags&=-5;

for(let o=n.computed.deps;o;o=o.nextDep){
cs(o,!0)
}
}

!t&&!--n.sc&&n.map&&n.map.delete(n.key)
}function jo(e){
const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)
}let Re=!0;const yr=[];function lt(){
yr.push(Re),Re=!1
}function ct(){
const e=yr.pop();Re=e===void 0?!0:e
}function xs(e){
const{cleanup:t}=e;

if(e.cleanup=void 0,t){
const n=te;te=void 0;

try{
t()
}finally{
te=n
}
}
}let Vt=0;class Uo{
constructor(t,n){
this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0
}
}class as{
constructor(t){
this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0
}track(t){
if(!te||!Re||te===this.computed){
return;
}

let n=this.activeLink;

if(n===void 0||n.sub!==te){
n=this.activeLink=new Uo(te,this),te.deps?(n.prevDep=te.depsTail,te.depsTail.nextDep=n,te.depsTail=n):te.deps=te.depsTail=n,Cr(n);
}else if(n.version===-1&&(n.version=this.version,n.nextDep)){
const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=te.depsTail,n.nextDep=void 0,te.depsTail.nextDep=n,te.depsTail=n,te.deps===n&&(te.deps=s)
}

return n
}trigger(t){
this.version++,Vt++,this.notify(t)
}notify(t){
is();

try{
for(let n=this.subs;n;n=n.prevSub){
n.sub.notify()&&n.sub.dep.notify()
}
}finally{
ls()
}
}
}function Cr(e){
if(e.dep.sc++,e.sub.flags&4){
const t=e.dep.computed;

if(t&&!e.dep.subs){
t.flags|=20;

for(let s=t.deps;s;s=s.nextDep){
Cr(s)
}
}

const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e
}
}const Kn=new WeakMap,gt=Symbol(""),qn=Symbol(""),Wt=Symbol("");function he(e,t,n){
if(Re&&te){
let s=Kn.get(e);s||Kn.set(e,s=new Map);let r=s.get(n);r||(s.set(n,r=new as),r.map=s,r.key=n),r.track()
}
}function qe(e,t,n,s,r,o){
const i=Kn.get(e);

if(!i){
Vt++;

return
}

const l=c=>{
c&&c.trigger()
};

if(is(),t==="clear"){
i.forEach(l);
}else{
const c=O(e),d=c&&os(n);

if(c&&n==="length"){
const f=Number(s);i.forEach((h,v)=>{
(v==="length"||v===Wt||!ot(v)&&v>=f)&&l(h)
})
}else {
switch((n!==void 0||i.has(void 0))&&l(i.get(n)),d&&l(i.get(Wt)),t){
case"add":c?d&&l(i.get("length")):(l(i.get(gt)),St(e)&&l(i.get(qn)));break;case"delete":c||(l(i.get(gt)),St(e)&&l(i.get(qn)));break;case"set":St(e)&&l(i.get(gt));break
}
}
}

ls()
}function yt(e){
const t=W(e);

return t===e?t:(he(t,"iterate",Wt),Le(e)?t:t.map(pe))
}function xn(e){
return he(e=W(e),"iterate",Wt),e
}const Bo={__proto__:null,[Symbol.iterator](){
return Ln(this,Symbol.iterator,pe)
},concat(...e){
return yt(this).concat(...e.map(t=>O(t)?yt(t):t))
},entries(){
return Ln(this,"entries",e=>(e[1]=pe(e[1]),e))
},every(e,t){
return Ve(this,"every",e,t,void 0,arguments)
},filter(e,t){
return Ve(this,"filter",e,t,n=>n.map(pe),arguments)
},find(e,t){
return Ve(this,"find",e,t,pe,arguments)
},findIndex(e,t){
return Ve(this,"findIndex",e,t,void 0,arguments)
},findLast(e,t){
return Ve(this,"findLast",e,t,pe,arguments)
},findLastIndex(e,t){
return Ve(this,"findLastIndex",e,t,void 0,arguments)
},forEach(e,t){
return Ve(this,"forEach",e,t,void 0,arguments)
},includes(...e){
return Rn(this,"includes",e)
},indexOf(...e){
return Rn(this,"indexOf",e)
},join(e){
return yt(this).join(e)
},lastIndexOf(...e){
return Rn(this,"lastIndexOf",e)
},map(e,t){
return Ve(this,"map",e,t,void 0,arguments)
},pop(){
return Ot(this,"pop")
},push(...e){
return Ot(this,"push",e)
},reduce(e,...t){
return ws(this,"reduce",e,t)
},reduceRight(e,...t){
return ws(this,"reduceRight",e,t)
},shift(){
return Ot(this,"shift")
},some(e,t){
return Ve(this,"some",e,t,void 0,arguments)
},splice(...e){
return Ot(this,"splice",e)
},toReversed(){
return yt(this).toReversed()
},toSorted(e){
return yt(this).toSorted(e)
},toSpliced(...e){
return yt(this).toSpliced(...e)
},unshift(...e){
return Ot(this,"unshift",e)
},values(){
return Ln(this,"values",pe)
}};function Ln(e,t,n){
const s=xn(e),r=s[t]();

return s!==e&&!Le(e)&&(r._next=r.next,r.next=()=>{
const o=r._next();

return o.value&&(o.value=n(o.value)),o
}),r
}const Vo=Array.prototype;function Ve(e,t,n,s,r,o){
const i=xn(e),l=i!==e&&!Le(e),c=i[t];

if(c!==Vo[t]){
const h=c.apply(e,o);

return l?pe(h):h
}

let d=n;i!==e&&(l?d=function(h,v){
return n.call(this,pe(h),v,e)
}:n.length>2&&(d=function(h,v){
return n.call(this,h,v,e)
}));const f=c.call(i,d,s);

return l&&r?r(f):f
}function ws(e,t,n,s){
const r=xn(e);let o=n;

return r!==e&&(Le(e)?n.length>3&&(o=function(i,l,c){
return n.call(this,i,l,c,e)
}):o=function(i,l,c){
return n.call(this,i,pe(l),c,e)
}),r[t](o,...s)
}function Rn(e,t,n){
const s=W(e);he(s,"iterate",Wt);const r=s[t](...n);

return(r===-1||r===!1)&&hs(n[0])?(n[0]=W(n[0]),s[t](...n)):r
}function Ot(e,t,n=[]){
lt(),is();const s=W(e)[t].apply(e,n);

return ls(),ct(),s
}const Wo=ns("__proto__,__v_isRef,__isVue"),xr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(ot));function Ko(e){
ot(e)||(e=String(e));const t=W(this);

return he(t,"has",e),t.hasOwnProperty(e)
}class wr{
constructor(t=!1,n=!1){
this._isReadonly=t,this._isShallow=n
}get(t,n,s){
if(n==="__v_skip"){
return t.__v_skip;
}

const r=this._isReadonly,o=this._isShallow;

if(n==="__v_isReactive"){
return!r;
}

if(n==="__v_isReadonly"){
return r;
}

if(n==="__v_isShallow"){
return o;
}

if(n==="__v_raw"){
return s===(r?o?ti:Er:o?Ar:Tr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;
}

const i=O(t);

if(!r){
let c;

if(i&&(c=Bo[n])){
return c;
}

if(n==="hasOwnProperty"){
return Ko
}
}

const l=Reflect.get(t,n,me(t)?t:s);

return(ot(n)?xr.has(n):Wo(n))||(r||he(t,"get",n),o)?l:me(l)?i&&os(n)?l:l.value:ne(l)?r?Ir(l):us(l):l
}
}class Sr extends wr{
constructor(t=!1){
super(!1,t)
}set(t,n,s,r){
let o=t[n];

if(!this._isShallow){
const c=mt(o);

if(!Le(s)&&!mt(s)&&(o=W(o),s=W(s)),!O(t)&&me(o)&&!me(s)){
return c?!1:(o.value=s,!0)
}
}

const i=O(t)&&os(n)?Number(n)<t.length:z(t,n),l=Reflect.set(t,n,s,me(t)?t:r);

return t===W(r)&&(i?nt(s,o)&&qe(t,"set",n,s):qe(t,"add",n,s)),l
}deleteProperty(t,n){
const s=z(t,n);t[n];const r=Reflect.deleteProperty(t,n);

return r&&s&&qe(t,"delete",n,void 0),r
}has(t,n){
const s=Reflect.has(t,n);

return(!ot(n)||!xr.has(n))&&he(t,"has",n),s
}ownKeys(t){
return he(t,"iterate",O(t)?"length":gt),Reflect.ownKeys(t)
}
}class qo extends wr{
constructor(t=!1){
super(!0,t)
}set(t,n){
return!0
}deleteProperty(t,n){
return!0
}
}const zo=new Sr,Go=new qo,Jo=new Sr(!0);const zn=e=>e,Xt=e=>Reflect.getPrototypeOf(e);function Yo(e,t,n){
return function(...s){
const r=this.__v_raw,o=W(r),i=St(o),l=e==="entries"||e===Symbol.iterator&&i,c=e==="keys"&&i,d=r[e](...s),f=n?zn:t?Gn:pe;

return!t&&he(o,"iterate",c?qn:gt),{next(){
const{value:h,done:v}=d.next();

return v?{value:h,done:v}:{value:l?[f(h[0]),f(h[1])]:f(h),done:v}
},[Symbol.iterator](){
return this
}}
}
}function Qt(e){
return function(...t){
return e==="delete"?!1:e==="clear"?void 0:this
}
}function Zo(e,t){
const n={get(r){
const o=this.__v_raw,i=W(o),l=W(r);e||(nt(r,l)&&he(i,"get",r),he(i,"get",l));const{has:c}=Xt(i),d=t?zn:e?Gn:pe;

if(c.call(i,r)){
return d(o.get(r));
}

if(c.call(i,l)){
return d(o.get(l));
}

o!==i&&o.get(r)
},get size(){
const r=this.__v_raw;

return!e&&he(W(r),"iterate",gt),Reflect.get(r,"size",r)
},has(r){
const o=this.__v_raw,i=W(o),l=W(r);

return e||(nt(r,l)&&he(i,"has",r),he(i,"has",l)),r===l?o.has(r):o.has(r)||o.has(l)
},forEach(r,o){
const i=this,l=i.__v_raw,c=W(l),d=t?zn:e?Gn:pe;

return!e&&he(c,"iterate",gt),l.forEach((f,h)=>r.call(o,d(f),d(h),i))
}};

return fe(n,e?{add:Qt("add"),set:Qt("set"),delete:Qt("delete"),clear:Qt("clear")}:{add(r){
!t&&!Le(r)&&!mt(r)&&(r=W(r));const o=W(this);

return Xt(o).has.call(o,r)||(o.add(r),qe(o,"add",r,r)),this
},set(r,o){
!t&&!Le(o)&&!mt(o)&&(o=W(o));const i=W(this),{has:l,get:c}=Xt(i);let d=l.call(i,r);d||(r=W(r),d=l.call(i,r));const f=c.call(i,r);

return i.set(r,o),d?nt(o,f)&&qe(i,"set",r,o):qe(i,"add",r,o),this
},delete(r){
const o=W(this),{has:i,get:l}=Xt(o);let c=i.call(o,r);c||(r=W(r),c=i.call(o,r)),l&&l.call(o,r);const d=o.delete(r);

return c&&qe(o,"delete",r,void 0),d
},clear(){
const r=W(this),o=r.size!==0,i=r.clear();

return o&&qe(r,"clear",void 0,void 0),i
}}),["keys","values","entries",Symbol.iterator].forEach(r=>{
n[r]=Yo(r,e,t)
}),n
}function fs(e,t){
const n=Zo(e,t);

return(s,r,o)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_raw"?s:Reflect.get(z(n,r)&&r in s?n:s,r,o)
}const Xo={get:fs(!1,!1)},Qo={get:fs(!1,!0)},ei={get:fs(!0,!1)};const Tr=new WeakMap,Ar=new WeakMap,Er=new WeakMap,ti=new WeakMap;function ni(e){
switch(e){
case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0
}
}function si(e){
return e.__v_skip||!Object.isExtensible(e)?0:ni(Io(e))
}function us(e){
return mt(e)?e:ds(e,!1,zo,Xo,Tr)
}function ri(e){
return ds(e,!1,Jo,Qo,Ar)
}function Ir(e){
return ds(e,!0,Go,ei,Er)
}function ds(e,t,n,s,r){
if(!ne(e)||e.__v_raw&&!(t&&e.__v_isReactive)){
return e;
}

const o=r.get(e);

if(o){
return o;
}

const i=si(e);

if(i===0){
return e;
}

const l=new Proxy(e,i===2?s:n);

return r.set(e,l),l
}function Tt(e){
return mt(e)?Tt(e.__v_raw):!!(e&&e.__v_isReactive)
}function mt(e){
return!!(e&&e.__v_isReadonly)
}function Le(e){
return!!(e&&e.__v_isShallow)
}function hs(e){
return e?!!e.__v_raw:!1
}function W(e){
const t=e&&e.__v_raw;

return t?W(t):e
}function oi(e){
return!z(e,"__v_skip")&&Object.isExtensible(e)&&fr(e,"__v_skip",!0),e
}const pe=e=>ne(e)?us(e):e,Gn=e=>ne(e)?Ir(e):e;function me(e){
return e?e.__v_isRef===!0:!1
}function Ke(e){
return ii(e,!1)
}function ii(e,t){
return me(e)?e:new li(e,t)
}class li{
constructor(t,n){
this.dep=new as,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:W(t),this._value=n?t:pe(t),this.__v_isShallow=n
}get value(){
return this.dep.track(),this._value
}set value(t){
const n=this._rawValue,s=this.__v_isShallow||Le(t)||mt(t);t=s?t:W(t),nt(t,n)&&(this._rawValue=t,this._value=s?t:pe(t),this.dep.trigger())
}
}function ci(e){
return me(e)?e.value:e
}const ai={get:(e,t,n)=>t==="__v_raw"?e:ci(Reflect.get(e,t,n)),set:(e,t,n,s)=>{
const r=e[t];

return me(r)&&!me(n)?(r.value=n,!0):Reflect.set(e,t,n,s)
}};function Pr(e){
return Tt(e)?e:new Proxy(e,ai)
}class fi{
constructor(t,n,s){
this.fn=t,this.setter=n,this._value=void 0,this.dep=new as(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Vt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s
}notify(){
if(this.flags|=16,!(this.flags&8)&&te!==this){
return mr(this,!0),!0
}
}get value(){
const t=this.dep.track();

return vr(this),t&&(t.version=this.dep.version),this._value
}set value(t){
this.setter&&this.setter(t)
}
}function ui(e,t,n=!1){
let s,r;

return D(e)?s=e:(s=e.get,r=e.set),new fi(s,r,n)
}const en={},an=new WeakMap;let ht;function di(e,t=!1,n=ht){
if(n){
let s=an.get(n);s||an.set(n,s=[]),s.push(e)
}
}function hi(e,t,n=X){
const{immediate:s,deep:r,once:o,scheduler:i,augmentJob:l,call:c}=n,d=x=>r?x:Le(x)||r===!1||r===0?ze(x,1):ze(x);let f,h,v,S,M=!1,L=!1;

if(me(e)?(h=()=>e.value,M=Le(e)):Tt(e)?(h=()=>d(e),M=!0):O(e)?(L=!0,M=e.some(x=>Tt(x)||Le(x)),h=()=>e.map(x=>{
if(me(x)){
return x.value;
}

if(Tt(x)){
return d(x);
}

if(D(x)){
return c?c(x,2):x()
}
})):D(e)?t?h=c?()=>c(e,2):e:h=()=>{
if(v){
lt();

try{
v()
}finally{
ct()
}
}

const x=ht;ht=f;

try{
return c?c(e,3,[S]):e(S)
}finally{
ht=x
}
}:h=Be,t&&r){
const x=h,H=r===!0?1/0:r;h=()=>ze(x(),H)
}

const Q=$o(),N=()=>{
f.stop(),Q&&Q.active&&rs(Q.effects,f)
};

if(o&&t){
const x=t;t=(...H)=>{
x(...H),N()
}
}

let j=L?new Array(e.length).fill(en):en;const I=x=>{
if(!(!(f.flags&1)||!f.dirty&&!x)){
if(t){
const H=f.run();

if(r||M||(L?H.some((k,Z)=>nt(k,j[Z])):nt(H,j))){
v&&v();const k=ht;ht=f;

try{
const Z=[H,j===en?void 0:L&&j[0]===en?[]:j,S];c?c(t,3,Z):t(...Z),j=H
}finally{
ht=k
}
}
}else {
f.run()
}
}
};

return l&&l(I),f=new pr(h),f.scheduler=i?()=>i(I,!1):I,S=x=>di(x,!1,f),v=f.onStop=()=>{
const x=an.get(f);

if(x){
if(c){
c(x,4);
}else {
for(const H of x){
H();
}
}

an.delete(f)
}
},t?s?I(!0):j=f.run():i?i(I.bind(null,!0),!0):f.run(),N.pause=f.pause.bind(f),N.resume=f.resume.bind(f),N.stop=N,N
}function ze(e,t=1/0,n){
if(t<=0||!ne(e)||e.__v_skip||(n=n||new Set,n.has(e))){
return e;
}

if(n.add(e),t--,me(e)){
ze(e.value,t,n);
}else if(O(e)){
for(let s=0;s<e.length;s++){
ze(e[s],t,n);
}
}else if(or(e)||St(e)){
e.forEach(s=>{
ze(s,t,n)
});
}else if(cr(e)){
for(const s in e){
ze(e[s],t,n);
}

for(const s of Object.getOwnPropertySymbols(e)){
Object.prototype.propertyIsEnumerable.call(e,s)&&ze(e[s],t,n)
}
}

return e
}/**
* @vue/runtime-core v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Jt(e,t,n,s){
try{
return s?e(...s):e()
}catch(r){
wn(r,t,n)
}
}function De(e,t,n,s){
if(D(e)){
const r=Jt(e,t,n,s);

return r&&ir(r)&&r.catch(o=>{
wn(o,t,n)
}),r
}

if(O(e)){
const r=[];

for(let o=0;o<e.length;o++){
r.push(De(e[o],t,n,s));
}

return r
}
}function wn(e,t,n,s=!0){
const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:i}=t&&t.appContext.config||X;

if(t){
let l=t.parent;const c=t.proxy,d=`https://vuejs.org/error-reference/#runtime-${n}`;

for(;l;){
const f=l.ec;

if(f){
for(let h=0;h<f.length;h++){
if(f[h](e,c,d)===!1){
return
}
}
}

l=l.parent
}

if(o){
lt(),Jt(o,null,10,[e,c,d]),ct();

return
}
}

pi(e,n,r,s,i)
}function pi(e,t,n,s=!0,r=!1){
if(r){
throw e;
}

console.error(e)
}const ve=[];let je=-1;const At=[];let Qe=null,Ct=0;const Mr=Promise.resolve();let fn=null;function Fr(e){
const t=fn||Mr;

return e?t.then(this?e.bind(this):e):t
}function gi(e){
let t=je+1,n=ve.length;

for(;t<n;){
const s=t+n>>>1,r=ve[s],o=Kt(r);o<e||o===e&&r.flags&2?t=s+1:n=s
}

return t
}function ps(e){
if(!(e.flags&1)){
const t=Kt(e),n=ve[ve.length-1];!n||!(e.flags&2)&&t>=Kt(n)?ve.push(e):ve.splice(gi(t),0,e),e.flags|=1,Or()
}
}function Or(){
fn||(fn=Mr.then(Rr))
}function mi(e){
O(e)?At.push(...e):Qe&&e.id===-1?Qe.splice(Ct+1,0,e):e.flags&1||(At.push(e),e.flags|=1),Or()
}function Ss(e,t,n=je+1){
for(;n<ve.length;n++){
const s=ve[n];

if(s&&s.flags&2){
if(e&&s.id!==e.uid){
continue;
}

ve.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)
}
}
}function Lr(e){
if(At.length){
const t=[...new Set(At)].sort((n,s)=>Kt(n)-Kt(s));

if(At.length=0,Qe){
Qe.push(...t);

return
}

for(Qe=t,Ct=0;Ct<Qe.length;Ct++){
const n=Qe[Ct];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2
}

Qe=null,Ct=0
}
}const Kt=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Rr(e){
try{
for(je=0;je<ve.length;je++){
const t=ve[je];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Jt(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))
}
}finally{
for(;je<ve.length;je++){
const t=ve[je];t&&(t.flags&=-2)
}

je=-1,ve.length=0,Lr(),fn=null,(ve.length||At.length)&&Rr()
}
}let Ee=null,Dr=null;function un(e){
const t=Ee;

return Ee=e,Dr=e&&e.type.__scopeId||null,t
}function dn(e,t=Ee,n){
if(!t||e._n){
return e;
}

const s=(...r)=>{
s._d&&Ds(-1);const o=un(t);let i;

try{
i=e(...r)
}finally{
un(o),s._d&&Ds(1)
}

return i
};

return s._n=!0,s._c=!0,s._d=!0,s
}function bi(e,t){
if(Ee===null){
return e;
}

const n=In(Ee),s=e.dirs||(e.dirs=[]);

for(let r=0;r<t.length;r++){
let[o,i,l,c=X]=t[r];o&&(D(o)&&(o={mounted:o,updated:o}),o.deep&&ze(i),s.push({dir:o,instance:n,value:i,oldValue:void 0,arg:l,modifiers:c}))
}

return e
}function ft(e,t,n,s){
const r=e.dirs,o=t&&t.dirs;

for(let i=0;i<r.length;i++){
const l=r[i];o&&(l.oldValue=o[i].value);let c=l.dir[s];c&&(lt(),De(c,n,8,[e.el,l,e,t]),ct())
}
}const _i=Symbol("_vte"),Hr=e=>e.__isTeleport,et=Symbol("_leaveCb"),tn=Symbol("_enterCb");function kr(){
const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};

return ms(()=>{
e.isMounted=!0
}),Kr(()=>{
e.isUnmounting=!0
}),e
}const Oe=[Function,Array],Nr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Oe,onEnter:Oe,onAfterEnter:Oe,onEnterCancelled:Oe,onBeforeLeave:Oe,onLeave:Oe,onAfterLeave:Oe,onLeaveCancelled:Oe,onBeforeAppear:Oe,onAppear:Oe,onAfterAppear:Oe,onAppearCancelled:Oe},$r=e=>{
const t=e.subTree;

return t.component?$r(t.component):t
},vi={name:"BaseTransition",props:Nr,setup(e,{slots:t}){
const n=po(),s=kr();

return()=>{
const r=t.default&&gs(t.default(),!0);

if(!r||!r.length){
return;
}

const o=jr(r),i=W(e),{mode:l}=i;

if(s.isLeaving){
return Dn(o);
}

const c=Ts(o);

if(!c){
return Dn(o);
}

let d=qt(c,i,s,n,h=>d=h);c.type!==Ce&&bt(c,d);let f=n.subTree&&Ts(n.subTree);

if(f&&f.type!==Ce&&!pt(c,f)&&$r(n).type!==Ce){
let h=qt(f,i,s,n);

if(bt(f,h),l==="out-in"&&c.type!==Ce){
return s.isLeaving=!0,h.afterLeave=()=>{
s.isLeaving=!1,n.job.flags&8||n.update(),delete h.afterLeave,f=void 0
},Dn(o);
}

l==="in-out"&&c.type!==Ce?h.delayLeave=(v,S,M)=>{
const L=Ur(s,f);L[String(f.key)]=f,v[et]=()=>{
S(),v[et]=void 0,delete d.delayedLeave,f=void 0
},d.delayedLeave=()=>{
M(),delete d.delayedLeave,f=void 0
}
}:f=void 0
}else {
f&&(f=void 0);
}

return o
}
}};function jr(e){
let t=e[0];

if(e.length>1){
for(const n of e){
if(n.type!==Ce){
t=n;break
}
}
}

return t
}const yi=vi;function Ur(e,t){
const{leavingVNodes:n}=e;let s=n.get(t.type);

return s||(s=Object.create(null),n.set(t.type,s)),s
}function qt(e,t,n,s,r){
const{appear:o,mode:i,persisted:l=!1,onBeforeEnter:c,onEnter:d,onAfterEnter:f,onEnterCancelled:h,onBeforeLeave:v,onLeave:S,onAfterLeave:M,onLeaveCancelled:L,onBeforeAppear:Q,onAppear:N,onAfterAppear:j,onAppearCancelled:I}=t,x=String(e.key),H=Ur(n,e),k=(R,U)=>{
R&&De(R,s,9,U)
},Z=(R,U)=>{
const G=U[1];k(R,U),O(R)?R.every(A=>A.length<=1)&&G():R.length<=1&&G()
},ie={mode:i,persisted:l,beforeEnter(R){
let U=c;

if(!n.isMounted){
if(o){
U=Q||c;
}else {
return;
}
}

R[et]&&R[et](!0);const G=H[x];G&&pt(e,G)&&G.el[et]&&G.el[et](),k(U,[R])
},enter(R){
let U=d,G=f,A=h;

if(!n.isMounted){
if(o){
U=N||d,G=j||f,A=I||h;
}else {
return;
}
}

let J=!1;const se=R[tn]=be=>{
J||(J=!0,be?k(A,[R]):k(G,[R]),ie.delayedLeave&&ie.delayedLeave(),R[tn]=void 0)
};U?Z(U,[R,se]):se()
},leave(R,U){
const G=String(e.key);

if(R[tn]&&R[tn](!0),n.isUnmounting){
return U();
}

k(v,[R]);let A=!1;const J=R[et]=se=>{
A||(A=!0,U(),se?k(L,[R]):k(M,[R]),R[et]=void 0,H[G]===e&&delete H[G])
};H[G]=e,S?Z(S,[R,J]):J()
},clone(R){
const U=qt(R,t,n,s,r);

return r&&r(U),U
}};

return ie
}function Dn(e){
if(Sn(e)){
return e=rt(e),e.children=null,e
}
}function Ts(e){
if(!Sn(e)){
return Hr(e.type)&&e.children?jr(e.children):e;
}

const{shapeFlag:t,children:n}=e;

if(n){
if(t&16){
return n[0];
}

if(t&32&&D(n.default)){
return n.default()
}
}
}function bt(e,t){
e.shapeFlag&6&&e.component?(e.transition=t,bt(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t
}function gs(e,t=!1,n){
let s=[],r=0;

for(let o=0;o<e.length;o++){
let i=e[o];const l=n==null?i.key:String(n)+String(i.key!=null?i.key:o);i.type===Ae?(i.patchFlag&128&&r++,s=s.concat(gs(i.children,t,l))):(t||i.type!==Ce)&&s.push(l!=null?rt(i,{key:l}):i)
}

if(r>1){
for(let o=0;o<s.length;o++){
s[o].patchFlag=-2;
}
}

return s
}function Br(e){
e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]
}function hn(e,t,n,s,r=!1){
if(O(e)){
e.forEach((M,L)=>hn(M,t&&(O(t)?t[L]:t),n,s,r));

return
}

if(Nt(s)&&!r){
s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&hn(e,t,n,s.component.subTree);

return
}

const o=s.shapeFlag&4?In(s.component):s.el,i=r?null:o,{i:l,r:c}=e,d=t&&t.r,f=l.refs===X?l.refs={}:l.refs,h=l.setupState,v=W(h),S=h===X?()=>!1:M=>z(v,M);

if(d!=null&&d!==c&&(re(d)?(f[d]=null,S(d)&&(h[d]=null)):me(d)&&(d.value=null)),D(c)){
Jt(c,l,12,[i,f]);
}else{
const M=re(c),L=me(c);

if(M||L){
const Q=()=>{
if(e.f){
const N=M?S(c)?h[c]:f[c]:c.value;r?O(N)&&rs(N,o):O(N)?N.includes(o)||N.push(o):M?(f[c]=[o],S(c)&&(h[c]=f[c])):(c.value=[o],e.k&&(f[e.k]=c.value))
}else {
M?(f[c]=i,S(c)&&(h[c]=i)):L&&(c.value=i,e.k&&(f[e.k]=i))
}
};i?(Q.id=-1,Se(Q,n)):Q()
}
}
}Cn().requestIdleCallback;Cn().cancelIdleCallback;const Nt=e=>!!e.type.__asyncLoader,Sn=e=>e.type.__isKeepAlive;function Ci(e,t){
Vr(e,"a",t)
}function xi(e,t){
Vr(e,"da",t)
}function Vr(e,t,n=ge){
const s=e.__wdc||(e.__wdc=()=>{
let r=n;

for(;r;){
if(r.isDeactivated){
return;
}

r=r.parent
}

return e()
});

if(Tn(t,s,n),n){
let r=n.parent;

for(;r&&r.parent;){
Sn(r.parent.vnode)&&wi(s,t,n,r),r=r.parent
}
}
}function wi(e,t,n,s){
const r=Tn(t,e,s,!0);qr(()=>{
rs(s[t],r)
},n)
}function Tn(e,t,n=ge,s=!1){
if(n){
const r=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...i)=>{
lt();const l=Yt(n),c=De(t,n,e,i);

return l(),ct(),c
});

return s?r.unshift(o):r.push(o),o
}
}const Ge=e=>(t,n=ge)=>{
(!Gt||e==="sp")&&Tn(e,(...s)=>t(...s),n)
},Si=Ge("bm"),ms=Ge("m"),Ti=Ge("bu"),Wr=Ge("u"),Kr=Ge("bum"),qr=Ge("um"),Ai=Ge("sp"),Ei=Ge("rtg"),Ii=Ge("rtc");function Pi(e,t=ge){
Tn("ec",e,t)
}const Mi=Symbol.for("v-ndc");function As(e,t,n,s){
let r;const o=n,i=O(e);

if(i||re(e)){
const l=i&&Tt(e);let c=!1;l&&(c=!Le(e),e=xn(e)),r=new Array(e.length);

for(let d=0,f=e.length;d<f;d++){
r[d]=t(c?pe(e[d]):e[d],d,void 0,o)
}
}else if(typeof e=="number"){
r=new Array(e);

for(let l=0;l<e;l++){
r[l]=t(l+1,l,void 0,o)
}
}else if(ne(e)){
if(e[Symbol.iterator]){
r=Array.from(e,(l,c)=>t(l,c,void 0,o));
}else{
const l=Object.keys(e);r=new Array(l.length);

for(let c=0,d=l.length;c<d;c++){
const f=l[c];r[c]=t(e[f],f,c,o)
}
}
}else {
r=[];
}

return r
}const Jn=e=>e?go(e)?In(e):Jn(e.parent):null,$t=fe(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Jn(e.parent),$root:e=>Jn(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Gr(e),$forceUpdate:e=>e.f||(e.f=()=>{
ps(e.update)
}),$nextTick:e=>e.n||(e.n=Fr.bind(e.proxy)),$watch:e=>Xi.bind(e)}),Hn=(e,t)=>e!==X&&!e.__isScriptSetup&&z(e,t),Fi={get({_:e},t){
if(t==="__v_skip"){
return!0;
}

const{ctx:n,setupState:s,data:r,props:o,accessCache:i,type:l,appContext:c}=e;let d;

if(t[0]!=="$"){
const S=i[t];

if(S!==void 0){
switch(S){
case 1:return s[t];case 2:return r[t];case 4:return n[t];case 3:return o[t]
}
}else{
if(Hn(s,t)){
return i[t]=1,s[t];
}

if(r!==X&&z(r,t)){
return i[t]=2,r[t];
}

if((d=e.propsOptions[0])&&z(d,t)){
return i[t]=3,o[t];
}

if(n!==X&&z(n,t)){
return i[t]=4,n[t];
}

Yn&&(i[t]=0)
}
}

const f=$t[t];let h,v;

if(f){
return t==="$attrs"&&he(e.attrs,"get",""),f(e);
}

if((h=l.__cssModules)&&(h=h[t])){
return h;
}

if(n!==X&&z(n,t)){
return i[t]=4,n[t];
}

if(v=c.config.globalProperties,z(v,t)){
return v[t]
}
},set({_:e},t,n){
const{data:s,setupState:r,ctx:o}=e;

return Hn(r,t)?(r[t]=n,!0):s!==X&&z(s,t)?(s[t]=n,!0):z(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)
},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:r,propsOptions:o}},i){
let l;

return!!n[i]||e!==X&&z(e,i)||Hn(t,i)||(l=o[0])&&z(l,i)||z(s,i)||z($t,i)||z(r.config.globalProperties,i)
},defineProperty(e,t,n){
return n.get!=null?e._.accessCache[t]=0:z(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)
}};function Es(e){
return O(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e
}let Yn=!0;function Oi(e){
const t=Gr(e),n=e.proxy,s=e.ctx;Yn=!1,t.beforeCreate&&Is(t.beforeCreate,e,"bc");const{data:r,computed:o,methods:i,watch:l,provide:c,inject:d,created:f,beforeMount:h,mounted:v,beforeUpdate:S,updated:M,activated:L,deactivated:Q,beforeDestroy:N,beforeUnmount:j,destroyed:I,unmounted:x,render:H,renderTracked:k,renderTriggered:Z,errorCaptured:ie,serverPrefetch:R,expose:U,inheritAttrs:G,components:A,directives:J,filters:se}=t;

if(d&&Li(d,s,null),i){
for(const q in i){
const B=i[q];D(B)&&(s[q]=B.bind(n))
}
}

if(r){
const q=r.call(n,n);ne(q)&&(e.data=us(q))
}

if(Yn=!0,o){
for(const q in o){
const B=o[q],xe=D(B)?B.bind(n,n):D(B.get)?B.get.bind(n,n):Be,Pe=!D(B)&&D(B.set)?B.set.bind(n):Be,Me=yl({get:xe,set:Pe});Object.defineProperty(s,q,{enumerable:!0,configurable:!0,get:()=>Me.value,set:ye=>Me.value=ye})
}
}

if(l){
for(const q in l){
zr(l[q],s,n,q);
}
}

if(c){
const q=D(c)?c.call(n):c;Reflect.ownKeys(q).forEach(B=>{
$i(B,q[B])
})
}

f&&Is(f,e,"c");function ee(q,B){
O(B)?B.forEach(xe=>q(xe.bind(n))):B&&q(B.bind(n))
}

if(ee(Si,h),ee(ms,v),ee(Ti,S),ee(Wr,M),ee(Ci,L),ee(xi,Q),ee(Pi,ie),ee(Ii,k),ee(Ei,Z),ee(Kr,j),ee(qr,x),ee(Ai,R),O(U)){
if(U.length){
const q=e.exposed||(e.exposed={});U.forEach(B=>{
Object.defineProperty(q,B,{get:()=>n[B],set:xe=>n[B]=xe})
})
}else {
e.exposed||(e.exposed={});
}
}

H&&e.render===Be&&(e.render=H),G!=null&&(e.inheritAttrs=G),A&&(e.components=A),J&&(e.directives=J),R&&Br(e)
}function Li(e,t,n=Be){
O(e)&&(e=Zn(e));

for(const s in e){
const r=e[s];let o;ne(r)?"default"in r?o=sn(r.from||s,r.default,!0):o=sn(r.from||s):o=sn(r),me(o)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>o.value,set:i=>o.value=i}):t[s]=o
}
}function Is(e,t,n){
De(O(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)
}function zr(e,t,n,s){
let r=s.includes(".")?co(n,s):()=>n[s];

if(re(e)){
const o=t[e];D(o)&&rn(r,o)
}else if(D(e)){
rn(r,e.bind(n));
}else if(ne(e)){
if(O(e)){
e.forEach(o=>zr(o,t,n,s));
}else{
const o=D(e.handler)?e.handler.bind(n):t[e.handler];D(o)&&rn(r,o,e)
}
}
}function Gr(e){
const t=e.type,{mixins:n,extends:s}=t,{mixins:r,optionsCache:o,config:{optionMergeStrategies:i}}=e.appContext,l=o.get(t);let c;

return l?c=l:!r.length&&!n&&!s?c=t:(c={},r.length&&r.forEach(d=>pn(c,d,i,!0)),pn(c,t,i)),ne(t)&&o.set(t,c),c
}function pn(e,t,n,s=!1){
const{mixins:r,extends:o}=t;o&&pn(e,o,n,!0),r&&r.forEach(i=>pn(e,i,n,!0));

for(const i in t){
if(!(s&&i==="expose")){
const l=Ri[i]||n&&n[i];e[i]=l?l(e[i],t[i]):t[i]
}
}

return e
}const Ri={data:Ps,props:Ms,emits:Ms,methods:Rt,computed:Rt,beforeCreate:_e,created:_e,beforeMount:_e,mounted:_e,beforeUpdate:_e,updated:_e,beforeDestroy:_e,beforeUnmount:_e,destroyed:_e,unmounted:_e,activated:_e,deactivated:_e,errorCaptured:_e,serverPrefetch:_e,components:Rt,directives:Rt,watch:Hi,provide:Ps,inject:Di};function Ps(e,t){
return t?e?function(){
return fe(D(e)?e.call(this,this):e,D(t)?t.call(this,this):t)
}:t:e
}function Di(e,t){
return Rt(Zn(e),Zn(t))
}function Zn(e){
if(O(e)){
const t={};

for(let n=0;n<e.length;n++){
t[e[n]]=e[n];
}

return t
}

return e
}function _e(e,t){
return e?[...new Set([].concat(e,t))]:t
}function Rt(e,t){
return e?fe(Object.create(null),e,t):t
}function Ms(e,t){
return e?O(e)&&O(t)?[...new Set([...e,...t])]:fe(Object.create(null),Es(e),Es(t??{})):t
}function Hi(e,t){
if(!e){
return t;
}

if(!t){
return e;
}

const n=fe(Object.create(null),e);

for(const s in t){
n[s]=_e(e[s],t[s]);
}

return n
}function Jr(){
return{app:null,config:{isNativeTag:Ao,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}
}let ki=0;function Ni(e,t){
return function(s,r=null){
D(s)||(s=fe({},s)),r!=null&&!ne(r)&&(r=null);const o=Jr(),i=new WeakSet,l=[];let c=!1;const d=o.app={_uid:ki++,_component:s,_props:r,_container:null,_context:o,_instance:null,version:Cl,get config(){
return o.config
},set config(f){},use(f,...h){
return i.has(f)||(f&&D(f.install)?(i.add(f),f.install(d,...h)):D(f)&&(i.add(f),f(d,...h))),d
},mixin(f){
return o.mixins.includes(f)||o.mixins.push(f),d
},component(f,h){
return h?(o.components[f]=h,d):o.components[f]
},directive(f,h){
return h?(o.directives[f]=h,d):o.directives[f]
},mount(f,h,v){
if(!c){
const S=d._ceVNode||ae(s,r);

return S.appContext=o,v===!0?v="svg":v===!1&&(v=void 0),e(S,f,v),c=!0,d._container=f,f.__vue_app__=d,In(S.component)
}
},onUnmount(f){
l.push(f)
},unmount(){
c&&(De(l,d._instance,16),e(null,d._container),delete d._container.__vue_app__)
},provide(f,h){
return o.provides[f]=h,d
},runWithContext(f){
const h=Et;Et=d;

try{
return f()
}finally{
Et=h
}
}};

return d
}
}let Et=null;function $i(e,t){
if(ge){
let n=ge.provides;const s=ge.parent&&ge.parent.provides;s===n&&(n=ge.provides=Object.create(s)),n[e]=t
}
}function sn(e,t,n=!1){
const s=ge||Ee;

if(s||Et){
const r=Et?Et._context.provides:s?s.parent==null?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;

if(r&&e in r){
return r[e];
}

if(arguments.length>1){
return n&&D(t)?t.call(s&&s.proxy):t
}
}
}const Yr={},Zr=()=>Object.create(Yr),Xr=e=>Object.getPrototypeOf(e)===Yr;function ji(e,t,n,s=!1){
const r={},o=Zr();e.propsDefaults=Object.create(null),Qr(e,t,r,o);

for(const i in e.propsOptions[0]){
i in r||(r[i]=void 0);
}

n?e.props=s?r:ri(r):e.type.props?e.props=r:e.props=o,e.attrs=o
}function Ui(e,t,n,s){
const{props:r,attrs:o,vnode:{patchFlag:i}}=e,l=W(r),[c]=e.propsOptions;let d=!1;

if((s||i>0)&&!(i&16)){
if(i&8){
const f=e.vnode.dynamicProps;

for(let h=0;h<f.length;h++){
let v=f[h];

if(An(e.emitsOptions,v)){
continue;
}

const S=t[v];

if(c){
if(z(o,v)){
S!==o[v]&&(o[v]=S,d=!0);
}else{
const M=st(v);r[M]=Xn(c,l,M,S,e,!1)
}
}else {
S!==o[v]&&(o[v]=S,d=!0)
}
}
}
}else{
Qr(e,t,r,o)&&(d=!0);let f;

for(const h in l){
(!t||!z(t,h)&&((f=it(h))===h||!z(t,f)))&&(c?n&&(n[h]!==void 0||n[f]!==void 0)&&(r[h]=Xn(c,l,h,void 0,e,!0)):delete r[h]);
}

if(o!==l){
for(const h in o){
(!t||!z(t,h))&&(delete o[h],d=!0)
}
}
}

d&&qe(e.attrs,"set","")
}function Qr(e,t,n,s){
const[r,o]=e.propsOptions;let i=!1,l;

if(t){
for(let c in t){
if(Dt(c)){
continue;
}

const d=t[c];let f;r&&z(r,f=st(c))?!o||!o.includes(f)?n[f]=d:(l||(l={}))[f]=d:An(e.emitsOptions,c)||(!(c in s)||d!==s[c])&&(s[c]=d,i=!0)
}
}

if(o){
const c=W(n),d=l||X;

for(let f=0;f<o.length;f++){
const h=o[f];n[h]=Xn(r,c,h,d[h],e,!z(d,h))
}
}

return i
}function Xn(e,t,n,s,r,o){
const i=e[n];

if(i!=null){
const l=z(i,"default");

if(l&&s===void 0){
const c=i.default;

if(i.type!==Function&&!i.skipFactory&&D(c)){
const{propsDefaults:d}=r;

if(n in d){
s=d[n];
}else{
const f=Yt(r);s=d[n]=c.call(null,t),f()
}
}else {
s=c;
}

r.ce&&r.ce._setProp(n,s)
}

i[0]&&(o&&!l?s=!1:i[1]&&(s===""||s===it(n))&&(s=!0))
}

return s
}const Bi=new WeakMap;function eo(e,t,n=!1){
const s=n?Bi:t.propsCache,r=s.get(e);

if(r){
return r;
}

const o=e.props,i={},l=[];let c=!1;

if(!D(e)){
const f=h=>{
c=!0;const[v,S]=eo(h,t,!0);fe(i,v),S&&l.push(...S)
};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)
}

if(!o&&!c){
return ne(e)&&s.set(e,wt),wt;
}

if(O(o)){
for(let f=0;f<o.length;f++){
const h=st(o[f]);Fs(h)&&(i[h]=X)
}
}else if(o){
for(const f in o){
const h=st(f);

if(Fs(h)){
const v=o[f],S=i[h]=O(v)||D(v)?{type:v}:fe({},v),M=S.type;let L=!1,Q=!0;

if(O(M)){
for(let N=0;N<M.length;++N){
const j=M[N],I=D(j)&&j.name;

if(I==="Boolean"){
L=!0;break
}else {
I==="String"&&(Q=!1)
}
}
}else {
L=D(M)&&M.name==="Boolean";
}

S[0]=L,S[1]=Q,(L||z(S,"default"))&&l.push(h)
}
}
}

const d=[i,l];

return ne(e)&&s.set(e,d),d
}function Fs(e){
return e[0]!=="$"&&!Dt(e)
}const to=e=>e[0]==="_"||e==="$stable",bs=e=>O(e)?e.map(Ue):[Ue(e)],Vi=(e,t,n)=>{
if(t._n){
return t;
}

const s=dn((...r)=>bs(t(...r)),n);

return s._c=!1,s
},no=(e,t,n)=>{
const s=e._ctx;

for(const r in e){
if(to(r)){
continue;
}

const o=e[r];

if(D(o)){
t[r]=Vi(r,o,s);
}else if(o!=null){
const i=bs(o);t[r]=()=>i
}
}
},so=(e,t)=>{
const n=bs(t);e.slots.default=()=>n
},ro=(e,t,n)=>{
for(const s in t){
(n||s!=="_")&&(e[s]=t[s])
}
},Wi=(e,t,n)=>{
const s=e.slots=Zr();

if(e.vnode.shapeFlag&32){
const r=t._;r?(ro(s,t,n),n&&fr(s,"_",r,!0)):no(t,s)
}else {
t&&so(e,t)
}
},Ki=(e,t,n)=>{
const{vnode:s,slots:r}=e;let o=!0,i=X;

if(s.shapeFlag&32){
const l=t._;l?n&&l===1?o=!1:ro(r,t,n):(o=!t.$stable,no(t,r)),i=t
}else {
t&&(so(e,t),i={default:1});
}

if(o){
for(const l in r){
!to(l)&&i[l]==null&&delete r[l]
}
}
},Se=ol;function qi(e){
return zi(e)
}function zi(e,t){
const n=Cn();n.__VUE__=!0;const{insert:s,remove:r,patchProp:o,createElement:i,createText:l,createComment:c,setText:d,setElementText:f,parentNode:h,nextSibling:v,setScopeId:S=Be,insertStaticContent:M}=e,L=(a,u,p,g=null,m=null,b=null,w=void 0,C=null,y=!!u.dynamicChildren)=>{
if(a===u){
return;
}

a&&!pt(a,u)&&(g=at(a),ye(a,m,b,!0),a=null),u.patchFlag===-2&&(y=!1,u.dynamicChildren=null);const{type:_,ref:P,shapeFlag:T}=u;

switch(_){
case En:Q(a,u,p,g);break;case Ce:N(a,u,p,g);break;case Nn:a==null&&j(u,p,g,w);break;case Ae:A(a,u,p,g,m,b,w,C,y);break;default:T&1?H(a,u,p,g,m,b,w,C,y):T&6?J(a,u,p,g,m,b,w,C,y):(T&64||T&128)&&_.process(a,u,p,g,m,b,w,C,y,Ye)
}

P!=null&&m&&hn(P,a&&a.ref,b,u||a,!u)
},Q=(a,u,p,g)=>{
if(a==null){
s(u.el=l(u.children),p,g);
}else{
const m=u.el=a.el;u.children!==a.children&&d(m,u.children)
}
},N=(a,u,p,g)=>{
a==null?s(u.el=c(u.children||""),p,g):u.el=a.el
},j=(a,u,p,g)=>{
[a.el,a.anchor]=M(a.children,u,p,g,a.el,a.anchor)
},I=({el:a,anchor:u},p,g)=>{
let m;

for(;a&&a!==u;){
m=v(a),s(a,p,g),a=m;
}

s(u,p,g)
},x=({el:a,anchor:u})=>{
let p;

for(;a&&a!==u;){
p=v(a),r(a),a=p;
}

r(u)
},H=(a,u,p,g,m,b,w,C,y)=>{
u.type==="svg"?w="svg":u.type==="math"&&(w="mathml"),a==null?k(u,p,g,m,b,w,C,y):R(a,u,m,b,w,C,y)
},k=(a,u,p,g,m,b,w,C)=>{
let y,_;const{props:P,shapeFlag:T,transition:E,dirs:F}=a;

if(y=a.el=i(a.type,b,P&&P.is,P),T&8?f(y,a.children):T&16&&ie(a.children,y,null,g,m,kn(a,b),w,C),F&&ft(a,null,g,"created"),Z(y,a,a.scopeId,w,g),P){
for(const Y in P){
Y!=="value"&&!Dt(Y)&&o(y,Y,null,P[Y],b,g);
}

"value"in P&&o(y,"value",null,P.value,b),(_=P.onVnodeBeforeMount)&&Ne(_,g,a)
}

F&&ft(a,null,g,"beforeMount");const $=Gi(m,E);$&&E.beforeEnter(y),s(y,u,p),((_=P&&P.onVnodeMounted)||$||F)&&Se(()=>{
_&&Ne(_,g,a),$&&E.enter(y),F&&ft(a,null,g,"mounted")
},m)
},Z=(a,u,p,g,m)=>{
if(p&&S(a,p),g){
for(let b=0;b<g.length;b++){
S(a,g[b]);
}
}

if(m){
let b=m.subTree;

if(u===b||fo(b.type)&&(b.ssContent===u||b.ssFallback===u)){
const w=m.vnode;Z(a,w,w.scopeId,w.slotScopeIds,m.parent)
}
}
},ie=(a,u,p,g,m,b,w,C,y=0)=>{
for(let _=y;_<a.length;_++){
const P=a[_]=C?tt(a[_]):Ue(a[_]);L(null,P,u,p,g,m,b,w,C)
}
},R=(a,u,p,g,m,b,w)=>{
const C=u.el=a.el;let{patchFlag:y,dynamicChildren:_,dirs:P}=u;y|=a.patchFlag&16;const T=a.props||X,E=u.props||X;let F;

if(p&&ut(p,!1),(F=E.onVnodeBeforeUpdate)&&Ne(F,p,u,a),P&&ft(u,a,p,"beforeUpdate"),p&&ut(p,!0),(T.innerHTML&&E.innerHTML==null||T.textContent&&E.textContent==null)&&f(C,""),_?U(a.dynamicChildren,_,C,p,g,kn(u,m),b):w||B(a,u,C,null,p,g,kn(u,m),b,!1),y>0){
if(y&16){
G(C,T,E,p,m);
}else if(y&2&&T.class!==E.class&&o(C,"class",null,E.class,m),y&4&&o(C,"style",T.style,E.style,m),y&8){
const $=u.dynamicProps;

for(let Y=0;Y<$.length;Y++){
const V=$[Y],de=T[V],ue=E[V];(ue!==de||V==="value")&&o(C,V,de,ue,m,p)
}
}

y&1&&a.children!==u.children&&f(C,u.children)
}else{
!w&&_==null&&G(C,T,E,p,m);
}

((F=E.onVnodeUpdated)||P)&&Se(()=>{
F&&Ne(F,p,u,a),P&&ft(u,a,p,"updated")
},g)
},U=(a,u,p,g,m,b,w)=>{
for(let C=0;C<u.length;C++){
const y=a[C],_=u[C],P=y.el&&(y.type===Ae||!pt(y,_)||y.shapeFlag&70)?h(y.el):p;L(y,_,P,null,g,m,b,w,!0)
}
},G=(a,u,p,g,m)=>{
if(u!==p){
if(u!==X){
for(const b in u){
!Dt(b)&&!(b in p)&&o(a,b,u[b],null,m,g);
}
}

for(const b in p){
if(Dt(b)){
continue;
}

const w=p[b],C=u[b];w!==C&&b!=="value"&&o(a,b,C,w,m,g)
}

"value"in p&&o(a,"value",u.value,p.value,m)
}
},A=(a,u,p,g,m,b,w,C,y)=>{
const _=u.el=a?a.el:l(""),P=u.anchor=a?a.anchor:l("");let{patchFlag:T,dynamicChildren:E,slotScopeIds:F}=u;F&&(C=C?C.concat(F):F),a==null?(s(_,p,g),s(P,p,g),ie(u.children||[],p,P,m,b,w,C,y)):T>0&&T&64&&E&&a.dynamicChildren?(U(a.dynamicChildren,E,p,m,b,w,C),(u.key!=null||m&&u===m.subTree)&&oo(a,u,!0)):B(a,u,p,P,m,b,w,C,y)
},J=(a,u,p,g,m,b,w,C,y)=>{
u.slotScopeIds=C,a==null?u.shapeFlag&512?m.ctx.activate(u,p,g,w,y):se(u,p,g,m,b,w,y):be(a,u,y)
},se=(a,u,p,g,m,b,w)=>{
const C=a.component=pl(a,g,m);

if(Sn(a)&&(C.ctx.renderer=Ye),gl(C,!1,w),C.asyncDep){
if(m&&m.registerDep(C,ee,w),!a.el){
const y=C.subTree=ae(Ce);N(null,y,u,p)
}
}else {
ee(C,a,u,p,m,b,w)
}
},be=(a,u,p)=>{
const g=u.component=a.component;

if(sl(a,u,p)){
if(g.asyncDep&&!g.asyncResolved){
q(g,u,p);

return
}else {
g.next=u,g.update();
}
}else {
u.el=a.el,g.vnode=u
}
},ee=(a,u,p,g,m,b,w)=>{
const C=()=>{
if(a.isMounted){
let{next:T,bu:E,u:F,parent:$,vnode:Y}=a;{const He=io(a);

if(He){
T&&(T.el=Y.el,q(a,T,w)),He.asyncDep.then(()=>{
a.isUnmounted||C()
});

return
}}let V=T,de;ut(a,!1),T?(T.el=Y.el,q(a,T,w)):T=Y,E&&nn(E),(de=T.props&&T.props.onVnodeBeforeUpdate)&&Ne(de,$,T,Y),ut(a,!0);const ue=Ls(a),Fe=a.subTree;a.subTree=ue,L(Fe,ue,h(Fe.el),at(Fe),a,m,b),T.el=ue.el,V===null&&rl(a,ue.el),F&&Se(F,m),(de=T.props&&T.props.onVnodeUpdated)&&Se(()=>Ne(de,$,T,Y),m)
}else{
let T;const{el:E,props:F}=u,{bm:$,m:Y,parent:V,root:de,type:ue}=a,Fe=Nt(u);ut(a,!1),$&&nn($),!Fe&&(T=F&&F.onVnodeBeforeMount)&&Ne(T,V,u),ut(a,!0);{de.ce&&de.ce._injectChildStyle(ue);const He=a.subTree=Ls(a);L(null,He,p,g,a,m,b),u.el=He.el}

if(Y&&Se(Y,m),!Fe&&(T=F&&F.onVnodeMounted)){
const He=u;Se(()=>Ne(T,V,He),m)
}

(u.shapeFlag&256||V&&Nt(V.vnode)&&V.vnode.shapeFlag&256)&&a.a&&Se(a.a,m),a.isMounted=!0,u=p=g=null
}
};a.scope.on();const y=a.effect=new pr(C);a.scope.off();const _=a.update=y.run.bind(y),P=a.job=y.runIfDirty.bind(y);P.i=a,P.id=a.uid,y.scheduler=()=>ps(P),ut(a,!0),_()
},q=(a,u,p)=>{
u.component=a;const g=a.vnode.props;a.vnode=u,a.next=null,Ui(a,u.props,g,p),Ki(a,u.children,p),lt(),Ss(a),ct()
},B=(a,u,p,g,m,b,w,C,y=!1)=>{
const _=a&&a.children,P=a?a.shapeFlag:0,T=u.children,{patchFlag:E,shapeFlag:F}=u;

if(E>0){
if(E&128){
Pe(_,T,p,g,m,b,w,C,y);

return
}else if(E&256){
xe(_,T,p,g,m,b,w,C,y);

return
}
}

F&8?(P&16&&Je(_,m,b),T!==_&&f(p,T)):P&16?F&16?Pe(_,T,p,g,m,b,w,C,y):Je(_,m,b,!0):(P&8&&f(p,""),F&16&&ie(T,p,g,m,b,w,C,y))
},xe=(a,u,p,g,m,b,w,C,y)=>{
a=a||wt,u=u||wt;const _=a.length,P=u.length,T=Math.min(_,P);let E;

for(E=0;E<T;E++){
const F=u[E]=y?tt(u[E]):Ue(u[E]);L(a[E],F,p,null,m,b,w,C,y)
}

_>P?Je(a,m,b,!0,!1,T):ie(u,p,g,m,b,w,C,y,T)
},Pe=(a,u,p,g,m,b,w,C,y)=>{
let _=0;const P=u.length;let T=a.length-1,E=P-1;

for(;_<=T&&_<=E;){
const F=a[_],$=u[_]=y?tt(u[_]):Ue(u[_]);

if(pt(F,$)){
L(F,$,p,null,m,b,w,C,y);
}else {
break;
}

_++
}

for(;_<=T&&_<=E;){
const F=a[T],$=u[E]=y?tt(u[E]):Ue(u[E]);

if(pt(F,$)){
L(F,$,p,null,m,b,w,C,y);
}else {
break;
}

T--,E--
}

if(_>T){
if(_<=E){
const F=E+1,$=F<P?u[F].el:g;

for(;_<=E;){
L(null,u[_]=y?tt(u[_]):Ue(u[_]),p,$,m,b,w,C,y),_++
}
}
}else if(_>E){
for(;_<=T;){
ye(a[_],m,b,!0),_++;
}
}else{
const F=_,$=_,Y=new Map;

for(_=$;_<=E;_++){
const we=u[_]=y?tt(u[_]):Ue(u[_]);we.key!=null&&Y.set(we.key,_)
}

let V,de=0;const ue=E-$+1;let Fe=!1,He=0;const Ft=new Array(ue);

for(_=0;_<ue;_++){
Ft[_]=0;
}

for(_=F;_<=T;_++){
const we=a[_];

if(de>=ue){
ye(we,m,b,!0);continue
}

let ke;

if(we.key!=null){
ke=Y.get(we.key);
}else {
for(V=$;V<=E;V++){
if(Ft[V-$]===0&&pt(we,u[V])){
ke=V;break
}
}
}

ke===void 0?ye(we,m,b,!0):(Ft[ke-$]=_+1,ke>=He?He=ke:Fe=!0,L(we,u[ke],p,null,m,b,w,C,y),de++)
}

const vs=Fe?Ji(Ft):wt;

for(V=vs.length-1,_=ue-1;_>=0;_--){
const we=$+_,ke=u[we],ys=we+1<P?u[we+1].el:g;Ft[_]===0?L(null,ke,p,ys,m,b,w,C,y):Fe&&(V<0||_!==vs[V]?Me(ke,p,ys,2):V--)
}
}
},Me=(a,u,p,g,m=null)=>{
const{el:b,type:w,transition:C,children:y,shapeFlag:_}=a;

if(_&6){
Me(a.component.subTree,u,p,g);

return
}

if(_&128){
a.suspense.move(u,p,g);

return
}

if(_&64){
w.move(a,u,p,Ye);

return
}

if(w===Ae){
s(b,u,p);

for(let T=0;T<y.length;T++){
Me(y[T],u,p,g);
}

s(a.anchor,u,p);

return
}

if(w===Nn){
I(a,u,p);

return
}

if(g!==2&&_&1&&C){
if(g===0){
C.beforeEnter(b),s(b,u,p),Se(()=>C.enter(b),m);
}else{
const{leave:T,delayLeave:E,afterLeave:F}=C,$=()=>s(b,u,p),Y=()=>{
T(b,()=>{
$(),F&&F()
})
};E?E(b,$,Y):Y()
}
}else {
s(b,u,p)
}
},ye=(a,u,p,g=!1,m=!1)=>{
const{type:b,props:w,ref:C,children:y,dynamicChildren:_,shapeFlag:P,patchFlag:T,dirs:E,cacheIndex:F}=a;

if(T===-2&&(m=!1),C!=null&&hn(C,null,p,a,!0),F!=null&&(u.renderCache[F]=void 0),P&256){
u.ctx.deactivate(a);

return
}

const $=P&1&&E,Y=!Nt(a);let V;

if(Y&&(V=w&&w.onVnodeBeforeUnmount)&&Ne(V,u,a),P&6){
_t(a.component,p,g);
}else{
if(P&128){
a.suspense.unmount(p,g);

return
}

$&&ft(a,null,u,"beforeUnmount"),P&64?a.type.remove(a,u,p,Ye,g):_&&!_.hasOnce&&(b!==Ae||T>0&&T&64)?Je(_,u,p,!1,!0):(b===Ae&&T&384||!m&&P&16)&&Je(y,u,p),g&&Pt(a)
}

(Y&&(V=w&&w.onVnodeUnmounted)||$)&&Se(()=>{
V&&Ne(V,u,a),$&&ft(a,null,u,"unmounted")
},p)
},Pt=a=>{
const{type:u,el:p,anchor:g,transition:m}=a;

if(u===Ae){
Zt(p,g);

return
}

if(u===Nn){
x(a);

return
}

const b=()=>{
r(p),m&&!m.persisted&&m.afterLeave&&m.afterLeave()
};

if(a.shapeFlag&1&&m&&!m.persisted){
const{leave:w,delayLeave:C}=m,y=()=>w(p,b);C?C(a.el,b,y):y()
}else {
b()
}
},Zt=(a,u)=>{
let p;

for(;a!==u;){
p=v(a),r(a),a=p;
}

r(u)
},_t=(a,u,p)=>{
const{bum:g,scope:m,job:b,subTree:w,um:C,m:y,a:_}=a;Os(y),Os(_),g&&nn(g),m.stop(),b&&(b.flags|=8,ye(w,a,u,p)),C&&Se(C,u),Se(()=>{
a.isUnmounted=!0
},u),u&&u.pendingBranch&&!u.isUnmounted&&a.asyncDep&&!a.asyncResolved&&a.suspenseId===u.pendingId&&(u.deps--,u.deps===0&&u.resolve())
},Je=(a,u,p,g=!1,m=!1,b=0)=>{
for(let w=b;w<a.length;w++){
ye(a[w],u,p,g,m)
}
},at=a=>{
if(a.shapeFlag&6){
return at(a.component.subTree);
}

if(a.shapeFlag&128){
return a.suspense.next();
}

const u=v(a.anchor||a.el),p=u&&u[_i];

return p?v(p):u
};let vt=!1;const Mt=(a,u,p)=>{
a==null?u._vnode&&ye(u._vnode,null,null,!0):L(u._vnode||null,a,u,null,null,null,p),u._vnode=a,vt||(vt=!0,Ss(),Lr(),vt=!1)
},Ye={p:L,um:ye,m:Me,r:Pt,mt:se,mc:ie,pc:B,pbc:U,n:at,o:e};

return{render:Mt,hydrate:void 0,createApp:Ni(Mt)}
}function kn({type:e,props:t},n){
return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n
}function ut({effect:e,job:t},n){
n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)
}function Gi(e,t){
return(!e||e&&!e.pendingBranch)&&t&&!t.persisted
}function oo(e,t,n=!1){
const s=e.children,r=t.children;

if(O(s)&&O(r)){
for(let o=0;o<s.length;o++){
const i=s[o];let l=r[o];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=r[o]=tt(r[o]),l.el=i.el),!n&&l.patchFlag!==-2&&oo(i,l)),l.type===En&&(l.el=i.el)
}
}
}function Ji(e){
const t=e.slice(),n=[0];let s,r,o,i,l;const c=e.length;

for(s=0;s<c;s++){
const d=e[s];

if(d!==0){
if(r=n[n.length-1],e[r]<d){
t[s]=r,n.push(s);continue
}

for(o=0,i=n.length-1;o<i;){
l=o+i>>1,e[n[l]]<d?o=l+1:i=l;
}

d<e[n[o]]&&(o>0&&(t[s]=n[o-1]),n[o]=s)
}
}

for(o=n.length,i=n[o-1];o-- >0;){
n[o]=i,i=t[i];
}

return n
}function io(e){
const t=e.subTree.component;

if(t){
return t.asyncDep&&!t.asyncResolved?t:io(t)
}
}function Os(e){
if(e){
for(let t=0;t<e.length;t++){
e[t].flags|=8
}
}
}const Yi=Symbol.for("v-scx"),Zi=()=>sn(Yi);function rn(e,t,n){
return lo(e,t,n)
}function lo(e,t,n=X){
const{immediate:s,deep:r,flush:o,once:i}=n,l=fe({},n),c=t&&s||!t&&o!=="post";let d;

if(Gt){
if(o==="sync"){
const S=Zi();d=S.__watcherHandles||(S.__watcherHandles=[])
}else if(!c){
const S=()=>{};

return S.stop=Be,S.resume=Be,S.pause=Be,S
}
}

const f=ge;l.call=(S,M,L)=>De(S,f,M,L);let h=!1;o==="post"?l.scheduler=S=>{
Se(S,f&&f.suspense)
}:o!=="sync"&&(h=!0,l.scheduler=(S,M)=>{
M?S():ps(S)
}),l.augmentJob=S=>{
t&&(S.flags|=4),h&&(S.flags|=2,f&&(S.id=f.uid,S.i=f))
};const v=hi(e,t,l);

return Gt&&(d?d.push(v):c&&v()),v
}function Xi(e,t,n){
const s=this.proxy,r=re(e)?e.includes(".")?co(s,e):()=>s[e]:e.bind(s,s);let o;D(t)?o=t:(o=t.handler,n=t);const i=Yt(this),l=lo(r,o.bind(s),n);

return i(),l
}function co(e,t){
const n=t.split(".");

return()=>{
let s=e;

for(let r=0;r<n.length&&s;r++){
s=s[n[r]];
}

return s
}
}const Qi=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${st(t)}Modifiers`]||e[`${it(t)}Modifiers`];function el(e,t,...n){
if(e.isUnmounted){
return;
}

const s=e.vnode.props||X;let r=n;const o=t.startsWith("update:"),i=o&&Qi(s,t.slice(7));i&&(i.trim&&(r=n.map(f=>re(f)?f.trim():f)),i.number&&(r=n.map(Vn)));let l,c=s[l=Mn(t)]||s[l=Mn(st(t))];!c&&o&&(c=s[l=Mn(it(t))]),c&&De(c,e,6,r);const d=s[l+"Once"];

if(d){
if(!e.emitted){
e.emitted={};
}else if(e.emitted[l]){
return;
}

e.emitted[l]=!0,De(d,e,6,r)
}
}function ao(e,t,n=!1){
const s=t.emitsCache,r=s.get(e);

if(r!==void 0){
return r;
}

const o=e.emits;let i={},l=!1;

if(!D(e)){
const c=d=>{
const f=ao(d,t,!0);f&&(l=!0,fe(i,f))
};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)
}

return!o&&!l?(ne(e)&&s.set(e,null),null):(O(o)?o.forEach(c=>i[c]=null):fe(i,o),ne(e)&&s.set(e,i),i)
}function An(e,t){
return!e||!_n(t)?!1:(t=t.slice(2).replace(/Once$/,""),z(e,t[0].toLowerCase()+t.slice(1))||z(e,it(t))||z(e,t))
}function Ls(e){
const{type:t,vnode:n,proxy:s,withProxy:r,propsOptions:[o],slots:i,attrs:l,emit:c,render:d,renderCache:f,props:h,data:v,setupState:S,ctx:M,inheritAttrs:L}=e,Q=un(e);let N,j;

try{
if(n.shapeFlag&4){
const x=r||s,H=x;N=Ue(d.call(H,x,f,h,S,v,M)),j=l
}else{
const x=t;N=Ue(x.length>1?x(h,{attrs:l,slots:i,emit:c}):x(h,null)),j=t.props?l:tl(l)
}
}catch(x){
jt.length=0,wn(x,e,1),N=ae(Ce)
}

let I=N;

if(j&&L!==!1){
const x=Object.keys(j),{shapeFlag:H}=I;x.length&&H&7&&(o&&x.some(ss)&&(j=nl(j,o)),I=rt(I,j,!1,!0))
}

return n.dirs&&(I=rt(I,null,!1,!0),I.dirs=I.dirs?I.dirs.concat(n.dirs):n.dirs),n.transition&&bt(I,n.transition),N=I,un(Q),N
}const tl=e=>{
let t;

for(const n in e){
(n==="class"||n==="style"||_n(n))&&((t||(t={}))[n]=e[n]);
}

return t
},nl=(e,t)=>{
const n={};

for(const s in e){
(!ss(s)||!(s.slice(9)in t))&&(n[s]=e[s]);
}

return n
};function sl(e,t,n){
const{props:s,children:r,component:o}=e,{props:i,children:l,patchFlag:c}=t,d=o.emitsOptions;

if(t.dirs||t.transition){
return!0;
}

if(n&&c>=0){
if(c&1024){
return!0;
}

if(c&16){
return s?Rs(s,i,d):!!i;
}

if(c&8){
const f=t.dynamicProps;

for(let h=0;h<f.length;h++){
const v=f[h];

if(i[v]!==s[v]&&!An(d,v)){
return!0
}
}
}
}else {
return(r||l)&&(!l||!l.$stable)?!0:s===i?!1:s?i?Rs(s,i,d):!0:!!i;
}

return!1
}function Rs(e,t,n){
const s=Object.keys(t);

if(s.length!==Object.keys(e).length){
return!0;
}

for(let r=0;r<s.length;r++){
const o=s[r];

if(t[o]!==e[o]&&!An(n,o)){
return!0
}
}

return!1
}function rl({vnode:e,parent:t},n){
for(;t;){
const s=t.subTree;

if(s.suspense&&s.suspense.activeBranch===e&&(s.el=e.el),s===e){
(e=t.vnode).el=n,t=t.parent;
}else {
break
}
}
}const fo=e=>e.__isSuspense;function ol(e,t){
t&&t.pendingBranch?O(e)?t.effects.push(...e):t.effects.push(e):mi(e)
}const Ae=Symbol.for("v-fgt"),En=Symbol.for("v-txt"),Ce=Symbol.for("v-cmt"),Nn=Symbol.for("v-stc"),jt=[];let Ie=null;function oe(e=!1){
jt.push(Ie=e?null:[])
}function il(){
jt.pop(),Ie=jt[jt.length-1]||null
}let zt=1;function Ds(e,t=!1){
zt+=e,e<0&&Ie&&t&&(Ie.hasOnce=!0)
}function uo(e){
return e.dynamicChildren=zt>0?Ie||wt:null,il(),zt>0&&Ie&&Ie.push(e),e
}function le(e,t,n,s,r,o){
return uo(K(e,t,n,s,r,o,!0))
}function ll(e,t,n,s,r){
return uo(ae(e,t,n,s,r,!0))
}function gn(e){
return e?e.__v_isVNode===!0:!1
}function pt(e,t){
return e.type===t.type&&e.key===t.key
}const ho=({key:e})=>e??null,on=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?re(e)||me(e)||D(e)?{i:Ee,r:e,k:t,f:!!n}:e:null);function K(e,t=null,n=null,s=0,r=null,o=e===Ae?0:1,i=!1,l=!1){
const c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&ho(t),ref:t&&on(t),scopeId:Dr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:s,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Ee};

return l?(_s(c,n),o&128&&e.normalize(c)):n&&(c.shapeFlag|=re(n)?8:16),zt>0&&!i&&Ie&&(c.patchFlag>0||o&6)&&c.patchFlag!==32&&Ie.push(c),c
}const ae=cl;function cl(e,t=null,n=null,s=0,r=null,o=!1){
if((!e||e===Mi)&&(e=Ce),gn(e)){
const l=rt(e,t,!0);

return n&&_s(l,n),zt>0&&!o&&Ie&&(l.shapeFlag&6?Ie[Ie.indexOf(e)]=l:Ie.push(l)),l.patchFlag=-2,l
}

if(vl(e)&&(e=e.__vccOpts),t){
t=al(t);let{class:l,style:c}=t;l&&!re(l)&&(t.class=Bt(l)),ne(c)&&(hs(c)&&!O(c)&&(c=fe({},c)),t.style=ce(c))
}

const i=re(e)?1:fo(e)?128:Hr(e)?64:ne(e)?4:D(e)?2:0;

return K(e,t,n,s,r,i,o,!0)
}function al(e){
return e?hs(e)||Xr(e)?fe({},e):e:null
}function rt(e,t,n=!1,s=!1){
const{props:r,ref:o,patchFlag:i,children:l,transition:c}=e,d=t?ul(r||{},t):r,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&ho(d),ref:t&&t.ref?n&&o?O(o)?o.concat(on(t)):[o,on(t)]:on(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:l,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ae?i===-1?16:i|16:i,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&rt(e.ssContent),ssFallback:e.ssFallback&&rt(e.ssFallback),el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};

return c&&s&&bt(f,c.clone(f)),f
}function fl(e=" ",t=0){
return ae(En,null,e,t)
}function Ut(e="",t=!1){
return t?(oe(),ll(Ce,null,e)):ae(Ce,null,e)
}function Ue(e){
return e==null||typeof e=="boolean"?ae(Ce):O(e)?ae(Ae,null,e.slice()):gn(e)?tt(e):ae(En,null,String(e))
}function tt(e){
return e.el===null&&e.patchFlag!==-1||e.memo?e:rt(e)
}function _s(e,t){
let n=0;const{shapeFlag:s}=e;

if(t==null){
t=null;
}else if(O(t)){
n=16;
}else if(typeof t=="object"){
if(s&65){
const r=t.default;r&&(r._c&&(r._d=!1),_s(e,r()),r._c&&(r._d=!0));

return
}else{
n=32;const r=t._;!r&&!Xr(t)?t._ctx=Ee:r===3&&Ee&&(Ee.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))
}
}else {
D(t)?(t={default:t,_ctx:Ee},n=32):(t=String(t),s&64?(n=16,t=[fl(t)]):n=8);
}

e.children=t,e.shapeFlag|=n
}function ul(...e){
const t={};

for(let n=0;n<e.length;n++){
const s=e[n];

for(const r in s){
if(r==="class"){
t.class!==s.class&&(t.class=Bt([t.class,s.class]));
}else if(r==="style"){
t.style=ce([t.style,s.style]);
}else if(_n(r)){
const o=t[r],i=s[r];i&&o!==i&&!(O(o)&&o.includes(i))&&(t[r]=o?[].concat(o,i):i)
}else {
r!==""&&(t[r]=s[r])
}
}
}

return t
}function Ne(e,t,n,s=null){
De(e,t,7,[n,s])
}const dl=Jr();let hl=0;function pl(e,t,n){
const s=e.type,r=(t?t.appContext:e.appContext)||dl,o={uid:hl++,vnode:e,type:s,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new No(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:eo(s,r),emitsOptions:ao(s,r),emit:null,emitted:null,propsDefaults:X,inheritAttrs:s.inheritAttrs,ctx:X,data:X,props:X,attrs:X,slots:X,refs:X,setupState:X,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};

return o.ctx={_:o},o.root=t?t.root:o,o.emit=el.bind(null,o),e.ce&&e.ce(o),o
}let ge=null;const po=()=>ge||Ee;let mn,Qn;{const e=Cn(),t=(n,s)=>{
let r;

return(r=e[n])||(r=e[n]=[]),r.push(s),o=>{
r.length>1?r.forEach(i=>i(o)):r[0](o)
}
};mn=t("__VUE_INSTANCE_SETTERS__",n=>ge=n),Qn=t("__VUE_SSR_SETTERS__",n=>Gt=n)}const Yt=e=>{
const t=ge;

return mn(e),e.scope.on(),()=>{
e.scope.off(),mn(t)
}
},Hs=()=>{
ge&&ge.scope.off(),mn(null)
};function go(e){
return e.vnode.shapeFlag&4
}let Gt=!1;function gl(e,t=!1,n=!1){
t&&Qn(t);const{props:s,children:r}=e.vnode,o=go(e);ji(e,s,o,t),Wi(e,r,n);const i=o?ml(e,t):void 0;

return t&&Qn(!1),i
}function ml(e,t){
const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Fi);const{setup:s}=n;

if(s){
lt();const r=e.setupContext=s.length>1?_l(e):null,o=Yt(e),i=Jt(s,e,0,[e.props,r]),l=ir(i);

if(ct(),o(),(l||e.sp)&&!Nt(e)&&Br(e),l){
if(i.then(Hs,Hs),t){
return i.then(c=>{
ks(e,c)
}).catch(c=>{
wn(c,e,0)
});
}

e.asyncDep=i
}else {
ks(e,i)
}
}else {
mo(e)
}
}function ks(e,t,n){
D(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ne(t)&&(e.setupState=Pr(t)),mo(e)
}function mo(e,t,n){
const s=e.type;e.render||(e.render=s.render||Be);{const r=Yt(e);lt();

try{
Oi(e)
}finally{
ct(),r()
}}
}const bl={get(e,t){
return he(e,"get",""),e[t]
}};function _l(e){
const t=n=>{
e.exposed=n||{}
};

return{attrs:new Proxy(e.attrs,bl),slots:e.slots,emit:e.emit,expose:t}
}function In(e){
return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Pr(oi(e.exposed)),{get(t,n){
if(n in t){
return t[n];
}

if(n in $t){
return $t[n](e)
}
},has(t,n){
return n in t||n in $t
}})):e.proxy
}function vl(e){
return D(e)&&"__vccOpts"in e
}const yl=(e,t)=>ui(e,t,Gt);function bo(e,t,n){
const s=arguments.length;

return s===2?ne(t)&&!O(t)?gn(t)?ae(e,null,[t]):ae(e,t):ae(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&gn(n)&&(n=[n]),ae(e,t,n))
}const Cl="3.5.13";/**
* @vue/runtime-dom v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let es;const Ns=typeof window<"u"&&window.trustedTypes;

if(Ns){
try{
es=Ns.createPolicy("vue",{createHTML:e=>e})
}catch{}
}

const _o=es?e=>es.createHTML(e):e=>e,xl="http://www.w3.org/2000/svg",wl="http://www.w3.org/1998/Math/MathML",We=typeof document<"u"?document:null,$s=We&&We.createElement("template"),Sl={insert:(e,t,n)=>{
t.insertBefore(e,n||null)
},remove:e=>{
const t=e.parentNode;t&&t.removeChild(e)
},createElement:(e,t,n,s)=>{
const r=t==="svg"?We.createElementNS(xl,e):t==="mathml"?We.createElementNS(wl,e):n?We.createElement(e,{is:n}):We.createElement(e);

return e==="select"&&s&&s.multiple!=null&&r.setAttribute("multiple",s.multiple),r
},createText:e=>We.createTextNode(e),createComment:e=>We.createComment(e),setText:(e,t)=>{
e.nodeValue=t
},setElementText:(e,t)=>{
e.textContent=t
},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>We.querySelector(e),setScopeId(e,t){
e.setAttribute(t,"")
},insertStaticContent(e,t,n,s,r,o){
const i=n?n.previousSibling:t.lastChild;

if(r&&(r===o||r.nextSibling)){
for(;t.insertBefore(r.cloneNode(!0),n),!(r===o||!(r=r.nextSibling));){
;
}
}else{
$s.innerHTML=_o(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const l=$s.content;

if(s==="svg"||s==="mathml"){
const c=l.firstChild;

for(;c.firstChild;){
l.appendChild(c.firstChild);
}

l.removeChild(c)
}

t.insertBefore(l,n)
}

return[i?i.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]
}},Ze="transition",Lt="animation",It=Symbol("_vtc"),vo={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},yo=fe({},Nr,vo),Tl=e=>(e.displayName="Transition",e.props=yo,e),js=Tl((e,{slots:t})=>bo(yi,Co(e),t)),dt=(e,t=[])=>{
O(e)?e.forEach(n=>n(...t)):e&&e(...t)
},Us=e=>e?O(e)?e.some(t=>t.length>1):e.length>1:!1;function Co(e){
const t={};

for(const A in e){
A in vo||(t[A]=e[A]);
}

if(e.css===!1){
return t;
}

const{name:n="v",type:s,duration:r,enterFromClass:o=`${n}-enter-from`,enterActiveClass:i=`${n}-enter-active`,enterToClass:l=`${n}-enter-to`,appearFromClass:c=o,appearActiveClass:d=i,appearToClass:f=l,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:v=`${n}-leave-active`,leaveToClass:S=`${n}-leave-to`}=e,M=Al(r),L=M&&M[0],Q=M&&M[1],{onBeforeEnter:N,onEnter:j,onEnterCancelled:I,onLeave:x,onLeaveCancelled:H,onBeforeAppear:k=N,onAppear:Z=j,onAppearCancelled:ie=I}=t,R=(A,J,se,be)=>{
A._enterCancelled=be,Xe(A,J?f:l),Xe(A,J?d:i),se&&se()
},U=(A,J)=>{
A._isLeaving=!1,Xe(A,h),Xe(A,S),Xe(A,v),J&&J()
},G=A=>(J,se)=>{
const be=A?Z:j,ee=()=>R(J,A,se);dt(be,[J,ee]),Bs(()=>{
Xe(J,A?c:o),$e(J,A?f:l),Us(be)||Vs(J,s,L,ee)
})
};

return fe(t,{onBeforeEnter(A){
dt(N,[A]),$e(A,o),$e(A,i)
},onBeforeAppear(A){
dt(k,[A]),$e(A,c),$e(A,d)
},onEnter:G(!1),onAppear:G(!0),onLeave(A,J){
A._isLeaving=!0;const se=()=>U(A,J);$e(A,h),A._enterCancelled?($e(A,v),ts()):(ts(),$e(A,v)),Bs(()=>{
A._isLeaving&&(Xe(A,h),$e(A,S),Us(x)||Vs(A,s,Q,se))
}),dt(x,[A,se])
},onEnterCancelled(A){
R(A,!1,void 0,!0),dt(I,[A])
},onAppearCancelled(A){
R(A,!0,void 0,!0),dt(ie,[A])
},onLeaveCancelled(A){
U(A),dt(H,[A])
}})
}function Al(e){
if(e==null){
return null;
}

if(ne(e)){
return[$n(e.enter),$n(e.leave)];
}

{const t=$n(e);

return[t,t]}
}function $n(e){
return Fo(e)
}function $e(e,t){
t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[It]||(e[It]=new Set)).add(t)
}function Xe(e,t){
t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[It];n&&(n.delete(t),n.size||(e[It]=void 0))
}function Bs(e){
requestAnimationFrame(()=>{
requestAnimationFrame(e)
})
}let El=0;function Vs(e,t,n,s){
const r=e._endId=++El,o=()=>{
r===e._endId&&s()
};

if(n!=null){
return setTimeout(o,n);
}

const{type:i,timeout:l,propCount:c}=xo(e,t);

if(!i){
return s();
}

const d=i+"end";let f=0;const h=()=>{
e.removeEventListener(d,v),o()
},v=S=>{
S.target===e&&++f>=c&&h()
};setTimeout(()=>{
f<c&&h()
},l+1),e.addEventListener(d,v)
}function xo(e,t){
const n=window.getComputedStyle(e),s=M=>(n[M]||"").split(", "),r=s(`${Ze}Delay`),o=s(`${Ze}Duration`),i=Ws(r,o),l=s(`${Lt}Delay`),c=s(`${Lt}Duration`),d=Ws(l,c);let f=null,h=0,v=0;t===Ze?i>0&&(f=Ze,h=i,v=o.length):t===Lt?d>0&&(f=Lt,h=d,v=c.length):(h=Math.max(i,d),f=h>0?i>d?Ze:Lt:null,v=f?f===Ze?o.length:c.length:0);const S=f===Ze&&/\b(transform|all)(,|$)/.test(s(`${Ze}Property`).toString());

return{type:f,timeout:h,propCount:v,hasTransform:S}
}function Ws(e,t){
for(;e.length<t.length;){
e=e.concat(e);
}

return Math.max(...t.map((n,s)=>Ks(n)+Ks(e[s])))
}function Ks(e){
return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3
}function ts(){
return document.body.offsetHeight
}function Il(e,t,n){
const s=e[It];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t
}const qs=Symbol("_vod"),Pl=Symbol("_vsh"),Ml=Symbol(""),Fl=/(^|;)\s*display\s*:/;function Ol(e,t,n){
const s=e.style,r=re(n);let o=!1;

if(n&&!r){
if(t){
if(re(t)){
for(const i of t.split(";")){
const l=i.slice(0,i.indexOf(":")).trim();n[l]==null&&ln(s,l,"")
}
}else {
for(const i in t){
n[i]==null&&ln(s,i,"");
}
}
}

for(const i in n){
i==="display"&&(o=!0),ln(s,i,n[i])
}
}else if(r){
if(t!==n){
const i=s[Ml];i&&(n+=";"+i),s.cssText=n,o=Fl.test(n)
}
}else {
t&&e.removeAttribute("style");
}

qs in e&&(e[qs]=o?s.display:"",e[Pl]&&(s.display="none"))
}const zs=/\s*!important$/;function ln(e,t,n){
if(O(n)){
n.forEach(s=>ln(e,t,s));
}else if(n==null&&(n=""),t.startsWith("--")){
e.setProperty(t,n);
}else{
const s=Ll(e,t);zs.test(n)?e.setProperty(it(s),n.replace(zs,""),"important"):e[s]=n
}
}const Gs=["Webkit","Moz","ms"],jn={};function Ll(e,t){
const n=jn[t];

if(n){
return n;
}

let s=st(t);

if(s!=="filter"&&s in e){
return jn[t]=s;
}

s=ar(s);

for(let r=0;r<Gs.length;r++){
const o=Gs[r]+s;

if(o in e){
return jn[t]=o
}
}

return t
}const Js="http://www.w3.org/1999/xlink";function Ys(e,t,n,s,r,o=ko(t)){
s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Js,t.slice(6,t.length)):e.setAttributeNS(Js,t,n):n==null||o&&!ur(n)?e.removeAttribute(t):e.setAttribute(t,o?"":ot(n)?String(n):n)
}function Zs(e,t,n,s,r){
if(t==="innerHTML"||t==="textContent"){
n!=null&&(e[t]=t==="innerHTML"?_o(n):n);

return
}

const o=e.tagName;

if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){
const l=o==="OPTION"?e.getAttribute("value")||"":e.value,c=n==null?e.type==="checkbox"?"on":"":String(n);(l!==c||!("_value"in e))&&(e.value=c),n==null&&e.removeAttribute(t),e._value=n;

return
}

let i=!1;

if(n===""||n==null){
const l=typeof e[t];l==="boolean"?n=ur(n):n==null&&l==="string"?(n="",i=!0):l==="number"&&(n=0,i=!0)
}

try{
e[t]=n
}catch{}

i&&e.removeAttribute(r||t)
}function xt(e,t,n,s){
e.addEventListener(t,n,s)
}function Rl(e,t,n,s){
e.removeEventListener(t,n,s)
}const Xs=Symbol("_vei");function Dl(e,t,n,s,r=null){
const o=e[Xs]||(e[Xs]={}),i=o[t];

if(s&&i){
i.value=s;
}else{
const[l,c]=Hl(t);

if(s){
const d=o[t]=$l(s,r);xt(e,l,d,c)
}else {
i&&(Rl(e,l,i,c),o[t]=void 0)
}
}
}const Qs=/(?:Once|Passive|Capture)$/;function Hl(e){
let t;

if(Qs.test(e)){
t={};let s;

for(;s=e.match(Qs);){
e=e.slice(0,e.length-s[0].length),t[s[0].toLowerCase()]=!0
}
}

return[e[2]===":"?e.slice(3):it(e.slice(2)),t]
}let Un=0;const kl=Promise.resolve(),Nl=()=>Un||(kl.then(()=>Un=0),Un=Date.now());function $l(e,t){
const n=s=>{
if(!s._vts){
s._vts=Date.now();
}else if(s._vts<=n.attached){
return;
}

De(jl(s,n.value),t,5,[s])
};

return n.value=e,n.attached=Nl(),n
}function jl(e,t){
if(O(t)){
const n=e.stopImmediatePropagation;

return e.stopImmediatePropagation=()=>{
n.call(e),e._stopped=!0
},t.map(s=>r=>!r._stopped&&s&&s(r))
}else {
return t
}
}const er=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Ul=(e,t,n,s,r,o)=>{
const i=r==="svg";t==="class"?Il(e,s,i):t==="style"?Ol(e,n,s):_n(t)?ss(t)||Dl(e,t,n,s,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Bl(e,t,s,i))?(Zs(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Ys(e,t,s,i,o,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!re(s))?Zs(e,st(t),s,o,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Ys(e,t,s,i))
};function Bl(e,t,n,s){
if(s){
return!!(t==="innerHTML"||t==="textContent"||t in e&&er(t)&&D(n));
}

if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA"){
return!1;
}

if(t==="width"||t==="height"){
const r=e.tagName;

if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE"){
return!1
}
}

return er(t)&&re(n)?!1:t in e
}const wo=new WeakMap,So=new WeakMap,bn=Symbol("_moveCb"),tr=Symbol("_enterCb"),Vl=e=>(delete e.props.mode,e),Wl=Vl({name:"TransitionGroup",props:fe({},yo,{tag:String,moveClass:String}),setup(e,{slots:t}){
const n=po(),s=kr();let r,o;

return Wr(()=>{
if(!r.length){
return;
}

const i=e.moveClass||`${e.name||"v"}-move`;

if(!Jl(r[0].el,n.vnode.el,i)){
return;
}

r.forEach(ql),r.forEach(zl);const l=r.filter(Gl);ts(),l.forEach(c=>{
const d=c.el,f=d.style;$e(d,i),f.transform=f.webkitTransform=f.transitionDuration="";const h=d[bn]=v=>{
v&&v.target!==d||(!v||/transform$/.test(v.propertyName))&&(d.removeEventListener("transitionend",h),d[bn]=null,Xe(d,i))
};d.addEventListener("transitionend",h)
})
}),()=>{
const i=W(e),l=Co(i);let c=i.tag||Ae;

if(r=[],o){
for(let d=0;d<o.length;d++){
const f=o[d];f.el&&f.el instanceof Element&&(r.push(f),bt(f,qt(f,l,s,n)),wo.set(f,f.el.getBoundingClientRect()))
}
}

o=t.default?gs(t.default()):[];

for(let d=0;d<o.length;d++){
const f=o[d];f.key!=null&&bt(f,qt(f,l,s,n))
}

return ae(c,null,o)
}
}}),Kl=Wl;function ql(e){
const t=e.el;t[bn]&&t[bn](),t[tr]&&t[tr]()
}function zl(e){
So.set(e,e.el.getBoundingClientRect())
}function Gl(e){
const t=wo.get(e),n=So.get(e),s=t.left-n.left,r=t.top-n.top;

if(s||r){
const o=e.el.style;

return o.transform=o.webkitTransform=`translate(${s}px,${r}px)`,o.transitionDuration="0s",e
}
}function Jl(e,t,n){
const s=e.cloneNode(),r=e[It];r&&r.forEach(l=>{
l.split(/\s+/).forEach(c=>c&&s.classList.remove(c))
}),n.split(/\s+/).forEach(l=>l&&s.classList.add(l)),s.style.display="none";const o=t.nodeType===1?t:t.parentNode;o.appendChild(s);const{hasTransform:i}=xo(s);

return o.removeChild(s),i
}const nr=e=>{
const t=e.props["onUpdate:modelValue"]||!1;

return O(t)?n=>nn(t,n):t
};function Yl(e){
e.target.composing=!0
}function sr(e){
const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))
}const Bn=Symbol("_assign"),Zl={created(e,{modifiers:{lazy:t,trim:n,number:s}},r){
e[Bn]=nr(r);const o=s||r.props&&r.props.type==="number";xt(e,t?"change":"input",i=>{
if(i.target.composing){
return;
}

let l=e.value;n&&(l=l.trim()),o&&(l=Vn(l)),e[Bn](l)
}),n&&xt(e,"change",()=>{
e.value=e.value.trim()
}),t||(xt(e,"compositionstart",Yl),xt(e,"compositionend",sr),xt(e,"change",sr))
},mounted(e,{value:t}){
e.value=t??""
},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:r,number:o}},i){
if(e[Bn]=nr(i),e.composing){
return;
}

const l=(o||e.type==="number")&&!/^0\d/.test(e.value)?Vn(e.value):e.value,c=t??"";l!==c&&(document.activeElement===e&&e.type!=="range"&&(s&&t===n||r&&e.value.trim()===c)||(e.value=c))
}},Xl={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ql=(e,t)=>{
const n=e._withKeys||(e._withKeys={}),s=t.join(".");

return n[s]||(n[s]=r=>{
if(!("key"in r)){
return;
}

const o=it(r.key);

if(t.some(i=>i===o||Xl[i]===o)){
return e(r)
}
})
},ec=fe({patchProp:Ul},Sl);let rr;function tc(){
return rr||(rr=qi(ec))
}const nc=(...e)=>{
const t=tc().createApp(...e),{mount:n}=t;

return t.mount=s=>{
const r=rc(s);

if(!r){
return;
}

const o=t._component;!D(o)&&!o.render&&!o.template&&(o.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const i=n(r,!1,sc(r));

return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),i
},t
};function sc(e){
if(e instanceof SVGElement){
return"svg";
}

if(typeof MathMLElement=="function"&&e instanceof MathMLElement){
return"mathml"
}
}function rc(e){
return re(e)?document.querySelector(e):e
}const To=(e,t)=>{
const n=e.__vccOpts||e;

for(const[s,r]of t){
n[s]=r;
}

return n
},oc={class:"flex items-center space-x-3"},ic={key:0,class:"w-8 h-8 rounded-full overflow-hidden"},lc=["src"],cc={key:"intro-message",class:"flex justify-start"},ac={key:0,class:"w-6 h-6 rounded-full flex-shrink-0 overflow-hidden"},fc=["src"],uc=["innerHTML"],dc=["src"],hc={key:1,width:"22px",height:"22px",viewBox:"0 0 1024 1024",xmlns:"http://www.w3.org/2000/svg"},pc={class:"flex flex-col"},gc={key:0,class:"flex items-center justify-center space-x-1"},mc=["innerHTML"],bc={key:2,class:"text-xs opacity-75 mt-1 block"},_c={class:"flex items-center space-x-2"},vc={__name:"ChatbotInterface",props:{chatbot:Object,customisation:Object,themeConfig:Object,hasWarmUpBeenSent:Boolean,fastapiUrl:{type:String,required:!0}},emits:["warm-up-sent","chat-error"],setup(e,{emit:t}){
const n=Ke(null),s=Ke(""),r=Ke(!1),o=Ke([]),i=e,l=t,c=Ke(null),d=Ke(!1);rn(()=>i.hasWarmUpBeenSent,(I,x)=>{},{immediate:!0}),ms(()=>{
i.hasWarmUpBeenSent===!1&&!d.value&&i.fastapiUrl?(f(),d.value=!0):i.hasWarmUpBeenSent===!0&&(d.value=!0),S(),j()
});const f=async()=>{
var x,H;

if(!i.fastapiUrl){
console.error("ChatbotInterface: fastapiUrl prop is not available for silent warm-up.");

return
}

const I={message:"___WARM_UP___",unique_name:(x=i.chatbot)==null?void 0:x.unique_name,instructions:(H=i.chatbot)==null?void 0:H.instructions,is_warm_up:!0};console.log("ChatbotInterface: Attempting to send silent warm-up message to FastAPI:",i.fastapiUrl);

try{
const k=await fetch(i.fastapiUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)});k.ok?l("warm-up-sent"):console.error("ChatbotInterface: Silent warm-up message to FastAPI failed with status:",k.status,await k.text())
}catch(k){
console.error("ChatbotInterface: Error sending silent warm-up message during fetch to FastAPI:",k),l("chat-error",k)
}
},h=()=>{
var I;

return`chatbot_history_${(I=i.chatbot)==null?void 0:I.unique_name}`
},v=()=>{
var I;(I=i.chatbot)!=null&&I.unique_name?localStorage.setItem(h(),JSON.stringify(o.value)):console.warn("ChatbotInterface: Cannot save chat history, chatbot unique_name is missing.")
},S=()=>{
var I;

if((I=i.chatbot)!=null&&I.unique_name){
const x=localStorage.getItem(h());

if(x){
try{
o.value=JSON.parse(x)
}catch(H){
console.error("ChatbotInterface: Error parsing chat history from localStorage:",H),localStorage.removeItem(h())
}
}
}else {
console.warn("ChatbotInterface: Cannot load chat history, chatbot unique_name is missing.")
}
},M=()=>{
var I;o.value=[],(I=i.chatbot)!=null&&I.unique_name?localStorage.removeItem(h()):console.warn("ChatbotInterface: Cannot clear local chat history, chatbot unique_name is missing.")
},L=I=>new Promise(x=>setTimeout(x,I)),Q=async()=>{
var x,H;

if(!s.value.trim()){
return;
}

if(!i.fastapiUrl){
console.error("ChatbotInterface: fastapiUrl prop is not available for sending message.");

return
}

const I={id:Date.now(),sender:"user",text:s.value.trim(),time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};o.value.push(I),s.value="",j(),v(),r.value=!0;

try{
const k={message:I.text,history:o.value.slice(0,-1).slice(-10).map(A=>({sender:A.sender,text:A.text})),unique_name:(x=i.chatbot)==null?void 0:x.unique_name,instructions:(H=i.chatbot)==null?void 0:H.instructions,is_warm_up:!1};console.log("ChatbotInterface: Attempting to send message to FastAPI:",i.fastapiUrl,"with payload:",k);const Z=await fetch(i.fastapiUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});

if(!Z.ok){
const A=await Z.text();

throw console.error("ChatbotInterface: FastAPI request failed:",Z.status,A),new Error(`FastAPI error! status: ${Z.status} - ${A}`)
}

if(!Z.body){
throw console.error("ChatbotInterface: FastAPI streaming response body is null."),new Error("FastAPI did not return a streamable response.");
}

const ie=Z.body.getReader(),R=new TextDecoder;c.value="streaming-"+Date.now(),o.value.push({id:c.value,sender:"bot",text:"",time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});let U=!0,G="";

for(;;){
const{done:A,value:J}=await ie.read();

if(A){
break;
}

const se=R.decode(J,{stream:!0}),be=o.value.findIndex(q=>q.id===c.value);

if(be===-1){
console.warn("ChatbotInterface: Target streaming message ID not found in messages array during stream update from FastAPI. Stopping stream processing for this message."),r.value&&(r.value=!1);break
}

const ee=o.value[be];

if(ee&&typeof ee.text=="string"){
G+=se;const q=ee.text.length,B=G.substring(q),xe=15;

for(let Pe=0;Pe<B.length;Pe+=xe){
const Me=B.substring(Pe,Pe+xe);ee.text+=Me,await L(20),n.value&&n.value.scrollHeight-n.value.clientHeight<=n.value.scrollTop+1&&setTimeout(()=>{
j()
},5)
}

U&&(r.value=!1,U=!1,j())
}else{
console.warn("ChatbotInterface: Target streaming message disappeared or was malformed during stream update from FastAPI."),r.value&&(r.value=!1);break
}
}

r.value&&(r.value=!1,console.warn("ChatbotInterface: isLoading was still true after stream finished. Forced to false.")),v()
}catch(k){
console.error("ChatbotInterface: Error sending message or processing stream from FastAPI:",k),o.value.push({id:Date.now(),sender:"bot",text:`Sorry, there was an issue getting a response from the AI. ${k.message?"("+k.message+")":""}`,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),v(),l("chat-error",k),r.value&&(r.value=!1)
}finally{
j(),r.value=!1,c.value=null
}
},N=I=>I?/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(I):!1,j=async()=>{
await Fr(),n.value&&setTimeout(()=>{
n.value.scrollTo({top:n.value.scrollHeight,behavior:"smooth"})
},50)
};

return(I,x)=>{
var H,k,Z,ie,R,U,G,A,J,se,be,ee,q,B,xe,Pe,Me,ye,Pt,Zt;

return oe(),le("div",{class:"w-80 h-96 bg-white rounded-lg shadow-lg overflow-hidden flex flex-col",style:ce({backgroundColor:(k=(H=i.themeConfig)==null?void 0:H.chatContainer)==null?void 0:k.backgroundColor})},[K("div",{class:"p-4 flex items-center justify-between",style:ce({backgroundColor:(ie=(Z=i.themeConfig)==null?void 0:Z.header)==null?void 0:ie.backgroundColor})},[K("div",oc,[(R=i.customisation)!=null&&R.picture_url?(oe(),le("div",ic,[K("img",{src:i.customisation.picture_url,alt:"Chatbot Picture",class:"w-full h-full object-cover"},null,8,lc)])):(oe(),le("div",{key:1,class:"w-8 h-8 rounded-full flex items-center justify-center",style:ce({backgroundColor:(G=(U=i.themeConfig)==null?void 0:U.header)==null?void 0:G.iconBackgroundColor})},x[1]||(x[1]=[K("svg",{width:"23px",height:"23px",viewBox:"0 0 24 24",fill:"currentColor",color:"white",xmlns:"http://www.w3.org/2000/svg"},[K("path",{d:"M19.4003 18C19.7837 17.2499 20 16.4002 20 15.5C20 12.4624 17.5376 10 14.5 10C11.4624 10 9 12.4624 9 15.5C9 18.5376 11.4624 21 14.5 21L21 21C21 21 20 20 19.4143 18.0292M18.85 12C18.9484 11.5153 19 11.0137 19 10.5C19 6.35786 15.6421 3 11.5 3C7.35786 3 4 6.35786 4 10.5C4 11.3766 4.15039 12.2181 4.42676 13C5.50098 16.0117 3 18 3 18H9.5",stroke:"#000000","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)]),4)),K("h2",{class:"text-lg font-semibold",style:ce({color:(J=(A=i.themeConfig)==null?void 0:A.header)==null?void 0:J.textColor})},cn(((se=i.customisation)==null?void 0:se.chatbot_name)||"Chatbot Assistant"),5)]),K("button",{onClick:M,type:"button",class:"p-1 hover:bg-purple-200 rounded-full transition duration-300 ease-in-out"},x[2]||(x[2]=[K("svg",{width:"20px",height:"20px",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg"},[K("path",{d:"M3 3V8M3 8H8M3 8L6 5.29168C7.59227 3.86656 9.69494 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.71683 21 4.13247 18.008 3.22302 14",stroke:"#000000","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)]))],4),K("div",{class:"flex-1 overflow-y-auto p-2 space-y-4",ref_key:"chatContainer",ref:n,style:ce({backgroundColor:(ee=(be=i.themeConfig)==null?void 0:be.chatContainer)==null?void 0:ee.chatAreaBackgroundColor})},[ae(Kl,{name:"message"},{default:dn(()=>{
var _t,Je,at,vt,Mt,Ye,Pn,a,u,p;

return[o.value.length===0&&((_t=i.customisation)!=null&&_t.intro_message_text)?(oe(),le("div",cc,[K("div",{class:"rounded-lg p-3 flex items-start space-x-2",style:ce({backgroundColor:(vt=(at=(Je=i.themeConfig)==null?void 0:Je.message)==null?void 0:at.bot)==null?void 0:vt.backgroundColor,color:(Pn=(Ye=(Mt=i.themeConfig)==null?void 0:Mt.message)==null?void 0:Ye.bot)==null?void 0:Pn.textColor})},[(a=i.customisation)!=null&&a.picture_url?(oe(),le("div",ac,[K("img",{src:i.customisation.picture_url,alt:"Chatbot Picture",class:"w-full h-full object-cover"},null,8,fc)])):(oe(),le("div",{key:1,class:"w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center",style:ce({backgroundColor:(p=(u=i.themeConfig)==null?void 0:u.header)==null?void 0:p.iconBackgroundColor})},x[3]||(x[3]=[K("svg",{width:"20px",height:"20px",viewBox:"0 0 1024 1024",xmlns:"http://www.w3.org/2000/svg"},[K("path",{fill:"white",d:"M864 409.6a192 192 0 0 1-37.888 349.44A256.064 256.064 0 0 1 576 960h-96a32 32 0 1 1 0-64h96a192.064 192.064 0 0 0 181.12-128H736a32 32 0 0 1-32-32V416a32 32 0 0 1 32-32h32c10.368 0 20.544.832 30.528 2.432a288 288 0 0 0-573.056 0A193.235 193.235 0 0 1 256 384h32a32 32 0 0 1 32 32v320a32 32 0 0 1-32 32h-32a192 192 0 0 1-96-358.4 352 352 0 0 1 704 0zM256 448a128 128 0 1 0 0 256V448zm640 128a128 128 0 0 0-128-128v256a128 128 0 0 0 128-128z"})],-1)]),4)),K("div",null,[K("p",{class:"text-sm",innerHTML:i.customisation.intro_message_text},null,8,uc)])],4)])):Ut("",!0),(oe(!0),le(Ae,null,As(o.value,g=>{
var m,b,w,C,y,_,P,T,E,F,$,Y,V,de,ue;

return oe(),le("div",{key:g.id,class:Bt(["flex",g.sender==="user"?"justify-end":"justify-start"])},[K("div",{class:"max-w-xs rounded-lg p-3 flex space-x-2",style:ce(g.sender==="user"?{backgroundColor:(w=(b=(m=i.themeConfig)==null?void 0:m.message)==null?void 0:b.user)==null?void 0:w.backgroundColor}:{backgroundColor:(_=(y=(C=i.themeConfig)==null?void 0:C.message)==null?void 0:y.bot)==null?void 0:_.backgroundColor})},[g.sender!=="user"?(oe(),le("div",{key:0,class:"w-6 h-6 rounded-full flex-shrink-0 overflow-hidden flex justify-center items-center",style:ce({backgroundColor:(T=(P=i.themeConfig)==null?void 0:P.header)==null?void 0:T.iconBackgroundColor})},[(E=i.customisation)!=null&&E.picture_url?(oe(),le("img",{key:0,src:i.customisation.picture_url,alt:"Chatbot Picture",class:"w-full h-full object-cover"},null,8,dc)):(oe(),le("svg",hc,x[4]||(x[4]=[K("path",{fill:"white",d:"M864 409.6a192 192 0 0 1-37.888 349.44A256.064 256.064 0 0 1 576 960h-96a32 32 0 1 1 0-64h96a192.064 192.064 0 0 0 181.12-128H736a32 32 0 0 1-32-32V416a32 32 0 0 1 32-32h32c10.368 0 20.544.832 30.528 2.432a288 288 0 0 0-573.056 0A193.235 193.235 0 0 1 256 384h32a32 32 0 0 1 32 32v320a32 32 0 0 1-32 32h-32a192 192 0 0 1-96-358.4 352 352 0 0 1 704 0zM256 448a128 128 0 1 0 0 256V448zm640 128a128 128 0 0 0-128-128v256a128 128 0 0 0 128-128z"},null,-1)])))],4)):Ut("",!0),K("div",pc,[g.sender==="bot"&&r.value&&g.text===""?(oe(),le("div",gc,[(oe(),le(Ae,null,As(3,Fe=>K("div",{key:Fe,class:"w-2 h-2 bg-gray-600 rounded-full animate-bounce"})),64))])):(oe(),le("p",{key:1,class:Bt(["text-sm",{"message-rtl":N(g.text)}]),style:ce({color:g.sender==="user"?(Y=($=(F=i.themeConfig)==null?void 0:F.message)==null?void 0:$.user)==null?void 0:Y.textColor:(ue=(de=(V=i.themeConfig)==null?void 0:V.message)==null?void 0:de.bot)==null?void 0:ue.textColor}),innerHTML:g.text},null,14,mc)),g.sender==="bot"&&r.value&&g.text===""?Ut("",!0):(oe(),le("span",bc,cn(g.time),1))])],4)],2)
}),128))]
}),_:1})],4),K("div",{class:"p-2",style:ce({backgroundColor:(B=(q=i.themeConfig)==null?void 0:q.inputArea)==null?void 0:B.backgroundColor})},[K("div",_c,[bi(K("input",{"onUpdate:modelValue":x[0]||(x[0]=_t=>s.value=_t),onKeyup:Ql(Q,["enter"]),type:"text",placeholder:"Type a message...",class:"flex-1 bg-white text-gray-800 placeholder-gray-500 rounded-full px-3 py-1 focus:outline-none focus:ring-2 focus:ring-purple-500",style:ce({color:(Pe=(xe=i.themeConfig)==null?void 0:xe.inputArea)==null?void 0:Pe.placeholderTextColor,backgroundColor:(ye=(Me=i.themeConfig)==null?void 0:Me.inputArea)==null?void 0:ye.inputBackgroundColor})},null,36),[[Zl,s.value]]),K("button",{class:"bg-purple-500 hover:bg-purple-600 text-white rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300 ease-in-out",style:ce({backgroundColor:(Zt=(Pt=i.themeConfig)==null?void 0:Pt.sendButton)==null?void 0:Zt.backgroundColor}),type:"button",onClick:Q},x[5]||(x[5]=[K("svg",{width:"22px",height:"22px",fill:"white",xmlns:"http://www.w3.org/2000/svg"},[K("path",{d:"M11.5003 12H5.41872L5.24634 12.7972L4.24158 15.7986C3.69128 17.4424 3.41613 18.2643 3.61359 18.7704C3.78506 19.21 4.15335 19.5432 4.6078 19.6701C5.13111 19.8161 5.92151 19.4604 7.50231 18.7491L17.6367 14.1886C19.1797 13.4942 19.9512 13.1471 20.1896 12.6648C20.3968 12.2458 20.3968 11.7541 20.1896 11.3351C19.9512 10.8529 19.1797 10.5057 17.6367 9.81135L7.48483 5.24303C5.90879 4.53382 5.12078 4.17921 4.59799 4.32468C4.14397 4.45101 3.77572 4.78336 3.60365 5.22209C3.40551 5.72728 3.67772 6.54741 4.22215 8.18767L5.24829 11.2793C5.34179 11.561 5.38855 11.7019 5.407 11.8459C5.42338 11.9738 5.42321 12.1032 5.40651 12.231C5.38768 12.375 5.34057 12.5157 5.24634 12.7972Z",stroke:"#000000","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)]),4)])],4)],4)
}
}},yc=To(vc,[["__scopeId","data-v-fb5fb5fc"]]),Cc={class:"fixed bottom-4 right-4 z-50"},xc={key:0,class:"mb-20"},wc={key:1,class:"mb-20 bg-red-200 text-red-800 p-4 rounded-md"},Sc={__name:"ChatbotWidget",props:{chatbot:Object,customisation:Object,themeConfig:Object,fastapiUrl:String},setup(e){
const t=e,n=Ke(!1),s=Ke(!1),r=Ke(!1),o=()=>{
r.value||(r.value=!0),n.value=!n.value
},i=()=>{
s.value=!0
},l=c=>{
console.error("ChatbotWidget received chat error:",c)
};

return(c,d)=>{
var f,h;

return oe(),le("div",Cc,[ae(js,{name:"fade"},{default:dn(()=>{
var v,S,M,L,Q,N,j,I,x,H,k,Z;

return[!n.value&&((v=t.customisation)!=null&&v.intro_message_text)&&((S=t.customisation)!=null&&S.enable_popup_message)&&!r.value?(oe(),le("div",{key:0,class:"absolute bottom-[4.5rem] right-0 w-48 p-3 text-sm rounded-lg cursor-pointer border-2",onClick:o,"aria-live":"polite",style:ce({backgroundColor:((Q=(L=(M=t.themeConfig)==null?void 0:M.message)==null?void 0:L.bot)==null?void 0:Q.backgroundColor)??"#e5e7eb",color:((I=(j=(N=t.themeConfig)==null?void 0:N.message)==null?void 0:j.bot)==null?void 0:I.textColor)??"#1f2937",borderColor:((k=(H=(x=t.themeConfig)==null?void 0:x.message)==null?void 0:H.bot)==null?void 0:k.borderColor)??"#d1d5db"})},cn((Z=t.customisation)==null?void 0:Z.intro_message_text),5)):Ut("",!0)]
}),_:1}),ae(js,{name:"fade"},{default:dn(()=>[n.value&&e.fastapiUrl?(oe(),le("div",xc,[ae(yc,{chatbot:e.chatbot,customisation:e.customisation,"theme-config":e.themeConfig,"has-warm-up-been-sent":s.value,fastapiUrl:e.fastapiUrl,onWarmUpSent:i,onChatError:l},null,8,["chatbot","customisation","theme-config","has-warm-up-been-sent","fastapiUrl"])])):n.value&&!e.fastapiUrl?(oe(),le("div",wc," Error: Chatbot API URL is missing. ")):Ut("",!0)]),_:1}),K("div",{class:"absolute bottom-0 right-0 w-14 h-14 rounded-full bg-purple-500 text-white flex items-center justify-center cursor-pointer shadow-md hover:shadow-lg transition-shadow duration-300",style:ce({backgroundColor:((h=(f=t.themeConfig)==null?void 0:f.header)==null?void 0:h.iconBackgroundColor)??"#a78bfa"}),onClick:o},d[0]||(d[0]=[K("svg",{width:"30px",height:"30px",viewBox:"0 0 24 24",fill:"currentColor",color:"white",xmlns:"http://www.w3.org/2000/svg"},[K("path",{d:"M19.4003 18C19.7837 17.2499 20 16.4002 20 15.5C20 12.4624 17.5376 10 14.5 10C11.4624 10 9 12.4624 9 15.5C9 18.5376 11.4624 21 14.5 21L21 21C21 21 20 20 19.4143 18.0292M18.85 12C18.9484 11.5153 19 11.0137 19 10.5C19 6.35786 15.6421 3 11.5 3C7.35786 3 4 6.35786 4 10.5C4 11.3766 4.15039 12.2181 4.42676 13C5.50098 16.0117 3 18 3 18H9.5",stroke:"white","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)]),4)])
}
}},Tc=To(Sc,[["__scopeId","data-v-3f7d4abf"]]);(function(){
    const c = window.VUE_CHATBOT_CONFIG;

    if (!c) {
 console.error("No VUE_CHATBOT_CONFIG found");

 return; 
}

    const d = document.createElement("div");
    d.id = "my-dynamically-created-chatbot-widget-container";
    d.style.zIndex = "2147483647";
    d.style.position = "relative";
    document.body.appendChild(d);
    nc({render:()=>bo(Tc,{
        chatbot: c.chatbotData,
        customisation: c.customisationData,
        themeConfig: c.themeConfigData,
        fastapiUrl: c.fastapiUrl
    })}).mount("#" + d.id);
})();