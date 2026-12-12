import{S as lh,a as Ec,b as il,c as Hi,d as Mb,f as Mv,g as Ya,h as Ud,l as Ib,m as Pv,p as Nc,w as ub,x as lc,y as gu}from"./main-EJNTRWXE.js";import{$ as Pv$1,An as nI,B as Mo,Cr as yu,D as Ic,Dt as YE,Fn as pP,Gn as qI,J as Op,Jt as eI,Kt as cy,Nt as Zl,Pn as pI,Pt as Zy,R as Lg,Rt as aP,Un as q,Ut as cI,V as NE,Vt as b$1,W as No,Xt as fI,Zn as ri,a as Ap,an as gp,ar as tI,b as G$1,d as Cl,dn as iP,dt as TE,en as fr,er as sP,gn as jv,gt as Tp,hr as xE,ir as tD,it as Rp,jt as Yl,k as JE,m as Dc,mr as wc,ot as SI,sr as uI,tr as se,w as HI,x as GI,xt as WI,z as Lp,zn as pp,zt as ap}from"./chunk-COCNJM4y.js";function $2(c,e){(e==null||e>c.length)&&(e=c.length);for(var a=0,l=Array(e);a<e;a++)l[a]=c[a];return l}function r0(c){if(Array.isArray(c))return c}function i0(c){if(Array.isArray(c))return $2(c)}function n0(c,e){if(!(c instanceof e))throw new TypeError(`Cannot call a class as a function`)}function f4(c,e){for(var a=0;a<e.length;a++){var l=e[a];l.enumerable=l.enumerable||!1,l.configurable=!0,`value`in l&&(l.writable=!0),Object.defineProperty(c,U4(l.key),l)}}function s0(c,e,a){return e&&f4(c.prototype,e),a&&f4(c,a),Object.defineProperty(c,"prototype",{writable:!1}),c}function k2(c,e){var a=typeof Symbol<`u`&&c[Symbol.iterator]||c[`@@iterator`];if(!a){if(Array.isArray(c)||(a=f1(c))||e&&c&&typeof c.length==`number`){a&&(c=a);var l=0,r=function(){};return{s:r,n:function(){return l>=c.length?{done:!0}:{done:!1,value:c[l++]}},e:function(f){throw f},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,n=!0,s=!1;return{s:function(){a=a.call(c)},n:function(){var f=a.next();return n=f.done,f},e:function(f){s=!0,i=f},f:function(){try{n||a.return==null||a.return()}finally{if(s)throw i}}}}function p(c,e,a){return(e=U4(e))in c?Object.defineProperty(c,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):c[e]=a,c}function f0(c){if(typeof Symbol<`u`&&c[Symbol.iterator]!=null||c[`@@iterator`]!=null)return Array.from(c)}function o0(c,e){var a=c==null?null:typeof Symbol<`u`&&c[Symbol.iterator]||c[`@@iterator`];if(a!=null){var l,r,i,n,s=[],f=!0,t=!1;try{if(i=(a=a.call(c)).next,e===0){if(Object(a)!==a)return;f=!1}else for(;!(f=(l=i.call(a)).done)&&(s.push(l.value),s.length!==e);f=!0);}catch(z){t=!0,r=z}finally{try{if(!f&&a.return!=null&&(n=a.return(),Object(n)!==n))return}finally{if(t)throw r}}return s}}function t0(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function m0(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function o4(c,e){var a=Object.keys(c);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(c);e&&(l=l.filter(function(r){return Object.getOwnPropertyDescriptor(c,r).enumerable})),a.push.apply(a,l)}return a}function o(c){for(var e=1;e<arguments.length;e++){var a=arguments[e]!=null?arguments[e]:{};e%2?o4(Object(a),!0).forEach(function(l){p(c,l,a[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(c,Object.getOwnPropertyDescriptors(a)):o4(Object(a)).forEach(function(l){Object.defineProperty(c,l,Object.getOwnPropertyDescriptor(a,l))})}return c}function B2(c,e){return r0(c)||o0(c,e)||f1(c,e)||t0()}function E(c){return i0(c)||f0(c)||f1(c)||m0()}function z0(c,e){if(typeof c!=`object`||!c)return c;var a=c[Symbol.toPrimitive];if(a!==void 0){var l=a.call(c,e||`default`);if(typeof l!=`object`)return l;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(e===`string`?String:Number)(c)}function U4(c){var e=z0(c,`string`);return typeof e==`symbol`?e:e+``}function F2(c){"@babel/helpers - typeof";return F2=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},F2(c)}function f1(c,e){if(c){if(typeof c==`string`)return $2(c,e);var a={}.toString.call(c).slice(8,-1);return a===`Object`&&c.constructor&&(a=c.constructor.name),a===`Map`||a===`Set`?Array.from(c):a===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?$2(c,e):void 0}}var t4=function(){};var o1={};var O4={};var q4=null;var _4={mark:t4,measure:t4};try{typeof window<`u`&&(o1=window),typeof document<`u`&&(O4=document),typeof MutationObserver<`u`&&(q4=MutationObserver),typeof performance<`u`&&(_4=performance)}catch(c){}var m4=(o1.navigator||{}).userAgent;var z4=m4===void 0?``:m4;var Y=o1;var v=O4;var u4=q4;var b2=_4;Y.document;var j=!!v.documentElement&&!!v.head&&typeof v.addEventListener==`function`&&typeof v.createElement==`function`;var G4=~z4.indexOf(`MSIE`)||~z4.indexOf(`Trident/`);var N2;var p0=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/;var d0=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i;var j4={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}};var M0={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var V4=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];var b=`classic`;var M2=`duotone`;var $4=`sharp`;var X4=`sharp-duotone`;var Y4=`chisel`;var K4=`etch`;var Q4=`graphite`;var J4=`jelly`;var Z4=`jelly-duo`;var c3=`jelly-fill`;var a3=`mosaic`;var l3=`notdog`;var e3=`notdog-duo`;var r3=`pixel`;var i3=`slab`;var n3=`slab-duo`;var s3=`slab-press`;var f3=`slab-press-duo`;var o3=`thumbprint`;var t3=`utility`;var m3=`utility-duo`;var z3=`utility-fill`;var u3=`vellum`;var p3=`whiteboard`;var v0=`Classic`;var L0=`Duotone`;var g0=`Sharp`;var h0=`Sharp Duotone`;var C0=`Chisel`;var x0=`Etch`;var S0=`Graphite`;var b0=`Jelly`;var N0=`Jelly Duo`;var y0=`Jelly Fill`;var w0=`Mosaic`;var k0=`Notdog`;var A0=`Notdog Duo`;var P0=`Pixel`;var F0=`Slab`;var T0=`Slab Duo`;var D0=`Slab Press`;var B0=`Slab Press Duo`;var H0=`Thumbprint`;var R0=`Utility`;var I0=`Utility Duo`;var E0=`Utility Fill`;var W0=`Vellum`;var U0=`Whiteboard`;var d3=[b,M2,$4,X4,Y4,K4,Q4,J4,Z4,c3,a3,l3,e3,r3,i3,n3,s3,f3,o3,t3,m3,z3,u3,p3];N2={},p(p(p(p(p(p(p(p(p(p(N2,b,v0),M2,L0),$4,g0),X4,h0),Y4,C0),K4,x0),Q4,S0),J4,b0),Z4,N0),c3,y0),p(p(p(p(p(p(p(p(p(p(N2,a3,w0),l3,k0),e3,A0),r3,P0),i3,F0),n3,T0),s3,D0),f3,B0),o3,H0),t3,R0),p(p(p(p(N2,m3,I0),z3,E0),u3,W0),p3,U0);var O0={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}};var q0={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}};var _0=/* @__PURE__ */ new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]);var G0={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}};var M3=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`];var p4={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}};var j0=[`kit`];p(p({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var K0={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}};var Q0={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}};var J0={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}};var d4={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}};var y2;var w2={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var Z0=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];y2={},p(p(p(p(p(p(p(p(p(p(y2,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),p(p(p(p(p(p(p(p(p(p(y2,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),p(p(p(p(y2,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`);p(p({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var J6={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}};var Z6={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]};var X2={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}};var v3=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,`faslr`,`faslpr`,`fasldr`,`faslpdr`,`fapr`,`fams`,`favs`,`fawsb`,`fatl`,`fans`,`fands`,`faes`,`fagt`,`fajr`,`fajfr`,`fajdr`,`facr`,`fausb`,`faudsb`,`faufsb`].concat(Z0,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]);var a8=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`];var L3=[1,2,3,4,5,6,7,8,9,10];var l8=L3.concat([11,12,13,14,15,16,17,18,19,20]);var r8=[].concat(E(Object.keys(Z6)),a8,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,w2.GROUP,w2.SWAP_OPACITY,w2.PRIMARY,w2.SECONDARY]).concat(L3.map(function(c){return``.concat(c,`x`)})).concat(l8.map(function(c){return`w-`.concat(c)}));var i8={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}};var _=`___FONT_AWESOME___`;var Y2=16;var g3=`fa`;var h3=`svg-inline--fa`;var l2=`data-fa-i2svg`;var K2=`data-fa-pseudo-element`;var n8=`data-fa-pseudo-element-pending`;var t1=`data-prefix`;var m1=`data-icon`;var M4=`fontawesome-i2svg`;var s8=`async`;var f8=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`];var C3=[`::before`,`::after`,`:before`,`:after`];var x3=(function(){try{return!0}catch(c){return!1}})();function v2(c){return new Proxy(c,{get:function(a,l){return l in a?a[l]:a[b]}})}var S3=o({},j4);S3[b]=o(o(o(o({},{"fa-duotone":`duotone`}),j4[b]),p4.kit),p4[`kit-duotone`]);var o8=v2(S3);var Q2=o({},G0);Q2[b]=o(o(o(o({},{duotone:`fad`}),Q2[b]),d4.kit),d4[`kit-duotone`]);var v4=v2(Q2);var J2=o({},X2);J2[b]=o(o({},J2[b]),J0.kit);var z1=v2(J2);var Z2=o({},J6);Z2[b]=o(o({},Z2[b]),K0.kit);v2(Z2);var t8=p0;var b3=`fa-layers-text`;var m8=d0;v2(o({},O0));var u8=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`];var q2=M0;var p8=[].concat(E(j0),E(r8));var u2=Y.FontAwesomeConfig||{};function d8(c){var e=v.querySelector(`script[`+c+`]`);if(e)return e.getAttribute(c)}function M8(c){return c===``?!0:c===`false`?!1:c===`true`?!0:c}v&&typeof v.querySelector==`function`&&(L4=[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]],L4.forEach(function(c){var e=B2(c,2),a=e[0],l=e[1],r=M8(d8(a));r!=null&&(u2[l]=r)}));var L4;var N3={styleDefault:`solid`,familyDefault:b,cssPrefix:g3,replacementClass:h3,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};u2.familyPrefix&&(u2.cssPrefix=u2.familyPrefix);var f2=o(o({},N3),u2);f2.autoReplaceSvg||(f2.observeMutations=!1);var u={};Object.keys(N3).forEach(function(c){Object.defineProperty(u,c,{enumerable:!0,set:function(a){f2[c]=a,p2.forEach(function(l){return l(u)})},get:function(){return f2[c]}})});Object.defineProperty(u,"familyPrefix",{enumerable:!0,set:function(e){f2.cssPrefix=e,p2.forEach(function(a){return a(u)})},get:function(){return f2.cssPrefix}});Y.FontAwesomeConfig=u;var p2=[];function v8(c){return p2.push(c),function(){p2.splice(p2.indexOf(c),1)}}var X=Y2;var U={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function L8(c){if(!(!c||!j)){var e=v.createElement(`style`);e.setAttribute(`type`,`text/css`),e.innerHTML=c;for(var a=v.head.childNodes,l=null,r=a.length-1;r>-1;r--){var i=a[r],n=(i.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(n)>-1&&(l=i)}return v.head.insertBefore(e,l),c}}var g8=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function g4(){for(var c=12,e=``;c-->0;)e+=g8[Math.random()*62|0];return e}function o2(c){for(var e=[],a=(c||[]).length>>>0;a--;)e[a]=c[a];return e}function u1(c){return c.classList?o2(c.classList):(c.getAttribute(`class`)||``).split(` `).filter(function(e){return e})}function y3(c){return``.concat(c).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function h8(c){return Object.keys(c||{}).reduce(function(e,a){return e+``.concat(a,`="`).concat(y3(c[a]),`" `)},``).trim()}function H2(c){return Object.keys(c||{}).reduce(function(e,a){return e+``.concat(a,`: `).concat(c[a].trim(),`;`)},``)}function p1(c){return c.size!==U.size||c.x!==U.x||c.y!==U.y||c.rotate!==U.rotate||c.flipX||c.flipY}function C8(c){var e=c.transform,a=c.containerWidth,l=c.iconWidth,r={transform:`translate(`.concat(a/2,` 256)`)},i=`translate(`.concat(e.x*32,`, `).concat(e.y*32,`) `),n=`scale(`.concat(e.size/16*(e.flipX?-1:1),`, `).concat(e.size/16*(e.flipY?-1:1),`) `),s=`rotate(`.concat(e.rotate,` 0 0)`);return{outer:r,inner:{transform:``.concat(i,` `).concat(n,` `).concat(s)},path:{transform:`translate(`.concat(l/2*-1,` -256)`)}}}function x8(c){var e=c.transform,a=c.width,l=a===void 0?Y2:a,r=c.height,i=r===void 0?Y2:r,n=c.startCentered,s=n===void 0?!1:n,f=``;return s&&G4?f+=`translate(`.concat(e.x/X-l/2,`em, `).concat(e.y/X-i/2,`em) `):s?f+=`translate(calc(-50% + `.concat(e.x/X,`em), calc(-50% + `).concat(e.y/X,`em)) `):f+=`translate(`.concat(e.x/X,`em, `).concat(e.y/X,`em) `),f+=`scale(`.concat(e.size/X*(e.flipX?-1:1),`, `).concat(e.size/X*(e.flipY?-1:1),`) `),f+=`rotate(`.concat(e.rotate,`deg) `),f}var S8=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function w3(){var c=g3,e=h3,a=u.cssPrefix,l=u.replacementClass,r=S8;if(a!==c||l!==e){var i=new RegExp(`\\.`.concat(c,`\\-`),`g`),n=new RegExp(`\\--`.concat(c,`\\-`),`g`),s=new RegExp(`\\.`.concat(e),`g`);r=r.replace(i,`.`.concat(a,`-`)).replace(n,`--`.concat(a,`-`)).replace(s,`.`.concat(l))}return r}var h4=!1;function _2(){u.autoAddCss&&!h4&&(L8(w3()),h4=!0)}var b8={mixout:function(){return{dom:{css:w3,insertCss:_2}}},hooks:function(){return{beforeDOMElementCreation:function(){_2()},beforeI2svg:function(){_2()}}}};var G=Y||{};G[_]||(G[_]={});G[_].styles||(G[_].styles={});G[_].hooks||(G[_].hooks={});G[_].shims||(G[_].shims=[]);var I=G[_];var k3=[];var A3=function(){v.removeEventListener(`DOMContentLoaded`,A3),T2=1,k3.map(function(e){return e()})};var T2=!1;j&&(T2=(v.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(v.readyState),T2||v.addEventListener(`DOMContentLoaded`,A3));function N8(c){j&&(T2?setTimeout(c,0):k3.push(c))}function L2(c){var e=c.tag,a=c.attributes,l=a===void 0?{}:a,r=c.children,i=r===void 0?[]:r;return typeof c==`string`?y3(c):`<`.concat(e,` `).concat(h8(l),`>`).concat(i.map(L2).join(``),`</`).concat(e,`>`)}function C4(c,e,a){if(c&&c[e]&&c[e][a])return{prefix:e,iconName:a,icon:c[e][a]}}var y8=function(e,a){return function(l,r,i,n){return e.call(a,l,r,i,n)}};var G2=function(e,a,l,r){var i=Object.keys(e),n=i.length,s=r!==void 0?y8(a,r):a,f,t,z;for(l===void 0?(f=1,z=e[i[0]]):(f=0,z=l);f<n;f++)t=i[f],z=s(z,e[t],t,e);return z};function P3(c){return E(c).length!==1?null:c.codePointAt(0).toString(16)}function x4(c){return Object.keys(c).reduce(function(e,a){var l=c[a];return!!l.icon?e[l.iconName]=l.icon:e[a]=l,e},{})}function c1(c,e){var l=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,r=l===void 0?!1:l,i=x4(e);typeof I.hooks.addPack==`function`&&!r?I.hooks.addPack(c,x4(e)):I.styles[c]=o(o({},I.styles[c]||{}),i),c===`fas`&&c1(`fa`,e)}var d2=I.styles;var w8=I.shims;var F3=Object.keys(z1);var k8=F3.reduce(function(c,e){return c[e]=Object.keys(z1[e]),c},{});var d1=null;var T3={};var D3={};var B3={};var H3={};var R3={};function A8(c){return~p8.indexOf(c)}function P8(c,e){var a=e.split(`-`),l=a[0],r=a.slice(1).join(`-`);return l===c&&r!==``&&!A8(r)?r:null}var I3=function(){var e=function(i){return G2(d2,function(n,s,f){return n[f]=G2(s,i,{}),n},{})};T3=e(function(r,i,n){if(i[3]&&(r[i[3]]=n),i[2])i[2].filter(function(f){return typeof f==`number`}).forEach(function(f){r[f.toString(16)]=n});return r}),D3=e(function(r,i,n){if(r[n]=n,i[2])i[2].filter(function(f){return typeof f==`string`}).forEach(function(f){r[f]=n});return r}),R3=e(function(r,i,n){var s=i[2];return r[n]=n,s.forEach(function(f){r[f]=n}),r});var a=`far`in d2||u.autoFetchSvg,l=G2(w8,function(r,i){var n=i[0],s=i[1],f=i[2];return s===`far`&&!a&&(s=`fas`),typeof n==`string`&&(r.names[n]={prefix:s,iconName:f}),typeof n==`number`&&(r.unicodes[n.toString(16)]={prefix:s,iconName:f}),r},{names:{},unicodes:{}});B3=l.names,H3=l.unicodes,d1=R2(u.styleDefault,{family:u.familyDefault})};v8(function(c){d1=R2(c.styleDefault,{family:u.familyDefault})});I3();function M1(c,e){return(T3[c]||{})[e]}function F8(c,e){return(D3[c]||{})[e]}function a2(c,e){return(R3[c]||{})[e]}function E3(c){return B3[c]||{prefix:null,iconName:null}}function T8(c){var e=H3[c],a=M1(`fas`,c);return e||(a?{prefix:`fas`,iconName:a}:null)||{prefix:null,iconName:null}}function K(){return d1}var W3=function(){return{prefix:null,iconName:null,rest:[]}};function D8(c){var e=b,a=F3.reduce(function(l,r){return l[r]=``.concat(u.cssPrefix,`-`).concat(r),l},{});return d3.forEach(function(l){(c.includes(a[l])||c.some(function(r){return k8[l].includes(r)}))&&(e=l)}),e}function R2(c){var a=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,l=a===void 0?b:a,r=o8[l][c];if(l===M2&&!c)return`fad`;var i=v4[l][c]||v4[l][r],n=c in I.styles?c:null;return i||n||null}function B8(c){var e=[],a=null;return c.forEach(function(l){var r=P8(u.cssPrefix,l);r?a=r:l&&e.push(l)}),{iconName:a,rest:e}}function S4(c){return c.sort().filter(function(e,a,l){return l.indexOf(e)===a})}var b4=v3.concat(M3);function I2(c){var a=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,l=a===void 0?!1:a,r=null,i=S4(c.filter(function(d){return b4.includes(d)})),n=S4(c.filter(function(d){return!b4.includes(d)})),t=B2(i.filter(function(d){return r=d,!V4.includes(d)}),1)[0],z=t===void 0?null:t,m=D8(i),M=o(o({},B8(n)),{},{prefix:R2(z,{family:m})});return o(o(o({},M),E8({values:c,family:m,styles:d2,config:u,canonical:M,givenPrefix:r})),H8(l,r,M))}function H8(c,e,a){var l=a.prefix,r=a.iconName;if(c||!l||!r)return{prefix:l,iconName:r};var i=e===`fa`?E3(r):{},n=a2(l,r);return r=i.iconName||n||r,l=i.prefix||l,l===`far`&&!d2.far&&d2.fas&&!u.autoFetchSvg&&(l=`fas`),{prefix:l,iconName:r}}var R8=d3.filter(function(c){return c!==b||c!==M2});var I8=Object.keys(X2).filter(function(c){return c!==b}).map(function(c){return Object.keys(X2[c])}).flat();function E8(c){var e=c.values,a=c.family,l=c.canonical,r=c.givenPrefix,i=r===void 0?``:r,n=c.styles,s=n===void 0?{}:n,f=c.config,t=f===void 0?{}:f,z=a===M2,m=e.includes(`fa-duotone`)||e.includes(`fad`),M=t.familyDefault===`duotone`,d=l.prefix===`fad`||l.prefix===`fa-duotone`;if(!z&&(m||M||d)&&(l.prefix=`fad`),(e.includes(`fa-brands`)||e.includes(`fab`))&&(l.prefix=`fab`),!l.prefix&&R8.includes(a)){if(Object.keys(s).find(function(N){return I8.includes(N)})||t.autoFetchSvg)l.prefix=_0.get(a).defaultShortPrefixId,l.iconName=a2(l.prefix,l.iconName)||l.iconName}return(l.prefix===`fa`||i===`fa`)&&(l.prefix=K()||`fas`),l}var W8=(function(){function c(){n0(this,c),this.definitions={}}return s0(c,[{key:`add`,value:function(){for(var a=this,l=arguments.length,r=new Array(l),i=0;i<l;i++)r[i]=arguments[i];var n=r.reduce(this._pullDefinitions,{});Object.keys(n).forEach(function(s){a.definitions[s]=o(o({},a.definitions[s]||{}),n[s]),c1(s,n[s]);var f=z1[b][s];f&&c1(f,n[s]),I3()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(a,l){var r=l.prefix&&l.iconName&&l.icon?{0:l}:l;return Object.keys(r).map(function(i){var n=r[i],s=n.prefix,f=n.iconName,t=n.icon,z=t[2];a[s]||(a[s]={}),z.length>0&&z.forEach(function(m){typeof m==`string`&&(a[s][m]=t)}),a[s][f]=t}),a}}])})();var N4=[];var n2={};var s2={};var U8=Object.keys(s2);function O8(c,e){var a=e.mixoutsTo;return N4=c,n2={},Object.keys(s2).forEach(function(l){U8.indexOf(l)===-1&&delete s2[l]}),N4.forEach(function(l){var r=l.mixout?l.mixout():{};if(Object.keys(r).forEach(function(n){typeof r[n]==`function`&&(a[n]=r[n]),F2(r[n])===`object`&&Object.keys(r[n]).forEach(function(s){a[n]||(a[n]={}),a[n][s]=r[n][s]})}),l.hooks){var i=l.hooks();Object.keys(i).forEach(function(n){n2[n]||(n2[n]=[]),n2[n].push(i[n])})}l.provides&&l.provides(s2)}),a}function a1(c,e){for(var a=arguments.length,l=new Array(a>2?a-2:0),r=2;r<a;r++)l[r-2]=arguments[r];return(n2[c]||[]).forEach(function(n){e=n.apply(null,[e].concat(l))}),e}function e2(c){for(var e=arguments.length,a=new Array(e>1?e-1:0),l=1;l<e;l++)a[l-1]=arguments[l];(n2[c]||[]).forEach(function(i){i.apply(null,a)})}function Q(){var c=arguments[0],e=Array.prototype.slice.call(arguments,1);return s2[c]?s2[c].apply(null,e):void 0}function l1(c){c.prefix===`fa`&&(c.prefix=`fas`);var e=c.iconName,a=c.prefix||K();if(e)return e=a2(a,e)||e,C4(U3.definitions,a,e)||C4(I.styles,a,e)}var U3=new W8;var q8=function(){u.autoReplaceSvg=!1,u.observeMutations=!1,e2(`noAuto`)};var P={noAuto:q8,config:u,dom:{i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return j?(e2(`beforeI2svg`,e),Q(`pseudoElements2svg`,e),Q(`i2svg`,e)):Promise.reject(/* @__PURE__ */ new Error(`Operation requires a DOM of some kind.`))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.autoReplaceSvgRoot;u.autoReplaceSvg===!1&&(u.autoReplaceSvg=!0),u.observeMutations=!0,N8(function(){j8({autoReplaceSvgRoot:a}),e2(`watch`,e)})}},parse:{icon:function(e){if(e===null)return null;if(F2(e)===`object`&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:a2(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var a=e[1].indexOf(`fa-`)===0?e[1].slice(3):e[1],l=R2(e[0]);return{prefix:l,iconName:a2(l,a)||a}}if(typeof e==`string`&&(e.indexOf(``.concat(u.cssPrefix,`-`))>-1||e.match(t8))){var r=I2(e.split(` `),{skipLookups:!0});return{prefix:r.prefix||K(),iconName:a2(r.prefix,r.iconName)||r.iconName}}if(typeof e==`string`){var i=K();return{prefix:i,iconName:a2(i,e)||e}}}},library:U3,findIconDefinition:l1,toHtml:L2};var j8=function(){var a=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,l=a===void 0?v:a;(Object.keys(I.styles).length>0||u.autoFetchSvg)&&j&&u.autoReplaceSvg&&P.dom.i2svg({node:l})};function E2(c,e){return Object.defineProperty(c,"abstract",{get:e}),Object.defineProperty(c,"html",{get:function(){return c.abstract.map(function(l){return L2(l)})}}),Object.defineProperty(c,"node",{get:function(){if(j){var l=v.createElement(`div`);return l.innerHTML=c.html,l.children}}}),c}function V8(c){var e=c.children,a=c.main,l=c.mask,r=c.attributes,i=c.styles,n=c.transform;if(p1(n)&&a.found&&!l.found){var t={x:a.width/a.height/2,y:.5};r.style=H2(o(o({},i),{},{"transform-origin":``.concat(t.x+n.x/16,`em `).concat(t.y+n.y/16,`em`)}))}return[{tag:`svg`,attributes:r,children:e}]}function $8(c){var e=c.prefix,a=c.iconName,l=c.children,r=c.attributes,i=c.symbol,n=i===!0?``.concat(e,`-`).concat(u.cssPrefix,`-`).concat(a):i;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:o(o({},r),{},{id:n}),children:l}]}]}function X8(c){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(a){return a in c})}function v1(c){var e=c.icons,a=e.main,l=e.mask,r=c.prefix,i=c.iconName,n=c.transform,s=c.symbol,f=c.maskId,t=c.extra,z=c.watchable,m=z===void 0?!1:z,M=l.found?l:a,d=M.width,h=M.height,L=[u.replacementClass,i?``.concat(u.cssPrefix,`-`).concat(i):``].filter(function(O){return t.classes.indexOf(O)===-1}).filter(function(O){return O!==``||!!O}).concat(t.classes).join(` `),N={children:[],attributes:o(o({},t.attributes),{},{"data-prefix":r,"data-icon":i,class:L,role:t.attributes.role||`img`,viewBox:`0 0 `.concat(d,` `).concat(h)})};!X8(t.attributes)&&!t.attributes[`aria-hidden`]&&(N.attributes[`aria-hidden`]=`true`),m&&(N.attributes[l2]=``);var x=o(o({},N),{},{prefix:r,iconName:i,main:a,mask:l,maskId:f,transform:n,symbol:s,styles:o({},t.styles)}),w=l.found&&a.found?Q(`generateAbstractMask`,x)||{children:[],attributes:{}}:Q(`generateAbstractIcon`,x)||{children:[],attributes:{}},B=w.children,r2=w.attributes;return x.children=B,x.attributes=r2,s?$8(x):V8(x)}function y4(c){var e=c.content,a=c.width,l=c.height,r=c.transform,i=c.extra,n=c.watchable,s=n===void 0?!1:n,f=o(o({},i.attributes),{},{class:i.classes.join(` `)});s&&(f[l2]=``);var t=o({},i.styles);p1(r)&&(t.transform=x8({transform:r,startCentered:!0,width:a,height:l}),t[`-webkit-transform`]=t.transform);var z=H2(t);z.length>0&&(f.style=z);var m=[];return m.push({tag:`span`,attributes:f,children:[e]}),m}function Y8(c){var e=c.content,a=c.extra,l=o(o({},a.attributes),{},{class:a.classes.join(` `)}),r=H2(a.styles);r.length>0&&(l.style=r);var i=[];return i.push({tag:`span`,attributes:l,children:[e]}),i}var j2=I.styles;function e1(c){var e=c[0],a=c[1],i=B2(c.slice(4),1)[0],n=null;return Array.isArray(i)?n={tag:`g`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(q2.GROUP)},children:[{tag:`path`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(q2.SECONDARY),fill:`currentColor`,d:i[0]}},{tag:`path`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(q2.PRIMARY),fill:`currentColor`,d:i[1]}}]}:n={tag:`path`,attributes:{fill:`currentColor`,d:i}},{found:!0,width:e,height:a,icon:n}}var K8={found:!1,width:512,height:512};function Q8(c,e){!x3&&!u.showMissingIcons&&c&&console.error(`Icon with name "`.concat(c,`" and prefix "`).concat(e,`" is missing.`))}function r1(c,e){var a=e;return e===`fa`&&u.styleDefault!==null&&(e=K()),new Promise(function(l,r){if(a===`fa`){var i=E3(c)||{};c=i.iconName||c,e=i.prefix||e}if(c&&e&&j2[e]&&j2[e][c]){var n=j2[e][c];return l(e1(n))}Q8(c,e),l(o(o({},K8),{},{icon:u.showMissingIcons&&c?Q(`missingIconAbstract`)||{}:{}}))})}var w4=function(){};var i1=u.measurePerformance&&b2&&b2.mark&&b2.measure?b2:{mark:w4,measure:w4};var z2=`FA "7.3.1"`;var J8=function(e){return i1.mark(``.concat(z2,` `).concat(e,` begins`)),function(){return O3(e)}};var O3=function(e){i1.mark(``.concat(z2,` `).concat(e,` ends`)),i1.measure(``.concat(z2,` `).concat(e),``.concat(z2,` `).concat(e,` begins`),``.concat(z2,` `).concat(e,` ends`))};var L1={begin:J8,end:O3};var A2=function(){};function k4(c){return typeof(c.getAttribute?c.getAttribute(l2):null)==`string`}function Z8(c){var e=c.getAttribute?c.getAttribute(t1):null,a=c.getAttribute?c.getAttribute(m1):null;return e&&a}function c5(c){return c&&c.classList&&c.classList.contains&&c.classList.contains(u.replacementClass)}function a5(){if(u.autoReplaceSvg===!0)return P2.replace;return P2[u.autoReplaceSvg]||P2.replace}function l5(c){return v.createElementNS(`http://www.w3.org/2000/svg`,c)}function e5(c){return v.createElement(c)}function q3(c){var a=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,l=a===void 0?c.tag===`svg`?l5:e5:a;if(typeof c==`string`)return v.createTextNode(c);var r=l(c.tag);Object.keys(c.attributes||[]).forEach(function(n){r.setAttribute(n,c.attributes[n])});return(c.children||[]).forEach(function(n){r.appendChild(q3(n,{ceFn:l}))}),r}function r5(c){var e=` `.concat(c.outerHTML,` `);return e=``.concat(e,`Font Awesome fontawesome.com `),e}var P2={replace:function(e){var a=e[0];if(a.parentNode)if(e[1].forEach(function(r){a.parentNode.insertBefore(q3(r),a)}),a.getAttribute(l2)===null&&u.keepOriginalSource){var l=v.createComment(r5(a));a.parentNode.replaceChild(l,a)}else a.remove()},nest:function(e){var a=e[0],l=e[1];if(~u1(a).indexOf(u.replacementClass))return P2.replace(e);var r=new RegExp(``.concat(u.cssPrefix,`-.*`));if(delete l[0].attributes.id,l[0].attributes.class){var i=l[0].attributes.class.split(` `).reduce(function(s,f){return f===u.replacementClass||f.match(r)?s.toSvg.push(f):s.toNode.push(f),s},{toNode:[],toSvg:[]});l[0].attributes.class=i.toSvg.join(` `),i.toNode.length===0?a.removeAttribute(`class`):a.setAttribute(`class`,i.toNode.join(` `))}var n=l.map(function(s){return L2(s)}).join(`
`);a.setAttribute(l2,``),a.innerHTML=n}};function A4(c){c()}function _3(c,e){var a=typeof e==`function`?e:A2;if(c.length===0)a();else{var l=A4;u.mutateApproach===s8&&(l=Y.requestAnimationFrame||A4),l(function(){var r=a5(),i=L1.begin(`mutate`);c.map(r),i(),a()})}}var g1=!1;function G3(){g1=!0}function n1(){g1=!1}var D2=null;function P4(c){if(u4&&u.observeMutations){var e=c.treeCallback,a=e===void 0?A2:e,l=c.nodeCallback,r=l===void 0?A2:l,i=c.pseudoElementsCallback,n=i===void 0?A2:i,s=c.observeMutationsRoot,f=s===void 0?v:s;D2=new u4(function(t){if(!g1){var z=K();o2(t).forEach(function(m){if(m.type===`childList`&&m.addedNodes.length>0&&!k4(m.addedNodes[0])&&(u.searchPseudoElements&&n(m.target),a(m.target)),m.type===`attributes`&&m.target.parentNode&&u.searchPseudoElements&&n([m.target],!0),m.type===`attributes`&&k4(m.target)&&~u8.indexOf(m.attributeName))if(m.attributeName===`class`&&Z8(m.target)){var M=I2(u1(m.target)),d=M.prefix,h=M.iconName;m.target.setAttribute(t1,d||z),h&&m.target.setAttribute(m1,h)}else c5(m.target)&&r(m.target)})}}),j&&D2.observe(f,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function i5(){D2&&D2.disconnect()}function n5(c){var e=c.getAttribute(`style`),a=[];return e&&(a=e.split(`;`).reduce(function(l,r){var i=r.split(`:`),n=i[0],s=i.slice(1);return n&&s.length>0&&(l[n]=s.join(`:`).trim()),l},{})),a}function s5(c){var e=c.getAttribute(`data-prefix`),a=c.getAttribute(`data-icon`),l=c.innerText!==void 0?c.innerText.trim():``,r=I2(u1(c));return r.prefix||(r.prefix=K()),e&&a&&(r.prefix=e,r.iconName=a),r.iconName&&r.prefix||(r.prefix&&l.length>0&&(r.iconName=F8(r.prefix,c.innerText)||M1(r.prefix,P3(c.innerText))),!r.iconName&&u.autoFetchSvg&&c.firstChild&&c.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=c.firstChild.data)),r}function f5(c){return o2(c.attributes).reduce(function(a,l){return a.name!==`class`&&a.name!==`style`&&(a[l.name]=l.value),a},{})}function o5(){return{iconName:null,prefix:null,transform:U,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function F4(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},a=s5(c),l=a.iconName,r=a.prefix,i=a.rest,n=f5(c),s=a1(`parseNodeAttributes`,{},c);return o({iconName:l,prefix:r,transform:U,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:e.styleParser?n5(c):[],attributes:n}},s)}var t5=I.styles;function j3(c){var e=u.autoReplaceSvg===`nest`?F4(c,{styleParser:!1}):F4(c);return~e.extra.classes.indexOf(b3)?Q(`generateLayersText`,c,e):Q(`generateSvgReplacementMutation`,c,e)}function m5(){return[].concat(E(M3),E(v3))}function T4(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!j)return Promise.resolve();var a=v.documentElement.classList,l=function(m){return a.add(``.concat(M4,`-`).concat(m))},r=function(m){return a.remove(``.concat(M4,`-`).concat(m))},i=u.autoFetchSvg?m5():V4.concat(Object.keys(t5));i.includes(`fa`)||i.push(`fa`);var n=[`.`.concat(b3,`:not([`).concat(l2,`])`)].concat(i.map(function(z){return`.`.concat(z,`:not([`).concat(l2,`])`)})).join(`, `);if(n.length===0)return Promise.resolve();var s=[];try{s=o2(c.querySelectorAll(n))}catch(z){}if(s.length>0)l(`pending`),r(`complete`);else return Promise.resolve();var f=L1.begin(`onTree`),t=s.reduce(function(z,m){try{var M=j3(m);M&&z.push(M)}catch(d){x3||d.name===`MissingIcon`&&console.error(d)}return z},[]);return new Promise(function(z,m){Promise.all(t).then(function(M){_3(M,function(){l(`active`),l(`complete`),r(`pending`),typeof e==`function`&&e(),f(),z()})}).catch(function(M){f(),m(M)})})}function z5(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;j3(c).then(function(a){a&&_3([a],e)})}function u5(c){return function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=(e||{}).icon?e:l1(e||{}),r=a.mask;return r&&(r=(r||{}).icon?r:l1(r||{})),c(l,o(o({},a),{},{mask:r}))}}var p5=function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=a.transform,r=l===void 0?U:l,i=a.symbol,n=i===void 0?!1:i,s=a.mask,f=s===void 0?null:s,t=a.maskId,z=t===void 0?null:t,m=a.classes,M=m===void 0?[]:m,d=a.attributes,h=d===void 0?{}:d,L=a.styles,N=L===void 0?{}:L;if(e){var x=e.prefix,w=e.iconName,B=e.icon;return E2(o({type:`icon`},e),function(){return e2(`beforeDOMElementCreation`,{iconDefinition:e,params:a}),v1({icons:{main:e1(B),mask:f?e1(f.icon):{found:!1,width:null,height:null,icon:{}}},prefix:x,iconName:w,transform:o(o({},U),r),symbol:n,maskId:z,extra:{attributes:h,styles:N,classes:M}})})}};var d5={mixout:function(){return{icon:u5(p5)}},hooks:function(){return{mutationObserverCallbacks:function(a){return a.treeCallback=T4,a.nodeCallback=z5,a}}},provides:function(e){e.i2svg=function(a){var l=a.node,r=l===void 0?v:l,i=a.callback;return T4(r,i===void 0?function(){}:i)},e.generateSvgReplacementMutation=function(a,l){var r=l.iconName,i=l.prefix,n=l.transform,s=l.symbol,f=l.mask,t=l.maskId,z=l.extra;return new Promise(function(m,M){Promise.all([r1(r,i),f.iconName?r1(f.iconName,f.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(d){var h=B2(d,2),L=h[0],N=h[1];m([a,v1({icons:{main:L,mask:N},prefix:i,iconName:r,transform:n,symbol:s,maskId:t,extra:z,watchable:!0})])}).catch(M)})},e.generateAbstractIcon=function(a){var l=a.children,r=a.attributes,i=a.main,n=a.transform,s=a.styles,f=H2(s);f.length>0&&(r.style=f);var t;return p1(n)&&(t=Q(`generateAbstractTransformGrouping`,{main:i,transform:n,containerWidth:i.width,iconWidth:i.width})),l.push(t||i.icon),{children:l,attributes:r}}}};var M5={mixout:function(){return{layer:function(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=l.classes,i=r===void 0?[]:r;return E2({type:`layer`},function(){e2(`beforeDOMElementCreation`,{assembler:a,params:l});var n=[];return a(function(s){Array.isArray(s)?s.map(function(f){n=n.concat(f.abstract)}):n=n.concat(s.abstract)}),[{tag:`span`,attributes:{class:[``.concat(u.cssPrefix,`-layers`)].concat(E(i)).join(` `)},children:n}]})}}}};var v5={mixout:function(){return{counter:function(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=l.title,i=r===void 0?null:r,n=l.classes,s=n===void 0?[]:n,f=l.attributes,t=f===void 0?{}:f,z=l.styles,m=z===void 0?{}:z;return E2({type:`counter`,content:a},function(){return e2(`beforeDOMElementCreation`,{content:a,params:l}),Y8({content:a.toString(),title:i,extra:{attributes:t,styles:m,classes:[``.concat(u.cssPrefix,`-layers-counter`)].concat(E(s))}})})}}}};var L5={mixout:function(){return{text:function(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=l.transform,i=r===void 0?U:r,n=l.classes,s=n===void 0?[]:n,f=l.attributes,t=f===void 0?{}:f,z=l.styles,m=z===void 0?{}:z;return E2({type:`text`,content:a},function(){return e2(`beforeDOMElementCreation`,{content:a,params:l}),y4({content:a,transform:o(o({},U),i),extra:{attributes:t,styles:m,classes:[``.concat(u.cssPrefix,`-layers-text`)].concat(E(s))}})})}}},provides:function(e){e.generateLayersText=function(a,l){var r=l.transform,i=l.extra,n=null,s=null;if(G4){var f=parseInt(getComputedStyle(a).fontSize,10),t=a.getBoundingClientRect();n=t.width/f,s=t.height/f}return Promise.resolve([a,y4({content:a.innerHTML,width:n,height:s,transform:r,extra:i,watchable:!0})])}}};var V3=new RegExp(`"`,`ug`);var D4=[1105920,1112319];var B4=o(o(o(o({},{FontAwesome:{normal:`fas`,400:`fas`}}),q0),i8),Q0);var s1=Object.keys(B4).reduce(function(c,e){return c[e.toLowerCase()]=B4[e],c},{});var g5=Object.keys(s1).reduce(function(c,e){var a=s1[e];return c[e]=a[900]||E(Object.entries(a))[0][1],c},{});function h5(c){return P3(E(c.replace(V3,``))[0]||``)}function C5(c){var e=c.getPropertyValue(`font-feature-settings`).includes(`ss01`),l=c.getPropertyValue(`content`).replace(V3,``),r=l.codePointAt(0),i=r>=D4[0]&&r<=D4[1],n=l.length===2?l[0]===l[1]:!1;return i||n||e}function x5(c,e){var a=c.replace(/^['"]|['"]$/g,``).toLowerCase(),l=parseInt(e),r=isNaN(l)?`normal`:l;return(s1[a]||{})[r]||g5[a]}function H4(c,e){var a=``.concat(n8).concat(e.replace(`:`,`-`));return new Promise(function(l,r){if(c.getAttribute(a)!==null)return l();var n=o2(c.children).filter(function(W2){return W2.getAttribute(K2)===e})[0],s=Y.getComputedStyle(c,e),f=s.getPropertyValue(`font-family`),t=f.match(m8),z=s.getPropertyValue(`font-weight`),m=s.getPropertyValue(`content`);if(n&&!t)return c.removeChild(n),l();if(t&&m!==`none`&&m!==``){var M=s.getPropertyValue(`content`),d=x5(f,z),h=h5(M),L=t[0].startsWith(`FontAwesome`),N=C5(s),x=M1(d,h),w=x;if(L){var B=T8(h);B.iconName&&B.prefix&&(x=B.iconName,d=B.prefix)}if(x&&!N&&(!n||n.getAttribute(t1)!==d||n.getAttribute(m1)!==w)){c.setAttribute(a,w),n&&c.removeChild(n);var r2=o5(),O=r2.extra;O.attributes[K2]=e,r1(x,d).then(function(W2){var l0=v1(o(o({},r2),{},{icons:{main:W2,mask:W3()},prefix:d,iconName:w,extra:O,watchable:!0})),U2=v.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e===`::before`?c.insertBefore(U2,c.firstChild):c.appendChild(U2),U2.outerHTML=l0.map(function(e0){return L2(e0)}).join(`
`),c.removeAttribute(a),l()}).catch(r)}else l()}else l()})}function S5(c){return Promise.all([H4(c,`::before`),H4(c,`::after`)])}function b5(c){return c.parentNode!==document.head&&!~f8.indexOf(c.tagName.toUpperCase())&&!c.getAttribute(K2)&&(!c.parentNode||c.parentNode.tagName!==`svg`)}var N5=function(e){return!!e&&C3.some(function(a){return e.includes(a)})};var y5=function(e){if(!e)return[];var a=/* @__PURE__ */ new Set,l=e.split(/,(?![^()]*\))/).map(function(f){return f.trim()});l=l.flatMap(function(f){return f.includes(`(`)?f:f.split(`,`).map(function(t){return t.trim()})});var r=k2(l),i;try{for(r.s();!(i=r.n()).done;){var n=i.value;if(N5(n)){var s=C3.reduce(function(f,t){return f.replace(t,``)},n);s!==``&&s!==`*`&&a.add(s)}}}catch(f){r.e(f)}finally{r.f()}return a};function R4(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(j){var a;if(e)a=c;else if(u.searchPseudoElementsFullScan)a=c.querySelectorAll(`*`);else{var l=/* @__PURE__ */ new Set,r=k2(document.styleSheets),i;try{for(r.s();!(i=r.n()).done;){var n=i.value;try{var s=k2(n.cssRules),f;try{for(s.s();!(f=s.n()).done;){var t=f.value,m=k2(y5(t.selectorText)),M;try{for(m.s();!(M=m.n()).done;){var d=M.value;l.add(d)}}catch(L){m.e(L)}finally{m.f()}}}catch(L){s.e(L)}finally{s.f()}}catch(L){u.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: `.concat(n.href,` (`).concat(L.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(L){r.e(L)}finally{r.f()}if(!l.size)return;var h=Array.from(l).join(`, `);try{a=c.querySelectorAll(h)}catch(L){}}return new Promise(function(L,N){var x=o2(a).filter(b5).map(S5),w=L1.begin(`searchPseudoElements`);G3(),Promise.all(x).then(function(){w(),n1(),L()}).catch(function(){w(),n1(),N()})})}}var w5={hooks:function(){return{mutationObserverCallbacks:function(a){return a.pseudoElementsCallback=R4,a}}},provides:function(e){e.pseudoElements2svg=function(a){var l=a.node,r=l===void 0?v:l;u.searchPseudoElements&&R4(r)}}};var I4=!1;var k5={mixout:function(){return{dom:{unwatch:function(){G3(),I4=!0}}}},hooks:function(){return{bootstrap:function(){P4(a1(`mutationObserverCallbacks`,{}))},noAuto:function(){i5()},watch:function(a){var l=a.observeMutationsRoot;I4?n1():P4(a1(`mutationObserverCallbacks`,{observeMutationsRoot:l}))}}}};var E4=function(e){return e.toLowerCase().split(` `).reduce(function(l,r){var i=r.toLowerCase().split(`-`),n=i[0],s=i.slice(1).join(`-`);if(n&&s===`h`)return l.flipX=!0,l;if(n&&s===`v`)return l.flipY=!0,l;if(s=parseFloat(s),isNaN(s))return l;switch(n){case`grow`:l.size=l.size+s;break;case`shrink`:l.size=l.size-s;break;case`left`:l.x=l.x-s;break;case`right`:l.x=l.x+s;break;case`up`:l.y=l.y-s;break;case`down`:l.y=l.y+s;break;case`rotate`:l.rotate=l.rotate+s}return l},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})};var A5={mixout:function(){return{parse:{transform:function(a){return E4(a)}}}},hooks:function(){return{parseNodeAttributes:function(a,l){var r=l.getAttribute(`data-fa-transform`);return r&&(a.transform=E4(r)),a}}},provides:function(e){e.generateAbstractTransformGrouping=function(a){var l=a.main,r=a.transform,i=a.containerWidth,n=a.iconWidth,s={transform:`translate(`.concat(i/2,` 256)`)},f=`translate(`.concat(r.x*32,`, `).concat(r.y*32,`) `),t=`scale(`.concat(r.size/16*(r.flipX?-1:1),`, `).concat(r.size/16*(r.flipY?-1:1),`) `),z=`rotate(`.concat(r.rotate,` 0 0)`),d={outer:s,inner:{transform:``.concat(f,` `).concat(t,` `).concat(z)},path:{transform:`translate(`.concat(n/2*-1,` -256)`)}};return{tag:`g`,attributes:o({},d.outer),children:[{tag:`g`,attributes:o({},d.inner),children:[{tag:l.icon.tag,children:l.icon.children,attributes:o(o({},l.icon.attributes),d.path)}]}]}}}};var V2={x:0,y:0,width:`100%`,height:`100%`};function W4(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return c.attributes&&(c.attributes.fill||e)&&(c.attributes.fill=`black`),c}function P5(c){return c.tag===`g`?c.children:[c]}O8([b8,d5,M5,v5,L5,w5,k5,A5,{hooks:function(){return{parseNodeAttributes:function(a,l){var r=l.getAttribute(`data-fa-mask`),i=r?I2(r.split(` `).map(function(n){return n.trim()})):W3();return i.prefix||(i.prefix=K()),a.mask=i,a.maskId=l.getAttribute(`data-fa-mask-id`),a}}},provides:function(e){e.generateAbstractMask=function(a){var l=a.children,r=a.attributes,i=a.main,n=a.mask,s=a.maskId,f=a.transform,t=i.width,z=i.icon,m=n.width,M=n.icon,d=C8({transform:f,containerWidth:m,iconWidth:t}),h={tag:`rect`,attributes:o(o({},V2),{},{fill:`white`})},L=z.children?{children:z.children.map(W4)}:{},N={tag:`g`,attributes:o({},d.inner),children:[W4(o({tag:z.tag,attributes:o(o({},z.attributes),d.path)},L))]},x={tag:`g`,attributes:o({},d.outer),children:[N]},w=`mask-`.concat(s||g4()),B=`clip-`.concat(s||g4()),r2={tag:`mask`,attributes:o(o({},V2),{},{id:w,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[h,x]},O={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:B},children:P5(M)},r2]};return l.push(O,{tag:`rect`,attributes:o({fill:`currentColor`,"clip-path":`url(#`.concat(B,`)`),mask:`url(#`.concat(w,`)`)},V2)}),{children:l,attributes:r}}}},{provides:function(e){var a=!1;Y.matchMedia&&(a=Y.matchMedia(`(prefers-reduced-motion: reduce)`).matches),e.missingIconAbstract=function(){var l=[],r={fill:`currentColor`},i={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};l.push({tag:`path`,attributes:o(o({},r),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var n=o(o({},i),{},{attributeName:`opacity`}),s={tag:`circle`,attributes:o(o({},r),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return a||s.children.push({tag:`animate`,attributes:o(o({},i),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:o(o({},n),{},{values:`1;0;1;1;0;1;`})}),l.push(s),l.push({tag:`path`,attributes:o(o({},r),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:a?[]:[{tag:`animate`,attributes:o(o({},n),{},{values:`1;0;0;0;0;1;`})}]}),a||l.push({tag:`path`,attributes:o(o({},r),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:o(o({},n),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:l}}}},{hooks:function(){return{parseNodeAttributes:function(a,l){var r=l.getAttribute(`data-fa-symbol`);return a.symbol=r===null?!1:r===``?!0:r,a}}}}],{mixoutsTo:P});P.noAuto;var $3=P.config;P.library;var X3=P.dom;var Y3=P.parse;P.findIconDefinition;P.toHtml;var K3=P.icon;P.layer;P.text;P.counter;var I5=(()=>{class c{defaultPrefix=`fas`;fallbackIcon=null;fixedWidth;set autoAddCss(a){$3.autoAddCss=a,this._autoAddCss=a}get autoAddCss(){return this._autoAddCss}_autoAddCss=!0;static ɵfac=function(l){return new(l||c)};static ɵprov=se({token:c,factory:c.ɵfac,providedIn:`root`})}return c})();var E5=(()=>{class c{definitions={};addIcons(...a){for(let l of a){l.prefix in this.definitions||(this.definitions[l.prefix]={}),this.definitions[l.prefix][l.iconName]=l;for(let r of l.icon[2])typeof r==`string`&&(this.definitions[l.prefix][r]=l)}}addIconPacks(...a){for(let l of a){let r=Object.keys(l).map(i=>l[i]);this.addIcons(...r)}}getIconDefinition(a,l){return a in this.definitions&&l in this.definitions[a]?this.definitions[a][l]:null}static ɵfac=function(l){return new(l||c)};static ɵprov=se({token:c,factory:c.ɵfac,providedIn:`root`})}return c})();var W5=c=>{throw new Error(`Could not find icon with iconName=${c.iconName} and prefix=${c.prefix} in the icon library.`)};var U5=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")};var J3=c=>c!=null&&(c===90||c===180||c===270||c===`90`||c===`180`||c===`270`);var O5=c=>{let e=J3(c.rotate),a={[`fa-${c.animation}`]:c.animation!=null&&!c.animation.startsWith(`spin`),"fa-spin":c.animation===`spin`||c.animation===`spin-reverse`,"fa-spin-pulse":c.animation===`spin-pulse`||c.animation===`spin-pulse-reverse`,"fa-spin-reverse":c.animation===`spin-reverse`||c.animation===`spin-pulse-reverse`,"fa-pulse":c.animation===`spin-pulse`||c.animation===`spin-pulse-reverse`,"fa-fw":c.fixedWidth,"fa-border":c.border,"fa-inverse":c.inverse,"fa-layers-counter":c.counter,"fa-flip-horizontal":c.flip===`horizontal`||c.flip===`both`,"fa-flip-vertical":c.flip===`vertical`||c.flip===`both`,[`fa-${c.size}`]:c.size!=null,[`fa-rotate-${c.rotate}`]:e,"fa-rotate-by":c.rotate!=null&&!e,[`fa-pull-${c.pull}`]:c.pull!=null,[`fa-stack-${c.stackItemSize}`]:c.stackItemSize!=null};return Object.keys(a).map(l=>a[l]?l:null).filter(l=>l!=null)};var h1=/* @__PURE__ */ new WeakSet;var Q3=`fa-auto-css`;function q5(c,e,a){if(!e.autoAddCss||h1.has(c))return;if(c.getElementById(Q3)!=null){e.autoAddCss=!1,h1.add(c);return}let l=c.createElement(`style`);l.setAttribute(`type`,`text/css`),l.setAttribute(`id`,Q3),a&&l.setAttribute(`nonce`,a),l.innerHTML=X3.css();let r=c.head.childNodes,i=null;for(let n=r.length-1;n>-1;n--){let s=r[n],f=s.nodeName.toUpperCase();[`STYLE`,`LINK`].indexOf(f)>-1&&(i=s)}c.head.insertBefore(l,i),e.autoAddCss=!1,h1.add(c)}var _5=c=>c.prefix!==void 0&&c.iconName!==void 0;var G5=(c,e)=>_5(c)?c:Array.isArray(c)&&c.length===2?{prefix:c[0],iconName:c[1]}:{prefix:e,iconName:c};var j5=(()=>{class c{stackItemSize=sP(`1x`);size=sP();_effect=yu(()=>{if(this.size())throw new Error(`fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.`)});static ɵfac=function(l){return new(l||c)};static ɵdir=xE({type:c,selectors:[[`fa-icon`,`stackItemSize`,``],[`fa-duotone-icon`,`stackItemSize`,``]],inputs:{stackItemSize:[1,`stackItemSize`],size:[1,`size`]}})}return c})();var V5=(()=>{class c{size=sP();classes=tD(()=>{let a=this.size(),l=a?{[`fa-${a}`]:!0}:{};return q(G$1({},l),{"fa-stack":!0})});static ɵfac=function(l){return new(l||c)};static ɵcmp=(function(){return TE({type:c,selectors:[[`fa-stack`]],hostVars:2,hostBindings:function(r,i){r&2&&SI(i.classes())},inputs:{size:[1,`size`]},ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,i){r&1&&(fI(),pI(0))},encapsulation:2})})()}return c})();var B7=(()=>{class c{icon=aP();title=aP();animation=aP();mask=aP();flip=aP();size=aP();pull=aP();border=aP();inverse=aP();symbol=aP();rotate=aP();fixedWidth=aP();transform=aP();a11yRole=aP();renderedIconHTML=tD(()=>{let a=this.icon()??this.config.fallbackIcon;if(!a)return U5(),``;let l=this.findIconDefinition(a);if(!l)return``;let r=this.buildParams();q5(this.document,this.config,this.cspNonce);let i=K3(l,r);return this.sanitizer.bypassSecurityTrustHtml(i.html.join(`
`))});cspNonce=b$1(Lg);document=b$1(No);sanitizer=b$1(Hi);config=b$1(I5);iconLibrary=b$1(E5);stackItem=b$1(j5,{optional:!0});stack=b$1(V5,{optional:!0});constructor(){this.stack!=null&&this.stackItem==null&&console.error(`FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x" />.`)}findIconDefinition(a){let l=G5(a,this.config.defaultPrefix);if(`icon`in l)return l;return this.iconLibrary.getIconDefinition(l.prefix,l.iconName)??(W5(l),null)}buildParams(){let a=this.fixedWidth(),l={flip:this.flip(),animation:this.animation(),border:this.border(),inverse:this.inverse(),size:this.size(),pull:this.pull(),rotate:this.rotate(),fixedWidth:typeof a==`boolean`?a:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize():void 0},r=this.transform(),i=typeof r==`string`?Y3.transform(r):r,n=this.mask(),s=n!=null?this.findIconDefinition(n):null,f={},t=this.a11yRole();t!=null&&(f.role=t);let z={};return l.rotate!=null&&!J3(l.rotate)&&(z[`--fa-rotate-angle`]=`${l.rotate}`),{title:this.title(),transform:i,classes:O5(l),mask:s??void 0,symbol:this.symbol(),attributes:f,styles:z}}static ɵfac=function(l){return new(l||c)};static ɵcmp=TE({type:c,selectors:[[`fa-icon`]],hostAttrs:[1,`ng-fa-icon`],hostVars:2,hostBindings:function(l,r){l&2&&(pp(`innerHTML`,r.renderedIconHTML(),cy),ap(`title`,r.title()??void 0))},inputs:{icon:[1,`icon`],title:[1,`title`],animation:[1,`animation`],mask:[1,`mask`],flip:[1,`flip`],size:[1,`size`],pull:[1,`pull`],border:[1,`border`],inverse:[1,`inverse`],symbol:[1,`symbol`],rotate:[1,`rotate`],fixedWidth:[1,`fixedWidth`],transform:[1,`transform`],a11yRole:[1,`a11yRole`]},outputs:{icon:`iconChange`,title:`titleChange`,animation:`animationChange`,mask:`maskChange`,flip:`flipChange`,size:`sizeChange`,pull:`pullChange`,border:`borderChange`,inverse:`inverseChange`,symbol:`symbolChange`,rotate:`rotateChange`,fixedWidth:`fixedWidthChange`,transform:`transformChange`,a11yRole:`a11yRoleChange`},decls:0,vars:0,template:function(l,r){},encapsulation:2})}return c})();var H7=(()=>{class c{static ɵfac=function(l){return new(l||c)};static ɵmod=NE({type:c});static ɵinj=Cl({})}return c})();var E7={prefix:`fas`,iconName:`minus`,icon:[448,512,[8211,8722,10134,`subtract`],`f068`,`M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z`]};var W7={prefix:`fas`,iconName:`hand-fist`,icon:[384,512,[9994,`fist-raised`],`f6de`,`M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64zm-96 88l0-.6c9.4 5.4 20.3 8.6 32 8.6 13.2 0 25.4-4 35.6-10.8 8.7 24.9 32.5 42.8 60.4 42.8 11.7 0 22.6-3.1 32-8.6l0 8.6c0 52.3-25.1 98.8-64 128l0 96c0 17.7-14.3 32-32 32l-160 0c-17.7 0-32-14.3-32-32l0-78.4c-17.3-7.9-33.2-18.8-46.9-32.5L37.5 357.5C13.5 333.5 0 300.9 0 267l0-27c0-35.3 28.7-64 64-64l88 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-56 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l56 0c39.8 0 72-32.2 72-72z`]};var U7={prefix:`fas`,iconName:`xmark`,icon:[384,512,[128473,10005,10006,10060,215,`close`,`multiply`,`remove`,`times`],`f00d`,`M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z`]};var O7={prefix:`fas`,iconName:`dice-three`,icon:[448,512,[9858],`f527`,`M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 96a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm64 128a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm128 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z`]};var q7={prefix:`fas`,iconName:`plus`,icon:[448,512,[10133,61543,`add`],`2b`,`M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z`]};var Y5=[`*`];var V7=(()=>{class c{constructor(){this.type=sP(`default`),this.isIconButton=sP(!1,{alias:`icon-button`,transform:pP}),this.hideBackground=sP(!1,{alias:`no-background`,transform:pP}),this.hasShadow=sP(!1,{alias:`elevated`,transform:pP})}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=TE({type:c,selectors:[[`uav-button`]],inputs:{type:[1,`type`],isIconButton:[1,`icon-button`,`isIconButton`],hideBackground:[1,`no-background`,`hideBackground`],hasShadow:[1,`elevated`,`hasShadow`]},ngContentSelectors:Y5,decls:2,vars:8,template:function(l,r){l&1&&(fI(),Dc(0,`div`),pI(1),wc()),l&2&&(SI(r.type()),Tp(`icon-button`,r.isIconButton())(`no-background`,r.hideBackground())(`elevated`,r.hasShadow()))},styles:[`div[_ngcontent-%COMP%]{background-color:#484848;color:#fff;border-radius:25px;padding:.2rem .5rem;display:flex;align-items:center;justify-content:center;gap:1rem;width:fit-content;font-size:.8em;padding:.5rem 1rem;letter-spacing:1px}div.icon-button[_ngcontent-%COMP%]{padding:0;height:var(--%NS%icon-button-size, 2.5rem);width:var(--%NS%icon-button-size, 2.5rem)}div.no-background[_ngcontent-%COMP%]{background-color:unset}div.elevated[_ngcontent-%COMP%]{box-shadow:1px 2px #171717}div.primary[_ngcontent-%COMP%]{background-color:var(--%NS%primary-color)}`]})}}return c})();var Z3=`adventurer`;var g2=il(Z3,{end:10,gold:0,hab:0,maxEnd:10,heroOrder:`KAI`});var Q7=(()=>{class c{constructor(){this.dexterity=Mo(g2.hab),this.endurance=Mo(g2.end),this.gold=Mo(g2.gold),this.maxEndurance=Mo(g2.maxEnd),this.heroOrder=Mo(g2.heroOrder),yu(()=>{let a={hab:this.dexterity(),end:this.endurance(),gold:this.gold(),maxEnd:this.maxEndurance(),heroOrder:this.heroOrder()};localStorage.setItem(Z3,JSON.stringify(a))})}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵprov=fr({token:c,factory:c.ɵfac})}}return c})();function K5(c,e){if(c&1){let a=cI();ri(0,`mat-form-field`,1)(1,`input`,2),Pv$1(),Op(`ngModelChange`,function(r){Zl(a);let i=uI();return WI(i.value,r)||(i.value=r),Yl(r)}),Ic()()}if(c&2){let a=uI();Zy(),Rp(`ngModel`,a.value),jv()}}var r9=(()=>{class c{constructor(){this.value=aP(0),this.min=sP(0),this.max=sP(),this.withInput=sP(!1,{transform:pP}),this.readonly=sP(!1,{transform:pP}),this.size=sP(`medium`)}addValue(a){let l=this.max(),r=this.min(),i=(this.value()??0)+a;l&&i>l||i<r||this.value.set(i)}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=TE({type:c,selectors:[[`uav-counter`]],inputs:{value:[1,`value`],min:[1,`min`],max:[1,`max`],withInput:[1,`withInput`],readonly:[1,`readonly`],size:[1,`size`]},outputs:{value:`valueChange`},decls:5,vars:1,consts:[[1,`input__modifier`,`uav-unselectable`,3,`click`],[1,`uav-input-number`],[`matInput`,``,`type`,`number`,`min`,`0`,3,`ngModelChange`,`ngModel`]],template:function(l,r){l&1&&(ri(0,`div`,0),gp(`click`,function(){return r.addValue(-1)}),HI(1,`-`),Ic(),YE(2,K5,2,1,`mat-form-field`,1),ri(3,`div`,0),gp(`click`,function(){return r.addValue(1)}),HI(4,`+`),Ic()),l&2&&(Zy(2),JE(r.withInput()?2:-1))},dependencies:[gu,Mv,Ib,Ya,Nc,Mb,lc,Ec],styles:[`[_nghost-%COMP%]{display:flex;width:fit-content;align-items:center;gap:.5rem}.input__modifier[_ngcontent-%COMP%]{border:1px solid var(--%NS%border-color);border-radius:var(--%NS%border-radius);cursor:pointer;display:flex;align-items:center;justify-content:center;width:1em;height:1em;font-size:x-large;font-family:sans-serif}.input__modifier[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{padding:.5rem .7rem;font-size:small;color:#989898}`]})}}return c})();var Q5=[{key:`DAGGER`,name:`Poignard`},{key:`SPEAR`,name:`Lance`},{key:`MACE`,name:`Masse d'armes`},{key:`SHORTSWORD`,name:`Épée courte`},{key:`WARHAMMER`,name:`Marteau de guerre`},{key:`SWORD`,name:`Épée`},{key:`AXE`,name:`Hache`},{key:`SWORD`,name:`Épée`},{key:`STAFF`,name:`Bâton`},{key:`GLAIVE`,name:`Glaive`}];var m2=Q5.filter((c,e)=>e!==5).sort((c,e)=>c.name.localeCompare(e.name));var c0=(()=>{class c{constructor(){this.adventureState=b$1(Pv),this.ownedWeapons=tD(()=>m2.filter(a=>this.adventureState.ownedWeapons().has(a.key))),this.availableWeapons=tD(()=>m2.filter(a=>!this.adventureState.ownedWeapons().has(a.key))),this.masteredWeaponKey=this.adventureState.masteredWeapon,this.masteredWeapon=tD(()=>{let a=this.masteredWeaponKey();return a?m2.find(l=>l.key===a):void 0})}obtainWeapon(a){this.adventureState.ownedWeapons.update(l=>(l.add(a),new Set(l)))}releaseWeapon(a){this.adventureState.ownedWeapons.update(l=>(l.delete(a),new Set(l)))}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵprov=fr({token:c,factory:c.ɵfac})}}return c})();function J5(c,e){c&1&&(ri(0,`div`,0),HI(1,`Vous ne pouvez avoir que deux armes en votre possession`),Ic())}function Z5(c,e){if(c&1){let a=cI();ri(0,`button`,6),gp(`click`,function(){Zl(a);let r=uI().$implicit,i=uI();return Yl(i.addToAdventurer(r))}),ri(1,`mat-icon`),HI(2,`add`),Ic()()}}function c7(c,e){if(c&1){let a=cI();ri(0,`button`,6),gp(`click`,function(){Zl(a);let r=uI().$implicit,i=uI();return Yl(i.removeFromAdventurer(r))}),ri(1,`mat-icon`),HI(2,`remove`),Ic()()}}function a7(c,e){}function l7(c,e){c&1&&(ri(0,`div`,5),HI(1,`Arme maîtrisée : +2 HAB`),Ic())}function e7(c,e){if(c&1){let a=cI();ri(0,`button`,6),gp(`click`,function(){Zl(a);let r=uI(2).$implicit,i=uI();return Yl(i.toggleMasteredWeapon(r))}),ri(1,`mat-icon`),HI(2,`star`),Ic()()}}function r7(c,e){if(c&1){let a=cI();ri(0,`button`,8),gp(`click`,function(){Zl(a);let r=uI(2).$implicit,i=uI();return Yl(i.toggleMasteredWeapon(r))}),ri(1,`mat-icon`),HI(2,`star`),Ic()()}}function i7(c,e){if(c&1&&YE(0,e7,3,0,`button`,2)(1,r7,3,0,`button`,7),c&2){uI();let a=qI(4);JE(a?0:1)}}function n7(c,e){if(c&1&&(ri(0,`div`,1),YE(1,Z5,3,0,`button`,2),YE(2,c7,3,0,`button`,2),YE(3,a7,0,0),Lp(4),ri(5,`div`,3)(6,`div`,4),HI(7),Ic(),YE(8,l7,2,0,`div`,5),Ic(),YE(9,i7,2,1),Ic()),c&2){let a=e.$implicit,l=uI();Zy(),JE(l.canAdd()?1:-1),Zy(),JE(l.canDelete()?2:-1),Zy(),JE(l.canSelect()?3:-1),Zy();let r=GI(l.masteredWeapon()===a.key);Zy(3),Ap(a.name),Zy(),JE(r?8:-1),Zy(),JE(l.isEditing()?9:-1)}}function s7(c,e){c&1&&(ri(0,`div`),HI(1,`Aucune arme`),Ic())}var L9=(()=>{class c{constructor(){this.weaponService=b$1(c0),this.list=sP(`all`),this.canAdd=sP(!1,{transform:pP}),this.canDelete=sP(!1,{transform:pP}),this.canSelect=sP(!1,{transform:pP}),this.hasModifiers=sP(!1,{transform:pP}),this.selected=iP(),this.masteredWeapon=this.weaponService.masteredWeaponKey,this.weapons=tD(()=>({owned:this.weaponService.ownedWeapons(),available:this.weaponService.availableWeapons(),all:[...m2]})[this.list()]),this.isEditing=tD(()=>this.canAdd()||this.canDelete())}addToAdventurer(a){this.weaponService.obtainWeapon(a.key)}removeFromAdventurer(a){this.weaponService.releaseWeapon(a.key)}toggleMasteredWeapon(a){this.weaponService.masteredWeaponKey.set(a.key===this.masteredWeapon()?void 0:a.key)}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=TE({type:c,selectors:[[`uav-weapon-list`]],inputs:{list:[1,`list`],canAdd:[1,`canAdd`],canDelete:[1,`canDelete`],canSelect:[1,`canSelect`],hasModifiers:[1,`hasModifiers`]},outputs:{selected:`selected`},decls:4,vars:2,consts:[[1,`warning`],[1,`uav-table__row`],[`mat-mini-fab`,``],[1,`weapon`],[1,`weapon__name`],[1,`weapon__description`],[`mat-mini-fab`,``,3,`click`],[`mat-icon-button`,``],[`mat-icon-button`,``,3,`click`]],template:function(l,r){l&1&&(YE(0,J5,2,0,`div`,0),tI(1,n7,10,7,`div`,1,eI),YE(3,s7,2,0,`div`)),l&2&&(JE(r.list()===`owned`&&r.weapons().length>2?0:-1),Zy(),nI(r.weapons()),Zy(2),JE(r.weapons().length?-1:3))},dependencies:[lh,ub,Ud],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%table-row-space)}.weapon[_ngcontent-%COMP%]{width:100%;display:flex;justify-content:space-between;flex-direction:column;gap:.5rem}.weapon[_ngcontent-%COMP%]   .weapon__description[_ngcontent-%COMP%]{font-size:.8rem;color:var(--%NS%text-description-color)}.warning[_ngcontent-%COMP%]{color:#e8d000;font-size:small;margin-bottom:1rem}`]})}}return c})();var C1=class{constructor(e,a,l){this.storageKey=e,this.storage=l,this.data=Mo(this.storage.get(e,a)),this.value=this.data.asReadonly()}getValue(){return this.data()}setValue(e){this.data.set(e),this.storage.set(this.storageKey,e)}persist(){this.storage.set(this.storageKey,this.data())}};var a0=class extends C1{constructor(e,a,l,r){super(e,a,r),this.comparatorPredicate=l}addValue(e){this.setValue([...this.getValue(),e])}removeValue(e){this.setValue(this.getValue().filter(a=>!this.comparatorPredicate(a,e)))}updateValue(e,a){let l=this.getValue().map(r=>this.comparatorPredicate(r,e)?a(r):r);this.setValue(l)}};var x9=(()=>{class c{get(a,l){let r=localStorage.getItem(a);if(r===null)return l;try{return JSON.parse(r)}catch(i){return l}}set(a,l){if(l===void 0){this.remove(a);return}localStorage.setItem(a,JSON.stringify(l))}remove(a){localStorage.removeItem(a)}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵprov=fr({token:c,factory:c.ɵfac})}}return c})();export{L9 as a,Q7 as c,W7 as d,a0 as f,x9 as g,r9 as h,H7 as i,U7 as l,q7 as m,C1 as n,O7 as o,c0 as p,E7 as r,Q5 as s,B7 as t,V7 as u};