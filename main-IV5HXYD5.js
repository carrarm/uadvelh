import{$ as Nn$1,$n as rp,$t as dI,A as Gs$1,An as mD,Ar as z,At as W$1,B as Jr$1,Bn as pD,Bt as _$1,C as Fe$2,Cn as kn$2,Cr as xo$1,D as G,Dn as lg,Dr as yi$3,Dt as Vg,E as Ft$3,Er as yh,Et as VE,F as Ic$1,Fn as my,Ft as Xh,G as Lm,Gn as q,Gt as aI,H as Kf,Hn as pp,Ht as _P,I as Ii$1,In as ng,It as Y,J as Mh,Jn as qp,Jt as bc$1,K as MP,Kn as qh,L as Ip,Ln as nv,Lt as Yf,M as Hh,Mn as mp,Mr as zl$1,Mt as Wh,N as Ht$3,Nn as ms$1,Nr as zo$1,Nt as Wv,O as Ga$2,On as lp,Or as yp,Ot as Vi$1,Pn as mu$1,Q as Ne$2,Qn as rm,Qt as cr$1,R as JI,Rn as og,Rt as Yh,S as F$1,Sn as km,Sr as xh,St as TI,T as Fp,Tn as lD,Tr as yI,Tt as Uh,U as Kh,Un as pr$1,Ut as _e$1,Vn as pl$1,Vt as _I,W as Lf,Wn as ps$1,Wt as _p,X as NI,Xn as re$2,Xt as ce$3,Y as N$2,Yn as qv,Z as NP,Zn as rg,Zt as cp,_ as Dp,_n as ii$3,_t as Sh,a as Be$1,an as ge$2,at as Pm,b as Ec$1,bn as jm,br as wp,bt as So$1,c as Bi$2,cn as hc$1,cr as tp,ct as Py,d as CP,dn as hp,dr as up,dt as R,en as dp,er as ry,et as On$2,f as Cd$1,fn as hr$1,fr as vc$1,ft as RP,gn as ig,gt as SP,h as Da$2,hn as iI,hr as wI,ht as Rt$1,i as BE,in as gD,ir as sp,it as PE,j as Hg,jn as mi$3,jr as zh,jt as Wa$2,k as Gh,kn as lr$1,kr as yu$1,l as Bn$2,ln as he$1,lr as uD,lt as Ql$1,m as DP,mn as iD,mr as vu$1,mt as Ro$1,n as $h,nn as eg,nr as sg,nt as Ot$1,o as Bg,on as gi$3,or as tI,ot as Pp,p as DI,pn as ht$1,pr as vn,pt as Rn$1,q as Me$1,qn as qo$3,qt as bP,r as AP,rn as ft$2,rr as so$1,rt as Oy,s as Bh,sn as gt$1,sr as tg,st as Pt$1,t as $E,tt as Op,u as CI,un as ho,ur as uI,ut as Qp,v as EI,vn as jI,vr as wl$1,vt as Sm,w as Fm,wr as yD,wt as UE,x as Ep,xn as kE,xr as xP,xt as T,y as EP,yn as jh,yr as wm,yt as Sn,z as Jh,zt as ZI}from"./chunk-qjBzelhA.js";var Ko$1=null;function de$2(){return Ko$1}function Fi$1(i){Ko$1??=i}var Ut$2=class{};var St=(()=>{class i{historyGo(e){throw new Error(``)}static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:()=>_$1(qo$2),providedIn:`platform`})}return i})();var qo$2=(()=>{class i extends St{_location;_history;_doc=_$1(So$1);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return de$2().getBaseHref(this._doc)}onPopState(e){let n=de$2().getGlobalEventTarget(this._doc,`window`);return n.addEventListener(`popstate`,e,!1),()=>n.removeEventListener(`popstate`,e)}onHashChange(e){let n=de$2().getGlobalEventTarget(this._doc,`window`);return n.addEventListener(`hashchange`,e,!1),()=>n.removeEventListener(`hashchange`,e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,n,r){this._history.pushState(e,n,r)}replaceState(e,n,r){this._history.replaceState(e,n,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:()=>new i,providedIn:`platform`})}return i})();function Xo$1(i,t){return i?t?i.endsWith(`/`)?t.startsWith(`/`)?i+t.slice(1):i+t:t.startsWith(`/`)?i+t:`${i}/${t}`:i:t}function Yo$1(i){let t=i.search(/#|\?|$/);return i[t-1]===`/`?i.slice(0,t-1)+i.slice(t):i}function $e$1(i){return i&&i[0]!==`?`?`?${i}`:i}var Fn$1=(()=>{class i{historyGo(e){throw new Error(``)}static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:()=>_$1(Cl),providedIn:`root`})}return i})();var Dl=new R(``);var Cl=(()=>{class i extends Fn$1{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,n){super(),this._platformLocation=e,this._baseHref=n??this._platformLocation.getBaseHrefFromDOM()??_$1(So$1).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Xo$1(this._baseHref,e)}path(e=!1){let n=this._platformLocation.pathname+$e$1(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${n}${r}`:n}pushState(e,n,r,o){let a=this.prepareExternalUrl(r+$e$1(o));this._platformLocation.pushState(e,n,a)}replaceState(e,n,r,o){let a=this.prepareExternalUrl(r+$e$1(o));this._platformLocation.replaceState(e,n,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(n){return new(n||i)(Ne$2(St),Ne$2(Dl,8))};static ɵprov=ce$3({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var Jo$2=(()=>{class i{_subject=new Y;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let n=this._locationStrategy.getBaseHref();this._basePath=Nl(Yo$1(Zo$1(n))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,n=``){return this.path()==this.normalize(e+$e$1(n))}normalize(e){return i.stripTrailingSlash(wl(this._basePath,Zo$1(e)))}prepareExternalUrl(e){return e&&e[0]!==`/`&&(e=`/`+e),this._locationStrategy.prepareExternalUrl(e)}go(e,n=``,r=null){this._locationStrategy.pushState(r,``,e,n),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+$e$1(n)),r)}replaceState(e,n=``,r=null){this._locationStrategy.replaceState(r,``,e,n),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+$e$1(n)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(n=>{this._notifyUrlChangeListeners(n.url,n.state)}),()=>{let n=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(n,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e=``,n){this._urlChangeListeners.forEach(r=>r(e,n))}subscribe(e,n,r){return this._subject.subscribe({next:e,error:n??void 0,complete:r??void 0})}static normalizeQueryParams=$e$1;static joinWithSlash=Xo$1;static stripTrailingSlash=Yo$1;static ɵfac=function(n){return new(n||i)(Ne$2(Fn$1))};static ɵprov=ce$3({token:i,factory:()=>El(),providedIn:`root`})}return i})();function El(){return new Jo$2(Ne$2(Fn$1))}function wl(i,t){if(!i||!t.startsWith(i))return t;let e=t.substring(i.length);return e===``||[`/`,`;`,`?`,`#`].includes(e[0])?e:t}function Zo$1(i){return i.replace(/\/index\.html$/,``)}function Nl(i){if((/* @__PURE__ */ new RegExp(`^(https?:)?//`)).test(i)){let[,e]=i.split(/\/\/[^\/]+/);return e}return i}var Ri$2=(()=>{class i{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=_$1(re$2);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let n=this._viewContainerRef;if(this._viewRef&&n.remove(n.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=n.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector===`outlet`?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,n,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,n,r):!1,get:(e,n,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,n,r)}})}static ɵfac=function(n){return new(n||i)(gi$3(mi$3))};static ɵdir=VE({type:i,selectors:[[``,`ngTemplateOutlet`,``]],inputs:{ngTemplateOutletContext:`ngTemplateOutletContext`,ngTemplateOutlet:`ngTemplateOutlet`,ngTemplateOutletInjector:`ngTemplateOutletInjector`},features:[rm]})}return i})();function Ht$2(i,t){t=encodeURIComponent(t);for(let e of i.split(`;`)){let n=e.indexOf(`=`),[r,o]=n==-1?[e,``]:[e.slice(0,n),e.slice(n+1)];if(r.trim()!==t)continue;let a=o;try{a=decodeURIComponent(o)}catch(s){}return a.length>1&&a[0]===`"`&&a[a.length-1]===`"`&&(a=a.slice(1,-1)),a}return null}var Oi$2=`browser`;function Qo$2(i){return i===Oi$2}var $t$1=class{_doc;constructor(t){this._doc=t}manager};var Tn$1=(()=>{class i extends $t$1{constructor(e){super(e)}supports(e){return!0}addEventListener(e,n,r,o){return e.addEventListener(n,r,o),()=>this.removeEventListener(e,n,r,o)}removeEventListener(e,n,r,o){return e.removeEventListener(n,r,o)}static ɵfac=function(n){return new(n||i)(Ne$2(So$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac})}return i})();var kn$1=new R(``);var Bi$1=(()=>{class i{_zone;_plugins;_eventNameToPlugin=/* @__PURE__ */ new Map;constructor(e,n){this._zone=n,e.forEach(a=>{a.manager=this});let r=e.filter(a=>!(a instanceof Tn$1));this._plugins=r.slice().reverse();let o=e.find(a=>a instanceof Tn$1);o&&this._plugins.push(o)}addEventListener(e,n,r,o){return this._findPluginFor(n).addEventListener(e,n,r,o)}getZone(){return this._zone}_findPluginFor(e){let n=this._eventNameToPlugin.get(e);if(n)return n;if(n=this._plugins.find(o=>o.supports(e)),!n)throw new N$2(-5101,!1);return this._eventNameToPlugin.set(e,n),n}static ɵfac=function(n){return new(n||i)(Ne$2(kn$1),Ne$2(Me$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac})}return i})();var ki$2=`ng-app-id`;function ea$1(i){for(let t of i)t.remove()}function ta$1(i,t){let e=t.createElement(`style`);return e.textContent=i,e}function Fl(i,t,e,n){let r=i.head?.querySelectorAll(`style[${ki$2}="${t}"],link[${ki$2}="${t}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute(ki$2),o instanceof HTMLLinkElement?n.set(o.href.slice(o.href.lastIndexOf(`/`)+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Li$1(i,t){let e=t.createElement(`link`);return e.setAttribute(`rel`,`stylesheet`),e.setAttribute(`href`,i),e}var ji$1=(()=>{class i{doc;appId;nonce;inline=/* @__PURE__ */ new Map;external=/* @__PURE__ */ new Map;hosts=/* @__PURE__ */ new Set;constructor(e,n,r,o={}){this.doc=e,this.appId=n,this.nonce=r,Fl(e,n,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,n){for(let r of e)this.addUsage(r,this.inline,ta$1);n?.forEach(r=>this.addUsage(r,this.external,Li$1))}removeStyles(e,n){for(let r of e)this.removeUsage(r,this.inline);n?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,n,r){let o=n.get(e);o?o.usage++:n.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,r(e,this.doc)))})}removeUsage(e,n){let r=n.get(e);r&&(r.usage--,r.usage<=0&&(ea$1(r.elements),n.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])ea$1(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[n,{elements:r}]of this.inline)r.push(this.addElement(e,ta$1(n,this.doc)));for(let[n,{elements:r}]of this.external)r.push(this.addElement(e,Li$1(n,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let n of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of n.elements)o.parentNode===e?o.remove():r.push(o);n.elements=r}}addElement(e,n){return this.nonce&&n.setAttribute(`nonce`,this.nonce),e.appendChild(n)}static ɵfac=function(n){return new(n||i)(Ne$2(So$1),Ne$2(mu$1),Ne$2(Bg,8),Ne$2(Vg))};static ɵprov=ce$3({token:i,factory:i.ɵfac})}return i})();var Pi$2={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var zi$1=/%COMP%/g;var ia$1=`%COMP%`;var Tl=`_nghost-${ia$1}`;var Rl=`_ngcontent-${ia$1}`;var Ol=!0;var kl=new R(``,{factory:()=>Ol});var Pl=new R(``);function Ll(i){return Rl.replace(zi$1,i)}function Vl(i){return Tl.replace(zi$1,i)}function ra$1(i,t){return t.map(e=>e.replace(zi$1,i))}var Ui$1=(()=>{class i{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=/* @__PURE__ */ new Map;defaultRenderer;cssVarNamespace;constructor(e,n,r,o,a,s,d=null,u=null,m=null){this.eventManager=e,this.sharedStylesHost=n,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=d,this.tracingService=u,this.cssVarNamespace=m??``,this.defaultRenderer=new Gt$2(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,n){if(!e||!n)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,n);return r instanceof On$1?r.applyToHost(e):r instanceof Wt$2&&r.applyStyles(),r}getOrCreateRenderer(e,n){let r=this.rendererByCompId,o=r.get(n.id);if(!o){let a=this.doc,s=this.ngZone,d=this.eventManager,u=this.sharedStylesHost,m=this.removeStylesOnCompDestroy,_=this.tracingService;switch(n.encapsulation){case Pt$1.Emulated:o=new On$1(d,u,n,this.appId,m,a,s,_,this.cssVarNamespace);break;case Pt$1.ShadowDom:return new Rn(d,e,n,a,s,this.nonce,_,this.cssVarNamespace,u);case Pt$1.ExperimentalIsolatedShadowDom:return new Rn(d,e,n,a,s,this.nonce,_,this.cssVarNamespace);default:o=new Wt$2(d,u,n,m,a,s,_,this.cssVarNamespace)}r.set(n.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static ɵfac=function(n){return new(n||i)(Ne$2(Bi$1),Ne$2(Lf),Ne$2(mu$1),Ne$2(kl),Ne$2(So$1),Ne$2(Me$1),Ne$2(Bg),Ne$2(Ht$3,8),Ne$2(Pl,8))};static ɵprov=ce$3({token:i,factory:i.ɵfac})}return i})();var Gt$2=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(t,e,n,r,o=``){this.eventManager=t,this.doc=e,this.ngZone=n,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(t,e){return e?this.doc.createElementNS(Pi$2[e]||e,t):this.doc.createElement(t)}createComment(t){return this.doc.createComment(t)}createText(t){return this.doc.createTextNode(t)}appendChild(t,e){(na$1(t)?t.content:t).appendChild(e)}insertBefore(t,e,n){if(t){let r=na$1(t)?t.content:t;if(n!=null&&n.parentNode!==r)throw new N$2(-5106,!1);r.insertBefore(e,n)}}removeChild(t,e){e.remove()}selectRootElement(t,e){let n=typeof t==`string`?this.doc.querySelector(t):t;if(!n)throw new N$2(-5104,!1);return e||(n.textContent=``),n}parentNode(t){return t.parentNode}nextSibling(t){return t.nextSibling}setAttribute(t,e,n,r){if(r){e=r+`:`+e;let o=Pi$2[r];o?t.setAttributeNS(o,e,n):t.setAttribute(e,n)}else t.setAttribute(e,n)}removeAttribute(t,e,n){if(n){let r=Pi$2[n];r?t.removeAttributeNS(r,e):t.removeAttribute(`${n}:${e}`)}else t.removeAttribute(e)}addClass(t,e){t.classList.add(e)}removeClass(t,e){t.classList.remove(e)}setStyle(t,e,n,r){let o=e.startsWith(`--`);o&&(e=e.replace(`%NS%`,this.cssVarNamespace)),o||r&(zo$1.DashCase|zo$1.Important)?t.style.setProperty(e,n,r&zo$1.Important?`important`:``):t.style[e]=n}removeStyle(t,e,n){let r=e.startsWith(`--`);r&&(e=e.replace(`%NS%`,this.cssVarNamespace)),r||n&zo$1.DashCase?t.style.removeProperty(e):t.style[e]=``}setProperty(t,e,n){t!=null&&(t[e]=n)}setValue(t,e){t.nodeValue=e}listen(t,e,n,r){if(typeof t==`string`&&(t=de$2().getGlobalEventTarget(this.doc,t),!t))throw new N$2(-5102,!1);let o=this.decoratePreventDefault(n);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(t,e,o)),this.eventManager.addEventListener(t,e,o,r)}decoratePreventDefault(t){return e=>{if(e===`__ngUnwrap__`)return t;t(e)===!1&&e.preventDefault()}}};function na$1(i){return i.tagName===`TEMPLATE`&&i.content!==void 0}var Rn=class extends Gt$2{hostEl;sharedStylesHost;shadowRoot;constructor(t,e,n,r,o,a,s,d,u){super(t,r,o,s,d),this.hostEl=e,this.sharedStylesHost=u,this.shadowRoot=e.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let m=n.styles;m=ra$1(n.id,m).map(T=>T.replace(/%NS%/g,d));for(let T of m){let z=document.createElement(`style`);a&&z.setAttribute(`nonce`,a),z.textContent=T,this.shadowRoot.appendChild(z)}let _=n.getExternalStyles?.();if(_)for(let T of _){let z=Li$1(T,r);a&&z.setAttribute(`nonce`,a),this.shadowRoot.appendChild(z)}}nodeOrShadowRoot(t){return t===this.hostEl?this.shadowRoot:t}appendChild(t,e){return super.appendChild(this.nodeOrShadowRoot(t),e)}insertBefore(t,e,n){return super.insertBefore(this.nodeOrShadowRoot(t),e,n)}removeChild(t,e){return super.removeChild(null,e)}parentNode(t){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(t)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var Wt$2=class extends Gt$2{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(t,e,n,r,o,a,s,d,u){super(t,o,a,s,d),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let m=n.styles,_=u?ra$1(u,m):m;this.styles=_.map(T=>T.replace(/%NS%/g,d)),this.styleUrls=n.getExternalStyles?.(u)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Oy.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var On$1=class extends Wt$2{contentAttr;hostAttr;constructor(t,e,n,r,o,a,s,d,u){let m=r+`-`+n.id;super(t,e,n,o,a,s,d,u,m),this.contentAttr=Ll(m),this.hostAttr=Vl(m)}applyToHost(t){this.applyStyles(),this.setAttribute(t,this.hostAttr,``)}createElement(t,e){let n=super.createElement(t,e);return super.setAttribute(n,this.contentAttr,``),n}};var Pn$1=class i extends Ut$2{supportsDOMEvents=!0;static makeCurrent(){Fi$1(new i)}onAndCancel(t,e,n,r){return t.addEventListener(e,n,r),()=>{t.removeEventListener(e,n,r)}}dispatchEvent(t,e){t.dispatchEvent(e)}remove(t){t.remove()}createElement(t,e){return e=e||this.getDefaultDocument(),e.createElement(t)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(t){return t.nodeType===Node.ELEMENT_NODE}isShadowRoot(t){return t instanceof DocumentFragment}getGlobalEventTarget(t,e){return e===`window`?window:e===`document`?t:e===`body`?t.body:null}getBaseHref(t){let e=jl();return e==null?null:zl(e)}resetBaseElement(){Kt$1=null}getUserAgent(){return window.navigator.userAgent}getCookie(t){return Ht$2(document.cookie,t)}};var Kt$1=null;function jl(){return Kt$1=Kt$1||document.head.querySelector(`base`),Kt$1?Kt$1.getAttribute(`href`):null}function zl(i){return new URL(i,document.baseURI).pathname}var oa$1=[`alt`,`control`,`meta`,`shift`];var Ul={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var Hl={alt:i=>i.altKey,control:i=>i.ctrlKey,meta:i=>i.metaKey,shift:i=>i.shiftKey};var aa$1=(()=>{class i extends $t$1{constructor(e){super(e)}supports(e){return i.parseEventName(e)!=null}addEventListener(e,n,r,o){let a=i.parseEventName(n),s=i.eventCallback(a.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>de$2().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let n=e.toLowerCase().split(`.`),r=n.shift();if(n.length===0||!(r===`keydown`||r===`keyup`))return null;let o=i._normalizeKey(n.pop()),a=``,s=n.indexOf(`code`);if(s>-1&&(n.splice(s,1),a=`code.`),oa$1.forEach(u=>{let m=n.indexOf(u);m>-1&&(n.splice(m,1),a+=u+`.`)}),a+=o,n.length!=0||o.length===0)return null;let d={};return d.domEventName=r,d.fullKey=a,d}static matchEventFullKeyCode(e,n){let r=Ul[e.key]||e.key,o=``;return n.indexOf(`code.`)>-1&&(r=e.code,o=`code.`),r==null||!r?!1:(r=r.toLowerCase(),r===` `?r=`space`:r===`.`&&(r=`dot`),oa$1.forEach(a=>{if(a!==r){let s=Hl[a];s(e)&&(o+=a+`.`)}}),o+=r,o===n)}static eventCallback(e,n,r){return o=>{i.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>n(o))}}static _normalizeKey(e){return e===`esc`?`escape`:e}static ɵfac=function(n){return new(n||i)(Ne$2(So$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac})}return i})();function $l(i,t,e){return Ii$1(this,null,function*(){let n=W$1({rootComponent:i},Gl(t,e));return NP(n)})}function Gl(i,t){return{platformRef:t?.platformRef,appProviders:[...Zl,...i?.providers??[]],platformProviders:Yl}}function Wl(){Pn$1.makeCurrent()}function Kl(){return new Be$1}function ql(){return Sm(document),document}var Yl=[{provide:Vg,useValue:Oi$2},{provide:yu$1,useValue:Wl,multi:!0},{provide:So$1,useFactory:ql}];var Zl=[{provide:ms$1,useValue:`root`},{provide:Be$1,useFactory:Kl},{provide:kn$1,useClass:Tn$1,multi:!0},{provide:kn$1,useClass:aa$1,multi:!0},Ui$1,{provide:Lf,useClass:ji$1},{provide:ji$1,useExisting:Lf},Bi$1,{provide:lr$1,useExisting:Ui$1},[]];var ke$1=class i{headers;normalizedNames=/* @__PURE__ */ new Map;lazyInit;lazyUpdate=null;constructor(t){t?typeof t==`string`?this.lazyInit=()=>{this.headers=/* @__PURE__ */ new Map,t.split(`
`).forEach(e=>{let n=e.indexOf(`:`);if(n>0){let r=e.slice(0,n),o=e.slice(n+1).trim();this.addHeaderEntry(r,o)}})}:typeof Headers<`u`&&t instanceof Headers?(this.headers=/* @__PURE__ */ new Map,t.forEach((e,n)=>{this.addHeaderEntry(n,e)})):this.lazyInit=()=>{this.headers=/* @__PURE__ */ new Map,Object.entries(t).forEach(([e,n])=>{this.setHeaderEntries(e,n)})}:this.headers=/* @__PURE__ */ new Map}has(t){return this.init(),this.headers.has(t.toLowerCase())}get(t){this.init();let e=this.headers.get(t.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(t){return this.init(),this.headers.get(t.toLowerCase())||null}append(t,e){return this.clone({name:t,value:e,op:`a`})}set(t,e){return this.clone({name:t,value:e,op:`s`})}delete(t,e){return this.clone({name:t,value:e,op:`d`})}maybeSetNormalizedName(t,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,t)}init(){this.lazyInit&&(this.lazyInit instanceof i?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(t=>this.applyUpdate(t)),this.lazyUpdate=null))}copyFrom(t){t.init();for(let[e,n]of t.headers.entries())this.headers.set(e,n),this.normalizedNames.set(e,t.normalizedNames.get(e))}clone(t){let e=new i;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof i?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([t]),e}applyUpdate(t){let e=t.name.toLowerCase();switch(t.op){case`a`:case`s`:let n=t.value;if(typeof n==`string`&&(n=[n]),n.length===0)return;this.maybeSetNormalizedName(t.name,e);let r=t.op===`a`?(this.headers.get(e)||[]).slice():[];r.push(...n),this.headers.set(e,r);break;case`d`:let o=t.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(d=>a.indexOf(d)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}}}addHeaderEntry(t,e){let n=t.toLowerCase();this.maybeSetNormalizedName(t,n),this.headers.has(n)?this.headers.get(n).push(e):this.headers.set(n,[e])}setHeaderEntries(t,e){let n=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=t.toLowerCase();this.headers.set(r,n),this.maybeSetNormalizedName(t,r)}forEach(t){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>t(this.normalizedNames.get(e),this.headers.get(e)))}};var Gi$1=class{map=/* @__PURE__ */ new Map;set(t,e){return this.map.set(t,e),this}get(t){return this.map.has(t)||this.map.set(t,t.defaultValue()),this.map.get(t)}delete(t){return this.map.delete(t),this}has(t){return this.map.has(t)}keys(){return this.map.keys()}};var Wi$1=class{encodeKey(t){return sa$1(t)}encodeValue(t){return sa$1(t)}decodeKey(t){return decodeURIComponent(t)}decodeValue(t){return decodeURIComponent(t)}};function Xl(i,t){let e=/* @__PURE__ */ new Map;return i.length>0&&i.replace(/^\?/,``).split(`&`).forEach(r=>{let o=r.indexOf(`=`),[a,s]=o==-1?[t.decodeKey(r),``]:[t.decodeKey(r.slice(0,o)),t.decodeValue(r.slice(o+1))],d=e.get(a)||[];d.push(s),e.set(a,d)}),e}var Jl=/[&+#]/g;function sa$1(i){return encodeURI(i).replace(Jl,encodeURIComponent)}function Ln$1(i){return`${i}`}var Oe$1=class i{map;encoder;updates=null;cloneFrom=null;constructor(t={}){if(this.encoder=t.encoder||new Wi$1,t.fromString){if(t.fromObject)throw new N$2(2805,!1);this.map=Xl(t.fromString,this.encoder)}else t.fromObject?(this.map=/* @__PURE__ */ new Map,Object.keys(t.fromObject).forEach(e=>{let n=t.fromObject[e],r=Array.isArray(n)?n.map(Ln$1):[Ln$1(n)];this.map.set(e,r)})):this.map=null}has(t){return this.init(),this.map.has(t)}get(t){this.init();let e=this.map.get(t);return e?e[0]:null}getAll(t){return this.init(),this.map.get(t)||null}keys(){return this.init(),Array.from(this.map.keys())}append(t,e){return this.clone({param:t,value:e,op:`a`})}appendAll(t){let e=[];return Object.keys(t).forEach(n=>{let r=t[n];Array.isArray(r)?r.forEach(o=>{e.push({param:n,value:o,op:`a`})}):e.push({param:n,value:r,op:`a`})}),this.clone(e)}set(t,e){return this.clone({param:t,value:e,op:`s`})}delete(t,e){return this.clone({param:t,value:e,op:`d`})}toString(){return this.init(),this.keys().map(t=>{let e=this.encoder.encodeKey(t);return this.map.get(t).map(n=>e+`=`+this.encoder.encodeValue(n)).join(`&`)}).filter(t=>t!==``).join(`&`)}clone(t){let e=new i({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(t),e}init(){if(this.map===null&&(this.map=/* @__PURE__ */ new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[t,e]of this.cloneFrom.map.entries())this.map.set(t,e);this.updates.forEach(t=>{switch(t.op){case`a`:case`s`:let e=t.op===`a`?(this.map.get(t.param)||[]).slice():[];e.push(Ln$1(t.value)),this.map.set(t.param,e);break;case`d`:if(t.value!==void 0){let n=(this.map.get(t.param)||[]).slice(),r=n.indexOf(Ln$1(t.value));r!==-1&&n.splice(r,1),n.length>0?this.map.set(t.param,n):this.map.delete(t.param)}else{this.map.delete(t.param);break}}}),this.cloneFrom=this.updates=null}}};function Ql(i){switch(i){case`DELETE`:case`GET`:case`HEAD`:case`OPTIONS`:case`JSONP`:return!1;default:return!0}}function la$1(i){return typeof ArrayBuffer<`u`&&i instanceof ArrayBuffer}function da$1(i){return typeof Blob<`u`&&i instanceof Blob}function ca$1(i){return typeof FormData<`u`&&i instanceof FormData}function ed(i){return typeof URLSearchParams<`u`&&i instanceof URLSearchParams}var Hi$1=`Content-Type`;var ua$1=`Accept`;var pa$1=`text/plain`;var ha$1=`application/json`;var td=`${ha$1}, ${pa$1}, */*`;var Dt=class i{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType=`json`;method;params;urlWithParams;transferCache;timeout;constructor(t,e,n,r){this.url=e,this.method=t.toUpperCase();let o;if(Ql(this.method)||r?(this.body=n!==void 0?n:null,o=r):o=n,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout==`number`){if(o.timeout<1||!Number.isInteger(o.timeout))throw new N$2(2822,``);this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new ke$1,this.context??=new Gi$1,!this.params)this.params=new Oe$1,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,d=``,u=e.indexOf(`#`);u!==-1&&(d=e.substring(u),s=e.substring(0,u));let m=s.indexOf(`?`),_=m===-1?`?`:m<s.length-1?`&`:``;this.urlWithParams=s+_+a+d}}}serializeBody(){return this.body===null?null:typeof this.body==`string`||la$1(this.body)||da$1(this.body)||ca$1(this.body)||ed(this.body)?this.body:this.body instanceof Oe$1?this.body.toString():typeof this.body==`object`||typeof this.body==`boolean`||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||ca$1(this.body)?null:da$1(this.body)?this.body.type||null:la$1(this.body)?null:typeof this.body==`string`?pa$1:this.body instanceof Oe$1?`application/x-www-form-urlencoded;charset=UTF-8`:typeof this.body==`object`||typeof this.body==`number`||typeof this.body==`boolean`?ha$1:null}clone(t={}){let e=t.method||this.method,n=t.url||this.url,r=t.responseType||this.responseType,o=t.keepalive??this.keepalive,a=t.priority||this.priority,s=t.cache||this.cache,d=t.mode||this.mode,u=t.redirect||this.redirect,m=t.credentials||this.credentials,_=t.referrer??this.referrer,T=t.integrity||this.integrity,z=t.referrerPolicy||this.referrerPolicy,ee=t.transferCache??this.transferCache,k=t.timeout??this.timeout,P=t.body!==void 0?t.body:this.body,ue=t.withCredentials??this.withCredentials,se=t.reportProgress??this.reportProgress,we=t.reportUploadProgress??this.reportUploadProgress,et=t.reportDownloadProgress??this.reportDownloadProgress,ve=t.headers||this.headers,tt=t.params||this.params,nt=t.context??this.context;return t.setHeaders!==void 0&&(ve=Object.keys(t.setHeaders).reduce((Ve,_e)=>Ve.set(_e,t.setHeaders[_e]),ve)),t.setParams&&(tt=Object.keys(t.setParams).reduce((Ve,_e)=>Ve.set(_e,t.setParams[_e]),tt)),new i(e,n,P,{params:tt,headers:ve,context:nt,reportProgress:se,reportUploadProgress:we,reportDownloadProgress:et,responseType:r,withCredentials:ue,transferCache:ee,keepalive:o,cache:s,priority:a,timeout:k,mode:d,redirect:u,credentials:m,referrer:_,integrity:T,referrerPolicy:z})}};var lt$1=(function(i){return i[i.Sent=0]=`Sent`,i[i.UploadProgress=1]=`UploadProgress`,i[i.ResponseHeader=2]=`ResponseHeader`,i[i.DownloadProgress=3]=`DownloadProgress`,i[i.Response=4]=`Response`,i[i.User=5]=`User`,i})(lt$1||{});var qt$1=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(t,e=200,n=`OK`){this.headers=t.headers||new ke$1,this.status=t.status!==void 0?t.status:e,this.statusText=t.statusText||n,this.url=t.url||null,this.redirected=t.redirected,this.responseType=t.responseType,this.ok=this.status>=200&&this.status<300}};var Ki$1=class i extends qt$1{constructor(t={}){super(t)}type=lt$1.ResponseHeader;clone(t={}){return new i({headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0})}};var Yt$2=class i extends qt$1{body;constructor(t={}){super(t),this.body=t.body!==void 0?t.body:null}type=lt$1.Response;clone(t={}){return new i({body:t.body!==void 0?t.body:this.body,headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0,redirected:t.redirected??this.redirected,responseType:t.responseType??this.responseType})}};var st$2=class extends qt$1{name=`HttpErrorResponse`;message;error;ok=!1;constructor(t){super(t,0,`Unknown Error`),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${t.url||`(unknown url)`}`:this.message=`Http failure response for ${t.url||`(unknown url)`}: ${t.status} ${t.statusText}`,this.error=t.error||null}};var nd=200;var id=/^\)\]\}',?\n/;var rd=new R(``,{factory:()=>null});var od=(()=>{class i{fetchImpl=_$1(qi$1,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=_$1(Me$1);destroyRef=_$1(ge$2);maxResponseSize=_$1(rd);handle(e){return new T(n=>{let r=new AbortController,o=!1,a={next:d=>{d.type===lt$1.Response&&(o=!0),n.next(d)},error:d=>{o=!0,n.error(d)},complete:()=>{o=!0,n.complete()}};this.doRequest(e,r.signal,a).then(Yi$1,d=>a.error(new st$2({error:d})));let s;return e.timeout&&(s=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException(`signal timed out`,`TimeoutError`))},e.timeout))),()=>{s!==void 0&&clearTimeout(s),!o&&!r.signal.aborted&&r.abort()}})}doRequest(e,n,r){return Ii$1(this,null,function*(){let o=this.createRequestInit(e),a;try{let P=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,W$1({signal:n},o)));ad(P),r.next({type:lt$1.Sent}),a=yield P}catch(P){r.error(new st$2({error:P,status:P.status??0,statusText:P.statusText,url:e.urlWithParams,headers:P.headers}));return}let s=new ke$1(a.headers),d=a.statusText,u=a.url||e.urlWithParams,m=a.status,_=null,T=e.reportProgress||e.reportDownloadProgress;if(T&&r.next(new Ki$1({headers:s,status:m,statusText:d,url:u})),a.body){let P=a.headers.get(Hi$1)??``,ue=a.headers.get(`content-length`),se=ue!==null?Number(ue):NaN;this.maxResponseSize!==null&&Number.isFinite(se)&&se>this.maxResponseSize&&(yield a.body.cancel(),ma$1(this.maxResponseSize));let we=[],et=a.body.getReader(),ve=0,tt,nt,Ve=typeof Zone<`u`&&Zone.current,_e=!1;if(yield this.ngZone.runOutsideAngular(()=>Ii$1(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield et.cancel(),_e=!0;break}let{done:C,value:c}=yield et.read();if(C)break;if(we.push(c),ve+=c.length,this.maxResponseSize!==null&&ve>this.maxResponseSize&&(yield et.cancel(),ma$1(this.maxResponseSize)),T){nt=e.responseType===`text`?(nt??``)+(tt??=fa$1(P)).decode(c,{stream:!0}):void 0;let w=()=>r.next({type:lt$1.DownloadProgress,total:Number.isFinite(se)?se:void 0,loaded:ve,partialText:nt});Ve?Ve.run(w):w()}}})),_e){r.complete();return}let g=this.concatChunks(we,ve);try{_=this.parseBody(e,g,P,m)}catch(C){r.error(new st$2({error:C,headers:new ke$1(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}m===0&&(m=_?nd:0);let z=m>=200&&m<300,ee=a.redirected,k=a.type;z?(r.next(new Yt$2({body:_,headers:s,status:m,statusText:d,url:u,redirected:ee,responseType:k})),r.complete()):r.error(new st$2({error:_,headers:s,status:m,statusText:d,url:u,redirected:ee,responseType:k}))})}parseBody(e,n,r,o){switch(e.responseType){case`json`:let a=new TextDecoder().decode(n).replace(id,``);if(a===``)return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case`text`:return fa$1(r).decode(n);case`blob`:return new Blob([n],{type:r});case`arraybuffer`:return n.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new N$2(2824,!1);let n={},r;if(r=e.credentials,e.withCredentials&&(r=`include`),e.headers.forEach((o,a)=>n[o]=a.join(`,`)),e.headers.has(ua$1)||(n[ua$1]=td),!e.headers.has(Hi$1)){let o=e.detectContentTypeHeader();o!==null&&(n[Hi$1]=o)}return{body:e.serializeBody(),method:e.method,headers:n,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,n){let r=new Uint8Array(n),o=0;for(let a of e)r.set(a,o),o+=a.length;return r}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var qi$1=class{};function Yi$1(){}function ad(i){i.then(Yi$1,Yi$1)}function ma$1(i){throw new N$2(-2825,!1)}var sd=/charset=\s*["']?([^;"'\s]+)["']?/i;function fa$1(i){let t=i.match(sd);if(t!==null)try{return new TextDecoder(t[1])}catch(e){}return new TextDecoder}var ld=new R(``,{factory:()=>!0});var dd=`XSRF-TOKEN`;var cd=new R(``,{factory:()=>dd});var ud=`X-XSRF-TOKEN`;var md=new R(``,{factory:()=>ud});var fd=(()=>{class i{cookieName=_$1(cd);doc=_$1(So$1);lastCookieString=``;lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||``;return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=Ht$2(e,this.cookieName),this.lastCookieString=e),this.lastToken}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var pd=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:function(n){let r=null;return n?r=new(n||i):r=Ne$2(fd),r},providedIn:`root`})}return i})();function hd(i,t){if(!_$1(ld)||i.method===`GET`||i.method===`HEAD`)return t(i);try{let r=_$1(St).href,{origin:o}=new URL(r),{origin:a}=new URL(i.url,o);if(o!==a)return t(i)}catch(r){return t(i)}let e=_$1(pd).getToken(),n=_$1(md);return e!=null&&!i.headers.has(n)&&(i=i.clone({headers:i.headers.set(n,e)})),t(i)}function gd(i,t){return t(i)}function bd(i,t,e){return(n,r)=>ho(e,()=>t(n,o=>i(o,r)))}var yd=new R(``,{factory:()=>[hd]});var ga$1=new R(``);var vd=new R(``,{factory:()=>!0});var _d=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:function(n){let r=null;return n?r=new(n||i):r=Ne$2(od),r},providedIn:`root`})}return i})();var xd=(()=>{class i{backend;injector;chain=null;pendingTasks=_$1(Gs$1);contributeToStability=_$1(vd);constructor(e,n){this.backend=e,this.injector=n}handle(e){if(this.chain===null){let r=this.injector.get(ba$1,null,{skipSelf:!0}),o=r!==null&&this.backend===r,a=this.injector.get(ga$1,[],o?{self:!0}:void 0),s=Array.from(/* @__PURE__ */ new Set([...this.injector.get(yd),...a]));this.chain=s.reduceRight((d,u)=>bd(d,u,this.injector),gd)}let n=this.chain;if(this.contributeToStability){let r=this.pendingTasks.add();return qp(()=>n(e,o=>this.backend.handle(o))).pipe(Yh(r))}else return qp(()=>n(e,r=>this.backend.handle(r)))}static ɵfac=function(n){return new(n||i)(Ne$2(_d),Ne$2(he$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var ba$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:function(n){let r=null;return n?r=new(n||i):r=Ne$2(xd),r},providedIn:`root`})}return i})();function $i$1(i,t){return W$1({body:t},i)}var Zi$1=(()=>{class i{handler;constructor(e){this.handler=e}request(e,n,r={}){let o;if(e instanceof Dt)o=e;else{let d;r.headers instanceof ke$1?d=r.headers:d=new ke$1(r.headers);let u;r.params&&(r.params instanceof Oe$1?u=r.params:u=new Oe$1({fromObject:r.params})),o=new Dt(e,n,r.body!==void 0?r.body:null,{headers:d,context:r.context,params:u,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||`json`,withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let a=Mh(o).pipe(Gh(d=>this.handler.handle(d)));if(e instanceof Dt||r.observe===`events`)return a;let s=a.pipe(kn$2(d=>d instanceof Yt$2));switch(r.observe||`body`){case`body`:switch(o.responseType){case`arraybuffer`:return s.pipe(ht$1(d=>{if(d.body!==null&&!(d.body instanceof ArrayBuffer))throw new N$2(2806,!1);return d.body}));case`blob`:return s.pipe(ht$1(d=>{if(d.body!==null&&!(d.body instanceof Blob))throw new N$2(2807,!1);return d.body}));case`text`:return s.pipe(ht$1(d=>{if(d.body!==null&&typeof d.body!=`string`)throw new N$2(2808,!1);return d.body}));default:return s.pipe(ht$1(d=>d.body))}case`response`:return s;default:throw new N$2(2809,!1)}}delete(e,n={}){return this.request(`DELETE`,e,n)}get(e,n={}){return this.request(`GET`,e,n)}head(e,n={}){return this.request(`HEAD`,e,n)}jsonp(e,n){return this.request(`JSONP`,e,{params:new Oe$1().append(n,`JSONP_CALLBACK`),observe:`body`,responseType:`json`})}options(e,n={}){return this.request(`OPTIONS`,e,n)}patch(e,n,r={}){return this.request(`PATCH`,e,$i$1(r,n))}post(e,n,r={}){return this.request(`POST`,e,$i$1(r,n))}put(e,n,r={}){return this.request(`PUT`,e,$i$1(r,n))}static ɵfac=function(n){return new(n||i)(Ne$2(ba$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var ih=(()=>{class i{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||``}static ɵfac=function(n){return new(n||i)(Ne$2(So$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var Zt$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:function(n){let r=null;return n?r=new(n||i):r=Ne$2(Cd),r},providedIn:`root`})}return i})();var Cd=(()=>{class i extends Zt$1{_doc=_$1(So$1);sanitize(e,n){if(n==null)return null;switch(e){case z.NONE:return n;case z.HTML:return Wa$2(n,`HTML`)?Ft$3(n):ry(this._doc,String(n)).toString();case z.STYLE:return Wa$2(n,`Style`)?Ft$3(n):n;case z.SCRIPT:if(Wa$2(n,`Script`))return Ft$3(n);throw new N$2(5200,!1);case z.URL:return Wa$2(n,`URL`)?Ft$3(n):Ga$2(String(n));case z.RESOURCE_URL:if(Wa$2(n,`ResourceURL`))return Ft$3(n);throw new N$2(-5201,!1);default:throw new N$2(5202,!1)}}bypassSecurityTrustHtml(e){return km(e)}bypassSecurityTrustStyle(e){return Lm(e)}bypassSecurityTrustScript(e){return Pm(e)}bypassSecurityTrustUrl(e){return Fm(e)}bypassSecurityTrustResourceUrl(e){return jm(e)}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Vn$1=/* @__PURE__ */ new WeakMap;var ge$1=(()=>{class i{_appRef;_injector=_$1(re$2);_environmentInjector=_$1(he$1);load(e){let n=this._appRef=this._appRef||this._injector.get(yi$3),r=Vn$1.get(n);r||(r={loaders:/* @__PURE__ */ new Set,refs:[]},Vn$1.set(n,r),n.onDestroy(()=>{Vn$1.get(n)?.refs.forEach(o=>o.destroy()),Vn$1.delete(n)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(AP(e,{environmentInjector:this._environmentInjector})))}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var jn$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=kE({type:i,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(n,r){},styles:[`.cdk-visually-hidden {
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
`],encapsulation:2})}return i})();var Bn$1;function wd(){if(Bn$1===void 0&&(Bn$1=null,typeof window<`u`)){let i=window;if(i.trustedTypes!==void 0)try{Bn$1=i.trustedTypes.createPolicy(`angular#components`,{createHTML:t=>t})}catch(t){console.error(t)}}return Bn$1}function dt$1(i){return wd()?.createHTML(i)||i}function ya$1(i,t,e){i.innerHTML=dt$1(e.sanitize(z.HTML,t)||``)}function va$1(i){return Error(`Unable to find icon with the name "${i}"`)}function Nd(){return Error(`Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.`)}function _a$1(i){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${i}".`)}function xa$1(i){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${i}".`)}var Pe$1=class{url;svgText;options;svgElement=null;constructor(t,e,n){this.url=t,this.svgText=e,this.options=n}};var Da$1=(()=>{class i{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=/* @__PURE__ */ new Map;_iconSetConfigs=/* @__PURE__ */ new Map;_cachedIconsByUrl=/* @__PURE__ */ new Map;_inProgressUrlFetches=/* @__PURE__ */ new Map;_fontCssClassesByAlias=/* @__PURE__ */ new Map;_resolvers=[];_defaultFontSetClass;constructor(e,n,r,o){this._httpClient=e,this._sanitizer=n,this._errorHandler=o,this._document=r}addSvgIcon(e,n,r){return this.addSvgIconInNamespace(``,e,n,r)}addSvgIconLiteral(e,n,r){return this.addSvgIconLiteralInNamespace(``,e,n,r)}addSvgIconInNamespace(e,n,r,o){return this._addSvgIconConfig(e,n,new Pe$1(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,n,r,o){let a=this._sanitizer.sanitize(z.HTML,r);if(!a)throw xa$1(r);let s=dt$1(a);return this._addSvgIconConfig(e,n,new Pe$1(``,s,o))}addSvgIconSet(e,n){return this.addSvgIconSetInNamespace(``,e,n)}addSvgIconSetLiteral(e,n){return this.addSvgIconSetLiteralInNamespace(``,e,n)}addSvgIconSetInNamespace(e,n,r){return this._addSvgIconSetConfig(e,new Pe$1(n,null,r))}addSvgIconSetLiteralInNamespace(e,n,r){let o=this._sanitizer.sanitize(z.HTML,n);if(!o)throw xa$1(n);let a=dt$1(o);return this._addSvgIconSetConfig(e,new Pe$1(``,a,r))}registerFontClassAlias(e,n=e){return this._fontCssClassesByAlias.set(e,n),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=Ad(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let n=this._sanitizer.sanitize(z.RESOURCE_URL,e);if(!n)throw _a$1(e);let r=this._cachedIconsByUrl.get(n);return r?Mh(zn$1(r)):this._loadSvgIconFromConfig(new Pe$1(e,null)).pipe(sg(o=>this._cachedIconsByUrl.set(n,o)),ht$1(o=>zn$1(o)))}getNamedSvgIcon(e,n=``){let r=Sa$1(n,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(n,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(n);return a?this._getSvgFromIconSetConfigs(e,a):Sh(va$1(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Mh(zn$1(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(ht$1(n=>zn$1(n)))}_getSvgFromIconSetConfigs(e,n){let r=this._extractIconWithNameFromAnySet(e,n);if(r)return Mh(r);let o=n.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(pl$1(s=>{let u=`Loading icon set URL: ${this._sanitizer.sanitize(z.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(u)),Mh(null)})));return Bh(o).pipe(ht$1(()=>{let a=this._extractIconWithNameFromAnySet(e,n);if(!a)throw va$1(e);return a}))}_extractIconWithNameFromAnySet(e,n){for(let r=n.length-1;r>=0;r--){let o=n[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(sg(n=>e.svgText=n),ht$1(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Mh(null):this._fetchIcon(e).pipe(sg(n=>e.svgText=n))}_extractSvgIconFromSet(e,n,r){let o=e.querySelector(`[id="${n}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute(`id`),a.nodeName.toLowerCase()===`svg`)return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()===`symbol`)return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(dt$1(`<svg></svg>`));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let n=this._document.createElement(`DIV`);n.innerHTML=e;let r=n.querySelector(`svg`);if(!r)throw Error(`<svg> tag not found`);return r}_toSvgElement(e){let n=this._svgElementFromString(dt$1(`<svg></svg>`)),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o],d=a.toLowerCase();d!==`id`&&!d.startsWith(`on`)&&n.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&n.appendChild(e.childNodes[o].cloneNode(!0));return n}_setSvgAttributes(e,n){return e.setAttribute(`fit`,``),e.setAttribute(`height`,`100%`),e.setAttribute(`width`,`100%`),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),e.setAttribute(`focusable`,`false`),n&&n.viewBox&&e.setAttribute(`viewBox`,n.viewBox),e}_fetchIcon(e){let{url:n,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw Nd();if(n==null)throw Error(`Cannot fetch icon from URL "${n}".`);let a=this._sanitizer.sanitize(z.RESOURCE_URL,n);if(!a)throw _a$1(n);let s=this._inProgressUrlFetches.get(a);if(s)return s;let d=this._httpClient.get(a,{responseType:`text`,withCredentials:o}).pipe(ht$1(u=>dt$1(u)),Yh(()=>this._inProgressUrlFetches.delete(a)),Bi$2());return this._inProgressUrlFetches.set(a,d),d}_addSvgIconConfig(e,n,r){return this._svgIconConfigs.set(Sa$1(e,n),r),this}_addSvgIconSetConfig(e,n){let r=this._iconSetConfigs.get(e);return r?r.push(n):this._iconSetConfigs.set(e,[n]),this}_svgElementFromConfig(e){if(!e.svgElement){let n=this._svgElementFromString(e.svgText);this._setSvgAttributes(n,e.options),e.svgElement=n}return e.svgElement}_getIconConfigFromResolvers(e,n){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](n,e);if(o)return Md(o)?new Pe$1(o.url,null,o.options):new Pe$1(o,null)}}static ɵfac=function(n){return new(n||i)(Ne$2(Zi$1,8),Ne$2(Zt$1),Ne$2(So$1,8),Ne$2(Be$1))};static ɵprov=ce$3({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();function zn$1(i){return i.cloneNode(!0)}function Sa$1(i,t){return i+`:`+t}function Md(i){return!!(i.url&&i.options)}function Ad(i){let t=null,e=!1;return i.fonts&&typeof i.fonts.forEach==`function`&&i.fonts.forEach(n=>{let r=n.family.replace(/['"]/g,``).trim().toLowerCase();(r===`material icons`||r.startsWith(`material icons `))&&(e=!0),r.startsWith(`material symbols rounded`)?t=`rounded`:r.startsWith(`material symbols sharp`)?t=`sharp`:r.startsWith(`material symbols`)&&(t=`outlined`)}),[t&&!e?`material-symbols-${t}`:`material-icons`,`mat-ligature-font`]}var Id=new R(`cdk-dir-doc`,{providedIn:`root`,factory:()=>_$1(So$1)});var Fd=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Ca$1(i){let t=i?.toLowerCase()||``;return t===`auto`&&typeof navigator<`u`&&navigator?.language?Fd.test(navigator.language)?`rtl`:`ltr`:t===`rtl`?`rtl`:`ltr`}var Xi$1=(()=>{class i{get value(){return this.valueSignal()}valueSignal=xo$1(`ltr`);change=new Fe$2;constructor(){let e=_$1(Id,{optional:!0});if(e){let n=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(Ca$1(n||r||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Td=new R(`MAT_ICON_DEFAULT_OPTIONS`);var Rd=new R(`mat-icon-location`,{providedIn:`root`,factory:()=>{let i=_$1(So$1),t=i?i.location:null;return{getPathname:()=>t?t.pathname+t.search:``}}});var Ea$1=[`clip-path`,`color-profile`,`src`,`cursor`,`fill`,`filter`,`marker`,`marker-start`,`marker-mid`,`marker-end`,`mask`,`stroke`];var Od=Ea$1.map(i=>`[${i}]`).join(`, `);var kd=/^url\(['"]?#(.*?)['"]?\)$/;var Oh=(()=>{class i{_elementRef=_$1(hr$1);_iconRegistry=_$1(Da$1);_location=_$1(Rd);_errorHandler=_$1(Be$1);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let n=this._cleanupFontValue(e);n!==this._fontSet&&(this._fontSet=n,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let n=this._cleanupFontValue(e);n!==this._fontIcon&&(this._fontIcon=n,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=q.EMPTY;constructor(){let e=_$1(new Qp(`aria-hidden`),{optional:!0}),n=_$1(Td,{optional:!0});n&&(n.color&&(this.color=this._defaultColor=n.color),n.fontSet&&(this.fontSet=n.fontSet)),e||this._elementRef.nativeElement.setAttribute(`aria-hidden`,`true`)}_splitIconName(e){if(!e)return[``,``];let n=e.split(`:`);switch(n.length){case 1:return[``,n[0]];case 2:return n;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let n=this._location.getPathname();n!==this._previousPath&&(this._previousPath=n,this._prependPathToReferences(n))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let n=this._location.getPathname();this._previousPath=n,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(n),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,n=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();n--;){let r=e.childNodes[n];(r.nodeType!==1||r.nodeName.toLowerCase()===`svg`)&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,n=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),n.forEach(r=>e.classList.add(r)),this._previousFontSetClass=n,this.fontIcon!==this._previousFontIconClass&&!n.includes(`mat-ligature-font`)&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e==`string`?e.trim().split(` `)[0]:e}_prependPathToReferences(e){let n=this._elementsWithExternalReferences,r=e.startsWith(`//`)?`/.${e}`:e;n&&n.forEach((o,a)=>{o.forEach(s=>{a.setAttribute(s.name,`url('${r}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let n=e.querySelectorAll(Od),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||/* @__PURE__ */ new Map;for(let o=0;o<n.length;o++)Ea$1.forEach(a=>{let s=n[o],d=s.getAttribute(a),u=d?d.match(kd):null;if(u){let m=r.get(s);m||(m=[],r.set(s,m)),m.push({name:a,value:u[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[n,r]=this._splitIconName(e);n&&(this._svgNamespace=n),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,n).pipe(Vi$1(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${n}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){return kE({type:i,selectors:[[`mat-icon`]],hostAttrs:[`role`,`img`,1,`mat-icon`,`notranslate`],hostVars:10,hostBindings:function(r,o){r&2&&(cp(`data-mat-icon-type`,o._usingFontIcon()?`font`:`svg`)(`data-mat-icon-name`,o._svgName||o.fontIcon)(`data-mat-icon-namespace`,o._svgNamespace||o.fontSet)(`fontIcon`,o._usingFontIcon()?o.fontIcon:null),jI(o.color?`mat-`+o.color:``),_p(`mat-icon-inline`,o.inline)(`mat-icon-no-color`,o.color!==`primary`&&o.color!==`accent`&&o.color!==`warn`))},inputs:{color:`color`,inline:[2,`inline`,`inline`,MP],svgIcon:`svgIcon`,fontSet:`fontSet`,fontIcon:`fontIcon`},exportAs:[`matIcon`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,o){r&1&&(DI(),wI(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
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
`],encapsulation:2})})()}return i})();function Xt$2(i){return i.buttons===0||i.detail===0}function Jt$1(i){let t=i.touches&&i.touches[0]||i.changedTouches&&i.changedTouches[0];return!!t&&t.identifier===-1&&(t.radiusX==null||t.radiusX===1)&&(t.radiusY==null||t.radiusY===1)}var Ji$1;function wa$1(){if(Ji$1==null){let i=typeof document<`u`?document.head:null;Ji$1=!!(i&&(i.createShadowRoot||i.attachShadow))}return Ji$1}function Qi$1(i){if(wa$1()){let t=i.getRootNode?i.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&t instanceof ShadowRoot)return t}return null}function Pd(){let i=typeof document<`u`&&document?document.activeElement:null;for(;i&&i.shadowRoot;){let t=i.shadowRoot.activeElement;if(t===i)break;i=t}return i}function be$1(i){if(i.composedPath)try{return i.composedPath()[0]}catch(t){}return i.target}var er$1;try{er$1=typeof Intl<`u`&&Intl.v8BreakIterator}catch(i){er$1=!1}var j=(()=>{class i{_platformId=_$1(Vg);isBrowser=this._platformId?Qo$2(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||er$1)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Qt$1;function Na$1(){if(Qt$1==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>Qt$1=!0}))}finally{Qt$1=Qt$1||!1}return Qt$1}function Ct$1(i){return Na$1()?i:!!i.capture}function Ma$1(i,t=0){return Aa$1(i)?Number(i):arguments.length===2?t:0}function Aa$1(i){return!isNaN(parseFloat(i))&&!isNaN(Number(i))}function ye(i){return i instanceof hr$1?i.nativeElement:i}var Ia$1=new R(`cdk-input-modality-detector-options`);var Fa$1={ignoreKeys:[18,17,224,91,16]};var Ta$1=650;var tr$1={passive:!0,capture:!0};var Ra$1=(()=>{class i{_platform=_$1(j);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Nn$1(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(n=>n===e.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=be$1(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Ta$1||(this._modality.next(Xt$2(e)?`keyboard`:`mouse`),this._mostRecentTarget=be$1(e))};_onTouchstart=e=>{if(Jt$1(e)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=be$1(e)};constructor(){let e=_$1(Me$1),n=_$1(So$1),r=_$1(Ia$1,{optional:!0});if(this._options=W$1(W$1({},Fa$1),r),this.modalityDetected=this._modality.pipe(tg(1)),this.modalityChanged=this.modalityDetected.pipe(zh()),this._platform.isBrowser){let o=_$1(lr$1).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(n,`keydown`,this._onKeydown,tr$1),o.listen(n,`mousedown`,this._onMousedown,tr$1),o.listen(n,`touchstart`,this._onTouchstart,tr$1)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var en$1=(function(i){return i[i.IMMEDIATE=0]=`IMMEDIATE`,i[i.EVENTUAL=1]=`EVENTUAL`,i})(en$1||{});var Oa$1=new R(`cdk-focus-monitor-default-options`);var Un$1=Ct$1({passive:!0,capture:!0});var nr$1=(()=>{class i{_ngZone=_$1(Me$1);_platform=_$1(j);_inputModalityDetector=_$1(Ra$1);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=/* @__PURE__ */ new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=/* @__PURE__ */ new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=_$1(So$1);_stopInputModalityDetector=new Y;constructor(){let e=_$1(Oa$1,{optional:!0});this._detectionMode=e?.detectionMode||en$1.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let n=be$1(e);for(let r=n;r;r=r.parentElement)e.type===`focus`?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,n=!1){let r=ye(e);if(!this._platform.isBrowser||r.nodeType!==1)return Mh();let o=Qi$1(r)||this._document,a=this._elementInfo.get(r);if(a)return n&&(a.checkChildren=!0),a.subject;let s={checkChildren:n,subject:new Y,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let n=ye(e),r=this._elementInfo.get(n);r&&(r.subject.complete(),this._setClasses(n),this._elementInfo.delete(n),this._removeGlobalListeners(r))}focusVia(e,n,r){let o=ye(e);o===this._document.activeElement?this._getClosestElementsInfo(o).forEach(([s,d])=>this._originChanged(s,n,d)):(this._setOrigin(n),typeof o.focus==`function`&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,n)=>this.stopMonitoring(n))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?`mouse`:`program`}_shouldBeAttributedToTouch(e){return this._detectionMode===en$1.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,n){e.classList.toggle(`cdk-focused`,!!n),e.classList.toggle(`cdk-touch-focused`,n===`touch`),e.classList.toggle(`cdk-keyboard-focused`,n===`keyboard`),e.classList.toggle(`cdk-mouse-focused`,n===`mouse`),e.classList.toggle(`cdk-program-focused`,n===`program`)}_setOrigin(e,n=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e===`touch`&&n,this._detectionMode===en$1.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?Ta$1:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,n){let r=this._elementInfo.get(n),o=be$1(e);!r||!r.checkChildren&&n!==o||this._originChanged(n,this._getFocusOrigin(o),r)}_onBlur(e,n){let r=this._elementInfo.get(n);!r||r.checkChildren&&e.relatedTarget instanceof Node&&n.contains(e.relatedTarget)||(this._setClasses(n),this._emitOrigin(r,null))}_emitOrigin(e,n){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(n))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let n=e.rootNode,r=this._rootNodeFocusListenerCount.get(n)||0;r||this._ngZone.runOutsideAngular(()=>{n.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,Un$1),n.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,Un$1)}),this._rootNodeFocusListenerCount.set(n,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(og(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let n=e.rootNode;if(this._rootNodeFocusListenerCount.has(n)){let r=this._rootNodeFocusListenerCount.get(n);r>1?this._rootNodeFocusListenerCount.set(n,r-1):(n.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,Un$1),n.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,Un$1),this._rootNodeFocusListenerCount.delete(n))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,n,r){this._setClasses(e,n),this._emitOrigin(r,n),this._lastFocusOrigin=n}_getClosestElementsInfo(e){let n=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&n.push([o,r])}),n}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:n,mostRecentModality:r}=this._inputModalityDetector;if(r!==`mouse`||!n||n===e||e.nodeName!==`INPUT`&&e.nodeName!==`TEXTAREA`||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(n))return!0}return!1}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();function dg(i){return Array.isArray(i)?i:[i]}var ka$1=/* @__PURE__ */ new Set;var ct$1;var ir=(()=>{class i{_platform=_$1(j);_nonce=_$1(Bg,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):Vd}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&Ld(e,this._nonce),this._matchMedia(e)}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();function Ld(i,t){if(!ka$1.has(i))try{ct$1||(ct$1=document.createElement(`style`),t&&ct$1.setAttribute(`nonce`,t),ct$1.setAttribute(`type`,`text/css`),document.head.appendChild(ct$1)),ct$1.sheet&&(ct$1.sheet.insertRule(`@media ${i.replace(/[{}]/g,``)} {body{ }}`,0),ka$1.add(i))}catch(e){console.error(e)}}function Vd(i){return{matches:i===`all`||i===``,media:i,addListener:()=>{},removeListener:()=>{}}}var Bd=(()=>{class i{_platform=_$1(j);isDisabled(e){return e.hasAttribute(`disabled`)}isVisible(e){return zd(e)&&getComputedStyle(e).visibility===`visible`}isTabbable(e){if(!this._platform.isBrowser)return!1;let n=jd(Yd(e));if(n&&(Pa$1(n)===-1||!this.isVisible(n)))return!1;let r=e.nodeName.toLowerCase(),o=Pa$1(e);return e.hasAttribute(`contenteditable`)?o!==-1:r===`iframe`||r===`object`||this._platform.WEBKIT&&this._platform.IOS&&!Kd(e)?!1:r===`audio`?e.hasAttribute(`controls`)?o!==-1:!1:r===`video`?o===-1?!1:o!==null?!0:this._platform.FIREFOX||e.hasAttribute(`controls`):e.tabIndex>=0}isFocusable(e,n){return qd(e)&&!this.isDisabled(e)&&(n?.ignoreInert||!e.closest?.(`[inert]`))&&(n?.ignoreVisibility||this.isVisible(e))}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();function jd(i){try{return i.frameElement}catch(t){return null}}function zd(i){return!!(i.offsetWidth||i.offsetHeight||typeof i.getClientRects==`function`&&i.getClientRects().length)}function Ud(i){let t=i.nodeName.toLowerCase();return t===`input`||t===`select`||t===`button`||t===`textarea`}function Hd(i){return Gd(i)&&i.type==`hidden`}function $d(i){return Wd(i)&&i.hasAttribute(`href`)}function Gd(i){return i.nodeName.toLowerCase()==`input`}function Wd(i){return i.nodeName.toLowerCase()==`a`}function La$1(i){if(!i.hasAttribute(`tabindex`)||i.tabIndex===void 0)return!1;let t=i.getAttribute(`tabindex`);return!!(t&&!isNaN(parseInt(t,10)))}function Pa$1(i){if(!La$1(i))return null;let t=parseInt(i.getAttribute(`tabindex`)||``,10);return isNaN(t)?-1:t}function Kd(i){let t=i.nodeName.toLowerCase(),e=t===`input`&&i.type;return e===`text`||e===`password`||t===`select`||t===`textarea`}function qd(i){return Hd(i)?!1:Ud(i)||$d(i)||i.hasAttribute(`contenteditable`)||La$1(i)}function Yd(i){return i.ownerDocument&&i.ownerDocument.defaultView||window}var rr=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(t){this._enabled=t,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_enabled=!0;constructor(t,e,n,r,o=!1,a){this._element=t,this._checker=e,this._ngZone=n,this._document=r,this._injector=a,o||this.attachAnchors()}destroy(){let t=this._startAnchor,e=this._endAnchor;t&&(t.removeEventListener(`focus`,this.startAnchorListener),t.remove()),e&&(e.removeEventListener(`focus`,this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(t)))})}focusFirstTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(t)))})}focusLastTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(t)))})}_getRegionBoundary(t){let e=this._element.querySelectorAll(`[cdk-focus-region-${t}], [cdkFocusRegion${t}], [cdk-focus-${t}]`);return t==`start`?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(t){let e=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(e){if(!this._checker.isFocusable(e)){let n=this._getFirstTabbableElement(e);return n?.focus(t),!!n}return e.focus(t),!0}return this.focusFirstTabbableElement(t)}focusFirstTabbableElement(t){let e=this._getRegionBoundary(`start`);return e&&e.focus(t),!!e}focusLastTabbableElement(t){let e=this._getRegionBoundary(`end`);return e&&e.focus(t),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let n=0;n<e.length;n++){let r=e[n].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[n]):null;if(r)return r}return null}_getLastTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let n=e.length-1;n>=0;n--){let r=e[n].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[n]):null;if(r)return r}return null}_createAnchor(){let t=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,t),t.classList.add(`cdk-visually-hidden`),t.classList.add(`cdk-focus-trap-anchor`),t.setAttribute(`aria-hidden`,`true`),t}_toggleAnchorTabIndex(t,e){t?e.setAttribute(`tabindex`,`0`):e.removeAttribute(`tabindex`)}toggleAnchors(t){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_executeOnStable(t){Py(t,{injector:this._injector})}};var Zd=(()=>{class i{_checker=_$1(Bd);_ngZone=_$1(Me$1);_document=_$1(So$1);_injector=_$1(re$2);constructor(){_$1(ge$1).load(jn$1)}create(e,n=!1){return new rr(e,this._checker,this._ngZone,this._document,n,this._injector)}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Va$1=new R(`liveAnnouncerElement`,{providedIn:`root`,factory:()=>null});var Ba=new R(`LIVE_ANNOUNCER_DEFAULT_OPTIONS`);var Xd=0;var Jd=(()=>{class i{_ngZone=_$1(Me$1);_defaultOptions=_$1(Ba,{optional:!0});_liveElement;_document=_$1(So$1);_sanitizer=_$1(Zt$1);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=_$1(Va$1,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...n){let r=this._defaultOptions,o,a;return n.length===1&&typeof n[0]==`number`?a=n[0]:[o,a]=n,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:`polite`),a==null&&r&&(a=r.duration),this._liveElement.setAttribute(`aria-live`,o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e==`string`?this._liveElement.textContent=e:ya$1(this._liveElement,e,this._sanitizer),typeof a==`number`&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent=``)}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e=`cdk-live-announcer-element`,n=this._document.getElementsByClassName(e),r=this._document.createElement(`div`);for(let o=0;o<n.length;o++)n[o].remove();return r.classList.add(e),r.classList.add(`cdk-visually-hidden`),r.setAttribute(`aria-atomic`,`true`),r.setAttribute(`aria-live`,`polite`),r.id=`cdk-live-announcer-${Xd++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let r=0;r<n.length;r++){let o=n[r],a=o.getAttribute(`aria-owns`);a?a.indexOf(e)===-1&&o.setAttribute(`aria-owns`,a+` `+e):o.setAttribute(`aria-owns`,e)}}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Qd=200;var Hn$1=class{_letterKeyStream=new Y;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new Y;selectedItem=this._selectedItem;constructor(t,e){let n=typeof e?.debounceInterval==`number`?e.debounceInterval:Qd;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(t),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(t){this._selectedItemIndex=t}setItems(t){this._items=t}handleKey(t){let e=t.keyCode;t.key&&t.key.length===1?this._letterKeyStream.next(t.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(t){this._letterKeyStream.pipe(sg(e=>this._pressedLetters.push(e)),qh(t),kn$2(()=>this._pressedLetters.length>0),ht$1(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(e=>{for(let n=1;n<this._items.length+1;n++){let r=(this._selectedItemIndex+n)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function ja$1(i,...t){return t.length?t.some(e=>i[e]):i.altKey||i.shiftKey||i.ctrlKey||i.metaKey}var Et=class{_items;_activeItemIndex=xo$1(-1);_activeItem=xo$1(null);_wrap=!1;_typeaheadSubscription=q.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=t=>t.disabled;constructor(t,e){this._items=t,t instanceof qo$3?this._itemChangesSubscription=t.changes.subscribe(n=>this._itemsChanged(n.toArray())):Ro$1(t)&&(this._effectRef=vu$1(()=>this._itemsChanged(t()),{injector:e}))}tabOut=new Y;change=new Y;skipPredicate(t){return this._skipPredicateFn=t,this}withWrap(t=!0){return this._wrap=t,this}withVerticalOrientation(t=!0){return this._vertical=t,this}withHorizontalOrientation(t){return this._horizontal=t,this}withAllowedModifierKeys(t){return this._allowedModifierKeys=t,this}withTypeAhead(t=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Hn$1(e,{debounceInterval:typeof t==`number`?t:void 0,skipPredicate:n=>this._skipPredicateFn(n)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(n=>{this.setActiveItem(n)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(t=!0){return this._homeAndEnd=t,this}withPageUpDown(t=!0,e=10){return this._pageUpAndDown={enabled:t,delta:e},this}setActiveItem(t){let e=this._activeItem();this.updateActiveItem(t),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(t){let e=t.keyCode,r=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(o=>!t[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(r||ja$1(t,`shiftKey`))&&this._typeahead?.handleKey(t);return}this._typeahead?.reset(),t.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(t){let e=this._getItemsArray(),n=typeof t==`number`?t:e.indexOf(t),r=e[n];this._activeItem.set(r??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(t){this._wrap?this._setActiveInWrapMode(t):this._setActiveInDefaultMode(t)}_setActiveInWrapMode(t){let e=this._getItemsArray();for(let n=1;n<=e.length;n++){let r=(this._activeItemIndex()+t*n+e.length)%e.length,o=e[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(t){this._setActiveItemByIndex(this._activeItemIndex()+t,t)}_setActiveItemByIndex(t,e){let n=this._getItemsArray();if(n[t]){for(;this._skipPredicateFn(n[t]);)if(t+=e,!n[t])return;this.setActiveItem(t)}}_getItemsArray(){return Ro$1(this._items)?this._items():this._items instanceof qo$3?this._items.toArray():this._items}_itemsChanged(t){this._typeahead?.setItems(t);let e=this._activeItem();if(e){let n=t.indexOf(e);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}};var or=class extends Et{setActiveItem(t){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(t),this.activeItem&&this.activeItem.setActiveStyles()}};var ar=class extends Et{_origin=`program`;setFocusOrigin(t){return this._origin=t,this}setActiveItem(t){super.setActiveItem(t),this.activeItem&&this.activeItem.focus(this._origin)}};var za$1=/* @__PURE__ */ new Map;var Ge$1=class i{_appId=_$1(mu$1);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(t,e=!1){this._appId!==`ng`&&(t+=this._appId);let n=za$1.get(t);return n===void 0?n=0:n++,za$1.set(t,n),`${t}${e?i._infix+`-`:``}${n}`}static ɵfac=function(e){return new(e||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})};var Ha=` `;function ec(i,t,e){let n=Gn$1(i,t);e=e.trim(),!n.some(r=>r.trim()===e)&&(n.push(e),i.setAttribute(t,n.join(Ha)))}function tc(i,t,e){let n=Gn$1(i,t);e=e.trim();let r=n.filter(o=>o!==e);r.length?i.setAttribute(t,r.join(Ha)):i.removeAttribute(t)}function Gn$1(i,t){return i.getAttribute(t)?.match(/\S+/g)??[]}var $a$1=`cdk-describedby-message`;var $n$1=`cdk-describedby-host`;var lr=0;var mb=(()=>{class i{_platform=_$1(j);_document=_$1(So$1);_messageRegistry=/* @__PURE__ */ new Map;_messagesContainer=null;_id=`${lr++}`;constructor(){_$1(ge$1).load(jn$1),this._id=_$1(mu$1)+`-`+lr++}describe(e,n,r){if(!this._canBeDescribed(e,n))return;let o=sr(n,r);typeof n!=`string`?(Ua$1(n,this._id),this._messageRegistry.set(o,{messageElement:n,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(n,r),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o)}removeDescription(e,n,r){if(!n||!this._isElementNode(e))return;let o=sr(n,r);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof n==`string`){let a=this._messageRegistry.get(o);a&&a.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${$n$1}="${this._id}"]`);for(let n=0;n<e.length;n++)this._removeCdkDescribedByReferenceIds(e[n]),e[n].removeAttribute($n$1);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,n){let r=this._document.createElement(`div`);Ua$1(r,this._id),r.textContent=e,n&&r.setAttribute(`role`,n),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(sr(e,n),{messageElement:r,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e=`cdk-describedby-message-container`,n=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<n.length;o++)n[o].remove();let r=this._document.createElement(`div`);r.style.visibility=`hidden`,r.classList.add(e),r.classList.add(`cdk-visually-hidden`),this._platform.isBrowser||r.setAttribute(`platform`,`server`),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(e){let n=Gn$1(e,`aria-describedby`).filter(r=>r.indexOf($a$1)!=0);e.setAttribute(`aria-describedby`,n.join(` `))}_addMessageReference(e,n){let r=this._messageRegistry.get(n);ec(e,`aria-describedby`,r.messageElement.id),e.setAttribute($n$1,this._id),r.referenceCount++}_removeMessageReference(e,n){let r=this._messageRegistry.get(n);r.referenceCount--,tc(e,`aria-describedby`,r.messageElement.id),e.removeAttribute($n$1)}_isElementDescribedByMessage(e,n){let r=Gn$1(e,`aria-describedby`),o=this._messageRegistry.get(n),a=o&&o.messageElement.id;return!!a&&r.indexOf(a)!=-1}_canBeDescribed(e,n){if(!this._isElementNode(e))return!1;if(n&&typeof n==`object`)return!0;let r=n==null?``:`${n}`.trim(),o=e.getAttribute(`aria-label`);return r?!o||o.trim()!==r:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();function sr(i,t){return typeof i==`string`?`${t||``}/${i}`:i}function Ua$1(i,t){i.id||(i.id=`${$a$1}-${t}-${lr++}`)}var tn$1=(function(i){return i[i.NORMAL=0]=`NORMAL`,i[i.NEGATED=1]=`NEGATED`,i[i.INVERTED=2]=`INVERTED`,i})(tn$1||{});var Wn$1;var ut$1;function _b(){if(ut$1==null){if(typeof document!=`object`||!document||typeof Element!=`function`||!Element)return ut$1=!1,ut$1;if(document.documentElement?.style&&`scrollBehavior`in document.documentElement.style)ut$1=!0;else{let i=Element.prototype.scrollTo;i?ut$1=!/\{\s*\[native code\]\s*\}/.test(i.toString()):ut$1=!1}}return ut$1}function xb(){if(typeof document!=`object`||!document)return tn$1.NORMAL;if(Wn$1==null){let i=document.createElement(`div`),t=i.style;i.dir=`rtl`,t.width=`1px`,t.overflow=`auto`,t.visibility=`hidden`,t.pointerEvents=`none`,t.position=`absolute`;let e=document.createElement(`div`),n=e.style;n.width=`2px`,n.height=`1px`,i.appendChild(e),document.body.appendChild(i),Wn$1=tn$1.NORMAL,i.scrollLeft===0&&(i.scrollLeft=1,Wn$1=i.scrollLeft===0?tn$1.NEGATED:tn$1.INVERTED),i.remove()}return Wn$1}function Db(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var wt$1;var Ga$1=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function dr(){if(wt$1)return wt$1;if(typeof document!=`object`||!document)return wt$1=new Set(Ga$1),wt$1;let i=document.createElement(`input`);return wt$1=new Set(Ga$1.filter(t=>(i.setAttribute(`type`,t),i.type===t))),wt$1}var nc=new R(`MATERIAL_ANIMATIONS`);var Wa$1=null;function ic(){return _$1(nc,{optional:!0})?.animationsDisabled||_$1(Hg,{optional:!0})===`NoopAnimations`?`di-disabled`:(Wa$1??=_$1(ir).matchMedia(`(prefers-reduced-motion)`).matches,Wa$1?`reduced-motion`:`enabled`)}function We(){return ic()!==`enabled`}function kb(i){return i==null?``:typeof i==`string`?i:`${i}px`}function Nt$1(i){return i!=null&&`${i}`!=`false`}var ce$2=(function(i){return i[i.FADING_IN=0]=`FADING_IN`,i[i.VISIBLE=1]=`VISIBLE`,i[i.FADING_OUT=2]=`FADING_OUT`,i[i.HIDDEN=3]=`HIDDEN`,i})(ce$2||{});var cr=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=ce$2.HIDDEN;constructor(t,e,n,r=!1){this._renderer=t,this.element=e,this.config=n,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}};var Ka$1=Ct$1({passive:!0,capture:!0});var ur=class{_events=/* @__PURE__ */ new Map;addHandler(t,e,n,r){let o=this._events.get(e);if(o){let a=o.get(n);a?a.add(r):o.set(n,/* @__PURE__ */ new Set([r]))}else this._events.set(e,/* @__PURE__ */ new Map([[n,/* @__PURE__ */ new Set([r])]])),t.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,Ka$1)})}removeHandler(t,e,n){let r=this._events.get(t);if(!r)return;let o=r.get(e);o&&(o.delete(n),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(t),document.removeEventListener(t,this._delegateEventHandler,Ka$1)))}_delegateEventHandler=t=>{let e=be$1(t);e&&this._events.get(t.type)?.forEach((n,r)=>{(r===e||r.contains(e))&&n.forEach(o=>o.handleEvent(t))})}};var nn$1={enterDuration:225,exitDuration:150};var rc=800;var qa=Ct$1({passive:!0,capture:!0});var Ya$1=[`mousedown`,`touchstart`];var Za$1=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var oc=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=kE({type:i,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(n,r){},styles:[`.mat-ripple {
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
`],encapsulation:2})}return i})();var rn$1=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=/* @__PURE__ */ new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new ur;constructor(t,e,n,r,o){this._target=t,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=ye(n)),o&&o.get(ge$1).load(oc)}fadeInRipple(t,e,n={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=W$1(W$1({},nn$1),n.animation);n.centered&&(t=r.left+r.width/2,e=r.top+r.height/2);let a=n.radius||ac(t,e,r),s=t-r.left,d=e-r.top,u=o.enterDuration,m=document.createElement(`div`);m.classList.add(`mat-ripple-element`),m.style.left=`${s-a}px`,m.style.top=`${d-a}px`,m.style.height=`${a*2}px`,m.style.width=`${a*2}px`,n.color!=null&&(m.style.backgroundColor=n.color),m.style.transitionDuration=`${u}ms`,this._containerElement.appendChild(m);let _=window.getComputedStyle(m),T=_.transitionProperty,z=_.transitionDuration,ee=T===`none`||z===`0s`||z===`0s, 0s`||r.width===0&&r.height===0,k=new cr(this,m,n,ee);m.style.transform=`scale3d(1, 1, 1)`,k.state=ce$2.FADING_IN,n.persistent||(this._mostRecentTransientRipple=k);let P=null;return!ee&&(u||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let ue=()=>{P&&(P.fallbackTimer=null),clearTimeout(we),this._finishRippleTransition(k)},se=()=>this._destroyRipple(k),we=setTimeout(se,u+100);m.addEventListener(`transitionend`,ue),m.addEventListener(`transitioncancel`,se),P={onTransitionEnd:ue,onTransitionCancel:se,fallbackTimer:we}}),this._activeRipples.set(k,P),(ee||!u)&&this._finishRippleTransition(k),k}fadeOutRipple(t){if(t.state===ce$2.FADING_OUT||t.state===ce$2.HIDDEN)return;let e=t.element,n=W$1(W$1({},nn$1),t.config.animation);e.style.transitionDuration=`${n.exitDuration}ms`,e.style.opacity=`0`,t.state=ce$2.FADING_OUT,(t._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(t)}fadeOutAll(){this._getActiveRipples().forEach(t=>t.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(t=>{t.config.persistent||t.fadeOut()})}setupTriggerEvents(t){let e=ye(t);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Ya$1.forEach(n=>{i._eventManager.addHandler(this._ngZone,n,e,this)}))}handleEvent(t){t.type===`mousedown`?this._onMousedown(t):t.type===`touchstart`?this._onTouchStart(t):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Za$1.forEach(e=>{this._triggerElement.addEventListener(e,this,qa)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(t){t.state===ce$2.FADING_IN?this._startFadeOutTransition(t):t.state===ce$2.FADING_OUT&&this._destroyRipple(t)}_startFadeOutTransition(t){let e=t===this._mostRecentTransientRipple,{persistent:n}=t.config;t.state=ce$2.VISIBLE,!n&&(!e||!this._isPointerDown)&&t.fadeOut()}_destroyRipple(t){let e=this._activeRipples.get(t)??null;this._activeRipples.delete(t),this._activeRipples.size||(this._containerRect=null),t===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),t.state=ce$2.HIDDEN,e!==null&&(t.element.removeEventListener(`transitionend`,e.onTransitionEnd),t.element.removeEventListener(`transitioncancel`,e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),t.element.remove()}_onMousedown(t){let e=Xt$2(t),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+rc;!this._target.rippleDisabled&&!e&&!n&&(this._isPointerDown=!0,this.fadeInRipple(t.clientX,t.clientY,this._target.rippleConfig))}_onTouchStart(t){if(!this._target.rippleDisabled&&!Jt$1(t)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=t.changedTouches;if(e)for(let n=0;n<e.length;n++)this.fadeInRipple(e[n].clientX,e[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(t=>{let e=t.state===ce$2.VISIBLE||t.config.terminateOnPointerUp&&t.state===ce$2.FADING_IN;!t.config.persistent&&e&&t.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let t=this._triggerElement;t&&(Ya$1.forEach(e=>i._eventManager.removeHandler(e,t,this)),this._pointerUpEventsRegistered&&(Za$1.forEach(e=>t.removeEventListener(e,this,qa)),this._pointerUpEventsRegistered=!1))}};function ac(i,t,e){let n=Math.max(Math.abs(i-e.left),Math.abs(i-e.right)),r=Math.max(Math.abs(t-e.top),Math.abs(t-e.bottom));return Math.sqrt(n*n+r*r)}var mr=new R(`mat-ripple-global-options`);var Yb=(()=>{class i{_elementRef=_$1(hr$1);_animationsDisabled=We();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=_$1(Me$1),n=_$1(j),r=_$1(mr,{optional:!0}),o=_$1(re$2);this._globalOptions=r||{},this._rippleRenderer=new rn$1(this,e,this._elementRef,n,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:W$1(W$1(W$1({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,n=0,r){return typeof e==`number`?this._rippleRenderer.fadeInRipple(e,n,W$1(W$1({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,W$1(W$1({},this.rippleConfig),e))}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(n,r){n&2&&_p(`mat-ripple-unbounded`,r.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return i})();var sc={capture:!0};var lc=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var fr=`mat-ripple-loader-uninitialized`;var pr=`mat-ripple-loader-class-name`;var Xa$1=`mat-ripple-loader-centered`;var Kn$1=`mat-ripple-loader-disabled`;var Ja$1=(()=>{class i{_document=_$1(So$1);_animationsDisabled=We();_globalRippleOptions=_$1(mr,{optional:!0});_platform=_$1(j);_ngZone=_$1(Me$1);_injector=_$1(re$2);_eventCleanups;_hosts=/* @__PURE__ */ new Map;constructor(){let e=_$1(lr$1).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>lc.map(n=>e.listen(this._document,n,this._onInteraction,sc)))}ngOnDestroy(){let e=this._hosts.keys();for(let n of e)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(e,n){e.setAttribute(fr,this._globalRippleOptions?.namespace??``),(n.className||!e.hasAttribute(pr))&&e.setAttribute(pr,n.className||``),n.centered&&e.setAttribute(Xa$1,``),n.disabled&&e.setAttribute(Kn$1,``)}setDisabled(e,n){let r=this._hosts.get(e);r?(r.target.rippleDisabled=n,!n&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):n?e.setAttribute(Kn$1,``):e.removeAttribute(Kn$1)}_onInteraction=e=>{let n=be$1(e);if(n instanceof HTMLElement){let r=n.closest(`[${fr}="${this._globalRippleOptions?.namespace??``}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,e.getAttribute(pr)),e.append(n);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??nn$1.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??nn$1.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(Kn$1),rippleConfig:{centered:e.hasAttribute(Xa$1),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},d=new rn$1(s,this._ngZone,n,this._platform,this._injector),u=!s.rippleDisabled;u&&d.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:d,hasSetUpEvents:u}),e.removeAttribute(fr)}destroyRipple(e){let n=this._hosts.get(e);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(e))}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Qa$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=kE({type:i,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(n,r){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2})}return i})();var cc=new R(`MAT_BUTTON_CONFIG`);function es$1(i){return i==null?void 0:SP(i)}var qn$1=(()=>{class i{_elementRef=_$1(hr$1);_ngZone=_$1(Me$1);_animationsDisabled=We();_config=_$1(cc,{optional:!0});_focusMonitor=_$1(nr$1);_cleanupClick;_renderer=_$1(Da$2);_rippleLoader=_$1(Ja$1);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=DP(!1,{transform:MP});constructor(){_$1(ge$1).load(Qa$1);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e=`program`,n){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,r){n&2&&(cp(`disabled`,r._getDisabledAttribute())(`aria-disabled`,r._getAriaDisabled())(`tabindex`,r._getTabIndex()),jI(r.color?`mat-`+r.color:``),_p(`mat-mdc-button-progress-indicator-shown`,r.showProgress())(`mat-mdc-button-disabled`,r.disabled)(`mat-mdc-button-disabled-interactive`,r.disabledInteractive)(`mat-unthemed`,!r.color)(`_mat-animation-noopable`,r._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,MP],disabled:[2,`disabled`,`disabled`,MP],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,MP],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,MP],tabIndex:[2,`tabIndex`,`tabIndex`,es$1],_tabindex:[2,`tabindex`,`_tabindex`,es$1],showProgress:[1,`showProgress`]}})}return i})();var uc=(()=>{class i extends qn$1{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){let e=[`*`,[[``,`progressIndicator`,``]]],n=[`*`,`[progressIndicator]`];function r(o,a){o&1&&(Ec$1(0,`div`,1),wI(1,1),Ic$1())}return kE({type:i,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[tp],ngContentSelectors:n,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(DI(e),dp(0,`span`,0),wI(1),iI(2,r,2,0,`div`,1),dp(3,`span`,2)(4,`span`,3)),a&2&&(nv(2),aI(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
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
`],encapsulation:2})})()}return i})();var ts$2=/* @__PURE__ */ new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var Sy=(()=>{class i extends qn$1{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let e=mc(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let n=this._elementRef.nativeElement.classList,r=this._appearance?ts$2.get(this._appearance):null,o=ts$2.get(e);r&&n.remove(...r),n.add(...o),this._appearance=e}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){let e=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function r(o,a){o&1&&(Ec$1(0,`div`,2),wI(1,3),Ic$1())}return kE({type:i,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[tp],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(DI(e),dp(0,`span`,0),wI(1),Ec$1(2,`span`,1),wI(3,1),Ic$1(),wI(4,2),iI(5,r,2,0,`div`,2),dp(6,`span`,3)(7,`span`,4)),a&2&&(_p(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),nv(5),aI(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return i})();function mc(i){return i.hasAttribute(`mat-raised-button`)?`elevated`:i.hasAttribute(`mat-stroked-button`)?`outlined`:i.hasAttribute(`mat-flat-button`)?`filled`:i.hasAttribute(`mat-button`)?`text`:null}var fc=new R(`mat-mdc-fab-default-options`,{providedIn:`root`,factory:()=>hr});var hr={color:`accent`};var Dy=(()=>{class i extends qn$1{_options=_$1(fc,{optional:!0});_isFab=!0;constructor(){super(),this._options=this._options||hr,this.color=this._options.color||hr.color}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){let e=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function r(o,a){o&1&&(Ec$1(0,`div`,2),wI(1,3),Ic$1())}return kE({type:i,selectors:[[`button`,`mat-mini-fab`,``],[`a`,`mat-mini-fab`,``],[`button`,`matMiniFab`,``],[`a`,`matMiniFab`,``]],hostAttrs:[1,`mdc-fab`,`mat-mdc-fab-base`,`mdc-fab--mini`,`mat-mdc-mini-fab`],exportAs:[`matButton`,`matAnchor`],features:[tp],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(a,s){a&1&&(DI(e),dp(0,`span`,0),wI(1),Ec$1(2,`span`,1),wI(3,1),Ic$1(),wI(4,2),iI(5,r,2,0,`div`,2),dp(6,`span`,3)(7,`span`,4)),a&2&&(_p(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),nv(5),aI(s.showProgress()?5:-1))},styles:[`.mat-mdc-fab-base {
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
`],encapsulation:2})})()}return i})();var cs$1=(()=>{class i{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty(`disabled`,e)}static ɵfac=function(n){return new(n||i)(gi$3(Da$2),gi$3(hr$1))};static ɵdir=VE({type:i})}return i})();var us$1=(()=>{class i extends cs$1{static ɵfac=(()=>{let e;return function(r){return(e||(e=wm(i)))(r||i)}})();static ɵdir=VE({type:i,features:[tp]})}return i})();var un=new R(``);var pc={provide:un,useExisting:so$1(()=>ms),multi:!0};function hc(){let i=de$2()?de$2().getUserAgent():``;return/android (\d+)/.test(i.toLowerCase())}var gc=new R(``);var ms=(()=>{class i extends cs$1{_compositionMode;_composing=!1;constructor(e,n,r){super(e,n),this._compositionMode=r,this._compositionMode??=!hc()}writeValue(e){let n=e??``;this.setProperty(`value`,n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static ɵfac=function(n){return new(n||i)(gi$3(Da$2),gi$3(hr$1),gi$3(gc,8))};static ɵdir=VE({type:i,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(n,r){n&1&&mp(`input`,function(a){return r._handleInput(a.target.value)})(`blur`,function(){return r.onTouched()})(`compositionstart`,function(){return r._compositionStart()})(`compositionend`,function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[iD([pc]),tp]})}return i})();function yr(i){return i==null||vr(i)===0}function vr(i){return i==null?null:Array.isArray(i)||typeof i==`string`?i.length:i instanceof Set?i.size:null}var mt$1=new R(``);var _r=new R(``);var bc=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var Ke$1=class{static min(t){return fs(t)}static max(t){return yc(t)}static required(t){return ps(t)}static requiredTrue(t){return vc(t)}static email(t){return _c(t)}static minLength(t){return xc(t)}static maxLength(t){return Sc(t)}static pattern(t){return Dc(t)}static nullValidator(t){return Zn$1()}static compose(t){return _s(t)}static composeAsync(t){return xs(t)}};function fs(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<i?{min:{min:i,actual:t.value}}:null}}function yc(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>i?{max:{max:i,actual:t.value}}:null}}function ps(i){return yr(i.value)?{required:!0}:null}function vc(i){return i.value===!0?null:{required:!0}}function _c(i){return yr(i.value)||bc.test(i.value)?null:{email:!0}}function xc(i){return t=>{let e=t.value?.length??vr(t.value);return e===null||e===0?null:e<i?{minlength:{requiredLength:i,actualLength:e}}:null}}function Sc(i){return t=>{let e=t.value?.length??vr(t.value);return e!==null&&e>i?{maxlength:{requiredLength:i,actualLength:e}}:null}}function Dc(i){if(!i)return Zn$1;let t,e;return typeof i==`string`?(e=``,i.charAt(0)!==`^`&&(e+=`^`),e+=i,i.charAt(i.length-1)!==`$`&&(e+=`$`),t=new RegExp(e)):(e=i.toString(),t=i),n=>{if(yr(n.value))return null;let r=n.value;return t.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Zn$1(i){return null}function hs(i){return i!=null}function gs(i){return hc$1(i)?_e$1(i):i}function bs(i){let t={};return i.forEach(e=>{t=e!=null?W$1(W$1({},t),e):t}),Object.keys(t).length===0?null:t}function ys(i,t){return t.map(e=>e(i))}function Cc(i){return!i.validate}function vs(i){return i.map(t=>Cc(t)?t:e=>t.validate(e))}function _s(i){if(!i)return null;let t=i.filter(hs);return t.length==0?null:function(e){return bs(ys(e,t))}}function xr(i){return i!=null?_s(vs(i)):null}function xs(i){if(!i)return null;let t=i.filter(hs);return t.length==0?null:function(e){let n=ys(e,t).map(gs);return Bh(n).pipe(ht$1(bs))}}function Sr(i){return i!=null?xs(vs(i)):null}function ns$1(i,t){return i===null?[t]:Array.isArray(i)?[...i,t]:[i,t]}function Ss(i){return i._rawValidators}function Ds(i){return i._rawAsyncValidators}function gr(i){return i?Array.isArray(i)?i:[i]:[]}function Xn$1(i,t){return Array.isArray(i)?i.includes(t):i===t}function is$1(i,t){let e=gr(t);return gr(i).forEach(r=>{Xn$1(e,r)||e.push(r)}),e}function rs$1(i,t){return gr(t).filter(e=>!Xn$1(i,e))}var Jn$1=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=xr(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=Sr(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}};var qe$2=class extends Jn$1{name;get formDirective(){return null}get path(){return null}};var on$1=`VALID`;var Yn$1=`INVALID`;var Mt=`PENDING`;var an$1=`DISABLED`;var Ye$1=class{};var Qn$1=class extends Ye$1{value;source;constructor(t,e){super(),this.value=t,this.source=e}};var ln$1=class extends Ye$1{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}};var dn=class extends Ye$1{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}};var At=class extends Ye$1{status;source;constructor(t,e){super(),this.status=t,this.source=e}};var ei$2=class extends Ye$1{source;constructor(t){super(),this.source=t}};var It=class extends Ye$1{source;constructor(t){super(),this.source=t}};function Cs(i){return(ri$2(i)?i.validators:i)||null}function Ec(i){return Array.isArray(i)?xr(i):i||null}function Es(i,t){return(ri$2(t)?t.asyncValidators:i)||null}function wc(i){return Array.isArray(i)?Sr(i):i||null}function ri$2(i){return i!=null&&!Array.isArray(i)&&typeof i==`object`}function Nc(i,t,e){let n=i.controls;if(!(t?Object.keys(n):n).length)throw new N$2(1e3,``);if(!ws(n,e))throw new N$2(1001,``)}function Mc(i,t,e){i._forEachChild((n,r)=>{if(e[r]===void 0)throw new N$2(-1002,``)})}var Ft$2=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=xo$1(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return qp(this.statusReactive)}set status(t){qp(()=>this.statusReactive.set(t))}_status=pD(()=>this.statusReactive());statusReactive=xo$1(void 0);get valid(){return this.status===on$1}get invalid(){return this.status===Yn$1}get pending(){return this.status===Mt}get disabled(){return this.status===an$1}get enabled(){return this.status!==an$1}errors;get pristine(){return qp(this.pristineReactive)}set pristine(t){qp(()=>this.pristineReactive.set(t))}_pristine=pD(()=>this.pristineReactive());pristineReactive=xo$1(!0);get dirty(){return!this.pristine}get touched(){return qp(this.touchedReactive)}set touched(t){qp(()=>this.touchedReactive.set(t))}_touched=pD(()=>this.touchedReactive());touchedReactive=xo$1(!1);get untouched(){return!this.touched}_events=new Y;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(is$1(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(is$1(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(rs$1(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(rs$1(t,this._rawAsyncValidators))}hasValidator(t){return Xn$1(this._rawValidators,t)}hasAsyncValidator(t){return Xn$1(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(G(W$1({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new dn(!0,n))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let n=t.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:n})}),t.onlySelf||this._parent?._updateTouched(t,n),e&&t.emitEvent!==!1&&this._events.next(new dn(!1,n))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(G(W$1({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new ln$1(!1,n))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let n=t.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,n),e&&t.emitEvent!==!1&&this._events.next(new ln$1(!0,n))}markAsPending(t={}){this.status=Mt;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new At(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(G(W$1({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=an$1,this.errors=null,this._forEachChild(r=>{r.disable(G(W$1({},t),{onlySelf:!0}))}),this._updateValue();let n=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Qn$1(this.value,n)),this._events.next(new At(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(G(W$1({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=on$1,this._forEachChild(n=>{n.enable(G(W$1({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(G(W$1({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(n=>n(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let n=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===on$1||this.status===Mt)&&this._runAsyncValidator(n,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Qn$1(this.value,e)),this._events.next(new At(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(G(W$1({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?an$1:on$1}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=Mt,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let n=gs(this.asyncValidator(this));this._asyncValidationSubscription=n.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(`.`)),e.length===0)?null:e.reduce((n,r)=>n&&n._find(r),this)}getError(t,e){let n=e?this.get(e):this;return n?.errors?n.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,n){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||n)&&this._events.next(new At(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,n)}_initObservables(){this.valueChanges=new Fe$2,this.statusChanges=new Fe$2}_calculateStatus(){return this._allControlsDisabled()?an$1:this.errors?Yn$1:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Mt)?Mt:this._anyControlsHaveStatus(Yn$1)?Yn$1:on$1}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let n=!this._anyControlsDirty(),r=this.pristine!==n;this.pristine=n,t.onlySelf||this._parent?._updatePristine(t,e),r&&this._events.next(new ln$1(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new dn(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){ri$2(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=Ec(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=wc(this._rawAsyncValidators)}_updateHasRequiredValidator(){qp(()=>this._hasRequired.set(this.hasValidator(Ke$1.required)))}};function ws(i,t){return Object.hasOwn(i,t)}function Dr(i){return i.tagName===`INPUT`||i.tagName===`SELECT`||i.tagName===`TEXTAREA`}function Ns(i){if(i.tagName!==`INPUT`)return!1;let t=i.type;return t===`number`||t===`range`||t===`date`||t===`month`}function Ms(i){return i.tagName===`INPUT`||i.tagName===`TEXTAREA`}function mn(i,t,e,n){switch(e){case`name`:i.setAttribute(t,e,n);break;case`disabled`:case`readonly`:case`required`:n?i.setAttribute(t,e,``):i.removeAttribute(t,e);break;case`max`:case`min`:case`minLength`:case`maxLength`:n!==void 0?i.setAttribute(t,e,n.toString()):i.removeAttribute(t,e)}}var br=class{kind;context;control;message;constructor({kind:t,context:e,control:n}){this.kind=t,this.context=e,this.control=n}};function Ac(i){return typeof i==`number`?i:parseFloat(i)}var As=(()=>{class i{_validator=Zn$1;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(n),this._validator=this._enabled?this.createValidator(n):Zn$1,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,features:[rm]})}return i})();var Ic={provide:mt$1,useExisting:so$1(()=>Fc),multi:!0};var Fc=(()=>{class i extends As{min;inputName=`min`;normalizeInput=e=>Ac(e);createValidator=e=>fs(e);static ɵfac=(()=>{let e;return function(r){return(e||(e=wm(i)))(r||i)}})();static ɵdir=VE({type:i,selectors:[[`input`,`type`,`number`,`min`,``,`formControlName`,``],[`input`,`type`,`number`,`min`,``,`formControl`,``],[`input`,`type`,`number`,`min`,``,`ngModel`,``]],hostVars:1,hostBindings:function(n,r){n&2&&cp(`min`,r._enabled?r.min:null)},inputs:{min:`min`},standalone:!1,features:[iD([Ic]),tp]})}return i})();var Tc={provide:mt$1,useExisting:so$1(()=>Is),multi:!0};var Is=(()=>{class i extends As{required;inputName=`required`;normalizeInput=MP;createValidator=e=>ps;enabled(e){return e}static ɵfac=(()=>{let e;return function(r){return(e||(e=wm(i)))(r||i)}})();static ɵdir=VE({type:i,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(n,r){n&2&&cp(`required`,r._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[iD([Tc]),tp]})}return i})();var Cr=new R(``);var oi$2=new R(``,{factory:()=>Er});var Er=`always`;function Rc(i,t){return[...t.path,i]}function os$1(i,t,e=Er){wr(i,t),t.valueAccessor.writeValue(i.value),(i.disabled||e===`always`)&&t.valueAccessor.setDisabledState?.(i.disabled),kc(i,t),Lc(i,t),Pc(i,t),Oc(i,t)}function as$1(i,t,e=!0){let n=()=>{};t?.valueAccessor?.registerOnChange(n),t?.valueAccessor?.registerOnTouched(n),ni$2(i,t),i&&(t._invokeOnDestroyCallbacks(),i._registerOnCollectionChange(()=>{}))}function ti$2(i,t){i.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function Oc(i,t){if(t.valueAccessor.setDisabledState){let e=n=>{t.valueAccessor.setDisabledState(n)};i.registerOnDisabledChange(e),t._registerOnDestroy(()=>{i._unregisterOnDisabledChange(e)})}}function wr(i,t){let e=Ss(i);t.validator!==null?i.setValidators(ns$1(e,t.validator)):typeof e==`function`&&i.setValidators([e]);let n=Ds(i);t.asyncValidator!==null?i.setAsyncValidators(ns$1(n,t.asyncValidator)):typeof n==`function`&&i.setAsyncValidators([n]);let r=()=>i.updateValueAndValidity();ti$2(t._rawValidators,r),ti$2(t._rawAsyncValidators,r)}function ni$2(i,t){let e=!1;if(i!==null){if(t.validator!==null){let r=Ss(i);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==t.validator);o.length!==r.length&&(e=!0,i.setValidators(o))}}if(t.asyncValidator!==null){let r=Ds(i);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==t.asyncValidator);o.length!==r.length&&(e=!0,i.setAsyncValidators(o))}}}let n=()=>{};return ti$2(t._rawValidators,n),ti$2(t._rawAsyncValidators,n),e}function kc(i,t){t.valueAccessor.registerOnChange(e=>{i._pendingValue=e,i._pendingChange=!0,i._pendingDirty=!0,i.updateOn===`change`&&Fs(i,t)})}function Pc(i,t){t.valueAccessor.registerOnTouched(()=>{i._pendingTouched=!0,i.updateOn===`blur`&&i._pendingChange&&Fs(i,t),i.updateOn!==`submit`&&i.markAsTouched()})}function Fs(i,t){i._pendingDirty&&i.markAsDirty(),i.setValue(i._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(i._pendingValue),i._pendingChange=!1}function Lc(i,t){let e=(n,r)=>{t.valueAccessor.writeValue(n),r&&t.viewToModelUpdate(n)};i.registerOnChange(e),t._registerOnDestroy(()=>{i._unregisterOnChange(e)})}function Ts(i,t){wr(i,t)}function Vc(i,t){return ni$2(i,t)}function Bc(i,t){if(!Object.hasOwn(i,`model`))return!1;let e=i.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function jc(i){return Object.getPrototypeOf(i.constructor)===us$1}function Rs(i,t){i._syncPendingControls(),t.forEach(e=>{let n=e.control;n.updateOn===`submit`&&n._pendingChange&&(e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1)})}function Nr(i,t){if(!t)return null;let e,n,r;return t.forEach(o=>{o.constructor===ms?e=o:jc(o)?n=o:r=o}),r||n||e||null}function zc(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}var Uc={provide:Cr,useFactory:()=>{let i=_$1(Ee$1,{self:!0});return{setParseErrors:t=>{i.setParseErrorSource(t)},set onReset(t){i.onReset=t}}}};var Ee$1=class extends Jn$1{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof It&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=Nr(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(t,e,n){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=n,this.injector?.get(ge$2)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.control,e=this.injector?.get(_P);if(!t||!e)return;let n=e.markForCheck.bind(e);if(this.subscription=new q,this.subscription.add(()=>this.discardPendingCustomValue(t)),typeof t.registerOnChange==`function`){let r=(o,a)=>{this.discardPendingCustomValue(t),a&&this.viewToModelUpdate(o),n()};t.registerOnChange(r),this.subscription.add(()=>t._unregisterOnChange(r))}this.subscription.add(t.valueChanges.subscribe(n)),this.subscription.add(t.statusChanges.subscribe(n)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=t.events.subscribe(r=>{r instanceof It&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&t.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(r=>{let o=this.control;o&&(o._pendingValue=r,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,o.updateOn===`change`&&this.updateControlFromCustom(o))}),t.listenToCustomControlOutput(`touch`,()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn===`blur`&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!==`submit`&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=Dr(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof Is))}updateControlFromCustom(t){let e=t._pendingValue;t._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),t._pendingDirty&&t.markAsDirty(),t.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(t.value)}discardPendingCustomValue(t){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),t._pendingValue=t.value,t._pendingChange=!1,t._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(t,e){if(!this.isCustomControlBased)return;let n=this.control,r=this.customControlBindings;if(!n||!r)return;this.hasPendingCustomValue&&!n._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),Object.is(r.value,n.value)||(this.discardPendingCustomValue(n),r.value=n.value,t.setCustomControlModelInput(n.value)),this.bindControlProperty(t,r,`touched`,n.touched),this.bindControlProperty(t,r,`dirty`,n.dirty),this.bindControlProperty(t,r,`valid`,n.valid),this.bindControlProperty(t,r,`invalid`,n.invalid),this.bindControlProperty(t,r,`pending`,n.pending),this.bindControlProperty(t,r,`disabled`,n.disabled),this.shouldBindRequired&&this.bindControlProperty(t,r,`required`,this.isRequired);let o=n.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);t.setInputOnDirectives(`errors`,a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(t,e,n,r){if(e[n]===r)return;e[n]=r;let o=t.setInputOnDirectives(n,r);this.isNativeFormElement&&!o&&(n===`disabled`||n===`required`)&&this.renderer&&mn(this.renderer,t.nativeElement,n,r)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([n,r])=>new br({context:r,kind:n,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,n=pD(()=>{let r=t();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=(()=>e).bind(this),vu$1(()=>{e=n(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}};var ii$2=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var jy=(()=>{class i extends ii$2{constructor(e){super(e)}static ɵfac=function(n){return new(n||i)(gi$3(Ee$1,2))};static ɵdir=VE({type:i,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(n,r){n&2&&_p(`ng-untouched`,r.isUntouched)(`ng-touched`,r.isTouched)(`ng-pristine`,r.isPristine)(`ng-dirty`,r.isDirty)(`ng-valid`,r.isValid)(`ng-invalid`,r.isInvalid)(`ng-pending`,r.isPending)},standalone:!1,features:[tp]})}return i})();var zy=(()=>{class i extends ii$2{constructor(e){super(e)}static ɵfac=function(n){return new(n||i)(gi$3(qe$2,10))};static ɵdir=VE({type:i,selectors:[[``,`formGroupName`,``],[``,`formArrayName`,``],[``,`ngModelGroup`,``],[``,`formGroup`,``],[``,`formArray`,``],[`form`,3,`ngNoForm`,``],[``,`ngForm`,``]],hostVars:16,hostBindings:function(n,r){n&2&&_p(`ng-untouched`,r.isUntouched)(`ng-touched`,r.isTouched)(`ng-pristine`,r.isPristine)(`ng-dirty`,r.isDirty)(`ng-valid`,r.isValid)(`ng-invalid`,r.isInvalid)(`ng-pending`,r.isPending)(`ng-submitted`,r.isSubmitted)},standalone:!1,features:[tp]})}return i})();var cn$1=class extends Ft$2{constructor(t,e,n){super(Cs(e),Es(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this._find(t)||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,n={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let n=this._find(t);n&&n._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,n={}){let r=this._find(t);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){qp(()=>{Mc(this,!0,t),Object.keys(t).forEach(n=>{Nc(this,!0,n),this.controls[n].setValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(n=>{let r=this._find(n);r&&r.patchValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((n,r)=>{n.reset(t?t[r]:null,G(W$1({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new It(this))}getRawValue(){return this._reduceChildren({},(t,e,n)=>(t[n]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,n)=>n._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let n=this.controls[e];n&&t(n,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,n]of Object.entries(this.controls))if(this.contains(e)&&t(n))return!0;return!1}_reduceValue(){return this._reduceChildren({},(e,n,r)=>((n.enabled||this.disabled)&&(e[r]=n.value),e))}_reduceChildren(t,e){let n=t;return this._forEachChild((r,o)=>{n=e(n,r,o)}),n}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return ws(this.controls,t)?this.controls[t]:null}};var Hc={provide:qe$2,useExisting:so$1(()=>Mr)};var sn$1=Promise.resolve();var Mr=(()=>{class i extends qe$2{callSetDisabledState;get submitted(){return qp(this.submittedReactive)}_submitted=pD(()=>this.submittedReactive());submittedReactive=xo$1(!1);_directives=/* @__PURE__ */ new Set;form;ngSubmit=new Fe$2;options;constructor(e,n,r){super(),this.callSetDisabledState=r,this.form=new cn$1({},xr(e),Sr(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){sn$1.then(()=>{e.control=this._findContainer(e.path).registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){sn$1.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){sn$1.then(()=>{let n=this._findContainer(e.path),r=new cn$1({});Ts(r,e),n.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){sn$1.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){sn$1.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),Rs(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new ei$2(this.control)),e?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static ɵfac=function(n){return new(n||i)(gi$3(mt$1,10),gi$3(_r,10),gi$3(oi$2,8))};static ɵdir=VE({type:i,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(n,r){n&1&&mp(`submit`,function(a){return r.onSubmit(a)})(`reset`,function(){return r.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[iD([Hc]),tp]})}return i})();function ss$1(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}function ls$1(i){return typeof i==`object`&&i!==null&&Object.keys(i).length===2&&`value`in i&&`disabled`in i}var Os=class extends Ft$2{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,n){super(Cs(e),Es(n,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),ri$2(e)&&(e.nonNullable||e.initialValueIsDefault)&&(ls$1(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){qp(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(n=>n(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new It(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){ss$1(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){ss$1(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){ls$1(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var $c=i=>i instanceof Os;var Gc=(()=>{class i extends qe$2{callSetDisabledState;get submitted(){return qp(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=pD(()=>this._submittedReactive());_submittedReactive=xo$1(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new N$2(1052,!1);Object.hasOwn(e,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(ni$2(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);if(!n)throw new N$2(-1055,!1);return e._setupWithForm(n,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){as$1(e.control||null,e,!1),zc(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Rs(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new ei$2(this.control)),e?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,r=this.form.get(e.path);n!==r&&(as$1(n||null,e),$c(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);Ts(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&Vc(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){wr(this.form,this),this._oldForm&&ni$2(this._oldForm,this)}static ɵfac=function(n){return new(n||i)(gi$3(mt$1,10),gi$3(_r,10),gi$3(oi$2,8))};static ɵdir=VE({type:i,features:[tp,rm]})}return i})();var Wc={provide:qe$2,useExisting:so$1(()=>Ar)};var Ar=(()=>{class i extends Gc{form=null;ngSubmit=new Fe$2;get control(){return this.form}static ɵfac=(()=>{let e;return function(r){return(e||(e=wm(i)))(r||i)}})();static ɵdir=VE({type:i,selectors:[[``,`formGroup`,``]],hostBindings:function(n,r){n&1&&mp(`submit`,function(a){return r.onSubmit(a)})(`reset`,function(){return r.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[iD([Wc]),tp]})}return i})();var Kc={provide:Ee$1,useExisting:so$1(()=>qc)};var ds$1=Promise.resolve();var qc=(()=>{class i extends Ee$1{_changeDetectorRef;callSetDisabledState;control=new Os;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name=``;isDisabled;model;options;update=new Fe$2;constructor(e,n,r,o,a,s,d,u){super(d,u,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||`name`in e){if(this._registered&&(this._checkName(),this.formDirective)){let n=e.name.previousValue;this.formDirective.removeControl({name:n,path:this._getPath(n)})}this._setUpControl()}`isDisabled`in e&&this._updateDisabled(e),Bc(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}ɵngControlCreate(e){super.ngControlCreate(e)}ɵngControlUpdate(e){super.ngControlUpdate(e,!1)}get shouldBindRequired(){return!1}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,os$1(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,os$1(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){ds$1.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let n=e.isDisabled.currentValue,r=n!==0&&MP(n);ds$1.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Rc(e,this._parent):[e]}static ɵfac=function(n){return new(n||i)(gi$3(qe$2,9),gi$3(mt$1,10),gi$3(_r,10),gi$3(un,10),gi$3(_P,8),gi$3(oi$2,8),gi$3(re$2,8),gi$3(Da$2,8))};static ɵdir=VE({type:i,selectors:[[``,`ngModel`,``,3,`formControlName`,``,3,`formControl`,``]],inputs:{name:`name`,isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`],options:[0,`ngModelOptions`,`options`]},outputs:{update:`ngModelChange`},exportAs:[`ngModel`],standalone:!1,features:[iD([Kc,Uc]),tp,rm,$E(null)]})}return i})();var Hy=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[`form`,3,`ngNoForm`,``,3,`ngNativeValidate`,``]],hostAttrs:[`novalidate`,``],standalone:!1})}return i})();var Yc={provide:un,useExisting:so$1(()=>Zc),multi:!0};var Zc=(()=>{class i extends us$1{writeValue(e){let n=e??``;this.setProperty(`value`,n)}registerOnChange(e){this.onChange=n=>{e(n==``?null:parseFloat(n))}}static ɵfac=(()=>{let e;return function(r){return(e||(e=wm(i)))(r||i)}})();static ɵdir=VE({type:i,selectors:[[`input`,`type`,`number`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`type`,`number`,`formControl`,``,3,`ngNoCva`,``],[`input`,`type`,`number`,`ngModel`,``,3,`ngNoCva`,``]],hostBindings:function(n,r){n&1&&mp(`input`,function(a){return r.onChange(a.target.value)})(`blur`,function(){return r.onTouched()})},standalone:!1,features:[iD([Yc]),tp]})}return i})();var Xc=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=PE({type:i});static ɵinj=wl$1({})}return i})();var $y=(()=>{class i{static withConfig(e){return{ngModule:i,providers:[{provide:oi$2,useValue:e.callSetDisabledState??Er}]}}static ɵfac=function(n){return new(n||i)};static ɵmod=PE({type:i});static ɵinj=wl$1({imports:[Xc]})}return i})();var Gr=Symbol(`FIELD_TREE`);var Ir=0;function Jc(){return Ir}function Ze$1(i,t){return(...e)=>{try{return Ir=t,i(...e)}finally{Ir=0}}}function Qc(i){return!i}function ks(i){return i}function Xe$1(i){return Array.isArray(i)}function si$1(i){return(typeof i==`object`||typeof i==`function`)&&i!=null}var ft$1=Symbol();var hi$2=Symbol();var pn=class{predicates;fns=[];constructor(t){this.predicates=t}push(t){this.fns.push(Ps(this.predicates,t))}mergeIn(t){let e=this.predicates?t.fns.map(n=>Ps(this.predicates,n)):t.fns;this.fns.push(...e)}hasRules(){return this.fns.length>0}};var li$2=class extends pn{get defaultValue(){return!1}compute(t){return this.fns.some(e=>{let n=e(t);return n&&n!==hi$2})}};var Rt=class i extends pn{ignore;static ignoreNull(t){return new i(t,e=>e===null)}constructor(t,e){super(t),this.ignore=e}get defaultValue(){return[]}compute(t){return this.fns.reduce((e,n)=>{let r=n(t);return r===void 0||r===hi$2?e:Xe$1(r)?[...e,...this.ignore?r.filter(o=>!this.ignore(o)):r]:this.ignore&&this.ignore(r)?e:[...e,r]},[])}};var Fr=class extends Rt{constructor(t){super(t,void 0)}};var Tr=class extends pn{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(t,e){super(t),this.key=e}compute(t){if(this.fns.length===0)return this.key.reducer.getInitial();let e=this.key.reducer.getInitial();for(let n=0;n<this.fns.length;n++){let r=this.fns[n](t);r!==hi$2&&(e=this.key.reducer.reduce(e,r))}return e}};function Ps(i,t){return i.length===0?t:e=>{for(let n of i){let r=e.stateOf(n.path),o=qp(r.structure.pathKeys).length-n.depth;for(let a=0;a<o;a++)r=r.structure.parent;if(!n.fn(r.context))return hi$2}return t(e)}}var Ot=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=/* @__PURE__ */ new Map;constructor(t){this.predicates=t,this.hidden=new li$2(t),this.disabledReasons=new Fr(t),this.readonly=new li$2(t),this.syncErrors=Rt.ignoreNull(t),this.syncTreeErrors=Rt.ignoreNull(t),this.asyncErrors=Rt.ignoreNull(t)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(t){return this.metadata.has(t)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(t){return this.metadata.has(t)||this.metadata.set(t,new Tr(this.predicates,t)),this.metadata.get(t)}mergeIn(t){this.hidden.mergeIn(t.hidden),this.disabledReasons.mergeIn(t.disabledReasons),this.readonly.mergeIn(t.readonly),this.syncErrors.mergeIn(t.syncErrors),this.syncTreeErrors.mergeIn(t.syncTreeErrors),this.asyncErrors.mergeIn(t.asyncErrors);for(let e of t.getMetadataKeys()){let n=t.metadata.get(e);this.getMetadata(e).mergeIn(n)}}};var di$2=class{depth;constructor(t){this.depth=t}build(){return new ci$2(this,[],0)}};var kt$2=class i extends di$2{constructor(t){super(t)}current;all=[];addHiddenRule(t){this.getCurrent().addHiddenRule(t)}addDisabledReasonRule(t){this.getCurrent().addDisabledReasonRule(t)}addReadonlyRule(t){this.getCurrent().addReadonlyRule(t)}addSyncErrorRule(t){this.getCurrent().addSyncErrorRule(t)}addSyncTreeErrorRule(t){this.getCurrent().addSyncTreeErrorRule(t)}addAsyncErrorRule(t){this.getCurrent().addAsyncErrorRule(t)}addMetadataRule(t,e){this.getCurrent().addMetadataRule(t,e)}getChild(t){if(t===ft$1){let e=this.getCurrent().children;e.size>(e.has(ft$1)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(t)}hasLogic(t){return this===t?!0:this.all.some(({builder:e})=>e.hasLogic(t))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:t})=>t.anyChildHasLogic())}mergeIn(t,e){e?this.all.push({builder:t,predicate:{fn:Ze$1(e.fn,this.depth),path:e.path}}):this.all.push({builder:t}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new hn(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new i(0)}};var hn=class extends di$2{logic=new Ot([]);children=/* @__PURE__ */ new Map;constructor(t){super(t)}addHiddenRule(t){this.logic.hidden.push(Ze$1(t,this.depth))}addDisabledReasonRule(t){this.logic.disabledReasons.push(Ze$1(t,this.depth))}addReadonlyRule(t){this.logic.readonly.push(Ze$1(t,this.depth))}addSyncErrorRule(t){this.logic.syncErrors.push(Ze$1(t,this.depth))}addSyncTreeErrorRule(t){this.logic.syncTreeErrors.push(Ze$1(t,this.depth))}addAsyncErrorRule(t){this.logic.asyncErrors.push(Ze$1(t,this.depth))}addMetadataRule(t,e){this.logic.getMetadata(t).push(Ze$1(e,this.depth))}getChild(t){return this.children.has(t)||this.children.set(t,new kt$2(this.depth+1)),this.children.get(t)}hasLogic(t){return this===t}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let t of this.children.values())if(t.hasRules())return!0;return!1}};var ci$2=class i{builder;predicates;depth;logic;constructor(t,e,n){this.builder=t,this.predicates=e,this.depth=n,this.logic=t?eu(t,e,n):new Ot([])}getChild(t){let e=this.builder?Bs(this.builder,t):[];if(e.length===0)return new i(void 0,[],this.depth+1);if(e.length===1){let{builder:n,predicates:r}=e[0];return new i(n,[...this.predicates,...r.map(o=>Or(o,this.depth))],this.depth+1)}else return new Rr(e.map(({builder:r,predicates:o})=>new i(r,[...this.predicates,...o.map(a=>Or(a,this.depth))],this.depth+1)))}hasLogic(t){return this.builder?this.builder.hasLogic(t):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}};var Rr=class i{all;logic;constructor(t){this.all=t,this.logic=new Ot([]);for(let e of t)this.logic.mergeIn(e.logic)}getChild(t){return new i(this.all.flatMap(e=>e.getChild(t)))}hasLogic(t){return this.all.some(e=>e.hasLogic(t))}hasRules(){return this.all.some(t=>t.hasRules())}anyChildHasLogic(){return this.all.some(t=>t.anyChildHasLogic())}};function Bs(i,t){if(i instanceof kt$2)return i.all.flatMap(({builder:e,predicate:n})=>{let r=Bs(e,t);return n?r.map(({builder:o,predicates:a})=>({builder:o,predicates:[...a,n]})):r});if(i instanceof hn)return[...t!==ft$1&&i.children.has(ft$1)?[{builder:i.getChild(ft$1),predicates:[]}]:[],...i.children.has(t)?[{builder:i.getChild(t),predicates:[]}]:[]];throw new N$2(1909,!1)}function eu(i,t,e){let n=new Ot(t);if(i instanceof kt$2){let r=i.all.map(({builder:o,predicate:a})=>new ci$2(o,a?[...t,Or(a,e)]:t,e));for(let o of r)n.mergeIn(o.logic)}else if(i instanceof hn)n.mergeIn(i.logic);else throw new N$2(1909,!1);return n}function Or(i,t){return G(W$1({},i),{depth:t})}var js=Symbol(`PATH`);var Le$1=class i{keys;parent;keyInParent;root;children=/* @__PURE__ */ new Map;fieldPathProxy=new Proxy(this,tu);logicBuilder;constructor(t,e,n,r){this.keys=t,this.parent=n,this.keyInParent=r,this.root=e??this,n||(this.logicBuilder=kt$2.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(t){return this.children.has(t)||this.children.set(t,new i([...this.keys,t],this.root,this,t)),this.children.get(t)}mergeIn(t,e){let n=t.compile();this.builder.mergeIn(n.builder,e)}static unwrapFieldPath(t){return t[js]}static newRoot(){return new i([],void 0,void 0,void 0)}};var tu={get(i,t){return t===js?i:i.getChild(t).fieldPathProxy}};var ai$2;var fn=/* @__PURE__ */ new Map;var ui$2=class i{schemaFn;constructor(t){this.schemaFn=t}compile(){if(fn.has(this))return fn.get(this);let t=Le$1.newRoot();fn.set(this,t);let e=ai$2;try{ai$2=t,this.schemaFn(t.fieldPathProxy)}finally{ai$2=e}return t}static create(t){return t instanceof i?t:new i(t)}static rootCompile(t){try{return fn.clear(),t===void 0?Le$1.newRoot():t instanceof i?t.compile():new i(t).compile()}finally{fn.clear()}}};function nu(i){return i instanceof ui$2||typeof i==`function`}function Wr(i){if(ai$2!==Le$1.unwrapFieldPath(i).root)throw new N$2(1908,!1)}function Kr(i,t,e){return Wr(i),Le$1.unwrapFieldPath(i).builder.addMetadataRule(t,e),t}var Pt={list(){return{reduce:(i,t)=>t===void 0?i:[...i,t],getInitial:()=>[]}},min(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:t<i?t:i,getInitial:()=>{}}},max(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:t>i?t:i,getInitial:()=>{}}},or(){return{reduce:(i,t)=>i||t,getInitial:()=>!1}},and(){return{reduce:(i,t)=>i&&t,getInitial:()=>!0}},override:iu};function iu(i){return{reduce:(t,e)=>e,getInitial:()=>i?.()}}var qr=Symbol(`IS_ASYNC_VALIDATION_RESOURCE`);var mi$2=class{reducer;create;brand;[qr];constructor(t,e){this.reducer=t,this.create=e}};function Je$1(i){return new mi$2(i??Pt.override())}function Yr(){return Je$1()}var Zr=Je$1(Pt.or());var zs=Yr();var Us=Yr();var Hs=Je$1(Pt.max());var $s=Je$1(Pt.min());var Gs=Je$1(Pt.list());function ae$1(i,t){if(i===t)return!0;if(!i||!t||i.length!==t.length)return!1;for(let e=0;e<i.length;e++)if(!Object.is(i[e],t[e]))return!1;return!0}function ru(i){return i.errors().length>0?`invalid`:i.pending()?`unknown`:`valid`}var kr=class{node;constructor(t){this.node=t}rawSyncTreeErrors=pD(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:ae$1});syncErrors=pD(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...ou(this.node.submitState.submissionErrors())],{equal:ae$1});syncValid=pD(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(t,e)=>e&&t.validationState.syncValid(),Qc));syncTreeErrors=pD(()=>this.rawSyncTreeErrors().filter(t=>t.fieldTree===this.node.fieldTree),{equal:ae$1});rawAsyncErrors=pD(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:ae$1});asyncErrors=pD(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(t=>t===`pending`||t.fieldTree===this.node.fieldTree),{equal:ae$1});parseErrors=pD(()=>this.node.formFieldBindings().flatMap(t=>t.parseErrors()),{equal:ae$1});errors=pD(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(t=>t!==`pending`)],{equal:ae$1});errorSummary=pD(()=>{let t=this.node.structure.reduceChildren(this.errors(),(e,n)=>[...n,...e.errorSummary()]);return qp(()=>t.sort(au)),t},{equal:ae$1});pending=pD(()=>this.node.structure.reduceChildren(this.asyncErrors().includes(`pending`),(t,e)=>e||t.validationState.pending()));status=pD(()=>{if(this.shouldSkipValidation())return`valid`;let t=ru(this);return this.node.structure.reduceChildren(t,(e,n)=>n===`invalid`||e.validationState.status()===`invalid`?`invalid`:n===`unknown`||e.validationState.status()===`unknown`?`unknown`:`valid`,e=>e===`invalid`)});valid=pD(()=>this.status()===`valid`);invalid=pD(()=>this.status()===`invalid`);shouldSkipValidation=pD(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function ou(i){return i===void 0?[]:Xe$1(i)?i:[i]}function Ws(i,t){if(Xe$1(i))for(let e of i)e.fieldTree??=t;else i&&(i.fieldTree??=t);return i}function Ls(i){return i.formField?i.formField.element:i.fieldTree().formFieldBindings().reduce((t,e)=>!t||!e.element?t??e.element:t.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e.element:t,void 0)}function au(i,t){let e=Ls(i),n=Ls(t);return e===n?0:e===void 0||n===void 0?e===void 0?1:-1:e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var Pr=Je$1();var Lr=class{node;cache=/* @__PURE__ */ new WeakMap;constructor(t){this.node=t,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(t){if(!this.cache.has(t)){let e=pD(()=>{let n=Le$1.unwrapFieldPath(t),r=this.node,o=Jc();for(;o>0||!r.structure.logic.hasLogic(n.root.builder);)if(o--,r=r.structure.parent,r===void 0)throw new N$2(1900,!1);for(let a of n.keys)if(r=r.structure.getChild(a),r===void 0)throw new N$2(1901,!1);return r.fieldTree});this.cache.set(t,e)}return this.cache.get(t)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=pD(()=>{let t=this.key();if(!Xe$1(qp(this.node.structure.parent.value)))throw new N$2(1906,!1);return Number(t)});fieldTreeOf(t){return this.resolve(t)}stateOf(t){return this.resolve(t)()}valueOf=t=>{let e=this.resolve(t)().value();if(e instanceof Ft$2)throw new N$2(1907,!1);return e}};var Vr=class{node;metadata=/* @__PURE__ */ new Map;constructor(t){this.node=t}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let t=mD();t&&yD(!1);try{qp(()=>{for(let e of this.node.logicNode.logic.getMetadataKeys())e.create&&ho(this.node.structure.injector,()=>{let n=this.node.logicNode.logic.getMetadata(e),r=e.create(this.node,pD(()=>n.compute(this.node.context)));this.metadata.set(e,r)})})}finally{t&&yD(!0)}}get(t){if(this.has(t)&&!this.metadata.has(t)){if(t.create)throw new N$2(1912,!1);let e=this.node.logicNode.logic.getMetadata(t);this.metadata.set(t,pD(()=>e.compute(this.node.context)))}return this.metadata.get(t)}has(t){return this.node.logicNode.logic.hasMetadata(t)}};var su={get(i,t,e){if(t===Gr)return!0;let n=i(),r=n.structure.getChild(t);if(r!==void 0)return r.fieldTree;let o=qp(n.value);if(Xe$1(o)){if(t===`length`)return n.value().length;if(t===Symbol.iterator)return()=>(n.value(),Array.prototype[Symbol.iterator].apply(n.fieldTree))}if(si$1(o)&&t===Symbol.iterator)return function*(){for(let a in e)yield[a,e[a]]}},getOwnPropertyDescriptor(i,t){let e=qp(i().value),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&!n.configurable&&(n.configurable=!0),n},ownKeys(i){let t=qp(i().value);return typeof t==`object`&&t!==null?Reflect.ownKeys(t):[]}};function lu(i,t){let e=pD(()=>i()[t()]);return e[F$1]=i[F$1],e.set=n=>{Object.is(qp(e),n)||i.update(r=>du(r,n,t()))},e.update=n=>{e.set(n(qp(e)))},e.asReadonly=()=>e,e}function du(i,t,e){if(Xe$1(i)){let n=[...i];return n[e]=t,n}else return G(W$1({},i),{[e]:t})}var Tt=Symbol(``);var Ks=pD(()=>!1);var fi$2=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=re$2.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(t,e,n){this.logic=t,this.node=e,this.createChildNode=n}children(){this.ensureChildrenMap();let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>qp(e.reader))}materializedChildren(){let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>e.node)}_areChildrenMaterialized(){return qp(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||qp(()=>{this.childrenMap.update(t=>this.computeChildrenMap(this.value(),t,!0))})}getChild(t){this.ensureChildrenMap();let e=t.toString(),n=qp(this.childrenMap)?.byPropertyKey.get(e)?.reader;return n||(n=this.createReader(e)),n()}reduceChildren(t,e,n){let r=this.childrenMap();if(!r)return t;let o=t;for(let a of r.byPropertyKey.values()){if(n?.(o))break;o=e(qp(a.reader),o)}return o}destroy(){this._injector?.destroy()}createKeyOrOrphanSignals(t,e,n){if(t===`root`)return{keyInParent:qs,isOrphaned:Ks};let r=this.parent,o=n,a=pD(()=>{if(r.structure.isOrphaned())return Tt;let u=r.structure.childrenMap();if(!u)return Tt;let m=u.byPropertyKey.get(o);if(m&&m.node===this.node)return o;if(e===void 0)return Tt;for(let[_,T]of u.byPropertyKey)if(T.node===this.node)return o=_;return Tt}),s=pD(()=>a()===Tt);return{keyInParent:pD(()=>{let u=a();if(u===Tt)throw e===void 0?new N$2(-1902,!1):new N$2(1904,!1);return u}),isOrphaned:s}}createChildrenMap(){return gD({source:this.value,computation:(t,e)=>this.computeChildrenMap(t,e?.value,!1)})}computeChildrenMap(t,e,n){if(!si$1(t)||!n&&e===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;e??={byPropertyKey:/* @__PURE__ */ new Map};let r,o=Xe$1(t);e!==void 0&&(o?r=uu(e,t,this.identitySymbol):r=mu(e,t));for(let a of Object.keys(t)){let s,d=t[a];if(d===void 0){e.byPropertyKey.has(a)&&(r??=W$1({},e),r.byPropertyKey.delete(a));continue}o&&si$1(d)&&!Xe$1(d)&&(s=d[this.identitySymbol]??=Symbol(``));let u;s&&(e.byTrackingKey?.has(s)||(r??=W$1({},e),r.byTrackingKey??=/* @__PURE__ */ new Map,r.byTrackingKey.set(s,this.createChildNode(a,s,o))),u=(r??e).byTrackingKey.get(s));let m=e.byPropertyKey.get(a);m===void 0?(r??=W$1({},e),r.byPropertyKey.set(a,{reader:this.createReader(a),node:u??this.createChildNode(a,s,o)})):u&&u!==m.node&&(r??=W$1({},e),m.node=u)}return r??e}createReader(t){return pD(()=>this.childrenMap()?.byPropertyKey.get(t)?.node)}};var Br=class extends fi$2{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return cu}get keyInParent(){return qs}isOrphaned=Ks;childrenMap;constructor(t,e,n,r,o){super(e,t,o),this.fieldManager=n,this.value=r,this.childrenMap=this.createChildrenMap()}};var jr=class extends fi$2{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(t,e,n,r,o,a){super(e,t,a),this.logic=e,this.parent=n,this.root=this.parent.structure.root;let s=this.createKeyOrOrphanSignals(`child`,r,o);this.isOrphaned=s.isOrphaned,this.keyInParent=s.keyInParent,this.pathKeys=pD(()=>[...n.structure.pathKeys(),this.keyInParent()]),this.value=lu(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var cu=pD(()=>[]);var qs=pD(()=>{throw new N$2(1905,!1)});function uu(i,t,e){let n,r=new Set(i.byPropertyKey.keys()),o=i.byTrackingKey&&new Set(i.byTrackingKey.keys());for(let a=0;a<t.length;a++){let s=t[a];r.delete(a.toString()),o&&si$1(s)&&Object.hasOwn(s,e)&&o.delete(s[e])}if(r.size>0){n??=W$1({},i);for(let a of r)n.byPropertyKey.delete(a)}if(o&&o.size>0){n??=W$1({},i);for(let a of o)n.byTrackingKey.delete(a)}return n}function mu(i,t){let e;for(let n of i.byPropertyKey.keys())Object.hasOwn(t,n)||(e??=W$1({},i),e.byPropertyKey.delete(n));return e}var zr=class{node;selfSubmitting=xo$1(!1);submissionErrors;constructor(t){this.node=t,this.submissionErrors=gD({source:this.node.structure.value,computation:()=>[]})}submitting=pD(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))};var gn=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new Lr(this)}fieldProxy=new Proxy(()=>this,su);pathNode;constructor(t){this.pathNode=t.pathNode,this.fieldAdapter=t.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,t),this.validationState=this.fieldAdapter.createValidationState(this,t),this.nodeState=this.fieldAdapter.createNodeState(this,t),this.metadataState=new Vr(this),this.submitState=new zr(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(t){this.getBindingForFocus()?.focus(t)}getBindingForFocus(){return this.formFieldBindings().filter(e=>e.focus!==void 0).reduce(Vs,void 0)||this.structure.children().map(e=>e.getBindingForFocus()).reduce(Vs,void 0)}pendingSync=gD({source:()=>this.value(),computation:(t,e)=>{e?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let t=this.metadata(Us)?.();return t?this.metadata(t):void 0}get maxLength(){return this.metadata($s)}get min(){let t=this.metadata(zs)?.();return t?this.metadata(t):void 0}get minLength(){return this.metadata(Hs)}get pattern(){return this.metadata(Gs)??fu}get required(){return this.metadata(Zr)??pu}metadata(t){return this.metadataState.get(t)}getError(t){return this.errors().find(e=>e.kind===t)}hasMetadata(t){return this.metadataState.has(t)}markAsTouched(t){this.structure.isOrphaned()||qp(()=>{this.markAsTouchedInternal(t),this.flushSync()})}markAsTouchedInternal(t){if(!this.structure.isOrphaned()&&!this.validationState.shouldSkipValidation()&&(this.nodeState.markAsTouched(),!t?.skipDescendants))for(let e of this.structure.children())e.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(t){qp(()=>this._reset(t))}_reset(t){this.pendingSync()?.abort(),t!==void 0&&this.value.set(t),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let e of this.formFieldBindings())e.reset();for(let e of this.structure.materializedChildren())e._reset()}reloadValidation(){qp(()=>this._reloadValidation())}_reloadValidation(){let t=this.logicNode.logic.getMetadataKeys();for(let e of t)e[qr]&&this.metadata(e).reload?.();for(let e of this.structure.children())e._reloadValidation()}controlValueSignal(){let t=gD(this.value);t.rawSet=t.set,t.set=n=>{t.rawSet(n),this.markAsDirty(),this.debounceSync()};let e=t.update;return t.update=n=>{e(n),this.markAsDirty(),this.debounceSync()},t}sync(){this.value.set(this.controlValue())}flushSync(){let t=this.pendingSync();t&&!t.signal.aborted&&(t.abort(),this.sync())}debounceSync(){return Ii$1(this,null,function*(){let t=qp(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(t){let e=new AbortController,n=t(e.signal);if(n&&(this.pendingSync.set(e),yield n,e.signal.aborted))return}this.structure.isOrphaned()||this.sync()})}static newRoot(t,e,n,r){return r.newRoot(t,e,n,r)}createStructure(t){return t.kind===`root`?new Br(this,t.logic,t.fieldManager,t.value,this.newChild.bind(this)):new jr(this,t.logic,t.parent,t.identityInParent,t.initialKeyInParent,this.newChild.bind(this))}newChild(t,e,n){let r,o;return n?(r=this.pathNode.getChild(ft$1),o=this.structure.logic.getChild(ft$1)):(r=this.pathNode.getChild(t),o=this.structure.logic.getChild(t)),this.fieldAdapter.newChild({kind:`child`,parent:this,pathNode:r,logic:o,initialKeyInParent:t,identityInParent:e,fieldAdapter:this.fieldAdapter})}};var fu=pD(()=>[]);var pu=pD(()=>!1);function Vs(i,t){return i?t&&i.element.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t:i:t}var Ur=class{node;selfTouched=xo$1(!1);selfDirty=xo$1(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=xo$1([]);constructor(t){this.node=t}dirty=pD(()=>{let t=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.dirty(),ks)});touched=pD(()=>{let t=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.touched(),ks)});disabledReasons=pD(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:ae$1});disabled=pD(()=>!!this.disabledReasons().length);readonly=pD(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=pD(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=pD(()=>{let t=this.node.structure.parent;return t?`${t.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=pD(()=>{if(this.node.logicNode.logic.hasMetadata(Pr)){let e=this.node.logicNode.logic.getMetadata(Pr).compute(this.node.context);if(e)return n=>e(this.node.context,n)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=pD(()=>this.hidden()||this.disabled()||this.readonly())};var Hr=class{newRoot(t,e,n,r){return new gn({kind:`root`,fieldManager:t,value:e,pathNode:n,logic:n.builder.build(),fieldAdapter:r})}newChild(t){return new gn(t)}createNodeState(t){return new Ur(t)}createValidationState(t){return new kr(t)}createStructure(t,e){return t.createStructure(e)}};var $r=class{injector;rootName;submitOptions;constructor(t,e,n){this.injector=t,this.rootName=e??`${this.injector.get(mu$1)}.form${hu++}`,this.submitOptions=n}structures=/* @__PURE__ */ new Set;createFieldManagementEffect(t){vu$1(()=>{let e=/* @__PURE__ */ new Set;this.markStructuresLive(t,e);for(let n of this.structures)e.has(n)||(this.structures.delete(n),qp(()=>n.destroy()))},{injector:this.injector})}markStructuresLive(t,e){e.add(t);for(let n of t.children())this.markStructuresLive(n.structure,e)}};var hu=0;var Ys=new R(``);function gu(i){let t,e,n;return i.length===3?[t,e,n]=i:i.length===2?nu(i[1])?[t,e]=i:[t,n]=i:[t]=i,[t,e,n]}function bu(...i){let[t,e,n]=gu(i),r=n?.injector??_$1(re$2),o=ho(r,()=>ui$2.rootCompile(e)),a=new $r(r,n?.name,n?.submission),s=n?.adapter??new Hr,d=gn.newRoot(a,t,o,s);a.createFieldManagementEffect(d.structure);let{experimentalWebMcpTool:u}=n??{};if(u){let m=ho(r,()=>_$1(Ys,{optional:!0}));m&&ho(r,()=>m(d.fieldTree,{name:u.name,description:u.description,annotations:u.annotations}))}return d.fieldTree}var pi$1=class{kind=`compat`;control;fieldTree;context;message;constructor({context:t,kind:e,control:n}){this.context=t,this.kind=e,this.control=n}};function Zs(i){if(i.length===0)return null;let t={};for(let e of i)t[e.kind]=e instanceof pi$1?e.context:e;return t}function Xs(i,t){return i===null?[]:Object.entries(i).map(([e,n])=>new pi$1({context:n,kind:e,control:t}))}function bn(i){return typeof i==`function`&&i[Gr]===!0}var yu=new R(``);function Js(i,t){return i instanceof Function?i(t):i}function vu(i){return typeof i==`number`?isNaN(i):i===``||i===!1||i==null}function Qs(i){return i===void 0?[]:Array.isArray(i)?i:[i]}function _u(i,t){Wr(i),Le$1.unwrapFieldPath(i).builder.addSyncErrorRule(n=>Ws(t(n),n.fieldTree))}function xu(i){return new Xr(i)}var gi$2=class{__brand=void 0;kind=``;fieldTree;message;constructor(t){t&&Object.assign(this,t)}};var Xr=class extends gi$2{kind=`required`};var bi$2=class extends gi$2{kind=`parse`};function Sv(i,t){let e=Kr(i,Je$1(),n=>t?.when?t.when(n):!0);Kr(i,Zr,({state:n})=>n.metadata(e)()),_u(i,n=>{if(n.state.metadata(e)()&&vu(n.value()))return t?.error?Js(t.error,n):xu({message:Js(t?.message,n)})})}function Su(i,t,e){let n=gD({source:i,computation:()=>[],equal:ae$1}),r=a=>{let s=e(a);n.set(Qs(s.error)),s.value!==void 0&&t(s.value),n.set(Qs(s.error))},o=()=>{n.set([])};return{errors:n.asReadonly(),setRawValue:r,reset:o}}var Jr=class{field;constructor(t){this.field=t}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return Zs(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return`DISABLED`;if(this.field().valid())return`VALID`;if(this.field().invalid())return`INVALID`;if(this.field().pending())return`PENDING`;throw new N$2(1910,!1)}valueAccessor=null;hasValidator(t){return t===Ke$1.required?this.field().required():!1}updateValueAndValidity(){}};var Qr={disabled:`disabled`,disabledReasons:`disabledReasons`,dirty:`dirty`,errors:`errors`,hidden:`hidden`,invalid:`invalid`,max:`max`,maxLength:`maxLength`,min:`min`,minLength:`minLength`,name:`name`,pattern:`pattern`,pending:`pending`,readonly:`readonly`,required:`required`,touched:`touched`};var Du=(()=>{let i={};for(let t of Object.keys(Qr))i[Qr[t]]=t;return i})();function eo$1(i,t){return i[Du[t]]?.()}var to$1=Object.values(Qr);function vi$2(){return{}}function Qe$1(i,t,e){return Object.is(i[t],e)?!1:(i[t]=e,!0)}function Cu(i,t,e){let n;if(nl(i)&&e.isBadInput(i))return{error:new bi$2};switch(i.type){case`checkbox`:return{value:i.checked};case`number`:case`range`:case`datetime-local`:if(n=qp(t),typeof n==`number`||n===null)return{value:i.value===``?null:i.valueAsNumber};break;case`date`:case`month`:case`time`:case`week`:if(n=qp(t),n===null||n instanceof Date)return{value:i.valueAsDate};if(typeof n==`number`)return{value:i.valueAsNumber}}if(i.tagName===`INPUT`&&i.type===`text`&&(n??=qp(t),typeof n==`number`||n===null)){if(i.value===``)return{value:null};let r=Number(i.value);return Number.isNaN(r)?{error:new bi$2}:{value:r}}return{value:i.value}}function el(i,t){switch(i.type){case`checkbox`:i.checked=t;return;case`radio`:i.checked=t===i.value;return;case`number`:case`range`:case`datetime-local`:if(typeof t==`number`){tl(i,t);return}else if(t===null){i.value=``;return}break;case`date`:case`month`:case`time`:case`week`:if(t===null||t instanceof Date){i.valueAsDate=t;return}else if(typeof t==`number`){tl(i,t);return}}if(i.tagName===`INPUT`&&i.type===`text`){if(typeof t==`number`){i.value=isNaN(t)?``:String(t);return}if(t===null){i.value=``;return}}i.value=t}function tl(i,t){isNaN(t)?i.value=``:i.valueAsNumber=t}function nl(i){return i.tagName===`INPUT`}function Eu(i){return i.type===`date`||i.type===`datetime-local`||i.type===`month`||i.type===`time`||i.type===`week`}function wu(i,t){let e=i.getUTCFullYear(),n=String(i.getUTCMonth()+1).padStart(2,`0`);if(t===`month`)return`${e}-${n}`;return`${e}-${n}-${String(i.getUTCDate()).padStart(2,`0`)}`}function il(i,t,e){return t instanceof Date&&(i===`min`||i===`max`)&&(e===`date`||e===`month`)?wu(t,e):t}function Nu(i,t){i.listenToCustomControlModel(n=>t.state().controlValue.set(n)),i.listenToCustomControlOutput(`touch`,()=>t.state().markAsTouched()),t.registerAsBinding(i.customControl);let e=vi$2();return()=>{let n=t.state(),r=n.controlValue();Qe$1(e,`controlValue`,r)&&i.setCustomControlModelInput(r);for(let o of to$1){let a;if(o===`errors`?a=t.errors():a=eo$1(n,o),Qe$1(e,o,a)&&(i.setInputOnDirectives(o,a),t.elementAcceptsNativeProperty(o)&&!i.customControlHasInput(o))){let s=il(o,a,t.nativeFormElement.type);mn(t.renderer,t.nativeFormElement,o,s)}}}}function Mu(i){return typeof i==`object`&&i!==null}function Au(i,t){let e=vi$2();t.controlValueAccessor.registerOnChange(r=>{e.controlValue=r,t.state().controlValue.set(r)}),t.controlValueAccessor.registerOnTouched(()=>t.state().markAsTouched());let n=t.injector.get(mt$1,null,{optional:!0,self:!0});if(n){let r;for(let d of n)Mu(d)&&d.registerOnValidatorChange&&(r??=xo$1(0),d.registerOnValidatorChange(()=>{r.update(u=>u+1)}));let o=n.map(d=>typeof d==`function`?d:d.validate.bind(d)),a=Ke$1.compose(o),s=pD(()=>{r?.();return Xs(a?a(t.interopNgControl.control):null,t.interopNgControl.control)});t.parseErrorsSource.set(s)}return t.registerAsBinding({reset:()=>{let r=t.state().value();e.controlValue=r,qp(()=>t.controlValueAccessor.writeValue(r))}}),()=>{let r=t.state(),o=r.controlValue();Qe$1(e,`controlValue`,o)&&qp(()=>t.controlValueAccessor.writeValue(o));for(let a of to$1){let s=eo$1(r,a);if(Qe$1(e,a,s)){let d=i.setInputOnDirectives(a,s,a===`name`?Iu:void 0);a===`disabled`&&t.controlValueAccessor.setDisabledState?qp(()=>t.controlValueAccessor.setDisabledState(s)):!d&&t.elementAcceptsNativeProperty(a)&&mn(t.renderer,t.nativeFormElement,a,s)}}}}function Iu(i){return i==null}function Fu(i,t,e){if(typeof MutationObserver!=`function`)return;let n=new MutationObserver(r=>{r.some(o=>Tu(o))&&t()});n.observe(i,{attributes:!0,attributeFilter:[`value`],characterData:!0,childList:!0,subtree:!0}),e.onDestroy(()=>n.disconnect())}function Tu(i){if(i.type===`childList`||i.type===`characterData`){if(i.target instanceof Comment)return!1;for(let t of i.addedNodes)if(!(t instanceof Comment))return!0;for(let t of i.removedNodes)if(!(t instanceof Comment))return!0;return!1}return i.type===`attributes`&&i.target instanceof HTMLOptionElement}function Ru(i,t,e,n){let r=!1,o=t.nativeFormElement,a=Su(()=>t.state().value(),_=>t.state().controlValue.set(_),_=>Cu(o,t.state().value,n));e.set(a.errors),t.onReset=()=>{a.reset();let _=t.state().value();m.controlValue=_,el(o,_)};let s=i.nativeElement,d=()=>a.setRawValue(void 0);s.addEventListener(`input`,d);let u=()=>t.state().markAsTouched();s.addEventListener(`blur`,u),t.destroyRef.onDestroy(()=>{s.removeEventListener(`input`,d),s.removeEventListener(`blur`,u)}),nl(o)&&Eu(o)&&n.watchValidity(t.destroyRef,o,()=>a.setRawValue(void 0)),t.registerAsBinding(),o.tagName===`SELECT`&&Fu(o,()=>{r&&(o.value=t.state().controlValue())},t.destroyRef);let m=vi$2();return()=>{let _=t.state();for(let k of to$1){let P=eo$1(_,k);if(Qe$1(m,k,P)&&(i.setInputOnDirectives(k,P),t.elementAcceptsNativeProperty(k))){let ue=il(k,P,o.type);mn(t.renderer,o,k,ue)}}let T=_.controlValue(),z=Qe$1(m,`controlValue`,T),ee=o.type===`radio`&&Qe$1(m,`radioValue`,o.value);(z||ee)&&el(o,T),r=!0}}var rl=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=ce$3({token:i,factory:e=>Ou.ɵfac(e),providedIn:`root`})}return i})();var Ou=(()=>{class i extends rl{document=_$1(So$1);cspNonce=_$1(Bg,{optional:!0});injectedStyles=/* @__PURE__ */ new WeakMap;watchValidity(e,n,r){let o=n.getRootNode();this.injectedStyles.has(o)||this.injectedStyles.set(o,this.createAnimationStyle(o));let a=s=>{let d=s;(d.animationName===`ng-valid`||d.animationName===`ng-invalid`)&&r()};n.addEventListener(`animationstart`,a),e.onDestroy(()=>{n.removeEventListener(`animationstart`,a)})}isBadInput(e){return e.validity?.badInput??!1}createAnimationStyle(e){let n=this.document.createElement(`style`);return this.cspNonce&&(n.nonce=this.cspNonce),n.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,e.nodeType===9?e.head?.appendChild(n):e.appendChild(n),n}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static ɵfac=(()=>{let e;return function(r){return(e||(e=wm(i)))(r||i)}})();static ɵprov=ce$3({token:i,factory:i.ɵfac})}return i})();var ku=Symbol();var yi$2=new R(``);var Dv=(()=>{class i{field=DP.required({alias:`formField`});state=pD(()=>this.field()());renderer=_$1(Da$2);destroyRef=_$1(ge$2);injector=_$1(re$2);element=_$1(hr$1).nativeElement;elementIsNativeFormElement=Dr(this.element);elementAcceptsTextualValues=Ms(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=e=>this.element.focus(e);controlValueAccessors=_$1(un,{optional:!0,self:!0});config=_$1(yu,{optional:!0});validityMonitor=_$1(rl);parseErrorsSource=xo$1(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new Jr(this.state)}parseErrors=pD(()=>this.parseErrorsSource()?.().map(e=>G(W$1({},e),{fieldTree:qp(this.state).fieldTree,formField:this}))??[],{equal:ae$1});errors=pD(()=>this.state().errors().filter(e=>!e.formField||e.formField===this),{equal:ae$1});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(e){this.parseErrorsSource.set(e)}set onReset(e){this.parseErrorsResetCallback=e}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:Nr(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let e=Object.entries(this.config?.classes??{}).map(([r,o])=>[r,pD(()=>o(this))]);if(e.length===0)return;let n=vi$2();xP({write:()=>{if(!this.state().structure.isOrphaned())for(let[r,o]of e){let a=o();Qe$1(n,r,a)&&(a?this.renderer.addClass(this.element,r):this.renderer.removeClass(this.element,r))}}},{injector:this.injector})}focus(e){this.focuser(e)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(e){if(this.isFieldBinding)throw new N$2(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),e?.focus&&(this.focuser=n=>e.focus(n)),e?.reset&&(this.resetter=()=>e.reset()),vu$1(n=>{let r=this.state();r.nodeState.formFieldBindings.update(o=>[...o,this]),n(()=>{let o=r.nodeState.formFieldBindings().filter(a=>a!==this);r.nodeState.formFieldBindings.set(o),o.length===0&&!r.structure.isOrphaned()&&r.flushSync()})},{injector:this.injector})}[ku];ɵngControlCreate(e){if(!e.hasPassThrough)if(this.controlValueAccessor)this.ɵngControlUpdate=Au(e,this);else if(e.customControl)this.ɵngControlUpdate=Nu(e,this);else if(this.elementIsNativeFormElement)this.ɵngControlUpdate=Ru(e,this,this.parseErrorsSource,this.validityMonitor);else throw new N$2(1914,!1)}ɵngControlUpdate;elementAcceptsNativeProperty(e){if(!this.elementIsNativeFormElement)return!1;switch(e){case`min`:case`max`:return this._elementAcceptsMinMax??=Ns(this.element);case`minLength`:case`maxLength`:return this.elementAcceptsTextualValues;case`disabled`:case`required`:case`readonly`:case`name`:return!0;default:return!1}}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[``,`formField`,``]],inputs:{field:[1,`formField`,`field`]},exportAs:[`formField`],features:[iD([{provide:yi$2,useExisting:i},{provide:Ee$1,useFactory:()=>_$1(i).interopNgControl},{provide:Cr,useFactory:()=>_$1(yi$2,{self:!0})}]),$E(`formField`)]})}return i})();var no$1=class{_box;_destroyed=new Y;_resizeSubject=new Y;_resizeObserver;_elementObservables=/* @__PURE__ */ new Map;constructor(t){this._box=t,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new T(e=>{let n=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),n.unsubscribe(),this._elementObservables.delete(t)}}).pipe(ht$1(e=>e.filter(n=>n.target===t)),kn$2(e=>e.length>0),eg({bufferSize:1,refCount:!0}),og(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var ol=(()=>{class i{_cleanupErrorListener;_observers=/* @__PURE__ */ new Map;_ngZone=_$1(Me$1);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,n){let r=n?.box||`content-box`;return this._observers.has(r)||this._observers.set(r,new no$1(r)),this._observers.get(r).observe(e)}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var io$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[`mat-label`]]})}return i})();var ml=new R(`MatError`);var ro$1=(()=>{class i{align=`start`;id=_$1(Ge$1).getId(`mat-mdc-hint-`);static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(n,r){n&2&&(hp(`id`,r.id),cp(`align`,null),_p(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return i})();var fl=new R(`MatPrefix`);var pl=new R(`MatSuffix`);var hl=new R(`FloatingLabelParent`);var al=(()=>{class i{_elementRef=_$1(hr$1);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=_$1(ol);_ngZone=_$1(Me$1);_parent=_$1(hl);_resizeSubscription=new q;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Pu(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(n,r){n&2&&_p(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return i})();function Pu(i){let t=i;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let n=e.scrollWidth;return e.remove(),n}var sl=`mdc-line-ripple--active`;var _i$2=`mdc-line-ripple--deactivating`;var ll=(()=>{class i{_elementRef=_$1(hr$1);_cleanupTransitionEnd;constructor(){let e=_$1(Me$1),n=_$1(Da$2);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=n.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(_i$2),e.add(sl)}deactivate(){this._elementRef.nativeElement.classList.add(_i$2)}_handleTransitionEnd=e=>{let n=this._elementRef.nativeElement.classList,r=n.contains(_i$2);e.propertyName===`opacity`&&r&&n.remove(sl,_i$2)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return i})();var dl=(()=>{class i{_elementRef=_$1(hr$1);_ngZone=_$1(Me$1);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,n=e.querySelector(`.mdc-floating-label`);n?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(n.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>n.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let n=this._notch.nativeElement;!this.open||!e?n.style.width=``:n.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){let e=[`notch`];return kE({type:i,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(o,a){if(o&1&&Ip(e,5),o&2){let s;CI(s=TI())&&(a._notch=s.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(o,a){o&2&&_p(`mdc-notched-outline--notched`,a.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(o,a){o&1&&(DI(),dp(0,`div`,1),Ec$1(1,`div`,2,0),wI(3),Ic$1(),dp(4,`div`,3))},encapsulation:2})})()}return i})();var xi$2=(()=>{class i{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i})}return i})();var Si$2=new R(`MatFormField`);var gl=new R(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var cl=`fill`;var Lu=`auto`;var ul=`fixed`;var Vu=`translateY(-50%)`;var Bu=(()=>{class i{_elementRef=_$1(hr$1);_changeDetectorRef=_$1(_P);_platform=_$1(j);_idGenerator=_$1(Ge$1);_ngZone=_$1(Me$1);_defaults=_$1(gl,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Ro$1(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=bP(`iconPrefixContainer`);_textPrefixContainerSignal=bP(`textPrefixContainer`);_iconSuffixContainerSignal=bP(`iconSuffixContainer`);_textSuffixContainerSignal=bP(`textSuffixContainer`);_prefixSuffixContainers=pD(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=CP(io$1);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Nt$1(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||Lu}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let n=e||this._defaults?.appearance||cl;this._appearanceSignal.set(n)}_appearanceSignal=xo$1(cl);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||ul}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||ul}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new Y;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=We();constructor(){let e=this._defaults,n=_$1(Xi$1);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),vu$1(()=>this._currentDirection=n.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=bn(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!bn(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=pD(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let n=this._control,r=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),n.controlType&&this._elementRef.nativeElement.classList.add(r+n.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=n.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=n.stateChanges?.pipe(ng([void 0,void 0]),ht$1(()=>[this._unwrapMaybeSignal(n.errorState),n.userAriaDescribedBy]),Xh(),kn$2(([[o,a],[s,d]])=>o!==s||a!==d)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),n.ngControl&&n.ngControl.valueChanges&&!bn(n.ngField)&&(this._valueChanges=n.ngControl.valueChanges.pipe(og(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),$h(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){xP({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=pD(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let n=this._control?.ngField||this._control?.ngControl;if(!n)return!1;if(bn(n)){let r=n();return e===`valid`?r.valid():e===`dirty`?r.dirty():e===`touched`?r.touched():e===`pending`?r.pending():e===`untouched`?!r.touched():e===`pristine`?!r.dirty():e===`invalid`?!r.valid():!1}else{let r=n;return e===`valid`?r.valid:e===`dirty`?r.dirty:e===`touched`?r.touched:e===`pending`?r.pending:e===`untouched`?r.untouched:e===`pristine`?r.pristine:e===`invalid`?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let o=this._hintChildren?this._hintChildren.find(s=>s.align===`start`):null,a=this._hintChildren?this._hintChildren.find(s=>s.align===`end`):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let n=this._control.describedByIds,r;if(n){let o=this._describedByIds||e;r=e.concat(n.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,n=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=n?.getBoundingClientRect().width??0,d=r?.getBoundingClientRect().width??0,u=o?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${Vu} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${a+s}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,a+s+d+u]}_writeOutlinedLabelStyles(e){if(e!==null){let[n,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=n),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let n=e.getRootNode();return n&&n!==e}return document.documentElement.contains(e)}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],n=[`textPrefixContainer`],r=[`iconSuffixContainer`],o=[`textSuffixContainer`],a=[`textField`],s=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],d=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function u(g,C){g&1&&up(0,`span`,21)}function m(g,C){if(g&1&&(ii$3(0,`label`,20),wI(1,1),iI(2,u,1,0,`span`,21),vc$1()),g&2){let c=EI(2);lp(`floating`,c._shouldLabelFloat())(`monitorResize`,c._hasOutline())(`id`,c._labelId),cp(`for`,c._control.disableAutomaticLabeling?null:c._control.id),nv(2),aI(!c.hideRequiredMarker&&c._unwrapMaybeSignal(c._control.required)?2:-1)}}function _(g,C){if(g&1&&iI(0,m,3,5,`label`,20),g&2){let c=EI();aI(c._hasFloatingLabel()?0:-1)}}function T(g,C){g&1&&up(0,`div`,7)}function z(g,C){}function ee(g,C){if(g&1&&rp(0,z,0,0,`ng-template`,13),g&2){EI(2);let c=NI(1);lp(`ngTemplateOutlet`,c)}}function k(g,C){if(g&1&&(ii$3(0,`div`,9),iI(1,ee,1,1,null,13),vc$1()),g&2){let c=EI();lp(`matFormFieldNotchedOutlineOpen`,c._shouldLabelFloat()),nv(),aI(c._forceDisplayInfixLabel()?-1:1)}}function P(g,C){g&1&&(ii$3(0,`div`,10,2),wI(2,2),vc$1())}function ue(g,C){g&1&&(ii$3(0,`div`,11,3),wI(2,3),vc$1())}function se(g,C){}function we(g,C){if(g&1&&rp(0,se,0,0,`ng-template`,13),g&2){EI();let c=NI(1);lp(`ngTemplateOutlet`,c)}}function et(g,C){g&1&&(ii$3(0,`div`,14,4),wI(2,4),vc$1())}function ve(g,C){g&1&&(ii$3(0,`div`,15,5),wI(2,5),vc$1())}function tt(g,C){g&1&&up(0,`div`,16)}function nt(g,C){g&1&&(ii$3(0,`div`,18),wI(1,6),vc$1())}function Ve(g,C){if(g&1&&(ii$3(0,`mat-hint`,22),ZI(1),vc$1()),g&2){let c=EI(2);lp(`id`,c._hintLabelId),nv(),Op(c.hintLabel)}}function _e(g,C){if(g&1&&(ii$3(0,`div`,19),iI(1,Ve,2,2,`mat-hint`,22),wI(2,7),up(3,`div`,23),wI(4,8),vc$1()),g&2){let c=EI();nv(),aI(c.hintLabel?1:-1)}}return kE({type:i,selectors:[[`mat-form-field`]],contentQueries:function(C,c,w){if(C&1&&(Dp(w,c._labelChild,io$1,5),Ep(w,xi$2,5)(w,fl,5)(w,pl,5)(w,ml,5)(w,ro$1,5)),C&2){_I();let Z;CI(Z=TI())&&(c._formFieldControl=Z.first),CI(Z=TI())&&(c._prefixChildren=Z),CI(Z=TI())&&(c._suffixChildren=Z),CI(Z=TI())&&(c._errorChildren=Z),CI(Z=TI())&&(c._hintChildren=Z)}},viewQuery:function(C,c){if(C&1&&(wp(c._iconPrefixContainerSignal,e,5)(c._textPrefixContainerSignal,n,5)(c._iconSuffixContainerSignal,r,5)(c._textSuffixContainerSignal,o,5),Ip(a,5)(e,5)(n,5)(r,5)(o,5)(al,5)(dl,5)(ll,5)),C&2){_I(4);let w;CI(w=TI())&&(c._textField=w.first),CI(w=TI())&&(c._iconPrefixContainer=w.first),CI(w=TI())&&(c._textPrefixContainer=w.first),CI(w=TI())&&(c._iconSuffixContainer=w.first),CI(w=TI())&&(c._textSuffixContainer=w.first),CI(w=TI())&&(c._floatingLabel=w.first),CI(w=TI())&&(c._notchedOutline=w.first),CI(w=TI())&&(c._lineRipple=w.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(C,c){C&2&&_p(`mat-mdc-form-field-label-always-float`,c._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,c._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,c._hasIconSuffix)(`mat-form-field-invalid`,c._unwrapMaybeSignal(c._control.errorState))(`mat-form-field-disabled`,c._unwrapMaybeSignal(c._control.disabled))(`mat-form-field-autofilled`,c._unwrapMaybeSignal(c._control.autofilled))(`mat-form-field-appearance-fill`,c.appearance==`fill`)(`mat-form-field-appearance-outline`,c.appearance==`outline`)(`mat-form-field-hide-placeholder`,c._hasFloatingLabel()&&!c._shouldLabelFloat())(`mat-primary`,c.color!==`accent`&&c.color!==`warn`)(`mat-accent`,c.color===`accent`)(`mat-warn`,c.color===`warn`)(`ng-untouched`,c._shouldForward(`untouched`))(`ng-touched`,c._shouldForward(`touched`))(`ng-pristine`,c._shouldForward(`pristine`))(`ng-dirty`,c._shouldForward(`dirty`))(`ng-valid`,c._shouldForward(`valid`))(`ng-invalid`,c._shouldForward(`invalid`))(`ng-pending`,c._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[iD([{provide:Si$2,useExisting:i},{provide:hl,useExisting:i}])],ngContentSelectors:d,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(C,c){if(C&1&&(DI(s),rp(0,_,1,1,`ng-template`,null,0,lD),ii$3(2,`div`,6,1),mp(`click`,function(Z){return c._control.onContainerClick(Z)}),iI(4,T,1,0,`div`,7),ii$3(5,`div`,8),iI(6,k,2,2,`div`,9),iI(7,P,3,0,`div`,10),iI(8,ue,3,0,`div`,11),ii$3(9,`div`,12),iI(10,we,1,1,null,13),wI(11),vc$1(),iI(12,et,3,0,`div`,14),iI(13,ve,3,0,`div`,15),vc$1(),iI(14,tt,1,0,`div`,16),vc$1(),ii$3(15,`div`,17),iI(16,nt,2,0,`div`,18)(17,_e,5,1,`div`,19),vc$1()),C&2){let w,Z=c._unwrapMaybeSignal(c._control.disabled);nv(2),_p(`mdc-text-field--filled`,!c._hasOutline())(`mdc-text-field--outlined`,c._hasOutline())(`mdc-text-field--no-label`,!c._hasFloatingLabel())(`mdc-text-field--disabled`,Z)(`mdc-text-field--invalid`,c._unwrapMaybeSignal(c._control.errorState)),nv(2),aI(!c._hasOutline()&&!Z?4:-1),nv(2),aI(c._hasOutline()?6:-1),nv(),aI(c._hasIconPrefix?7:-1),nv(),aI(c._hasTextPrefix?8:-1),nv(2),aI(!c._hasOutline()||c._forceDisplayInfixLabel()?10:-1),nv(2),aI(c._hasTextSuffix?12:-1),nv(),aI(c._hasIconSuffix?13:-1),nv(),aI(c._hasOutline()?-1:14),nv(),_p(`mat-mdc-form-field-subscript-dynamic-size`,c.subscriptSizing===`dynamic`);let Sl=c._getSubscriptMessageType();nv(),aI((w=Sl)===`error`?16:w===`hint`?17:-1)}},dependencies:[al,dl,Ri$2,ll,ro$1],styles:[`.mdc-text-field {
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
`],encapsulation:2})})()}return i})();var ju=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=kE({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,r){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return i})();var zu={passive:!0};var bl=(()=>{class i{_platform=_$1(j);_ngZone=_$1(Me$1);_renderer=_$1(lr$1).createRenderer(null,null);_styleLoader=_$1(ge$1);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return ft$2;this._styleLoader.load(ju);let n=ye(e),r=this._monitoredElements.get(n);if(r)return r.subject;let o=new Y,a=`cdk-text-field-autofilled`,s=u=>{u.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(a)?(n.classList.add(a),this._ngZone.run(()=>o.next({target:u.target,isAutofilled:!0}))):u.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(a)&&(n.classList.remove(a),this._ngZone.run(()=>o.next({target:u.target,isAutofilled:!1})))},d=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,s,zu)));return this._monitoredElements.set(n,{subject:o,unlisten:d}),o}stopMonitoring(e){let n=ye(e),r=this._monitoredElements.get(n);r&&(r.unlisten(),r.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var yl=new R(`MAT_INPUT_VALUE_ACCESSOR`);var vl=(()=>{class i{isErrorState(e,n){return!!(e&&e.invalid&&(e.touched||n&&n.submitted))}isSignalErrorState(e){if(!e)return!1;let n=e().invalid(),r=e().touched();return n&&r}static ɵfac=function(n){return new(n||i)};static ɵprov=pr$1({token:i,factory:i.ɵfac})}return i})();var Di$2=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(t,e,n,r,o){this._defaultMatcher=t,this._parentFormGroup=n,this._parentForm=r,this._stateChanges=o,e?Ro$1(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let t=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==t&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(t){if(this.formField&&t?.isSignalErrorState)return t.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,n=this.ngControl?this.ngControl.control:null;return t?.isErrorState(n,e)??!1}};var Uu=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var Hu=new R(`MAT_INPUT_CONFIG`);var U_=(()=>{class i{_elementRef=_$1(hr$1);_platform=_$1(j);ngControl=_$1(Ee$1,{optional:!0,self:!0});_autofillMonitor=_$1(bl);_ngZone=_$1(Me$1);_formField=_$1(Si$2,{optional:!0});_renderer=_$1(Da$2);_uid=_$1(Ge$1).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=_$1(Hu,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new Y;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Nt$1(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Ke$1.required)??!1}set required(e){this._required=Nt$1(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&dr().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Nt$1(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>dr().has(e));constructor(){let e=_$1(Mr,{optional:!0}),n=_$1(Ar,{optional:!0}),r=_$1(vl),o=_$1(yl,{optional:!0,self:!0}),a=_$1(yi$2,{optional:!0,self:!0}),s=this._elementRef.nativeElement,d=s.nodeName.toLowerCase();o?Ro$1(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new Di$2(r,a||this.ngControl,n,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=d===`select`,this._isTextarea=d===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&vu$1(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let n=this._elementRef.nativeElement;n.type===`number`?(n.type=`text`,n.setSelectionRange(0,0),n.type=`number`):n.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let n=this._elementRef.nativeElement;this._previousPlaceholder=e,e?n.setAttribute(`placeholder`,e):n.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){Uu.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,n=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&n&&n.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute(`aria-describedby`,e.join(` `)):n.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let n=e.target;!n.value&&n.selectionStart===0&&n.selectionEnd===0&&(n.setSelectionRange(1,1),n.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(n){return new(n||i)};static ɵdir=VE({type:i,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(n,r){n&1&&mp(`focus`,function(){return r._focusChanged(!0)})(`blur`,function(){return r._focusChanged(!1)})(`input`,function(){return r._onInput()}),n&2&&(hp(`id`,r.id)(`disabled`,r.disabled&&!r.disabledInteractive)(`required`,r.required),cp(`name`,r.name||null)(`readonly`,r._getReadonlyAttribute())(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null)(`aria-invalid`,r.empty&&r.required?null:r.errorState)(`aria-required`,r.required)(`id`,r.id),_p(`mat-input-server`,r._isServer)(`mat-mdc-form-field-textarea-control`,r._isInFormField&&r._isTextarea)(`mat-mdc-form-field-input-control`,r._isInFormField)(`mat-mdc-input-disabled-interactive`,r.disabledInteractive)(`mdc-text-field__input`,r._isInFormField)(`mat-mdc-native-select-inline`,r._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,MP]},exportAs:[`matInput`],features:[iD([{provide:xi$2,useExisting:i}]),rm]})}return i})();function _l(i,t){let e=localStorage.getItem(i),n=e?JSON.parse(e):{};return W$1(W$1({},t),n)}function G_(i){return`${Date.now()}${i??``}`}var xl=`adventure`;var Lt$1=_l(xl,{paragraph:0,notes:[{title:`Note du héros`}],disciplines:[],weapons:[],backpackItems:[]});var X_=(()=>{class i{constructor(){this.paragraph=xo$1(Lt$1.paragraph),this.notes=xo$1(Lt$1.notes),this.knownDisciplines=xo$1(new Set(Lt$1.disciplines)),this.ownedWeapons=xo$1(new Set(Lt$1.weapons)),this.masteredWeapon=xo$1(Lt$1.weaponMastery),this.backpackItems=xo$1(Lt$1.backpackItems),this.pinnedNote=pD(()=>this.notes().find(e=>e.pinned)??this.notes()[0]),vu$1(()=>{let e={paragraph:this.paragraph(),notes:this.notes(),disciplines:[...this.knownDisciplines()],weapons:[...this.ownedWeapons()],weaponMastery:this.masteredWeapon(),backpackItems:this.backpackItems()};localStorage.setItem(xl,JSON.stringify(e))})}static{this.ɵfac=function(n){return new(n||i)}}static{this.ɵprov=pr$1({token:i,factory:i.ɵfac})}}return i})();var di$1=20;var it$1=(()=>{class o{_ngZone=_$1(Me$1);_platform=_$1(j);_renderer=_$1(lr$1).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new Y;_scrolledCount=0;scrollContainers=/* @__PURE__ */ new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let e=this.scrollContainers.get(t);e&&(e.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=di$1){return this._platform.isBrowser?new T(e=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let n=t>0?this._scrolled.pipe(Wh(t)).subscribe(e):this._scrolled.subscribe(e);return this._scrolledCount++,()=>{n.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Mh()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,e)=>this.deregister(e)),this._scrolled.complete()}ancestorScrolled(t,e){let n=this.getAncestorScrollContainers(t);return this.scrolled(e).pipe(kn$2(s=>!s||n.indexOf(s)>-1))}getAncestorScrollContainers(t){let e=[];return this.scrollContainers.forEach((n,s)=>{this._targetContainsElement(s,t)&&e.push(s)}),e}_targetContainsElement(t,e){let n=ye(e),s=t.getElementRef().nativeElement;do if(n==s)return!0;while(n=n.parentElement);return!1}static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();var se=(()=>{class o{elementRef=_$1(hr$1);scrollDispatcher=_$1(it$1);ngZone=_$1(Me$1);dir=_$1(Xi$1,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new Y;_renderer=_$1(Da$2);_cleanupScroll;_elementScrolled=new Y;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let e=this.elementRef.nativeElement,n=this.dir&&this.dir.value==`rtl`;t.left??=n?t.end:t.start,t.right??=n?t.start:t.end,t.bottom!=null&&(t.top=e.scrollHeight-e.clientHeight-t.bottom),n&&xb()!=tn$1.NORMAL?(t.left!=null&&(t.right=e.scrollWidth-e.clientWidth-t.left),xb()==tn$1.INVERTED?t.left=t.right:xb()==tn$1.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=e.scrollWidth-e.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let e=this.elementRef.nativeElement;_b()?e.scrollTo(t):(t.top!=null&&(e.scrollTop=t.top),t.left!=null&&(e.scrollLeft=t.left))}measureScrollOffset(t){let e=`left`,n=`right`,s=this.elementRef.nativeElement;if(t==`top`)return s.scrollTop;if(t==`bottom`)return s.scrollHeight-s.clientHeight-s.scrollTop;let r=this.dir&&this.dir.value==`rtl`;return t==`start`?t=r?n:e:t==`end`&&(t=r?e:n),r&&xb()==tn$1.INVERTED?t==e?s.scrollWidth-s.clientWidth-s.scrollLeft:s.scrollLeft:r&&xb()==tn$1.NEGATED?t==e?s.scrollLeft+s.scrollWidth-s.clientWidth:-s.scrollLeft:t==e?s.scrollLeft:s.scrollWidth-s.clientWidth-s.scrollLeft}static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return o})();var hi$1=20;var _t=(()=>{class o{_platform=_$1(j);_listeners;_viewportSize=null;_change=new Y;_document=_$1(So$1);constructor(){let t=_$1(Me$1),e=_$1(lr$1).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let n=s=>this._change.next(s);this._listeners=[e.listen(`window`,`resize`,n),e.listen(`window`,`orientationchange`,n)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:e,height:n}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+n,right:t.left+e,height:n,width:e}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,e=this._getWindow(),n=t.documentElement,s=n.getBoundingClientRect();return{top:-s.top||t.body?.scrollTop||e.scrollY||n.scrollTop||0,left:-s.left||t.body?.scrollLeft||e.scrollX||n.scrollLeft||0}}change(t=hi$1){return t>0?this._change.pipe(Wh(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();var vt$1=class{_attachedHost=null;attach(i){return this._attachedHost=i,i.attach(this)}detach(){let i=this._attachedHost;i!=null&&(this._attachedHost=null,i.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(i){this._attachedHost=i}};var N$1=class extends vt$1{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(i,t,e,n,s,r){super(),this.component=i,this.viewContainerRef=t,this.injector=e,this.projectableNodes=n,this.bindings=s||null,this.directives=r||null}};var U=class extends vt$1{templateRef;viewContainerRef;context;injector;constructor(i,t,e,n){super(),this.templateRef=i,this.viewContainerRef=t,this.context=e,this.injector=n}get origin(){return this.templateRef.elementRef}attach(i,t=this.context){return this.context=t,super.attach(i)}detach(){return this.context=void 0,super.detach()}};var re$1=class extends vt$1{element;constructor(i){super(),this.element=i instanceof hr$1?i.nativeElement:i}};var nt$1=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(i){if(i instanceof N$1)return this._attachedPortal=i,this.attachComponentPortal(i);if(i instanceof U)return this._attachedPortal=i,this.attachTemplatePortal(i);if(this.attachDomPortal&&i instanceof re$1)return this._attachedPortal=i,this.attachDomPortal(i)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(i){this._disposeFn=i}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var Vt$1=class extends nt$1{outletElement;_appRef;_defaultInjector;constructor(i,t,e){super(),this.outletElement=i,this._appRef=t,this._defaultInjector=e}attachComponentPortal(i){let t;if(i.viewContainerRef){let e=i.injector||i.viewContainerRef.injector,n=e.get(vn,null,{optional:!0})||void 0;t=i.viewContainerRef.createComponent(i.component,{index:i.viewContainerRef.length,injector:e,ngModuleRef:n,projectableNodes:i.projectableNodes||void 0,bindings:i.bindings||void 0,directives:i.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let e=this._appRef,n=i.injector||this._defaultInjector||re$2.NULL,s=n.get(he$1,e.injector);t=AP(i.component,{elementInjector:n,environmentInjector:s,projectableNodes:i.projectableNodes||void 0,bindings:i.bindings||void 0,directives:i.directives||void 0}),e.attachView(t.hostView),this.setDisposeFn(()=>{e.viewCount>0&&e.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=i,t}attachTemplatePortal(i){let t=i.viewContainerRef,e=t.createEmbeddedView(i.templateRef,i.context,{injector:i.injector});return e.rootNodes.forEach(n=>this.outletElement.appendChild(n)),e.detectChanges(),this.setDisposeFn(()=>{let n=t.indexOf(e);n!==-1&&t.remove(n)}),this._attachedPortal=i,e}attachDomPortal=i=>{let t=i.element;t.parentNode;let e=this.outletElement.ownerDocument.createComment(`dom-portal`);t.parentNode.insertBefore(e,t),this.outletElement.appendChild(t),this._attachedPortal=i,super.setDisposeFn(()=>{e.parentNode&&e.parentNode.replaceChild(t,e)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(i){return i.hostView.rootNodes[0]}};var yt$1=(()=>{class o extends nt$1{_moduleRef=_$1(vn,{optional:!0});_document=_$1(So$1);_viewContainerRef=_$1(mi$3);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new Fe$2;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let e=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,n=e.createComponent(t.component,{index:e.length,injector:t.injector||e.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0});return e!==this._viewContainerRef&&this._insertContent(n.hostView.rootNodes[0]),super.setDisposeFn(()=>n.destroy()),this._attachedPortal=t,this._attachedRef=n,this.attached.emit(n),n}attachTemplatePortal(t){t.setAttachedHost(this);let e=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=e,this.attached.emit(e),e}attachDomPortal=t=>{let e=t.element;e.parentNode;let n=this._document.createComment(`dom-portal`);t.setAttachedHost(this),e.parentNode.insertBefore(n,e),this._insertContent(e),this._attachedPortal=t,super.setDisposeFn(()=>n.parentNode?.replaceChild(e,n))};_insertContent(t){let e=this._viewContainerRef.element.nativeElement;e.nodeType===e.ELEMENT_NODE?e.appendChild(t):e.parentNode?.insertBefore(t,e)}static ɵfac=(()=>{let t;return function(n){return(t||(t=wm(o)))(n||o)}})();static ɵdir=VE({type:o,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[tp]})}return o})();var Ve=_b();function Ct(o){return new Ft$1(o.get(_t),o.get(So$1))}var Ft$1=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(i,t){this._viewportRuler=i,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let i=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=i.style.left||``,this._previousHTMLStyles.top=i.style.top||``,i.style.left=kb(-this._previousScrollPosition.left),i.style.top=kb(-this._previousScrollPosition.top),i.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let i=this._document.documentElement,t=this._document.body,e=i.style,n=t.style,s=e.scrollBehavior||``,r=n.scrollBehavior||``;this._isEnabled=!1,e.left=this._previousHTMLStyles.left,e.top=this._previousHTMLStyles.top,i.classList.remove(`cdk-global-scrollblock`),Ve&&(e.scrollBehavior=n.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),Ve&&(e.scrollBehavior=s,n.scrollBehavior=r)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let t=this._document.documentElement,e=this._viewportRuler.getViewportSize();return t.scrollHeight>e.height||t.scrollWidth>e.width}};var Nt=class{enable(){}disable(){}attach(){}};function le$1(o,i){return i.some(t=>{let e=o.bottom<t.top,n=o.top>t.bottom,s=o.right<t.left,r=o.left>t.right;return e||n||s||r})}function Fe$1(o,i){return i.some(t=>{let e=o.top<t.top,n=o.bottom>t.bottom,s=o.left<t.left,r=o.right>t.right;return e||n||s||r})}function Wt$1(o,i){return new Bt$1(o.get(it$1),o.get(_t),o.get(Me$1),i)}var Bt$1=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(i,t,e,n){this._scrollDispatcher=i,this._viewportRuler=t,this._ngZone=e,this._config=n}attach(i){this._overlayRef,this._overlayRef=i}enable(){if(!this._scrollSubscription){let i=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(i).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:e,height:n}=this._viewportRuler.getViewportSize();le$1(t,[{width:e,height:n,bottom:n,right:e,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var $=class{positionStrategy;scrollStrategy=new Nt;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(i){if(i){let t=Object.keys(i);for(let e of t)i[e]!==void 0&&(this[e]=i[e])}}};var zt$1=class{connectionPair;scrollableViewProperties;constructor(i,t){this.connectionPair=i,this.scrollableViewProperties=t}};var Ye=(()=>{class o{_attachedOverlays=[];_document=_$1(So$1);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let e=this._attachedOverlays.indexOf(t);e>-1&&this._attachedOverlays.splice(e,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,e,n){return n.observers.length<1?!1:t.eventPredicate?t.eventPredicate(e):!0}static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();var Xe=(()=>{class o extends Ye{_ngZone=_$1(Me$1);_renderer=_$1(lr$1).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let e=this._attachedOverlays;for(let n=e.length-1;n>-1;n--){let s=e[n];if(this.canReceiveEvent(s,t,s._keydownEvents)){this._ngZone.run(()=>s._keydownEvents.next(t));break}}};static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();var Ge=(()=>{class o extends Ye{_platform=_$1(j);_ngZone=_$1(Me$1);_renderer=_$1(lr$1).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let e=this._document.body,n={capture:!0},s=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[s.listen(e,`pointerdown`,this._pointerDownListener,n),s.listen(e,`click`,this._clickListener,n),s.listen(e,`auxclick`,this._clickListener,n),s.listen(e,`contextmenu`,this._clickListener,n)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=e.style.cursor,e.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=be$1(t)};_clickListener=t=>{let e=be$1(t),n=t.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:e;this._pointerDownEventTarget=null;let s=this._attachedOverlays.slice();for(let r=s.length-1;r>-1;r--){let l=s[r],c=l._outsidePointerEvents;if(!(!l.hasAttached()||!this.canReceiveEvent(l,t,c))){if(Ne$1(l.overlayElement,e)||Ne$1(l.overlayElement,n))break;this._ngZone?this._ngZone.run(()=>c.next(t)):c.next(t)}}};static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();function Ne$1(o,i){let t=typeof ShadowRoot<`u`&&ShadowRoot,e=i;for(;e;){if(e===o)return!0;e=t&&e instanceof ShadowRoot?e.host:e.parentNode}return!1}var Ue$1=(()=>{class o{static ɵfac=function(e){return new(e||o)};static ɵcmp=kE({type:o,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(e,n){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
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
`],encapsulation:2})}return o})();var Yt$1=(()=>{class o{_platform=_$1(j);_containerElement;_document=_$1(So$1);_styleLoader=_$1(ge$1);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=`cdk-overlay-container`;if(this._platform.isBrowser||Db()){let n=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let s=0;s<n.length;s++)n[s].remove()}let e=this._document.createElement(`div`);e.classList.add(t),Db()?e.setAttribute(`platform`,`test`):this._platform.isBrowser||e.setAttribute(`platform`,`server`),this._document.body.appendChild(e),this._containerElement=e}_loadStyles(){this._styleLoader.load(Ue$1)}static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();var ce$1=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(i,t,e,n){this._renderer=t,this._ngZone=e,this.element=i.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=t.listen(this.element,`click`,n)}detach(){this._ngZone.runOutsideAngular(()=>{let i=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(i,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),i.style.pointerEvents=`none`,i.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function he(o){return o&&o.nodeType===1}var ae=xo$1([]);var ot$1=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new Y;_attachments=new Y;_detachments=new Y;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new Y;_outsidePointerEvents=new Y;_afterNextRenderRef;constructor(i,t,e,n,s,r,l,c,h,d=!1,p,b){this._portalOutlet=i,this._host=t,this._pane=e,this._config=n,this._ngZone=s,this._keyboardDispatcher=r,this._document=l,this._location=c,this._outsideClickDispatcher=h,this._animationsDisabled=d,this._injector=p,this._renderer=b,n.scrollStrategy&&(this._scrollStrategy=n.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=n.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(i){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(i);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),qp(()=>{ae.update(e=>e.includes(this)?e:[...e,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Py(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation===`pop-state`){let e=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>e.unsubscribe()}else this._config.disposeOnNavigation===`url-change`&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof t?.onDestroy==`function`&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let i=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),qp(()=>{ae.update(t=>t.filter(e=>e!==this))}),i}dispose(){if(this._disposed)return;let i=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,i&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,qp(()=>{ae.update(t=>t.filter(e=>e!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(i){i!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=i,this.hasAttached()&&(i.attach(this),this.updatePosition()))}updateSize(i){this._config=W$1(W$1({},this._config),i),this._updateElementSize()}setDirection(i){this._config=G(W$1({},this._config),{direction:i}),this._updateElementDirection()}addPanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!0)}removePanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!1)}getDirection(){let i=this._config.direction;return i?typeof i==`string`?i:i.value:`ltr`}updateScrollStrategy(i){i!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=i,this.hasAttached()&&(i.attach(this),i.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let i=this._pane.style;i.width=kb(this._config.width),i.height=kb(this._config.height),i.minWidth=kb(this._config.minWidth),i.minHeight=kb(this._config.minHeight),i.maxWidth=kb(this._config.maxWidth),i.maxHeight=kb(this._config.maxHeight)}_togglePointerEvents(i){this._pane.style.pointerEvents=i?``:`none`}_attachHost(){if(!this._host.parentElement){let i=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;he(i)?i.after(this._host):i?.type===`parent`?i.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(i){}}_attachBackdrop(){let i=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new ce$1(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(i))}):this._backdropRef.element.classList.add(i)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(i,t,e){let n=dg(t||[]).filter(s=>!!s);n.length&&(e?i.classList.add(...n):i.classList.remove(...n))}_detachContentWhenEmpty(){let i=!1;try{this._detachContentAfterRenderRef=Py(()=>{i=!0,this._detachContent()},{injector:this._injector})}catch(t){if(i)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let i=this._scrollStrategy;i?.disable(),i?.detach?.()}};var Be=`cdk-overlay-connected-position-bounding-box`;var ui$1=/([A-Za-z%]+)$/;function Xt$1(o,i){return new Ht$1(i,o.get(_t),o.get(So$1),o.get(j),o.get(Yt$1))}var Ht$1=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new Y;_resizeSubscription=q.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(i,t,e,n,s){this._viewportRuler=t,this._document=e,this._platform=n,this._overlayContainer=s,this.setOrigin(i)}attach(i){this._overlayRef&&this._overlayRef,this._validatePositions(),i.hostElement.classList.add(Be),this._overlayRef=i,this._boundingBox=i.hostElement,this._pane=i.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let i=this._originRect,t=this._overlayRect,e=this._viewportRect,n=this._containerRect,s=[],r;for(let l of this._preferredPositions){let c=this._getOriginPoint(i,n,l),h=this._getOverlayPoint(c,t,l),d=this._getOverlayFit(h,t,e,l);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(l,c);return}if(this._canFitWithFlexibleDimensions(d,h,e)){s.push({position:l,origin:c,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(c,l)});continue}(!r||r.overlayFit.visibleArea<d.visibleArea)&&(r={overlayFit:d,overlayPoint:h,originPoint:c,position:l,overlayRect:t})}if(s.length){let l=null,c=-1;for(let h of s){let d=h.boundingBoxRect.width*h.boundingBoxRect.height*(h.position.weight||1);d>c&&(c=d,l=h)}this._isPushed=!1,this._applyPosition(l.position,l.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(r.position,r.originPoint);return}this._applyPosition(r.position,r.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&Z$1(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(Be),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let i=this._lastPosition;i?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(i,this._getOriginPoint(this._originRect,this._containerRect,i))):this.apply()}withScrollableContainers(i){return this._scrollables=i,this}withPositions(i){return this._preferredPositions=i,i.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(i){return this._viewportMargin=i,this}withFlexibleDimensions(i=!0){return this._hasFlexibleDimensions=i,this}withGrowAfterOpen(i=!0){return this._growAfterOpen=i,this}withPush(i=!0){return this._canPush=i,this}withLockedPosition(i=!0){return this._positionLocked=i,this}setOrigin(i){return this._origin=i,this}withDefaultOffsetX(i){return this._offsetX=i,this}withDefaultOffsetY(i){return this._offsetY=i,this}withTransformOriginOn(i){return this._transformOriginSelector=i,this}withPopoverLocation(i){return this._popoverLocation=i,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof hr$1?this._origin.nativeElement:he(this._origin)?this._origin:null}_getOriginPoint(i,t,e){let n;if(e.originX==`center`)n=i.left+i.width/2;else{let r=this._isRtl()?i.right:i.left,l=this._isRtl()?i.left:i.right;n=e.originX==`start`?r:l}t.left<0&&(n-=t.left);let s;return e.originY==`center`?s=i.top+i.height/2:s=e.originY==`top`?i.top:i.bottom,t.top<0&&(s-=t.top),{x:n,y:s}}_getOverlayPoint(i,t,e){let n;e.overlayX==`center`?n=-t.width/2:e.overlayX===`start`?n=this._isRtl()?-t.width:0:n=this._isRtl()?0:-t.width;let s;return e.overlayY==`center`?s=-t.height/2:s=e.overlayY==`top`?0:-t.height,{x:i.x+n,y:i.y+s}}_getOverlayFit(i,t,e,n){let s=He(t),{x:r,y:l}=i,c=this._getOffset(n,`x`),h=this._getOffset(n,`y`);c&&(r+=c),h&&(l+=h);let d=0-r,p=r+s.width-e.width,b=0-l,D=l+s.height-e.height,k=this._subtractOverflows(s.width,d,p),R=this._subtractOverflows(s.height,b,D),me=k*R;return{visibleArea:me,isCompletelyWithinViewport:s.width*s.height===me,fitsInViewportVertically:R===s.height,fitsInViewportHorizontally:k==s.width}}_canFitWithFlexibleDimensions(i,t,e){if(this._hasFlexibleDimensions){let n=e.bottom-t.y,s=e.right-t.x,r=ze$1(this._overlayRef.getConfig().minHeight),l=ze$1(this._overlayRef.getConfig().minWidth),c=i.fitsInViewportVertically||r!=null&&r<=n,h=i.fitsInViewportHorizontally||l!=null&&l<=s;return c&&h}return!1}_pushOverlayOnScreen(i,t,e){if(this._previousPushAmount&&this._positionLocked)return{x:i.x+this._previousPushAmount.x,y:i.y+this._previousPushAmount.y};let n=He(t),s=this._viewportRect,r=Math.max(i.x+n.width-s.width,0),l=Math.max(i.y+n.height-s.height,0),c=Math.max(s.top-e.top-i.y,0),h=Math.max(s.left-e.left-i.x,0),d=0,p=0;return n.width<=s.width?d=h||-r:d=i.x<this._getViewportMarginStart()?s.left-e.left-i.x:0,n.height<=s.height?p=c||-l:p=i.y<this._getViewportMarginTop()?s.top-e.top-i.y:0,this._previousPushAmount={x:d,y:p},{x:i.x+d,y:i.y+p}}_applyPosition(i,t){if(this._setTransformOrigin(i),this._setOverlayElementStyles(t,i),this._setBoundingBoxStyles(t,i),i.panelClass&&this._addPanelClasses(i.panelClass),this._positionChanges.observers.length){let e=this._getScrollVisibility();if(i!==this._lastPosition||!this._lastScrollVisibility||!fi$1(this._lastScrollVisibility,e)){let n=new zt$1(i,e);this._positionChanges.next(n)}this._lastScrollVisibility=e}this._lastPosition=i,this._isInitialRender=!1}_setTransformOrigin(i){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),e,n=i.overlayY;i.overlayX===`center`?e=`center`:this._isRtl()?e=i.overlayX===`start`?`right`:`left`:e=i.overlayX===`start`?`left`:`right`;for(let s=0;s<t.length;s++)t[s].style.transformOrigin=`${e} ${n}`}_calculateBoundingBoxRect(i,t){let e=this._viewportRect,n=this._isRtl(),s,r,l;if(t.overlayY===`top`)r=i.y,s=e.height-r+this._getViewportMarginBottom();else if(t.overlayY===`bottom`)l=e.height-i.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),s=e.height-l+this._getViewportMarginTop();else{let D=Math.min(e.bottom-i.y+e.top,i.y),k=this._lastBoundingBoxSize.height;s=D*2,r=i.y-D,s>k&&!this._isInitialRender&&!this._growAfterOpen&&(r=i.y-k/2)}let c=t.overlayX===`start`&&!n||t.overlayX===`end`&&n,h=t.overlayX===`end`&&!n||t.overlayX===`start`&&n,d,p,b;if(h)b=e.width-i.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=i.x-this._getViewportMarginStart();else if(c)p=i.x,d=e.right-i.x-this._getViewportMarginEnd();else{let D=Math.min(e.right-i.x+e.left,i.x),k=this._lastBoundingBoxSize.width;d=D*2,p=i.x-D,d>k&&!this._isInitialRender&&!this._growAfterOpen&&(p=i.x-k/2)}return{top:r,left:p,bottom:l,right:b,width:d,height:s}}_setBoundingBoxStyles(i,t){let e=this._calculateBoundingBoxRect(i,t);!this._isInitialRender&&!this._growAfterOpen&&(e.height=Math.min(e.height,this._lastBoundingBoxSize.height),e.width=Math.min(e.width,this._lastBoundingBoxSize.width));let n={};if(this._hasExactPosition())n.top=n.left=`0`,n.bottom=n.right=`auto`,n.maxHeight=n.maxWidth=``,n.width=n.height=`100%`;else{let s=this._overlayRef.getConfig().maxHeight,r=this._overlayRef.getConfig().maxWidth;n.width=kb(e.width),n.height=kb(e.height),n.top=kb(e.top)||`auto`,n.bottom=kb(e.bottom)||`auto`,n.left=kb(e.left)||`auto`,n.right=kb(e.right)||`auto`,t.overlayX===`center`?n.alignItems=`center`:n.alignItems=t.overlayX===`end`?`flex-end`:`flex-start`,t.overlayY===`center`?n.justifyContent=`center`:n.justifyContent=t.overlayY===`bottom`?`flex-end`:`flex-start`,s&&(n.maxHeight=kb(s)),r&&(n.maxWidth=kb(r))}this._lastBoundingBoxSize=e,Z$1(this._boundingBox.style,n)}_resetBoundingBoxStyles(){Z$1(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){Z$1(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(i,t){let e={},n=this._hasExactPosition(),s=this._hasFlexibleDimensions,r=this._overlayRef.getConfig();if(n){let d=this._viewportRuler.getViewportScrollPosition();Z$1(e,this._getExactOverlayY(t,i,d)),Z$1(e,this._getExactOverlayX(t,i,d))}else e.position=`static`;let l=``,c=this._getOffset(t,`x`),h=this._getOffset(t,`y`);c&&(l+=`translateX(${c}px) `),h&&(l+=`translateY(${h}px)`),e.transform=l.trim(),r.maxHeight&&(n?e.maxHeight=kb(r.maxHeight):s&&(e.maxHeight=``)),r.maxWidth&&(n?e.maxWidth=kb(r.maxWidth):s&&(e.maxWidth=``)),Z$1(this._pane.style,e)}_getExactOverlayY(i,t,e){let n={top:``,bottom:``},s=this._getOverlayPoint(t,this._overlayRect,i);if(this._isPushed&&(s=this._pushOverlayOnScreen(s,this._overlayRect,e)),i.overlayY===`bottom`)n.bottom=`${this._document.documentElement.clientHeight-(s.y+this._overlayRect.height)}px`;else n.top=kb(s.y);return n}_getExactOverlayX(i,t,e){let n={left:``,right:``},s=this._getOverlayPoint(t,this._overlayRect,i);this._isPushed&&(s=this._pushOverlayOnScreen(s,this._overlayRect,e));let r;if(this._isRtl()?r=i.overlayX===`end`?`left`:`right`:r=i.overlayX===`end`?`right`:`left`,r===`right`)n.right=`${this._document.documentElement.clientWidth-(s.x+this._overlayRect.width)}px`;else n.left=kb(s.x);return n}_getScrollVisibility(){let i=this._getOriginRect(),t=this._pane.getBoundingClientRect(),e=this._scrollables.map(n=>n.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:Fe$1(i,e),isOriginOutsideView:le$1(i,e),isOverlayClipped:Fe$1(t,e),isOverlayOutsideView:le$1(t,e)}}_subtractOverflows(i,...t){return t.reduce((e,n)=>e-Math.max(n,0),i)}_getNarrowedViewportRect(){let i=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,e=this._viewportRuler.getViewportScrollPosition();return{top:e.top+this._getViewportMarginTop(),left:e.left+this._getViewportMarginStart(),right:e.left+i-this._getViewportMarginEnd(),bottom:e.top+t-this._getViewportMarginBottom(),width:i-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(i,t){return t===`x`?i.offsetX==null?this._offsetX:i.offsetX:i.offsetY==null?this._offsetY:i.offsetY}_validatePositions(){}_addPanelClasses(i){this._pane&&dg(i).forEach(t=>{t!==``&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(i=>{this._pane.classList.remove(i)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let i=this._origin;if(i instanceof hr$1)return i.nativeElement.getBoundingClientRect();if(i instanceof Element)return i.getBoundingClientRect();let t=i.width||0,e=i.height||0;return{top:i.y,bottom:i.y+e,left:i.x,right:i.x+t,height:e,width:t}}_getContainerRect(){let i=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,t=this._overlayContainer.getContainerElement();i&&(t.style.display=`block`);let e=t.getBoundingClientRect();return i&&(t.style.display=``),e}};function Z$1(o,i){for(let t in i)Object.hasOwn(i,t)&&(o[t]=i[t]);return o}function ze$1(o){if(typeof o!=`number`&&o!=null){let[i,t]=o.split(ui$1);return!t||t===`px`?parseFloat(i):null}return o||null}function He(o){return{top:Math.floor(o.top),right:Math.floor(o.right),bottom:Math.floor(o.bottom),left:Math.floor(o.left),width:Math.floor(o.width),height:Math.floor(o.height)}}function fi$1(o,i){return o===i?!0:o.isOriginClipped===i.isOriginClipped&&o.isOriginOutsideView===i.isOriginOutsideView&&o.isOverlayClipped===i.isOverlayClipped&&o.isOverlayOutsideView===i.isOverlayOutsideView}var je$1=`cdk-global-overlay-wrapper`;function wt(o){return new jt$1}var jt$1=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(i){let t=i.getConfig();this._overlayRef=i,this._width&&!t.width&&i.updateSize({width:this._width}),this._height&&!t.height&&i.updateSize({height:this._height}),i.hostElement.classList.add(je$1),this._isDisposed=!1}top(i=``){return this._bottomOffset=``,this._topOffset=i,this._alignItems=`flex-start`,this}left(i=``){return this._xOffset=i,this._xPosition=`left`,this}bottom(i=``){return this._topOffset=``,this._bottomOffset=i,this._alignItems=`flex-end`,this}right(i=``){return this._xOffset=i,this._xPosition=`right`,this}start(i=``){return this._xOffset=i,this._xPosition=`start`,this}end(i=``){return this._xOffset=i,this._xPosition=`end`,this}width(i=``){return this._overlayRef?this._overlayRef.updateSize({width:i}):this._width=i,this}height(i=``){return this._overlayRef?this._overlayRef.updateSize({height:i}):this._height=i,this}centerHorizontally(i=``){return this.left(i),this._xPosition=`center`,this}centerVertically(i=``){return this.top(i),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let i=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,{width:n,height:s,maxWidth:r,maxHeight:l}=this._overlayRef.getConfig(),c=(n===`100%`||n===`100vw`)&&(!r||r===`100%`||r===`100vw`),h=(s===`100%`||s===`100vh`)&&(!l||l===`100%`||l===`100vh`),d=this._xPosition,p=this._xOffset,b=this._overlayRef.getConfig().direction===`rtl`,D=``,k=``,R=``;c?R=`flex-start`:d===`center`?(R=`center`,b?k=p:D=p):b?d===`left`||d===`end`?(R=`flex-end`,D=p):(d===`right`||d===`start`)&&(R=`flex-start`,k=p):d===`left`||d===`start`?(R=`flex-start`,D=p):(d===`right`||d===`end`)&&(R=`flex-end`,k=p),i.position=this._cssPosition,i.marginLeft=c?`0`:D,i.marginTop=h?`0`:this._topOffset,i.marginBottom=this._bottomOffset,i.marginRight=c?`0`:k,t.justifyContent=R,t.alignItems=h?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let i=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,e=t.style;t.classList.remove(je$1),e.justifyContent=e.alignItems=i.marginTop=i.marginBottom=i.marginLeft=i.marginRight=i.position=``,this._overlayRef=null,this._isDisposed=!0}};var pe=new R(`OVERLAY_DEFAULT_CONFIG`);function st$1(o,i){o.get(ge$1).load(Ue$1);let t=o.get(Yt$1),e=o.get(So$1),n=o.get(Ge$1),s=o.get(yi$3),r=o.get(Xi$1),l=o.get(Da$2,null,{optional:!0})||o.get(lr$1).createRenderer(null,null),c=new $(i),h=o.get(pe,null,{optional:!0})?.usePopover??!0;c.direction=c.direction||r.value,!e.body||!(`showPopover`in e.body)?c.usePopover=!1:c.usePopover=i?.usePopover??h;let d=e.createElement(`div`),p=e.createElement(`div`);d.id=n.getId(`cdk-overlay-`),d.classList.add(`cdk-overlay-pane`),p.appendChild(d),c.usePopover&&(p.setAttribute(`popover`,`manual`),p.classList.add(`cdk-overlay-popover`));let b=c.usePopover?c.positionStrategy?.getPopoverInsertionPoint?.():null;return he(b)?b.after(p):b?.type===`parent`?b.element.appendChild(p):t.getContainerElement().appendChild(p),new ot$1(new Vt$1(d,s,o),p,d,c,o.get(Me$1),o.get(Xe),e,o.get(Jo$2),o.get(Ge),i?.disableAnimations??o.get(Hg,null,{optional:!0})===`NoopAnimations`,o.get(he$1),l)}var gi$1=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var mi$1=new R(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let o=_$1(re$2);return()=>Wt$1(o)}});var de$1=(()=>{class o{elementRef=_$1(hr$1);static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return o})();var Ze=new R(`cdk-connected-overlay-default-config`);var _i$1=(()=>{class o{_dir=_$1(Xi$1,{optional:!0});_injector=_$1(re$2);_overlayRef;_templatePortal;_backdropSubscription=q.EMPTY;_attachSubscription=q.EMPTY;_detachSubscription=q.EMPTY;_positionSubscription=q.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=_$1(mi$1);_ngZone=_$1(Me$1);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!=`string`&&this._assignConfig(t)}backdropClick=new Fe$2;positionChange=new Fe$2;attach=new Fe$2;detach=new Fe$2;overlayKeydown=new Fe$2;overlayOutsideClick=new Fe$2;constructor(){let t=_$1(cr$1),e=_$1(mi$3),n=_$1(Ze,{optional:!0}),s=_$1(pe,{optional:!0});this.usePopover=s?.usePopover===!1?null:`global`,this._templatePortal=new U(t,e),this.scrollStrategy=this._scrollStrategyFactory(),n&&this._assignConfig(n)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=gi$1);let t=this._overlayRef=st$1(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(e=>{this.overlayKeydown.next(e),e.keyCode===27&&!this.disableClose&&!ja$1(e)&&(e.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(e=>{let n=this._getOriginElement(),s=be$1(e);(!n||n!==s&&!n.contains(s))&&this.overlayOutsideClick.next(e)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),e=new $({direction:this._dir||`ltr`,positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(e.height=this.height),(this.minWidth||this.minWidth===0)&&(e.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(e.minHeight=this.minHeight),this.backdropClass&&(e.backdropClass=this.backdropClass),this.panelClass&&(e.panelClass=this.panelClass),e}_updatePositionStrategy(t){let e=this.positions.map(n=>({originX:n.originX,originY:n.originY,overlayX:n.overlayX,overlayY:n.overlayY,offsetX:n.offsetX||this.offsetX,offsetY:n.offsetY||this.offsetY,panelClass:n.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(e).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let t=Xt$1(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof de$1?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof de$1?this.origin.elementRef.nativeElement:this.origin instanceof hr$1?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(e=>this.backdropClick.emit(e)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(ig(()=>this.positionChange.observers.length>0)).subscribe(e=>{this._ngZone.run(()=>this.positionChange.emit(e)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,MP],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,MP],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,MP],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,MP],push:[2,`cdkConnectedOverlayPush`,`push`,MP],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,t=>t===`url-change`||t===`pop-state`?t:MP(t)],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,MP],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[rm]})}return o})();var B=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var fe=(()=>{class o extends nt$1{_elementRef=_$1(hr$1);_focusTrapFactory=_$1(Zd);_config;_interactivityChecker=_$1(Bd);_ngZone=_$1(Me$1);_focusMonitor=_$1(nr$1);_renderer=_$1(Da$2);_changeDetectorRef=_$1(_P);_injector=_$1(re$2);_platform=_$1(j);_document=_$1(So$1);_portalOutlet;_focusTrapped=new Y;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=_$1(B,{optional:!0})||new B,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(t){this._ariaLabelledByQueue.push(t),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(t){let e=this._ariaLabelledByQueue.indexOf(t);e>-1&&(this._ariaLabelledByQueue.splice(e,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._contentAttached(),e}attachTemplatePortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._contentAttached(),e}attachDomPortal=t=>{this._portalOutlet.hasAttached();let e=this._portalOutlet.attachDomPortal(t);return this._contentAttached(),e};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(t,e){this._interactivityChecker.isFocusable(t)||(t.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let n=()=>{s(),r(),t.removeAttribute(`tabindex`)},s=this._renderer.listen(t,`blur`,n),r=this._renderer.listen(t,`mousedown`,n)})),t.focus(e)}_focusByCssSelector(t,e){let n=this._elementRef.nativeElement.querySelector(t);n&&this._forceFocus(n,e)}_trapFocus(t){this._isDestroyed||Py(()=>{let e=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case`dialog`:this._containsFocus()||e.focus(t);break;case!0:case`first-tabbable`:this._focusTrap?.focusInitialElement(t)||this._focusDialogContainer(t);break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`,t);break;default:this._focusByCssSelector(this._config.autoFocus,t)}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let t=this._config.restoreFocus,e=null;if(typeof t==`string`?e=this._document.querySelector(t):typeof t==`boolean`?e=t?this._elementFocusedBeforeDialogWasOpened:null:t&&(e=t),this._config.restoreFocus&&e&&typeof e.focus==`function`){let n=Pd(),s=this._elementRef.nativeElement;(!n||n===this._document.body||n===s||s.contains(n))&&(this._focusMonitor?(this._focusMonitor.focusVia(e,this._closeInteractionType),this._closeInteractionType=null):e.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(t){this._elementRef.nativeElement.focus?.(t)}_containsFocus(){let t=this._elementRef.nativeElement,e=Pd();return t===e||t.contains(e)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=Pd()))}static ɵfac=function(e){return new(e||o)};static ɵcmp=(function(){function t(e,n){}return kE({type:o,selectors:[[`cdk-dialog-container`]],viewQuery:function(n,s){if(n&1&&Ip(yt$1,7),n&2){let r;CI(r=TI())&&(s._portalOutlet=r.first)}},hostAttrs:[`tabindex`,`-1`,1,`cdk-dialog-container`],hostVars:6,hostBindings:function(n,s){n&2&&cp(`id`,s._config.id||null)(`role`,s._config.role)(`aria-modal`,s._config.ariaModal)(`aria-labelledby`,s._config.ariaLabel?null:s._ariaLabelledByQueue[0])(`aria-label`,s._config.ariaLabel)(`aria-describedby`,s._config.ariaDescribedBy||null)},features:[tp],decls:1,vars:0,consts:[[`cdkPortalOutlet`,``]],template:function(n,s){n&1&&rp(0,t,0,0,`ng-template`,0)},dependencies:[yt$1],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return o})();var K=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new Y;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(i,t){this.overlayRef=i,this.config=t,this.disableClose=t.disableClose,this.backdropClick=i.backdropClick(),this.keydownEvents=i.keydownEvents(),this.outsidePointerEvents=i.outsidePointerEvents(),this.id=t.id,this.keydownEvents.subscribe(e=>{e.keyCode===27&&!this.disableClose&&!ja$1(e)&&(e.preventDefault(),this.close(void 0,{focusOrigin:`keyboard`}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:`mouse`}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=i.detachments().subscribe(()=>{t.closeOnOverlayDetachments!==!1&&this.close()})}close(i,t){if(this._canClose(i)){let e=this.closed;this.containerInstance._closeInteractionType=t?.focusOrigin||`program`,this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),e.next(i),e.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(i=``,t=``){return this.overlayRef.updateSize({width:i,height:t}),this}addPanelClass(i){return this.overlayRef.addPanelClass(i),this}removePanelClass(i){return this.overlayRef.removePanelClass(i),this}_canClose(i){let t=this.config;return!!this.containerInstance&&(!t.closePredicate||t.closePredicate(i,t,this.componentInstance))}};var vi$1=new R(`DialogScrollStrategy`,{providedIn:`root`,factory:()=>{let o=_$1(re$2);return()=>Ct(o)}});var yi$1=new R(`DialogData`);var bi$1=new R(`DefaultDialogConfig`);function Ci$1(o){let i=xo$1(o),t=new Fe$2;return{valueSignal:i,get value(){return i()},change:t,ngOnDestroy(){t.complete()}}}var Ke=(()=>{class o{_injector=_$1(re$2);_defaultOptions=_$1(bi$1,{optional:!0});_parentDialog=_$1(o,{optional:!0,skipSelf:!0});_overlayContainer=_$1(Yt$1);_idGenerator=_$1(Ge$1);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new Y;_afterOpenedAtThisLevel=new Y;_ariaHiddenElements=/* @__PURE__ */ new Map;_scrollStrategy=_$1(vi$1);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=Hh(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ng(void 0)));open(t,e){let n=this._defaultOptions||new B;e=W$1(W$1({},n),e),e.id=e.id||this._idGenerator.getId(`cdk-dialog-`),e.id&&this.getDialogById(e.id);let s=this._getOverlayConfig(e),r=st$1(this._injector,s),l=new K(r,e),c=this._attachContainer(r,l,e);if(l.containerInstance=c,!this.openDialogs.length){let h=this._overlayContainer.getContainerElement();c._focusTrapped?c._focusTrapped.pipe(Vi$1(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(h)}):this._hideNonDialogContentFromAssistiveTechnology(h)}return this._attachDialogContent(t,l,c,e),this.openDialogs.push(l),l.closed.subscribe(()=>this._removeOpenDialog(l,!0)),this.afterOpened.next(l),l}closeAll(){ue$1(this.openDialogs,t=>t.close())}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){ue$1(this._openDialogsAtThisLevel,t=>{t.config.closeOnDestroy===!1&&this._removeOpenDialog(t,!1)}),ue$1(this._openDialogsAtThisLevel,t=>t.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(t){let e=new $({positionStrategy:t.positionStrategy||wt().centerHorizontally().centerVertically(),scrollStrategy:t.scrollStrategy||this._scrollStrategy(),panelClass:t.panelClass,hasBackdrop:t.hasBackdrop,direction:t.direction,minWidth:t.minWidth,minHeight:t.minHeight,maxWidth:t.maxWidth,maxHeight:t.maxHeight,width:t.width,height:t.height,disposeOnNavigation:t.closeOnNavigation,disableAnimations:t.disableAnimations});return t.backdropClass&&(e.backdropClass=t.backdropClass),e}_attachContainer(t,e,n){let s=n.injector||n.viewContainerRef?.injector,r=[{provide:B,useValue:n},{provide:K,useValue:e},{provide:ot$1,useValue:t}],l;n.container?typeof n.container==`function`?l=n.container:(l=n.container.type,r.push(...n.container.providers(n))):l=fe;let c=new N$1(l,n.viewContainerRef,re$2.create({parent:s||this._injector,providers:r}));return t.attach(c).instance}_attachDialogContent(t,e,n,s){if(t instanceof cr$1){let r=this._createInjector(s,e,n,void 0),l={$implicit:s.data,dialogRef:e};s.templateContext&&(l=W$1(W$1({},l),typeof s.templateContext==`function`?s.templateContext():s.templateContext)),n.attachTemplatePortal(new U(t,null,l,r))}else{let r=this._createInjector(s,e,n,this._injector),l=n.attachComponentPortal(new N$1(t,s.viewContainerRef,r,null,s.bindings));e.componentRef=l,e.componentInstance=l.instance}}_createInjector(t,e,n,s){let r=t.injector||t.viewContainerRef?.injector,l=[{provide:yi$1,useValue:t.data},{provide:K,useValue:e}];return t.providers&&(typeof t.providers==`function`?l.push(...t.providers(e,t,n)):l.push(...t.providers)),t.direction&&(!r||!r.get(Xi$1,null,{optional:!0}))&&l.push({provide:Xi$1,useValue:Ci$1(t.direction)}),re$2.create({parent:r||s,providers:l})}_removeOpenDialog(t,e){let n=this.openDialogs.indexOf(t);n>-1&&(this.openDialogs.splice(n,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((s,r)=>{s?r.setAttribute(`aria-hidden`,s):r.removeAttribute(`aria-hidden`)}),this._ariaHiddenElements.clear(),e&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(t){if(t.parentElement){let e=t.parentElement.children;for(let n=e.length-1;n>-1;n--){let s=e[n];s!==t&&s.nodeName!==`SCRIPT`&&s.nodeName!==`STYLE`&&!s.hasAttribute(`aria-live`)&&!s.hasAttribute(`popover`)&&(this._ariaHiddenElements.set(s,s.getAttribute(`aria-hidden`)),s.setAttribute(`aria-hidden`,`true`))}}}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();function ue$1(o,i){let t=o.length;for(;t--;)i(o[t])}var Ut$1=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var ge=`mdc-dialog--open`;var Qe=`mdc-dialog--opening`;var qe$1=`mdc-dialog--closing`;var wi$1=150;var ki$1=75;var Si$1=(()=>{class o extends fe{_animationStateChanged=new Fe$2;_animationsEnabled=!We();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?ti$1(this._config.enterAnimationDuration)??wi$1:0;_exitAnimationDuration=this._animationsEnabled?ti$1(this._config.exitAnimationDuration)??ki$1:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Je,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Qe,ge)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(ge),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(ge),this._animationsEnabled?(this._hostElement.style.setProperty(Je,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(qe$1)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(t){this._actionSectionCount+=t,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Qe,qe$1)}_waitForAnimationToComplete(t,e){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(e,t)}_requestAnimationFrame(t){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(t):t()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(t){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:t})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(t){let e=super.attachComponentPortal(t);return e.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),e}static ɵfac=(()=>{let t;return function(n){return(t||(t=wm(o)))(n||o)}})();static ɵcmp=(function(){function t(e,n){}return kE({type:o,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(n,s){n&2&&(hp(`id`,s._config.id),cp(`aria-modal`,s._config.ariaModal)(`role`,s._config.role)(`aria-labelledby`,s._config.ariaLabel?null:s._ariaLabelledByQueue[0])(`aria-label`,s._config.ariaLabel)(`aria-describedby`,s._config.ariaDescribedBy||null),_p(`_mat-animation-noopable`,!s._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,s._actionSectionCount>0))},features:[tp],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(n,s){n&1&&(ii$3(0,`div`,0)(1,`div`,1),rp(2,t,0,0,`ng-template`,2),vc$1()())},dependencies:[yt$1],styles:[`.mat-mdc-dialog-container {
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
`],encapsulation:2,changeDetection:1})})()}return o})();var Je=`--mat-dialog-transition-duration`;function ti$1(o){return o==null?null:typeof o==`number`?o:o.endsWith(`ms`)?Ma$1(o.substring(0,o.length-2)):o.endsWith(`s`)?Ma$1(o.substring(0,o.length-1))*1e3:o===`0`?0:null}var Gt$1=(function(o){return o[o.OPEN=0]=`OPEN`,o[o.CLOSING=1]=`CLOSING`,o[o.CLOSED=2]=`CLOSED`,o})(Gt$1||{});var kt$1=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new Sn(1);_beforeClosed=new Sn(1);_result;_closeFallbackTimeout;_state=Gt$1.OPEN;_closeInteractionType;constructor(i,t,e){this._ref=i,this._config=t,this._containerInstance=e,this.disableClose=t.disableClose,this.id=i.id,i.addPanelClass(`mat-mdc-dialog-panel`),e._animationStateChanged.pipe(kn$2(n=>n.state===`opened`),Vi$1(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),e._animationStateChanged.pipe(kn$2(n=>n.state===`closed`),Vi$1(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),i.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),$h(this.backdropClick(),this.keydownEvents().pipe(kn$2(n=>n.keyCode===27&&!this.disableClose&&!ja$1(n)))).subscribe(n=>{this.disableClose||(n.preventDefault(),ei$1(this,n.type===`keydown`?`keyboard`:`mouse`))})}close(i){let t=this._config.closePredicate;t&&!t(i,this._config,this.componentInstance)||(this._result=i,this._containerInstance._animationStateChanged.pipe(kn$2(e=>e.state===`closing`),Vi$1(1)).subscribe(e=>{this._beforeClosed.next(i),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),e.totalTime+100)}),this._state=Gt$1.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(i){let t=this._ref.config.positionStrategy;return i&&(i.left||i.right)?i.left?t.left(i.left):t.right(i.right):t.centerHorizontally(),i&&(i.top||i.bottom)?i.top?t.top(i.top):t.bottom(i.bottom):t.centerVertically(),this._ref.updatePosition(),this}updateSize(i=``,t=``){return this._ref.updateSize(i,t),this}addPanelClass(i){return this._ref.addPanelClass(i),this}removePanelClass(i){return this._ref.removePanelClass(i),this}getState(){return this._state}_finishDialogClose(){this._state=Gt$1.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function ei$1(o,i,t){return o._closeInteractionType=i,o.close(t)}var Di$1=new R(`MatMdcDialogData`);var Oi$1=new R(`mat-mdc-dialog-default-options`);var xi$1=new R(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let o=_$1(re$2);return()=>Ct(o)}});var ii$1=(()=>{class o{_defaultOptions=_$1(Oi$1,{optional:!0});_scrollStrategy=_$1(xi$1);_parentDialog=_$1(o,{optional:!0,skipSelf:!0});_idGenerator=_$1(Ge$1);_injector=_$1(re$2);_dialog=_$1(Ke);_animationsDisabled=We();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new Y;_afterOpenedAtThisLevel=new Y;dialogConfigClass=Ut$1;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Hh(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ng(void 0)));constructor(){this._dialogRefConstructor=kt$1,this._dialogContainerType=Si$1,this._dialogDataToken=Di$1}open(t,e){let n;e=W$1(W$1({},this._defaultOptions||new Ut$1),e),e.id=e.id||this._idGenerator.getId(`mat-mdc-dialog-`),e.scrollStrategy=e.scrollStrategy||this._scrollStrategy();let s=this._dialog.open(t,G(W$1({},e),{positionStrategy:wt(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||e.enterAnimationDuration?.toLocaleString()===`0`||e.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:e},{provide:B,useValue:e}]},templateContext:()=>({dialogRef:n}),providers:(r,l,c)=>(n=new this._dialogRefConstructor(r,e,c),n.updatePosition(e?.position),[{provide:this._dialogContainerType,useValue:c},{provide:this._dialogDataToken,useValue:l.data},{provide:this._dialogRefConstructor,useValue:n},{provide:K,useValue:null}])}));return n.componentRef=s.componentRef,n.componentInstance=s.componentInstance,this.openDialogs.push(n),this.afterOpened.next(n),n.afterClosed().subscribe(()=>{let r=this.openDialogs.indexOf(n);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||this._getAfterAllClosed().next())}),n}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(t){let e=t.length;for(;e--;)t[e].close()}static ɵfac=function(e){return new(e||o)};static ɵprov=pr$1({token:o,factory:o.ɵfac})}return o})();var Qo$1=(()=>{class o{dialogRef=_$1(kt$1,{optional:!0});_elementRef=_$1(hr$1);_dialog=_$1(ii$1);ariaLabel;type=`button`;dialogResult;_matDialogClose;ngOnInit(){this.dialogRef||(this.dialogRef=oi$1(this._elementRef,this._dialog.openDialogs))}ngOnChanges(t){let e=t._matDialogClose;e&&(this.dialogResult=e.currentValue)}_onButtonClick(t){this._elementRef.nativeElement.getAttribute(`aria-disabled`)!==`true`&&ei$1(this.dialogRef,t.screenX===0&&t.screenY===0?`keyboard`:`mouse`,this.dialogResult)}static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o,selectors:[[``,`mat-dialog-close`,``],[``,`matDialogClose`,``]],hostVars:2,hostBindings:function(e,n){e&1&&mp(`click`,function(r){return n._onButtonClick(r)}),e&2&&cp(`aria-label`,n.ariaLabel||null)(`type`,n.type)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],type:`type`,dialogResult:[0,`mat-dialog-close`,`dialogResult`],_matDialogClose:[0,`matDialogClose`,`_matDialogClose`]},exportAs:[`matDialogClose`],features:[rm]})}return o})();var ni$1=(()=>{class o{_dialogRef=_$1(kt$1,{optional:!0});_elementRef=_$1(hr$1);_dialog=_$1(ii$1);ngOnInit(){this._dialogRef||(this._dialogRef=oi$1(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o})}return o})();var qo$1=(()=>{class o extends ni$1{id=_$1(Ge$1).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let t;return function(n){return(t||(t=wm(o)))(n||o)}})();static ɵdir=VE({type:o,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(e,n){e&2&&hp(`id`,n.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[tp]})}return o})();var Jo$1=(()=>{class o{static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[UE([se])]})}return o})();var ts$1=(()=>{class o extends ni$1{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static ɵfac=(()=>{let t;return function(n){return(t||(t=wm(o)))(n||o)}})();static ɵdir=VE({type:o,selectors:[[``,`mat-dialog-actions`,``],[`mat-dialog-actions`],[``,`matDialogActions`,``]],hostAttrs:[1,`mat-mdc-dialog-actions`,`mdc-dialog__actions`],hostVars:6,hostBindings:function(e,n){e&2&&_p(`mat-mdc-dialog-actions-align-start`,n.align===`start`)(`mat-mdc-dialog-actions-align-center`,n.align===`center`)(`mat-mdc-dialog-actions-align-end`,n.align===`end`)},inputs:{align:`align`},features:[tp]})}return o})();function oi$1(o,i){let t=o.nativeElement.parentElement;for(;t&&!t.classList.contains(`mat-mdc-dialog-container`);)t=t.parentElement;return t?i.find(e=>e.id===t.id):null}var ri$1=20;var ai$1=new R(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let o=_$1(re$2);return()=>Wt$1(o,{scrollThrottle:ri$1})}});var li$1=new R(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var si=`tooltip-panel`;var Ri$1={passive:!0};var Pi$1=8;var Ei$1=8;var Mi$1=24;var Ai$1=200;var Ti$1=(()=>{class o{_elementRef=_$1(hr$1);_ngZone=_$1(Me$1);_platform=_$1(j);_ariaDescriber=_$1(mb);_focusMonitor=_$1(nr$1);_dir=_$1(Xi$1);_injector=_$1(re$2);_viewContainerRef=_$1(mi$3);_mediaMatcher=_$1(ir);_document=_$1(So$1);_renderer=_$1(Da$2);_animationsDisabled=We();_defaultOptions=_$1(li$1,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=ci$1;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(t){t!==this._position&&(this._position=t,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(t){this._positionAtOrigin=Nt$1(t),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(t){let e=Nt$1(t);this._disabled!==e&&(this._disabled=e,e?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(t){this._showDelay=Ma$1(t)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(t){this._hideDelay=Ma$1(t),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(t){let e=this._message;this._message=t!=null?String(t).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(e)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(t){this._tooltipClass=t,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new Y;_isDestroyed=!1;constructor(){let t=this._defaultOptions;t&&(this._showDelay=t.showDelay,this._hideDelay=t.hideDelay,t.position&&(this.position=t.position),t.positionAtOrigin&&(this.positionAtOrigin=t.positionAtOrigin),t.touchGestures&&(this.touchGestures=t.touchGestures),t.tooltipClass&&(this.tooltipClass=t.tooltipClass)),this._viewportMargin=Pi$1}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(og(this._destroyed)).subscribe(t=>{t?t===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let t=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(e=>e()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(t,this.message,`tooltip`),this._focusMonitor.stopMonitoring(t)}show(t=this.showDelay,e){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let n=this._createOverlay(e);this._detach(),this._portal=this._portal||new N$1(this._tooltipComponent,this._viewContainerRef);let s=this._tooltipInstance=n.attach(this._portal).instance;s._triggerElement=this._elementRef.nativeElement,s._mouseLeaveHideDelay=this._hideDelay,s.afterHidden().pipe(og(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),s.show(t)}hide(t=this.hideDelay){let e=this._tooltipInstance;e&&(e.isVisible()?e.hide(t):(e._cancelPendingAnimations(),this._detach()))}toggle(t){this._isTooltipVisible()?this.hide():this.show(void 0,t)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(t){if(this._overlayRef){let r=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!t)&&r._origin instanceof hr$1)return this._overlayRef;this._detach()}let e=this._injector.get(it$1).getAncestorScrollContainers(this._elementRef),n=`${this._cssClassPrefix}-${si}`,s=Xt$1(this._injector,this.positionAtOrigin?t||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(e).withPopoverLocation(`global`);return s.positionChanges.pipe(og(this._destroyed)).subscribe(r=>{this._updateCurrentPositionClass(r.connectionPair),this._tooltipInstance&&r.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=st$1(this._injector,{direction:this._dir,positionStrategy:s,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,n]:n,scrollStrategy:this._injector.get(ai$1)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(og(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(og(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(og(this._destroyed)).subscribe(r=>{r.preventDefault(),r.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(og(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(t){let e=t.getConfig().positionStrategy,n=this._getOrigin(),s=this._getOverlayPosition();e.withPositions([this._addOffset(W$1(W$1({},n.main),s.main)),this._addOffset(W$1(W$1({},n.fallback),s.fallback))])}_addOffset(t){let e=Ei$1,n=!this._dir||this._dir.value==`ltr`;return t.originY===`top`?t.offsetY=-e:t.originY===`bottom`?t.offsetY=e:t.originX===`start`?t.offsetX=n?-e:e:t.originX===`end`&&(t.offsetX=n?e:-e),t}_getOrigin(){let t=!this._dir||this._dir.value==`ltr`,e=this.position,n;e==`above`||e==`below`?n={originX:`center`,originY:e==`above`?`top`:`bottom`}:e==`before`||e==`left`&&t||e==`right`&&!t?n={originX:`start`,originY:`center`}:(e==`after`||e==`right`&&t||e==`left`&&!t)&&(n={originX:`end`,originY:`center`});let{x:s,y:r}=this._invertPosition(n.originX,n.originY);return{main:n,fallback:{originX:s,originY:r}}}_getOverlayPosition(){let t=!this._dir||this._dir.value==`ltr`,e=this.position,n;e==`above`?n={overlayX:`center`,overlayY:`bottom`}:e==`below`?n={overlayX:`center`,overlayY:`top`}:e==`before`||e==`left`&&t||e==`right`&&!t?n={overlayX:`end`,overlayY:`center`}:(e==`after`||e==`right`&&t||e==`left`&&!t)&&(n={overlayX:`start`,overlayY:`center`});let{x:s,y:r}=this._invertPosition(n.overlayX,n.overlayY);return{main:n,fallback:{overlayX:s,overlayY:r}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Py(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(t){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=t instanceof Set?Array.from(t):t,this._tooltipInstance._markForCheck())}_invertPosition(t,e){return this.position===`above`||this.position===`below`?e===`top`?e=`bottom`:e===`bottom`&&(e=`top`):t===`end`?t=`start`:t===`start`&&(t=`end`),{x:t,y:e}}_updateCurrentPositionClass(t){let{overlayY:e,originX:n,originY:s}=t,r;if(e===`center`?this._dir&&this._dir.value===`rtl`?r=n===`end`?`left`:`right`:r=n===`start`?`left`:`right`:r=e===`bottom`&&s===`top`?`above`:`below`,r!==this._currentPosition){let l=this._overlayRef;if(l){let c=`${this._cssClassPrefix}-${si}-`;l.removePanelClass(c+this._currentPosition),l.addPanelClass(c+r)}this._currentPosition=r}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,t=>{let e=t.targetTouches?.[0],n=e?{x:e.clientX,y:e.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let s=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,n)},this._defaultOptions?.touchLongPressShowDelay??s)})):this._addListener(`mouseenter`,t=>{this._setupPointerExitEventsIfNeeded();let e;t.x!==void 0&&t.y!==void 0&&(e=t),this.show(void 0,e)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,t=>{let e=t.relatedTarget;(!e||!this._overlayRef?.overlayElement.contains(e))&&this.hide()}),this._addListener(`wheel`,t=>{if(this._isTooltipVisible()){let e=this._document.elementFromPoint(t.clientX,t.clientY),n=this._elementRef.nativeElement;e!==n&&!n.contains(e)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let t=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,t),this._addListener(`touchcancel`,t)}}}_addListener(t,e){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,t,e,Ri$1))}_isTouchPlatform(){let t=this._defaultOptions?.detectHoverCapability;return typeof t==`function`?!t():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!t&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let t=this.touchGestures;if(t!==`off`){let e=this._elementRef.nativeElement,n=e.style;(t===`on`||e.nodeName!==`INPUT`&&e.nodeName!==`TEXTAREA`)&&(n.userSelect=n.msUserSelect=n.webkitUserSelect=n.MozUserSelect=`none`),(t===`on`||!e.draggable)&&(n.webkitUserDrag=`none`),n.touchAction=`none`,n.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(t){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,t,`tooltip`),this._isDestroyed||Py({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=t=>t.type===`keydown`?this._isTooltipVisible()&&t.keyCode===27&&!ja$1(t):!0;static ɵfac=function(e){return new(e||o)};static ɵdir=VE({type:o,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(e,n){e&2&&_p(`mat-mdc-tooltip-disabled`,n.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return o})();var ci$1=(()=>{class o{_changeDetectorRef=_$1(_P);_elementRef=_$1(hr$1);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=We();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new Y;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(t){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},t)}hide(t){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},t)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:t}){(!t||!this._triggerElement.contains(t))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let t=this._elementRef.nativeElement.getBoundingClientRect();return t.height>Mi$1&&t.width>=Ai$1}_handleAnimationEnd({animationName:t}){(t===this._showAnimation||t===this._hideAnimation)&&this._finalizeAnimation(t===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(t){t?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(t){let e=this._tooltip.nativeElement,n=this._showAnimation,s=this._hideAnimation;if(e.classList.remove(t?s:n),e.classList.add(t?n:s),this._isVisible!==t&&(this._isVisible=t,this._changeDetectorRef.markForCheck()),t&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let r=getComputedStyle(e);(r.getPropertyValue(`animation-duration`)===`0s`||r.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}t&&this._onShow(),this._animationsDisabled&&(e.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(t))}static ɵfac=function(e){return new(e||o)};static ɵcmp=(function(){let t=[`tooltip`];return kE({type:o,selectors:[[`mat-tooltip-component`]],viewQuery:function(n,s){if(n&1&&Ip(t,7),n&2){let r;CI(r=TI())&&(s._tooltip=r.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(n,s){n&1&&mp(`mouseleave`,function(l){return s._handleMouseLeave(l)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(n,s){n&1&&(Ec$1(0,`div`,1,0),yp(`animationend`,function(l){return s._handleAnimationEnd(l)}),Ec$1(2,`div`,2),ZI(3),Ic$1()()),n&2&&(jI(s.tooltipClass),_p(`mdc-tooltip--multiline`,s._isMultiline),nv(3),Op(s.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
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
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return o})();var p=`primary`;var pt=Symbol(`RouteTitle`);var On=class{params;constructor(r){this.params=r||{}}has(r){return Object.hasOwn(this.params,r)}get(r){if(this.has(r)){let e=this.params[r];return Array.isArray(e)?e[0]:e}return null}getAll(r){if(this.has(r)){let e=this.params[r];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function be(t){return new On(t)}function _n(t,r,e){for(let n=0;n<t.length;n++){let i=t[n],o=r[n];if(i[0]===`:`)e[i.substring(1)]=o;else if(i!==o.path)return!1}return!0}function ci(t,r,e){let n=e.path.split(`/`),i=n.indexOf(`**`);if(i===-1){if(n.length>t.length||e.pathMatch===`full`&&(r.hasChildren()||n.length<t.length))return null;let s={},l=t.slice(0,n.length);return _n(n,l,s)?{consumed:l,posParams:s}:null}if(i!==n.lastIndexOf(`**`))return null;let o=n.slice(0,i),a=n.slice(i+1);if(o.length+a.length>t.length||e.pathMatch===`full`&&r.hasChildren()&&e.path!==`**`)return null;let c={};return!_n(o,t.slice(0,o.length),c)||!_n(a,t.slice(t.length-a.length),c)?null:{consumed:t,posParams:c}}function zt(t){return new Promise((r,e)=>{t.pipe(Kh()).subscribe({next:n=>r(n),error:n=>e(n)})})}function po(t,r){if(t.length!==r.length)return!1;for(let e=0;e<t.length;++e)if(!J(t[e],r[e]))return!1;return!0}function J(t,r){let e=t?Nn(t):void 0,n=r?Nn(r):void 0;if(!e||!n||e.length!=n.length)return!1;let i;for(let o=0;o<e.length;o++)if(i=e[o],!li(t[i],r[i]))return!1;return!0}function Nn(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function li(t,r){if(Array.isArray(t)&&Array.isArray(r)){if(t.length!==r.length)return!1;let e=[...t].sort(),n=[...r].sort();return e.every((i,o)=>n[o]===i)}else return t===r}function fo(t){return t.length>0?t[t.length-1]:null}function ft(t){return xh(t)?t:hc$1(t)?_e$1(Promise.resolve(t)):Mh(t)}function ui(t){return xh(t)?zt(t):Promise.resolve(t)}var go={exact:hi,subset:pi};var di={exact:mo,subset:vo,ignored:()=>!0};var Vn={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var De={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function Wn(t,r,e){let n=t instanceof D?t:r.parseUrl(t);return pD(()=>Ft(r.lastSuccessfulNavigation()?.finalUrl??new D,n,e))}function Ft(t,r,e){let n=W$1(W$1({},De),e||{});return go[n.paths](t.root,r.root,n.matrixParams)&&di[n.queryParams](t.queryParams,r.queryParams)&&!(n.fragment===`exact`&&t.fragment!==r.fragment)}function mo(t,r){return J(t,r)}function hi(t,r,e){if(!Re(t.segments,r.segments)||!kt(t.segments,r.segments,e)||t.numberOfChildren!==r.numberOfChildren)return!1;for(let n in r.children)if(!t.children[n]||!hi(t.children[n],r.children[n],e))return!1;return!0}function vo(t,r){return Object.keys(r).length<=Object.keys(t).length&&Object.keys(r).every(e=>li(t[e],r[e]))}function pi(t,r,e){return fi(t,r,r.segments,e)}function fi(t,r,e,n){if(t.segments.length>e.length){let i=t.segments.slice(0,e.length);return!(!Re(i,e)||r.hasChildren()||!kt(i,e,n))}else if(t.segments.length===e.length){if(!Re(t.segments,e)||!kt(t.segments,e,n))return!1;for(let i in r.children)if(!t.children[i]||!pi(t.children[i],r.children[i],n))return!1;return!0}else{let i=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!Re(t.segments,i)||!kt(t.segments,i,n)||!t.children[p]?!1:fi(t.children[p],r,o,n)}}function kt(t,r,e){return r.every((n,i)=>di[e](t[i].parameters,n.parameters))}var D=class{root;queryParams;fragment;_queryParamMap;constructor(r=new v([],{}),e={},n=null){this.root=r,this.queryParams=e,this.fragment=n}get queryParamMap(){return this._queryParamMap??=be(this.queryParams),this._queryParamMap}toString(){return Ro.serialize(this)}};var v=class{segments;children;parent=null;constructor(r,e){this.segments=r,this.children=e,Object.values(e).forEach(n=>n.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return jt(this)}};var ce=class{path;parameters;_parameterMap;constructor(r,e){this.path=r,this.parameters=e}get parameterMap(){return this._parameterMap??=be(this.parameters),this._parameterMap}toString(){return mi(this)}};function yo(t,r){return Re(t,r)&&t.every((e,n)=>J(e.parameters,r[n].parameters))}function Re(t,r){return t.length!==r.length?!1:t.every((e,n)=>e.path===r[n].path)}function So(t,r){let e=[];return Object.entries(t.children).forEach(([n,i])=>{n===p&&(e=e.concat(r(i,n)))}),Object.entries(t.children).forEach(([n,i])=>{n!==p&&(e=e.concat(r(i,n)))}),e}var ke=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:()=>new le})}return t})();var le=class{parse(r){let e=new Pn(r);return new D(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(r){let e=`/${Ae(r.root,!0)}`;Co(e)&&(e=`/`);let n=_o(r.queryParams),i=typeof r.fragment==`string`?`#${wo(r.fragment)}`:``;return`${e}${n}${i}`}};var ei=`http://fake`;function Co(t){try{let r=new URL(t,ei);return r.origin!==ei||r.pathname.startsWith(`//`)}catch(r){return!0}}var Ro=new le;function jt(t){return t.segments.map(r=>mi(r)).join(`/`)}function Ae(t,r){if(!t.hasChildren())return jt(t);if(r){let e=t.children[p]?Ae(t.children[p],!1):``,n=[];return Object.entries(t.children).forEach(([i,o])=>{i!==p&&n.push(`${i}:${Ae(o,!1)}`)}),n.length>0?`${e}(${n.join(`//`)})`:e}else{if(Object.keys(t.children).length===1&&t.children[p]!=null)return`${jt(t)}/${Ae(t.children[p],!1)}`;let e=So(t,(n,i)=>i===p?[bo(Ae(t.children[p],!1))]:[`${i}:${Ae(n,!1)}`]);return`${jt(t)}/(${e.join(`//`)})`}}function bo(t){return t.replace(vi,r=>r.replace(/:/g,`%3A`))}function gi(t){return encodeURIComponent(t).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function Ut(t){return gi(t).replace(/%3B/gi,`;`)}function wo(t){return encodeURI(t)}function Dn(t){return gi(t).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function $t(t){return decodeURIComponent(t)}function ti(t){return $t(t.replace(/\+/g,`%20`))}function mi(t){return`${Dn(t.path)}${Mo(t.parameters)}`}function Mo(t){return Object.entries(t).map(([r,e])=>`;${Dn(r)}=${Dn(e)}`).join(``)}function _o(t){let r=Object.entries(t).map(([e,n])=>Array.isArray(n)?n.map(i=>`${Ut(e)}=${Ut(i)}`).join(`&`):`${Ut(e)}=${Ut(n)}`).filter(e=>e);return r.length?`?${r.join(`&`)}`:``}var En=1073741824;function qt(t,r,e){Number(r)>=32&&!Object.hasOwn(t,En)&&(t[En]=e,delete t[En]),t[r]=e}var vi=/^[^\/()?;#]+/;function In(t){let r=t.match(vi);return r?r[0]:``}var Eo=/^[^\/()?;=#]+/;function Io(t){let r=t.match(Eo);return r?r[0]:``}var Ao=/^[^=?&#]+/;function To(t){let r=t.match(Ao);return r?r[0]:``}var Oo=/^[^&#]+/;function No(t){let r=t.match(Oo);return r?r[0]:``}var Pn=class{url;remaining;constructor(r){this.url=r,this.remaining=r}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new v([],{}):new v([],this.parseChildren())}parseQueryParams(){let r={};if(this.consumeOptional(`?`))do this.parseQueryParam(r);while(this.consumeOptional(`&`));return r}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(r=0){if(r>50)throw new N$2(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let n={};this.peekStartsWith(`/(`)&&(this.capture(`/`),n=this.parseParens(!0,r));let i={};return this.peekStartsWith(`(`)&&(i=this.parseParens(!1,r)),(e.length>0||Object.keys(n).length>0)&&(i[p]=new v(e,n)),i}parseSegment(){let r=In(this.remaining);if(r===``&&this.peekStartsWith(`;`))throw new N$2(4009,!1);return this.capture(r),new ce($t(r),this.parseMatrixParams())}parseMatrixParams(){let r={};for(;this.consumeOptional(`;`);)this.parseParam(r);return r}parseParam(r){let e=Io(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let i=In(this.remaining);i&&(n=i,this.capture(n))}qt(r,$t(e),$t(n))}parseQueryParam(r){let e=To(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let a=No(this.remaining);a&&(n=a,this.capture(n))}let i=ti(e),o=ti(n);if(Object.hasOwn(r,i)){let a=r[i];Array.isArray(a)||(a=[a],r[i]=a),a.push(o)}else r[i]=o}parseParens(r,e){let n=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let i=In(this.remaining),o=this.remaining[i.length];if(o!==`/`&&o!==`)`&&o!==`;`)throw new N$2(4010,!1);let a;i.indexOf(`:`)>-1?(a=i.slice(0,i.indexOf(`:`)),this.capture(a),this.capture(`:`)):r&&(a=p);let c=this.parseChildren(e+1),s=Object.keys(c).length===1&&c[p]?c[p]:new v([],c);qt(n,a??p,s),this.consumeOptional(`//`)}return n}peekStartsWith(r){return this.remaining.startsWith(r)}consumeOptional(r){return this.peekStartsWith(r)?(this.remaining=this.remaining.substring(r.length),!0):!1}capture(r){if(!this.consumeOptional(r))throw new N$2(4011,!1)}};function yi(t){return t.segments.length>0?new v([],{[p]:t}):t}function Si(t){let r=Object.create(null);for(let[n,i]of Object.entries(t.children)){let o=Si(i);if(n===p&&o.segments.length===0&&o.hasChildren())for(let[a,c]of Object.entries(o.children))qt(r,a,c);else(o.segments.length>0||o.hasChildren())&&qt(r,n,o)}return Do(new v(t.segments,r))}function Do(t){if(t.numberOfChildren===1&&t.children[p]){let r=t.children[p];return new v(t.segments.concat(r.segments),r.children)}return t}function ue(t){return t instanceof D}function Ci(t,r,e=null,n=null,i=new le){return bi(Ri(t),r,e,n,i)}function Ri(t){let r;function e(o){let a={};for(let s of o.children){let l=e(s);a[s.outlet]=l}let c=new v(o.url,a);return o===t&&(r=c),c}let i=yi(e(t.root));return r??i}function bi(t,r,e,n,i){let o=t;for(;o.parent;)o=o.parent;if(r.length===0)return An(o,o,o,e,n,i);let a=Po(r);if(a.toRoot())return An(o,o,new v([],{}),e,n,i);let c=xo(a,o,t),s=c.processChildren?tt(c.segmentGroup,c.index,a.commands):Mi(c.segmentGroup,c.index,a.commands);return An(o,c.segmentGroup,s,e,n,i)}function Ht(t){return typeof t==`object`&&t!=null&&!t.outlets&&!t.segmentPath}function ot(t){return typeof t==`object`&&t!=null&&t.outlets}function ni(t,r,e){t||=`ɵ`;let n=new D;return n.queryParams={[t]:r},e.parse(e.serialize(n)).queryParams[t]}function An(t,r,e,n,i,o){let a={};for(let[l,d]of Object.entries(n??{}))d!=null&&(a[l]=Array.isArray(d)?d.map(m=>ni(l,m,o)):ni(l,d,o));let c;t===r?c=e:c=wi(t,r,e);return new D(yi(Si(c)),a,i)}function wi(t,r,e){let n=Object.create(null);return Object.entries(t.children).forEach(([i,o])=>{o===r?n[i]=e:n[i]=wi(o,r,e)}),new v(t.segments,n)}var Bt=class{isAbsolute;numberOfDoubleDots;commands;constructor(r,e,n){if(this.isAbsolute=r,this.numberOfDoubleDots=e,this.commands=n,r&&n.length>0&&Ht(n[0]))throw new N$2(4003,!1);let i=n.find(ot);if(i&&i!==fo(n))throw new N$2(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function Po(t){if(typeof t[0]==`string`&&t.length===1&&t[0]===`/`)return new Bt(!0,0,t);let r=0,e=!1,n=t.reduce((i,o,a)=>{if(typeof o==`object`&&o!=null){if(o.outlets){let c={};return Object.entries(o.outlets).forEach(([s,l])=>{c[s]=typeof l==`string`?l.split(`/`):l}),[...i,{outlets:c}]}if(o.segmentPath)return[...i,o.segmentPath]}return typeof o!=`string`?[...i,o]:a===0?(o.split(`/`).forEach((c,s)=>{s==0&&c===`.`||(s==0&&c===``?e=!0:c===`..`?r++:c!=``&&i.push(c))}),i):[...i,o]},[]);return new Bt(e,r,n)}var Oe=class{segmentGroup;processChildren;index;constructor(r,e,n){this.segmentGroup=r,this.processChildren=e,this.index=n}};function xo(t,r,e){if(t.isAbsolute)return new Oe(r,!0,0);if(!e)return new Oe(r,!1,NaN);if(e.parent===null)return new Oe(e,!0,0);let n=Ht(t.commands[0])?0:1;return Uo(e,e.segments.length-1+n,t.numberOfDoubleDots)}function Uo(t,r,e){let n=t,i=r,o=e;for(;o>i;){if(o-=i,n=n.parent,!n)throw new N$2(4005,!1);i=n.segments.length}return new Oe(n,!1,i-o)}function Lo(t){return ot(t[0])?t[0].outlets:{[p]:t}}function Mi(t,r,e){if(t??=new v([],{}),t.segments.length===0&&t.hasChildren())return tt(t,r,e);let n=ko(t,r,e),i=e.slice(n.commandIndex);if(n.match&&n.pathIndex<t.segments.length){let o=new v(t.segments.slice(0,n.pathIndex),{});return o.children[p]=new v(t.segments.slice(n.pathIndex),t.children),tt(o,0,i)}else return n.match&&i.length===0?new v(t.segments,{}):n.match&&!t.hasChildren()?xn(t,r,e):n.match?tt(t,0,i):xn(t,r,e)}function tt(t,r,e){if(e.length===0)return new v(t.segments,{});{let n=Lo(e),i=Object.create(null);if(Object.keys(n).some(o=>o!==p)&&t.children[p]&&t.numberOfChildren===1&&t.children[p].segments.length===0){let o=tt(t.children[p],r,e);return new v(t.segments,o.children)}return Object.entries(n).forEach(([o,a])=>{typeof a==`string`&&(a=[a]),a!==null&&(i[o]=Mi(t.children[o],r,a))}),Object.entries(t.children).forEach(([o,a])=>{n[o]===void 0&&(i[o]=a)}),new v(t.segments,i)}}function ko(t,r,e){let n=0,i=r,o={match:!1,pathIndex:0,commandIndex:0};for(;i<t.segments.length;){if(n>=e.length)return o;let a=t.segments[i],c=e[n];if(ot(c))break;let s=`${c}`,l=n<e.length-1?e[n+1]:null;if(i>0&&s===void 0)break;if(s&&l&&typeof l==`object`&&l.outlets===void 0){if(!ii(s,l,a))return o;n+=2}else{if(!ii(s,{},a))return o;n++}i++}return{match:!0,pathIndex:i,commandIndex:n}}function xn(t,r,e){let n=t.segments.slice(0,r),i=0;for(;i<e.length;){let o=e[i];if(ot(o))return new v(n,jo(o.outlets));if(i===0&&Ht(e[0])){let s=t.segments[r];n.push(new ce(s.path,ri(e[0]))),i++;continue}let a=ot(o)?o.outlets[p]:`${o}`,c=i<e.length-1?e[i+1]:null;a&&c&&Ht(c)?(n.push(new ce(a,ri(c))),i+=2):(n.push(new ce(a,{})),i++)}return new v(n,{})}function jo(t){let r={};return Object.entries(t).forEach(([e,n])=>{typeof n==`string`&&(n=[n]),n!==null&&(r[e]=xn(new v([],{}),0,n))}),r}function ri(t){let r={};return Object.entries(t).forEach(([e,n])=>r[e]=`${n}`),r}function ii(t,r,e){return t==e.path&&J(r,e.parameters)}var Vt=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(r){this.rootInjector=r,this.children=new we(this.rootInjector)}resetChildren(){this.children=new we(this.rootInjector)}};var we=(()=>{class t{rootInjector;contexts=/* @__PURE__ */ new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,n){let i=this.getOrCreateContext(e);i.outlet=n,this.contexts.set(e,i)}onChildOutletDestroyed(e){let n=this.getContext(e);n&&(n.outlet=null,n.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=/* @__PURE__ */ new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let n=this.getContext(e);return n||(n=new Vt(this.rootInjector),this.contexts.set(e,n)),n}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(n){return new(n||t)(Ne$2(he$1))};static ɵprov=ce$3({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Wt=class{_root;constructor(r){this._root=r}get root(){return this._root.value}parent(r){let e=this.pathFromRoot(r);return e.length>1?e[e.length-2]:null}children(r){let e=Un(r,this._root);return e?e.children.map(n=>n.value):[]}firstChild(r){let e=Un(r,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(r){let e=Ln(r,this._root);return e.length<2?[]:e[e.length-2].children.map(i=>i.value).filter(i=>i!==r)}pathFromRoot(r){return Ln(r,this._root).map(e=>e.value)}};function Un(t,r){if(t===r.value)return r;for(let e of r.children){let n=Un(t,e);if(n)return n}return null}function Ln(t,r){if(t===r.value)return[r];for(let e of r.children){let n=Ln(t,e);if(n.length)return n.unshift(r),n}return[]}var N=class{value;children;constructor(r,e){this.value=r,this.children=e}toString(){return`TreeNode(${this.value})`}};function Te(t){let r={};return t&&t.children.forEach(e=>r[e.value.outlet]=e),r}var at=class extends Wt{snapshot;constructor(r,e){super(r),this.snapshot=e,Kn(this,r)}toString(){return this.snapshot.toString()}};function _i(t,r){let e=$o(t,r),n=new Nn$1([new ce(``,{})]),i=new Nn$1({}),o=new Nn$1({}),s=new ne(n,i,new Nn$1({}),new Nn$1(``),o,p,t,e.root);return s.snapshot=e.root,new at(new N(s,[]),e)}function $o(t,r){return new st(``,new N(new Pe([],{},{},``,{},p,t,null,{},r),[]))}var ne=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(r,e,n,i,o,a,c,s){this.urlSubject=r,this.paramsSubject=e,this.queryParamsSubject=n,this.fragmentSubject=i,this.dataSubject=o,this.outlet=a,this.component=c,this._futureSnapshot=s,this.title=this.dataSubject?.pipe(ht$1(l=>l[pt]))??Mh(void 0),this.url=r,this.params=e,this.queryParams=n,this.fragment=i,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(ht$1(r=>be(r))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(ht$1(r=>be(r))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(r){this._futureSnapshot=r,this.pending?.set(!0)}};var zo=`always`;function Gn(t,r,e){let n,{routeConfig:i}=t;return r!==null&&(e===`always`||i?.path===``||!r.component&&!r.routeConfig?.loadComponent)?n={params:Object.keys(t.params).length===0?r.params:Object.freeze(W$1(W$1({},r.params),t.params)),data:Object.freeze(W$1(W$1({},r.data),t.data)),resolve:W$1(W$1(W$1(W$1({},t.data),r.data),i?.data),t._resolvedData)}:n={params:Object.freeze(W$1({},t.params)),data:Object.freeze(W$1({},t.data)),resolve:W$1(W$1({},t.data),t._resolvedData??{})},i&&Ii(i)&&(n.resolve[pt]=i.title),n}var Pe=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[pt]}constructor(r,e,n,i,o,a,c,s,l,d){this.url=r,this.params=e,this.queryParams=n,this.fragment=i,this.data=o,this.outlet=a,this.component=c,this.routeConfig=s,this._resolve=l,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=be(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=be(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(n=>n.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var st=class extends Wt{url;constructor(r,e){super(e),this.url=r,Kn(this,e)}toString(){return Ei(this._root)}};function Kn(t,r){r.value._routerState=t,r.children.forEach(e=>Kn(t,e))}function Ei(t){let r=t.children.length>0?` { ${t.children.map(Ei).join(`, `)} } `:``;return`${t.value}${r}`}function Tn(t){if(t.snapshot){let r=t.snapshot,e=t._futureSnapshot;t.snapshot=e,J(r.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),r.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),J(r.params,e.params)||t.paramsSubject.next(e.params),po(r.url,e.url)||t.urlSubject.next(e.url),J(r.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function kn(t,r){let e=J(t.params,r.params)&&yo(t.url,r.url),n=!t.parent!=!r.parent;return e&&!n&&(!t.parent||kn(t.parent,r.parent))}function Ii(t){return typeof t.title==`string`||t.title===null}var Ai=new R(``);var gt=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=p;activateEvents=new Fe$2;deactivateEvents=new Fe$2;attachEvents=new Fe$2;detachEvents=new Fe$2;routerOutletData=DP();parentContexts=_$1(we);location=_$1(mi$3);changeDetector=_$1(_P);inputBinder=_$1(an,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:n,previousValue:i}=e.name;if(n)return;this.isTrackedInParentContexts(i)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(i)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new N$2(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new N$2(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new N$2(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,n){this.activated=e,this._activatedRoute=n,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,n){if(this.isActivated)throw new N$2(4013,!1);this._activatedRoute=e;let i=this.location,a=e.snapshot.component,c=this.parentContexts.getOrCreateContext(this.name).children,s=new jn(e,c,i.injector,this.routerOutletData);this.activated=i.createComponent(a,{index:i.length,injector:s,environmentInjector:n}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(n){return new(n||t)};static ɵdir=VE({type:t,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[rm]})}return t})();var jn=class{route;childContexts;parent;outletData;constructor(r,e,n,i){this.route=r,this.childContexts=e,this.parent=n,this.outletData=i}get(r,e){return r===ne?this.route:r===we?this.childContexts:r===Ai?this.outletData:this.parent.get(r,e)}};var an=new R(``);var Qn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵcmp=kE({type:t,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(n,i){n&1&&up(0,`router-outlet`)},dependencies:[gt],encapsulation:2,changeDetection:1})}return t})();function Yn(t){let r=t.children&&t.children.map(Yn),e=r?G(W$1({},t),{children:r}):W$1({},t);return!e.component&&!e.loadComponent&&(r||e.loadChildren)&&e.outlet&&e.outlet!==p&&(e.component=Qn),e}var nt=`imperative`;var _=(function(t){return t[t.NavigationStart=0]=`NavigationStart`,t[t.NavigationEnd=1]=`NavigationEnd`,t[t.NavigationCancel=2]=`NavigationCancel`,t[t.NavigationError=3]=`NavigationError`,t[t.RoutesRecognized=4]=`RoutesRecognized`,t[t.ResolveStart=5]=`ResolveStart`,t[t.ResolveEnd=6]=`ResolveEnd`,t[t.GuardsCheckStart=7]=`GuardsCheckStart`,t[t.GuardsCheckEnd=8]=`GuardsCheckEnd`,t[t.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,t[t.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,t[t.ChildActivationStart=11]=`ChildActivationStart`,t[t.ChildActivationEnd=12]=`ChildActivationEnd`,t[t.ActivationStart=13]=`ActivationStart`,t[t.ActivationEnd=14]=`ActivationEnd`,t[t.Scroll=15]=`Scroll`,t[t.NavigationSkipped=16]=`NavigationSkipped`,t})(_||{});var L=class{id;url;constructor(r,e){this.id=r,this.url=e}};var Me=class extends L{type=_.NavigationStart;navigationTrigger;restoredState;constructor(r,e,n=`imperative`,i=null){super(r,e),this.navigationTrigger=n,this.restoredState=i}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var W=class extends L{urlAfterRedirects;type=_.NavigationEnd;constructor(r,e,n){super(r,e),this.urlAfterRedirects=n}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var A=(function(t){return t[t.Redirect=0]=`Redirect`,t[t.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,t[t.NoDataFromResolver=2]=`NoDataFromResolver`,t[t.GuardRejected=3]=`GuardRejected`,t[t.Aborted=4]=`Aborted`,t})(A||{});var ct=(function(t){return t[t.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,t[t.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,t})(ct||{});var F=class extends L{reason;code;type=_.NavigationCancel;constructor(r,e,n,i){super(r,e),this.reason=n,this.code=i}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function Ti(t){return t instanceof F&&(t.code===A.Redirect||t.code===A.SupersededByNewNavigation)}var re=class extends L{reason;code;type=_.NavigationSkipped;constructor(r,e,n,i){super(r,e),this.reason=n,this.code=i}};var _e=class extends L{error;target;type=_.NavigationError;constructor(r,e,n,i){super(r,e),this.error=n,this.target=i}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var lt=class extends L{urlAfterRedirects;state;type=_.RoutesRecognized;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Gt=class extends L{urlAfterRedirects;state;type=_.GuardsCheckStart;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Kt=class extends L{urlAfterRedirects;state;shouldActivate;type=_.GuardsCheckEnd;constructor(r,e,n,i,o){super(r,e),this.urlAfterRedirects=n,this.state=i,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var Qt=class extends L{urlAfterRedirects;state;type=_.ResolveStart;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Yt=class extends L{urlAfterRedirects;state;type=_.ResolveEnd;constructor(r,e,n,i){super(r,e),this.urlAfterRedirects=n,this.state=i}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Zt=class{route;type=_.RouteConfigLoadStart;constructor(r){this.route=r}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var Jt=class{route;type=_.RouteConfigLoadEnd;constructor(r){this.route=r}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var Xt=class{snapshot;type=_.ChildActivationStart;constructor(r){this.snapshot=r}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var en=class{snapshot;type=_.ChildActivationEnd;constructor(r){this.snapshot=r}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var tn=class{snapshot;type=_.ActivationStart;constructor(r){this.snapshot=r}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var nn=class{snapshot;type=_.ActivationEnd;constructor(r){this.snapshot=r}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var xe=class{};var ut=class{};var Ue=class{url;navigationBehaviorOptions;constructor(r,e){this.url=r,this.navigationBehaviorOptions=e}};function Fo(t){return!(t instanceof xe)&&!(t instanceof Ue)&&!(t instanceof ut)}function qo(t,r,e){let n=/* @__PURE__ */ new Set;return{newlyCreatedRoutes:n,state:new at(dt(t,r._root,e?e._root:void 0,n),r)}}function dt(t,r,e,n){if(e&&t.shouldReuseRoute(r.value,e.value.snapshot)){let i=e.value;i._setPending(r.value);return new N(i,Ho(t,r,e,n))}else{if(t.shouldAttach(r.value)){let a=t.retrieve(r.value);if(a!==null){let c=a.route;return c.value._setPending(r.value),c.children=r.children.map(s=>dt(t,s,void 0,n)),c}}let i=Bo(r.value);i._setPending(r.value),n.add(i);return new N(i,r.children.map(a=>dt(t,a,void 0,n)))}}function Ho(t,r,e,n){return r.children.map(i=>{for(let o of e.children)if(t.shouldReuseRoute(i.value,o.value.snapshot))return dt(t,i,o,n);return dt(t,i,void 0,n)})}function Bo(t){return new ne(new Nn$1(t.url),new Nn$1(t.params),new Nn$1(t.queryParams),new Nn$1(t.fragment),new Nn$1(t.data),t.outlet,t.component,t)}var de=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(r,e){super(),this.redirectTo=r,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}};var Oi=`ngNavigationCancelingError`;function rt(t,r){let{redirectTo:e,navigationBehaviorOptions:n}=ue(r)?{redirectTo:r,navigationBehaviorOptions:void 0}:r,i=Ni(!1,A.Redirect);return i.url=e,i.navigationBehaviorOptions=n,i}function Ni(t,r){let e=/* @__PURE__ */ new Error(`NavigationCancelingError: ${t||``}`);return e[Oi]=!0,e.cancellationCode=r,e}function Vo(t){return Di(t)&&ue(t.url)}function Di(t){return!!t&&t[Oi]}var $n=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(r,e,n,i,o){this.routeReuseStrategy=r,this.futureState=e,this.currState=n,this.forwardEvent=i,this.inputBindingEnabled=o}activate(r){let e=this.futureState._root,n=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,n,r),Tn(this.futureState.root),this.activateChildRoutes(e,n,r)}deactivateChildRoutes(r,e,n){let i=Te(e);r.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,i[a],n),delete i[a]}),Object.values(i).forEach(o=>{this.deactivateRouteAndItsChildren(o,n)})}deactivateRoutes(r,e,n){let i=r.value,o=e?e.value:null;if(i===o)if(i.component){let a=n.getContext(i.outlet);a&&this.deactivateChildRoutes(r,e,a.children)}else this.deactivateChildRoutes(r,e,n);else o&&this.deactivateRouteAndItsChildren(e,n)}deactivateRouteAndItsChildren(r,e){r.value.component&&this.routeReuseStrategy.shouldDetach(r.value.snapshot)?this.detachAndStoreRouteSubtree(r,e):this.deactivateRouteAndOutlet(r,e)}detachAndStoreRouteSubtree(r,e){let n=e.getContext(r.value.outlet),i=n&&r.value.component?n.children:e,o=Te(r);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);if(n&&n.outlet){let a=n.outlet.detach(),c=n.children.contexts;n.resetChildren(),this.routeReuseStrategy.store(r.value.snapshot,{componentRef:a,route:r,contexts:c})}}deactivateRouteAndOutlet(r,e){let n=e.getContext(r.value.outlet),i=n&&r.value.component?n.children:e,o=Te(r);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);n&&(n.outlet&&(n.outlet.deactivate(),n.children.onOutletDeactivated()),n.attachRef=null,n.route=null),r.value._localInjector?.destroy()}activateChildRoutes(r,e,n){let i=Te(e);r.children.forEach(o=>{this.activateRoutes(o,i[o.value.outlet],n),this.forwardEvent(new nn(o.value.snapshot))}),r.children.length&&this.forwardEvent(new en(r.value.snapshot))}activateRoutes(r,e,n){let i=r.value,o=e?e.value:null;if(Tn(i),i===o)if(i.component){let a=n.getOrCreateContext(i.outlet);this.activateChildRoutes(r,e,a.children)}else this.activateChildRoutes(r,e,n);else if(i.component){let a=n.getOrCreateContext(i.outlet);if(this.routeReuseStrategy.shouldAttach(i.snapshot)){let c=this.routeReuseStrategy.retrieve(i.snapshot);this.routeReuseStrategy.store(i.snapshot,null),a.children.onOutletReAttached(c.contexts),a.attachRef=c.componentRef,a.route=c.route.value,a.outlet&&a.outlet.attach(c.componentRef,c.route.value),Tn(c.route.value),this.activateChildRoutes(r,null,a.children)}else a.attachRef=null,a.route=i,a.outlet&&a.outlet.activateWith(i,a.injector),this.activateChildRoutes(r,null,a.children)}else this.activateChildRoutes(r,null,n)}};var rn=class{path;route;constructor(r){this.path=r,this.route=this.path[this.path.length-1]}};var Ne=class{component;route;constructor(r,e){this.component=r,this.route=e}};function Wo(t,r,e){let n=t._root;return et(n,r?r._root:null,e,[n.value])}function Go(t){let r=t.routeConfig?t.routeConfig.canActivateChild:null;return!r||r.length===0?null:{node:t,guards:r}}function je(t,r){let e=Symbol(),n=r.get(t,e);return n===e?typeof t==`function`&&!lg(t)?t:r.get(t):n}function et(t,r,e,n,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=Te(r);return t.children.forEach(a=>{Ko(a,o[a.value.outlet],e,n.concat([a.value]),i),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,c])=>it(c,e.getContext(a),e,i)),i}function Ko(t,r,e,n,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=r?r.value:null,c=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let s=Qo(a,o,o.routeConfig.runGuardsAndResolvers);s?i.canActivateChecks.push(new rn(n)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?et(t,r,c?c.children:null,n,i):et(t,r,e,n,i),s&&c&&c.outlet&&c.outlet.isActivated&&i.canDeactivateChecks.push(new Ne(c.outlet.component,a))}else a&&it(r,c,e,i),i.canActivateChecks.push(new rn(n)),o.component?et(t,null,c?c.children:null,n,i):et(t,null,e,n,i);return i}function Qo(t,r,e){if(typeof e==`function`)return ho(r._environmentInjector,()=>e(t,r));switch(e){case`pathParamsChange`:return!Re(t.url,r.url);case`pathParamsOrQueryParamsChange`:return!Re(t.url,r.url)||!J(t.queryParams,r.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!kn(t,r)||!J(t.queryParams,r.queryParams);default:return!kn(t,r)}}function it(t,r,e,n){let i=Te(t),o=t.value;Object.entries(i).forEach(([a,c])=>{o.component?r?it(c,r.children.getContext(a),r.children,n):it(c,null,null,n):it(c,e?e.getContext(a):null,e,n)}),o.component?r&&r.outlet&&r.outlet.isActivated?n.canDeactivateChecks.push(new Ne(r.outlet.component,o)):n.canDeactivateChecks.push(new Ne(null,o)):n.canDeactivateChecks.push(new Ne(null,o))}function mt(t){return typeof t==`function`}function Yo(t){return typeof t==`boolean`}function Zo(t){return t&&mt(t.canLoad)}function Jo(t){return t&&mt(t.canActivate)}function Xo(t){return t&&mt(t.canActivateChild)}function ea(t){return t&&mt(t.canDeactivate)}function ta(t){return t&&mt(t.canMatch)}function Pi(t){return t instanceof Rn$1||t?.name===`EmptyError`}var Lt=Symbol(`INITIAL_VALUE`);function Le(){return rg(t=>jh(t.map(r=>r.pipe(Vi$1(1),pl$1(e=>{if(e instanceof de)return Mh(e);throw e}),ng(Lt)))).pipe(ht$1(r=>{for(let e of r)if(e!==!0){if(e===Lt)return Lt;if(e===!1||na(e))return e}return!0}),kn$2(r=>r!==Lt),Vi$1(1)))}function na(t){return ue(t)||t instanceof de}function xi(t){return new T(r=>{if(t.aborted){r.next(),r.complete();return}let e=()=>{r.next(),r.complete()};return t.addEventListener(`abort`,e),()=>t.removeEventListener(`abort`,e)})}function Ui(t){return og(xi(t))}function ra(t){return gt$1(r=>{let{targetSnapshot:e,currentSnapshot:n,guards:{canActivateChecks:i,canDeactivateChecks:o}}=r;return o.length===0&&i.length===0?Mh(G(W$1({},r),{guardsResult:!0})):ia(o,e,n).pipe(gt$1(a=>a&&Yo(a)?oa(e,i,t):Mh(a)),ht$1(a=>G(W$1({},r),{guardsResult:a})))})}function ia(t,r,e){return _e$1(t).pipe(gt$1(n=>ua(n.component,n.route,e,r)),Kh(n=>n!==!0,!0))}function oa(t,r,e){return _e$1(r).pipe(Gh(n=>Jr$1(sa(n.route.parent,e),aa(n.route,e),la(t,n.path),ca(t,n.route))),Kh(n=>n!==!0,!0))}function aa(t,r){return t!==null&&r&&r(new tn(t)),Mh(!0)}function sa(t,r){return t!==null&&r&&r(new Xt(t)),Mh(!0)}function ca(t,r){let e=r.routeConfig?r.routeConfig.canActivate:null;if(!e||e.length===0)return Mh(!0);let n=e.map(i=>Hh(()=>{let o=r._environmentInjector,a=je(i,o);return ft(Jo(a)?a.canActivate(r,t):ho(o,()=>a(r,t))).pipe(Kh())}));return Mh(n).pipe(Le())}function la(t,r){let e=r[r.length-1],i=r.slice(0,r.length-1).reverse().map(o=>Go(o)).filter(o=>o!==null).map(o=>Hh(()=>{let a=o.guards.map(c=>{let s=o.node._environmentInjector,l=je(c,s);return ft(Xo(l)?l.canActivateChild(e,t):ho(s,()=>l(e,t))).pipe(Kh())});return Mh(a).pipe(Le())}));return Mh(i).pipe(Le())}function ua(t,r,e,n){let i=r&&r.routeConfig?r.routeConfig.canDeactivate:null;if(!i||i.length===0)return Mh(!0);let o=i.map(a=>{let c=r._environmentInjector,s=je(a,c);return Zn(()=>ea(s)?s.canDeactivate(t,r,e,n):ho(c,()=>s(t,r,e,n))).pipe(Kh())});return Mh(o).pipe(Le())}function da(t,r,e,n,i){let o=r.canLoad;if(o===void 0||o.length===0)return Mh(!0);let a=o.map(c=>{let s=je(c,t),l=Zn(()=>Zo(s)?s.canLoad(r,e):ho(t,()=>s(r,e)));return i?l.pipe(Ui(i)):l});return Mh(a).pipe(Le(),Li(n))}function Zn(t){try{return ft(t())}catch(r){return new T(e=>e.error(r))}}function Li(t){return yh(sg(r=>{if(typeof r!=`boolean`)throw rt(t,r)}),ht$1(r=>r===!0))}function ha(t,r,e,n,i,o){let a=r.canMatch;if(!a||a.length===0)return Mh(!0);let c=a.map(s=>{let l=je(s,t);return Zn(()=>ta(l)?l.canMatch(r,e,i):ho(t,()=>l(r,e,i))).pipe(Ui(o))});return Mh(c).pipe(Le(),Li(n))}var Z=class t extends Error{name=`NoMatch`;segmentGroup;constructor(r){super(),this.segmentGroup=r||null,Object.setPrototypeOf(this,t.prototype)}};var ht=class t extends Error{urlTree;name=`AbsoluteRedirect`;constructor(r){super(),this.urlTree=r,Object.setPrototypeOf(this,t.prototype)}};function pa(t){throw new N$2(4e3,!1)}function fa(t){throw Ni(!1,A.GuardRejected)}var zn=class{urlSerializer;urlTree;constructor(r,e){this.urlSerializer=r,this.urlTree=e}lineralizeSegments(r,e){return Ii$1(this,null,function*(){let n=[],i=e.root;for(;;){if(n=n.concat(i.segments),i.numberOfChildren===0)return n;if(i.numberOfChildren>1||!i.children[p])throw pa(`${r.redirectTo}`);i=i.children[p]}})}applyRedirectCommands(r,e,n,i,o){return Ii$1(this,null,function*(){let a=yield ga(e,i,o);if(a instanceof D)throw new ht(a);let c=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),r,n);if(a[0]===`/`)throw new ht(c);return c})}applyRedirectCreateUrlTree(r,e,n,i){return new D(this.createSegmentGroup(r,e.root,n,i),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(r,e){let n={};return Object.entries(r).forEach(([i,o])=>{if(typeof o==`string`&&o[0]===`:`){let c=o.substring(1);n[i]=e[c]}else n[i]=o}),n}createSegmentGroup(r,e,n,i){let o=this.createSegments(r,e.segments,n,i),a=Object.create(null);return Object.entries(e.children).forEach(([c,s])=>{a[c]=this.createSegmentGroup(r,s,n,i)}),new v(o,a)}createSegments(r,e,n,i){return e.map(o=>o.path[0]===`:`?this.findPosParam(r,o,i):this.findOrReturn(o,n))}findPosParam(r,e,n){let i=n[e.path.substring(1)];if(!i)throw new N$2(4001,!1);return i}findOrReturn(r,e){let n=0;for(let i of e){if(i.path===r.path)return e.splice(n),i;n++}return r}};function ga(t,r,e){if(typeof t==`string`)return Promise.resolve(t);let n=t;return zt(ft(ho(e,()=>n(r))))}function ma(t,r){return t.providers&&!t._injector&&(t._injector=Kf(t.providers,r,`Route: ${t.path}`)),t._injector??r}function X(t){return t.outlet||p}function va(t,r){let e=t.filter(n=>X(n)===r);return e.push(...t.filter(n=>X(n)!==r)),e}var Fn={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function ki(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function ya(t,r,e,n,i,o,a){let c=ji(t,r,e);if(!c.matched)return Mh(c);let s=ki(o(c));return n=ma(r,n),ha(n,r,e,i,s,a).pipe(ht$1(l=>l===!0?c:W$1({},Fn)))}function ji(t,r,e){if(r.path===``)return r.pathMatch===`full`&&(t.hasChildren()||e.length>0)?W$1({},Fn):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let i=(r.matcher||ci)(e,t,r);if(!i)return W$1({},Fn);let o={};Object.entries(i.posParams??{}).forEach(([c,s])=>{o[c]=s.path});let a=i.consumed.length>0?W$1(W$1({},o),i.consumed[i.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:i.consumed,remainingSegments:e.slice(i.consumed.length),parameters:a,positionalParamSegments:i.posParams??{}}}function oi(t,r,e,n){return e.length>0&&Ra(t,e,n)?{segmentGroup:new v(r,Ca(n,new v(e,t.children))),slicedSegments:[]}:e.length===0&&ba(t,e,n)?{segmentGroup:new v(t.segments,Sa(t,e,n,t.children)),slicedSegments:e}:{segmentGroup:new v(t.segments,t.children),slicedSegments:e}}function Sa(t,r,e,n){let i={};for(let o of e)if(sn(t,r,o)&&!n[X(o)]){let a=new v([],{});i[X(o)]=a}return W$1(W$1({},n),i)}function Ca(t,r){let e={};e[p]=r;for(let n of t)if(n.path===``&&X(n)!==p){let i=new v([],{});e[X(n)]=i}return e}function Ra(t,r,e){return e.some(n=>sn(t,r,n)&&X(n)!==p)}function ba(t,r,e){return e.some(n=>sn(t,r,n))}function sn(t,r,e){return(t.hasChildren()||r.length>0)&&e.pathMatch===`full`?!1:e.path===``}function wa(t,r,e){return r.length===0&&!t.hasChildren()}var qn=class{};function Ma(t,r,e,n,i,o,a,c){return Ii$1(this,null,function*(){return new Hn(t,r,e,n,i,a,o,c).recognize()})}var _a=31;var Hn=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(r,e,n,i,o,a,c,s){this.injector=r,this.configLoader=e,this.rootComponentType=n,this.config=i,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=c,this.abortSignal=s,this.applyRedirects=new zn(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(W$1({},this.urlTree.queryParams))}noMatchError(r){return new N$2(4002,`'${r.segmentGroup}'`)}recognize(){return Ii$1(this,null,function*(){let r=oi(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:n}=yield this.match(r),o=new st(``,new N(n,e)),a=Ci(n,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}})}match(r){return Ii$1(this,null,function*(){let e=new Pe([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),p,this.rootComponentType,null,{},this.injector);try{return{children:yield this.processSegmentGroup(this.injector,this.config,r,p,e),rootSnapshot:e}}catch(n){if(n instanceof ht)return this.absoluteRedirectCount++,this.absoluteRedirectCount>_a&&(this.allowRedirects=!1),this.urlTree=n.urlTree,this.queryParams=Object.freeze(W$1({},this.urlTree.queryParams)),this.match(n.urlTree.root);throw n instanceof Z?this.noMatchError(n):n}})}processSegmentGroup(r,e,n,i,o){return Ii$1(this,null,function*(){if(n.segments.length===0&&n.hasChildren())return this.processChildren(r,e,n,o);let a=yield this.processSegment(r,e,n,n.segments,i,!0,o);return a instanceof N?[a]:[]})}processChildren(r,e,n,i){return Ii$1(this,null,function*(){let o=[];for(let s of Object.keys(n.children))s===`primary`?o.unshift(s):o.push(s);let a=[];for(let s of o){let l=n.children[s],d=va(e,s),m=yield this.processSegment(r,d,l,l.segments,s,!0,i);m instanceof N&&a.push(m)}let c=$i(a);return Ea(c),c})}processSegment(r,e,n,i,o,a,c){return Ii$1(this,null,function*(){for(let s of e)try{return yield this.processSegmentAgainstRoute(s._injector??r,e,s,n,i,o,a,c)}catch(l){if(l instanceof Z||Pi(l))continue;throw l}if(wa(n,i))return new qn;throw new Z(n)})}processSegmentAgainstRoute(r,e,n,i,o,a,c,s){return Ii$1(this,null,function*(){if(X(n)!==a&&(a===p||!sn(i,o,n)||!n.children?.length&&!n.loadChildren||o.length===0&&!i.hasChildren()))throw new Z(i);if(n.redirectTo===void 0)return this.matchSegmentAgainstRoute(r,i,n,o,a,s);if(this.allowRedirects&&c)return this.expandSegmentAgainstRouteUsingRedirect(r,i,e,n,o,a,s);throw new Z(i)})}expandSegmentAgainstRouteUsingRedirect(r,e,n,i,o,a,c){return Ii$1(this,null,function*(){let{matched:s,parameters:l,consumedSegments:d,positionalParamSegments:m,remainingSegments:g}=ji(e,i,o);if(!s)throw new Z(e);let E=this.createSnapshot(r,i,o,l,c);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let q=yield this.applyRedirects.applyRedirectCommands(d,i.redirectTo,m,ki(E),r),ee=yield this.applyRedirects.lineralizeSegments(i,q);return this.processSegment(r,n,e,ee.concat(g),a,!1,c)})}createSnapshot(r,e,n,i,o){let a=new Pe(n,i,this.queryParams,this.urlTree.fragment,Ta(e),X(e),e.component??e._loadedComponent??null,e,Oa(e),r),c=Gn(a,o,this.paramsInheritanceStrategy);return a.params=c.params,a.data=c.data,a}matchSegmentAgainstRoute(r,e,n,i,o,a){return Ii$1(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let c=pe=>this.createSnapshot(r,n,pe.consumedSegments,pe.parameters,a),s=yield zt(ya(e,n,i,r,this.urlSerializer,c,this.abortSignal));if(n.path===`**`&&(e.children={}),!s?.matched)throw new Z(e);r=n._injector??r;let{routes:l}=yield this.getChildConfig(r,n,i),d=n._loadedInjector??r,{parameters:m,consumedSegments:g,remainingSegments:E}=s,q=this.createSnapshot(r,n,g,m,a),ee=X(n)===o,{segmentGroup:He,slicedSegments:Be}=ee?oi(e,g,E,l):{segmentGroup:e,slicedSegments:E};if(ee&&Be.length===0&&He.hasChildren())return new N(q,yield this.processChildren(d,l,He,q));if(ee&&l.length===0&&Be.length===0)return new N(q,[]);let Ve=yield this.processSegment(d,l,He,Be,ee?p:o,!0,q);if(!ee&&!(Ve instanceof N))throw new Z(e);return new N(q,Ve instanceof N?[Ve]:[])})}getChildConfig(r,e,n){return Ii$1(this,null,function*(){if(e.children)return{routes:e.children,injector:r};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(r).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield zt(da(r,e,n,this.urlSerializer,this.abortSignal))){let o=yield this.configLoader.loadChildren(r,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw fa(e)}return{routes:[],injector:r}})}};function Ea(t){t.sort((r,e)=>r.value.outlet===p?-1:e.value.outlet===p?1:r.value.outlet.localeCompare(e.value.outlet))}function Ia(t){let r=t.value.routeConfig;return r&&r.path===``}function $i(t){let r=[],e=/* @__PURE__ */ new Set;for(let i of t){if(!Ia(i)){r.push(i);continue}let o=r.find(a=>i.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...i.children),e.add(o)):r.push(i)}for(let i of e){let o=$i(i.children);r.push(new N(i.value,o))}let n=r.filter(i=>!e.has(i));return Aa(n),n}function Aa(t){let r=Object.create(null);t.forEach(e=>{let n=r[e.value.outlet];if(n){n.url.map(a=>a.toString()).join(`/`);e.value.url.map(a=>a.toString()).join(`/`);throw new N$2(4006,!1)}r[e.value.outlet]=e.value})}function Ta(t){return t.data||{}}function Oa(t){return t.resolve||{}}function Na(t,r,e,n,i,o,a){return gt$1(c=>Ii$1(null,null,function*(){let{state:s,tree:l}=yield Ma(t,r,e,n,c.extractedUrl,i,o,a);return G(W$1({},c),{targetSnapshot:s,urlAfterRedirects:l})}))}function Da(t){return gt$1(r=>{let{targetSnapshot:e,guards:{canActivateChecks:n}}=r;if(!n.length)return Mh(r);let i=new Set(n.map(c=>c.route)),o=/* @__PURE__ */ new Set;for(let c of i)if(!o.has(c))for(let s of zi(c))o.add(s);let a=0;return _e$1(o).pipe(Gh(c=>i.has(c)?Pa(c,e,t):(c.data=Gn(c,c.parent,t).resolve,Mh(void 0))),sg(()=>a++),Jh(1),gt$1(c=>a===o.size?Mh(r):ft$2))})}function zi(t){return[t,...t.children.map(e=>zi(e)).flat()]}function Pa(t,r,e){let n=t.routeConfig,i=t._resolve;return n?.title!==void 0&&!Ii(n)&&(i[pt]=n.title),Hh(()=>(t.data=Gn(t,t.parent,e).resolve,xa(i,t,r).pipe(ht$1(o=>(t._resolvedData=o,t.data=W$1(W$1({},t.data),o),null)))))}function xa(t,r,e){let n=Nn(t);if(n.length===0)return Mh({});let i={};return _e$1(n).pipe(gt$1(o=>Ua(t[o],r,e).pipe(Kh(),sg(a=>{if(a instanceof de)throw rt(new le,a);i[o]=a}))),Jh(1),ht$1(()=>i),pl$1(o=>Pi(o)?ft$2:Sh(o)))}function Ua(t,r,e){let n=r._environmentInjector,i=je(t,n);return ft(i.resolve?i.resolve(r,e):ho(n,()=>i(r,e)))}var Fi=new R(``);function Bn(t){return rg(r=>{let e=t(r);return e?_e$1(e).pipe(ht$1(()=>r)):Mh(r)})}var Jn=(()=>{class t{buildTitle(e){let n,i=e.root;for(;i!==void 0;)n=this.getResolvedTitleForRoute(i)??n,i=i.children.find(o=>o.outlet===p);return n}getResolvedTitleForRoute(e){return e.data[pt]}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:()=>_$1(qi)})}return t})();var qi=(()=>{class t extends Jn{title;constructor(e){super(),this.title=e}updateTitle(e){let n=this.buildTitle(e);n!==void 0&&this.title.setTitle(n)}static ɵfac=function(n){return new(n||t)(Ne$2(ih))};static ɵprov=ce$3({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var $e=new R(``,{factory:()=>({})});var vt=new R(``);var Hi=(()=>{class t{componentLoaders=/* @__PURE__ */ new WeakMap;childrenLoaders=/* @__PURE__ */ new WeakMap;onLoadStartListener;onLoadEndListener;compiler=_$1(uD);loadComponent(e,n){return Ii$1(this,null,function*(){if(this.componentLoaders.get(n))return this.componentLoaders.get(n);if(n._loadedComponent)return Promise.resolve(n._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(n);let i=Ii$1(this,null,function*(){try{let o=yield ui(ho(e,()=>n.loadComponent())),a=yield Vi(EP(o));return this.onLoadEndListener&&this.onLoadEndListener(n),n._loadedComponent=a,a}finally{this.componentLoaders.delete(n)}});return this.componentLoaders.set(n,i),i})}loadChildren(e,n){if(this.childrenLoaders.get(n))return this.childrenLoaders.get(n);if(n._loadedRoutes)return Promise.resolve({routes:n._loadedRoutes,injector:n._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(n);let i=Ii$1(this,null,function*(){try{let o=yield Bi(n,this.compiler,e,this.onLoadEndListener);return n._loadedRoutes=o.routes,n._loadedInjector=o.injector,n._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(n)}});return this.childrenLoaders.set(n,i),i}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();function Bi(t,r,e,n){return Ii$1(this,null,function*(){let i=yield ui(ho(e,()=>t.loadChildren())),o=yield Vi(EP(i)),a;o instanceof Yf||Array.isArray(o)?a=o:a=yield r.compileModuleAsync(o),n&&n(t);let c,s,d;return Array.isArray(a)?s=a:(c=a.create(e).injector,d=a,s=c.get(vt,[],{optional:!0,self:!0}).flat()),{routes:s.map(Yn),injector:c,factory:d}})}function Vi(t){return Ii$1(this,null,function*(){return t})}var cn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:()=>_$1(La)})}return t})();var La=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,n){return e}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();var Wi=new R(``);var ka=()=>{};var Gi=new R(``);var Ki=(()=>{class t{currentNavigation=xo$1(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=xo$1(null);events=new Y;transitionAbortWithErrorSubject=new Y;configLoader=_$1(Hi);environmentInjector=_$1(he$1);destroyRef=_$1(ge$2);urlSerializer=_$1(ke);rootContexts=_$1(we);location=_$1(Jo$2);inputBindingEnabled=_$1(an,{optional:!0})!==null;titleStrategy=_$1(Jn);options=_$1($e,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||zo;urlHandlingStrategy=_$1(cn);createViewTransition=_$1(Wi,{optional:!0});navigationErrorHandler=_$1(Gi,{optional:!0});routerResourcesFeature=_$1(Fi,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Mh(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=i=>this.events.next(new Zt(i)),n=i=>this.events.next(new Jt(i));this.configLoader.onLoadEndListener=n,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let n=++this.navigationId;qp(()=>{this.transitions?.next(G(W$1({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:n,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Nn$1(null),this.transitions.pipe(kn$2(n=>n!==null),rg(n=>{let i=!0,o=!1,a=new AbortController,c=()=>!o&&this.currentTransition?.id===n.id;return Mh(n).pipe(rg(s=>{if(this.navigationId>n.id)return this.cancelNavigationTransition(n,``,A.SupersededByNewNavigation),ft$2;this.currentTransition=n;let l=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl==`string`?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:l?G(W$1({},l),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=s.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&m!==`reload`)return this.events.next(new re(s.id,this.urlSerializer.serialize(s.rawUrl),``,ct.IgnoredSameUrlNavigation)),s.resolve(!1),ft$2;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return Mh(s).pipe(rg(g=>(this.events.next(new Me(g.id,this.urlSerializer.serialize(g.extractedUrl),g.source,g.restoredState)),g.id!==this.navigationId?ft$2:Promise.resolve(g))),Na(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),sg(g=>{n.targetSnapshot=g.targetSnapshot,n.urlAfterRedirects=g.urlAfterRedirects,this.currentNavigation.update(E=>(E.finalUrl=g.urlAfterRedirects,E)),this.events.next(new ut)}),rg(g=>_e$1(n.routesRecognizeHandler.deferredHandle??Mh(void 0)).pipe(ht$1(()=>g))),sg(()=>{let g=new lt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(g)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:g,extractedUrl:E,source:q,restoredState:ee,extras:He}=s,Be=new Me(g,this.urlSerializer.serialize(E),q,ee);this.events.next(Be);let Ve=_i(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=n=G(W$1({},s),{targetSnapshot:Ve,urlAfterRedirects:E,extras:G(W$1({},He),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(pe=>(pe.finalUrl=E,pe)),Mh(n)}else return this.events.next(new re(s.id,this.urlSerializer.serialize(s.extractedUrl),``,ct.IgnoredByUrlHandlingStrategy)),s.resolve(!1),ft$2}),ht$1(s=>{let l=new Gt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(l),this.currentTransition=n=G(W$1({},s),{guards:Wo(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),n}),ra(s=>this.events.next(s)),rg(s=>{if(n.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!=`boolean`)throw rt(this.urlSerializer,s.guardsResult);let l=new Kt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(l),!c())return ft$2;if(!s.guardsResult)return this.cancelNavigationTransition(s,``,A.GuardRejected),ft$2;if(s.guards.canActivateChecks.length===0)return Mh(s);let d=new Qt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(d),!c())return ft$2;let m=!1;return Mh(s).pipe(Da(this.paramsInheritanceStrategy),sg({next:()=>{m=!0;let g=new Yt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(g)},complete:()=>{m||this.cancelNavigationTransition(s,``,A.NoDataFromResolver)}}))}),Bn(s=>{let l=m=>{let g=[];if(m.routeConfig?._loadedComponent)m.component=m.routeConfig?._loadedComponent;else if(m.routeConfig?.loadComponent){let E=m._environmentInjector;g.push(this.configLoader.loadComponent(E,m.routeConfig).then(q=>{m.component=q}))}for(let E of m.children)g.push(...l(E));return g},d=l(s.targetSnapshot.root);return d.length===0?Mh(s):_e$1(Promise.all(d).then(()=>s))}),rg(s=>{let{newlyCreatedRoutes:l,state:d}=qo(e.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);return this.currentTransition=n=s=G(W$1({},s),{targetRouterState:d,newlyCreatedRoutes:l}),this.currentNavigation.update(m=>(m.targetRouterState=d,m)),Mh(s)}),this.routerResourcesFeature?.setupAndRunResources(a.signal)??(s=>s),Bn(()=>this.afterPreactivation()),rg(()=>{let{currentSnapshot:s,targetSnapshot:l}=n,d=this.createViewTransition?.(this.environmentInjector,s.root,l.root,n.hasUAVisualTransition);return d?_e$1(d).pipe(ht$1(()=>n)):Mh(n)}),Vi$1(1),rg(s=>{i=!1,this.events.next(new xe);let l=n.beforeActivateHandler.deferredHandle;return l?_e$1(l.then(()=>s)):Mh(s)}),sg(s=>{new $n(e.routeReuseStrategy,n.targetRouterState,n.currentRouterState,l=>this.events.next(l),this.inputBindingEnabled).activate(this.rootContexts),s.newlyCreatedRoutes?.clear(),c()&&(Qi(s.targetRouterState),o=!0,this.currentNavigation.update(l=>(l.abort=ka,l)),this.lastSuccessfulNavigation.set(qp(this.currentNavigation)),this.events.next(new W(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),og(xi(a.signal).pipe(kn$2(()=>!o&&i),sg(()=>{this.cancelNavigationTransition(n,a.signal.reason+``,A.Aborted)}))),sg({complete:()=>{o=!0}}),og(this.transitionAbortWithErrorSubject.pipe(sg(s=>{throw s}))),Yh(()=>{a.abort(),o||this.cancelNavigationTransition(n,``,A.SupersededByNewNavigation),this.currentTransition?.id===n.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),pl$1(s=>{if(o=!0,ai(n),this.destroyed)return n.resolve(!1),ft$2;if(s instanceof de&&(s=rt(this.urlSerializer,s)),Di(s))this.events.next(new F(n.id,this.urlSerializer.serialize(n.extractedUrl),s.message,s.cancellationCode)),Vo(s)?this.events.next(new Ue(s.url,s.navigationBehaviorOptions)):n.resolve(!1);else{let l=new _e(n.id,this.urlSerializer.serialize(n.extractedUrl),s,n.targetSnapshot??void 0);try{let d=ho(this.environmentInjector,()=>this.navigationErrorHandler?.(l));if(d instanceof de){let{message:m,cancellationCode:g}=rt(this.urlSerializer,d);this.events.next(new F(n.id,this.urlSerializer.serialize(n.extractedUrl),m,g)),this.events.next(new Ue(d.redirectTo,d.navigationBehaviorOptions))}else throw this.events.next(l),s}catch(d){this.options.resolveNavigationPromiseOnError?n.resolve(!1):n.reject(d)}}return ft$2}))}))}cancelNavigationTransition(e,n,i){ai(e);let o=new F(e.id,this.urlSerializer.serialize(e.extractedUrl),n,i);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),n=qp(this.currentNavigation),i=n?.targetBrowserUrl??n?.extractedUrl;return e.toString()!==i?.toString()&&!n?.extras.skipLocationChange}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();function ja(t){return t!==nt}function ai(t){for(let r of t.newlyCreatedRoutes??[])r._localInjector?.destroy(),r._localInjector=void 0;Qi(t.targetRouterState)}function Qi(t){if(!t)return;let r=e=>{e.value.pending?.set(!1),e.children.forEach(r)};r(t._root)}var Yi=new R(``);var Zi=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:()=>_$1($a)})}return t})();var on=class{shouldDetach(r){return!1}store(r,e){}shouldAttach(r){return!1}retrieve(r){return null}shouldReuseRoute(r,e){return r.routeConfig===e.routeConfig}shouldDestroyInjector(r){return!0}};var $a=(()=>{class t extends on{static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();var ln=(()=>{class t{urlSerializer=_$1(ke);options=_$1($e,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=_$1(Jo$2);urlHandlingStrategy=_$1(cn);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new D;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:n,targetBrowserUrl:i}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,n):n,a=i??o;return a instanceof D?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:n,initialUrl:i}){n&&e?(this.currentUrlTree=n,this.rawUrlTree=this.urlHandlingStrategy.merge(n,i),this.routerState=e):this.rawUrlTree=i}routerState=_i(null,_$1(he$1));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:()=>_$1(za)})}return t})();var za=(()=>{class t extends ln{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(n=>{n.type===`popstate`&&setTimeout(()=>{e(n.url,n.state,`popstate`,{replaceUrl:!0},n.hasUAVisualTransition)})})}handleRouterEvent(e,n){e instanceof Me?this.updateStateMemento():e instanceof re?this.commitTransition(n):e instanceof lt?this.urlUpdateStrategy===`eager`&&(n.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof xe?(this.commitTransition(n),this.urlUpdateStrategy===`deferred`&&!n.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof F?Ti(e)?e.code===A.Redirect&&this.routerState===n.targetRouterState&&this.resetInternalState(n):this.restoreHistory(n):e instanceof _e?this.restoreHistory(n,!0):e instanceof W&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,n){let{extras:i,id:o}=n,{replaceUrl:a,state:c}=i;if(this.location.isCurrentPathEqualTo(e)||a){let s=this.browserPageId,l=W$1(W$1({},c),this.generateNgRouterState(o,s,n));this.location.replaceState(e,``,l)}else{let s=W$1(W$1({},c),this.generateNgRouterState(o,this.browserPageId+1,n));this.location.go(e,``,s)}}restoreHistory(e,n=!1){if(this.canceledNavigationResolution===`computed`){let i=this.browserPageId,o=this.currentPageId-i;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(n&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,n,i){return this.canceledNavigationResolution===`computed`?W$1({navigationId:e,ɵrouterPageId:n},this.routerUrlState(i)):W$1({navigationId:e},this.routerUrlState(i))}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();function Xn(t,r){t.events.pipe(kn$2(e=>e instanceof W||e instanceof F||e instanceof _e||e instanceof re),ht$1(e=>e instanceof W||e instanceof re?0:(e instanceof F?e.code===A.Redirect||e.code===A.SupersededByNewNavigation:!1)?2:1),kn$2(e=>e!==2),Vi$1(1)).subscribe(()=>{r()})}var Ee=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=_$1(tI);stateManager=_$1(ln);options=_$1($e,{optional:!0})||{};pendingTasks=_$1(Rt$1);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=_$1(Ki);urlSerializer=_$1(ke);location=_$1(Jo$2);urlHandlingStrategy=_$1(cn);injector=_$1(he$1);_events=new Y;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=_$1(Zi);injectorCleanup=_$1(Yi,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=_$1(vt,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!_$1(an,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new q;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(n=>{try{let i=this.navigationTransitions.currentTransition,o=qp(this.navigationTransitions.currentNavigation);if(i!==null&&o!==null){if(this.stateManager.handleRouterEvent(n,o),n instanceof F&&n.code!==A.Redirect&&n.code!==A.SupersededByNewNavigation)this.navigated=!0;else if(n instanceof W)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(n instanceof Ue){let a=n.navigationBehaviorOptions,c=this.urlHandlingStrategy.merge(n.url,i.currentRawUrl),s=W$1({scroll:i.extras.scroll,browserUrl:i.extras.browserUrl,info:i.extras.info,skipLocationChange:i.extras.skipLocationChange,replaceUrl:i.extras.replaceUrl||this.urlUpdateStrategy===`eager`||ja(i.source)},a);this.scheduleNavigation(c,nt,null,s,i.hasUAVisualTransition,{resolve:i.resolve,reject:i.reject,promise:i.promise})}}Fo(n)&&this._events.next(n)}catch(i){this.navigationTransitions.transitionAbortWithErrorSubject.next(i)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),nt,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,n,i,o,a)=>{this.navigateToSyncWithBrowser(e,i,n,o,a)})}navigateToSyncWithBrowser(e,n,i,o,a){let c=i?.navigationId?i:null,s=i?.ɵrouterUrl??e;if(i?.ɵrouterUrl&&(o=G(W$1({},o),{browserUrl:e})),i){let d=W$1({},i);delete d.navigationId,delete d.ɵrouterPageId,delete d.ɵrouterUrl,Object.keys(d).length!==0&&(o.state=d)}let l=this.parseUrl(s);this.scheduleNavigation(l,n,c,o,a).catch(d=>{this.disposed||this.injector.get(Ot$1)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return qp(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Yn),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,n={}){let{relativeTo:i,queryParams:o,fragment:a,queryParamsHandling:c,preserveFragment:s}=n,l=s?this.currentUrlTree.fragment:a,d=null;switch(c??this.options.defaultQueryParamsHandling){case`merge`:d=W$1(W$1({},this.currentUrlTree.queryParams),o);break;case`preserve`:d=this.currentUrlTree.queryParams;break;default:d=o||null}let m;try{m=Ri(i?i.snapshot:this.routerState.snapshot.root)}catch(g){(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),m=this.currentUrlTree.root}return bi(m,e,d,l??null,this.urlSerializer)}navigateByUrl(e,n={skipLocationChange:!1}){let i=ue(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(i,this.rawUrlTree);return this.scheduleNavigation(o,nt,null,n)}navigate(e,n={skipLocationChange:!1}){return Fa(e),this.navigateByUrl(this.createUrlTree(e,n),n)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch(n){return this.console.warn(Bn$2(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,n){let i;if(n===!0?i=W$1({},Vn):n===!1?i=W$1({},De):i=W$1(W$1({},De),n),ue(e))return Ft(this.currentUrlTree,e,i);let o=this.parseUrl(e);return Ft(this.currentUrlTree,o,i)}scheduleNavigation(e,n,i,o,a,c){if(this.disposed)return Promise.resolve(!1);let s,l,d;c?(s=c.resolve,l=c.reject,d=c.promise):d=new Promise((g,E)=>{s=g,l=E});let m=this.pendingTasks.add();return Xn(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:n,restoredState:i,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:s,reject:l,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();function Fa(t){for(let r=0;r<t.length;r++)if(t[r]==null)throw new N$2(4008,!1)}var Va=(()=>{class t{router=_$1(Ee);stateManager=_$1(ln);fragment=xo$1(``);queryParams=xo$1({});path=xo$1(``);serializer=_$1(ke);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof W&&this.updateState()})}updateState(){let{fragment:e,root:n,queryParams:i}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(i),this.path.set(this.serializer.serialize(new D(n)))}static ɵfac=function(n){return new(n||t)};static ɵprov=pr$1({token:t,factory:t.ɵfac})}return t})();var ze=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=_$1(new Qp(`href`),{optional:!0});reactiveHref=gD(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=n=>n===`preserve`||n===`merge`;return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return qp(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return qp(this._target)}_target=xo$1(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return qp(this._queryParams)}_queryParams=xo$1(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return qp(this._fragment)}_fragment=xo$1(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return qp(this._queryParamsHandling)}_queryParamsHandling=xo$1(void 0);set state(e){this._state.set(e)}get state(){return qp(this._state)}_state=xo$1(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return qp(this._info)}_info=xo$1(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return qp(this._relativeTo)}_relativeTo=xo$1(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return qp(this._preserveFragment)}_preserveFragment=xo$1(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return qp(this._skipLocationChange)}_skipLocationChange=xo$1(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return qp(this._replaceUrl)}_replaceUrl=xo$1(!1);browserUrl=DP(void 0);isAnchorElement;onChanges=new Y;applicationErrorHandler=_$1(Ot$1);options=_$1($e,{optional:!0});reactiveRouterState=_$1(Va);constructor(e,n,i,o,a,c){this.router=e,this.route=n,this.tabIndexAttribute=i,this.renderer=o,this.el=a,this.locationStrategy=c;let s=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=s===`a`||s===`area`||!!(typeof customElements==`object`&&customElements.get(s)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=xo$1(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(ue(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,n,i,o,a){let c=this.urlTree;if(c===null||this.isAnchorElement&&(e!==0||n||i||o||a||typeof this.target==`string`&&this.target!=`_self`))return!0;let s=this.browserUrl(),l=W$1({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},s!==void 0&&{browserUrl:s});return this.router.navigateByUrl(c,l)?.catch(d=>{this.applicationErrorHandler(d)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,n){let i=this.renderer,o=this.el.nativeElement;n!==null?i.setAttribute(o,e,n):i.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:ue(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return qp(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(n){return new(n||t)(gi$3(Ee),gi$3(ne),Cd$1(`tabindex`),gi$3(Da$2),gi$3(hr$1),gi$3(Fn$1))};static ɵdir=VE({type:t,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(n,i){n&1&&mp(`click`,function(a){return i.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),n&2&&cp(`href`,i.reactiveHref(),my)(`target`,i._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,MP],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,MP],replaceUrl:[2,`replaceUrl`,`replaceUrl`,MP],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[rm]})}return t})();var er=(()=>{class t{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=!1;get isActive(){return this._isActive}routerLinkActiveOptions={exact:!1};ariaCurrentWhenActive;isActiveChange=new Fe$2;link=_$1(ze,{optional:!0});constructor(e,n,i,o){this.router=e,this.element=n,this.renderer=i,this.cdr=o,this.routerEventsSubscription=e.events.subscribe(a=>{a instanceof W&&this.update()})}ngAfterContentInit(){Mh(this.links.changes,Mh(null)).pipe(On$2()).subscribe(e=>{this.update(),this.subscribeToEachLinkOnChanges()})}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let e=[...this.links.toArray(),this.link].filter(n=>!!n).map(n=>n.onChanges);this.linkInputChangesSubscription=_e$1(e).pipe(On$2()).subscribe(n=>{this._isActive!==this.isLinkActive(this.router)(n)&&this.update()})}set routerLinkActive(e){let n=e==null?[]:(Array.isArray(e)?e:e.split(` `)).filter(i=>!!i);for(let i of this.classes)n.includes(i)||this.renderer.removeClass(this.element.nativeElement,i);this.classes=n}ngOnChanges(e){this.update()}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe()}update(){!this.links||!this.router.navigated||this.routerLinkActiveOptions===null&&!this._isActive||queueMicrotask(()=>{let e=this.hasActiveLinks();this.classes.forEach(n=>{e?this.renderer.addClass(this.element.nativeElement,n):this.renderer.removeClass(this.element.nativeElement,n)}),e&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,`aria-current`,this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,`aria-current`),this._isActive!==e&&(this._isActive=e,this.cdr.markForCheck(),this.isActiveChange.emit(e))})}isLinkActive(e){let n=this.routerLinkActiveOptions;if(n===null)return()=>!1;let i;return n===void 0?i=W$1({},De):Wa(n)?i=n:n.exact??!1?i=W$1({},Vn):i=W$1({},De),o=>{let a=o.urlTree;return a?qp(Wn(a,e,i)):!1}}hasActiveLinks(){let e=this.isLinkActive(this.router);return this.link&&e(this.link)||this.links.some(e)}static ɵfac=function(n){return new(n||t)(gi$3(Ee),gi$3(hr$1),gi$3(Da$2),gi$3(_P))};static ɵdir=VE({type:t,selectors:[[``,`routerLinkActive`,``]],contentQueries:function(n,i,o){if(n&1&&Ep(o,ze,5),n&2){let a;CI(a=TI())&&(i.links=a)}},inputs:{routerLinkActiveOptions:`routerLinkActiveOptions`,ariaCurrentWhenActive:`ariaCurrentWhenActive`,routerLinkActive:`routerLinkActive`},outputs:{isActiveChange:`isActiveChange`},exportAs:[`routerLinkActive`],features:[rm]})}return t})();function Wa(t){let r=t;return!!(r.paths||r.matrixParams||r.queryParams||r.fragment)}var Ga=new R(``);function tr(t,...r){return ps$1([{provide:vt,multi:!0,useValue:t},{provide:ne,useFactory:Ka},{provide:sp,multi:!0,useFactory:Qa},r.map(e=>e.ɵproviders)])}function Ka(){return _$1(Ee).routerState.root}function Qa(){let t=_$1(re$2);return r=>{let e=t.get(yi$3);if(r!==e.components[0])return;let n=t.get(Ee),i=t.get(Ya);t.get(Za)===1&&n.initialNavigation(),t.get(Ja,null,{optional:!0})?.setUpPreloading(),t.get(Ga,null,{optional:!0})?.init(),n.resetRootComponentType(e.componentTypes[0]),i.closed||(i.next(),i.complete(),i.unsubscribe())}}var Ya=new R(``,{factory:()=>new Y});var Za=new R(``,{factory:()=>1});var Ja=new R(``);var Ji=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=kE({type:t,selectors:[[`ls-header`]],decls:3,vars:0,consts:[[`src`,`assets/header-logo.webp`,`alt`,`App logo`],[1,`header__book`]],template:function(n,i){n&1&&(dp(0,`img`,0),Ec$1(1,`div`,1),ZI(2,`Livre 1 - Le Maître des Ténèbres`),Ic$1())},styles:[`[_nghost-%COMP%]{height:var(--%NS%ls-header-height);background-image:url("./media/header-frame-ZNSD7CXF.svg");background-size:100% 100%;background-repeat:no-repeat;display:flex;align-items:center;gap:3rem}.header__book[_ngcontent-%COMP%]{font-size:1.3em}img[_ngcontent-%COMP%]{max-height:80%;margin-left:4rem}@media(max-width:900px){[_nghost-%COMP%]{gap:.2rem 1.5rem}.header__book[_ngcontent-%COMP%]{font-size:1.1em}img[_ngcontent-%COMP%]{margin-left:2rem}}@media(max-width:750px){[_nghost-%COMP%]{flex-direction:column;align-items:flex-start;justify-content:center}.header__book[_ngcontent-%COMP%]{margin-left:3rem}img[_ngcontent-%COMP%]{max-height:50%}}`]})}}return t})();var Fe=(()=>{class t{constructor(){this.screenSize=xo$1(800),this.mobileDisplay=pD(()=>this.screenSize()<700)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=pr$1({token:t,factory:t.ɵfac})}}return t})();var Xa=(t,r)=>r.label;function es(t,r){if(t&1&&ZI(0),t&2){let e=EI().$implicit;bc$1(` `,e.label,` `)}}function ts(t,r){if(t&1&&(ii$3(0,`li`,0),up(1,`mat-icon`,1),iI(2,es,1,1),vc$1()),t&2){let e=r.$implicit,n=EI();lp(`routerLink`,e.route),nv(),lp(`svgIcon`,e.icon),nv(),aI(n.horizontalLayout()?-1:2)}}var Xi=(()=>{class t{constructor(){this.configState=_$1(Fe),this.navItems=[{label:`Personnage`,route:`/aventurier`,icon:`wolf`},{label:`Combat`,route:`/combat`,icon:`monster`},{label:`Notes`,route:`/notes`,icon:`notes`},{label:`Carte`,route:`/carte`,icon:`map`},{label:`Aide mémoire`,route:`/help`,icon:`notes`},{label:`Paramètres`,route:`/parametres`,icon:`settings`}],this.horizontalLayout=this.configState.mobileDisplay}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=kE({type:t,selectors:[[`ls-navigation`]],decls:4,vars:2,consts:[[`routerLinkActive`,`active`,3,`routerLink`],[3,`svgIcon`]],template:function(n,i){n&1&&(ii$3(0,`nav`)(1,`ul`),uI(2,ts,3,3,`li`,0,Xa),vc$1()()),n&2&&(_p(`screen--small`,i.horizontalLayout()),nv(2),dI(i.navItems))},dependencies:[ze,er,Oh],styles:[`ul[_ngcontent-%COMP%]{border:1px solid var(--%NS%ls-border-color);border-radius:var(--%NS%ls-border-radius);margin:0;padding:.5rem 1rem;list-style:none}li[_ngcontent-%COMP%]{width:100%;box-sizing:border-box;cursor:pointer;padding:.5rem 1rem;display:flex;align-items:center;gap:1rem;color:var(--%NS%ls-color-accent)}li.active[_ngcontent-%COMP%]{background:linear-gradient(to right,#37130b,#240f0b,#100a0a)}nav.screen--small[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{display:flex;padding:.5rem}nav.screen--small[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{width:fit-content}@media(max-width:380px){li[_ngcontent-%COMP%]{padding:.5rem .75rem}}`]})}}return t})();var eo=(()=>{class t{constructor(){this.adventureState=_$1(X_)}updateNote(e){this.adventureState.notes.update(n=>[...n.filter(o=>o.title!==e.title),W$1({},e)])}pinNote(e){this.adventureState.notes.update(n=>[...n.filter(o=>o.title!==e.title).map(o=>G(W$1({},o),{pinned:!1})),G(W$1({},e),{pinned:!0})])}deleteNote(e){this.adventureState.notes.update(n=>n.filter(i=>i.title!==e.title))}createNote(e){this.adventureState.notes.update(n=>[...n,e])}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=pr$1({token:t,factory:t.ɵfac})}}return t})();function ns(t,r){t&1&&pp(0)}function rs(t,r){if(t&1){let e=yI();ii$3(0,`section`,3)(1,`div`,4),ZI(2,` Feuille d'aventure `),ii$3(3,`button`,5),mp(`click`,function(){zl$1(e);let i=EI();return Ql$1(i.sheetExpanded.set(!1))}),ii$3(4,`mat-icon`),ZI(5,`collapse_content`),vc$1()()(),rp(6,ns,1,0,`ng-container`,6),ii$3(7,`div`,7)(8,`span`,8),ZI(9),vc$1(),ii$3(10,`mat-form-field`,9)(11,`textarea`,10),Wv(),mp(`ngModelChange`,function(i){zl$1(e);let o=EI();return Ql$1(o.updateNoteContent(i))}),vc$1()()()()}if(t&2){let e=EI(),n=NI(3);_p(`screen-small`,e.smallScreen()),nv(6),lp(`ngTemplateOutlet`,n),nv(3),Op(e.activeNote().title),nv(2),lp(`ngModel`,e.activeNote().content),qv()}}function is(t,r){t&1&&pp(0)}function os(t,r){if(t&1&&rp(0,is,1,0,`ng-container`,6),t&2){EI(2);let e=NI(3);lp(`ngTemplateOutlet`,e)}}function as(t,r){if(t&1){let e=yI();ii$3(0,`section`,11),iI(1,os,1,1,`ng-container`),ii$3(2,`button`,5),mp(`click`,function(){zl$1(e);let i=EI();return Ql$1(i.sheetExpanded.set(!0))}),ii$3(3,`mat-icon`),ZI(4,`expand_content`),vc$1()()()}if(t&2){let e=EI();_p(`screen-xsmall`,e.xsmallScreen()),nv(),aI(e.xsmallScreen()?-1:1)}}function ss(t,r){if(t&1){let e=yI();ii$3(0,`div`,12),ZI(1,` Paragraphe `),ii$3(2,`mat-form-field`,13)(3,`input`,14),Wv(),Fp(`ngModelChange`,function(i){zl$1(e);let o=EI();return JI(o.currentParagraph,i)||(o.currentParagraph=i),Ql$1(i)}),vc$1()()()}if(t&2){let e=EI();nv(3),Pp(`ngModel`,e.currentParagraph),qv()}}var to=(()=>{class t{constructor(){this.adventureState=_$1(X_),this.configState=_$1(Fe),this.noteService=_$1(eo),this.activeNote=this.adventureState.pinnedNote,this.currentParagraph=this.adventureState.paragraph,this.smallScreen=this.configState.mobileDisplay,this.xsmallScreen=pD(()=>this.configState.screenSize()<570),this.sheetExpanded=gD(()=>!this.configState.mobileDisplay())}updateNoteContent(e){this.noteService.updateNote(G(W$1({},this.activeNote()),{content:e}))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=kE({type:t,selectors:[[`ls-adventure-sheet`]],decls:4,vars:1,consts:[[`paragraphField`,``],[1,`sheet--expanded`,`parchment`,3,`screen-small`],[1,`sheet--collapsed`,`parchment`,3,`screen-xsmall`],[1,`sheet--expanded`,`parchment`],[1,`title`],[`mat-icon-button`,``,1,`expansion-toggle`,3,`click`],[4,`ngTemplateOutlet`],[1,`note`],[1,`note__title`],[1,`note__field`],[`matInput`,``,`rows`,`8`,3,`ngModelChange`,`ngModel`],[1,`sheet--collapsed`,`parchment`],[1,`paragraph`],[1,`ls-input-number`],[`matInput`,``,`type`,`number`,3,`ngModelChange`,`ngModel`]],template:function(n,i){n&1&&(iI(0,rs,12,5,`section`,1)(1,as,5,3,`section`,2),rp(2,ss,4,1,`ng-template`,null,0,lD)),n&2&&aI(i.sheetExpanded()?0:1)},dependencies:[$y,ms,Zc,jy,qc,Bu,U_,Ri$2,uc,Oh],styles:[`[_nghost-%COMP%]{display:block;height:fit-content;color:#000;--%NS%input-field-bg-color: rgba(255, 255, 255, .5);--%NS%input-field-color: black;--%NS%mat-form-field-outlined-input-text-color: black}.parchment[_ngcontent-%COMP%]{position:relative;background-image:url("./media/parchment-bg-ZA66AY3X.webp");background-size:100% 100%}.sheet--expanded[_ngcontent-%COMP%]{padding:1.5rem;min-height:300px;display:flex;flex-direction:column;gap:1rem}.sheet--expanded.screen-small[_ngcontent-%COMP%]{position:absolute;right:1.5rem;top:2rem;z-index:1000}.sheet--collapsed[_ngcontent-%COMP%]{height:58px;padding:.5rem 1rem;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:1rem}.sheet--collapsed[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%]{font-weight:700}.sheet--collapsed.screen-xsmall[_ngcontent-%COMP%]{padding:.5rem 5px}.title[_ngcontent-%COMP%]{border-bottom:1px solid black;padding-bottom:.25rem;padding-left:.5rem;display:flex;align-items:center;justify-content:space-between;font-size:1.3rem;text-align:center}.paragraph[_ngcontent-%COMP%]{display:flex;gap:1rem;align-items:center;justify-content:space-between}.note[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:.5rem}.note[_ngcontent-%COMP%]   .note__title[_ngcontent-%COMP%]{font-weight:700}.note[_ngcontent-%COMP%]   .note__field[_ngcontent-%COMP%]{flex:1;background-color:var(--%NS%input-field-bg-color);border:none;border-radius:var(--%NS%ls-border-radius)}.expansion-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#000}`]})}}return t})();var no=(()=>{class t{constructor(){this.iconRegistry=_$1(Da$1),this.sanitizer=_$1(Zt$1),this.configState=_$1(Fe),this.smallScreen=this.configState.mobileDisplay,this.registerIcons(),this.observeScreen()}registerIcons(){[`bag`,`d10`,`fire`,`heart`,`map`,`money`,`monster`,`notes`,`settings`,`swords`,`target`,`wolf`].forEach(n=>{this.iconRegistry.addSvgIcon(n,this.sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/${n}.svg`))})}observeScreen(){new ResizeObserver(n=>{let i=n.at(0);i&&this.configState.screenSize.set(i.contentRect.width)}).observe(document.body)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=kE({type:t,selectors:[[`ls-root`]],decls:7,vars:2,consts:[[1,`sidebar`]],template:function(n,i){n&1&&(ii$3(0,`header`),up(1,`ls-header`),vc$1(),ii$3(2,`main`)(3,`div`,0),up(4,`ls-navigation`)(5,`ls-adventure-sheet`),vc$1(),up(6,`router-outlet`),vc$1()),n&2&&(nv(2),_p(`container--small`,i.smallScreen()))},dependencies:[to,Ji,Xi,gt],styles:[`[_nghost-%COMP%]{height:100vh;max-width:1200px;margin:0 auto;padding:.5rem;box-sizing:border-box;display:flex;flex-direction:column}header[_ngcontent-%COMP%]{background-image:linear-gradient(to right,rgba(0,0,0,.8),rgba(0,0,0,.6),transparent),url("./media/header-bg-JWPOWQNG.webp");background-size:50% 100%,contain;background-position:left,right;background-repeat:no-repeat;border-radius:20px}main[_ngcontent-%COMP%]{display:flex;gap:.75rem}main.container--small[_ngcontent-%COMP%]{flex-direction:column}main.container--small[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]{padding-bottom:0;flex-direction:row;justify-content:space-evenly;gap:.5rem}.sidebar[_ngcontent-%COMP%]{padding:1rem 0;min-width:240px;display:flex;flex-direction:column;gap:1rem}router-outlet[_ngcontent-%COMP%]{display:none}@media(max-width:750px){header[_ngcontent-%COMP%]{background-size:100%,cover}}`]})}}return t})();var ro=[{path:`aventurier`,loadComponent:()=>import(`./chunk-t4VOYsNG.js`).then(t=>t.AdventurerComponent)},{path:`combat`,loadComponent:()=>import(`./chunk-Y2ODsulr.js`).then(t=>t.BattleComponent)},{path:`historique`,loadComponent:()=>import(`./chunk-BGToI-vA.js`).then(t=>t.HistoryComponent)},{path:`**`,redirectTo:`/aventurier`}];var nr=`Service workers are disabled or not supported by this browser`;var qe=class{serviceWorker;worker;registration;events;constructor(r,e){if(this.serviceWorker=r,!r)this.worker=this.events=this.registration=new T(n=>n.error(new N$2(5601,!1)));else{let n=null,i=new Y;this.worker=new T(l=>(n!==null&&l.next(n),i.subscribe(d=>l.next(d))));let o=()=>{let{controller:l}=r;l!==null&&(n=l,i.next(n))};r.addEventListener(`controllerchange`,o),o(),this.registration=this.worker.pipe(rg(()=>r.getRegistration().then(l=>{if(!l)throw new N$2(5601,!1);return l})));let a=new Y;this.events=a.asObservable();let c=l=>{let{data:d}=l;d?.type&&a.next(d)};r.addEventListener(`message`,c),e?.get(yi$3,null,{optional:!0})?.onDestroy(()=>{r.removeEventListener(`controllerchange`,o),r.removeEventListener(`message`,c)})}}postMessage(r,e){return new Promise(n=>{this.worker.pipe(Vi$1(1)).subscribe(i=>{i.postMessage(W$1({action:r},e)),n()})})}postMessageWithOperation(r,e,n){let i=this.waitForOperationCompleted(n),o=this.postMessage(r,e);return Promise.all([o,i]).then(([,a])=>a)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(r){let e;return typeof r==`string`?e=n=>n.type===r:e=n=>r.includes(n.type),this.events.pipe(kn$2(e))}nextEventOfType(r){return this.eventsOfType(r).pipe(Vi$1(1))}waitForOperationCompleted(r){return new Promise((e,n)=>{this.eventsOfType(`OPERATION_COMPLETED`).pipe(kn$2(i=>i.nonce===r),Vi$1(1),ht$1(i=>{if(i.result!==void 0)return i.result;throw new Error(i.error)})).subscribe({next:e,error:n})})}get isEnabled(){return!!this.serviceWorker}};var cs=(()=>{class t{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new Y;constructor(e){if(this.sw=e,!e.isEnabled){this.messages=Uh,this.notificationClicks=Uh,this.notificationCloses=Uh,this.pushSubscriptionChanges=Uh,this.subscription=Uh;return}this.messages=this.sw.eventsOfType(`PUSH`).pipe(ht$1(i=>i.data)),this.notificationClicks=this.sw.eventsOfType(`NOTIFICATION_CLICK`).pipe(ht$1(i=>i.data)),this.notificationCloses=this.sw.eventsOfType(`NOTIFICATION_CLOSE`).pipe(ht$1(i=>i.data)),this.pushSubscriptionChanges=this.sw.eventsOfType(`PUSH_SUBSCRIPTION_CHANGE`).pipe(ht$1(i=>i.data)),this.pushManager=this.sw.registration.pipe(ht$1(i=>i.pushManager));let n=this.pushManager.pipe(rg(i=>i.getSubscription()));this.subscription=new T(i=>{let o=n.subscribe(i),a=this.subscriptionChanges.subscribe(i);return()=>{o.unsubscribe(),a.unsubscribe()}})}requestSubscription(e){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(nr));let n={userVisibleOnly:!0},i=this.decodeBase64(e.serverPublicKey.replace(/_/g,`/`).replace(/-/g,`+`)),o=new Uint8Array(new ArrayBuffer(i.length));for(let a=0;a<i.length;a++)o[a]=i.charCodeAt(a);return n.applicationServerKey=o,new Promise((a,c)=>{this.pushManager.pipe(rg(s=>s.subscribe(n)),Vi$1(1)).subscribe({next:s=>{this.subscriptionChanges.next(s),a(s)},error:c})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(nr));let e=n=>{if(n===null)throw new N$2(5602,!1);return n.unsubscribe().then(i=>{if(!i)throw new N$2(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((n,i)=>{this.subscription.pipe(Vi$1(1),rg(e)).subscribe({next:n,error:i})})}decodeBase64(e){return atob(e)}static ɵfac=function(n){return new(n||t)(Ne$2(qe))};static ɵprov=ce$3({token:t,factory:t.ɵfac})}return t})();var ls=(()=>{class t{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(e){if(this.sw=e,!e.isEnabled){this.versionUpdates=Uh,this.unrecoverable=Uh;return}this.versionUpdates=this.sw.eventsOfType([`VERSION_DETECTED`,`VERSION_INSTALLATION_FAILED`,`VERSION_READY`,`NO_NEW_VERSION_DETECTED`]),this.unrecoverable=this.sw.eventsOfType(`UNRECOVERABLE_STATE`)}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(nr));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let e=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation(`CHECK_FOR_UPDATES`,{nonce:e},e).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new N$2(5601,!1));let e=this.sw.generateNonce();return this.sw.postMessageWithOperation(`ACTIVATE_UPDATE`,{nonce:e},e)}static ɵfac=function(n){return new(n||t)(Ne$2(qe))};static ɵprov=ce$3({token:t,factory:t.ɵfac})}return t})();var oo=new R(``);function us(){let t=_$1(yt);if(!(`serviceWorker`in navigator&&t.enabled!==!1))return;let r=_$1(oo),e=_$1(Me$1),n=_$1(yi$3);e.runOutsideAngular(()=>{let i=navigator.serviceWorker,o=()=>i.controller?.postMessage({action:`INITIALIZE`});i.addEventListener(`controllerchange`,o),n.onDestroy(()=>{i.removeEventListener(`controllerchange`,o)})}),e.runOutsideAngular(()=>{let i,{registrationStrategy:o}=t;if(typeof o==`function`)i=new Promise(a=>o().subscribe(()=>a()));else{let[a,...c]=(o||`registerWhenStable:30000`).split(`:`);switch(a){case`registerImmediately`:i=Promise.resolve();break;case`registerWithDelay`:i=io(+c[0]||0);break;case`registerWhenStable`:i=Promise.race([n.whenStable(),io(+c[0])]);break;default:throw new N$2(5600,!1)}}i.then(()=>{n.destroyed||navigator.serviceWorker.register(r,{scope:t.scope,updateViaCache:t.updateViaCache,type:t.type}).catch(a=>console.error(Bn$2(5604,!1)))})})}function io(t){return new Promise(r=>setTimeout(r,t))}function ds(){let t=_$1(yt),r=_$1(re$2);return new qe(t.enabled!==!1?navigator.serviceWorker:void 0,r)}var yt=class{enabled;updateViaCache;type;scope;registrationStrategy};function ao(t,r={}){return ps$1([cs,ls,{provide:oo,useValue:t},{provide:yt,useValue:r},{provide:qe,useFactory:ds},BE(us)])}var so={providers:[tr(ro),ao(`ngsw-worker.js`,{enabled:!RP(),registrationStrategy:`registerWhenStable:30000`}),{provide:Oi$1,useValue:{panelClass:`ls-dialog__container`}},{provide:gl,useValue:{appearance:`outline`,subscriptSizing:`dynamic`,floatLabel:`always`}},{provide:li$1,useValue:{showDelay:300}}]};$l(no,so).catch(t=>console.error(t));export{jy as $,Mr as A,X_ as B,Fc as C,Jd as D,Hy as E,Si$2 as F,_l as G,Xt$2 as H,Sv as I,bu as J,ar as K,Sy as L,Oh as M,Qa$1 as N,Jt$1 as O,Ri$2 as P,jn$1 as Q,U_ as R,Ee$1 as S,Ge$1 as T,Yb as U,Xi$1 as V,Zc as W,io$1 as X,ge$1 as Y,ja$1 as Z,Ar as _,U as a,vl as at,Dv as b,_i$1 as c,zy as ct,ii$1 as d,ms as et,pe as f,$y as g,ts$1 as h,Ti$1 as i,uc as it,Nt$1 as j,Ke$1 as k,_t as l,st$1 as m,Jo$1 as n,or as nt,Wt$1 as o,xi$2 as ot,qo$1 as p,be$1 as q,Qo$1 as r,qc as rt,Xt$1 as s,yi$2 as st,$ as t,nr$1 as tt,de$1 as u,Bu as v,G_ as w,Dy as x,Di$2 as y,We as z};