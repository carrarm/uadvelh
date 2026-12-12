import{$ as Pv,$n as rt$2,$t as fp,A as JI,An as nI,At as Yh,B as Mo$1,Bn as pr$1,Bt as ar$1,C as Go$2,Cn as mP,Cr as yu$1,Ct as Wp,D as Ic$1,Dn as ms$1,Dt as YE,E as Hh,Et as Y$1,F as Kh,Fn as pP,Ft as _e$2,G as OE,Gt as cp,H as Ne$2,Hn as pt$1,I as Kr$1,In as pe,It as _h,J as Op$1,Jn as qs$1,K as Og,Kn as qa$1,L as Lf,Ln as ph,Lt as _y,M as Jh$1,Mn as oD,Mt as Zh,N as KI,Nn as oP,Nt as Zl$1,O as Ip,On as mt$1,Ot as YI,P as Kf,Pn as pI,Pt as Zy,Q as Pt,Qn as rp,Qt as fe$1,R as Lg,Rn as po$2,S as Gh,Sn as mI,Sr as yn,St as Wd$1,T as He$2,Tn as mi$2,Tr as zh,Tt as Xh,U as Nn$1,Un as q$1,Ut as cI,V as NE,Vn as ps$1,Vt as b,W as No$1,Wn as qE,Wt as cP,X as Pe$2,Xn as rg,Xt as fI,Y as Ot$1,Yn as rD,Yt as eg$1,Z as Ph,Zn as ri$2,Zt as fP,_ as Ep,_n as kE,_r as xn$1,_t as U,a as Ap,an as gp,ar as tI,at as Rt$1,b as G,bn as lP,br as yP,bt as Vt$1,cn as hP,cr as up,ct as Sn,d as Cl$1,dr as vp,dt as TE,en as fr$1,er as sP,et as Qh,f as Cm,fn as io$1,fr as w,ft as Tc$1,g as Ei$2,gn as jv,gr as xm,gt as Tp,h as Dp,hn as jn$2,hr as xE,ht as Tn$2,i as An$2,in as gl$1,ir as tD,it as Rp,j as Jg,jn as ne$1,jt as Yl$1,k as JE,kn as mu$1,kt as Yf,l as Cd$1,ln as hi$2,lr as uy$1,lt as Sy,m as Dc$1,mn as jh,mr as wc$1,mt as Th,n as $p,nn as gP,nr as si$2,nt as RE,o as Bh,on as gt$1,or as tp,ot as SI,pn as ip,pr as wa$2,pt as Te$3,q as Om,qn as qh,qt as dP,r as Am,rn as gi$2,rr as sr$1,rt as Rm,s as Bi$2,sn as gu$1,sr as uI,st as Sm,t as $h,tn as gI,tr as se,tt as R,u as Ch,un as iD,ur as vI,ut as T,v as F$2,vn as kg,vr as xo$1,vt as Vh,w as HI,wn as mc$1,wr as z,xn as lp,xr as ym,xt as WI,y as Fh,yn as kh,yr as yI,yt as Vi$2,zn as pp,zt as ap}from"./chunk-COCNJM4y.js";var ko$1=null;function de$2(){return ko$1}function Di$1(n){ko$1??=n}var Bt$1=class{};var _t=(()=>{class n{historyGo(e){throw new Error(``)}static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:()=>b(Lo$1),providedIn:`platform`})}return n})();var Lo$1=(()=>{class n extends _t{_location;_history;_doc=b(No$1);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return de$2().getBaseHref(this._doc)}onPopState(e){let i=de$2().getGlobalEventTarget(this._doc,`window`);return i.addEventListener(`popstate`,e,!1),()=>i.removeEventListener(`popstate`,e)}onHashChange(e){let i=de$2().getGlobalEventTarget(this._doc,`window`);return i.addEventListener(`hashchange`,e,!1),()=>i.removeEventListener(`hashchange`,e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,i,r){this._history.pushState(e,i,r)}replaceState(e,i,r){this._history.replaceState(e,i,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:()=>new n,providedIn:`platform`})}return n})();function jo$1(n,t){return n?t?n.endsWith(`/`)?t.startsWith(`/`)?n+t.slice(1):n+t:t.startsWith(`/`)?n+t:`${n}/${t}`:n:t}function Vo$1(n){let t=n.search(/#|\?|$/);return n[t-1]===`/`?n.slice(0,t-1)+n.slice(t):n}function je$2(n){return n&&n[0]!==`?`?`?${n}`:n}var An$1=(()=>{class n{historyGo(e){throw new Error(``)}static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:()=>b(sl),providedIn:`root`})}return n})();var al=new R(``);var sl=(()=>{class n extends An$1{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??b(No$1).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return jo$1(this._baseHref,e)}path(e=!1){let i=this._platformLocation.pathname+je$2(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,o){let a=this.prepareExternalUrl(r+je$2(o));this._platformLocation.pushState(e,i,a)}replaceState(e,i,r,o){let a=this.prepareExternalUrl(r+je$2(o));this._platformLocation.replaceState(e,i,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(i){return new(i||n)(_e$2(_t),_e$2(al,8))};static ɵprov=se({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();var zo$1=(()=>{class n{_subject=new Y$1;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=cl(Vo$1(Bo$1(i))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=``){return this.path()==this.normalize(e+je$2(i))}normalize(e){return n.stripTrailingSlash(dl(this._basePath,Bo$1(e)))}prepareExternalUrl(e){return e&&e[0]!==`/`&&(e=`/`+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i=``,r=null){this._locationStrategy.pushState(r,``,e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+je$2(i)),r)}replaceState(e,i=``,r=null){this._locationStrategy.replaceState(r,``,e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+je$2(i)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state)}),()=>{let i=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e=``,i){this._urlChangeListeners.forEach(r=>r(e,i))}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=je$2;static joinWithSlash=jo$1;static stripTrailingSlash=Vo$1;static ɵfac=function(i){return new(i||n)(_e$2(An$1))};static ɵprov=se({token:n,factory:()=>ll(),providedIn:`root`})}return n})();function ll(){return new zo$1(_e$2(An$1))}function dl(n,t){if(!n||!t.startsWith(n))return t;let e=t.substring(n.length);return e===``||[`/`,`;`,`?`,`#`].includes(e[0])?e:t}function Bo$1(n){return n.replace(/\/index\.html$/,``)}function cl(n){if((/* @__PURE__ */ new RegExp(`^(https?:)?//`)).test(n)){let[,e]=n.split(/\/\/[^\/]+/);return e}return n}var Ei$1=(()=>{class n{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=b(ne$1);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector===`outlet`?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):!1,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static ɵfac=function(i){return new(i||n)(hi$2(gi$2))};static ɵdir=xE({type:n,selectors:[[``,`ngTemplateOutlet`,``]],inputs:{ngTemplateOutletContext:`ngTemplateOutletContext`,ngTemplateOutlet:`ngTemplateOutlet`,ngTemplateOutletInjector:`ngTemplateOutletInjector`},features:[Jg]})}return n})();function jt$2(n,t){t=encodeURIComponent(t);for(let e of n.split(`;`)){let i=e.indexOf(`=`),[r,o]=i==-1?[e,``]:[e.slice(0,i),e.slice(i+1)];if(r.trim()!==t)continue;let a=o;try{a=decodeURIComponent(o)}catch(s){}return a.length>1&&a[0]===`"`&&a[a.length-1]===`"`&&(a=a.slice(1,-1)),a}return null}var wi$1=`browser`;function Uo$1(n){return n===wi$1}var zt$2=class{_doc;constructor(t){this._doc=t}manager};var In$1=(()=>{class n extends zt$2{constructor(e){super(e)}supports(e){return!0}addEventListener(e,i,r,o){return e.addEventListener(i,r,o),()=>this.removeEventListener(e,i,r,o)}removeEventListener(e,i,r,o){return e.removeEventListener(i,r,o)}static ɵfac=function(i){return new(i||n)(_e$2(No$1))};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var Rn=new R(``);var Fi$1=(()=>{class n{_zone;_plugins;_eventNameToPlugin=/* @__PURE__ */ new Map;constructor(e,i){this._zone=i,e.forEach(a=>{a.manager=this});let r=e.filter(a=>!(a instanceof In$1));this._plugins=r.slice().reverse();let o=e.find(a=>a instanceof In$1);o&&this._plugins.push(o)}addEventListener(e,i,r,o){return this._findPluginFor(i).addEventListener(e,i,r,o)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(o=>o.supports(e)),!i)throw new T(-5101,!1);return this._eventNameToPlugin.set(e,i),i}static ɵfac=function(i){return new(i||n)(_e$2(Rn),_e$2(Ne$2))};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var Ni$1=`ng-app-id`;function Ho$1(n){for(let t of n)t.remove()}function $o$1(n,t){let e=t.createElement(`style`);return e.textContent=n,e}function pl(n,t,e,i){let r=n.head?.querySelectorAll(`style[${Ni$1}="${t}"],link[${Ni$1}="${t}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute(Ni$1),o instanceof HTMLLinkElement?i.set(o.href.slice(o.href.lastIndexOf(`/`)+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Ai$1(n,t){let e=t.createElement(`link`);return e.setAttribute(`rel`,`stylesheet`),e.setAttribute(`href`,n),e}var Ti$1=(()=>{class n{doc;appId;nonce;inline=/* @__PURE__ */ new Map;external=/* @__PURE__ */ new Map;hosts=/* @__PURE__ */ new Set;constructor(e,i,r,o={}){this.doc=e,this.appId=i,this.nonce=r,pl(e,i,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,$o$1);i?.forEach(r=>this.addUsage(r,this.external,Ai$1))}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,i,r){let o=i.get(e);o?o.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,r(e,this.doc)))})}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(Ho$1(r.elements),i.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])Ho$1(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,$o$1(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,Ai$1(i,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let i of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of i.elements)o.parentNode===e?o.remove():r.push(o);i.elements=r}}addElement(e,i){return this.nonce&&i.setAttribute(`nonce`,this.nonce),e.appendChild(i)}static ɵfac=function(i){return new(i||n)(_e$2(No$1),_e$2(gu$1),_e$2(Lg,8),_e$2(Og))};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var Mi$1={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var Ri$1=/%COMP%/g;var Wo$1=`%COMP%`;var hl=`_nghost-${Wo$1}`;var gl=`_ngcontent-${Wo$1}`;var bl=!0;var yl=new R(``,{factory:()=>bl});var vl=new R(``);function _l(n){return gl.replace(Ri$1,n)}function xl(n){return hl.replace(Ri$1,n)}function qo$1(n,t){return t.map(e=>e.replace(Ri$1,n))}var Oi$1=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=/* @__PURE__ */ new Map;defaultRenderer;cssVarNamespace;constructor(e,i,r,o,a,s,d=null,u=null,m=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=d,this.tracingService=u,this.cssVarNamespace=m??``,this.defaultRenderer=new Ut(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof Tn$1?r.applyToHost(e):r instanceof Ht$2&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,o=r.get(i.id);if(!o){let a=this.doc,s=this.ngZone,d=this.eventManager,u=this.sharedStylesHost,m=this.removeStylesOnCompDestroy,_=this.tracingService;switch(i.encapsulation){case Pt.Emulated:o=new Tn$1(d,u,i,this.appId,m,a,s,_,this.cssVarNamespace);break;case Pt.ShadowDom:return new Fn$1(d,e,i,a,s,this.nonce,_,this.cssVarNamespace,u);case Pt.ExperimentalIsolatedShadowDom:return new Fn$1(d,e,i,a,s,this.nonce,_,this.cssVarNamespace);default:o=new Ht$2(d,u,i,m,a,s,_,this.cssVarNamespace)}r.set(i.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static ɵfac=function(i){return new(i||n)(_e$2(Fi$1),_e$2(Lf),_e$2(gu$1),_e$2(yl),_e$2(No$1),_e$2(Ne$2),_e$2(Lg),_e$2(Vt$1,8),_e$2(vl,8))};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var Ut=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(t,e,i,r,o=``){this.eventManager=t,this.doc=e,this.ngZone=i,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(t,e){return e?this.doc.createElementNS(Mi$1[e]||e,t):this.doc.createElement(t)}createComment(t){return this.doc.createComment(t)}createText(t){return this.doc.createTextNode(t)}appendChild(t,e){(Go$1(t)?t.content:t).appendChild(e)}insertBefore(t,e,i){if(t){let r=Go$1(t)?t.content:t;if(i!=null&&i.parentNode!==r)throw new T(-5106,!1);r.insertBefore(e,i)}}removeChild(t,e){e.remove()}selectRootElement(t,e){let i=typeof t==`string`?this.doc.querySelector(t):t;if(!i)throw new T(-5104,!1);return e||(i.textContent=``),i}parentNode(t){return t.parentNode}nextSibling(t){return t.nextSibling}setAttribute(t,e,i,r){if(r){e=r+`:`+e;let o=Mi$1[r];o?t.setAttributeNS(o,e,i):t.setAttribute(e,i)}else t.setAttribute(e,i)}removeAttribute(t,e,i){if(i){let r=Mi$1[i];r?t.removeAttributeNS(r,e):t.removeAttribute(`${i}:${e}`)}else t.removeAttribute(e)}addClass(t,e){t.classList.add(e)}removeClass(t,e){t.classList.remove(e)}setStyle(t,e,i,r){let o=e.startsWith(`--`);o&&(e=e.replace(`%NS%`,this.cssVarNamespace)),o||r&(Go$2.DashCase|Go$2.Important)?t.style.setProperty(e,i,r&Go$2.Important?`important`:``):t.style[e]=i}removeStyle(t,e,i){let r=e.startsWith(`--`);r&&(e=e.replace(`%NS%`,this.cssVarNamespace)),r||i&Go$2.DashCase?t.style.removeProperty(e):t.style[e]=``}setProperty(t,e,i){t!=null&&(t[e]=i)}setValue(t,e){t.nodeValue=e}listen(t,e,i,r){if(typeof t==`string`&&(t=de$2().getGlobalEventTarget(this.doc,t),!t))throw new T(-5102,!1);let o=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(t,e,o)),this.eventManager.addEventListener(t,e,o,r)}decoratePreventDefault(t){return e=>{if(e===`__ngUnwrap__`)return t;t(e)===!1&&e.preventDefault()}}};function Go$1(n){return n.tagName===`TEMPLATE`&&n.content!==void 0}var Fn$1=class extends Ut{hostEl;sharedStylesHost;shadowRoot;constructor(t,e,i,r,o,a,s,d,u){super(t,r,o,s,d),this.hostEl=e,this.sharedStylesHost=u,this.shadowRoot=e.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let m=i.styles;m=qo$1(i.id,m).map(T=>T.replace(/%NS%/g,d));for(let T of m){let B=document.createElement(`style`);a&&B.setAttribute(`nonce`,a),B.textContent=T,this.shadowRoot.appendChild(B)}let _=i.getExternalStyles?.();if(_)for(let T of _){let B=Ai$1(T,r);a&&B.setAttribute(`nonce`,a),this.shadowRoot.appendChild(B)}}nodeOrShadowRoot(t){return t===this.hostEl?this.shadowRoot:t}appendChild(t,e){return super.appendChild(this.nodeOrShadowRoot(t),e)}insertBefore(t,e,i){return super.insertBefore(this.nodeOrShadowRoot(t),e,i)}removeChild(t,e){return super.removeChild(null,e)}parentNode(t){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(t)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var Ht$2=class extends Ut{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(t,e,i,r,o,a,s,d,u){super(t,o,a,s,d),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let m=i.styles,_=u?qo$1(u,m):m;this.styles=_.map(T=>T.replace(/%NS%/g,d)),this.styleUrls=i.getExternalStyles?.(u)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&_y.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var Tn$1=class extends Ht$2{contentAttr;hostAttr;constructor(t,e,i,r,o,a,s,d,u){let m=r+`-`+i.id;super(t,e,i,o,a,s,d,u,m),this.contentAttr=_l(m),this.hostAttr=xl(m)}applyToHost(t){this.applyStyles(),this.setAttribute(t,this.hostAttr,``)}createElement(t,e){let i=super.createElement(t,e);return super.setAttribute(i,this.contentAttr,``),i}};var On$1=class n extends Bt$1{supportsDOMEvents=!0;static makeCurrent(){Di$1(new n)}onAndCancel(t,e,i,r){return t.addEventListener(e,i,r),()=>{t.removeEventListener(e,i,r)}}dispatchEvent(t,e){t.dispatchEvent(e)}remove(t){t.remove()}createElement(t,e){return e=e||this.getDefaultDocument(),e.createElement(t)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(t){return t.nodeType===Node.ELEMENT_NODE}isShadowRoot(t){return t instanceof DocumentFragment}getGlobalEventTarget(t,e){return e===`window`?window:e===`document`?t:e===`body`?t.body:null}getBaseHref(t){let e=Dl();return e==null?null:Cl(e)}resetBaseElement(){$t$1=null}getUserAgent(){return window.navigator.userAgent}getCookie(t){return jt$2(document.cookie,t)}};var $t$1=null;function Dl(){return $t$1=$t$1||document.head.querySelector(`base`),$t$1?$t$1.getAttribute(`href`):null}function Cl(n){return new URL(n,document.baseURI).pathname}var Ko$1=[`alt`,`control`,`meta`,`shift`];var El={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var wl={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey};var Yo$1=(()=>{class n extends zt$2{constructor(e){super(e)}supports(e){return n.parseEventName(e)!=null}addEventListener(e,i,r,o){let a=n.parseEventName(i),s=n.eventCallback(a.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>de$2().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let i=e.toLowerCase().split(`.`),r=i.shift();if(i.length===0||!(r===`keydown`||r===`keyup`))return null;let o=n._normalizeKey(i.pop()),a=``,s=i.indexOf(`code`);if(s>-1&&(i.splice(s,1),a=`code.`),Ko$1.forEach(u=>{let m=i.indexOf(u);m>-1&&(i.splice(m,1),a+=u+`.`)}),a+=o,i.length!=0||o.length===0)return null;let d={};return d.domEventName=r,d.fullKey=a,d}static matchEventFullKeyCode(e,i){let r=El[e.key]||e.key,o=``;return i.indexOf(`code.`)>-1&&(r=e.code,o=`code.`),r==null||!r?!1:(r=r.toLowerCase(),r===` `?r=`space`:r===`.`&&(r=`dot`),Ko$1.forEach(a=>{if(a!==r){let s=wl[a];s(e)&&(o+=a+`.`)}}),o+=r,o===i)}static eventCallback(e,i,r){return o=>{n.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>i(o))}}static _normalizeKey(e){return e===`esc`?`escape`:e}static ɵfac=function(i){return new(i||n)(_e$2(No$1))};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();function Nl(n,t,e){return Ei$2(this,null,function*(){let i=G({rootComponent:n},Ml(t,e));return fP(i)})}function Ml(n,t){return{platformRef:t?.platformRef,appProviders:[...Rl,...n?.providers??[]],platformProviders:Tl}}function Al(){On$1.makeCurrent()}function Il(){return new He$2}function Fl(){return Cm(document),document}var Tl=[{provide:Og,useValue:wi$1},{provide:mu$1,useValue:Al,multi:!0},{provide:No$1,useFactory:Fl}];var Rl=[{provide:ms$1,useValue:`root`},{provide:He$2,useFactory:Il},{provide:Rn,useClass:In$1,multi:!0},{provide:Rn,useClass:Yo$1,multi:!0},Oi$1,{provide:Lf,useClass:Ti$1},{provide:Ti$1,useExisting:Lf},Fi$1,{provide:ar$1,useExisting:Oi$1},[]];var Te$2=class n{headers;normalizedNames=/* @__PURE__ */ new Map;lazyInit;lazyUpdate=null;constructor(t){t?typeof t==`string`?this.lazyInit=()=>{this.headers=/* @__PURE__ */ new Map,t.split(`
`).forEach(e=>{let i=e.indexOf(`:`);if(i>0){let r=e.slice(0,i),o=e.slice(i+1).trim();this.addHeaderEntry(r,o)}})}:typeof Headers<`u`&&t instanceof Headers?(this.headers=/* @__PURE__ */ new Map,t.forEach((e,i)=>{this.addHeaderEntry(i,e)})):this.lazyInit=()=>{this.headers=/* @__PURE__ */ new Map,Object.entries(t).forEach(([e,i])=>{this.setHeaderEntries(e,i)})}:this.headers=/* @__PURE__ */ new Map}has(t){return this.init(),this.headers.has(t.toLowerCase())}get(t){this.init();let e=this.headers.get(t.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(t){return this.init(),this.headers.get(t.toLowerCase())||null}append(t,e){return this.clone({name:t,value:e,op:`a`})}set(t,e){return this.clone({name:t,value:e,op:`s`})}delete(t,e){return this.clone({name:t,value:e,op:`d`})}maybeSetNormalizedName(t,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,t)}init(){this.lazyInit&&(this.lazyInit instanceof n?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(t=>this.applyUpdate(t)),this.lazyUpdate=null))}copyFrom(t){t.init();for(let[e,i]of t.headers.entries())this.headers.set(e,i),this.normalizedNames.set(e,t.normalizedNames.get(e))}clone(t){let e=new n;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof n?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([t]),e}applyUpdate(t){let e=t.name.toLowerCase();switch(t.op){case`a`:case`s`:let i=t.value;if(typeof i==`string`&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(t.name,e);let r=t.op===`a`?(this.headers.get(e)||[]).slice():[];r.push(...i),this.headers.set(e,r);break;case`d`:let o=t.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(d=>a.indexOf(d)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}}}addHeaderEntry(t,e){let i=t.toLowerCase();this.maybeSetNormalizedName(t,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e])}setHeaderEntries(t,e){let i=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=t.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(t,r)}forEach(t){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>t(this.normalizedNames.get(e),this.headers.get(e)))}};var Li$1=class{map=/* @__PURE__ */ new Map;set(t,e){return this.map.set(t,e),this}get(t){return this.map.has(t)||this.map.set(t,t.defaultValue()),this.map.get(t)}delete(t){return this.map.delete(t),this}has(t){return this.map.has(t)}keys(){return this.map.keys()}};var Vi$1=class{encodeKey(t){return Zo$1(t)}encodeValue(t){return Zo$1(t)}decodeKey(t){return decodeURIComponent(t)}decodeValue(t){return decodeURIComponent(t)}};function Ol(n,t){let e=/* @__PURE__ */ new Map;return n.length>0&&n.replace(/^\?/,``).split(`&`).forEach(r=>{let o=r.indexOf(`=`),[a,s]=o==-1?[t.decodeKey(r),``]:[t.decodeKey(r.slice(0,o)),t.decodeValue(r.slice(o+1))],d=e.get(a)||[];d.push(s),e.set(a,d)}),e}var Pl=/[&+#]/g;function Zo$1(n){return encodeURI(n).replace(Pl,encodeURIComponent)}function Pn$1(n){return`${n}`}var Fe$1=class n{map;encoder;updates=null;cloneFrom=null;constructor(t={}){if(this.encoder=t.encoder||new Vi$1,t.fromString){if(t.fromObject)throw new T(2805,!1);this.map=Ol(t.fromString,this.encoder)}else t.fromObject?(this.map=/* @__PURE__ */ new Map,Object.keys(t.fromObject).forEach(e=>{let i=t.fromObject[e],r=Array.isArray(i)?i.map(Pn$1):[Pn$1(i)];this.map.set(e,r)})):this.map=null}has(t){return this.init(),this.map.has(t)}get(t){this.init();let e=this.map.get(t);return e?e[0]:null}getAll(t){return this.init(),this.map.get(t)||null}keys(){return this.init(),Array.from(this.map.keys())}append(t,e){return this.clone({param:t,value:e,op:`a`})}appendAll(t){let e=[];return Object.keys(t).forEach(i=>{let r=t[i];Array.isArray(r)?r.forEach(o=>{e.push({param:i,value:o,op:`a`})}):e.push({param:i,value:r,op:`a`})}),this.clone(e)}set(t,e){return this.clone({param:t,value:e,op:`s`})}delete(t,e){return this.clone({param:t,value:e,op:`d`})}toString(){return this.init(),this.keys().map(t=>{let e=this.encoder.encodeKey(t);return this.map.get(t).map(i=>e+`=`+this.encoder.encodeValue(i)).join(`&`)}).filter(t=>t!==``).join(`&`)}clone(t){let e=new n({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(t),e}init(){if(this.map===null&&(this.map=/* @__PURE__ */ new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[t,e]of this.cloneFrom.map.entries())this.map.set(t,e);this.updates.forEach(t=>{switch(t.op){case`a`:case`s`:let e=t.op===`a`?(this.map.get(t.param)||[]).slice():[];e.push(Pn$1(t.value)),this.map.set(t.param,e);break;case`d`:if(t.value!==void 0){let i=(this.map.get(t.param)||[]).slice(),r=i.indexOf(Pn$1(t.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(t.param,i):this.map.delete(t.param)}else{this.map.delete(t.param);break}}}),this.cloneFrom=this.updates=null}}};function kl(n){switch(n){case`DELETE`:case`GET`:case`HEAD`:case`OPTIONS`:case`JSONP`:return!1;default:return!0}}function Xo$1(n){return typeof ArrayBuffer<`u`&&n instanceof ArrayBuffer}function Jo$1(n){return typeof Blob<`u`&&n instanceof Blob}function Qo$1(n){return typeof FormData<`u`&&n instanceof FormData}function Ll(n){return typeof URLSearchParams<`u`&&n instanceof URLSearchParams}var Pi$1=`Content-Type`;var ea$1=`Accept`;var ia$1=`text/plain`;var ra$1=`application/json`;var Vl=`${ra$1}, ${ia$1}, */*`;var xt$1=class n{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType=`json`;method;params;urlWithParams;transferCache;timeout;constructor(t,e,i,r){this.url=e,this.method=t.toUpperCase();let o;if(kl(this.method)||r?(this.body=i!==void 0?i:null,o=r):o=i,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout==`number`){if(o.timeout<1||!Number.isInteger(o.timeout))throw new T(2822,``);this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new Te$2,this.context??=new Li$1,!this.params)this.params=new Fe$1,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,d=``,u=e.indexOf(`#`);u!==-1&&(d=e.substring(u),s=e.substring(0,u));let m=s.indexOf(`?`),_=m===-1?`?`:m<s.length-1?`&`:``;this.urlWithParams=s+_+a+d}}}serializeBody(){return this.body===null?null:typeof this.body==`string`||Xo$1(this.body)||Jo$1(this.body)||Qo$1(this.body)||Ll(this.body)?this.body:this.body instanceof Fe$1?this.body.toString():typeof this.body==`object`||typeof this.body==`boolean`||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||Qo$1(this.body)?null:Jo$1(this.body)?this.body.type||null:Xo$1(this.body)?null:typeof this.body==`string`?ia$1:this.body instanceof Fe$1?`application/x-www-form-urlencoded;charset=UTF-8`:typeof this.body==`object`||typeof this.body==`number`||typeof this.body==`boolean`?ra$1:null}clone(t={}){let e=t.method||this.method,i=t.url||this.url,r=t.responseType||this.responseType,o=t.keepalive??this.keepalive,a=t.priority||this.priority,s=t.cache||this.cache,d=t.mode||this.mode,u=t.redirect||this.redirect,m=t.credentials||this.credentials,_=t.referrer??this.referrer,T=t.integrity||this.integrity,B=t.referrerPolicy||this.referrerPolicy,Q=t.transferCache??this.transferCache,O=t.timeout??this.timeout,P=t.body!==void 0?t.body:this.body,ue=t.withCredentials??this.withCredentials,ae=t.reportProgress??this.reportProgress,Ce=t.reportUploadProgress??this.reportUploadProgress,Ye=t.reportDownloadProgress??this.reportDownloadProgress,ye=t.headers||this.headers,Ze=t.params||this.params,Xe=t.context??this.context;return t.setHeaders!==void 0&&(ye=Object.keys(t.setHeaders).reduce((ke,ve)=>ke.set(ve,t.setHeaders[ve]),ye)),t.setParams&&(Ze=Object.keys(t.setParams).reduce((ke,ve)=>ke.set(ve,t.setParams[ve]),Ze)),new n(e,i,P,{params:Ze,headers:ye,context:Xe,reportProgress:ae,reportUploadProgress:Ce,reportDownloadProgress:Ye,responseType:r,withCredentials:ue,transferCache:Q,keepalive:o,cache:s,priority:a,timeout:O,mode:d,redirect:u,credentials:m,referrer:_,integrity:T,referrerPolicy:B})}};var ot$1=(function(n){return n[n.Sent=0]=`Sent`,n[n.UploadProgress=1]=`UploadProgress`,n[n.ResponseHeader=2]=`ResponseHeader`,n[n.DownloadProgress=3]=`DownloadProgress`,n[n.Response=4]=`Response`,n[n.User=5]=`User`,n})(ot$1||{});var Gt$1=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(t,e=200,i=`OK`){this.headers=t.headers||new Te$2,this.status=t.status!==void 0?t.status:e,this.statusText=t.statusText||i,this.url=t.url||null,this.redirected=t.redirected,this.responseType=t.responseType,this.ok=this.status>=200&&this.status<300}};var Bi$1=class n extends Gt$1{constructor(t={}){super(t)}type=ot$1.ResponseHeader;clone(t={}){return new n({headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0})}};var Wt$2=class n extends Gt$1{body;constructor(t={}){super(t),this.body=t.body!==void 0?t.body:null}type=ot$1.Response;clone(t={}){return new n({body:t.body!==void 0?t.body:this.body,headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0,redirected:t.redirected??this.redirected,responseType:t.responseType??this.responseType})}};var rt$1=class extends Gt$1{name=`HttpErrorResponse`;message;error;ok=!1;constructor(t){super(t,0,`Unknown Error`),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${t.url||`(unknown url)`}`:this.message=`Http failure response for ${t.url||`(unknown url)`}: ${t.status} ${t.statusText}`,this.error=t.error||null}};var Bl=200;var jl=/^\)\]\}',?\n/;var zl=new R(``,{factory:()=>null});var Ul=(()=>{class n{fetchImpl=b(ji$1,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=b(Ne$2);destroyRef=b(pe);maxResponseSize=b(zl);handle(e){return new w(i=>{let r=new AbortController,o=!1,a={next:d=>{d.type===ot$1.Response&&(o=!0),i.next(d)},error:d=>{o=!0,i.error(d)},complete:()=>{o=!0,i.complete()}};this.doRequest(e,r.signal,a).then(zi$1,d=>a.error(new rt$1({error:d})));let s;return e.timeout&&(s=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException(`signal timed out`,`TimeoutError`))},e.timeout))),()=>{s!==void 0&&clearTimeout(s),!o&&!r.signal.aborted&&r.abort()}})}doRequest(e,i,r){return Ei$2(this,null,function*(){let o=this.createRequestInit(e),a;try{let P=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,G({signal:i},o)));Hl(P),r.next({type:ot$1.Sent}),a=yield P}catch(P){r.error(new rt$1({error:P,status:P.status??0,statusText:P.statusText,url:e.urlWithParams,headers:P.headers}));return}let s=new Te$2(a.headers),d=a.statusText,u=a.url||e.urlWithParams,m=a.status,_=null,T=e.reportProgress||e.reportDownloadProgress;if(T&&r.next(new Bi$1({headers:s,status:m,statusText:d,url:u})),a.body){let P=a.headers.get(Pi$1)??``,ue=a.headers.get(`content-length`),ae=ue!==null?Number(ue):NaN;this.maxResponseSize!==null&&Number.isFinite(ae)&&ae>this.maxResponseSize&&(yield a.body.cancel(),ta$1(this.maxResponseSize));let Ce=[],Ye=a.body.getReader(),ye=0,Ze,Xe,ke=typeof Zone<`u`&&Zone.current,ve=!1;if(yield this.ngZone.runOutsideAngular(()=>Ei$2(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield Ye.cancel(),ve=!0;break}let{done:C,value:c}=yield Ye.read();if(C)break;if(Ce.push(c),ye+=c.length,this.maxResponseSize!==null&&ye>this.maxResponseSize&&(yield Ye.cancel(),ta$1(this.maxResponseSize)),T){Xe=e.responseType===`text`?(Xe??``)+(Ze??=na$1(P)).decode(c,{stream:!0}):void 0;let E=()=>r.next({type:ot$1.DownloadProgress,total:Number.isFinite(ae)?ae:void 0,loaded:ye,partialText:Xe});ke?ke.run(E):E()}}})),ve){r.complete();return}let g=this.concatChunks(Ce,ye);try{_=this.parseBody(e,g,P,m)}catch(C){r.error(new rt$1({error:C,headers:new Te$2(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}m===0&&(m=_?Bl:0);let B=m>=200&&m<300,Q=a.redirected,O=a.type;B?(r.next(new Wt$2({body:_,headers:s,status:m,statusText:d,url:u,redirected:Q,responseType:O})),r.complete()):r.error(new rt$1({error:_,headers:s,status:m,statusText:d,url:u,redirected:Q,responseType:O}))})}parseBody(e,i,r,o){switch(e.responseType){case`json`:let a=new TextDecoder().decode(i).replace(jl,``);if(a===``)return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case`text`:return na$1(r).decode(i);case`blob`:return new Blob([i],{type:r});case`arraybuffer`:return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new T(2824,!1);let i={},r;if(r=e.credentials,e.withCredentials&&(r=`include`),e.headers.forEach((o,a)=>i[o]=a.join(`,`)),e.headers.has(ea$1)||(i[ea$1]=Vl),!e.headers.has(Pi$1)){let o=e.detectContentTypeHeader();o!==null&&(i[Pi$1]=o)}return{body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),o=0;for(let a of e)r.set(a,o),o+=a.length;return r}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var ji$1=class{};function zi$1(){}function Hl(n){n.then(zi$1,zi$1)}function ta$1(n){throw new T(-2825,!1)}var $l=/charset=\s*["']?([^;"'\s]+)["']?/i;function na$1(n){let t=n.match($l);if(t!==null)try{return new TextDecoder(t[1])}catch(e){}return new TextDecoder}var Gl=new R(``,{factory:()=>!0});var Wl=`XSRF-TOKEN`;var ql=new R(``,{factory:()=>Wl});var Kl=`X-XSRF-TOKEN`;var Yl=new R(``,{factory:()=>Kl});var Zl=(()=>{class n{cookieName=b(ql);doc=b(No$1);lastCookieString=``;lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||``;return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=jt$2(e,this.cookieName),this.lastCookieString=e),this.lastToken}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var Xl=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=_e$2(Zl),r},providedIn:`root`})}return n})();function Jl(n,t){if(!b(Gl)||n.method===`GET`||n.method===`HEAD`)return t(n);try{let r=b(_t).href,{origin:o}=new URL(r),{origin:a}=new URL(n.url,o);if(o!==a)return t(n)}catch(r){return t(n)}let e=b(Xl).getToken(),i=b(Yl);return e!=null&&!n.headers.has(i)&&(n=n.clone({headers:n.headers.set(i,e)})),t(n)}function Ql(n,t){return t(n)}function ed(n,t,e){return(i,r)=>po$2(e,()=>t(i,o=>n(o,r)))}var td=new R(``,{factory:()=>[Jl]});var oa$1=new R(``);var nd=new R(``,{factory:()=>!0});var id=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=_e$2(Ul),r},providedIn:`root`})}return n})();var rd=(()=>{class n{backend;injector;chain=null;pendingTasks=b(qs$1);contributeToStability=b(nd);constructor(e,i){this.backend=e,this.injector=i}handle(e){if(this.chain===null){let r=this.injector.get(aa$1,null,{skipSelf:!0}),o=r!==null&&this.backend===r,a=this.injector.get(oa$1,[],o?{self:!0}:void 0),s=Array.from(/* @__PURE__ */ new Set([...this.injector.get(td),...a]));this.chain=s.reduceRight((d,u)=>ed(d,u,this.injector),Ql)}let i=this.chain;if(this.contributeToStability){let r=this.pendingTasks.add();return $p(()=>i(e,o=>this.backend.handle(o))).pipe(Gh(r))}else return $p(()=>i(e,r=>this.backend.handle(r)))}static ɵfac=function(i){return new(i||n)(_e$2(id),_e$2(fe$1))};static ɵprov=se({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();var aa$1=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=_e$2(rd),r},providedIn:`root`})}return n})();function ki$1(n,t){return G({body:t},n)}var Ui$1=(()=>{class n{handler;constructor(e){this.handler=e}request(e,i,r={}){let o;if(e instanceof xt$1)o=e;else{let d;r.headers instanceof Te$2?d=r.headers:d=new Te$2(r.headers);let u;r.params&&(r.params instanceof Fe$1?u=r.params:u=new Fe$1({fromObject:r.params})),o=new xt$1(e,i,r.body!==void 0?r.body:null,{headers:d,context:r.context,params:u,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||`json`,withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let a=Ch(o).pipe(Bh(d=>this.handler.handle(d)));if(e instanceof xt$1||r.observe===`events`)return a;let s=a.pipe(An$2(d=>d instanceof Wt$2));switch(r.observe||`body`){case`body`:switch(o.responseType){case`arraybuffer`:return s.pipe(gt$1(d=>{if(d.body!==null&&!(d.body instanceof ArrayBuffer))throw new T(2806,!1);return d.body}));case`blob`:return s.pipe(gt$1(d=>{if(d.body!==null&&!(d.body instanceof Blob))throw new T(2807,!1);return d.body}));case`text`:return s.pipe(gt$1(d=>{if(d.body!==null&&typeof d.body!=`string`)throw new T(2808,!1);return d.body}));default:return s.pipe(gt$1(d=>d.body))}case`response`:return s;default:throw new T(2809,!1)}}delete(e,i={}){return this.request(`DELETE`,e,i)}get(e,i={}){return this.request(`GET`,e,i)}head(e,i={}){return this.request(`HEAD`,e,i)}jsonp(e,i){return this.request(`JSONP`,e,{params:new Fe$1().append(i,`JSONP_CALLBACK`),observe:`body`,responseType:`json`})}options(e,i={}){return this.request(`OPTIONS`,e,i)}patch(e,i,r={}){return this.request(`PATCH`,e,ki$1(r,i))}post(e,i,r={}){return this.request(`POST`,e,ki$1(r,i))}put(e,i,r={}){return this.request(`PUT`,e,ki$1(r,i))}static ɵfac=function(i){return new(i||n)(_e$2(aa$1))};static ɵprov=se({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();var Op=(()=>{class n{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||``}static ɵfac=function(i){return new(i||n)(_e$2(No$1))};static ɵprov=se({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();var Hi$1=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=_e$2(sd),r},providedIn:`root`})}return n})();var sd=(()=>{class n extends Hi$1{_doc=b(No$1);sanitize(e,i){if(i==null)return null;switch(e){case U.NONE:return i;case U.HTML:return si$2(i,`HTML`)?rt$2(i):Wd$1(this._doc,String(i)).toString();case U.STYLE:return si$2(i,`Style`)?rt$2(i):i;case U.SCRIPT:if(si$2(i,`Script`))return rt$2(i);throw new T(5200,!1);case U.URL:return si$2(i,`URL`)?rt$2(i):qa$1(String(i));case U.RESOURCE_URL:if(si$2(i,`ResourceURL`))return rt$2(i);throw new T(-5201,!1);default:throw new T(5202,!1)}}bypassSecurityTrustHtml(e){return Sm(e)}bypassSecurityTrustStyle(e){return xm(e)}bypassSecurityTrustScript(e){return Am(e)}bypassSecurityTrustUrl(e){return Rm(e)}bypassSecurityTrustResourceUrl(e){return Om(e)}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var kn$1=/* @__PURE__ */ new WeakMap;var Re$2=(()=>{class n{_appRef;_injector=b(ne$1);_environmentInjector=b(fe$1);load(e){let i=this._appRef=this._appRef||this._injector.get(mi$2),r=kn$1.get(i);r||(r={loaders:/* @__PURE__ */ new Set,refs:[]},kn$1.set(i,r),i.onDestroy(()=>{kn$1.get(i)?.refs.forEach(o=>o.destroy()),kn$1.delete(i)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(mP(e,{environmentInjector:this._environmentInjector})))}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var sa$1=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=TE({type:n,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return n})();var Ln$1;function dd(){if(Ln$1===void 0&&(Ln$1=null,typeof window<`u`)){let n=window;if(n.trustedTypes!==void 0)try{Ln$1=n.trustedTypes.createPolicy(`angular#components`,{createHTML:t=>t})}catch(t){console.error(t)}}return Ln$1}function St(n){return dd()?.createHTML(n)||n}function la$1(n){return Error(`Unable to find icon with the name "${n}"`)}function cd(){return Error(`Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.`)}function da$1(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function ca$1(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var Oe$2=class{url;svgText;options;svgElement=null;constructor(t,e,i){this.url=t,this.svgText=e,this.options=i}};var ma$1=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=/* @__PURE__ */ new Map;_iconSetConfigs=/* @__PURE__ */ new Map;_cachedIconsByUrl=/* @__PURE__ */ new Map;_inProgressUrlFetches=/* @__PURE__ */ new Map;_fontCssClassesByAlias=/* @__PURE__ */ new Map;_resolvers=[];_defaultFontSetClass;constructor(e,i,r,o){this._httpClient=e,this._sanitizer=i,this._errorHandler=o,this._document=r}addSvgIcon(e,i,r){return this.addSvgIconInNamespace(``,e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace(``,e,i,r)}addSvgIconInNamespace(e,i,r,o){return this._addSvgIconConfig(e,i,new Oe$2(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,o){let a=this._sanitizer.sanitize(U.HTML,r);if(!a)throw ca$1(r);let s=St(a);return this._addSvgIconConfig(e,i,new Oe$2(``,s,o))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace(``,e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace(``,e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new Oe$2(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let o=this._sanitizer.sanitize(U.HTML,i);if(!o)throw ca$1(i);let a=St(o);return this._addSvgIconSetConfig(e,new Oe$2(``,a,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=md(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(U.RESOURCE_URL,e);if(!i)throw da$1(e);let r=this._cachedIconsByUrl.get(i);return r?Ch(Vn$1(r)):this._loadSvgIconFromConfig(new Oe$2(e,null)).pipe(eg$1(o=>this._cachedIconsByUrl.set(i,o)),gt$1(o=>Vn$1(o)))}getNamedSvgIcon(e,i=``){let r=ua$1(i,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(i);return a?this._getSvgFromIconSetConfigs(e,a):Th(la$1(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Ch(Vn$1(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(gt$1(i=>Vn$1(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return Ch(r);let o=i.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(gl$1(s=>{let u=`Loading icon set URL: ${this._sanitizer.sanitize(U.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(u)),Ch(null)})));return Fh(o).pipe(gt$1(()=>{let a=this._extractIconWithNameFromAnySet(e,i);if(!a)throw la$1(e);return a}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(eg$1(i=>e.svgText=i),gt$1(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Ch(null):this._fetchIcon(e).pipe(eg$1(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let o=e.querySelector(`[id="${i}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute(`id`),a.nodeName.toLowerCase()===`svg`)return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()===`symbol`)return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(St(`<svg></svg>`));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let i=this._document.createElement(`DIV`);i.innerHTML=e;let r=i.querySelector(`svg`);if(!r)throw Error(`<svg> tag not found`);return r}_toSvgElement(e){let i=this._svgElementFromString(St(`<svg></svg>`)),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o],d=a.toLowerCase();d!==`id`&&!d.startsWith(`on`)&&i.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[o].cloneNode(!0));return i}_setSvgAttributes(e,i){return e.setAttribute(`fit`,``),e.setAttribute(`height`,`100%`),e.setAttribute(`width`,`100%`),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),e.setAttribute(`focusable`,`false`),i&&i.viewBox&&e.setAttribute(`viewBox`,i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw cd();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let a=this._sanitizer.sanitize(U.RESOURCE_URL,i);if(!a)throw da$1(i);let s=this._inProgressUrlFetches.get(a);if(s)return s;let d=this._httpClient.get(a,{responseType:`text`,withCredentials:o}).pipe(gt$1(u=>St(u)),Gh(()=>this._inProgressUrlFetches.delete(a)),Bi$2());return this._inProgressUrlFetches.set(a,d),d}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(ua$1(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,e);if(o)return ud(o)?new Oe$2(o.url,null,o.options):new Oe$2(o,null)}}static ɵfac=function(i){return new(i||n)(_e$2(Ui$1,8),_e$2(Hi$1),_e$2(No$1,8),_e$2(He$2))};static ɵprov=se({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();function Vn$1(n){return n.cloneNode(!0)}function ua$1(n,t){return n+`:`+t}function ud(n){return!!(n.url&&n.options)}function md(n){let t=null,e=!1;return n.fonts&&typeof n.fonts.forEach==`function`&&n.fonts.forEach(i=>{let r=i.family.replace(/['"]/g,``).trim().toLowerCase();(r===`material icons`||r.startsWith(`material icons `))&&(e=!0),r.startsWith(`material symbols rounded`)?t=`rounded`:r.startsWith(`material symbols sharp`)?t=`sharp`:r.startsWith(`material symbols`)&&(t=`outlined`)}),[t&&!e?`material-symbols-${t}`:`material-icons`,`mat-ligature-font`]}var fd=new R(`cdk-dir-doc`,{providedIn:`root`,factory:()=>b(No$1)});var pd=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function fa$1(n){let t=n?.toLowerCase()||``;return t===`auto`&&typeof navigator<`u`&&navigator?.language?pd.test(navigator.language)?`rtl`:`ltr`:t===`rtl`?`rtl`:`ltr`}var $i$1=(()=>{class n{get value(){return this.valueSignal()}valueSignal=Mo$1(`ltr`);change=new Pe$2;constructor(){let e=b(fd,{optional:!0});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(fa$1(i||r||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var hd=new R(`MAT_ICON_DEFAULT_OPTIONS`);var gd=new R(`mat-icon-location`,{providedIn:`root`,factory:()=>{let n=b(No$1),t=n?n.location:null;return{getPathname:()=>t?t.pathname+t.search:``}}});var pa$1=[`clip-path`,`color-profile`,`src`,`cursor`,`fill`,`filter`,`marker`,`marker-start`,`marker-mid`,`marker-end`,`mask`,`stroke`];var bd=pa$1.map(n=>`[${n}]`).join(`, `);var yd=/^url\(['"]?#(.*?)['"]?\)$/;var lh=(()=>{class n{_elementRef=b(pr$1);_iconRegistry=b(ma$1);_location=b(gd);_errorHandler=b(He$2);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=z.EMPTY;constructor(){let e=b(new Wp(`aria-hidden`),{optional:!0}),i=b(hd,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute(`aria-hidden`,`true`)}_splitIconName(e){if(!e)return[``,``];let i=e.split(`:`);switch(i.length){case 1:return[``,i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()===`svg`)&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes(`mat-ligature-font`)&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e==`string`?e.trim().split(` `)[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences,r=e.startsWith(`//`)?`/.${e}`:e;i&&i.forEach((o,a)=>{o.forEach(s=>{a.setAttribute(s.name,`url('${r}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(bd),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||/* @__PURE__ */ new Map;for(let o=0;o<i.length;o++)pa$1.forEach(a=>{let s=i[o],d=s.getAttribute(a),u=d?d.match(yd):null;if(u){let m=r.get(s);m||(m=[],r.set(s,m)),m.push({name:a,value:u[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(Vi$2(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){return TE({type:n,selectors:[[`mat-icon`]],hostAttrs:[`role`,`img`,1,`mat-icon`,`notranslate`],hostVars:10,hostBindings:function(r,o){r&2&&(ap(`data-mat-icon-type`,o._usingFontIcon()?`font`:`svg`)(`data-mat-icon-name`,o._svgName||o.fontIcon)(`data-mat-icon-namespace`,o._svgNamespace||o.fontSet)(`fontIcon`,o._usingFontIcon()?o.fontIcon:null),SI(o.color?`mat-`+o.color:``),Tp(`mat-icon-inline`,o.inline)(`mat-icon-no-color`,o.color!==`primary`&&o.color!==`accent`&&o.color!==`warn`))},inputs:{color:`color`,inline:[2,`inline`,`inline`,pP],svgIcon:`svgIcon`,fontSet:`fontSet`,fontIcon:`fontIcon`},exportAs:[`matIcon`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,o){r&1&&(fI(),pI(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return n})();function qt$1(n){return n.buttons===0||n.detail===0}function Kt$1(n){let t=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!t&&t.identifier===-1&&(t.radiusX==null||t.radiusX===1)&&(t.radiusY==null||t.radiusY===1)}var Gi$1;function ha$1(){if(Gi$1==null){let n=typeof document<`u`?document.head:null;Gi$1=!!(n&&(n.createShadowRoot||n.attachShadow))}return Gi$1}function Wi$1(n){if(ha$1()){let t=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&t instanceof ShadowRoot)return t}return null}function vd(){let n=typeof document<`u`&&document?document.activeElement:null;for(;n&&n.shadowRoot;){let t=n.shadowRoot.activeElement;if(t===n)break;n=t}return n}function ge$1(n){if(n.composedPath)try{return n.composedPath()[0]}catch(t){}return n.target}var qi$1;try{qi$1=typeof Intl<`u`&&Intl.v8BreakIterator}catch(n){qi$1=!1}var H$1=(()=>{class n{_platformId=b(Og);isBrowser=this._platformId?Uo$1(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||qi$1)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var Yt$2;function ga$1(){if(Yt$2==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>Yt$2=!0}))}finally{Yt$2=Yt$2||!1}return Yt$2}function Dt(n){return ga$1()?n:!!n.capture}function ba$1(n,t=0){return ya$1(n)?Number(n):arguments.length===2?t:0}function ya$1(n){return!isNaN(parseFloat(n))&&!isNaN(Number(n))}function be$1(n){return n instanceof pr$1?n.nativeElement:n}var va$1=new R(`cdk-input-modality-detector-options`);var _a$1={ignoreKeys:[18,17,224,91,16]};var xa$1=650;var Ki$1={passive:!0,capture:!0};var Sa$1=(()=>{class n{_platform=b(H$1);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Tn$2(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=ge$1(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<xa$1||(this._modality.next(qt$1(e)?`keyboard`:`mouse`),this._mostRecentTarget=ge$1(e))};_onTouchstart=e=>{if(Kt$1(e)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=ge$1(e)};constructor(){let e=b(Ne$2),i=b(No$1),r=b(va$1,{optional:!0});if(this._options=G(G({},_a$1),r),this.modalityDetected=this._modality.pipe(Yh(1)),this.modalityChanged=this.modalityDetected.pipe($h()),this._platform.isBrowser){let o=b(ar$1).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(i,`keydown`,this._onKeydown,Ki$1),o.listen(i,`mousedown`,this._onMousedown,Ki$1),o.listen(i,`touchstart`,this._onTouchstart,Ki$1)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var Zt$1=(function(n){return n[n.IMMEDIATE=0]=`IMMEDIATE`,n[n.EVENTUAL=1]=`EVENTUAL`,n})(Zt$1||{});var Da$1=new R(`cdk-focus-monitor-default-options`);var Bn$1=Dt({passive:!0,capture:!0});var Yi$1=(()=>{class n{_ngZone=b(Ne$2);_platform=b(H$1);_inputModalityDetector=b(Sa$1);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=/* @__PURE__ */ new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=/* @__PURE__ */ new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=b(No$1);_stopInputModalityDetector=new Y$1;constructor(){let e=b(Da$1,{optional:!0});this._detectionMode=e?.detectionMode||Zt$1.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let i=ge$1(e);for(let r=i;r;r=r.parentElement)e.type===`focus`?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,i=!1){let r=be$1(e);if(!this._platform.isBrowser||r.nodeType!==1)return Ch();let o=Wi$1(r)||this._document,a=this._elementInfo.get(r);if(a)return i&&(a.checkChildren=!0),a.subject;let s={checkChildren:i,subject:new Y$1,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let i=be$1(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(e,i,r){let o=be$1(e);o===this._document.activeElement?this._getClosestElementsInfo(o).forEach(([s,d])=>this._originChanged(s,i,d)):(this._setOrigin(i),typeof o.focus==`function`&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?`mouse`:`program`}_shouldBeAttributedToTouch(e){return this._detectionMode===Zt$1.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle(`cdk-focused`,!!i),e.classList.toggle(`cdk-touch-focused`,i===`touch`),e.classList.toggle(`cdk-keyboard-focused`,i===`keyboard`),e.classList.toggle(`cdk-mouse-focused`,i===`mouse`),e.classList.toggle(`cdk-program-focused`,i===`program`)}_setOrigin(e,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e===`touch`&&i,this._detectionMode===Zt$1.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?xa$1:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,i){let r=this._elementInfo.get(i),o=ge$1(e);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r)}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,Bn$1),i.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,Bn$1)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Xh(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,Bn$1),i.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,Bn$1),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&i.push([o,r])}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!==`mouse`||!i||i===e||e.nodeName!==`INPUT`&&e.nodeName!==`TEXTAREA`||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(i))return!0}return!1}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();function Lh(n){return Array.isArray(n)?n:[n]}var Ca$1=/* @__PURE__ */ new Set;var at$1;var Zi$1=(()=>{class n{_platform=b(H$1);_nonce=b(Lg,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):xd}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&_d(e,this._nonce),this._matchMedia(e)}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();function _d(n,t){if(!Ca$1.has(n))try{at$1||(at$1=document.createElement(`style`),t&&at$1.setAttribute(`nonce`,t),at$1.setAttribute(`type`,`text/css`),document.head.appendChild(at$1)),at$1.sheet&&(at$1.sheet.insertRule(`@media ${n.replace(/[{}]/g,``)} {body{ }}`,0),Ca$1.add(n))}catch(e){console.error(e)}}function xd(n){return{matches:n===`all`||n===``,media:n,addListener:()=>{},removeListener:()=>{}}}var Sd=(()=>{class n{_platform=b(H$1);isDisabled(e){return e.hasAttribute(`disabled`)}isVisible(e){return Cd(e)&&getComputedStyle(e).visibility===`visible`}isTabbable(e){if(!this._platform.isBrowser)return!1;let i=Dd(Td(e));if(i&&(Ea$1(i)===-1||!this.isVisible(i)))return!1;let r=e.nodeName.toLowerCase(),o=Ea$1(e);return e.hasAttribute(`contenteditable`)?o!==-1:r===`iframe`||r===`object`||this._platform.WEBKIT&&this._platform.IOS&&!Id(e)?!1:r===`audio`?e.hasAttribute(`controls`)?o!==-1:!1:r===`video`?o===-1?!1:o!==null?!0:this._platform.FIREFOX||e.hasAttribute(`controls`):e.tabIndex>=0}isFocusable(e,i){return Fd(e)&&!this.isDisabled(e)&&(i?.ignoreInert||!e.closest?.(`[inert]`))&&(i?.ignoreVisibility||this.isVisible(e))}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();function Dd(n){try{return n.frameElement}catch(t){return null}}function Cd(n){return!!(n.offsetWidth||n.offsetHeight||typeof n.getClientRects==`function`&&n.getClientRects().length)}function Ed(n){let t=n.nodeName.toLowerCase();return t===`input`||t===`select`||t===`button`||t===`textarea`}function wd(n){return Md(n)&&n.type==`hidden`}function Nd(n){return Ad(n)&&n.hasAttribute(`href`)}function Md(n){return n.nodeName.toLowerCase()==`input`}function Ad(n){return n.nodeName.toLowerCase()==`a`}function wa$1(n){if(!n.hasAttribute(`tabindex`)||n.tabIndex===void 0)return!1;let t=n.getAttribute(`tabindex`);return!!(t&&!isNaN(parseInt(t,10)))}function Ea$1(n){if(!wa$1(n))return null;let t=parseInt(n.getAttribute(`tabindex`)||``,10);return isNaN(t)?-1:t}function Id(n){let t=n.nodeName.toLowerCase(),e=t===`input`&&n.type;return e===`text`||e===`password`||t===`select`||t===`textarea`}function Fd(n){return wd(n)?!1:Ed(n)||Nd(n)||n.hasAttribute(`contenteditable`)||wa$1(n)}function Td(n){return n.ownerDocument&&n.ownerDocument.defaultView||window}var Xi$1=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(t){this._enabled=t,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_enabled=!0;constructor(t,e,i,r,o=!1,a){this._element=t,this._checker=e,this._ngZone=i,this._document=r,this._injector=a,o||this.attachAnchors()}destroy(){let t=this._startAnchor,e=this._endAnchor;t&&(t.removeEventListener(`focus`,this.startAnchorListener),t.remove()),e&&(e.removeEventListener(`focus`,this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(t)))})}focusFirstTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(t)))})}focusLastTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(t)))})}_getRegionBoundary(t){let e=this._element.querySelectorAll(`[cdk-focus-region-${t}], [cdkFocusRegion${t}], [cdk-focus-${t}]`);return t==`start`?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(t){let e=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(e){if(!this._checker.isFocusable(e)){let i=this._getFirstTabbableElement(e);return i?.focus(t),!!i}return e.focus(t),!0}return this.focusFirstTabbableElement(t)}focusFirstTabbableElement(t){let e=this._getRegionBoundary(`start`);return e&&e.focus(t),!!e}focusLastTabbableElement(t){let e=this._getRegionBoundary(`end`);return e&&e.focus(t),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let i=0;i<e.length;i++){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[i]):null;if(r)return r}return null}_getLastTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let i=e.length-1;i>=0;i--){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[i]):null;if(r)return r}return null}_createAnchor(){let t=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,t),t.classList.add(`cdk-visually-hidden`),t.classList.add(`cdk-focus-trap-anchor`),t.setAttribute(`aria-hidden`,`true`),t}_toggleAnchorTabIndex(t,e){t?e.setAttribute(`tabindex`,`0`):e.removeAttribute(`tabindex`)}toggleAnchors(t){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_executeOnStable(t){Sy(t,{injector:this._injector})}};var Jh=(()=>{class n{_checker=b(Sd);_ngZone=b(Ne$2);_document=b(No$1);_injector=b(ne$1);constructor(){b(Re$2).load(sa$1)}create(e,i=!1){return new Xi$1(e,this._checker,this._ngZone,this._document,i,this._injector)}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();function eg(n,...t){return t.length?t.some(e=>n[e]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Na$1=/* @__PURE__ */ new Map;var ze$2=class n{_appId=b(gu$1);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(t,e=!1){this._appId!==`ng`&&(t+=this._appId);let i=Na$1.get(t);return i===void 0?i=0:i++,Na$1.set(t,i),`${t}${e?n._infix+`-`:``}${i}`}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})};var Xt$2=(function(n){return n[n.NORMAL=0]=`NORMAL`,n[n.NEGATED=1]=`NEGATED`,n[n.INVERTED=2]=`INVERTED`,n})(Xt$2||{});var jn$1;var st$1;function cg(){if(st$1==null){if(typeof document!=`object`||!document||typeof Element!=`function`||!Element)return st$1=!1,st$1;if(document.documentElement?.style&&`scrollBehavior`in document.documentElement.style)st$1=!0;else{let n=Element.prototype.scrollTo;n?st$1=!/\{\s*\[native code\]\s*\}/.test(n.toString()):st$1=!1}}return st$1}function ug(){if(typeof document!=`object`||!document)return Xt$2.NORMAL;if(jn$1==null){let n=document.createElement(`div`),t=n.style;n.dir=`rtl`,t.width=`1px`,t.overflow=`auto`,t.visibility=`hidden`,t.pointerEvents=`none`,t.position=`absolute`;let e=document.createElement(`div`),i=e.style;i.width=`2px`,i.height=`1px`,n.appendChild(e),document.body.appendChild(n),jn$1=Xt$2.NORMAL,n.scrollLeft===0&&(n.scrollLeft=1,jn$1=n.scrollLeft===0?Xt$2.NEGATED:Xt$2.INVERTED),n.remove()}return jn$1}function fg(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var Ct$1;var Ma$1=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function Ji$1(){if(Ct$1)return Ct$1;if(typeof document!=`object`||!document)return Ct$1=new Set(Ma$1),Ct$1;let n=document.createElement(`input`);return Ct$1=new Set(Ma$1.filter(t=>(n.setAttribute(`type`,t),n.type===t))),Ct$1}var Rd=new R(`MATERIAL_ANIMATIONS`);var Aa$1=null;function Od(){return b(Rd,{optional:!0})?.animationsDisabled||b(kg,{optional:!0})===`NoopAnimations`?`di-disabled`:(Aa$1??=b(Zi$1).matchMedia(`(prefers-reduced-motion)`).matches,Aa$1?`reduced-motion`:`enabled`)}function Ue$1(){return Od()!==`enabled`}function Eg(n){return n==null?``:typeof n==`string`?n:`${n}px`}function Et(n){return n!=null&&`${n}`!=`false`}var ce$2=(function(n){return n[n.FADING_IN=0]=`FADING_IN`,n[n.VISIBLE=1]=`VISIBLE`,n[n.FADING_OUT=2]=`FADING_OUT`,n[n.HIDDEN=3]=`HIDDEN`,n})(ce$2||{});var Qi$1=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=ce$2.HIDDEN;constructor(t,e,i,r=!1){this._renderer=t,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}};var Ia$1=Dt({passive:!0,capture:!0});var er$1=class{_events=/* @__PURE__ */ new Map;addHandler(t,e,i,r){let o=this._events.get(e);if(o){let a=o.get(i);a?a.add(r):o.set(i,/* @__PURE__ */ new Set([r]))}else this._events.set(e,/* @__PURE__ */ new Map([[i,/* @__PURE__ */ new Set([r])]])),t.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,Ia$1)})}removeHandler(t,e,i){let r=this._events.get(t);if(!r)return;let o=r.get(e);o&&(o.delete(i),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(t),document.removeEventListener(t,this._delegateEventHandler,Ia$1)))}_delegateEventHandler=t=>{let e=ge$1(t);e&&this._events.get(t.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(o=>o.handleEvent(t))})}};var Jt$1={enterDuration:225,exitDuration:150};var Pd=800;var Fa=Dt({passive:!0,capture:!0});var Ta$1=[`mousedown`,`touchstart`];var Ra$1=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var kd=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=TE({type:n,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return n})();var Qt$1=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=/* @__PURE__ */ new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new er$1;constructor(t,e,i,r,o){this._target=t,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=be$1(i)),o&&o.get(Re$2).load(kd)}fadeInRipple(t,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=G(G({},Jt$1),i.animation);i.centered&&(t=r.left+r.width/2,e=r.top+r.height/2);let a=i.radius||Ld(t,e,r),s=t-r.left,d=e-r.top,u=o.enterDuration,m=document.createElement(`div`);m.classList.add(`mat-ripple-element`),m.style.left=`${s-a}px`,m.style.top=`${d-a}px`,m.style.height=`${a*2}px`,m.style.width=`${a*2}px`,i.color!=null&&(m.style.backgroundColor=i.color),m.style.transitionDuration=`${u}ms`,this._containerElement.appendChild(m);let _=window.getComputedStyle(m),T=_.transitionProperty,B=_.transitionDuration,Q=T===`none`||B===`0s`||B===`0s, 0s`||r.width===0&&r.height===0,O=new Qi$1(this,m,i,Q);m.style.transform=`scale3d(1, 1, 1)`,O.state=ce$2.FADING_IN,i.persistent||(this._mostRecentTransientRipple=O);let P=null;return!Q&&(u||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let ue=()=>{P&&(P.fallbackTimer=null),clearTimeout(Ce),this._finishRippleTransition(O)},ae=()=>this._destroyRipple(O),Ce=setTimeout(ae,u+100);m.addEventListener(`transitionend`,ue),m.addEventListener(`transitioncancel`,ae),P={onTransitionEnd:ue,onTransitionCancel:ae,fallbackTimer:Ce}}),this._activeRipples.set(O,P),(Q||!u)&&this._finishRippleTransition(O),O}fadeOutRipple(t){if(t.state===ce$2.FADING_OUT||t.state===ce$2.HIDDEN)return;let e=t.element,i=G(G({},Jt$1),t.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity=`0`,t.state=ce$2.FADING_OUT,(t._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(t)}fadeOutAll(){this._getActiveRipples().forEach(t=>t.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(t=>{t.config.persistent||t.fadeOut()})}setupTriggerEvents(t){let e=be$1(t);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Ta$1.forEach(i=>{n._eventManager.addHandler(this._ngZone,i,e,this)}))}handleEvent(t){t.type===`mousedown`?this._onMousedown(t):t.type===`touchstart`?this._onTouchStart(t):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Ra$1.forEach(e=>{this._triggerElement.addEventListener(e,this,Fa)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(t){t.state===ce$2.FADING_IN?this._startFadeOutTransition(t):t.state===ce$2.FADING_OUT&&this._destroyRipple(t)}_startFadeOutTransition(t){let e=t===this._mostRecentTransientRipple,{persistent:i}=t.config;t.state=ce$2.VISIBLE,!i&&(!e||!this._isPointerDown)&&t.fadeOut()}_destroyRipple(t){let e=this._activeRipples.get(t)??null;this._activeRipples.delete(t),this._activeRipples.size||(this._containerRect=null),t===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),t.state=ce$2.HIDDEN,e!==null&&(t.element.removeEventListener(`transitionend`,e.onTransitionEnd),t.element.removeEventListener(`transitioncancel`,e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),t.element.remove()}_onMousedown(t){let e=qt$1(t),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Pd;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=!0,this.fadeInRipple(t.clientX,t.clientY,this._target.rippleConfig))}_onTouchStart(t){if(!this._target.rippleDisabled&&!Kt$1(t)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=t.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(t=>{let e=t.state===ce$2.VISIBLE||t.config.terminateOnPointerUp&&t.state===ce$2.FADING_IN;!t.config.persistent&&e&&t.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let t=this._triggerElement;t&&(Ta$1.forEach(e=>n._eventManager.removeHandler(e,t,this)),this._pointerUpEventsRegistered&&(Ra$1.forEach(e=>t.removeEventListener(e,this,Fa)),this._pointerUpEventsRegistered=!1))}};function Ld(n,t,e){let i=Math.max(Math.abs(n-e.left),Math.abs(n-e.right)),r=Math.max(Math.abs(t-e.top),Math.abs(t-e.bottom));return Math.sqrt(i*i+r*r)}var tr$1=new R(`mat-ripple-global-options`);var Bg=(()=>{class n{_elementRef=b(pr$1);_animationsDisabled=Ue$1();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=b(Ne$2),i=b(H$1),r=b(tr$1,{optional:!0}),o=b(ne$1);this._globalOptions=r||{},this._rippleRenderer=new Qt$1(this,e,this._elementRef,i,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:G(G(G({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,i=0,r){return typeof e==`number`?this._rippleRenderer.fadeInRipple(e,i,G(G({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,G(G({},this.rippleConfig),e))}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(i,r){i&2&&Tp(`mat-ripple-unbounded`,r.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return n})();var Vd={capture:!0};var Bd=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var nr$1=`mat-ripple-loader-uninitialized`;var ir=`mat-ripple-loader-class-name`;var Oa$1=`mat-ripple-loader-centered`;var zn$1=`mat-ripple-loader-disabled`;var Pa$1=(()=>{class n{_document=b(No$1);_animationsDisabled=Ue$1();_globalRippleOptions=b(tr$1,{optional:!0});_platform=b(H$1);_ngZone=b(Ne$2);_injector=b(ne$1);_eventCleanups;_hosts=/* @__PURE__ */ new Map;constructor(){let e=b(ar$1).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Bd.map(i=>e.listen(this._document,i,this._onInteraction,Vd)))}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(e,i){e.setAttribute(nr$1,this._globalRippleOptions?.namespace??``),(i.className||!e.hasAttribute(ir))&&e.setAttribute(ir,i.className||``),i.centered&&e.setAttribute(Oa$1,``),i.disabled&&e.setAttribute(zn$1,``)}setDisabled(e,i){let r=this._hosts.get(e);r?(r.target.rippleDisabled=i,!i&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):i?e.setAttribute(zn$1,``):e.removeAttribute(zn$1)}_onInteraction=e=>{let i=ge$1(e);if(i instanceof HTMLElement){let r=i.closest(`[${nr$1}="${this._globalRippleOptions?.namespace??``}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(`.mat-ripple`)?.remove();let i=this._document.createElement(`span`);i.classList.add(`mat-ripple`,e.getAttribute(ir)),e.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??Jt$1.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??Jt$1.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(zn$1),rippleConfig:{centered:e.hasAttribute(Oa$1),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},d=new Qt$1(s,this._ngZone,i,this._platform,this._injector),u=!s.rippleDisabled;u&&d.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:d,hasSetUpEvents:u}),e.removeAttribute(nr$1)}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e))}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var ka$1=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=TE({type:n,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return n})();var zd=new R(`MAT_BUTTON_CONFIG`);function La$1(n){return n==null?void 0:hP(n)}var Un$1=(()=>{class n{_elementRef=b(pr$1);_ngZone=b(Ne$2);_animationsDisabled=Ue$1();_config=b(zd,{optional:!0});_focusMonitor=b(Yi$1);_cleanupClick;_renderer=b(wa$2);_rippleLoader=b(Pa$1);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=sP(!1,{transform:pP});constructor(){b(Re$2).load(ka$1);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e=`program`,i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(i,r){i&2&&(ap(`disabled`,r._getDisabledAttribute())(`aria-disabled`,r._getAriaDisabled())(`tabindex`,r._getTabIndex()),SI(r.color?`mat-`+r.color:``),Tp(`mat-mdc-button-progress-indicator-shown`,r.showProgress())(`mat-mdc-button-disabled`,r.disabled)(`mat-mdc-button-disabled-interactive`,r.disabledInteractive)(`mat-unthemed`,!r.color)(`_mat-animation-noopable`,r._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,pP],disabled:[2,`disabled`,`disabled`,pP],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,pP],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,pP],tabIndex:[2,`tabIndex`,`tabIndex`,La$1],_tabindex:[2,`tabindex`,`_tabindex`,La$1],showProgress:[1,`showProgress`]}})}return n})();var Ud=(()=>{class n extends Un$1{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`*`,[[``,`progressIndicator`,``]]],i=[`*`,`[progressIndicator]`];function r(o,a){o&1&&(Dc$1(0,`div`,1),pI(1,1),wc$1())}return TE({type:n,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[tp],ngContentSelectors:i,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(fI(e),up(0,`span`,0),pI(1),YE(2,r,2,0,`div`,1),up(3,`span`,2)(4,`span`,3)),a&2&&(Zy(2),JE(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return n})();var Va$1=/* @__PURE__ */ new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var mb=(()=>{class n extends Un$1{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let e=Hd(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?Va$1.get(this._appearance):null,o=Va$1.get(e);r&&i.remove(...r),i.add(...o),this._appearance=e}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],i=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function r(o,a){o&1&&(Dc$1(0,`div`,2),pI(1,3),wc$1())}return TE({type:n,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[tp],ngContentSelectors:i,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(fI(e),up(0,`span`,0),pI(1),Dc$1(2,`span`,1),pI(3,1),wc$1(),pI(4,2),YE(5,r,2,0,`div`,2),up(6,`span`,3)(7,`span`,4)),a&2&&(Tp(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),Zy(5),JE(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return n})();function Hd(n){return n.hasAttribute(`mat-raised-button`)?`elevated`:n.hasAttribute(`mat-stroked-button`)?`outlined`:n.hasAttribute(`mat-flat-button`)?`filled`:n.hasAttribute(`mat-button`)?`text`:null}var $d=new R(`mat-mdc-fab-default-options`,{providedIn:`root`,factory:()=>rr});var rr={color:`accent`};var fb=(()=>{class n extends Un$1{_options=b($d,{optional:!0});_isFab=!0;constructor(){super(),this._options=this._options||rr,this.color=this._options.color||rr.color}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],i=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function r(o,a){o&1&&(Dc$1(0,`div`,2),pI(1,3),wc$1())}return TE({type:n,selectors:[[`button`,`mat-mini-fab`,``],[`a`,`mat-mini-fab`,``],[`button`,`matMiniFab`,``],[`a`,`matMiniFab`,``]],hostAttrs:[1,`mdc-fab`,`mat-mdc-fab-base`,`mdc-fab--mini`,`mat-mdc-mini-fab`],exportAs:[`matButton`,`matAnchor`],features:[tp],ngContentSelectors:i,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(fI(e),up(0,`span`,0),pI(1),Dc$1(2,`span`,1),pI(3,1),wc$1(),pI(4,2),YE(5,r,2,0,`div`,2),up(6,`span`,3)(7,`span`,4)),a&2&&(Tp(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),Zy(5),JE(s.showProgress()?5:-1))},styles:[`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon,
.mat-mdc-fab-base .material-icons,
.mat-mdc-fab-base .material-symbols-outlined,
.mat-mdc-fab-base .material-symbols-rounded,
.mat-mdc-fab-base .material-symbols-sharp {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
  border-radius: calc(var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--%NS%mat-fab-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large));
  color: var(--%NS%mat-fab-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--%NS%mat-fab-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--%NS%mat-fab-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-touch-target-size, 48px);
  display: var(--%NS%mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--%NS%mat-fab-small-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium));
  color: var(--%NS%mat-fab-small-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-small-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--%NS%mat-fab-small-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--%NS%mat-fab-small-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-small-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab .mat-focus-indicator::before {
  border-radius: calc(var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-small-touch-target-size, 48px);
  display: var(--%NS%mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--%NS%mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-small-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--%NS%mat-fab-extended-container-elevation-shadow, var(--%NS%mat-sys-level3));
  height: var(--%NS%mat-fab-extended-container-height, 56px);
  border-radius: var(--%NS%mat-fab-extended-container-shape, var(--%NS%mat-sys-corner-large));
  font-family: var(--%NS%mat-fab-extended-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-fab-extended-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-fab-extended-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-fab-extended-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--%NS%mat-fab-extended-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--%NS%mat-fab-extended-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-extended-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons,
.mat-mdc-extended-fab > .material-symbols-outlined,
.mat-mdc-extended-fab > .material-symbols-rounded,
.mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  margin-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`],encapsulation:2})})()}return n})();var qa=(()=>{class n{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty(`disabled`,e)}static ɵfac=function(i){return new(i||n)(hi$2(wa$2),hi$2(pr$1))};static ɵdir=xE({type:n})}return n})();var Ka$1=(()=>{class n extends qa{static ɵfac=(()=>{let e;return function(r){return(e||(e=ym(n)))(r||n)}})();static ɵdir=xE({type:n,features:[tp]})}return n})();var sn$1=new R(``);var Gd={provide:sn$1,useExisting:io$1(()=>Ya$1),multi:!0};function Wd(){let n=de$2()?de$2().getUserAgent():``;return/android (\d+)/.test(n.toLowerCase())}var qd=new R(``);var Ya$1=(()=>{class n extends qa{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode??=!Wd()}writeValue(e){let i=e??``;this.setProperty(`value`,i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static ɵfac=function(i){return new(i||n)(hi$2(wa$2),hi$2(pr$1),hi$2(qd,8))};static ɵdir=xE({type:n,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(i,r){i&1&&gp(`input`,function(a){return r._handleInput(a.target.value)})(`blur`,function(){return r.onTouched()})(`compositionstart`,function(){return r._compositionStart()})(`compositionend`,function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[YI([Gd]),tp]})}return n})();function lr(n){return n==null||dr(n)===0}function dr(n){return n==null?null:Array.isArray(n)||typeof n==`string`?n.length:n instanceof Set?n.size:null}var dt$1=new R(``);var cr=new R(``);var Kd=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var He$1=class{static min(t){return Za$1(t)}static max(t){return Yd(t)}static required(t){return Xa$1(t)}static requiredTrue(t){return Zd(t)}static email(t){return Xd(t)}static minLength(t){return Jd(t)}static maxLength(t){return Qd(t)}static pattern(t){return ec(t)}static nullValidator(t){return $n$1()}static compose(t){return is$1(t)}static composeAsync(t){return rs$1(t)}};function Za$1(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<n?{min:{min:n,actual:t.value}}:null}}function Yd(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>n?{max:{max:n,actual:t.value}}:null}}function Xa$1(n){return lr(n.value)?{required:!0}:null}function Zd(n){return n.value===!0?null:{required:!0}}function Xd(n){return lr(n.value)||Kd.test(n.value)?null:{email:!0}}function Jd(n){return t=>{let e=t.value?.length??dr(t.value);return e===null||e===0?null:e<n?{minlength:{requiredLength:n,actualLength:e}}:null}}function Qd(n){return t=>{let e=t.value?.length??dr(t.value);return e!==null&&e>n?{maxlength:{requiredLength:n,actualLength:e}}:null}}function ec(n){if(!n)return $n$1;let t,e;return typeof n==`string`?(e=``,n.charAt(0)!==`^`&&(e+=`^`),e+=n,n.charAt(n.length-1)!==`$`&&(e+=`$`),t=new RegExp(e)):(e=n.toString(),t=n),i=>{if(lr(i.value))return null;let r=i.value;return t.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function $n$1(n){return null}function Ja$1(n){return n!=null}function Qa$1(n){return mc$1(n)?Te$3(n):n}function es$1(n){let t={};return n.forEach(e=>{t=e!=null?G(G({},t),e):t}),Object.keys(t).length===0?null:t}function ts$1(n,t){return t.map(e=>e(n))}function tc(n){return!n.validate}function ns$1(n){return n.map(t=>tc(t)?t:e=>t.validate(e))}function is$1(n){if(!n)return null;let t=n.filter(Ja$1);return t.length==0?null:function(e){return es$1(ts$1(e,t))}}function ur(n){return n!=null?is$1(ns$1(n)):null}function rs$1(n){if(!n)return null;let t=n.filter(Ja$1);return t.length==0?null:function(e){let i=ts$1(e,t).map(Qa$1);return Fh(i).pipe(gt$1(es$1))}}function mr(n){return n!=null?rs$1(ns$1(n)):null}function Ba$1(n,t){return n===null?[t]:Array.isArray(n)?[...n,t]:[n,t]}function os$1(n){return n._rawValidators}function as$1(n){return n._rawAsyncValidators}function or(n){return n?Array.isArray(n)?n:[n]:[]}function Gn$1(n,t){return Array.isArray(n)?n.includes(t):n===t}function ja$1(n,t){let e=or(t);return or(n).forEach(r=>{Gn$1(e,r)||e.push(r)}),e}function za$1(n,t){return or(t).filter(e=>!Gn$1(n,e))}var Wn$1=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=ur(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=mr(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}};var lt$1=class extends Wn$1{name;get formDirective(){return null}get path(){return null}};var en$1=`VALID`;var Hn$1=`INVALID`;var wt$1=`PENDING`;var tn$1=`DISABLED`;var $e$1=class{};var qn$1=class extends $e$1{value;source;constructor(t,e){super(),this.value=t,this.source=e}};var rn$1=class extends $e$1{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}};var on$1=class extends $e$1{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}};var Nt$1=class extends $e$1{status;source;constructor(t,e){super(),this.status=t,this.source=e}};var Kn$1=class extends $e$1{source;constructor(t){super(),this.source=t}};var Mt=class extends $e$1{source;constructor(t){super(),this.source=t}};function ss$1(n){return(Xn$1(n)?n.validators:n)||null}function nc(n){return Array.isArray(n)?ur(n):n||null}function ls$1(n,t){return(Xn$1(t)?t.asyncValidators:n)||null}function ic(n){return Array.isArray(n)?mr(n):n||null}function Xn$1(n){return n!=null&&!Array.isArray(n)&&typeof n==`object`}function rc(n,t,e){let i=n.controls;if(!(t?Object.keys(i):i).length)throw new T(1e3,``);if(!ds(i,e))throw new T(1001,``)}function oc(n,t,e){n._forEachChild((i,r)=>{if(e[r]===void 0)throw new T(-1002,``)})}var At=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=Mo$1(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return $p(this.statusReactive)}set status(t){$p(()=>this.statusReactive.set(t))}_status=tD(()=>this.statusReactive());statusReactive=Mo$1(void 0);get valid(){return this.status===en$1}get invalid(){return this.status===Hn$1}get pending(){return this.status===wt$1}get disabled(){return this.status===tn$1}get enabled(){return this.status!==tn$1}errors;get pristine(){return $p(this.pristineReactive)}set pristine(t){$p(()=>this.pristineReactive.set(t))}_pristine=tD(()=>this.pristineReactive());pristineReactive=Mo$1(!0);get dirty(){return!this.pristine}get touched(){return $p(this.touchedReactive)}set touched(t){$p(()=>this.touchedReactive.set(t))}_touched=tD(()=>this.touchedReactive());touchedReactive=Mo$1(!1);get untouched(){return!this.touched}_events=new Y$1;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(ja$1(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(ja$1(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(za$1(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(za$1(t,this._rawAsyncValidators))}hasValidator(t){return Gn$1(this._rawValidators,t)}hasAsyncValidator(t){return Gn$1(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let i=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(q$1(G({},t),{sourceControl:i})),e&&t.emitEvent!==!1&&this._events.next(new on$1(!0,i))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=t.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:i})}),t.onlySelf||this._parent?._updateTouched(t,i),e&&t.emitEvent!==!1&&this._events.next(new on$1(!1,i))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let i=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(q$1(G({},t),{sourceControl:i})),e&&t.emitEvent!==!1&&this._events.next(new rn$1(!1,i))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=t.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,i),e&&t.emitEvent!==!1&&this._events.next(new rn$1(!0,i))}markAsPending(t={}){this.status=wt$1;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Nt$1(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(q$1(G({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=tn$1,this.errors=null,this._forEachChild(r=>{r.disable(q$1(G({},t),{onlySelf:!0}))}),this._updateValue();let i=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new qn$1(this.value,i)),this._events.next(new Nt$1(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(q$1(G({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=en$1,this._forEachChild(i=>{i.enable(q$1(G({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(q$1(G({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===en$1||this.status===wt$1)&&this._runAsyncValidator(i,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new qn$1(this.value,e)),this._events.next(new Nt$1(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(q$1(G({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?tn$1:en$1}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=wt$1,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let i=Qa$1(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(`.`)),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(t,e){let i=e?this.get(e):this;return i?.errors?i.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,i){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||i)&&this._events.next(new Nt$1(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,i)}_initObservables(){this.valueChanges=new Pe$2,this.statusChanges=new Pe$2}_calculateStatus(){return this._allControlsDisabled()?tn$1:this.errors?Hn$1:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(wt$1)?wt$1:this._anyControlsHaveStatus(Hn$1)?Hn$1:en$1}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,t.onlySelf||this._parent?._updatePristine(t,e),r&&this._events.next(new rn$1(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new on$1(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){Xn$1(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=nc(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=ic(this._rawAsyncValidators)}_updateHasRequiredValidator(){$p(()=>this._hasRequired.set(this.hasValidator(He$1.required)))}};function ds(n,t){return Object.hasOwn(n,t)}function fr(n){return n.tagName===`INPUT`||n.tagName===`SELECT`||n.tagName===`TEXTAREA`}function cs$1(n){if(n.tagName!==`INPUT`)return!1;let t=n.type;return t===`number`||t===`range`||t===`date`||t===`month`}function us$1(n){return n.tagName===`INPUT`||n.tagName===`TEXTAREA`}function ln$1(n,t,e,i){switch(e){case`name`:n.setAttribute(t,e,i);break;case`disabled`:case`readonly`:case`required`:i?n.setAttribute(t,e,``):n.removeAttribute(t,e);break;case`max`:case`min`:case`minLength`:case`maxLength`:i!==void 0?n.setAttribute(t,e,i.toString()):n.removeAttribute(t,e)}}var ar=class{kind;context;control;message;constructor({kind:t,context:e,control:i}){this.kind=t,this.context=e,this.control=i}};function ac(n){return typeof n==`number`?n:parseFloat(n)}var ms=(()=>{class n{_validator=$n$1;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(i),this._validator=this._enabled?this.createValidator(i):$n$1,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,features:[Jg]})}return n})();var sc={provide:dt$1,useExisting:io$1(()=>lc),multi:!0};var lc=(()=>{class n extends ms{min;inputName=`min`;normalizeInput=e=>ac(e);createValidator=e=>Za$1(e);static ɵfac=(()=>{let e;return function(r){return(e||(e=ym(n)))(r||n)}})();static ɵdir=xE({type:n,selectors:[[`input`,`type`,`number`,`min`,``,`formControlName`,``],[`input`,`type`,`number`,`min`,``,`formControl`,``],[`input`,`type`,`number`,`min`,``,`ngModel`,``]],hostVars:1,hostBindings:function(i,r){i&2&&ap(`min`,r._enabled?r.min:null)},inputs:{min:`min`},standalone:!1,features:[YI([sc]),tp]})}return n})();var dc={provide:dt$1,useExisting:io$1(()=>fs),multi:!0};var fs=(()=>{class n extends ms{required;inputName=`required`;normalizeInput=pP;createValidator=e=>Xa$1;enabled(e){return e}static ɵfac=(()=>{let e;return function(r){return(e||(e=ym(n)))(r||n)}})();static ɵdir=xE({type:n,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(i,r){i&2&&ap(`required`,r._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[YI([dc]),tp]})}return n})();var pr=new R(``);var Jn$1=new R(``,{factory:()=>hr});var hr=`always`;function cc(n,t){return[...t.path,n]}function Ua$1(n,t,e=hr){gr(n,t),t.valueAccessor.writeValue(n.value),(n.disabled||e===`always`)&&t.valueAccessor.setDisabledState?.(n.disabled),mc(n,t),pc(n,t),fc(n,t),uc(n,t)}function Ha(n,t,e=!0){let i=()=>{};t?.valueAccessor?.registerOnChange(i),t?.valueAccessor?.registerOnTouched(i),Zn$1(n,t),n&&(t._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function Yn$1(n,t){n.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function uc(n,t){if(t.valueAccessor.setDisabledState){let e=i=>{t.valueAccessor.setDisabledState(i)};n.registerOnDisabledChange(e),t._registerOnDestroy(()=>{n._unregisterOnDisabledChange(e)})}}function gr(n,t){let e=os$1(n);t.validator!==null?n.setValidators(Ba$1(e,t.validator)):typeof e==`function`&&n.setValidators([e]);let i=as$1(n);t.asyncValidator!==null?n.setAsyncValidators(Ba$1(i,t.asyncValidator)):typeof i==`function`&&n.setAsyncValidators([i]);let r=()=>n.updateValueAndValidity();Yn$1(t._rawValidators,r),Yn$1(t._rawAsyncValidators,r)}function Zn$1(n,t){let e=!1;if(n!==null){if(t.validator!==null){let r=os$1(n);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==t.validator);o.length!==r.length&&(e=!0,n.setValidators(o))}}if(t.asyncValidator!==null){let r=as$1(n);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==t.asyncValidator);o.length!==r.length&&(e=!0,n.setAsyncValidators(o))}}}let i=()=>{};return Yn$1(t._rawValidators,i),Yn$1(t._rawAsyncValidators,i),e}function mc(n,t){t.valueAccessor.registerOnChange(e=>{n._pendingValue=e,n._pendingChange=!0,n._pendingDirty=!0,n.updateOn===`change`&&ps(n,t)})}function fc(n,t){t.valueAccessor.registerOnTouched(()=>{n._pendingTouched=!0,n.updateOn===`blur`&&n._pendingChange&&ps(n,t),n.updateOn!==`submit`&&n.markAsTouched()})}function ps(n,t){n._pendingDirty&&n.markAsDirty(),n.setValue(n._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(n._pendingValue),n._pendingChange=!1}function pc(n,t){let e=(i,r)=>{t.valueAccessor.writeValue(i),r&&t.viewToModelUpdate(i)};n.registerOnChange(e),t._registerOnDestroy(()=>{n._unregisterOnChange(e)})}function hs(n,t){gr(n,t)}function hc(n,t){return Zn$1(n,t)}function gc(n,t){if(!Object.hasOwn(n,`model`))return!1;let e=n.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function bc(n){return Object.getPrototypeOf(n.constructor)===Ka$1}function gs(n,t){n._syncPendingControls(),t.forEach(e=>{let i=e.control;i.updateOn===`submit`&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function br(n,t){if(!t)return null;let e,i,r;return t.forEach(o=>{o.constructor===Ya$1?e=o:bc(o)?i=o:r=o}),r||i||e||null}function yc(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var vc={provide:pr,useFactory:()=>{let n=b(De$2,{self:!0});return{setParseErrors:t=>{n.setParseErrorSource(t)},set onReset(t){n.onReset=t}}}};var De$2=class extends Wn$1{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof Mt&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=br(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(t,e,i){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(pe)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.control,e=this.injector?.get(dP);if(!t||!e)return;let i=e.markForCheck.bind(e);if(this.subscription=new z,this.subscription.add(()=>this.discardPendingCustomValue(t)),typeof t.registerOnChange==`function`){let r=(o,a)=>{this.discardPendingCustomValue(t),a&&this.viewToModelUpdate(o),i()};t.registerOnChange(r),this.subscription.add(()=>t._unregisterOnChange(r))}this.subscription.add(t.valueChanges.subscribe(i)),this.subscription.add(t.statusChanges.subscribe(i)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=t.events.subscribe(r=>{r instanceof Mt&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&t.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(r=>{let o=this.control;o&&(o._pendingValue=r,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,o.updateOn===`change`&&this.updateControlFromCustom(o))}),t.listenToCustomControlOutput(`touch`,()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn===`blur`&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!==`submit`&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=fr(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof fs))}updateControlFromCustom(t){let e=t._pendingValue;t._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),t._pendingDirty&&t.markAsDirty(),t.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(t.value)}discardPendingCustomValue(t){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),t._pendingValue=t.value,t._pendingChange=!1,t._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(t,e){if(!this.isCustomControlBased)return;let i=this.control,r=this.customControlBindings;if(!i||!r)return;this.hasPendingCustomValue&&!i._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),Object.is(r.value,i.value)||(this.discardPendingCustomValue(i),r.value=i.value,t.setCustomControlModelInput(i.value)),this.bindControlProperty(t,r,`touched`,i.touched),this.bindControlProperty(t,r,`dirty`,i.dirty),this.bindControlProperty(t,r,`valid`,i.valid),this.bindControlProperty(t,r,`invalid`,i.invalid),this.bindControlProperty(t,r,`pending`,i.pending),this.bindControlProperty(t,r,`disabled`,i.disabled),this.shouldBindRequired&&this.bindControlProperty(t,r,`required`,this.isRequired);let o=i.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);t.setInputOnDirectives(`errors`,a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(t,e,i,r){if(e[i]===r)return;e[i]=r;let o=t.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i===`disabled`||i===`required`)&&this.renderer&&ln$1(this.renderer,t.nativeElement,i,r)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([i,r])=>new ar({context:r,kind:i,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,i=tD(()=>{let r=t();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=(()=>e).bind(this),yu$1(()=>{e=i(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}};var sr=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var Ib=(()=>{class n extends sr{constructor(e){super(e)}static ɵfac=function(i){return new(i||n)(hi$2(De$2,2))};static ɵdir=xE({type:n,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(i,r){i&2&&Tp(`ng-untouched`,r.isUntouched)(`ng-touched`,r.isTouched)(`ng-pristine`,r.isPristine)(`ng-dirty`,r.isDirty)(`ng-valid`,r.isValid)(`ng-invalid`,r.isInvalid)(`ng-pending`,r.isPending)},standalone:!1,features:[tp]})}return n})();var an$1=class extends At{constructor(t,e,i){super(ss$1(e),ls$1(i,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this._find(t)||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,i={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let i=this._find(t);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,i={}){let r=this._find(t);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){$p(()=>{oc(this,!0,t),Object.keys(t).forEach(i=>{rc(this,!0,i),this.controls[i].setValue(t[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(i=>{let r=this._find(i);r&&r.patchValue(t[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((i,r)=>{i.reset(t?t[r]:null,q$1(G({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Mt(this))}getRawValue(){return this._reduceChildren({},(t,e,i)=>(t[i]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&t(i,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&t(i))return!0;return!1}_reduceValue(){return this._reduceChildren({},(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(t,e){let i=t;return this._forEachChild((r,o)=>{i=e(i,r,o)}),i}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return ds(this.controls,t)?this.controls[t]:null}};var _c={provide:lt$1,useExisting:io$1(()=>yr)};var nn$1=Promise.resolve();var yr=(()=>{class n extends lt$1{callSetDisabledState;get submitted(){return $p(this.submittedReactive)}_submitted=tD(()=>this.submittedReactive());submittedReactive=Mo$1(!1);_directives=/* @__PURE__ */ new Set;form;ngSubmit=new Pe$2;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new an$1({},ur(e),mr(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){nn$1.then(()=>{e.control=this._findContainer(e.path).registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){nn$1.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){nn$1.then(()=>{let i=this._findContainer(e.path),r=new an$1({});hs(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){nn$1.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){nn$1.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),gs(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Kn$1(this.control)),e?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static ɵfac=function(i){return new(i||n)(hi$2(dt$1,10),hi$2(cr,10),hi$2(Jn$1,8))};static ɵdir=xE({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(i,r){i&1&&gp(`submit`,function(a){return r.onSubmit(a)})(`reset`,function(){return r.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[YI([_c]),tp]})}return n})();function $a$1(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}function Ga$1(n){return typeof n==`object`&&n!==null&&Object.keys(n).length===2&&`value`in n&&`disabled`in n}var bs=class extends At{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,i){super(ss$1(e),ls$1(i,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Xn$1(e)&&(e.nonNullable||e.initialValueIsDefault)&&(Ga$1(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){$p(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new Mt(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){$a$1(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){$a$1(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){Ga$1(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var xc=n=>n instanceof bs;var Sc=(()=>{class n extends lt$1{callSetDisabledState;get submitted(){return $p(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=tD(()=>this._submittedReactive());_submittedReactive=Mo$1(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new T(1052,!1);Object.hasOwn(e,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Zn$1(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);if(!i)throw new T(-1055,!1);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){Ha(e.control||null,e,!1),yc(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,gs(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Kn$1(this.control)),e?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(Ha(i||null,e),xc(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);hs(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&hc(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){gr(this.form,this),this._oldForm&&Zn$1(this._oldForm,this)}static ɵfac=function(i){return new(i||n)(hi$2(dt$1,10),hi$2(cr,10),hi$2(Jn$1,8))};static ɵdir=xE({type:n,features:[tp,Jg]})}return n})();var Dc={provide:lt$1,useExisting:io$1(()=>vr)};var vr=(()=>{class n extends Sc{form=null;ngSubmit=new Pe$2;get control(){return this.form}static ɵfac=(()=>{let e;return function(r){return(e||(e=ym(n)))(r||n)}})();static ɵdir=xE({type:n,selectors:[[``,`formGroup`,``]],hostBindings:function(i,r){i&1&&gp(`submit`,function(a){return r.onSubmit(a)})(`reset`,function(){return r.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[YI([Dc]),tp]})}return n})();var Cc={provide:De$2,useExisting:io$1(()=>Ec)};var Wa$1=Promise.resolve();var Ec=(()=>{class n extends De$2{_changeDetectorRef;callSetDisabledState;control=new bs;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name=``;isDisabled;model;options;update=new Pe$2;constructor(e,i,r,o,a,s,d,u){super(d,u,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||`name`in e){if(this._registered&&(this._checkName(),this.formDirective)){let i=e.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)})}this._setUpControl()}`isDisabled`in e&&this._updateDisabled(e),gc(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}ɵngControlCreate(e){super.ngControlCreate(e)}ɵngControlUpdate(e){super.ngControlUpdate(e,!1)}get shouldBindRequired(){return!1}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Ua$1(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Ua$1(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){Wa$1.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let i=e.isDisabled.currentValue,r=i!==0&&pP(i);Wa$1.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?cc(e,this._parent):[e]}static ɵfac=function(i){return new(i||n)(hi$2(lt$1,9),hi$2(dt$1,10),hi$2(cr,10),hi$2(sn$1,10),hi$2(dP,8),hi$2(Jn$1,8),hi$2(ne$1,8),hi$2(wa$2,8))};static ɵdir=xE({type:n,selectors:[[``,`ngModel`,``,3,`formControlName`,``,3,`formControl`,``]],inputs:{name:`name`,isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`],options:[0,`ngModelOptions`,`options`]},outputs:{update:`ngModelChange`},exportAs:[`ngModel`],standalone:!1,features:[YI([Cc,vc]),tp,Jg,OE(null)]})}return n})();var wc={provide:sn$1,useExisting:io$1(()=>Nc),multi:!0};var Nc=(()=>{class n extends Ka$1{writeValue(e){let i=e??``;this.setProperty(`value`,i)}registerOnChange(e){this.onChange=i=>{e(i==``?null:parseFloat(i))}}static ɵfac=(()=>{let e;return function(r){return(e||(e=ym(n)))(r||n)}})();static ɵdir=xE({type:n,selectors:[[`input`,`type`,`number`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`type`,`number`,`formControl`,``,3,`ngNoCva`,``],[`input`,`type`,`number`,`ngModel`,``,3,`ngNoCva`,``]],hostBindings:function(i,r){i&1&&gp(`input`,function(a){return r.onChange(a.target.value)})(`blur`,function(){return r.onTouched()})},standalone:!1,features:[YI([wc]),tp]})}return n})();var Mc=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=NE({type:n});static ɵinj=Cl$1({})}return n})();var Tb=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:Jn$1,useValue:e.callSetDisabledState??hr}]}}static ɵfac=function(i){return new(i||n)};static ɵmod=NE({type:n});static ɵinj=Cl$1({imports:[Mc]})}return n})();var Pr=Symbol(`FIELD_TREE`);var _r=0;function Ac(){return _r}function Ge(n,t){return(...e)=>{try{return _r=t,n(...e)}finally{_r=0}}}function Ic(n){return!n}function ys(n){return n}function We$1(n){return Array.isArray(n)}function ei$1(n){return(typeof n==`object`||typeof n==`function`)&&n!=null}var ct$1=Symbol();var li$1=Symbol();var cn$1=class{predicates;fns=[];constructor(t){this.predicates=t}push(t){this.fns.push(vs(this.predicates,t))}mergeIn(t){let e=this.predicates?t.fns.map(i=>vs(this.predicates,i)):t.fns;this.fns.push(...e)}hasRules(){return this.fns.length>0}};var ti$1=class extends cn$1{get defaultValue(){return!1}compute(t){return this.fns.some(e=>{let i=e(t);return i&&i!==li$1})}};var Ft$1=class n extends cn$1{ignore;static ignoreNull(t){return new n(t,e=>e===null)}constructor(t,e){super(t),this.ignore=e}get defaultValue(){return[]}compute(t){return this.fns.reduce((e,i)=>{let r=i(t);return r===void 0||r===li$1?e:We$1(r)?[...e,...this.ignore?r.filter(o=>!this.ignore(o)):r]:this.ignore&&this.ignore(r)?e:[...e,r]},[])}};var xr=class extends Ft$1{constructor(t){super(t,void 0)}};var Sr=class extends cn$1{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(t,e){super(t),this.key=e}compute(t){if(this.fns.length===0)return this.key.reducer.getInitial();let e=this.key.reducer.getInitial();for(let i=0;i<this.fns.length;i++){let r=this.fns[i](t);r!==li$1&&(e=this.key.reducer.reduce(e,r))}return e}};function vs(n,t){return n.length===0?t:e=>{for(let i of n){let r=e.stateOf(i.path),o=$p(r.structure.pathKeys).length-i.depth;for(let a=0;a<o;a++)r=r.structure.parent;if(!i.fn(r.context))return li$1}return t(e)}}var Tt=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=/* @__PURE__ */ new Map;constructor(t){this.predicates=t,this.hidden=new ti$1(t),this.disabledReasons=new xr(t),this.readonly=new ti$1(t),this.syncErrors=Ft$1.ignoreNull(t),this.syncTreeErrors=Ft$1.ignoreNull(t),this.asyncErrors=Ft$1.ignoreNull(t)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(t){return this.metadata.has(t)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(t){return this.metadata.has(t)||this.metadata.set(t,new Sr(this.predicates,t)),this.metadata.get(t)}mergeIn(t){this.hidden.mergeIn(t.hidden),this.disabledReasons.mergeIn(t.disabledReasons),this.readonly.mergeIn(t.readonly),this.syncErrors.mergeIn(t.syncErrors),this.syncTreeErrors.mergeIn(t.syncTreeErrors),this.asyncErrors.mergeIn(t.asyncErrors);for(let e of t.getMetadataKeys()){let i=t.metadata.get(e);this.getMetadata(e).mergeIn(i)}}};var ni$1=class{depth;constructor(t){this.depth=t}build(){return new ii$1(this,[],0)}};var Rt=class n extends ni$1{constructor(t){super(t)}current;all=[];addHiddenRule(t){this.getCurrent().addHiddenRule(t)}addDisabledReasonRule(t){this.getCurrent().addDisabledReasonRule(t)}addReadonlyRule(t){this.getCurrent().addReadonlyRule(t)}addSyncErrorRule(t){this.getCurrent().addSyncErrorRule(t)}addSyncTreeErrorRule(t){this.getCurrent().addSyncTreeErrorRule(t)}addAsyncErrorRule(t){this.getCurrent().addAsyncErrorRule(t)}addMetadataRule(t,e){this.getCurrent().addMetadataRule(t,e)}getChild(t){if(t===ct$1){let e=this.getCurrent().children;e.size>(e.has(ct$1)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(t)}hasLogic(t){return this===t?!0:this.all.some(({builder:e})=>e.hasLogic(t))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:t})=>t.anyChildHasLogic())}mergeIn(t,e){e?this.all.push({builder:t,predicate:{fn:Ge(e.fn,this.depth),path:e.path}}):this.all.push({builder:t}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new un(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new n(0)}};var un=class extends ni$1{logic=new Tt([]);children=/* @__PURE__ */ new Map;constructor(t){super(t)}addHiddenRule(t){this.logic.hidden.push(Ge(t,this.depth))}addDisabledReasonRule(t){this.logic.disabledReasons.push(Ge(t,this.depth))}addReadonlyRule(t){this.logic.readonly.push(Ge(t,this.depth))}addSyncErrorRule(t){this.logic.syncErrors.push(Ge(t,this.depth))}addSyncTreeErrorRule(t){this.logic.syncTreeErrors.push(Ge(t,this.depth))}addAsyncErrorRule(t){this.logic.asyncErrors.push(Ge(t,this.depth))}addMetadataRule(t,e){this.logic.getMetadata(t).push(Ge(e,this.depth))}getChild(t){return this.children.has(t)||this.children.set(t,new Rt(this.depth+1)),this.children.get(t)}hasLogic(t){return this===t}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let t of this.children.values())if(t.hasRules())return!0;return!1}};var ii$1=class n{builder;predicates;depth;logic;constructor(t,e,i){this.builder=t,this.predicates=e,this.depth=i,this.logic=t?Fc(t,e,i):new Tt([])}getChild(t){let e=this.builder?Ss(this.builder,t):[];if(e.length===0)return new n(void 0,[],this.depth+1);if(e.length===1){let{builder:i,predicates:r}=e[0];return new n(i,[...this.predicates,...r.map(o=>Cr(o,this.depth))],this.depth+1)}else return new Dr(e.map(({builder:r,predicates:o})=>new n(r,[...this.predicates,...o.map(a=>Cr(a,this.depth))],this.depth+1)))}hasLogic(t){return this.builder?this.builder.hasLogic(t):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}};var Dr=class n{all;logic;constructor(t){this.all=t,this.logic=new Tt([]);for(let e of t)this.logic.mergeIn(e.logic)}getChild(t){return new n(this.all.flatMap(e=>e.getChild(t)))}hasLogic(t){return this.all.some(e=>e.hasLogic(t))}hasRules(){return this.all.some(t=>t.hasRules())}anyChildHasLogic(){return this.all.some(t=>t.anyChildHasLogic())}};function Ss(n,t){if(n instanceof Rt)return n.all.flatMap(({builder:e,predicate:i})=>{let r=Ss(e,t);return i?r.map(({builder:o,predicates:a})=>({builder:o,predicates:[...a,i]})):r});if(n instanceof un)return[...t!==ct$1&&n.children.has(ct$1)?[{builder:n.getChild(ct$1),predicates:[]}]:[],...n.children.has(t)?[{builder:n.getChild(t),predicates:[]}]:[]];throw new T(1909,!1)}function Fc(n,t,e){let i=new Tt(t);if(n instanceof Rt){let r=n.all.map(({builder:o,predicate:a})=>new ii$1(o,a?[...t,Cr(a,e)]:t,e));for(let o of r)i.mergeIn(o.logic)}else if(n instanceof un)i.mergeIn(n.logic);else throw new T(1909,!1);return i}function Cr(n,t){return q$1(G({},n),{depth:t})}var Ds=Symbol(`PATH`);var Pe$1=class n{keys;parent;keyInParent;root;children=/* @__PURE__ */ new Map;fieldPathProxy=new Proxy(this,Tc);logicBuilder;constructor(t,e,i,r){this.keys=t,this.parent=i,this.keyInParent=r,this.root=e??this,i||(this.logicBuilder=Rt.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(t){return this.children.has(t)||this.children.set(t,new n([...this.keys,t],this.root,this,t)),this.children.get(t)}mergeIn(t,e){let i=t.compile();this.builder.mergeIn(i.builder,e)}static unwrapFieldPath(t){return t[Ds]}static newRoot(){return new n([],void 0,void 0,void 0)}};var Tc={get(n,t){return t===Ds?n:n.getChild(t).fieldPathProxy}};var Qn$1;var dn=/* @__PURE__ */ new Map;var ri$1=class n{schemaFn;constructor(t){this.schemaFn=t}compile(){if(dn.has(this))return dn.get(this);let t=Pe$1.newRoot();dn.set(this,t);let e=Qn$1;try{Qn$1=t,this.schemaFn(t.fieldPathProxy)}finally{Qn$1=e}return t}static create(t){return t instanceof n?t:new n(t)}static rootCompile(t){try{return dn.clear(),t===void 0?Pe$1.newRoot():t instanceof n?t.compile():new n(t).compile()}finally{dn.clear()}}};function Rc(n){return n instanceof ri$1||typeof n==`function`}function kr(n){if(Qn$1!==Pe$1.unwrapFieldPath(n).root)throw new T(1908,!1)}function Lr(n,t,e){return kr(n),Pe$1.unwrapFieldPath(n).builder.addMetadataRule(t,e),t}var Ot={list(){return{reduce:(n,t)=>t===void 0?n:[...n,t],getInitial:()=>[]}},min(){return{reduce:(n,t)=>n===void 0||t===void 0?n??t:t<n?t:n,getInitial:()=>{}}},max(){return{reduce:(n,t)=>n===void 0||t===void 0?n??t:t>n?t:n,getInitial:()=>{}}},or(){return{reduce:(n,t)=>n||t,getInitial:()=>!1}},and(){return{reduce:(n,t)=>n&&t,getInitial:()=>!0}},override:Oc};function Oc(n){return{reduce:(t,e)=>e,getInitial:()=>n?.()}}var Vr=Symbol(`IS_ASYNC_VALIDATION_RESOURCE`);var oi$1=class{reducer;create;brand;[Vr];constructor(t,e){this.reducer=t,this.create=e}};function qe$1(n){return new oi$1(n??Ot.override())}function Br(){return qe$1()}var jr=qe$1(Ot.or());var Cs=Br();var Es=Br();var ws=qe$1(Ot.max());var Ns=qe$1(Ot.min());var Ms=qe$1(Ot.list());function oe(n,t){if(n===t)return!0;if(!n||!t||n.length!==t.length)return!1;for(let e=0;e<n.length;e++)if(!Object.is(n[e],t[e]))return!1;return!0}function Pc(n){return n.errors().length>0?`invalid`:n.pending()?`unknown`:`valid`}var Er=class{node;constructor(t){this.node=t}rawSyncTreeErrors=tD(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:oe});syncErrors=tD(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...kc(this.node.submitState.submissionErrors())],{equal:oe});syncValid=tD(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(t,e)=>e&&t.validationState.syncValid(),Ic));syncTreeErrors=tD(()=>this.rawSyncTreeErrors().filter(t=>t.fieldTree===this.node.fieldTree),{equal:oe});rawAsyncErrors=tD(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:oe});asyncErrors=tD(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(t=>t===`pending`||t.fieldTree===this.node.fieldTree),{equal:oe});parseErrors=tD(()=>this.node.formFieldBindings().flatMap(t=>t.parseErrors()),{equal:oe});errors=tD(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(t=>t!==`pending`)],{equal:oe});errorSummary=tD(()=>{let t=this.node.structure.reduceChildren(this.errors(),(e,i)=>[...i,...e.errorSummary()]);return $p(()=>t.sort(Lc)),t},{equal:oe});pending=tD(()=>this.node.structure.reduceChildren(this.asyncErrors().includes(`pending`),(t,e)=>e||t.validationState.pending()));status=tD(()=>{if(this.shouldSkipValidation())return`valid`;let t=Pc(this);return this.node.structure.reduceChildren(t,(e,i)=>i===`invalid`||e.validationState.status()===`invalid`?`invalid`:i===`unknown`||e.validationState.status()===`unknown`?`unknown`:`valid`,e=>e===`invalid`)});valid=tD(()=>this.status()===`valid`);invalid=tD(()=>this.status()===`invalid`);shouldSkipValidation=tD(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function kc(n){return n===void 0?[]:We$1(n)?n:[n]}function As(n,t){if(We$1(n))for(let e of n)e.fieldTree??=t;else n&&(n.fieldTree??=t);return n}function _s(n){return n.formField?n.formField.element:n.fieldTree().formFieldBindings().reduce((t,e)=>!t||!e.element?t??e.element:t.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e.element:t,void 0)}function Lc(n,t){let e=_s(n),i=_s(t);return e===i?0:e===void 0||i===void 0?e===void 0?1:-1:e.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var wr=qe$1();var Nr=class{node;cache=/* @__PURE__ */ new WeakMap;constructor(t){this.node=t,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(t){if(!this.cache.has(t)){let e=tD(()=>{let i=Pe$1.unwrapFieldPath(t),r=this.node,o=Ac();for(;o>0||!r.structure.logic.hasLogic(i.root.builder);)if(o--,r=r.structure.parent,r===void 0)throw new T(1900,!1);for(let a of i.keys)if(r=r.structure.getChild(a),r===void 0)throw new T(1901,!1);return r.fieldTree});this.cache.set(t,e)}return this.cache.get(t)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=tD(()=>{let t=this.key();if(!We$1($p(this.node.structure.parent.value)))throw new T(1906,!1);return Number(t)});fieldTreeOf(t){return this.resolve(t)}stateOf(t){return this.resolve(t)()}valueOf=t=>{let e=this.resolve(t)().value();if(e instanceof At)throw new T(1907,!1);return e}};var Mr=class{node;metadata=/* @__PURE__ */ new Map;constructor(t){this.node=t}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let t=oD();t&&iD(!1);try{$p(()=>{for(let e of this.node.logicNode.logic.getMetadataKeys())e.create&&po$2(this.node.structure.injector,()=>{let i=this.node.logicNode.logic.getMetadata(e),r=e.create(this.node,tD(()=>i.compute(this.node.context)));this.metadata.set(e,r)})})}finally{t&&iD(!0)}}get(t){if(this.has(t)&&!this.metadata.has(t)){if(t.create)throw new T(1912,!1);let e=this.node.logicNode.logic.getMetadata(t);this.metadata.set(t,tD(()=>e.compute(this.node.context)))}return this.metadata.get(t)}has(t){return this.node.logicNode.logic.hasMetadata(t)}};var Vc={get(n,t,e){if(t===Pr)return!0;let i=n(),r=i.structure.getChild(t);if(r!==void 0)return r.fieldTree;let o=$p(i.value);if(We$1(o)){if(t===`length`)return i.value().length;if(t===Symbol.iterator)return()=>(i.value(),Array.prototype[Symbol.iterator].apply(i.fieldTree))}if(ei$1(o)&&t===Symbol.iterator)return function*(){for(let a in e)yield[a,e[a]]}},getOwnPropertyDescriptor(n,t){let e=$p(n().value),i=Reflect.getOwnPropertyDescriptor(e,t);return i&&!i.configurable&&(i.configurable=!0),i},ownKeys(n){let t=$p(n().value);return typeof t==`object`&&t!==null?Reflect.ownKeys(t):[]}};function Bc(n,t){let e=tD(()=>n()[t()]);return e[F$2]=n[F$2],e.set=i=>{Object.is($p(e),i)||n.update(r=>jc(r,i,t()))},e.update=i=>{e.set(i($p(e)))},e.asReadonly=()=>e,e}function jc(n,t,e){if(We$1(n)){let i=[...n];return i[e]=t,i}else return q$1(G({},n),{[e]:t})}var It=Symbol(``);var Is=tD(()=>!1);var ai=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=ne$1.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(t,e,i){this.logic=t,this.node=e,this.createChildNode=i}children(){this.ensureChildrenMap();let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>$p(e.reader))}materializedChildren(){let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>e.node)}_areChildrenMaterialized(){return $p(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||$p(()=>{this.childrenMap.update(t=>this.computeChildrenMap(this.value(),t,!0))})}getChild(t){this.ensureChildrenMap();let e=t.toString(),i=$p(this.childrenMap)?.byPropertyKey.get(e)?.reader;return i||(i=this.createReader(e)),i()}reduceChildren(t,e,i){let r=this.childrenMap();if(!r)return t;let o=t;for(let a of r.byPropertyKey.values()){if(i?.(o))break;o=e($p(a.reader),o)}return o}destroy(){this._injector?.destroy()}createKeyOrOrphanSignals(t,e,i){if(t===`root`)return{keyInParent:Fs,isOrphaned:Is};let r=this.parent,o=i,a=tD(()=>{if(r.structure.isOrphaned())return It;let u=r.structure.childrenMap();if(!u)return It;let m=u.byPropertyKey.get(o);if(m&&m.node===this.node)return o;if(e===void 0)return It;for(let[_,T]of u.byPropertyKey)if(T.node===this.node)return o=_;return It}),s=tD(()=>a()===It);return{keyInParent:tD(()=>{let u=a();if(u===It)throw e===void 0?new T(-1902,!1):new T(1904,!1);return u}),isOrphaned:s}}createChildrenMap(){return rD({source:this.value,computation:(t,e)=>this.computeChildrenMap(t,e?.value,!1)})}computeChildrenMap(t,e,i){if(!ei$1(t)||!i&&e===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;e??={byPropertyKey:/* @__PURE__ */ new Map};let r,o=We$1(t);e!==void 0&&(o?r=Uc(e,t,this.identitySymbol):r=Hc(e,t));for(let a of Object.keys(t)){let s,d=t[a];if(d===void 0){e.byPropertyKey.has(a)&&(r??=G({},e),r.byPropertyKey.delete(a));continue}o&&ei$1(d)&&!We$1(d)&&(s=d[this.identitySymbol]??=Symbol(``));let u;s&&(e.byTrackingKey?.has(s)||(r??=G({},e),r.byTrackingKey??=/* @__PURE__ */ new Map,r.byTrackingKey.set(s,this.createChildNode(a,s,o))),u=(r??e).byTrackingKey.get(s));let m=e.byPropertyKey.get(a);m===void 0?(r??=G({},e),r.byPropertyKey.set(a,{reader:this.createReader(a),node:u??this.createChildNode(a,s,o)})):u&&u!==m.node&&(r??=G({},e),m.node=u)}return r??e}createReader(t){return tD(()=>this.childrenMap()?.byPropertyKey.get(t)?.node)}};var Ar=class extends ai{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return zc}get keyInParent(){return Fs}isOrphaned=Is;childrenMap;constructor(t,e,i,r,o){super(e,t,o),this.fieldManager=i,this.value=r,this.childrenMap=this.createChildrenMap()}};var Ir=class extends ai{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(t,e,i,r,o,a){super(e,t,a),this.logic=e,this.parent=i,this.root=this.parent.structure.root;let s=this.createKeyOrOrphanSignals(`child`,r,o);this.isOrphaned=s.isOrphaned,this.keyInParent=s.keyInParent,this.pathKeys=tD(()=>[...i.structure.pathKeys(),this.keyInParent()]),this.value=Bc(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var zc=tD(()=>[]);var Fs=tD(()=>{throw new T(1905,!1)});function Uc(n,t,e){let i,r=new Set(n.byPropertyKey.keys()),o=n.byTrackingKey&&new Set(n.byTrackingKey.keys());for(let a=0;a<t.length;a++){let s=t[a];r.delete(a.toString()),o&&ei$1(s)&&Object.hasOwn(s,e)&&o.delete(s[e])}if(r.size>0){i??=G({},n);for(let a of r)i.byPropertyKey.delete(a)}if(o&&o.size>0){i??=G({},n);for(let a of o)i.byTrackingKey.delete(a)}return i}function Hc(n,t){let e;for(let i of n.byPropertyKey.keys())Object.hasOwn(t,i)||(e??=G({},n),e.byPropertyKey.delete(i));return e}var Fr=class{node;selfSubmitting=Mo$1(!1);submissionErrors;constructor(t){this.node=t,this.submissionErrors=rD({source:this.node.structure.value,computation:()=>[]})}submitting=tD(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))};var mn=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new Nr(this)}fieldProxy=new Proxy(()=>this,Vc);pathNode;constructor(t){this.pathNode=t.pathNode,this.fieldAdapter=t.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,t),this.validationState=this.fieldAdapter.createValidationState(this,t),this.nodeState=this.fieldAdapter.createNodeState(this,t),this.metadataState=new Mr(this),this.submitState=new Fr(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(t){this.getBindingForFocus()?.focus(t)}getBindingForFocus(){return this.formFieldBindings().filter(e=>e.focus!==void 0).reduce(xs,void 0)||this.structure.children().map(e=>e.getBindingForFocus()).reduce(xs,void 0)}pendingSync=rD({source:()=>this.value(),computation:(t,e)=>{e?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let t=this.metadata(Es)?.();return t?this.metadata(t):void 0}get maxLength(){return this.metadata(Ns)}get min(){let t=this.metadata(Cs)?.();return t?this.metadata(t):void 0}get minLength(){return this.metadata(ws)}get pattern(){return this.metadata(Ms)??$c}get required(){return this.metadata(jr)??Gc}metadata(t){return this.metadataState.get(t)}getError(t){return this.errors().find(e=>e.kind===t)}hasMetadata(t){return this.metadataState.has(t)}markAsTouched(t){this.structure.isOrphaned()||$p(()=>{this.markAsTouchedInternal(t),this.flushSync()})}markAsTouchedInternal(t){if(!this.structure.isOrphaned()&&!this.validationState.shouldSkipValidation()&&(this.nodeState.markAsTouched(),!t?.skipDescendants))for(let e of this.structure.children())e.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(t){$p(()=>this._reset(t))}_reset(t){this.pendingSync()?.abort(),t!==void 0&&this.value.set(t),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let e of this.formFieldBindings())e.reset();for(let e of this.structure.materializedChildren())e._reset()}reloadValidation(){$p(()=>this._reloadValidation())}_reloadValidation(){let t=this.logicNode.logic.getMetadataKeys();for(let e of t)e[Vr]&&this.metadata(e).reload?.();for(let e of this.structure.children())e._reloadValidation()}controlValueSignal(){let t=rD(this.value);t.rawSet=t.set,t.set=i=>{t.rawSet(i),this.markAsDirty(),this.debounceSync()};let e=t.update;return t.update=i=>{e(i),this.markAsDirty(),this.debounceSync()},t}sync(){this.value.set(this.controlValue())}flushSync(){let t=this.pendingSync();t&&!t.signal.aborted&&(t.abort(),this.sync())}debounceSync(){return Ei$2(this,null,function*(){let t=$p(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(t){let e=new AbortController,i=t(e.signal);if(i&&(this.pendingSync.set(e),yield i,e.signal.aborted))return}this.structure.isOrphaned()||this.sync()})}static newRoot(t,e,i,r){return r.newRoot(t,e,i,r)}createStructure(t){return t.kind===`root`?new Ar(this,t.logic,t.fieldManager,t.value,this.newChild.bind(this)):new Ir(this,t.logic,t.parent,t.identityInParent,t.initialKeyInParent,this.newChild.bind(this))}newChild(t,e,i){let r,o;return i?(r=this.pathNode.getChild(ct$1),o=this.structure.logic.getChild(ct$1)):(r=this.pathNode.getChild(t),o=this.structure.logic.getChild(t)),this.fieldAdapter.newChild({kind:`child`,parent:this,pathNode:r,logic:o,initialKeyInParent:t,identityInParent:e,fieldAdapter:this.fieldAdapter})}};var $c=tD(()=>[]);var Gc=tD(()=>!1);function xs(n,t){return n?t&&n.element.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t:n:t}var Tr=class{node;selfTouched=Mo$1(!1);selfDirty=Mo$1(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=Mo$1([]);constructor(t){this.node=t}dirty=tD(()=>{let t=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,i)=>i||e.nodeState.dirty(),ys)});touched=tD(()=>{let t=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,i)=>i||e.nodeState.touched(),ys)});disabledReasons=tD(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:oe});disabled=tD(()=>!!this.disabledReasons().length);readonly=tD(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=tD(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=tD(()=>{let t=this.node.structure.parent;return t?`${t.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=tD(()=>{if(this.node.logicNode.logic.hasMetadata(wr)){let e=this.node.logicNode.logic.getMetadata(wr).compute(this.node.context);if(e)return i=>e(this.node.context,i)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=tD(()=>this.hidden()||this.disabled()||this.readonly())};var Rr=class{newRoot(t,e,i,r){return new mn({kind:`root`,fieldManager:t,value:e,pathNode:i,logic:i.builder.build(),fieldAdapter:r})}newChild(t){return new mn(t)}createNodeState(t){return new Tr(t)}createValidationState(t){return new Er(t)}createStructure(t,e){return t.createStructure(e)}};var Or=class{injector;rootName;submitOptions;constructor(t,e,i){this.injector=t,this.rootName=e??`${this.injector.get(gu$1)}.form${Wc++}`,this.submitOptions=i}structures=/* @__PURE__ */ new Set;createFieldManagementEffect(t){yu$1(()=>{let e=/* @__PURE__ */ new Set;this.markStructuresLive(t,e);for(let i of this.structures)e.has(i)||(this.structures.delete(i),$p(()=>i.destroy()))},{injector:this.injector})}markStructuresLive(t,e){e.add(t);for(let i of t.children())this.markStructuresLive(i.structure,e)}};var Wc=0;var Ts=new R(``);function qc(n){let t,e,i;return n.length===3?[t,e,i]=n:n.length===2?Rc(n[1])?[t,e]=n:[t,i]=n:[t]=n,[t,e,i]}function Kc(...n){let[t,e,i]=qc(n),r=i?.injector??b(ne$1),o=po$2(r,()=>ri$1.rootCompile(e)),a=new Or(r,i?.name,i?.submission),s=i?.adapter??new Rr,d=mn.newRoot(a,t,o,s);a.createFieldManagementEffect(d.structure);let{experimentalWebMcpTool:u}=i??{};if(u){let m=po$2(r,()=>b(Ts,{optional:!0}));m&&po$2(r,()=>m(d.fieldTree,{name:u.name,description:u.description,annotations:u.annotations}))}return d.fieldTree}var si$1=class{kind=`compat`;control;fieldTree;context;message;constructor({context:t,kind:e,control:i}){this.context=t,this.kind=e,this.control=i}};function Rs(n){if(n.length===0)return null;let t={};for(let e of n)t[e.kind]=e instanceof si$1?e.context:e;return t}function Os(n,t){return n===null?[]:Object.entries(n).map(([e,i])=>new si$1({context:i,kind:e,control:t}))}function fn(n){return typeof n==`function`&&n[Pr]===!0}var Yc=new R(``);function Ps(n,t){return n instanceof Function?n(t):n}function Zc(n){return typeof n==`number`?isNaN(n):n===``||n===!1||n==null}function ks(n){return n===void 0?[]:Array.isArray(n)?n:[n]}function Xc(n,t){kr(n),Pe$1.unwrapFieldPath(n).builder.addSyncErrorRule(i=>As(t(i),i.fieldTree))}function Jc(n){return new zr(n)}var di$1=class{__brand=void 0;kind=``;fieldTree;message;constructor(t){t&&Object.assign(this,t)}};var zr=class extends di$1{kind=`required`};var ci$1=class extends di$1{kind=`parse`};function cy(n,t){let e=Lr(n,qe$1(),i=>t?.when?t.when(i):!0);Lr(n,jr,({state:i})=>i.metadata(e)()),Xc(n,i=>{if(i.state.metadata(e)()&&Zc(i.value()))return t?.error?Ps(t.error,i):Jc({message:Ps(t?.message,i)})})}function Qc(n,t,e){let i=rD({source:n,computation:()=>[],equal:oe}),r=a=>{let s=e(a);i.set(ks(s.error)),s.value!==void 0&&t(s.value),i.set(ks(s.error))},o=()=>{i.set([])};return{errors:i.asReadonly(),setRawValue:r,reset:o}}var Ur=class{field;constructor(t){this.field=t}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return Rs(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return`DISABLED`;if(this.field().valid())return`VALID`;if(this.field().invalid())return`INVALID`;if(this.field().pending())return`PENDING`;throw new T(1910,!1)}valueAccessor=null;hasValidator(t){return t===He$1.required?this.field().required():!1}updateValueAndValidity(){}};var Hr={disabled:`disabled`,disabledReasons:`disabledReasons`,dirty:`dirty`,errors:`errors`,hidden:`hidden`,invalid:`invalid`,max:`max`,maxLength:`maxLength`,min:`min`,minLength:`minLength`,name:`name`,pattern:`pattern`,pending:`pending`,readonly:`readonly`,required:`required`,touched:`touched`};var eu=(()=>{let n={};for(let t of Object.keys(Hr))n[Hr[t]]=t;return n})();function $r(n,t){return n[eu[t]]?.()}var Gr=Object.values(Hr);function mi$1(){return{}}function Ke(n,t,e){return Object.is(n[t],e)?!1:(n[t]=e,!0)}function tu(n,t,e){let i;if(Bs(n)&&e.isBadInput(n))return{error:new ci$1};switch(n.type){case`checkbox`:return{value:n.checked};case`number`:case`range`:case`datetime-local`:if(i=$p(t),typeof i==`number`||i===null)return{value:n.value===``?null:n.valueAsNumber};break;case`date`:case`month`:case`time`:case`week`:if(i=$p(t),i===null||i instanceof Date)return{value:n.valueAsDate};if(typeof i==`number`)return{value:n.valueAsNumber}}if(n.tagName===`INPUT`&&n.type===`text`&&(i??=$p(t),typeof i==`number`||i===null)){if(n.value===``)return{value:null};let r=Number(n.value);return Number.isNaN(r)?{error:new ci$1}:{value:r}}return{value:n.value}}function Ls(n,t){switch(n.type){case`checkbox`:n.checked=t;return;case`radio`:n.checked=t===n.value;return;case`number`:case`range`:case`datetime-local`:if(typeof t==`number`){Vs(n,t);return}else if(t===null){n.value=``;return}break;case`date`:case`month`:case`time`:case`week`:if(t===null||t instanceof Date){n.valueAsDate=t;return}else if(typeof t==`number`){Vs(n,t);return}}if(n.tagName===`INPUT`&&n.type===`text`){if(typeof t==`number`){n.value=isNaN(t)?``:String(t);return}if(t===null){n.value=``;return}}n.value=t}function Vs(n,t){isNaN(t)?n.value=``:n.valueAsNumber=t}function Bs(n){return n.tagName===`INPUT`}function nu(n){return n.type===`date`||n.type===`datetime-local`||n.type===`month`||n.type===`time`||n.type===`week`}function iu(n,t){let e=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,`0`);if(t===`month`)return`${e}-${i}`;return`${e}-${i}-${String(n.getUTCDate()).padStart(2,`0`)}`}function js(n,t,e){return t instanceof Date&&(n===`min`||n===`max`)&&(e===`date`||e===`month`)?iu(t,e):t}function ru(n,t){n.listenToCustomControlModel(i=>t.state().controlValue.set(i)),n.listenToCustomControlOutput(`touch`,()=>t.state().markAsTouched()),t.registerAsBinding(n.customControl);let e=mi$1();return()=>{let i=t.state(),r=i.controlValue();Ke(e,`controlValue`,r)&&n.setCustomControlModelInput(r);for(let o of Gr){let a;if(o===`errors`?a=t.errors():a=$r(i,o),Ke(e,o,a)&&(n.setInputOnDirectives(o,a),t.elementAcceptsNativeProperty(o)&&!n.customControlHasInput(o))){let s=js(o,a,t.nativeFormElement.type);ln$1(t.renderer,t.nativeFormElement,o,s)}}}}function ou(n){return typeof n==`object`&&n!==null}function au(n,t){let e=mi$1();t.controlValueAccessor.registerOnChange(r=>{e.controlValue=r,t.state().controlValue.set(r)}),t.controlValueAccessor.registerOnTouched(()=>t.state().markAsTouched());let i=t.injector.get(dt$1,null,{optional:!0,self:!0});if(i){let r;for(let d of i)ou(d)&&d.registerOnValidatorChange&&(r??=Mo$1(0),d.registerOnValidatorChange(()=>{r.update(u=>u+1)}));let o=i.map(d=>typeof d==`function`?d:d.validate.bind(d)),a=He$1.compose(o),s=tD(()=>{r?.();return Os(a?a(t.interopNgControl.control):null,t.interopNgControl.control)});t.parseErrorsSource.set(s)}return t.registerAsBinding({reset:()=>{let r=t.state().value();e.controlValue=r,$p(()=>t.controlValueAccessor.writeValue(r))}}),()=>{let r=t.state(),o=r.controlValue();Ke(e,`controlValue`,o)&&$p(()=>t.controlValueAccessor.writeValue(o));for(let a of Gr){let s=$r(r,a);if(Ke(e,a,s)){let d=n.setInputOnDirectives(a,s,a===`name`?su:void 0);a===`disabled`&&t.controlValueAccessor.setDisabledState?$p(()=>t.controlValueAccessor.setDisabledState(s)):!d&&t.elementAcceptsNativeProperty(a)&&ln$1(t.renderer,t.nativeFormElement,a,s)}}}}function su(n){return n==null}function lu(n,t,e){if(typeof MutationObserver!=`function`)return;let i=new MutationObserver(r=>{r.some(o=>du(o))&&t()});i.observe(n,{attributes:!0,attributeFilter:[`value`],characterData:!0,childList:!0,subtree:!0}),e.onDestroy(()=>i.disconnect())}function du(n){if(n.type===`childList`||n.type===`characterData`){if(n.target instanceof Comment)return!1;for(let t of n.addedNodes)if(!(t instanceof Comment))return!0;for(let t of n.removedNodes)if(!(t instanceof Comment))return!0;return!1}return n.type===`attributes`&&n.target instanceof HTMLOptionElement}function cu(n,t,e,i){let r=!1,o=t.nativeFormElement,a=Qc(()=>t.state().value(),_=>t.state().controlValue.set(_),_=>tu(o,t.state().value,i));e.set(a.errors),t.onReset=()=>{a.reset();let _=t.state().value();m.controlValue=_,Ls(o,_)};let s=n.nativeElement,d=()=>a.setRawValue(void 0);s.addEventListener(`input`,d);let u=()=>t.state().markAsTouched();s.addEventListener(`blur`,u),t.destroyRef.onDestroy(()=>{s.removeEventListener(`input`,d),s.removeEventListener(`blur`,u)}),Bs(o)&&nu(o)&&i.watchValidity(t.destroyRef,o,()=>a.setRawValue(void 0)),t.registerAsBinding(),o.tagName===`SELECT`&&lu(o,()=>{r&&(o.value=t.state().controlValue())},t.destroyRef);let m=mi$1();return()=>{let _=t.state();for(let O of Gr){let P=$r(_,O);if(Ke(m,O,P)&&(n.setInputOnDirectives(O,P),t.elementAcceptsNativeProperty(O))){let ue=js(O,P,o.type);ln$1(t.renderer,o,O,ue)}}let T=_.controlValue(),B=Ke(m,`controlValue`,T),Q=o.type===`radio`&&Ke(m,`radioValue`,o.value);(B||Q)&&Ls(o,T),r=!0}}var zs=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵprov=se({token:n,factory:e=>uu.ɵfac(e),providedIn:`root`})}return n})();var uu=(()=>{class n extends zs{document=b(No$1);cspNonce=b(Lg,{optional:!0});injectedStyles=/* @__PURE__ */ new WeakMap;watchValidity(e,i,r){let o=i.getRootNode();this.injectedStyles.has(o)||this.injectedStyles.set(o,this.createAnimationStyle(o));let a=s=>{let d=s;(d.animationName===`ng-valid`||d.animationName===`ng-invalid`)&&r()};i.addEventListener(`animationstart`,a),e.onDestroy(()=>{i.removeEventListener(`animationstart`,a)})}isBadInput(e){return e.validity?.badInput??!1}createAnimationStyle(e){let i=this.document.createElement(`style`);return this.cspNonce&&(i.nonce=this.cspNonce),i.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,e.nodeType===9?e.head?.appendChild(i):e.appendChild(i),i}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static ɵfac=(()=>{let e;return function(r){return(e||(e=ym(n)))(r||n)}})();static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var mu=Symbol();var ui$1=new R(``);var uy=(()=>{class n{field=sP.required({alias:`formField`});state=tD(()=>this.field()());renderer=b(wa$2);destroyRef=b(pe);injector=b(ne$1);element=b(pr$1).nativeElement;elementIsNativeFormElement=fr(this.element);elementAcceptsTextualValues=us$1(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=e=>this.element.focus(e);controlValueAccessors=b(sn$1,{optional:!0,self:!0});config=b(Yc,{optional:!0});validityMonitor=b(zs);parseErrorsSource=Mo$1(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new Ur(this.state)}parseErrors=tD(()=>this.parseErrorsSource()?.().map(e=>q$1(G({},e),{fieldTree:$p(this.state).fieldTree,formField:this}))??[],{equal:oe});errors=tD(()=>this.state().errors().filter(e=>!e.formField||e.formField===this),{equal:oe});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(e){this.parseErrorsSource.set(e)}set onReset(e){this.parseErrorsResetCallback=e}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:br(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let e=Object.entries(this.config?.classes??{}).map(([r,o])=>[r,tD(()=>o(this))]);if(e.length===0)return;let i=mi$1();gP({write:()=>{if(!this.state().structure.isOrphaned())for(let[r,o]of e){let a=o();Ke(i,r,a)&&(a?this.renderer.addClass(this.element,r):this.renderer.removeClass(this.element,r))}}},{injector:this.injector})}focus(e){this.focuser(e)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(e){if(this.isFieldBinding)throw new T(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),e?.focus&&(this.focuser=i=>e.focus(i)),e?.reset&&(this.resetter=()=>e.reset()),yu$1(i=>{let r=this.state();r.nodeState.formFieldBindings.update(o=>[...o,this]),i(()=>{let o=r.nodeState.formFieldBindings().filter(a=>a!==this);r.nodeState.formFieldBindings.set(o),o.length===0&&!r.structure.isOrphaned()&&r.flushSync()})},{injector:this.injector})}[mu];ɵngControlCreate(e){if(!e.hasPassThrough)if(this.controlValueAccessor)this.ɵngControlUpdate=au(e,this);else if(e.customControl)this.ɵngControlUpdate=ru(e,this);else if(this.elementIsNativeFormElement)this.ɵngControlUpdate=cu(e,this,this.parseErrorsSource,this.validityMonitor);else throw new T(1914,!1)}ɵngControlUpdate;elementAcceptsNativeProperty(e){if(!this.elementIsNativeFormElement)return!1;switch(e){case`min`:case`max`:return this._elementAcceptsMinMax??=cs$1(this.element);case`minLength`:case`maxLength`:return this.elementAcceptsTextualValues;case`disabled`:case`required`:case`readonly`:case`name`:return!0;default:return!1}}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[``,`formField`,``]],inputs:{field:[1,`formField`,`field`]},exportAs:[`formField`],features:[YI([{provide:ui$1,useExisting:n},{provide:De$2,useFactory:()=>b(n).interopNgControl},{provide:pr,useFactory:()=>b(ui$1,{self:!0})}]),OE(`formField`)]})}return n})();var Wr=class{_box;_destroyed=new Y$1;_resizeSubject=new Y$1;_resizeObserver;_elementObservables=/* @__PURE__ */ new Map;constructor(t){this._box=t,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new w(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),i.unsubscribe(),this._elementObservables.delete(t)}}).pipe(gt$1(e=>e.filter(i=>i.target===t)),An$2(e=>e.length>0),Zh({bufferSize:1,refCount:!0}),Xh(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var Us=(()=>{class n{_cleanupErrorListener;_observers=/* @__PURE__ */ new Map;_ngZone=b(Ne$2);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||`content-box`;return this._observers.has(r)||this._observers.set(r,new Wr(r)),this._observers.get(r).observe(e)}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var qr=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[`mat-label`]]})}return n})();var Ys=new R(`MatError`);var Kr=(()=>{class n{align=`start`;id=b(ze$2).getId(`mat-mdc-hint-`);static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(i,r){i&2&&(pp(`id`,r.id),ap(`align`,null),Tp(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return n})();var Zs=new R(`MatPrefix`);var Xs=new R(`MatSuffix`);var Js=new R(`FloatingLabelParent`);var Hs=(()=>{class n{_elementRef=b(pr$1);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=b(Us);_ngZone=b(Ne$2);_parent=b(Js);_resizeSubscription=new z;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return fu(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(i,r){i&2&&Tp(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return n})();function fu(n){let t=n;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var $s=`mdc-line-ripple--active`;var fi$1=`mdc-line-ripple--deactivating`;var Gs=(()=>{class n{_elementRef=b(pr$1);_cleanupTransitionEnd;constructor(){let e=b(Ne$2),i=b(wa$2);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(fi$1),e.add($s)}deactivate(){this._elementRef.nativeElement.classList.add(fi$1)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(fi$1);e.propertyName===`opacity`&&r&&i.remove($s,fi$1)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return n})();var Ws=(()=>{class n{_elementRef=b(pr$1);_ngZone=b(Ne$2);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(`.mdc-floating-label`);i?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(i.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width=``:i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`notch`];return TE({type:n,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(o,a){if(o&1&&Ep(e,5),o&2){let s;gI(s=mI())&&(a._notch=s.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(o,a){o&2&&Tp(`mdc-notched-outline--notched`,a.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(o,a){o&1&&(fI(),up(0,`div`,1),Dc$1(1,`div`,2,0),pI(3),wc$1(),up(4,`div`,3))},encapsulation:2})})()}return n})();var pi$1=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n})}return n})();var hi$1=new R(`MatFormField`);var Qs=new R(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var qs=`fill`;var pu=`auto`;var Ks=`fixed`;var hu=`translateY(-50%)`;var gu=(()=>{class n{_elementRef=b(pr$1);_changeDetectorRef=b(dP);_platform=b(H$1);_idGenerator=b(ze$2);_ngZone=b(Ne$2);_defaults=b(Qs,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return xo$1(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=cP(`iconPrefixContainer`);_textPrefixContainerSignal=cP(`textPrefixContainer`);_iconSuffixContainerSignal=cP(`iconSuffixContainer`);_textSuffixContainerSignal=cP(`textSuffixContainer`);_prefixSuffixContainers=tD(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=lP(qr);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Et(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||pu}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||qs;this._appearanceSignal.set(i)}_appearanceSignal=Mo$1(qs);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Ks}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||Ks}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new Y$1;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Ue$1();constructor(){let e=this._defaults,i=b($i$1);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),yu$1(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=fn(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!fn(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=tD(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let i=this._control,r=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(Kh([void 0,void 0]),gt$1(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),Qh(),An$2(([[o,a],[s,d]])=>o!==s||a!==d)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!fn(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(Xh(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),jh(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){gP({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=tD(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(fn(i)){let r=i();return e===`valid`?r.valid():e===`dirty`?r.dirty():e===`touched`?r.touched():e===`pending`?r.pending():e===`untouched`?!r.touched():e===`pristine`?!r.dirty():e===`invalid`?!r.valid():!1}else{let r=i;return e===`valid`?r.valid:e===`dirty`?r.dirty:e===`touched`?r.touched:e===`pending`?r.pending:e===`untouched`?r.untouched:e===`pristine`?r.pristine:e===`invalid`?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let o=this._hintChildren?this._hintChildren.find(s=>s.align===`start`):null,a=this._hintChildren?this._hintChildren.find(s=>s.align===`end`):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,d=r?.getBoundingClientRect().width??0,u=o?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${hu} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${a+s}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,a+s+d+u]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],i=[`textPrefixContainer`],r=[`iconSuffixContainer`],o=[`textSuffixContainer`],a=[`textField`],s=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],d=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function u(g,C){g&1&&lp(0,`span`,21)}function m(g,C){if(g&1&&(ri$2(0,`label`,20),pI(1,1),YE(2,u,1,0,`span`,21),Ic$1()),g&2){let c=uI(2);cp(`floating`,c._shouldLabelFloat())(`monitorResize`,c._hasOutline())(`id`,c._labelId),ap(`for`,c._control.disableAutomaticLabeling?null:c._control.id),Zy(2),JE(!c.hideRequiredMarker&&c._unwrapMaybeSignal(c._control.required)?2:-1)}}function _(g,C){if(g&1&&YE(0,m,3,5,`label`,20),g&2){let c=uI();JE(c._hasFloatingLabel()?0:-1)}}function T(g,C){g&1&&lp(0,`div`,7)}function B(g,C){}function Q(g,C){if(g&1&&rp(0,B,0,0,`ng-template`,13),g&2){uI(2);let c=vI(1);cp(`ngTemplateOutlet`,c)}}function O(g,C){if(g&1&&(ri$2(0,`div`,9),YE(1,Q,1,1,null,13),Ic$1()),g&2){let c=uI();cp(`matFormFieldNotchedOutlineOpen`,c._shouldLabelFloat()),Zy(),JE(c._forceDisplayInfixLabel()?-1:1)}}function P(g,C){g&1&&(ri$2(0,`div`,10,2),pI(2,2),Ic$1())}function ue(g,C){g&1&&(ri$2(0,`div`,11,3),pI(2,3),Ic$1())}function ae(g,C){}function Ce(g,C){if(g&1&&rp(0,ae,0,0,`ng-template`,13),g&2){uI();let c=vI(1);cp(`ngTemplateOutlet`,c)}}function Ye(g,C){g&1&&(ri$2(0,`div`,14,4),pI(2,4),Ic$1())}function ye(g,C){g&1&&(ri$2(0,`div`,15,5),pI(2,5),Ic$1())}function Ze(g,C){g&1&&lp(0,`div`,16)}function Xe(g,C){g&1&&(ri$2(0,`div`,18),pI(1,6),Ic$1())}function ke(g,C){if(g&1&&(ri$2(0,`mat-hint`,22),HI(1),Ic$1()),g&2){let c=uI(2);cp(`id`,c._hintLabelId),Zy(),Ap(c.hintLabel)}}function ve(g,C){if(g&1&&(ri$2(0,`div`,19),YE(1,ke,2,2,`mat-hint`,22),pI(2,7),lp(3,`div`,23),pI(4,8),Ic$1()),g&2){let c=uI();Zy(),JE(c.hintLabel?1:-1)}}return TE({type:n,selectors:[[`mat-form-field`]],contentQueries:function(C,c,E){if(C&1&&(Ip(E,c._labelChild,qr,5),vp(E,pi$1,5)(E,Zs,5)(E,Xs,5)(E,Ys,5)(E,Kr,5)),C&2){yI();let Z;gI(Z=mI())&&(c._formFieldControl=Z.first),gI(Z=mI())&&(c._prefixChildren=Z),gI(Z=mI())&&(c._suffixChildren=Z),gI(Z=mI())&&(c._errorChildren=Z),gI(Z=mI())&&(c._hintChildren=Z)}},viewQuery:function(C,c){if(C&1&&(Dp(c._iconPrefixContainerSignal,e,5)(c._textPrefixContainerSignal,i,5)(c._iconSuffixContainerSignal,r,5)(c._textSuffixContainerSignal,o,5),Ep(a,5)(e,5)(i,5)(r,5)(o,5)(Hs,5)(Ws,5)(Gs,5)),C&2){yI(4);let E;gI(E=mI())&&(c._textField=E.first),gI(E=mI())&&(c._iconPrefixContainer=E.first),gI(E=mI())&&(c._textPrefixContainer=E.first),gI(E=mI())&&(c._iconSuffixContainer=E.first),gI(E=mI())&&(c._textSuffixContainer=E.first),gI(E=mI())&&(c._floatingLabel=E.first),gI(E=mI())&&(c._notchedOutline=E.first),gI(E=mI())&&(c._lineRipple=E.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(C,c){C&2&&Tp(`mat-mdc-form-field-label-always-float`,c._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,c._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,c._hasIconSuffix)(`mat-form-field-invalid`,c._unwrapMaybeSignal(c._control.errorState))(`mat-form-field-disabled`,c._unwrapMaybeSignal(c._control.disabled))(`mat-form-field-autofilled`,c._unwrapMaybeSignal(c._control.autofilled))(`mat-form-field-appearance-fill`,c.appearance==`fill`)(`mat-form-field-appearance-outline`,c.appearance==`outline`)(`mat-form-field-hide-placeholder`,c._hasFloatingLabel()&&!c._shouldLabelFloat())(`mat-primary`,c.color!==`accent`&&c.color!==`warn`)(`mat-accent`,c.color===`accent`)(`mat-warn`,c.color===`warn`)(`ng-untouched`,c._shouldForward(`untouched`))(`ng-touched`,c._shouldForward(`touched`))(`ng-pristine`,c._shouldForward(`pristine`))(`ng-dirty`,c._shouldForward(`dirty`))(`ng-valid`,c._shouldForward(`valid`))(`ng-invalid`,c._shouldForward(`invalid`))(`ng-pending`,c._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[YI([{provide:hi$1,useExisting:n},{provide:Js,useExisting:n}])],ngContentSelectors:d,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(C,c){if(C&1&&(fI(s),rp(0,_,1,1,`ng-template`,null,0,KI),ri$2(2,`div`,6,1),gp(`click`,function(Z){return c._control.onContainerClick(Z)}),YE(4,T,1,0,`div`,7),ri$2(5,`div`,8),YE(6,O,2,2,`div`,9),YE(7,P,3,0,`div`,10),YE(8,ue,3,0,`div`,11),ri$2(9,`div`,12),YE(10,Ce,1,1,null,13),pI(11),Ic$1(),YE(12,Ye,3,0,`div`,14),YE(13,ye,3,0,`div`,15),Ic$1(),YE(14,Ze,1,0,`div`,16),Ic$1(),ri$2(15,`div`,17),YE(16,Xe,2,0,`div`,18)(17,ve,5,1,`div`,19),Ic$1()),C&2){let E,Z=c._unwrapMaybeSignal(c._control.disabled);Zy(2),Tp(`mdc-text-field--filled`,!c._hasOutline())(`mdc-text-field--outlined`,c._hasOutline())(`mdc-text-field--no-label`,!c._hasFloatingLabel())(`mdc-text-field--disabled`,Z)(`mdc-text-field--invalid`,c._unwrapMaybeSignal(c._control.errorState)),Zy(2),JE(!c._hasOutline()&&!Z?4:-1),Zy(2),JE(c._hasOutline()?6:-1),Zy(),JE(c._hasIconPrefix?7:-1),Zy(),JE(c._hasTextPrefix?8:-1),Zy(2),JE(!c._hasOutline()||c._forceDisplayInfixLabel()?10:-1),Zy(2),JE(c._hasTextSuffix?12:-1),Zy(),JE(c._hasIconSuffix?13:-1),Zy(),JE(c._hasOutline()?-1:14),Zy(),Tp(`mat-mdc-form-field-subscript-dynamic-size`,c.subscriptSizing===`dynamic`);let ol=c._getSubscriptMessageType();Zy(),JE((E=ol)===`error`?16:E===`hint`?17:-1)}},dependencies:[Hs,Ws,Ei$1,Gs,Kr],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return n})();var bu=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=TE({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return n})();var yu={passive:!0};var el=(()=>{class n{_platform=b(H$1);_ngZone=b(Ne$2);_renderer=b(ar$1).createRenderer(null,null);_styleLoader=b(Re$2);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return pt$1;this._styleLoader.load(bu);let i=be$1(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new Y$1,a=`cdk-text-field-autofilled`,s=u=>{u.animationName===`cdk-text-field-autofill-start`&&!i.classList.contains(a)?(i.classList.add(a),this._ngZone.run(()=>o.next({target:u.target,isAutofilled:!0}))):u.animationName===`cdk-text-field-autofill-end`&&i.classList.contains(a)&&(i.classList.remove(a),this._ngZone.run(()=>o.next({target:u.target,isAutofilled:!1})))},d=this._ngZone.runOutsideAngular(()=>(i.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(i,`animationstart`,s,yu)));return this._monitoredElements.set(i,{subject:o,unlisten:d}),o}stopMonitoring(e){let i=be$1(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove(`cdk-text-field-autofill-monitored`),i.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i))}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var tl=new R(`MAT_INPUT_VALUE_ACCESSOR`);var nl=(()=>{class n{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static ɵfac=function(i){return new(i||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var gi$1=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(t,e,i,r,o){this._defaultMatcher=t,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o,e?xo$1(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let t=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==t&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(t){if(this.formField&&t?.isSignalErrorState)return t.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return t?.isErrorState(i,e)??!1}};var vu=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var _u=new R(`MAT_INPUT_CONFIG`);var Iv=(()=>{class n{_elementRef=b(pr$1);_platform=b(H$1);ngControl=b(De$2,{optional:!0,self:!0});_autofillMonitor=b(el);_ngZone=b(Ne$2);_formField=b(hi$1,{optional:!0});_renderer=b(wa$2);_uid=b(ze$2).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=b(_u,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new Y$1;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Et(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(He$1.required)??!1}set required(e){this._required=Et(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&Ji$1().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Et(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>Ji$1().has(e));constructor(){let e=b(yr,{optional:!0}),i=b(vr,{optional:!0}),r=b(nl),o=b(tl,{optional:!0,self:!0}),a=b(ui$1,{optional:!0,self:!0}),s=this._elementRef.nativeElement,d=s.nodeName.toLowerCase();o?xo$1(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new gi$1(r,a||this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=d===`select`,this._isTextarea=d===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&yu$1(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type===`number`?(i.type=`text`,i.setSelectionRange(0,0),i.type=`number`):i.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute(`placeholder`,e):i.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){vu.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute(`aria-describedby`,e.join(` `)):i.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(i){return new(i||n)};static ɵdir=xE({type:n,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(i,r){i&1&&gp(`focus`,function(){return r._focusChanged(!0)})(`blur`,function(){return r._focusChanged(!1)})(`input`,function(){return r._onInput()}),i&2&&(pp(`id`,r.id)(`disabled`,r.disabled&&!r.disabledInteractive)(`required`,r.required),ap(`name`,r.name||null)(`readonly`,r._getReadonlyAttribute())(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null)(`aria-invalid`,r.empty&&r.required?null:r.errorState)(`aria-required`,r.required)(`id`,r.id),Tp(`mat-input-server`,r._isServer)(`mat-mdc-form-field-textarea-control`,r._isInFormField&&r._isTextarea)(`mat-mdc-form-field-input-control`,r._isInFormField)(`mat-mdc-input-disabled-interactive`,r.disabledInteractive)(`mdc-text-field__input`,r._isInFormField)(`mat-mdc-native-select-inline`,r._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,pP]},exportAs:[`matInput`],features:[YI([{provide:pi$1,useExisting:n}]),Jg]})}return n})();var il=(n,t)=>{let e=localStorage.getItem(n);return e?JSON.parse(e):t};var rl=`adventure`;var pn=il(rl,{paragraph:0,notes:[{title:`Note du héros`}],disciplines:[],weapons:[]});var Lv=(()=>{class n{constructor(){this.paragraph=Mo$1(pn.paragraph),this.notes=Mo$1(pn.notes),this.knownDisciplines=Mo$1(new Set(pn.disciplines)),this.ownedWeapons=Mo$1(new Set(pn.weapons)),this.masteredWeapon=Mo$1(pn.weaponMastery),this.pinnedNote=tD(()=>this.notes().find(e=>e.pinned)??this.notes()[0]),yu$1(()=>{let e={paragraph:this.paragraph(),notes:this.notes(),disciplines:[...this.knownDisciplines()],weapons:[...this.ownedWeapons()],weaponMastery:this.masteredWeapon()};localStorage.setItem(rl,JSON.stringify(e))})}static{this.ɵfac=function(i){return new(i||n)}}static{this.ɵprov=fr$1({token:n,factory:n.ɵfac})}}return n})();var Ae$1=20;var ae=(()=>{class n{_ngZone=b(Ne$2);_platform=b(H$1);_renderer=b(ar$1).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new Y$1;_scrolledCount=0;scrollContainers=/* @__PURE__ */ new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let e=this.scrollContainers.get(t);e&&(e.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=Ae$1){return this._platform.isBrowser?new w(e=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let o=t>0?this._scrolled.pipe(Hh(t)).subscribe(e):this._scrolled.subscribe(e);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Ch()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,e)=>this.deregister(e)),this._scrolled.complete()}ancestorScrolled(t,e){let o=this.getAncestorScrollContainers(t);return this.scrolled(e).pipe(An$2(r=>!r||o.indexOf(r)>-1))}getAncestorScrollContainers(t){let e=[];return this.scrollContainers.forEach((o,r)=>{this._targetContainsElement(r,t)&&e.push(r)}),e}_targetContainsElement(t,e){let o=be$1(e),r=t.getElementRef().nativeElement;do if(o==r)return!0;while(o=o.parentElement);return!1}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var le$1=(()=>{class n{elementRef=b(pr$1);scrollDispatcher=b(ae);ngZone=b(Ne$2);dir=b($i$1,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new Y$1;_renderer=b(wa$2);_cleanupScroll;_elementScrolled=new Y$1;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let e=this.elementRef.nativeElement,o=this.dir&&this.dir.value==`rtl`;t.left??=o?t.end:t.start,t.right??=o?t.start:t.end,t.bottom!=null&&(t.top=e.scrollHeight-e.clientHeight-t.bottom),o&&ug()!=Xt$2.NORMAL?(t.left!=null&&(t.right=e.scrollWidth-e.clientWidth-t.left),ug()==Xt$2.INVERTED?t.left=t.right:ug()==Xt$2.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=e.scrollWidth-e.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let e=this.elementRef.nativeElement;cg()?e.scrollTo(t):(t.top!=null&&(e.scrollTop=t.top),t.left!=null&&(e.scrollLeft=t.left))}measureScrollOffset(t){let e=`left`,o=`right`,r=this.elementRef.nativeElement;if(t==`top`)return r.scrollTop;if(t==`bottom`)return r.scrollHeight-r.clientHeight-r.scrollTop;let a=this.dir&&this.dir.value==`rtl`;return t==`start`?t=a?o:e:t==`end`&&(t=a?e:o),a&&ug()==Xt$2.INVERTED?t==e?r.scrollWidth-r.clientWidth-r.scrollLeft:r.scrollLeft:a&&ug()==Xt$2.NEGATED?t==e?r.scrollLeft+r.scrollWidth-r.clientWidth:-r.scrollLeft:t==e?r.scrollLeft:r.scrollWidth-r.clientWidth-r.scrollLeft}static ɵfac=function(e){return new(e||n)};static ɵdir=xE({type:n,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return n})();var Te$1=20;var ce$1=(()=>{class n{_platform=b(H$1);_listeners;_viewportSize=null;_change=new Y$1;_document=b(No$1);constructor(){let t=b(Ne$2),e=b(ar$1).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=r=>this._change.next(r);this._listeners=[e.listen(`window`,`resize`,o),e.listen(`window`,`orientationchange`,o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:e,height:o}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+o,right:t.left+e,height:o,width:e}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,e=this._getWindow(),o=t.documentElement,r=o.getBoundingClientRect();return{top:-r.top||t.body?.scrollTop||e.scrollY||o.scrollTop||0,left:-r.left||t.body?.scrollLeft||e.scrollX||o.scrollLeft||0}}change(t=Te$1){return t>0?this._change.pipe(Hh(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var q=class{_attachedHost=null;attach(i){return this._attachedHost=i,i.attach(this)}detach(){let i=this._attachedHost;i!=null&&(this._attachedHost=null,i.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(i){this._attachedHost=i}};var W$1=class extends q{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(i,t,e,o,r,a){super(),this.component=i,this.viewContainerRef=t,this.injector=e,this.projectableNodes=o,this.bindings=r||null,this.directives=a||null}};var j=class extends q{templateRef;viewContainerRef;context;injector;constructor(i,t,e,o){super(),this.templateRef=i,this.viewContainerRef=t,this.context=e,this.injector=o}get origin(){return this.templateRef.elementRef}attach(i,t=this.context){return this.context=t,super.attach(i)}detach(){return this.context=void 0,super.detach()}};var Lt$1=class extends q{element;constructor(i){super(),this.element=i instanceof pr$1?i.nativeElement:i}};var H=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(i){if(i instanceof W$1)return this._attachedPortal=i,this.attachComponentPortal(i);if(i instanceof j)return this._attachedPortal=i,this.attachTemplatePortal(i);if(this.attachDomPortal&&i instanceof Lt$1)return this._attachedPortal=i,this.attachDomPortal(i)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(i){this._disposeFn=i}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var vt$1=class extends H{outletElement;_appRef;_defaultInjector;constructor(i,t,e){super(),this.outletElement=i,this._appRef=t,this._defaultInjector=e}attachComponentPortal(i){let t;if(i.viewContainerRef){let e=i.injector||i.viewContainerRef.injector,o=e.get(yn,null,{optional:!0})||void 0;t=i.viewContainerRef.createComponent(i.component,{index:i.viewContainerRef.length,injector:e,ngModuleRef:o,projectableNodes:i.projectableNodes||void 0,bindings:i.bindings||void 0,directives:i.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let e=this._appRef,o=i.injector||this._defaultInjector||ne$1.NULL,r=o.get(fe$1,e.injector);t=mP(i.component,{elementInjector:o,environmentInjector:r,projectableNodes:i.projectableNodes||void 0,bindings:i.bindings||void 0,directives:i.directives||void 0}),e.attachView(t.hostView),this.setDisposeFn(()=>{e.viewCount>0&&e.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=i,t}attachTemplatePortal(i){let t=i.viewContainerRef,e=t.createEmbeddedView(i.templateRef,i.context,{injector:i.injector});return e.rootNodes.forEach(o=>this.outletElement.appendChild(o)),e.detectChanges(),this.setDisposeFn(()=>{let o=t.indexOf(e);o!==-1&&t.remove(o)}),this._attachedPortal=i,e}attachDomPortal=i=>{let t=i.element;t.parentNode;let e=this.outletElement.ownerDocument.createComment(`dom-portal`);t.parentNode.insertBefore(e,t),this.outletElement.appendChild(t),this._attachedPortal=i,super.setDisposeFn(()=>{e.parentNode&&e.parentNode.replaceChild(t,e)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(i){return i.hostView.rootNodes[0]}};var Q=(()=>{class n extends H{_moduleRef=b(yn,{optional:!0});_document=b(No$1);_viewContainerRef=b(gi$2);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new Pe$2;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let e=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,o=e.createComponent(t.component,{index:e.length,injector:t.injector||e.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0});return e!==this._viewContainerRef&&this._insertContent(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=t,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(t){t.setAttachedHost(this);let e=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=e,this.attached.emit(e),e}attachDomPortal=t=>{let e=t.element;e.parentNode;let o=this._document.createComment(`dom-portal`);t.setAttachedHost(this),e.parentNode.insertBefore(o,e),this._insertContent(e),this._attachedPortal=t,super.setDisposeFn(()=>o.parentNode?.replaceChild(e,o))};_insertContent(t){let e=this._viewContainerRef.element.nativeElement;e.nodeType===e.ELEMENT_NODE?e.appendChild(t):e.parentNode?.insertBefore(t,e)}static ɵfac=(()=>{let t;return function(o){return(t||(t=ym(n)))(o||n)}})();static ɵdir=xE({type:n,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[tp]})}return n})();var de$1=cg();function J$1(n){return new yt$1(n.get(ce$1),n.get(No$1))}var yt$1=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(i,t){this._viewportRuler=i,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let i=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=i.style.left||``,this._previousHTMLStyles.top=i.style.top||``,i.style.left=Eg(-this._previousScrollPosition.left),i.style.top=Eg(-this._previousScrollPosition.top),i.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let i=this._document.documentElement,t=this._document.body,e=i.style,o=t.style,r=e.scrollBehavior||``,a=o.scrollBehavior||``;this._isEnabled=!1,e.left=this._previousHTMLStyles.left,e.top=this._previousHTMLStyles.top,i.classList.remove(`cdk-global-scrollblock`),de$1&&(e.scrollBehavior=o.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),de$1&&(e.scrollBehavior=r,o.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let t=this._document.documentElement,e=this._viewportRuler.getViewportSize();return t.scrollHeight>e.height||t.scrollWidth>e.width}};var bt=class{enable(){}disable(){}attach(){}};var Y=class{positionStrategy;scrollStrategy=new bt;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(i){if(i){let t=Object.keys(i);for(let e of t)i[e]!==void 0&&(this[e]=i[e])}}};var fe=(()=>{class n{_attachedOverlays=[];_document=b(No$1);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let e=this._attachedOverlays.indexOf(t);e>-1&&this._attachedOverlays.splice(e,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,e,o){return o.observers.length<1?!1:t.eventPredicate?t.eventPredicate(e):!0}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var ge=(()=>{class n extends fe{_ngZone=b(Ne$2);_renderer=b(ar$1).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let e=this._attachedOverlays;for(let o=e.length-1;o>-1;o--){let r=e[o];if(this.canReceiveEvent(r,t,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(t));break}}};static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var me=(()=>{class n extends fe{_platform=b(H$1);_ngZone=b(Ne$2);_renderer=b(ar$1).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let e=this._document.body,o={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(e,`pointerdown`,this._pointerDownListener,o),r.listen(e,`click`,this._clickListener,o),r.listen(e,`auxclick`,this._clickListener,o),r.listen(e,`contextmenu`,this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=e.style.cursor,e.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=ge$1(t)};_clickListener=t=>{let e=ge$1(t),o=t.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:e;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let a=r.length-1;a>-1;a--){let l=r[a],c=l._outsidePointerEvents;if(!(!l.hasAttached()||!this.canReceiveEvent(l,t,c))){if(he(l.overlayElement,e)||he(l.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>c.next(t)):c.next(t)}}};static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();function he(n,i){let t=typeof ShadowRoot<`u`&&ShadowRoot,e=i;for(;e;){if(e===n)return!0;e=t&&e instanceof ShadowRoot?e.host:e.parentNode}return!1}var _e$1=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵcmp=TE({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(e,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return n})();var Wt$1=(()=>{class n{_platform=b(H$1);_containerElement;_document=b(No$1);_styleLoader=b(Re$2);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=`cdk-overlay-container`;if(this._platform.isBrowser||fg()){let o=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let r=0;r<o.length;r++)o[r].remove()}let e=this._document.createElement(`div`);e.classList.add(t),fg()?e.setAttribute(`platform`,`test`):this._platform.isBrowser||e.setAttribute(`platform`,`server`),this._document.body.appendChild(e),this._containerElement=e}_loadStyles(){this._styleLoader.load(_e$1)}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var zt$1=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(i,t,e,o){this._renderer=t,this._ngZone=e,this.element=i.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=t.listen(this.element,`click`,o)}detach(){this._ngZone.runOutsideAngular(()=>{let i=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(i,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),i.style.pointerEvents=`none`,i.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function ve(n){return n&&n.nodeType===1}var Nt=Mo$1([]);var X$1=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new Y$1;_attachments=new Y$1;_detachments=new Y$1;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new Y$1;_outsidePointerEvents=new Y$1;_afterNextRenderRef;constructor(i,t,e,o,r,a,l,c,v,h=!1,u,w){this._portalOutlet=i,this._host=t,this._pane=e,this._config=o,this._ngZone=r,this._keyboardDispatcher=a,this._document=l,this._location=c,this._outsideClickDispatcher=v,this._animationsDisabled=h,this._injector=u,this._renderer=w,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(i){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(i);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),$p(()=>{Nt.update(e=>e.includes(this)?e:[...e,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Sy(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation===`pop-state`){let e=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>e.unsubscribe()}else this._config.disposeOnNavigation===`url-change`&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof t?.onDestroy==`function`&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let i=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),$p(()=>{Nt.update(t=>t.filter(e=>e!==this))}),i}dispose(){if(this._disposed)return;let i=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,i&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,$p(()=>{Nt.update(t=>t.filter(e=>e!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(i){i!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=i,this.hasAttached()&&(i.attach(this),this.updatePosition()))}updateSize(i){this._config=G(G({},this._config),i),this._updateElementSize()}setDirection(i){this._config=q$1(G({},this._config),{direction:i}),this._updateElementDirection()}addPanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!0)}removePanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!1)}getDirection(){let i=this._config.direction;return i?typeof i==`string`?i:i.value:`ltr`}updateScrollStrategy(i){i!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=i,this.hasAttached()&&(i.attach(this),i.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let i=this._pane.style;i.width=Eg(this._config.width),i.height=Eg(this._config.height),i.minWidth=Eg(this._config.minWidth),i.minHeight=Eg(this._config.minHeight),i.maxWidth=Eg(this._config.maxWidth),i.maxHeight=Eg(this._config.maxHeight)}_togglePointerEvents(i){this._pane.style.pointerEvents=i?``:`none`}_attachHost(){if(!this._host.parentElement){let i=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;ve(i)?i.after(this._host):i?.type===`parent`?i.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(i){}}_attachBackdrop(){let i=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new zt$1(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(i))}):this._backdropRef.element.classList.add(i)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(i,t,e){let o=Lh(t||[]).filter(r=>!!r);o.length&&(e?i.classList.add(...o):i.classList.remove(...o))}_detachContentWhenEmpty(){let i=!1;try{this._detachContentAfterRenderRef=Sy(()=>{i=!0,this._detachContent()},{injector:this._injector})}catch(t){if(i)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let i=this._scrollStrategy;i?.disable(),i?.detach?.()}};var ue$1=`cdk-global-overlay-wrapper`;function tt$1(n){return new Ct}var Ct=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(i){let t=i.getConfig();this._overlayRef=i,this._width&&!t.width&&i.updateSize({width:this._width}),this._height&&!t.height&&i.updateSize({height:this._height}),i.hostElement.classList.add(ue$1),this._isDisposed=!1}top(i=``){return this._bottomOffset=``,this._topOffset=i,this._alignItems=`flex-start`,this}left(i=``){return this._xOffset=i,this._xPosition=`left`,this}bottom(i=``){return this._topOffset=``,this._bottomOffset=i,this._alignItems=`flex-end`,this}right(i=``){return this._xOffset=i,this._xPosition=`right`,this}start(i=``){return this._xOffset=i,this._xPosition=`start`,this}end(i=``){return this._xOffset=i,this._xPosition=`end`,this}width(i=``){return this._overlayRef?this._overlayRef.updateSize({width:i}):this._width=i,this}height(i=``){return this._overlayRef?this._overlayRef.updateSize({height:i}):this._height=i,this}centerHorizontally(i=``){return this.left(i),this._xPosition=`center`,this}centerVertically(i=``){return this.top(i),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let i=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,{width:o,height:r,maxWidth:a,maxHeight:l}=this._overlayRef.getConfig(),c=(o===`100%`||o===`100vw`)&&(!a||a===`100%`||a===`100vw`),v=(r===`100%`||r===`100vh`)&&(!l||l===`100%`||l===`100vh`),h=this._xPosition,u=this._xOffset,w=this._overlayRef.getConfig().direction===`rtl`,it=``,nt=``,x=``;c?x=`flex-start`:h===`center`?(x=`center`,w?nt=u:it=u):w?h===`left`||h===`end`?(x=`flex-end`,it=u):(h===`right`||h===`start`)&&(x=`flex-start`,nt=u):h===`left`||h===`start`?(x=`flex-start`,it=u):(h===`right`||h===`end`)&&(x=`flex-end`,nt=u),i.position=this._cssPosition,i.marginLeft=c?`0`:it,i.marginTop=v?`0`:this._topOffset,i.marginBottom=this._bottomOffset,i.marginRight=c?`0`:nt,t.justifyContent=x,t.alignItems=v?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let i=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,e=t.style;t.classList.remove(ue$1),e.justifyContent=e.alignItems=i.marginTop=i.marginBottom=i.marginLeft=i.marginRight=i.position=``,this._overlayRef=null,this._isDisposed=!0}};var ye=new R(`OVERLAY_DEFAULT_CONFIG`);function jt$1(n,i){n.get(Re$2).load(_e$1);let t=n.get(Wt$1),e=n.get(No$1),o=n.get(ze$2),r=n.get(mi$2),a=n.get($i$1),l=n.get(wa$2,null,{optional:!0})||n.get(ar$1).createRenderer(null,null),c=new Y(i),v=n.get(ye,null,{optional:!0})?.usePopover??!0;c.direction=c.direction||a.value,!e.body||!(`showPopover`in e.body)?c.usePopover=!1:c.usePopover=i?.usePopover??v;let h=e.createElement(`div`),u=e.createElement(`div`);h.id=o.getId(`cdk-overlay-`),h.classList.add(`cdk-overlay-pane`),u.appendChild(h),c.usePopover&&(u.setAttribute(`popover`,`manual`),u.classList.add(`cdk-overlay-popover`));let w=c.usePopover?c.positionStrategy?.getPopoverInsertionPoint?.():null;return ve(w)?w.after(u):w?.type===`parent`?w.element.appendChild(u):t.getContainerElement().appendChild(u),new X$1(new vt$1(h,r,n),u,h,c,n.get(Ne$2),n.get(ge),e,n.get(zo$1),n.get(me),i?.disableAnimations??n.get(kg,null,{optional:!0})===`NoopAnimations`,n.get(fe$1),l)}var D$1=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var Yt$1=(()=>{class n extends H{_elementRef=b(pr$1);_focusTrapFactory=b(Jh);_config;_interactivityChecker=b(Sd);_ngZone=b(Ne$2);_focusMonitor=b(Yi$1);_renderer=b(wa$2);_changeDetectorRef=b(dP);_injector=b(ne$1);_platform=b(H$1);_document=b(No$1);_portalOutlet;_focusTrapped=new Y$1;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=b(D$1,{optional:!0})||new D$1,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(t){this._ariaLabelledByQueue.push(t),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(t){let e=this._ariaLabelledByQueue.indexOf(t);e>-1&&(this._ariaLabelledByQueue.splice(e,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._contentAttached(),e}attachTemplatePortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._contentAttached(),e}attachDomPortal=t=>{this._portalOutlet.hasAttached();let e=this._portalOutlet.attachDomPortal(t);return this._contentAttached(),e};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(t,e){this._interactivityChecker.isFocusable(t)||(t.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let o=()=>{r(),a(),t.removeAttribute(`tabindex`)},r=this._renderer.listen(t,`blur`,o),a=this._renderer.listen(t,`mousedown`,o)})),t.focus(e)}_focusByCssSelector(t,e){let o=this._elementRef.nativeElement.querySelector(t);o&&this._forceFocus(o,e)}_trapFocus(t){this._isDestroyed||Sy(()=>{let e=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case`dialog`:this._containsFocus()||e.focus(t);break;case!0:case`first-tabbable`:this._focusTrap?.focusInitialElement(t)||this._focusDialogContainer(t);break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`,t);break;default:this._focusByCssSelector(this._config.autoFocus,t)}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let t=this._config.restoreFocus,e=null;if(typeof t==`string`?e=this._document.querySelector(t):typeof t==`boolean`?e=t?this._elementFocusedBeforeDialogWasOpened:null:t&&(e=t),this._config.restoreFocus&&e&&typeof e.focus==`function`){let o=vd(),r=this._elementRef.nativeElement;(!o||o===this._document.body||o===r||r.contains(o))&&(this._focusMonitor?(this._focusMonitor.focusVia(e,this._closeInteractionType),this._closeInteractionType=null):e.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(t){this._elementRef.nativeElement.focus?.(t)}_containsFocus(){let t=this._elementRef.nativeElement,e=vd();return t===e||t.contains(e)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=vd()))}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){function t(e,o){}return TE({type:n,selectors:[[`cdk-dialog-container`]],viewQuery:function(o,r){if(o&1&&Ep(Q,7),o&2){let a;gI(a=mI())&&(r._portalOutlet=a.first)}},hostAttrs:[`tabindex`,`-1`,1,`cdk-dialog-container`],hostVars:6,hostBindings:function(o,r){o&2&&ap(`id`,r._config.id||null)(`role`,r._config.role)(`aria-modal`,r._config.ariaModal)(`aria-labelledby`,r._config.ariaLabel?null:r._ariaLabelledByQueue[0])(`aria-label`,r._config.ariaLabel)(`aria-describedby`,r._config.ariaDescribedBy||null)},features:[tp],decls:1,vars:0,consts:[[`cdkPortalOutlet`,``]],template:function(o,r){o&1&&rp(0,t,0,0,`ng-template`,0)},dependencies:[Q],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var F$1=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new Y$1;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(i,t){this.overlayRef=i,this.config=t,this.disableClose=t.disableClose,this.backdropClick=i.backdropClick(),this.keydownEvents=i.keydownEvents(),this.outsidePointerEvents=i.outsidePointerEvents(),this.id=t.id,this.keydownEvents.subscribe(e=>{e.keyCode===27&&!this.disableClose&&!eg(e)&&(e.preventDefault(),this.close(void 0,{focusOrigin:`keyboard`}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:`mouse`}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=i.detachments().subscribe(()=>{t.closeOnOverlayDetachments!==!1&&this.close()})}close(i,t){if(this._canClose(i)){let e=this.closed;this.containerInstance._closeInteractionType=t?.focusOrigin||`program`,this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),e.next(i),e.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(i=``,t=``){return this.overlayRef.updateSize({width:i,height:t}),this}addPanelClass(i){return this.overlayRef.addPanelClass(i),this}removePanelClass(i){return this.overlayRef.removePanelClass(i),this}_canClose(i){let t=this.config;return!!this.containerInstance&&(!t.closePredicate||t.closePredicate(i,t,this.componentInstance))}};var Ie=new R(`DialogScrollStrategy`,{providedIn:`root`,factory:()=>{let n=b(ne$1);return()=>J$1(n)}});var Ve=new R(`DialogData`);var Be=new R(`DefaultDialogConfig`);function Le$1(n){let i=Mo$1(n),t=new Pe$2;return{valueSignal:i,get value(){return i()},change:t,ngOnDestroy(){t.complete()}}}var we$1=(()=>{class n{_injector=b(ne$1);_defaultOptions=b(Be,{optional:!0});_parentDialog=b(n,{optional:!0,skipSelf:!0});_overlayContainer=b(Wt$1);_idGenerator=b(ze$2);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new Y$1;_afterOpenedAtThisLevel=new Y$1;_ariaHiddenElements=/* @__PURE__ */ new Map;_scrollStrategy=b(Ie);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=Ph(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Kh(void 0)));open(t,e){let o=this._defaultOptions||new D$1;e=G(G({},o),e),e.id=e.id||this._idGenerator.getId(`cdk-dialog-`),e.id&&this.getDialogById(e.id);let r=this._getOverlayConfig(e),a=jt$1(this._injector,r),l=new F$1(a,e),c=this._attachContainer(a,l,e);if(l.containerInstance=c,!this.openDialogs.length){let v=this._overlayContainer.getContainerElement();c._focusTrapped?c._focusTrapped.pipe(Vi$2(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(v)}):this._hideNonDialogContentFromAssistiveTechnology(v)}return this._attachDialogContent(t,l,c,e),this.openDialogs.push(l),l.closed.subscribe(()=>this._removeOpenDialog(l,!0)),this.afterOpened.next(l),l}closeAll(){Ht$1(this.openDialogs,t=>t.close())}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){Ht$1(this._openDialogsAtThisLevel,t=>{t.config.closeOnDestroy===!1&&this._removeOpenDialog(t,!1)}),Ht$1(this._openDialogsAtThisLevel,t=>t.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(t){let e=new Y({positionStrategy:t.positionStrategy||tt$1().centerHorizontally().centerVertically(),scrollStrategy:t.scrollStrategy||this._scrollStrategy(),panelClass:t.panelClass,hasBackdrop:t.hasBackdrop,direction:t.direction,minWidth:t.minWidth,minHeight:t.minHeight,maxWidth:t.maxWidth,maxHeight:t.maxHeight,width:t.width,height:t.height,disposeOnNavigation:t.closeOnNavigation,disableAnimations:t.disableAnimations});return t.backdropClass&&(e.backdropClass=t.backdropClass),e}_attachContainer(t,e,o){let r=o.injector||o.viewContainerRef?.injector,a=[{provide:D$1,useValue:o},{provide:F$1,useValue:e},{provide:X$1,useValue:t}],l;o.container?typeof o.container==`function`?l=o.container:(l=o.container.type,a.push(...o.container.providers(o))):l=Yt$1;let c=new W$1(l,o.viewContainerRef,ne$1.create({parent:r||this._injector,providers:a}));return t.attach(c).instance}_attachDialogContent(t,e,o,r){if(t instanceof sr$1){let a=this._createInjector(r,e,o,void 0),l={$implicit:r.data,dialogRef:e};r.templateContext&&(l=G(G({},l),typeof r.templateContext==`function`?r.templateContext():r.templateContext)),o.attachTemplatePortal(new j(t,null,l,a))}else{let a=this._createInjector(r,e,o,this._injector),l=o.attachComponentPortal(new W$1(t,r.viewContainerRef,a,null,r.bindings));e.componentRef=l,e.componentInstance=l.instance}}_createInjector(t,e,o,r){let a=t.injector||t.viewContainerRef?.injector,l=[{provide:Ve,useValue:t.data},{provide:F$1,useValue:e}];return t.providers&&(typeof t.providers==`function`?l.push(...t.providers(e,t,o)):l.push(...t.providers)),t.direction&&(!a||!a.get($i$1,null,{optional:!0}))&&l.push({provide:$i$1,useValue:Le$1(t.direction)}),ne$1.create({parent:a||r,providers:l})}_removeOpenDialog(t,e){let o=this.openDialogs.indexOf(t);o>-1&&(this.openDialogs.splice(o,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((r,a)=>{r?a.setAttribute(`aria-hidden`,r):a.removeAttribute(`aria-hidden`)}),this._ariaHiddenElements.clear(),e&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(t){if(t.parentElement){let e=t.parentElement.children;for(let o=e.length-1;o>-1;o--){let r=e[o];r!==t&&r.nodeName!==`SCRIPT`&&r.nodeName!==`STYLE`&&!r.hasAttribute(`aria-live`)&&!r.hasAttribute(`popover`)&&(this._ariaHiddenElements.set(r,r.getAttribute(`aria-hidden`)),r.setAttribute(`aria-hidden`,`true`))}}}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();function Ht$1(n,i){let t=n.length;for(;t--;)i(n[t])}var kt$1=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var Xt$1=`mdc-dialog--open`;var ke$1=`mdc-dialog--opening`;var Se=`mdc-dialog--closing`;var Ne$1=150;var ze$1=75;var We=(()=>{class n extends Yt$1{_animationStateChanged=new Pe$2;_animationsEnabled=!Ue$1();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?De$1(this._config.enterAnimationDuration)??Ne$1:0;_exitAnimationDuration=this._animationsEnabled?De$1(this._config.exitAnimationDuration)??ze$1:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Oe$1,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(ke$1,Xt$1)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Xt$1),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(Xt$1),this._animationsEnabled?(this._hostElement.style.setProperty(Oe$1,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Se)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(t){this._actionSectionCount+=t,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(ke$1,Se)}_waitForAnimationToComplete(t,e){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(e,t)}_requestAnimationFrame(t){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(t):t()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(t){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:t})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(t){let e=super.attachComponentPortal(t);return e.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),e}static ɵfac=(()=>{let t;return function(o){return(t||(t=ym(n)))(o||n)}})();static ɵcmp=(function(){function t(e,o){}return TE({type:n,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(o,r){o&2&&(pp(`id`,r._config.id),ap(`aria-modal`,r._config.ariaModal)(`role`,r._config.role)(`aria-labelledby`,r._config.ariaLabel?null:r._ariaLabelledByQueue[0])(`aria-label`,r._config.ariaLabel)(`aria-describedby`,r._config.ariaDescribedBy||null),Tp(`_mat-animation-noopable`,!r._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,r._actionSectionCount>0))},features:[tp],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(o,r){o&1&&(ri$2(0,`div`,0)(1,`div`,1),rp(2,t,0,0,`ng-template`,2),Ic$1()())},dependencies:[Q],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var Oe$1=`--mat-dialog-transition-duration`;function De$1(n){return n==null?null:typeof n==`number`?n:n.endsWith(`ms`)?ba$1(n.substring(0,n.length-2)):n.endsWith(`s`)?ba$1(n.substring(0,n.length-1))*1e3:n===`0`?0:null}var wt=(function(n){return n[n.OPEN=0]=`OPEN`,n[n.CLOSING=1]=`CLOSING`,n[n.CLOSED=2]=`CLOSED`,n})(wt||{});var et$1=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new Nn$1(1);_beforeClosed=new Nn$1(1);_result;_closeFallbackTimeout;_state=wt.OPEN;_closeInteractionType;constructor(i,t,e){this._ref=i,this._config=t,this._containerInstance=e,this.disableClose=t.disableClose,this.id=i.id,i.addPanelClass(`mat-mdc-dialog-panel`),e._animationStateChanged.pipe(An$2(o=>o.state===`opened`),Vi$2(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),e._animationStateChanged.pipe(An$2(o=>o.state===`closed`),Vi$2(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),i.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),jh(this.backdropClick(),this.keydownEvents().pipe(An$2(o=>o.keyCode===27&&!this.disableClose&&!eg(o)))).subscribe(o=>{this.disableClose||(o.preventDefault(),xe$1(this,o.type===`keydown`?`keyboard`:`mouse`))})}close(i){let t=this._config.closePredicate;t&&!t(i,this._config,this.componentInstance)||(this._result=i,this._containerInstance._animationStateChanged.pipe(An$2(e=>e.state===`closing`),Vi$2(1)).subscribe(e=>{this._beforeClosed.next(i),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),e.totalTime+100)}),this._state=wt.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(i){let t=this._ref.config.positionStrategy;return i&&(i.left||i.right)?i.left?t.left(i.left):t.right(i.right):t.centerHorizontally(),i&&(i.top||i.bottom)?i.top?t.top(i.top):t.bottom(i.bottom):t.centerVertically(),this._ref.updatePosition(),this}updateSize(i=``,t=``){return this._ref.updateSize(i,t),this}addPanelClass(i){return this._ref.addPanelClass(i),this}removePanelClass(i){return this._ref.removePanelClass(i),this}getState(){return this._state}_finishDialogClose(){this._state=wt.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function xe$1(n,i,t){return n._closeInteractionType=i,n.close(t)}var je$1=new R(`MatMdcDialogData`);var He=new R(`mat-mdc-dialog-default-options`);var Ye=new R(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=b(ne$1);return()=>J$1(n)}});var Re$1=(()=>{class n{_defaultOptions=b(He,{optional:!0});_scrollStrategy=b(Ye);_parentDialog=b(n,{optional:!0,skipSelf:!0});_idGenerator=b(ze$2);_injector=b(ne$1);_dialog=b(we$1);_animationsDisabled=Ue$1();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new Y$1;_afterOpenedAtThisLevel=new Y$1;dialogConfigClass=kt$1;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Ph(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Kh(void 0)));constructor(){this._dialogRefConstructor=et$1,this._dialogContainerType=We,this._dialogDataToken=je$1}open(t,e){let o;e=G(G({},this._defaultOptions||new kt$1),e),e.id=e.id||this._idGenerator.getId(`mat-mdc-dialog-`),e.scrollStrategy=e.scrollStrategy||this._scrollStrategy();let r=this._dialog.open(t,q$1(G({},e),{positionStrategy:tt$1(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||e.enterAnimationDuration?.toLocaleString()===`0`||e.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:e},{provide:D$1,useValue:e}]},templateContext:()=>({dialogRef:o}),providers:(a,l,c)=>(o=new this._dialogRefConstructor(a,e,c),o.updatePosition(e?.position),[{provide:this._dialogContainerType,useValue:c},{provide:this._dialogDataToken,useValue:l.data},{provide:this._dialogRefConstructor,useValue:o},{provide:F$1,useValue:null}])}));return o.componentRef=r.componentRef,o.componentInstance=r.componentInstance,this.openDialogs.push(o),this.afterOpened.next(o),o.afterClosed().subscribe(()=>{let a=this.openDialogs.indexOf(o);a>-1&&(this.openDialogs.splice(a,1),this.openDialogs.length||this._getAfterAllClosed().next())}),o}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(t){let e=t.length;for(;e--;)t[e].close()}static ɵfac=function(e){return new(e||n)};static ɵprov=fr$1({token:n,factory:n.ɵfac})}return n})();var uo=(()=>{class n{dialogRef=b(et$1,{optional:!0});_elementRef=b(pr$1);_dialog=b(Re$1);ariaLabel;type=`button`;dialogResult;_matDialogClose;ngOnInit(){this.dialogRef||(this.dialogRef=Ee$1(this._elementRef,this._dialog.openDialogs))}ngOnChanges(t){let e=t._matDialogClose;e&&(this.dialogResult=e.currentValue)}_onButtonClick(t){this._elementRef.nativeElement.getAttribute(`aria-disabled`)!==`true`&&xe$1(this.dialogRef,t.screenX===0&&t.screenY===0?`keyboard`:`mouse`,this.dialogResult)}static ɵfac=function(e){return new(e||n)};static ɵdir=xE({type:n,selectors:[[``,`mat-dialog-close`,``],[``,`matDialogClose`,``]],hostVars:2,hostBindings:function(e,o){e&1&&gp(`click`,function(a){return o._onButtonClick(a)}),e&2&&ap(`aria-label`,o.ariaLabel||null)(`type`,o.type)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],type:`type`,dialogResult:[0,`mat-dialog-close`,`dialogResult`],_matDialogClose:[0,`matDialogClose`,`_matDialogClose`]},exportAs:[`matDialogClose`],features:[Jg]})}return n})();var Xe=(()=>{class n{_dialogRef=b(et$1,{optional:!0});_elementRef=b(pr$1);_dialog=b(Re$1);ngOnInit(){this._dialogRef||(this._dialogRef=Ee$1(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(e){return new(e||n)};static ɵdir=xE({type:n})}return n})();var po$1=(()=>{class n extends Xe{id=b(ze$2).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let t;return function(o){return(t||(t=ym(n)))(o||n)}})();static ɵdir=xE({type:n,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(e,o){e&2&&pp(`id`,o.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[tp]})}return n})();var fo$1=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵdir=xE({type:n,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[kE([le$1])]})}return n})();function Ee$1(n,i){let t=n.nativeElement.parentElement;for(;t&&!t.classList.contains(`mat-mdc-dialog-container`);)t=t.parentElement;return t?i.find(e=>e.id===t.id):null}var p=`primary`;var pt=Symbol(`RouteTitle`);var Nn=class{params;constructor(r){this.params=r||{}}has(r){return Object.hasOwn(this.params,r)}get(r){if(this.has(r)){let e=this.params[r];return Array.isArray(e)?e[0]:e}return null}getAll(r){if(this.has(r)){let e=this.params[r];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function be(t){return new Nn(t)}function _n(t,r,e){for(let n=0;n<t.length;n++){let i=t[n],o=r[n];if(i[0]===`:`)e[i.substring(1)]=o;else if(i!==o.path)return!1}return!0}function si(t,r,e){let n=e.path.split(`/`),i=n.indexOf(`**`);if(i===-1){if(n.length>t.length||e.pathMatch===`full`&&(r.hasChildren()||n.length<t.length))return null;let s={},l=t.slice(0,n.length);return _n(n,l,s)?{consumed:l,posParams:s}:null}if(i!==n.lastIndexOf(`**`))return null;let o=n.slice(0,i),a=n.slice(i+1);if(o.length+a.length>t.length||e.pathMatch===`full`&&r.hasChildren()&&e.path!==`**`)return null;let c={};return!_n(o,t.slice(0,o.length),c)||!_n(a,t.slice(t.length-a.length),c)?null:{consumed:t,posParams:c}}function zt(t){return new Promise((r,e)=>{t.pipe(qh()).subscribe({next:n=>r(n),error:n=>e(n)})})}function ho(t,r){if(t.length!==r.length)return!1;for(let e=0;e<t.length;++e)if(!J(t[e],r[e]))return!1;return!0}function J(t,r){let e=t?On(t):void 0,n=r?On(r):void 0;if(!e||!n||e.length!=n.length)return!1;let i;for(let o=0;o<e.length;o++)if(i=e[o],!ci(t[i],r[i]))return!1;return!0}function On(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function ci(t,r){if(Array.isArray(t)&&Array.isArray(r)){if(t.length!==r.length)return!1;let e=[...t].sort(),n=[...r].sort();return e.every((i,o)=>n[o]===i)}else return t===r}function po(t){return t.length>0?t[t.length-1]:null}function ft(t){return _h(t)?t:mc$1(t)?Te$3(Promise.resolve(t)):Ch(t)}function li(t){return _h(t)?zt(t):Promise.resolve(t)}var fo={exact:di,subset:hi};var ui={exact:go,subset:mo,ignored:()=>!0};var Vn={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var De={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function Wn(t,r,e){let n=t instanceof D?t:r.parseUrl(t);return tD(()=>Ft(r.lastSuccessfulNavigation()?.finalUrl??new D,n,e))}function Ft(t,r,e){let n=G(G({},De),e||{});return fo[n.paths](t.root,r.root,n.matrixParams)&&ui[n.queryParams](t.queryParams,r.queryParams)&&!(n.fragment===`exact`&&t.fragment!==r.fragment)}function go(t,r){return J(t,r)}function di(t,r,e){if(!Re(t.segments,r.segments)||!kt(t.segments,r.segments,e)||t.numberOfChildren!==r.numberOfChildren)return!1;for(let n in r.children)if(!t.children[n]||!di(t.children[n],r.children[n],e))return!1;return!0}function mo(t,r){return Object.keys(r).length<=Object.keys(t).length&&Object.keys(r).every(e=>ci(t[e],r[e]))}function hi(t,r,e){return pi(t,r,r.segments,e)}function pi(t,r,e,n){if(t.segments.length>e.length){let i=t.segments.slice(0,e.length);return!(!Re(i,e)||r.hasChildren()||!kt(i,e,n))}else if(t.segments.length===e.length){if(!Re(t.segments,e)||!kt(t.segments,e,n))return!1;for(let i in r.children)if(!t.children[i]||!hi(t.children[i],r.children[i],n))return!1;return!0}else{let i=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!Re(t.segments,i)||!kt(t.segments,i,n)||!t.children[p]?!1:pi(t.children[p],r,o,n)}}function kt(t,r,e){return r.every((n,i)=>ui[e](t[i].parameters,n.parameters))}var D=class{root;queryParams;fragment;_queryParamMap;constructor(r=new v([],{}),e={},n=null){this.root=r,this.queryParams=e,this.fragment=n}get queryParamMap(){return this._queryParamMap??=be(this.queryParams),this._queryParamMap}toString(){return Co.serialize(this)}};var v=class{segments;children;parent=null;constructor(r,e){this.segments=r,this.children=e,Object.values(e).forEach(n=>n.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return jt(this)}};var ce=class{path;parameters;_parameterMap;constructor(r,e){this.path=r,this.parameters=e}get parameterMap(){return this._parameterMap??=be(this.parameters),this._parameterMap}toString(){return gi(this)}};function vo(t,r){return Re(t,r)&&t.every((e,n)=>J(e.parameters,r[n].parameters))}function Re(t,r){return t.length!==r.length?!1:t.every((e,n)=>e.path===r[n].path)}function yo(t,r){let e=[];return Object.entries(t.children).forEach(([n,i])=>{n===p&&(e=e.concat(r(i,n)))}),Object.entries(t.children).forEach(([n,i])=>{n!==p&&(e=e.concat(r(i,n)))}),e}var ke=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:()=>new le})}return t})();var le=class{parse(r){let e=new Pn(r);return new D(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(r){let e=`/${Ae(r.root,!0)}`;So(e)&&(e=`/`);let n=Mo(r.queryParams),i=typeof r.fragment==`string`?`#${bo(r.fragment)}`:``;return`${e}${n}${i}`}};var Xr=`http://fake`;function So(t){try{let r=new URL(t,Xr);return r.origin!==Xr||r.pathname.startsWith(`//`)}catch(r){return!0}}var Co=new le;function jt(t){return t.segments.map(r=>gi(r)).join(`/`)}function Ae(t,r){if(!t.hasChildren())return jt(t);if(r){let e=t.children[p]?Ae(t.children[p],!1):``,n=[];return Object.entries(t.children).forEach(([i,o])=>{i!==p&&n.push(`${i}:${Ae(o,!1)}`)}),n.length>0?`${e}(${n.join(`//`)})`:e}else{if(Object.keys(t.children).length===1&&t.children[p]!=null)return`${jt(t)}/${Ae(t.children[p],!1)}`;let e=yo(t,(n,i)=>i===p?[Ro(Ae(t.children[p],!1))]:[`${i}:${Ae(n,!1)}`]);return`${jt(t)}/(${e.join(`//`)})`}}function Ro(t){return t.replace(mi,r=>r.replace(/:/g,`%3A`))}function fi(t){return encodeURIComponent(t).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function xt(t){return fi(t).replace(/%3B/gi,`;`)}function bo(t){return encodeURI(t)}function Dn(t){return fi(t).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function $t(t){return decodeURIComponent(t)}function ei(t){return $t(t.replace(/\+/g,`%20`))}function gi(t){return`${Dn(t.path)}${wo(t.parameters)}`}function wo(t){return Object.entries(t).map(([r,e])=>`;${Dn(r)}=${Dn(e)}`).join(``)}function Mo(t){let r=Object.entries(t).map(([e,n])=>Array.isArray(n)?n.map(i=>`${xt(e)}=${xt(i)}`).join(`&`):`${xt(e)}=${xt(n)}`).filter(e=>e);return r.length?`?${r.join(`&`)}`:``}var En=1073741824;function qt(t,r,e){Number(r)>=32&&!Object.hasOwn(t,En)&&(t[En]=e,delete t[En]),t[r]=e}var mi=/^[^\/()?;#]+/;function In(t){let r=t.match(mi);return r?r[0]:``}var _o=/^[^\/()?;=#]+/;function Eo(t){let r=t.match(_o);return r?r[0]:``}var Io=/^[^=?&#]+/;function Ao(t){let r=t.match(Io);return r?r[0]:``}var To=/^[^&#]+/;function No(t){let r=t.match(To);return r?r[0]:``}var Pn=class{url;remaining;constructor(r){this.url=r,this.remaining=r}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new v([],{}):new v([],this.parseChildren())}parseQueryParams(){let r={};if(this.consumeOptional(`?`))do this.parseQueryParam(r);while(this.consumeOptional(`&`));return r}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(r=0){if(r>50)throw new T(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let n={};this.peekStartsWith(`/(`)&&(this.capture(`/`),n=this.parseParens(!0,r));let i={};return this.peekStartsWith(`(`)&&(i=this.parseParens(!1,r)),(e.length>0||Object.keys(n).length>0)&&(i[p]=new v(e,n)),i}parseSegment(){let r=In(this.remaining);if(r===``&&this.peekStartsWith(`;`))throw new T(4009,!1);return this.capture(r),new ce($t(r),this.parseMatrixParams())}parseMatrixParams(){let r={};for(;this.consumeOptional(`;`);)this.parseParam(r);return r}parseParam(r){let e=Eo(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let i=In(this.remaining);i&&(n=i,this.capture(n))}qt(r,$t(e),$t(n))}parseQueryParam(r){let e=Ao(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let a=No(this.remaining);a&&(n=a,this.capture(n))}let i=ei(e),o=ei(n);if(Object.hasOwn(r,i)){let a=r[i];Array.isArray(a)||(a=[a],r[i]=a),a.push(o)}else r[i]=o}parseParens(r,e){let n=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let i=In(this.remaining),o=this.remaining[i.length];if(o!==`/`&&o!==`)`&&o!==`;`)throw new T(4010,!1);let a;i.indexOf(`:`)>-1?(a=i.slice(0,i.indexOf(`:`)),this.capture(a),this.capture(`:`)):r&&(a=p);let c=this.parseChildren(e+1),s=Object.keys(c).length===1&&c[p]?c[p]:new v([],c);qt(n,a??p,s),this.consumeOptional(`//`)}return n}peekStartsWith(r){return this.remaining.startsWith(r)}consumeOptional(r){return this.peekStartsWith(r)?(this.remaining=this.remaining.substring(r.length),!0):!1}capture(r){if(!this.consumeOptional(r))throw new T(4011,!1)}};function vi(t){return t.segments.length>0?new v([],{[p]:t}):t}function yi(t){let r=Object.create(null);for(let[n,i]of Object.entries(t.children)){let o=yi(i);if(n===p&&o.segments.length===0&&o.hasChildren())for(let[a,c]of Object.entries(o.children))qt(r,a,c);else(o.segments.length>0||o.hasChildren())&&qt(r,n,o)}return Oo(new v(t.segments,r))}function Oo(t){if(t.numberOfChildren===1&&t.children[p]){let r=t.children[p];return new v(t.segments.concat(r.segments),r.children)}return t}function ue(t){return t instanceof D}function Si(t,r,e=null,n=null,i=new le){return Ri(Ci(t),r,e,n,i)}function Ci(t){let r;function e(o){let a={};for(let s of o.children){let l=e(s);a[s.outlet]=l}let c=new v(o.url,a);return o===t&&(r=c),c}let i=vi(e(t.root));return r??i}function Ri(t,r,e,n,i){let o=t;for(;o.parent;)o=o.parent;if(r.length===0)return An(o,o,o,e,n,i);let a=Do(r);if(a.toRoot())return An(o,o,new v([],{}),e,n,i);let c=Po(a,o,t),s=c.processChildren?tt(c.segmentGroup,c.index,a.commands):wi(c.segmentGroup,c.index,a.commands);return An(o,c.segmentGroup,s,e,n,i)}function Ht(t){return typeof t==`object`&&t!=null&&!t.outlets&&!t.segmentPath}function ot(t){return typeof t==`object`&&t!=null&&t.outlets}function ti(t,r,e){t||=`ɵ`;let n=new D;return n.queryParams={[t]:r},e.parse(e.serialize(n)).queryParams[t]}function An(t,r,e,n,i,o){let a={};for(let[l,d]of Object.entries(n??{}))d!=null&&(a[l]=Array.isArray(d)?d.map(m=>ti(l,m,o)):ti(l,d,o));let c;t===r?c=e:c=bi(t,r,e);return new D(vi(yi(c)),a,i)}function bi(t,r,e){let n=Object.create(null);return Object.entries(t.children).forEach(([i,o])=>{o===r?n[i]=e:n[i]=bi(o,r,e)}),new v(t.segments,n)}var Bt=class{isAbsolute;numberOfDoubleDots;commands;constructor(r,e,n){if(this.isAbsolute=r,this.numberOfDoubleDots=e,this.commands=n,r&&n.length>0&&Ht(n[0]))throw new T(4003,!1);let i=n.find(ot);if(i&&i!==po(n))throw new T(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function Do(t){if(typeof t[0]==`string`&&t.length===1&&t[0]===`/`)return new Bt(!0,0,t);let r=0,e=!1,n=t.reduce((i,o,a)=>{if(typeof o==`object`&&o!=null){if(o.outlets){let c={};return Object.entries(o.outlets).forEach(([s,l])=>{c[s]=typeof l==`string`?l.split(`/`):l}),[...i,{outlets:c}]}if(o.segmentPath)return[...i,o.segmentPath]}return typeof o!=`string`?[...i,o]:a===0?(o.split(`/`).forEach((c,s)=>{s==0&&c===`.`||(s==0&&c===``?e=!0:c===`..`?r++:c!=``&&i.push(c))}),i):[...i,o]},[]);return new Bt(e,r,n)}var Ne=class{segmentGroup;processChildren;index;constructor(r,e,n){this.segmentGroup=r,this.processChildren=e,this.index=n}};function Po(t,r,e){if(t.isAbsolute)return new Ne(r,!0,0);if(!e)return new Ne(r,!1,NaN);if(e.parent===null)return new Ne(e,!0,0);let n=Ht(t.commands[0])?0:1;return Uo(e,e.segments.length-1+n,t.numberOfDoubleDots)}function Uo(t,r,e){let n=t,i=r,o=e;for(;o>i;){if(o-=i,n=n.parent,!n)throw new T(4005,!1);i=n.segments.length}return new Ne(n,!1,i-o)}function xo(t){return ot(t[0])?t[0].outlets:{[p]:t}}function wi(t,r,e){if(t??=new v([],{}),t.segments.length===0&&t.hasChildren())return tt(t,r,e);let n=Lo(t,r,e),i=e.slice(n.commandIndex);if(n.match&&n.pathIndex<t.segments.length){let o=new v(t.segments.slice(0,n.pathIndex),{});return o.children[p]=new v(t.segments.slice(n.pathIndex),t.children),tt(o,0,i)}else return n.match&&i.length===0?new v(t.segments,{}):n.match&&!t.hasChildren()?Un(t,r,e):n.match?tt(t,0,i):Un(t,r,e)}function tt(t,r,e){if(e.length===0)return new v(t.segments,{});{let n=xo(e),i=Object.create(null);if(Object.keys(n).some(o=>o!==p)&&t.children[p]&&t.numberOfChildren===1&&t.children[p].segments.length===0){let o=tt(t.children[p],r,e);return new v(t.segments,o.children)}return Object.entries(n).forEach(([o,a])=>{typeof a==`string`&&(a=[a]),a!==null&&(i[o]=wi(t.children[o],r,a))}),Object.entries(t.children).forEach(([o,a])=>{n[o]===void 0&&(i[o]=a)}),new v(t.segments,i)}}function Lo(t,r,e){let n=0,i=r,o={match:!1,pathIndex:0,commandIndex:0};for(;i<t.segments.length;){if(n>=e.length)return o;let a=t.segments[i],c=e[n];if(ot(c))break;let s=`${c}`,l=n<e.length-1?e[n+1]:null;if(i>0&&s===void 0)break;if(s&&l&&typeof l==`object`&&l.outlets===void 0){if(!ri(s,l,a))return o;n+=2}else{if(!ri(s,{},a))return o;n++}i++}return{match:!0,pathIndex:i,commandIndex:n}}function Un(t,r,e){let n=t.segments.slice(0,r),i=0;for(;i<e.length;){let o=e[i];if(ot(o))return new v(n,ko(o.outlets));if(i===0&&Ht(e[0])){let s=t.segments[r];n.push(new ce(s.path,ni(e[0]))),i++;continue}let a=ot(o)?o.outlets[p]:`${o}`,c=i<e.length-1?e[i+1]:null;a&&c&&Ht(c)?(n.push(new ce(a,ni(c))),i+=2):(n.push(new ce(a,{})),i++)}return new v(n,{})}function ko(t){let r={};return Object.entries(t).forEach(([e,n])=>{typeof n==`string`&&(n=[n]),n!==null&&(r[e]=Un(new v([],{}),0,n))}),r}function ni(t){let r={};return Object.entries(t).forEach(([e,n])=>r[e]=`${n}`),r}function ri(t,r,e){return t==e.path&&J(r,e.parameters)}var Vt=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(r){this.rootInjector=r,this.children=new we(this.rootInjector)}resetChildren(){this.children=new we(this.rootInjector)}};var we=(()=>{class t{rootInjector;contexts=/* @__PURE__ */ new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,n){let i=this.getOrCreateContext(e);i.outlet=n,this.contexts.set(e,i)}onChildOutletDestroyed(e){let n=this.getContext(e);n&&(n.outlet=null,n.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=/* @__PURE__ */ new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let n=this.getContext(e);return n||(n=new Vt(this.rootInjector),this.contexts.set(e,n)),n}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(n){return new(n||t)(_e$2(fe$1))};static ɵprov=se({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Wt=class{_root;constructor(r){this._root=r}get root(){return this._root.value}parent(r){let e=this.pathFromRoot(r);return e.length>1?e[e.length-2]:null}children(r){let e=xn(r,this._root);return e?e.children.map(n=>n.value):[]}firstChild(r){let e=xn(r,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(r){let e=Ln(r,this._root);return e.length<2?[]:e[e.length-2].children.map(i=>i.value).filter(i=>i!==r)}pathFromRoot(r){return Ln(r,this._root).map(e=>e.value)}};function xn(t,r){if(t===r.value)return r;for(let e of r.children){let n=xn(t,e);if(n)return n}return null}function Ln(t,r){if(t===r.value)return[r];for(let e of r.children){let n=Ln(t,e);if(n.length)return n.unshift(r),n}return[]}var O=class{value;children;constructor(r,e){this.value=r,this.children=e}toString(){return`TreeNode(${this.value})`}};function Te(t){let r={};return t&&t.children.forEach(e=>r[e.value.outlet]=e),r}var at=class extends Wt{snapshot;constructor(r,e){super(r),this.snapshot=e,Kn(this,r)}toString(){return this.snapshot.toString()}};function Mi(t,r){let e=jo(t,r),n=new Tn$2([new ce(``,{})]),i=new Tn$2({}),o=new Tn$2({}),s=new ne(n,i,new Tn$2({}),new Tn$2(``),o,p,t,e.root);return s.snapshot=e.root,new at(new O(s,[]),e)}function jo(t,r){return new st(``,new O(new Pe([],{},{},``,{},p,t,null,{},r),[]))}var ne=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(r,e,n,i,o,a,c,s){this.urlSubject=r,this.paramsSubject=e,this.queryParamsSubject=n,this.fragmentSubject=i,this.dataSubject=o,this.outlet=a,this.component=c,this._futureSnapshot=s,this.title=this.dataSubject?.pipe(gt$1(l=>l[pt]))??Ch(void 0),this.url=r,this.params=e,this.queryParams=n,this.fragment=i,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(gt$1(r=>be(r))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(gt$1(r=>be(r))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(r){this._futureSnapshot=r,this.pending?.set(!0)}};var $o=`always`;function Gn(t,r,e){let n,{routeConfig:i}=t;return r!==null&&(e===`always`||i?.path===``||!r.component&&!r.routeConfig?.loadComponent)?n={params:Object.keys(t.params).length===0?r.params:Object.freeze(G(G({},r.params),t.params)),data:Object.freeze(G(G({},r.data),t.data)),resolve:G(G(G(G({},t.data),r.data),i?.data),t._resolvedData)}:n={params:Object.freeze(G({},t.params)),data:Object.freeze(G({},t.data)),resolve:G(G({},t.data),t._resolvedData??{})},i&&Ei(i)&&(n.resolve[pt]=i.title),n}var Pe=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[pt]}constructor(r,e,n,i,o,a,c,s,l,d){this.url=r,this.params=e,this.queryParams=n,this.fragment=i,this.data=o,this.outlet=a,this.component=c,this.routeConfig=s,this._resolve=l,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=be(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=be(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(n=>n.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var st=class extends Wt{url;constructor(r,e){super(e),this.url=r,Kn(this,e)}toString(){return _i(this._root)}};function Kn(t,r){r.value._routerState=t,r.children.forEach(e=>Kn(t,e))}function _i(t){let r=t.children.length>0?` { ${t.children.map(_i).join(`, `)} } `:``;return`${t.value}${r}`}function Tn(t){if(t.snapshot){let r=t.snapshot,e=t._futureSnapshot;t.snapshot=e,J(r.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),r.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),J(r.params,e.params)||t.paramsSubject.next(e.params),ho(r.url,e.url)||t.urlSubject.next(e.url),J(r.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function kn(t,r){let e=J(t.params,r.params)&&vo(t.url,r.url),n=!t.parent!=!r.parent;return e&&!n&&(!t.parent||kn(t.parent,r.parent))}function Ei(t){return typeof t.title==`string`||t.title===null}var Ii=new R(``);var gt=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=p;activateEvents=new Pe$2;deactivateEvents=new Pe$2;attachEvents=new Pe$2;detachEvents=new Pe$2;routerOutletData=sP();parentContexts=b(we);location=b(gi$2);changeDetector=b(dP);inputBinder=b(an,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:n,previousValue:i}=e.name;if(n)return;this.isTrackedInParentContexts(i)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(i)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new T(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new T(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new T(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,n){this.activated=e,this._activatedRoute=n,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,n){if(this.isActivated)throw new T(4013,!1);this._activatedRoute=e;let i=this.location,a=e.snapshot.component,c=this.parentContexts.getOrCreateContext(this.name).children,s=new jn(e,c,i.injector,this.routerOutletData);this.activated=i.createComponent(a,{index:i.length,injector:s,environmentInjector:n}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(n){return new(n||t)};static ɵdir=xE({type:t,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[Jg]})}return t})();var jn=class{route;childContexts;parent;outletData;constructor(r,e,n,i){this.route=r,this.childContexts=e,this.parent=n,this.outletData=i}get(r,e){return r===ne?this.route:r===we?this.childContexts:r===Ii?this.outletData:this.parent.get(r,e)}};var an=new R(``);var Qn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵcmp=TE({type:t,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(n,i){n&1&&lp(0,`router-outlet`)},dependencies:[gt],encapsulation:2,changeDetection:1})}return t})();function Yn(t){let r=t.children&&t.children.map(Yn),e=r?q$1(G({},t),{children:r}):G({},t);return!e.component&&!e.loadComponent&&(r||e.loadChildren)&&e.outlet&&e.outlet!==p&&(e.component=Qn),e}var nt=`imperative`;var _=(function(t){return t[t.NavigationStart=0]=`NavigationStart`,t[t.NavigationEnd=1]=`NavigationEnd`,t[t.NavigationCancel=2]=`NavigationCancel`,t[t.NavigationError=3]=`NavigationError`,t[t.RoutesRecognized=4]=`RoutesRecognized`,t[t.ResolveStart=5]=`ResolveStart`,t[t.ResolveEnd=6]=`ResolveEnd`,t[t.GuardsCheckStart=7]=`GuardsCheckStart`,t[t.GuardsCheckEnd=8]=`GuardsCheckEnd`,t[t.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,t[t.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,t[t.ChildActivationStart=11]=`ChildActivationStart`,t[t.ChildActivationEnd=12]=`ChildActivationEnd`,t[t.ActivationStart=13]=`ActivationStart`,t[t.ActivationEnd=14]=`ActivationEnd`,t[t.Scroll=15]=`Scroll`,t[t.NavigationSkipped=16]=`NavigationSkipped`,t})(_||{});var L=class{id;url;constructor(r,e){this.id=r,this.url=e}};var Me=class extends L{type=_.NavigationStart;navigationTrigger;restoredState;constructor(r,e,n=`imperative`,i=null){super(r,e),this.navigationTrigger=n,this.restoredState=i}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var W=class extends L{urlAfterRedirects;type=_.NavigationEnd;constructor(r,e,n){super(r,e),this.urlAfterRedirects=n}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var A=(function(t){return t[t.Redirect=0]=`Redirect`,t[t.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,t[t.NoDataFromResolver=2]=`NoDataFromResolver`,t[t.GuardRejected=3]=`GuardRejected`,t[t.Aborted=4]=`Aborted`,t})(A||{});var ct=(function(t){return t[t.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,t[t.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,t})(ct||{});var F=class extends L{reason;code;type=_.NavigationCancel;constructor(r,e,n,i){super(r,e),this.reason=n,this.code=i}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function Ai(t){return t instanceof F&&(t.code===A.Redirect||t.code===A.SupersededByNewNavigation)}var re=class extends L{reason;code;type=_.NavigationSkipped;constructor(r,e,n,i){super(r,e),this.reason=n,this.code=i}};var _e=class extends L{error;target;type=_.NavigationError;constructor(r,e,n,i){super(r,e),this.error=n,this.target=i}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var lt=class extends L{urlAfterRedirects;state;type=_.RoutesRecognized;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Gt=class extends L{urlAfterRedirects;state;type=_.GuardsCheckStart;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Kt=class extends L{urlAfterRedirects;state;shouldActivate;type=_.GuardsCheckEnd;constructor(r,e,n,i,o){super(r,e),this.urlAfterRedirects=n,this.state=i,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var Qt=class extends L{urlAfterRedirects;state;type=_.ResolveStart;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Yt=class extends L{urlAfterRedirects;state;type=_.ResolveEnd;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Zt=class{route;type=_.RouteConfigLoadStart;constructor(r){this.route=r}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var Jt=class{route;type=_.RouteConfigLoadEnd;constructor(r){this.route=r}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var Xt=class{snapshot;type=_.ChildActivationStart;constructor(r){this.snapshot=r}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var en=class{snapshot;type=_.ChildActivationEnd;constructor(r){this.snapshot=r}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var tn=class{snapshot;type=_.ActivationStart;constructor(r){this.snapshot=r}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var nn=class{snapshot;type=_.ActivationEnd;constructor(r){this.snapshot=r}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Ue=class{};var ut=class{};var xe=class{url;navigationBehaviorOptions;constructor(r,e){this.url=r,this.navigationBehaviorOptions=e}};function zo(t){return!(t instanceof Ue)&&!(t instanceof xe)&&!(t instanceof ut)}function Fo(t,r,e){let n=/* @__PURE__ */ new Set;return{newlyCreatedRoutes:n,state:new at(dt(t,r._root,e?e._root:void 0,n),r)}}function dt(t,r,e,n){if(e&&t.shouldReuseRoute(r.value,e.value.snapshot)){let i=e.value;i._setPending(r.value);return new O(i,qo(t,r,e,n))}else{if(t.shouldAttach(r.value)){let a=t.retrieve(r.value);if(a!==null){let c=a.route;return c.value._setPending(r.value),c.children=r.children.map(s=>dt(t,s,void 0,n)),c}}let i=Ho(r.value);i._setPending(r.value),n.add(i);return new O(i,r.children.map(a=>dt(t,a,void 0,n)))}}function qo(t,r,e,n){return r.children.map(i=>{for(let o of e.children)if(t.shouldReuseRoute(i.value,o.value.snapshot))return dt(t,i,o,n);return dt(t,i,void 0,n)})}function Ho(t){return new ne(new Tn$2(t.url),new Tn$2(t.params),new Tn$2(t.queryParams),new Tn$2(t.fragment),new Tn$2(t.data),t.outlet,t.component,t)}var de=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(r,e){super(),this.redirectTo=r,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}};var Ti=`ngNavigationCancelingError`;function rt(t,r){let{redirectTo:e,navigationBehaviorOptions:n}=ue(r)?{redirectTo:r,navigationBehaviorOptions:void 0}:r,i=Ni(!1,A.Redirect);return i.url=e,i.navigationBehaviorOptions=n,i}function Ni(t,r){let e=/* @__PURE__ */ new Error(`NavigationCancelingError: ${t||``}`);return e[Ti]=!0,e.cancellationCode=r,e}function Bo(t){return Oi(t)&&ue(t.url)}function Oi(t){return!!t&&t[Ti]}var $n=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(r,e,n,i,o){this.routeReuseStrategy=r,this.futureState=e,this.currState=n,this.forwardEvent=i,this.inputBindingEnabled=o}activate(r){let e=this.futureState._root,n=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,n,r),Tn(this.futureState.root),this.activateChildRoutes(e,n,r)}deactivateChildRoutes(r,e,n){let i=Te(e);r.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,i[a],n),delete i[a]}),Object.values(i).forEach(o=>{this.deactivateRouteAndItsChildren(o,n)})}deactivateRoutes(r,e,n){let i=r.value,o=e?e.value:null;if(i===o)if(i.component){let a=n.getContext(i.outlet);a&&this.deactivateChildRoutes(r,e,a.children)}else this.deactivateChildRoutes(r,e,n);else o&&this.deactivateRouteAndItsChildren(e,n)}deactivateRouteAndItsChildren(r,e){r.value.component&&this.routeReuseStrategy.shouldDetach(r.value.snapshot)?this.detachAndStoreRouteSubtree(r,e):this.deactivateRouteAndOutlet(r,e)}detachAndStoreRouteSubtree(r,e){let n=e.getContext(r.value.outlet),i=n&&r.value.component?n.children:e,o=Te(r);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);if(n&&n.outlet){let a=n.outlet.detach(),c=n.children.contexts;n.resetChildren(),this.routeReuseStrategy.store(r.value.snapshot,{componentRef:a,route:r,contexts:c})}}deactivateRouteAndOutlet(r,e){let n=e.getContext(r.value.outlet),i=n&&r.value.component?n.children:e,o=Te(r);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);n&&(n.outlet&&(n.outlet.deactivate(),n.children.onOutletDeactivated()),n.attachRef=null,n.route=null),r.value._localInjector?.destroy()}activateChildRoutes(r,e,n){let i=Te(e);r.children.forEach(o=>{this.activateRoutes(o,i[o.value.outlet],n),this.forwardEvent(new nn(o.value.snapshot))}),r.children.length&&this.forwardEvent(new en(r.value.snapshot))}activateRoutes(r,e,n){let i=r.value,o=e?e.value:null;if(Tn(i),i===o)if(i.component){let a=n.getOrCreateContext(i.outlet);this.activateChildRoutes(r,e,a.children)}else this.activateChildRoutes(r,e,n);else if(i.component){let a=n.getOrCreateContext(i.outlet);if(this.routeReuseStrategy.shouldAttach(i.snapshot)){let c=this.routeReuseStrategy.retrieve(i.snapshot);this.routeReuseStrategy.store(i.snapshot,null),a.children.onOutletReAttached(c.contexts),a.attachRef=c.componentRef,a.route=c.route.value,a.outlet&&a.outlet.attach(c.componentRef,c.route.value),Tn(c.route.value),this.activateChildRoutes(r,null,a.children)}else a.attachRef=null,a.route=i,a.outlet&&a.outlet.activateWith(i,a.injector),this.activateChildRoutes(r,null,a.children)}else this.activateChildRoutes(r,null,n)}};var rn=class{path;route;constructor(r){this.path=r,this.route=this.path[this.path.length-1]}};var Oe=class{component;route;constructor(r,e){this.component=r,this.route=e}};function Vo(t,r,e){let n=t._root;return et(n,r?r._root:null,e,[n.value])}function Wo(t){let r=t.routeConfig?t.routeConfig.canActivateChild:null;return!r||r.length===0?null:{node:t,guards:r}}function je(t,r){let e=Symbol(),n=r.get(t,e);return n===e?typeof t==`function`&&!rg(t)?t:r.get(t):n}function et(t,r,e,n,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=Te(r);return t.children.forEach(a=>{Go(a,o[a.value.outlet],e,n.concat([a.value]),i),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,c])=>it(c,e.getContext(a),e,i)),i}function Go(t,r,e,n,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=r?r.value:null,c=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let s=Ko(a,o,o.routeConfig.runGuardsAndResolvers);s?i.canActivateChecks.push(new rn(n)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?et(t,r,c?c.children:null,n,i):et(t,r,e,n,i),s&&c&&c.outlet&&c.outlet.isActivated&&i.canDeactivateChecks.push(new Oe(c.outlet.component,a))}else a&&it(r,c,e,i),i.canActivateChecks.push(new rn(n)),o.component?et(t,null,c?c.children:null,n,i):et(t,null,e,n,i);return i}function Ko(t,r,e){if(typeof e==`function`)return po$2(r._environmentInjector,()=>e(t,r));switch(e){case`pathParamsChange`:return!Re(t.url,r.url);case`pathParamsOrQueryParamsChange`:return!Re(t.url,r.url)||!J(t.queryParams,r.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!kn(t,r)||!J(t.queryParams,r.queryParams);default:return!kn(t,r)}}function it(t,r,e,n){let i=Te(t),o=t.value;Object.entries(i).forEach(([a,c])=>{o.component?r?it(c,r.children.getContext(a),r.children,n):it(c,null,null,n):it(c,e?e.getContext(a):null,e,n)}),o.component?r&&r.outlet&&r.outlet.isActivated?n.canDeactivateChecks.push(new Oe(r.outlet.component,o)):n.canDeactivateChecks.push(new Oe(null,o)):n.canDeactivateChecks.push(new Oe(null,o))}function mt(t){return typeof t==`function`}function Qo(t){return typeof t==`boolean`}function Yo(t){return t&&mt(t.canLoad)}function Zo(t){return t&&mt(t.canActivate)}function Jo(t){return t&&mt(t.canActivateChild)}function Xo(t){return t&&mt(t.canDeactivate)}function ea(t){return t&&mt(t.canMatch)}function Di(t){return t instanceof Sn||t?.name===`EmptyError`}var Lt=Symbol(`INITIAL_VALUE`);function Le(){return Jh$1(t=>kh(t.map(r=>r.pipe(Vi$2(1),gl$1(e=>{if(e instanceof de)return Ch(e);throw e}),Kh(Lt)))).pipe(gt$1(r=>{for(let e of r)if(e!==!0){if(e===Lt)return Lt;if(e===!1||ta(e))return e}return!0}),An$2(r=>r!==Lt),Vi$2(1)))}function ta(t){return ue(t)||t instanceof de}function Pi(t){return new w(r=>{if(t.aborted){r.next(),r.complete();return}let e=()=>{r.next(),r.complete()};return t.addEventListener(`abort`,e),()=>t.removeEventListener(`abort`,e)})}function Ui(t){return Xh(Pi(t))}function na(t){return mt$1(r=>{let{targetSnapshot:e,currentSnapshot:n,guards:{canActivateChecks:i,canDeactivateChecks:o}}=r;return o.length===0&&i.length===0?Ch(q$1(G({},r),{guardsResult:!0})):ra(o,e,n).pipe(mt$1(a=>a&&Qo(a)?ia(e,i,t):Ch(a)),gt$1(a=>q$1(G({},r),{guardsResult:a})))})}function ra(t,r,e){return Te$3(t).pipe(mt$1(n=>la(n.component,n.route,e,r)),qh(n=>n!==!0,!0))}function ia(t,r,e){return Te$3(r).pipe(Bh(n=>Kr$1(aa(n.route.parent,e),oa(n.route,e),ca(t,n.path),sa(t,n.route))),qh(n=>n!==!0,!0))}function oa(t,r){return t!==null&&r&&r(new tn(t)),Ch(!0)}function aa(t,r){return t!==null&&r&&r(new Xt(t)),Ch(!0)}function sa(t,r){let e=r.routeConfig?r.routeConfig.canActivate:null;if(!e||e.length===0)return Ch(!0);let n=e.map(i=>Ph(()=>{let o=r._environmentInjector,a=je(i,o);return ft(Zo(a)?a.canActivate(r,t):po$2(o,()=>a(r,t))).pipe(qh())}));return Ch(n).pipe(Le())}function ca(t,r){let e=r[r.length-1],i=r.slice(0,r.length-1).reverse().map(o=>Wo(o)).filter(o=>o!==null).map(o=>Ph(()=>{let a=o.guards.map(c=>{let s=o.node._environmentInjector,l=je(c,s);return ft(Jo(l)?l.canActivateChild(e,t):po$2(s,()=>l(e,t))).pipe(qh())});return Ch(a).pipe(Le())}));return Ch(i).pipe(Le())}function la(t,r,e,n){let i=r&&r.routeConfig?r.routeConfig.canDeactivate:null;if(!i||i.length===0)return Ch(!0);let o=i.map(a=>{let c=r._environmentInjector,s=je(a,c);return Zn(()=>Xo(s)?s.canDeactivate(t,r,e,n):po$2(c,()=>s(t,r,e,n))).pipe(qh())});return Ch(o).pipe(Le())}function ua(t,r,e,n,i){let o=r.canLoad;if(o===void 0||o.length===0)return Ch(!0);let a=o.map(c=>{let s=je(c,t),l=Zn(()=>Yo(s)?s.canLoad(r,e):po$2(t,()=>s(r,e)));return i?l.pipe(Ui(i)):l});return Ch(a).pipe(Le(),xi(n))}function Zn(t){try{return ft(t())}catch(r){return new w(e=>e.error(r))}}function xi(t){return ph(eg$1(r=>{if(typeof r!=`boolean`)throw rt(t,r)}),gt$1(r=>r===!0))}function da(t,r,e,n,i,o){let a=r.canMatch;if(!a||a.length===0)return Ch(!0);let c=a.map(s=>{let l=je(s,t);return Zn(()=>ea(l)?l.canMatch(r,e,i):po$2(t,()=>l(r,e,i))).pipe(Ui(o))});return Ch(c).pipe(Le(),xi(n))}var Z=class t extends Error{name=`NoMatch`;segmentGroup;constructor(r){super(),this.segmentGroup=r||null,Object.setPrototypeOf(this,t.prototype)}};var ht=class t extends Error{urlTree;name=`AbsoluteRedirect`;constructor(r){super(),this.urlTree=r,Object.setPrototypeOf(this,t.prototype)}};function ha(t){throw new T(4e3,!1)}function pa(t){throw Ni(!1,A.GuardRejected)}var zn=class{urlSerializer;urlTree;constructor(r,e){this.urlSerializer=r,this.urlTree=e}lineralizeSegments(r,e){return Ei$2(this,null,function*(){let n=[],i=e.root;for(;;){if(n=n.concat(i.segments),i.numberOfChildren===0)return n;if(i.numberOfChildren>1||!i.children[p])throw ha(`${r.redirectTo}`);i=i.children[p]}})}applyRedirectCommands(r,e,n,i,o){return Ei$2(this,null,function*(){let a=yield fa(e,i,o);if(a instanceof D)throw new ht(a);let c=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),r,n);if(a[0]===`/`)throw new ht(c);return c})}applyRedirectCreateUrlTree(r,e,n,i){return new D(this.createSegmentGroup(r,e.root,n,i),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(r,e){let n={};return Object.entries(r).forEach(([i,o])=>{if(typeof o==`string`&&o[0]===`:`){let c=o.substring(1);n[i]=e[c]}else n[i]=o}),n}createSegmentGroup(r,e,n,i){let o=this.createSegments(r,e.segments,n,i),a=Object.create(null);return Object.entries(e.children).forEach(([c,s])=>{a[c]=this.createSegmentGroup(r,s,n,i)}),new v(o,a)}createSegments(r,e,n,i){return e.map(o=>o.path[0]===`:`?this.findPosParam(r,o,i):this.findOrReturn(o,n))}findPosParam(r,e,n){let i=n[e.path.substring(1)];if(!i)throw new T(4001,!1);return i}findOrReturn(r,e){let n=0;for(let i of e){if(i.path===r.path)return e.splice(n),i;n++}return r}};function fa(t,r,e){if(typeof t==`string`)return Promise.resolve(t);let n=t;return zt(ft(po$2(e,()=>n(r))))}function ga(t,r){return t.providers&&!t._injector&&(t._injector=Kf(t.providers,r,`Route: ${t.path}`)),t._injector??r}function X(t){return t.outlet||p}function ma(t,r){let e=t.filter(n=>X(n)===r);return e.push(...t.filter(n=>X(n)!==r)),e}var Fn={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Li(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function va(t,r,e,n,i,o,a){let c=ki(t,r,e);if(!c.matched)return Ch(c);let s=Li(o(c));return n=ga(r,n),da(n,r,e,i,s,a).pipe(gt$1(l=>l===!0?c:G({},Fn)))}function ki(t,r,e){if(r.path===``)return r.pathMatch===`full`&&(t.hasChildren()||e.length>0)?G({},Fn):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let i=(r.matcher||si)(e,t,r);if(!i)return G({},Fn);let o={};Object.entries(i.posParams??{}).forEach(([c,s])=>{o[c]=s.path});let a=i.consumed.length>0?G(G({},o),i.consumed[i.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:i.consumed,remainingSegments:e.slice(i.consumed.length),parameters:a,positionalParamSegments:i.posParams??{}}}function ii(t,r,e,n){return e.length>0&&Ca(t,e,n)?{segmentGroup:new v(r,Sa(n,new v(e,t.children))),slicedSegments:[]}:e.length===0&&Ra(t,e,n)?{segmentGroup:new v(t.segments,ya(t,e,n,t.children)),slicedSegments:e}:{segmentGroup:new v(t.segments,t.children),slicedSegments:e}}function ya(t,r,e,n){let i={};for(let o of e)if(sn(t,r,o)&&!n[X(o)]){let a=new v([],{});i[X(o)]=a}return G(G({},n),i)}function Sa(t,r){let e={};e[p]=r;for(let n of t)if(n.path===``&&X(n)!==p){let i=new v([],{});e[X(n)]=i}return e}function Ca(t,r,e){return e.some(n=>sn(t,r,n)&&X(n)!==p)}function Ra(t,r,e){return e.some(n=>sn(t,r,n))}function sn(t,r,e){return(t.hasChildren()||r.length>0)&&e.pathMatch===`full`?!1:e.path===``}function ba(t,r,e){return r.length===0&&!t.hasChildren()}var qn=class{};function wa(t,r,e,n,i,o,a,c){return Ei$2(this,null,function*(){return new Hn(t,r,e,n,i,a,o,c).recognize()})}var Ma=31;var Hn=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(r,e,n,i,o,a,c,s){this.injector=r,this.configLoader=e,this.rootComponentType=n,this.config=i,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=c,this.abortSignal=s,this.applyRedirects=new zn(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(G({},this.urlTree.queryParams))}noMatchError(r){return new T(4002,`'${r.segmentGroup}'`)}recognize(){return Ei$2(this,null,function*(){let r=ii(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:n}=yield this.match(r),o=new st(``,new O(n,e)),a=Si(n,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}})}match(r){return Ei$2(this,null,function*(){let e=new Pe([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),p,this.rootComponentType,null,{},this.injector);try{return{children:yield this.processSegmentGroup(this.injector,this.config,r,p,e),rootSnapshot:e}}catch(n){if(n instanceof ht)return this.absoluteRedirectCount++,this.absoluteRedirectCount>Ma&&(this.allowRedirects=!1),this.urlTree=n.urlTree,this.queryParams=Object.freeze(G({},this.urlTree.queryParams)),this.match(n.urlTree.root);throw n instanceof Z?this.noMatchError(n):n}})}processSegmentGroup(r,e,n,i,o){return Ei$2(this,null,function*(){if(n.segments.length===0&&n.hasChildren())return this.processChildren(r,e,n,o);let a=yield this.processSegment(r,e,n,n.segments,i,!0,o);return a instanceof O?[a]:[]})}processChildren(r,e,n,i){return Ei$2(this,null,function*(){let o=[];for(let s of Object.keys(n.children))s===`primary`?o.unshift(s):o.push(s);let a=[];for(let s of o){let l=n.children[s],d=ma(e,s),m=yield this.processSegment(r,d,l,l.segments,s,!0,i);m instanceof O&&a.push(m)}let c=ji(a);return _a(c),c})}processSegment(r,e,n,i,o,a,c){return Ei$2(this,null,function*(){for(let s of e)try{return yield this.processSegmentAgainstRoute(s._injector??r,e,s,n,i,o,a,c)}catch(l){if(l instanceof Z||Di(l))continue;throw l}if(ba(n,i))return new qn;throw new Z(n)})}processSegmentAgainstRoute(r,e,n,i,o,a,c,s){return Ei$2(this,null,function*(){if(X(n)!==a&&(a===p||!sn(i,o,n)||!n.children?.length&&!n.loadChildren||o.length===0&&!i.hasChildren()))throw new Z(i);if(n.redirectTo===void 0)return this.matchSegmentAgainstRoute(r,i,n,o,a,s);if(this.allowRedirects&&c)return this.expandSegmentAgainstRouteUsingRedirect(r,i,e,n,o,a,s);throw new Z(i)})}expandSegmentAgainstRouteUsingRedirect(r,e,n,i,o,a,c){return Ei$2(this,null,function*(){let{matched:s,parameters:l,consumedSegments:d,positionalParamSegments:m,remainingSegments:g}=ki(e,i,o);if(!s)throw new Z(e);let E=this.createSnapshot(r,i,o,l,c);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let q=yield this.applyRedirects.applyRedirectCommands(d,i.redirectTo,m,Li(E),r),ee=yield this.applyRedirects.lineralizeSegments(i,q);return this.processSegment(r,n,e,ee.concat(g),a,!1,c)})}createSnapshot(r,e,n,i,o){let a=new Pe(n,i,this.queryParams,this.urlTree.fragment,Aa(e),X(e),e.component??e._loadedComponent??null,e,Ta(e),r),c=Gn(a,o,this.paramsInheritanceStrategy);return a.params=c.params,a.data=c.data,a}matchSegmentAgainstRoute(r,e,n,i,o,a){return Ei$2(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let c=pe=>this.createSnapshot(r,n,pe.consumedSegments,pe.parameters,a),s=yield zt(va(e,n,i,r,this.urlSerializer,c,this.abortSignal));if(n.path===`**`&&(e.children={}),!s?.matched)throw new Z(e);r=n._injector??r;let{routes:l}=yield this.getChildConfig(r,n,i),d=n._loadedInjector??r,{parameters:m,consumedSegments:g,remainingSegments:E}=s,q=this.createSnapshot(r,n,g,m,a),ee=X(n)===o,{segmentGroup:He,slicedSegments:Be}=ee?ii(e,g,E,l):{segmentGroup:e,slicedSegments:E};if(ee&&Be.length===0&&He.hasChildren())return new O(q,yield this.processChildren(d,l,He,q));if(ee&&l.length===0&&Be.length===0)return new O(q,[]);let Ve=yield this.processSegment(d,l,He,Be,ee?p:o,!0,q);if(!ee&&!(Ve instanceof O))throw new Z(e);return new O(q,Ve instanceof O?[Ve]:[])})}getChildConfig(r,e,n){return Ei$2(this,null,function*(){if(e.children)return{routes:e.children,injector:r};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(r).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield zt(ua(r,e,n,this.urlSerializer,this.abortSignal))){let o=yield this.configLoader.loadChildren(r,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw pa(e)}return{routes:[],injector:r}})}};function _a(t){t.sort((r,e)=>r.value.outlet===p?-1:e.value.outlet===p?1:r.value.outlet.localeCompare(e.value.outlet))}function Ea(t){let r=t.value.routeConfig;return r&&r.path===``}function ji(t){let r=[],e=/* @__PURE__ */ new Set;for(let i of t){if(!Ea(i)){r.push(i);continue}let o=r.find(a=>i.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...i.children),e.add(o)):r.push(i)}for(let i of e){let o=ji(i.children);r.push(new O(i.value,o))}let n=r.filter(i=>!e.has(i));return Ia(n),n}function Ia(t){let r=Object.create(null);t.forEach(e=>{let n=r[e.value.outlet];if(n){n.url.map(a=>a.toString()).join(`/`);e.value.url.map(a=>a.toString()).join(`/`);throw new T(4006,!1)}r[e.value.outlet]=e.value})}function Aa(t){return t.data||{}}function Ta(t){return t.resolve||{}}function Na(t,r,e,n,i,o,a){return mt$1(c=>Ei$2(null,null,function*(){let{state:s,tree:l}=yield wa(t,r,e,n,c.extractedUrl,i,o,a);return q$1(G({},c),{targetSnapshot:s,urlAfterRedirects:l})}))}function Oa(t){return mt$1(r=>{let{targetSnapshot:e,guards:{canActivateChecks:n}}=r;if(!n.length)return Ch(r);let i=new Set(n.map(c=>c.route)),o=/* @__PURE__ */ new Set;for(let c of i)if(!o.has(c))for(let s of $i(c))o.add(s);let a=0;return Te$3(o).pipe(Bh(c=>i.has(c)?Da(c,e,t):(c.data=Gn(c,c.parent,t).resolve,Ch(void 0))),eg$1(()=>a++),zh(1),mt$1(c=>a===o.size?Ch(r):pt$1))})}function $i(t){return[t,...t.children.map(e=>$i(e)).flat()]}function Da(t,r,e){let n=t.routeConfig,i=t._resolve;return n?.title!==void 0&&!Ei(n)&&(i[pt]=n.title),Ph(()=>(t.data=Gn(t,t.parent,e).resolve,Pa(i,t,r).pipe(gt$1(o=>(t._resolvedData=o,t.data=G(G({},t.data),o),null)))))}function Pa(t,r,e){let n=On(t);if(n.length===0)return Ch({});let i={};return Te$3(n).pipe(mt$1(o=>Ua(t[o],r,e).pipe(qh(),eg$1(a=>{if(a instanceof de)throw rt(new le,a);i[o]=a}))),zh(1),gt$1(()=>i),gl$1(o=>Di(o)?pt$1:Th(o)))}function Ua(t,r,e){let n=r._environmentInjector,i=je(t,n);return ft(i.resolve?i.resolve(r,e):po$2(n,()=>i(r,e)))}var zi=new R(``);function Bn(t){return Jh$1(r=>{let e=t(r);return e?Te$3(e).pipe(gt$1(()=>r)):Ch(r)})}var Jn=(()=>{class t{buildTitle(e){let n,i=e.root;for(;i!==void 0;)n=this.getResolvedTitleForRoute(i)??n,i=i.children.find(o=>o.outlet===p);return n}getResolvedTitleForRoute(e){return e.data[pt]}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:()=>b(Fi)})}return t})();var Fi=(()=>{class t extends Jn{title;constructor(e){super(),this.title=e}updateTitle(e){let n=this.buildTitle(e);n!==void 0&&this.title.setTitle(n)}static ɵfac=function(n){return new(n||t)(_e$2(Op))};static ɵprov=se({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var $e=new R(``,{factory:()=>({})});var vt=new R(``);var qi=(()=>{class t{componentLoaders=/* @__PURE__ */ new WeakMap;childrenLoaders=/* @__PURE__ */ new WeakMap;onLoadStartListener;onLoadEndListener;compiler=b(JI);loadComponent(e,n){return Ei$2(this,null,function*(){if(this.componentLoaders.get(n))return this.componentLoaders.get(n);if(n._loadedComponent)return Promise.resolve(n._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(n);let i=Ei$2(this,null,function*(){try{let o=yield li(po$2(e,()=>n.loadComponent())),a=yield Bi(oP(o));return this.onLoadEndListener&&this.onLoadEndListener(n),n._loadedComponent=a,a}finally{this.componentLoaders.delete(n)}});return this.componentLoaders.set(n,i),i})}loadChildren(e,n){if(this.childrenLoaders.get(n))return this.childrenLoaders.get(n);if(n._loadedRoutes)return Promise.resolve({routes:n._loadedRoutes,injector:n._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(n);let i=Ei$2(this,null,function*(){try{let o=yield Hi(n,this.compiler,e,this.onLoadEndListener);return n._loadedRoutes=o.routes,n._loadedInjector=o.injector,n._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(n)}});return this.childrenLoaders.set(n,i),i}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();function Hi(t,r,e,n){return Ei$2(this,null,function*(){let i=yield li(po$2(e,()=>t.loadChildren())),o=yield Bi(oP(i)),a;o instanceof Yf||Array.isArray(o)?a=o:a=yield r.compileModuleAsync(o),n&&n(t);let c,s,d;return Array.isArray(a)?s=a:(c=a.create(e).injector,d=a,s=c.get(vt,[],{optional:!0,self:!0}).flat()),{routes:s.map(Yn),injector:c,factory:d}})}function Bi(t){return Ei$2(this,null,function*(){return t})}var cn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:()=>b(xa)})}return t})();var xa=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,n){return e}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();var Vi=new R(``);var La=()=>{};var Wi=new R(``);var Gi=(()=>{class t{currentNavigation=Mo$1(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=Mo$1(null);events=new Y$1;transitionAbortWithErrorSubject=new Y$1;configLoader=b(qi);environmentInjector=b(fe$1);destroyRef=b(pe);urlSerializer=b(ke);rootContexts=b(we);location=b(zo$1);inputBindingEnabled=b(an,{optional:!0})!==null;titleStrategy=b(Jn);options=b($e,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||$o;urlHandlingStrategy=b(cn);createViewTransition=b(Vi,{optional:!0});navigationErrorHandler=b(Wi,{optional:!0});routerResourcesFeature=b(zi,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Ch(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=i=>this.events.next(new Zt(i)),n=i=>this.events.next(new Jt(i));this.configLoader.onLoadEndListener=n,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let n=++this.navigationId;$p(()=>{this.transitions?.next(q$1(G({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:n,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Tn$2(null),this.transitions.pipe(An$2(n=>n!==null),Jh$1(n=>{let i=!0,o=!1,a=new AbortController,c=()=>!o&&this.currentTransition?.id===n.id;return Ch(n).pipe(Jh$1(s=>{if(this.navigationId>n.id)return this.cancelNavigationTransition(n,``,A.SupersededByNewNavigation),pt$1;this.currentTransition=n;let l=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl==`string`?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:l?q$1(G({},l),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=s.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&m!==`reload`)return this.events.next(new re(s.id,this.urlSerializer.serialize(s.rawUrl),``,ct.IgnoredSameUrlNavigation)),s.resolve(!1),pt$1;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return Ch(s).pipe(Jh$1(g=>(this.events.next(new Me(g.id,this.urlSerializer.serialize(g.extractedUrl),g.source,g.restoredState)),g.id!==this.navigationId?pt$1:Promise.resolve(g))),Na(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),eg$1(g=>{n.targetSnapshot=g.targetSnapshot,n.urlAfterRedirects=g.urlAfterRedirects,this.currentNavigation.update(E=>(E.finalUrl=g.urlAfterRedirects,E)),this.events.next(new ut)}),Jh$1(g=>Te$3(n.routesRecognizeHandler.deferredHandle??Ch(void 0)).pipe(gt$1(()=>g))),eg$1(()=>{let g=new lt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(g)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:g,extractedUrl:E,source:q,restoredState:ee,extras:He}=s,Be=new Me(g,this.urlSerializer.serialize(E),q,ee);this.events.next(Be);let Ve=Mi(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=n=q$1(G({},s),{targetSnapshot:Ve,urlAfterRedirects:E,extras:q$1(G({},He),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(pe=>(pe.finalUrl=E,pe)),Ch(n)}else return this.events.next(new re(s.id,this.urlSerializer.serialize(s.extractedUrl),``,ct.IgnoredByUrlHandlingStrategy)),s.resolve(!1),pt$1}),gt$1(s=>{let l=new Gt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(l),this.currentTransition=n=q$1(G({},s),{guards:Vo(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),n}),na(s=>this.events.next(s)),Jh$1(s=>{if(n.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!=`boolean`)throw rt(this.urlSerializer,s.guardsResult);let l=new Kt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(l),!c())return pt$1;if(!s.guardsResult)return this.cancelNavigationTransition(s,``,A.GuardRejected),pt$1;if(s.guards.canActivateChecks.length===0)return Ch(s);let d=new Qt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(d),!c())return pt$1;let m=!1;return Ch(s).pipe(Oa(this.paramsInheritanceStrategy),eg$1({next:()=>{m=!0;let g=new Yt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(g)},complete:()=>{m||this.cancelNavigationTransition(s,``,A.NoDataFromResolver)}}))}),Bn(s=>{let l=m=>{let g=[];if(m.routeConfig?._loadedComponent)m.component=m.routeConfig?._loadedComponent;else if(m.routeConfig?.loadComponent){let E=m._environmentInjector;g.push(this.configLoader.loadComponent(E,m.routeConfig).then(q=>{m.component=q}))}for(let E of m.children)g.push(...l(E));return g},d=l(s.targetSnapshot.root);return d.length===0?Ch(s):Te$3(Promise.all(d).then(()=>s))}),Jh$1(s=>{let{newlyCreatedRoutes:l,state:d}=Fo(e.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);return this.currentTransition=n=s=q$1(G({},s),{targetRouterState:d,newlyCreatedRoutes:l}),this.currentNavigation.update(m=>(m.targetRouterState=d,m)),Ch(s)}),this.routerResourcesFeature?.setupAndRunResources(a.signal)??(s=>s),Bn(()=>this.afterPreactivation()),Jh$1(()=>{let{currentSnapshot:s,targetSnapshot:l}=n,d=this.createViewTransition?.(this.environmentInjector,s.root,l.root,n.hasUAVisualTransition);return d?Te$3(d).pipe(gt$1(()=>n)):Ch(n)}),Vi$2(1),Jh$1(s=>{i=!1,this.events.next(new Ue);let l=n.beforeActivateHandler.deferredHandle;return l?Te$3(l.then(()=>s)):Ch(s)}),eg$1(s=>{new $n(e.routeReuseStrategy,n.targetRouterState,n.currentRouterState,l=>this.events.next(l),this.inputBindingEnabled).activate(this.rootContexts),s.newlyCreatedRoutes?.clear(),c()&&(Ki(s.targetRouterState),o=!0,this.currentNavigation.update(l=>(l.abort=La,l)),this.lastSuccessfulNavigation.set($p(this.currentNavigation)),this.events.next(new W(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),Xh(Pi(a.signal).pipe(An$2(()=>!o&&i),eg$1(()=>{this.cancelNavigationTransition(n,a.signal.reason+``,A.Aborted)}))),eg$1({complete:()=>{o=!0}}),Xh(this.transitionAbortWithErrorSubject.pipe(eg$1(s=>{throw s}))),Gh(()=>{a.abort(),o||this.cancelNavigationTransition(n,``,A.SupersededByNewNavigation),this.currentTransition?.id===n.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),gl$1(s=>{if(o=!0,oi(n),this.destroyed)return n.resolve(!1),pt$1;if(s instanceof de&&(s=rt(this.urlSerializer,s)),Oi(s))this.events.next(new F(n.id,this.urlSerializer.serialize(n.extractedUrl),s.message,s.cancellationCode)),Bo(s)?this.events.next(new xe(s.url,s.navigationBehaviorOptions)):n.resolve(!1);else{let l=new _e(n.id,this.urlSerializer.serialize(n.extractedUrl),s,n.targetSnapshot??void 0);try{let d=po$2(this.environmentInjector,()=>this.navigationErrorHandler?.(l));if(d instanceof de){let{message:m,cancellationCode:g}=rt(this.urlSerializer,d);this.events.next(new F(n.id,this.urlSerializer.serialize(n.extractedUrl),m,g)),this.events.next(new xe(d.redirectTo,d.navigationBehaviorOptions))}else throw this.events.next(l),s}catch(d){this.options.resolveNavigationPromiseOnError?n.resolve(!1):n.reject(d)}}return pt$1}))}))}cancelNavigationTransition(e,n,i){oi(e);let o=new F(e.id,this.urlSerializer.serialize(e.extractedUrl),n,i);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),n=$p(this.currentNavigation),i=n?.targetBrowserUrl??n?.extractedUrl;return e.toString()!==i?.toString()&&!n?.extras.skipLocationChange}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();function ka(t){return t!==nt}function oi(t){for(let r of t.newlyCreatedRoutes??[])r._localInjector?.destroy(),r._localInjector=void 0;Ki(t.targetRouterState)}function Ki(t){if(!t)return;let r=e=>{e.value.pending?.set(!1),e.children.forEach(r)};r(t._root)}var Qi=new R(``);var Yi=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:()=>b(ja)})}return t})();var on=class{shouldDetach(r){return!1}store(r,e){}shouldAttach(r){return!1}retrieve(r){return null}shouldReuseRoute(r,e){return r.routeConfig===e.routeConfig}shouldDestroyInjector(r){return!0}};var ja=(()=>{class t extends on{static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();var ln=(()=>{class t{urlSerializer=b(ke);options=b($e,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=b(zo$1);urlHandlingStrategy=b(cn);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new D;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:n,targetBrowserUrl:i}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,n):n,a=i??o;return a instanceof D?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:n,initialUrl:i}){n&&e?(this.currentUrlTree=n,this.rawUrlTree=this.urlHandlingStrategy.merge(n,i),this.routerState=e):this.rawUrlTree=i}routerState=Mi(null,b(fe$1));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:()=>b($a)})}return t})();var $a=(()=>{class t extends ln{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(n=>{n.type===`popstate`&&setTimeout(()=>{e(n.url,n.state,`popstate`,{replaceUrl:!0},n.hasUAVisualTransition)})})}handleRouterEvent(e,n){e instanceof Me?this.updateStateMemento():e instanceof re?this.commitTransition(n):e instanceof lt?this.urlUpdateStrategy===`eager`&&(n.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof Ue?(this.commitTransition(n),this.urlUpdateStrategy===`deferred`&&!n.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof F?Ai(e)?e.code===A.Redirect&&this.routerState===n.targetRouterState&&this.resetInternalState(n):this.restoreHistory(n):e instanceof _e?this.restoreHistory(n,!0):e instanceof W&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,n){let{extras:i,id:o}=n,{replaceUrl:a,state:c}=i;if(this.location.isCurrentPathEqualTo(e)||a){let s=this.browserPageId,l=G(G({},c),this.generateNgRouterState(o,s,n));this.location.replaceState(e,``,l)}else{let s=G(G({},c),this.generateNgRouterState(o,this.browserPageId+1,n));this.location.go(e,``,s)}}restoreHistory(e,n=!1){if(this.canceledNavigationResolution===`computed`){let i=this.browserPageId,o=this.currentPageId-i;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(n&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,n,i){return this.canceledNavigationResolution===`computed`?G({navigationId:e,ɵrouterPageId:n},this.routerUrlState(i)):G({navigationId:e},this.routerUrlState(i))}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();function Xn(t,r){t.events.pipe(An$2(e=>e instanceof W||e instanceof F||e instanceof _e||e instanceof re),gt$1(e=>e instanceof W||e instanceof re?0:(e instanceof F?e.code===A.Redirect||e.code===A.SupersededByNewNavigation:!1)?2:1),An$2(e=>e!==2),Vi$2(1)).subscribe(()=>{r()})}var Ee=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=b(qE);stateManager=b(ln);options=b($e,{optional:!0})||{};pendingTasks=b(Rt$1);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=b(Gi);urlSerializer=b(ke);location=b(zo$1);urlHandlingStrategy=b(cn);injector=b(fe$1);_events=new Y$1;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=b(Yi);injectorCleanup=b(Qi,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=b(vt,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!b(an,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new z;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(n=>{try{let i=this.navigationTransitions.currentTransition,o=$p(this.navigationTransitions.currentNavigation);if(i!==null&&o!==null){if(this.stateManager.handleRouterEvent(n,o),n instanceof F&&n.code!==A.Redirect&&n.code!==A.SupersededByNewNavigation)this.navigated=!0;else if(n instanceof W)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(n instanceof xe){let a=n.navigationBehaviorOptions,c=this.urlHandlingStrategy.merge(n.url,i.currentRawUrl),s=G({scroll:i.extras.scroll,browserUrl:i.extras.browserUrl,info:i.extras.info,skipLocationChange:i.extras.skipLocationChange,replaceUrl:i.extras.replaceUrl||this.urlUpdateStrategy===`eager`||ka(i.source)},a);this.scheduleNavigation(c,nt,null,s,i.hasUAVisualTransition,{resolve:i.resolve,reject:i.reject,promise:i.promise})}}zo(n)&&this._events.next(n)}catch(i){this.navigationTransitions.transitionAbortWithErrorSubject.next(i)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),nt,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,n,i,o,a)=>{this.navigateToSyncWithBrowser(e,i,n,o,a)})}navigateToSyncWithBrowser(e,n,i,o,a){let c=i?.navigationId?i:null,s=i?.ɵrouterUrl??e;if(i?.ɵrouterUrl&&(o=q$1(G({},o),{browserUrl:e})),i){let d=G({},i);delete d.navigationId,delete d.ɵrouterPageId,delete d.ɵrouterUrl,Object.keys(d).length!==0&&(o.state=d)}let l=this.parseUrl(s);this.scheduleNavigation(l,n,c,o,a).catch(d=>{this.disposed||this.injector.get(Ot$1)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return $p(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Yn),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,n={}){let{relativeTo:i,queryParams:o,fragment:a,queryParamsHandling:c,preserveFragment:s}=n,l=s?this.currentUrlTree.fragment:a,d=null;switch(c??this.options.defaultQueryParamsHandling){case`merge`:d=G(G({},this.currentUrlTree.queryParams),o);break;case`preserve`:d=this.currentUrlTree.queryParams;break;default:d=o||null}let m;try{m=Ci(i?i.snapshot:this.routerState.snapshot.root)}catch(g){(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),m=this.currentUrlTree.root}return Ri(m,e,d,l??null,this.urlSerializer)}navigateByUrl(e,n={skipLocationChange:!1}){let i=ue(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(i,this.rawUrlTree);return this.scheduleNavigation(o,nt,null,n)}navigate(e,n={skipLocationChange:!1}){return za(e),this.navigateByUrl(this.createUrlTree(e,n),n)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch(n){return this.console.warn(jn$2(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,n){let i;if(n===!0?i=G({},Vn):n===!1?i=G({},De):i=G(G({},De),n),ue(e))return Ft(this.currentUrlTree,e,i);let o=this.parseUrl(e);return Ft(this.currentUrlTree,o,i)}scheduleNavigation(e,n,i,o,a,c){if(this.disposed)return Promise.resolve(!1);let s,l,d;c?(s=c.resolve,l=c.reject,d=c.promise):d=new Promise((g,E)=>{s=g,l=E});let m=this.pendingTasks.add();return Xn(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:n,restoredState:i,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:s,reject:l,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();function za(t){for(let r=0;r<t.length;r++)if(t[r]==null)throw new T(4008,!1)}var Ba=(()=>{class t{router=b(Ee);stateManager=b(ln);fragment=Mo$1(``);queryParams=Mo$1({});path=Mo$1(``);serializer=b(ke);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof W&&this.updateState()})}updateState(){let{fragment:e,root:n,queryParams:i}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(i),this.path.set(this.serializer.serialize(new D(n)))}static ɵfac=function(n){return new(n||t)};static ɵprov=fr$1({token:t,factory:t.ɵfac})}return t})();var ze=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=b(new Wp(`href`),{optional:!0});reactiveHref=rD(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=n=>n===`preserve`||n===`merge`;return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return $p(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return $p(this._target)}_target=Mo$1(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return $p(this._queryParams)}_queryParams=Mo$1(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return $p(this._fragment)}_fragment=Mo$1(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return $p(this._queryParamsHandling)}_queryParamsHandling=Mo$1(void 0);set state(e){this._state.set(e)}get state(){return $p(this._state)}_state=Mo$1(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return $p(this._info)}_info=Mo$1(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return $p(this._relativeTo)}_relativeTo=Mo$1(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return $p(this._preserveFragment)}_preserveFragment=Mo$1(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return $p(this._skipLocationChange)}_skipLocationChange=Mo$1(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return $p(this._replaceUrl)}_replaceUrl=Mo$1(!1);browserUrl=sP(void 0);isAnchorElement;onChanges=new Y$1;applicationErrorHandler=b(Ot$1);options=b($e,{optional:!0});reactiveRouterState=b(Ba);constructor(e,n,i,o,a,c){this.router=e,this.route=n,this.tabIndexAttribute=i,this.renderer=o,this.el=a,this.locationStrategy=c;let s=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=s===`a`||s===`area`||!!(typeof customElements==`object`&&customElements.get(s)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=Mo$1(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(ue(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,n,i,o,a){let c=this.urlTree;if(c===null||this.isAnchorElement&&(e!==0||n||i||o||a||typeof this.target==`string`&&this.target!=`_self`))return!0;let s=this.browserUrl(),l=G({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},s!==void 0&&{browserUrl:s});return this.router.navigateByUrl(c,l)?.catch(d=>{this.applicationErrorHandler(d)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,n){let i=this.renderer,o=this.el.nativeElement;n!==null?i.setAttribute(o,e,n):i.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:ue(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return $p(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(n){return new(n||t)(hi$2(Ee),hi$2(ne),Cd$1(`tabindex`),hi$2(wa$2),hi$2(pr$1),hi$2(An$1))};static ɵdir=xE({type:t,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(n,i){n&1&&gp(`click`,function(a){return i.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),n&2&&ap(`href`,i.reactiveHref(),uy$1)(`target`,i._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,pP],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,pP],replaceUrl:[2,`replaceUrl`,`replaceUrl`,pP],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[Jg]})}return t})();var er=(()=>{class t{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=!1;get isActive(){return this._isActive}routerLinkActiveOptions={exact:!1};ariaCurrentWhenActive;isActiveChange=new Pe$2;link=b(ze,{optional:!0});constructor(e,n,i,o){this.router=e,this.element=n,this.renderer=i,this.cdr=o,this.routerEventsSubscription=e.events.subscribe(a=>{a instanceof W&&this.update()})}ngAfterContentInit(){Ch(this.links.changes,Ch(null)).pipe(xn$1()).subscribe(e=>{this.update(),this.subscribeToEachLinkOnChanges()})}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let e=[...this.links.toArray(),this.link].filter(n=>!!n).map(n=>n.onChanges);this.linkInputChangesSubscription=Te$3(e).pipe(xn$1()).subscribe(n=>{this._isActive!==this.isLinkActive(this.router)(n)&&this.update()})}set routerLinkActive(e){let n=e==null?[]:(Array.isArray(e)?e:e.split(` `)).filter(i=>!!i);for(let i of this.classes)n.includes(i)||this.renderer.removeClass(this.element.nativeElement,i);this.classes=n}ngOnChanges(e){this.update()}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe()}update(){!this.links||!this.router.navigated||this.routerLinkActiveOptions===null&&!this._isActive||queueMicrotask(()=>{let e=this.hasActiveLinks();this.classes.forEach(n=>{e?this.renderer.addClass(this.element.nativeElement,n):this.renderer.removeClass(this.element.nativeElement,n)}),e&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,`aria-current`,this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,`aria-current`),this._isActive!==e&&(this._isActive=e,this.cdr.markForCheck(),this.isActiveChange.emit(e))})}isLinkActive(e){let n=this.routerLinkActiveOptions;if(n===null)return()=>!1;let i;return n===void 0?i=G({},De):Va(n)?i=n:n.exact??!1?i=G({},Vn):i=G({},De),o=>{let a=o.urlTree;return a?$p(Wn(a,e,i)):!1}}hasActiveLinks(){let e=this.isLinkActive(this.router);return this.link&&e(this.link)||this.links.some(e)}static ɵfac=function(n){return new(n||t)(hi$2(Ee),hi$2(pr$1),hi$2(wa$2),hi$2(dP))};static ɵdir=xE({type:t,selectors:[[``,`routerLinkActive`,``]],contentQueries:function(n,i,o){if(n&1&&vp(o,ze,5),n&2){let a;gI(a=mI())&&(i.links=a)}},inputs:{routerLinkActiveOptions:`routerLinkActiveOptions`,ariaCurrentWhenActive:`ariaCurrentWhenActive`,routerLinkActive:`routerLinkActive`},outputs:{isActiveChange:`isActiveChange`},exportAs:[`routerLinkActive`],features:[Jg]})}return t})();function Va(t){let r=t;return!!(r.paths||r.matrixParams||r.queryParams||r.fragment)}var Wa=new R(``);function tr(t,...r){return ps$1([{provide:vt,multi:!0,useValue:t},{provide:ne,useFactory:Ga},{provide:ip,multi:!0,useFactory:Ka},r.map(e=>e.ɵproviders)])}function Ga(){return b(Ee).routerState.root}function Ka(){let t=b(ne$1);return r=>{let e=t.get(mi$2);if(r!==e.components[0])return;let n=t.get(Ee),i=t.get(Qa);t.get(Ya)===1&&n.initialNavigation(),t.get(Za,null,{optional:!0})?.setUpPreloading(),t.get(Wa,null,{optional:!0})?.init(),n.resetRootComponentType(e.componentTypes[0]),i.closed||(i.next(),i.complete(),i.unsubscribe())}}var Qa=new R(``,{factory:()=>new Y$1});var Ya=new R(``,{factory:()=>1});var Za=new R(``);var Zi=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=TE({type:t,selectors:[[`uav-header`]],decls:3,vars:0,consts:[[`src`,`assets/header-logo.webp`,`alt`,`App logo`],[1,`header__book`]],template:function(n,i){n&1&&(up(0,`img`,0),Dc$1(1,`div`,1),HI(2,`Livre 1 - Le Maître des Ténèbres`),wc$1())},styles:[`[_nghost-%COMP%]{height:var(--%NS%header-height);background-image:url("./media/header-frame-ZNSD7CXF.svg");background-size:100% 100%;background-repeat:no-repeat;display:flex;align-items:center;gap:3rem}.header__book[_ngcontent-%COMP%]{font-size:1.3em}img[_ngcontent-%COMP%]{max-height:80%;margin-left:4rem}@media(max-width:900px){[_nghost-%COMP%]{gap:.2rem 1.5rem}.header__book[_ngcontent-%COMP%]{font-size:1.1em}img[_ngcontent-%COMP%]{margin-left:2rem}}@media(max-width:750px){[_nghost-%COMP%]{flex-direction:column;align-items:flex-start;justify-content:center}.header__book[_ngcontent-%COMP%]{margin-left:3rem}img[_ngcontent-%COMP%]{max-height:50%}}`]})}}return t})();var Fe=(()=>{class t{constructor(){this.screenSize=Mo$1(800),this.mobileDisplay=tD(()=>this.screenSize()<700)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=fr$1({token:t,factory:t.ɵfac})}}return t})();var Ja=(t,r)=>r.label;function Xa(t,r){if(t&1&&HI(0),t&2){let e=uI().$implicit;Tc$1(` `,e.label,` `)}}function es(t,r){if(t&1&&(ri$2(0,`li`,0),lp(1,`mat-icon`,1),YE(2,Xa,1,1),Ic$1()),t&2){let e=r.$implicit,n=uI();cp(`routerLink`,e.route),Zy(),cp(`svgIcon`,e.icon),Zy(),JE(n.horizontalLayout()?-1:2)}}var Ji=(()=>{class t{constructor(){this.configState=b(Fe),this.navItems=[{label:`Personnage`,route:`/aventurier`,icon:`wolf`},{label:`Combat`,route:`/combat`,icon:`monster`},{label:`Notes`,route:`/notes`,icon:`notes`},{label:`Carte`,route:`/carte`,icon:`map`},{label:`Paramètres`,route:`/parametres`,icon:`settings`}],this.horizontalLayout=this.configState.mobileDisplay}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=TE({type:t,selectors:[[`uav-navigation`]],decls:4,vars:2,consts:[[`routerLinkActive`,`active`,3,`routerLink`],[3,`svgIcon`]],template:function(n,i){n&1&&(ri$2(0,`nav`)(1,`ul`),tI(2,es,3,3,`li`,0,Ja),Ic$1()()),n&2&&(Tp(`screen--small`,i.horizontalLayout()),Zy(2),nI(i.navItems))},dependencies:[ze,er,lh],styles:[`ul[_ngcontent-%COMP%]{border:1px solid var(--%NS%border-color);border-radius:var(--%NS%border-radius);margin:0;padding:.5rem 1rem;list-style:none}li[_ngcontent-%COMP%]{width:150px;cursor:pointer;padding:.5rem 1rem;display:flex;align-items:center;gap:1rem;color:var(--%NS%accent-color)}li.active[_ngcontent-%COMP%]{background:linear-gradient(to right,#37130b,#240f0b,#100a0a)}nav.screen--small[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{display:flex;padding:.5rem}nav.screen--small[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{width:fit-content}@media(max-width:380px){li[_ngcontent-%COMP%]{padding:.5rem .75rem}}`]})}}return t})();var Xi=(()=>{class t{constructor(){this.adventureState=b(Lv)}updateNote(e){this.adventureState.notes.update(n=>[...n.filter(o=>o.title!==e.title),G({},e)])}pinNote(e){this.adventureState.notes.update(n=>[...n.filter(o=>o.title!==e.title).map(o=>q$1(G({},o),{pinned:!1})),q$1(G({},e),{pinned:!0})])}deleteNote(e){this.adventureState.notes.update(n=>n.filter(i=>i.title!==e.title))}createNote(e){this.adventureState.notes.update(n=>[...n,e])}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=fr$1({token:t,factory:t.ɵfac})}}return t})();function ts(t,r){t&1&&fp(0)}function ns(t,r){if(t&1){let e=cI();ri$2(0,`section`,3)(1,`div`,4),HI(2,` Feuille d'aventure `),ri$2(3,`button`,5),gp(`click`,function(){Zl$1(e);let i=uI();return Yl$1(i.sheetExpanded.set(!1))}),ri$2(4,`mat-icon`),HI(5,`collapse_content`),Ic$1()()(),rp(6,ts,1,0,`ng-container`,6),ri$2(7,`div`,7)(8,`span`,8),HI(9),Ic$1(),ri$2(10,`mat-form-field`,9)(11,`textarea`,10),Pv(),gp(`ngModelChange`,function(i){Zl$1(e);let o=uI();return Yl$1(o.updateNoteContent(i))}),Ic$1()()()()}if(t&2){let e=uI(),n=vI(3);Tp(`screen-small`,e.smallScreen()),Zy(6),cp(`ngTemplateOutlet`,n),Zy(3),Ap(e.activeNote().title),Zy(2),cp(`ngModel`,e.activeNote().content),jv()}}function rs(t,r){t&1&&fp(0)}function is(t,r){if(t&1&&rp(0,rs,1,0,`ng-container`,6),t&2){uI(2);let e=vI(3);cp(`ngTemplateOutlet`,e)}}function os(t,r){if(t&1){let e=cI();ri$2(0,`section`,11),YE(1,is,1,1,`ng-container`),ri$2(2,`button`,5),gp(`click`,function(){Zl$1(e);let i=uI();return Yl$1(i.sheetExpanded.set(!0))}),ri$2(3,`mat-icon`),HI(4,`expand_content`),Ic$1()()()}if(t&2){let e=uI();Tp(`screen-xsmall`,e.xsmallScreen()),Zy(),JE(e.xsmallScreen()?-1:1)}}function as(t,r){if(t&1){let e=cI();ri$2(0,`div`,12),HI(1,` Paragraphe `),ri$2(2,`mat-form-field`,13)(3,`input`,14),Pv(),Op$1(`ngModelChange`,function(i){Zl$1(e);let o=uI();return WI(o.currentParagraph,i)||(o.currentParagraph=i),Yl$1(i)}),Ic$1()()()}if(t&2){let e=uI();Zy(3),Rp(`ngModel`,e.currentParagraph),jv()}}var eo=(()=>{class t{constructor(){this.adventureState=b(Lv),this.configState=b(Fe),this.noteService=b(Xi),this.activeNote=this.adventureState.pinnedNote,this.currentParagraph=this.adventureState.paragraph,this.smallScreen=this.configState.mobileDisplay,this.xsmallScreen=tD(()=>this.configState.screenSize()<570),this.sheetExpanded=rD(()=>!this.configState.mobileDisplay())}updateNoteContent(e){this.noteService.updateNote(q$1(G({},this.activeNote()),{content:e}))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=TE({type:t,selectors:[[`uav-adventure-sheet`]],decls:4,vars:1,consts:[[`paragraphField`,``],[1,`sheet--expanded`,`parchment`,3,`screen-small`],[1,`sheet--collapsed`,`parchment`,3,`screen-xsmall`],[1,`sheet--expanded`,`parchment`],[1,`title`],[`mat-icon-button`,``,1,`expansion-toggle`,3,`click`],[4,`ngTemplateOutlet`],[1,`note`],[1,`note__title`],[1,`note__field`],[`matInput`,``,`rows`,`8`,3,`ngModelChange`,`ngModel`],[1,`sheet--collapsed`,`parchment`],[1,`paragraph`],[1,`uav-input-number`],[`matInput`,``,`type`,`number`,3,`ngModelChange`,`ngModel`]],template:function(n,i){n&1&&(YE(0,ns,12,5,`section`,1)(1,os,5,3,`section`,2),rp(2,as,4,1,`ng-template`,null,0,KI)),n&2&&JE(i.sheetExpanded()?0:1)},dependencies:[Tb,Ya$1,Nc,Ib,Ec,gu,Iv,Ei$1,Ud,lh],styles:[`[_nghost-%COMP%]{display:block;height:fit-content;color:#000;--%NS%input-field-bg-color: rgba(255, 255, 255, .5);--%NS%input-field-color: black;--%NS%mat-form-field-outlined-input-text-color: black}.parchment[_ngcontent-%COMP%]{position:relative;background-image:url("./media/parchment-bg-ZA66AY3X.webp");background-size:100% 100%}.sheet--expanded[_ngcontent-%COMP%]{padding:1.5rem;min-height:300px;display:flex;flex-direction:column;gap:1rem}.sheet--expanded.screen-small[_ngcontent-%COMP%]{position:absolute;right:1.5rem;top:2rem;z-index:1000}.sheet--collapsed[_ngcontent-%COMP%]{height:58px;padding:.5rem 1rem;box-sizing:border-box;display:flex;align-items:center;gap:1rem}.sheet--collapsed[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%]{font-weight:700}.sheet--collapsed.screen-xsmall[_ngcontent-%COMP%]{padding:.5rem 5px}.title[_ngcontent-%COMP%]{border-bottom:1px solid black;padding-bottom:.25rem;padding-left:.5rem;display:flex;align-items:center;justify-content:space-between;font-size:1.3rem;text-align:center}.paragraph[_ngcontent-%COMP%]{display:flex;gap:1rem;align-items:center;justify-content:space-between}.note[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:.5rem}.note[_ngcontent-%COMP%]   .note__title[_ngcontent-%COMP%]{font-weight:700}.note[_ngcontent-%COMP%]   .note__field[_ngcontent-%COMP%]{flex:1;background-color:var(--%NS%input-field-bg-color);border:none;border-radius:var(--%NS%border-radius)}.expansion-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#000}`]})}}return t})();var to=(()=>{class t{constructor(){this.iconRegistry=b(ma$1),this.sanitizer=b(Hi$1),this.configState=b(Fe),this.smallScreen=this.configState.mobileDisplay,this.registerIcons(),this.observeScreen()}registerIcons(){[`bag`,`d10`,`fire`,`heart`,`map`,`money`,`monster`,`notes`,`settings`,`swords`,`target`,`wolf`].forEach(n=>{this.iconRegistry.addSvgIcon(n,this.sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/${n}.svg`))})}observeScreen(){new ResizeObserver(n=>{let i=n.at(0);i&&this.configState.screenSize.set(i.contentRect.width)}).observe(document.body)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=TE({type:t,selectors:[[`uav-root`]],decls:7,vars:2,consts:[[1,`sidebar`]],template:function(n,i){n&1&&(ri$2(0,`header`),lp(1,`uav-header`),Ic$1(),ri$2(2,`main`)(3,`div`,0),lp(4,`uav-navigation`)(5,`uav-adventure-sheet`),Ic$1(),lp(6,`router-outlet`),Ic$1()),n&2&&(Zy(2),Tp(`container--small`,i.smallScreen()))},dependencies:[eo,Zi,Ji,gt],styles:[`[_nghost-%COMP%]{height:100vh;max-width:1200px;margin:0 auto;padding:.5rem;box-sizing:border-box;display:flex;flex-direction:column}header[_ngcontent-%COMP%]{background-image:linear-gradient(to right,rgba(0,0,0,.8),rgba(0,0,0,.6),transparent),url("./media/header-bg-JWPOWQNG.webp");background-size:50% 100%,contain;background-position:left,right;background-repeat:no-repeat;border-radius:20px}main[_ngcontent-%COMP%]{display:flex;gap:.75rem}main.container--small[_ngcontent-%COMP%]{flex-direction:column}main.container--small[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]{padding-bottom:0;flex-direction:row;justify-content:space-evenly;gap:.5rem}.sidebar[_ngcontent-%COMP%]{padding:1rem 0;display:flex;flex-direction:column;gap:1rem}router-outlet[_ngcontent-%COMP%]{display:none}@media(max-width:750px){header[_ngcontent-%COMP%]{background-size:100%,cover}}`]})}}return t})();var no=[{path:`aventurier`,loadComponent:()=>import(`./chunk-DsNpv-y3.js`).then(t=>t.AdventurerComponent)},{path:`combat`,loadComponent:()=>import(`./chunk-CPWqt9jY.js`).then(t=>t.BattleComponent)},{path:`historique`,loadComponent:()=>import(`./chunk-D17vT7W7.js`).then(t=>t.HistoryComponent)},{path:`**`,redirectTo:`/aventurier`}];var nr=`Service workers are disabled or not supported by this browser`;var qe=class{serviceWorker;worker;registration;events;constructor(r,e){if(this.serviceWorker=r,!r)this.worker=this.events=this.registration=new w(n=>n.error(new T(5601,!1)));else{let n=null,i=new Y$1;this.worker=new w(l=>(n!==null&&l.next(n),i.subscribe(d=>l.next(d))));let o=()=>{let{controller:l}=r;l!==null&&(n=l,i.next(n))};r.addEventListener(`controllerchange`,o),o(),this.registration=this.worker.pipe(Jh$1(()=>r.getRegistration().then(l=>{if(!l)throw new T(5601,!1);return l})));let a=new Y$1;this.events=a.asObservable();let c=l=>{let{data:d}=l;d?.type&&a.next(d)};r.addEventListener(`message`,c),e?.get(mi$2,null,{optional:!0})?.onDestroy(()=>{r.removeEventListener(`controllerchange`,o),r.removeEventListener(`message`,c)})}}postMessage(r,e){return new Promise(n=>{this.worker.pipe(Vi$2(1)).subscribe(i=>{i.postMessage(G({action:r},e)),n()})})}postMessageWithOperation(r,e,n){let i=this.waitForOperationCompleted(n),o=this.postMessage(r,e);return Promise.all([o,i]).then(([,a])=>a)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(r){let e;return typeof r==`string`?e=n=>n.type===r:e=n=>r.includes(n.type),this.events.pipe(An$2(e))}nextEventOfType(r){return this.eventsOfType(r).pipe(Vi$2(1))}waitForOperationCompleted(r){return new Promise((e,n)=>{this.eventsOfType(`OPERATION_COMPLETED`).pipe(An$2(i=>i.nonce===r),Vi$2(1),gt$1(i=>{if(i.result!==void 0)return i.result;throw new Error(i.error)})).subscribe({next:e,error:n})})}get isEnabled(){return!!this.serviceWorker}};var ss=(()=>{class t{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new Y$1;constructor(e){if(this.sw=e,!e.isEnabled){this.messages=Vh,this.notificationClicks=Vh,this.notificationCloses=Vh,this.pushSubscriptionChanges=Vh,this.subscription=Vh;return}this.messages=this.sw.eventsOfType(`PUSH`).pipe(gt$1(i=>i.data)),this.notificationClicks=this.sw.eventsOfType(`NOTIFICATION_CLICK`).pipe(gt$1(i=>i.data)),this.notificationCloses=this.sw.eventsOfType(`NOTIFICATION_CLOSE`).pipe(gt$1(i=>i.data)),this.pushSubscriptionChanges=this.sw.eventsOfType(`PUSH_SUBSCRIPTION_CHANGE`).pipe(gt$1(i=>i.data)),this.pushManager=this.sw.registration.pipe(gt$1(i=>i.pushManager));let n=this.pushManager.pipe(Jh$1(i=>i.getSubscription()));this.subscription=new w(i=>{let o=n.subscribe(i),a=this.subscriptionChanges.subscribe(i);return()=>{o.unsubscribe(),a.unsubscribe()}})}requestSubscription(e){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(nr));let n={userVisibleOnly:!0},i=this.decodeBase64(e.serverPublicKey.replace(/_/g,`/`).replace(/-/g,`+`)),o=new Uint8Array(new ArrayBuffer(i.length));for(let a=0;a<i.length;a++)o[a]=i.charCodeAt(a);return n.applicationServerKey=o,new Promise((a,c)=>{this.pushManager.pipe(Jh$1(s=>s.subscribe(n)),Vi$2(1)).subscribe({next:s=>{this.subscriptionChanges.next(s),a(s)},error:c})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(nr));let e=n=>{if(n===null)throw new T(5602,!1);return n.unsubscribe().then(i=>{if(!i)throw new T(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((n,i)=>{this.subscription.pipe(Vi$2(1),Jh$1(e)).subscribe({next:n,error:i})})}decodeBase64(e){return atob(e)}static ɵfac=function(n){return new(n||t)(_e$2(qe))};static ɵprov=se({token:t,factory:t.ɵfac})}return t})();var cs=(()=>{class t{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(e){if(this.sw=e,!e.isEnabled){this.versionUpdates=Vh,this.unrecoverable=Vh;return}this.versionUpdates=this.sw.eventsOfType([`VERSION_DETECTED`,`VERSION_INSTALLATION_FAILED`,`VERSION_READY`,`NO_NEW_VERSION_DETECTED`]),this.unrecoverable=this.sw.eventsOfType(`UNRECOVERABLE_STATE`)}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(nr));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let e=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation(`CHECK_FOR_UPDATES`,{nonce:e},e).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new T(5601,!1));let e=this.sw.generateNonce();return this.sw.postMessageWithOperation(`ACTIVATE_UPDATE`,{nonce:e},e)}static ɵfac=function(n){return new(n||t)(_e$2(qe))};static ɵprov=se({token:t,factory:t.ɵfac})}return t})();var io=new R(``);function ls(){let t=b(yt);if(!(`serviceWorker`in navigator&&t.enabled!==!1))return;let r=b(io),e=b(Ne$2),n=b(mi$2);e.runOutsideAngular(()=>{let i=navigator.serviceWorker,o=()=>i.controller?.postMessage({action:`INITIALIZE`});i.addEventListener(`controllerchange`,o),n.onDestroy(()=>{i.removeEventListener(`controllerchange`,o)})}),e.runOutsideAngular(()=>{let i,{registrationStrategy:o}=t;if(typeof o==`function`)i=new Promise(a=>o().subscribe(()=>a()));else{let[a,...c]=(o||`registerWhenStable:30000`).split(`:`);switch(a){case`registerImmediately`:i=Promise.resolve();break;case`registerWithDelay`:i=ro(+c[0]||0);break;case`registerWhenStable`:i=Promise.race([n.whenStable(),ro(+c[0])]);break;default:throw new T(5600,!1)}}i.then(()=>{n.destroyed||navigator.serviceWorker.register(r,{scope:t.scope,updateViaCache:t.updateViaCache,type:t.type}).catch(a=>console.error(jn$2(5604,!1)))})})}function ro(t){return new Promise(r=>setTimeout(r,t))}function us(){let t=b(yt),r=b(ne$1);return new qe(t.enabled!==!1?navigator.serviceWorker:void 0,r)}var yt=class{enabled;updateViaCache;type;scope;registrationStrategy};function oo(t,r={}){return ps$1([ss,cs,{provide:io,useValue:t},{provide:yt,useValue:r},{provide:qe,useFactory:us},RE(ls)])}var ao={providers:[tr(no),oo(`ngsw-worker.js`,{enabled:!yP(),registrationStrategy:`registerWhenStable:30000`}),{provide:He,useValue:{panelClass:`uav-dialog__container`}},{provide:Qs,useValue:{appearance:`outline`,subscriptSizing:`dynamic`}}]};Nl(to,ao).catch(t=>console.error(t));export{lh as C,lc as S,uy as T,Ya$1 as _,Bg as a,gu as b,Et as c,Iv as d,Kc as f,Ud as g,Tb as h,uo as i,Hi$1 as l,Nc as m,fo$1 as n,Ec as o,Lv as p,po$1 as r,Ei$1 as s,Re$1 as t,Ib as u,cy as v,mb as w,il as x,fb as y};