import{C as lh,S as lc,_ as Ya,a as Bg,b as gu,d as Iv,g as Ud,h as Tb,l as Hi,m as Nc,o as Ec,p as Lv,u as Ib,x as il,y as fb}from"./main-5MR37OKB.js";import{$ as Pv,An as nI,B as Mo,Cr as yu,D as Ic,Dt as YE,Fn as pP,Gn as qI,J as Op,Jt as eI,Kt as cy,Nt as Zl,Pn as pI,Pt as Zy,R as Lg,Rt as aP,Un as q$1,Ut as cI,V as NE,Vt as b$1,W as No,Xt as fI,Zn as ri,a as Ap,an as gp,ar as tI,b as G$1,d as Cl,dn as iP,dt as TE,en as fr,er as sP,gn as jv,gt as Tp,hr as xE,ir as tD,it as Rp,jt as Yl,k as JE,m as Dc,mr as wc,ot as SI,sr as uI,tr as se,w as HI,x as GI,xt as WI,z as Lp,zn as pp,zt as ap}from"./chunk-COCNJM4y.js";function K2(a,e){(e==null||e>a.length)&&(e=a.length);for(var c=0,l=Array(e);c<e;c++)l[c]=a[c];return l}function i0(a){if(Array.isArray(a))return a}function n0(a){if(Array.isArray(a))return K2(a)}function s0(a,e){if(!(a instanceof e))throw new TypeError(`Cannot call a class as a function`)}function f4(a,e){for(var c=0;c<e.length;c++){var l=e[c];l.enumerable=l.enumerable||!1,l.configurable=!0,`value`in l&&(l.writable=!0),Object.defineProperty(a,U4(l.key),l)}}function o0(a,e,c){return e&&f4(a.prototype,e),c&&f4(a,c),Object.defineProperty(a,"prototype",{writable:!1}),a}function k2(a,e){var c=typeof Symbol<`u`&&a[Symbol.iterator]||a[`@@iterator`];if(!c){if(Array.isArray(a)||(c=m1(a))||e&&a&&typeof a.length==`number`){c&&(a=c);var l=0,r=function(){};return{s:r,n:function(){return l>=a.length?{done:!0}:{done:!1,value:a[l++]}},e:function(o){throw o},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,n=!0,s=!1;return{s:function(){c=c.call(a)},n:function(){var o=c.next();return n=o.done,o},e:function(o){s=!0,i=o},f:function(){try{n||c.return==null||c.return()}finally{if(s)throw i}}}}function p(a,e,c){return(e=U4(e))in a?Object.defineProperty(a,e,{value:c,enumerable:!0,configurable:!0,writable:!0}):a[e]=c,a}function f0(a){if(typeof Symbol<`u`&&a[Symbol.iterator]!=null||a[`@@iterator`]!=null)return Array.from(a)}function t0(a,e){var c=a==null?null:typeof Symbol<`u`&&a[Symbol.iterator]||a[`@@iterator`];if(c!=null){var l,r,i,n,s=[],o=!0,t=!1;try{if(i=(c=c.call(a)).next,e===0){if(Object(c)!==c)return;o=!1}else for(;!(o=(l=i.call(c)).done)&&(s.push(l.value),s.length!==e);o=!0);}catch(z){t=!0,r=z}finally{try{if(!o&&c.return!=null&&(n=c.return(),Object(n)!==n))return}finally{if(t)throw r}}return s}}function m0(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function z0(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function t4(a,e){var c=Object.keys(a);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(a);e&&(l=l.filter(function(r){return Object.getOwnPropertyDescriptor(a,r).enumerable})),c.push.apply(c,l)}return c}function f(a){for(var e=1;e<arguments.length;e++){var c=arguments[e]!=null?arguments[e]:{};e%2?t4(Object(c),!0).forEach(function(l){p(a,l,c[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(a,Object.getOwnPropertyDescriptors(c)):t4(Object(c)).forEach(function(l){Object.defineProperty(a,l,Object.getOwnPropertyDescriptor(c,l))})}return a}function B2(a,e){return i0(a)||t0(a,e)||m1(a,e)||m0()}function E(a){return n0(a)||f0(a)||m1(a)||z0()}function u0(a,e){if(typeof a!=`object`||!a)return a;var c=a[Symbol.toPrimitive];if(c!==void 0){var l=c.call(a,e||`default`);if(typeof l!=`object`)return l;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(e===`string`?String:Number)(a)}function U4(a){var e=u0(a,`string`);return typeof e==`symbol`?e:e+``}function T2(a){"@babel/helpers - typeof";return T2=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},T2(a)}function m1(a,e){if(a){if(typeof a==`string`)return K2(a,e);var c={}.toString.call(a).slice(8,-1);return c===`Object`&&a.constructor&&(c=a.constructor.name),c===`Map`||c===`Set`?Array.from(a):c===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c)?K2(a,e):void 0}}var m4=function(){};var z1={};var _4={};var q4=null;var G4={mark:m4,measure:m4};try{typeof window<`u`&&(z1=window),typeof document<`u`&&(_4=document),typeof MutationObserver<`u`&&(q4=MutationObserver),typeof performance<`u`&&(G4=performance)}catch(a){}var z4=(z1.navigator||{}).userAgent;var u4=z4===void 0?``:z4;var Y=z1;var v=_4;var p4=q4;var b2=G4;Y.document;var j=!!v.documentElement&&!!v.head&&typeof v.addEventListener==`function`&&typeof v.createElement==`function`;var j4=~u4.indexOf(`MSIE`)||~u4.indexOf(`Trident/`);var N2;var d0=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/;var M0=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i;var V4={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}};var v0={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var $4=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];var b=`classic`;var M2=`duotone`;var X4=`sharp`;var Y4=`sharp-duotone`;var K4=`chisel`;var Q4=`etch`;var J4=`graphite`;var Z4=`jelly`;var a3=`jelly-duo`;var c3=`jelly-fill`;var l3=`mosaic`;var e3=`notdog`;var r3=`notdog-duo`;var i3=`pixel`;var n3=`slab`;var s3=`slab-duo`;var o3=`slab-press`;var f3=`slab-press-duo`;var t3=`thumbprint`;var m3=`utility`;var z3=`utility-duo`;var u3=`utility-fill`;var p3=`vellum`;var d3=`whiteboard`;var L0=`Classic`;var g0=`Duotone`;var h0=`Sharp`;var C0=`Sharp Duotone`;var x0=`Chisel`;var S0=`Etch`;var b0=`Graphite`;var N0=`Jelly`;var y0=`Jelly Duo`;var w0=`Jelly Fill`;var k0=`Mosaic`;var A0=`Notdog`;var P0=`Notdog Duo`;var T0=`Pixel`;var F0=`Slab`;var D0=`Slab Duo`;var B0=`Slab Press`;var R0=`Slab Press Duo`;var H0=`Thumbprint`;var I0=`Utility`;var E0=`Utility Duo`;var W0=`Utility Fill`;var O0=`Vellum`;var U0=`Whiteboard`;var M3=[b,M2,X4,Y4,K4,Q4,J4,Z4,a3,c3,l3,e3,r3,i3,n3,s3,o3,f3,t3,m3,z3,u3,p3,d3];N2={},p(p(p(p(p(p(p(p(p(p(N2,b,L0),M2,g0),X4,h0),Y4,C0),K4,x0),Q4,S0),J4,b0),Z4,N0),a3,y0),c3,w0),p(p(p(p(p(p(p(p(p(p(N2,l3,k0),e3,A0),r3,P0),i3,T0),n3,F0),s3,D0),o3,B0),f3,R0),t3,H0),m3,I0),p(p(p(p(N2,z3,E0),u3,W0),p3,O0),d3,U0);var _0={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}};var q0={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}};var G0=/* @__PURE__ */ new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]);var j0={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}};var v3=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`];var d4={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}};var V0=[`kit`];p(p({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var Q0={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}};var J0={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}};var Z0={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}};var M4={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}};var y2;var w2={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var a6=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];y2={},p(p(p(p(p(p(p(p(p(p(y2,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),p(p(p(p(p(p(p(p(p(p(y2,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),p(p(p(p(y2,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`);p(p({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var Z6={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}};var a8={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]};var Q2={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}};var L3=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,`faslr`,`faslpr`,`fasldr`,`faslpdr`,`fapr`,`fams`,`favs`,`fawsb`,`fatl`,`fans`,`fands`,`faes`,`fagt`,`fajr`,`fajfr`,`fajdr`,`facr`,`fausb`,`faudsb`,`faufsb`].concat(a6,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]);var l8=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`];var g3=[1,2,3,4,5,6,7,8,9,10];var e8=g3.concat([11,12,13,14,15,16,17,18,19,20]);var i8=[].concat(E(Object.keys(a8)),l8,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,w2.GROUP,w2.SWAP_OPACITY,w2.PRIMARY,w2.SECONDARY]).concat(g3.map(function(a){return``.concat(a,`x`)})).concat(e8.map(function(a){return`w-`.concat(a)}));var n8={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}};var q=`___FONT_AWESOME___`;var J2=16;var h3=`fa`;var C3=`svg-inline--fa`;var l2=`data-fa-i2svg`;var Z2=`data-fa-pseudo-element`;var s8=`data-fa-pseudo-element-pending`;var u1=`data-prefix`;var p1=`data-icon`;var v4=`fontawesome-i2svg`;var o8=`async`;var f8=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`];var x3=[`::before`,`::after`,`:before`,`:after`];var S3=(function(){try{return!0}catch(a){return!1}})();function v2(a){return new Proxy(a,{get:function(c,l){return l in c?c[l]:c[b]}})}var b3=f({},V4);b3[b]=f(f(f(f({},{"fa-duotone":`duotone`}),V4[b]),d4.kit),d4[`kit-duotone`]);var t8=v2(b3);var a1=f({},j0);a1[b]=f(f(f(f({},{duotone:`fad`}),a1[b]),M4.kit),M4[`kit-duotone`]);var L4=v2(a1);var c1=f({},Q2);c1[b]=f(f({},c1[b]),Z0.kit);var d1=v2(c1);var l1=f({},Z6);l1[b]=f(f({},l1[b]),Q0.kit);v2(l1);var m8=d0;var N3=`fa-layers-text`;var z8=M0;v2(f({},_0));var p8=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`];var j2=v0;var d8=[].concat(E(V0),E(i8));var u2=Y.FontAwesomeConfig||{};function M8(a){var e=v.querySelector(`script[`+a+`]`);if(e)return e.getAttribute(a)}function v8(a){return a===``?!0:a===`false`?!1:a===`true`?!0:a}v&&typeof v.querySelector==`function`&&(g4=[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]],g4.forEach(function(a){var e=B2(a,2),c=e[0],l=e[1],r=v8(M8(c));r!=null&&(u2[l]=r)}));var g4;var y3={styleDefault:`solid`,familyDefault:b,cssPrefix:h3,replacementClass:C3,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};u2.familyPrefix&&(u2.cssPrefix=u2.familyPrefix);var o2=f(f({},y3),u2);o2.autoReplaceSvg||(o2.observeMutations=!1);var u={};Object.keys(y3).forEach(function(a){Object.defineProperty(u,a,{enumerable:!0,set:function(c){o2[a]=c,p2.forEach(function(l){return l(u)})},get:function(){return o2[a]}})});Object.defineProperty(u,"familyPrefix",{enumerable:!0,set:function(e){o2.cssPrefix=e,p2.forEach(function(c){return c(u)})},get:function(){return o2.cssPrefix}});Y.FontAwesomeConfig=u;var p2=[];function L8(a){return p2.push(a),function(){p2.splice(p2.indexOf(a),1)}}var X=J2;var O={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function g8(a){if(!(!a||!j)){var e=v.createElement(`style`);e.setAttribute(`type`,`text/css`),e.innerHTML=a;for(var c=v.head.childNodes,l=null,r=c.length-1;r>-1;r--){var i=c[r],n=(i.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(n)>-1&&(l=i)}return v.head.insertBefore(e,l),a}}var h8=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function h4(){for(var a=12,e=``;a-->0;)e+=h8[Math.random()*62|0];return e}function f2(a){for(var e=[],c=(a||[]).length>>>0;c--;)e[c]=a[c];return e}function M1(a){return a.classList?f2(a.classList):(a.getAttribute(`class`)||``).split(` `).filter(function(e){return e})}function w3(a){return``.concat(a).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function C8(a){return Object.keys(a||{}).reduce(function(e,c){return e+``.concat(c,`="`).concat(w3(a[c]),`" `)},``).trim()}function R2(a){return Object.keys(a||{}).reduce(function(e,c){return e+``.concat(c,`: `).concat(a[c].trim(),`;`)},``)}function v1(a){return a.size!==O.size||a.x!==O.x||a.y!==O.y||a.rotate!==O.rotate||a.flipX||a.flipY}function x8(a){var e=a.transform,c=a.containerWidth,l=a.iconWidth,r={transform:`translate(`.concat(c/2,` 256)`)},i=`translate(`.concat(e.x*32,`, `).concat(e.y*32,`) `),n=`scale(`.concat(e.size/16*(e.flipX?-1:1),`, `).concat(e.size/16*(e.flipY?-1:1),`) `),s=`rotate(`.concat(e.rotate,` 0 0)`);return{outer:r,inner:{transform:``.concat(i,` `).concat(n,` `).concat(s)},path:{transform:`translate(`.concat(l/2*-1,` -256)`)}}}function S8(a){var e=a.transform,c=a.width,l=c===void 0?J2:c,r=a.height,i=r===void 0?J2:r,n=a.startCentered,s=n===void 0?!1:n,o=``;return s&&j4?o+=`translate(`.concat(e.x/X-l/2,`em, `).concat(e.y/X-i/2,`em) `):s?o+=`translate(calc(-50% + `.concat(e.x/X,`em), calc(-50% + `).concat(e.y/X,`em)) `):o+=`translate(`.concat(e.x/X,`em, `).concat(e.y/X,`em) `),o+=`scale(`.concat(e.size/X*(e.flipX?-1:1),`, `).concat(e.size/X*(e.flipY?-1:1),`) `),o+=`rotate(`.concat(e.rotate,`deg) `),o}var b8=`:root, :host {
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
}`;function k3(){var a=h3,e=C3,c=u.cssPrefix,l=u.replacementClass,r=b8;if(c!==a||l!==e){var i=new RegExp(`\\.`.concat(a,`\\-`),`g`),n=new RegExp(`\\--`.concat(a,`\\-`),`g`),s=new RegExp(`\\.`.concat(e),`g`);r=r.replace(i,`.`.concat(c,`-`)).replace(n,`--`.concat(c,`-`)).replace(s,`.`.concat(l))}return r}var C4=!1;function V2(){u.autoAddCss&&!C4&&(g8(k3()),C4=!0)}var N8={mixout:function(){return{dom:{css:k3,insertCss:V2}}},hooks:function(){return{beforeDOMElementCreation:function(){V2()},beforeI2svg:function(){V2()}}}};var G=Y||{};G[q]||(G[q]={});G[q].styles||(G[q].styles={});G[q].hooks||(G[q].hooks={});G[q].shims||(G[q].shims=[]);var I=G[q];var A3=[];var P3=function(){v.removeEventListener(`DOMContentLoaded`,P3),F2=1,A3.map(function(e){return e()})};var F2=!1;j&&(F2=(v.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(v.readyState),F2||v.addEventListener(`DOMContentLoaded`,P3));function y8(a){j&&(F2?setTimeout(a,0):A3.push(a))}function L2(a){var e=a.tag,c=a.attributes,l=c===void 0?{}:c,r=a.children,i=r===void 0?[]:r;return typeof a==`string`?w3(a):`<`.concat(e,` `).concat(C8(l),`>`).concat(i.map(L2).join(``),`</`).concat(e,`>`)}function x4(a,e,c){if(a&&a[e]&&a[e][c])return{prefix:e,iconName:c,icon:a[e][c]}}var w8=function(e,c){return function(l,r,i,n){return e.call(c,l,r,i,n)}};var $2=function(e,c,l,r){var i=Object.keys(e),n=i.length,s=r!==void 0?w8(c,r):c,o,t,z;for(l===void 0?(o=1,z=e[i[0]]):(o=0,z=l);o<n;o++)t=i[o],z=s(z,e[t],t,e);return z};function T3(a){return E(a).length!==1?null:a.codePointAt(0).toString(16)}function S4(a){return Object.keys(a).reduce(function(e,c){var l=a[c];return!!l.icon?e[l.iconName]=l.icon:e[c]=l,e},{})}function e1(a,e){var l=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,r=l===void 0?!1:l,i=S4(e);typeof I.hooks.addPack==`function`&&!r?I.hooks.addPack(a,S4(e)):I.styles[a]=f(f({},I.styles[a]||{}),i),a===`fas`&&e1(`fa`,e)}var d2=I.styles;var k8=I.shims;var F3=Object.keys(d1);var A8=F3.reduce(function(a,e){return a[e]=Object.keys(d1[e]),a},{});var L1=null;var D3={};var B3={};var R3={};var H3={};var I3={};function P8(a){return~d8.indexOf(a)}function T8(a,e){var c=e.split(`-`),l=c[0],r=c.slice(1).join(`-`);return l===a&&r!==``&&!P8(r)?r:null}var E3=function(){var e=function(i){return $2(d2,function(n,s,o){return n[o]=$2(s,i,{}),n},{})};D3=e(function(r,i,n){if(i[3]&&(r[i[3]]=n),i[2])i[2].filter(function(o){return typeof o==`number`}).forEach(function(o){r[o.toString(16)]=n});return r}),B3=e(function(r,i,n){if(r[n]=n,i[2])i[2].filter(function(o){return typeof o==`string`}).forEach(function(o){r[o]=n});return r}),I3=e(function(r,i,n){var s=i[2];return r[n]=n,s.forEach(function(o){r[o]=n}),r});var c=`far`in d2||u.autoFetchSvg,l=$2(k8,function(r,i){var n=i[0],s=i[1],o=i[2];return s===`far`&&!c&&(s=`fas`),typeof n==`string`&&(r.names[n]={prefix:s,iconName:o}),typeof n==`number`&&(r.unicodes[n.toString(16)]={prefix:s,iconName:o}),r},{names:{},unicodes:{}});R3=l.names,H3=l.unicodes,L1=H2(u.styleDefault,{family:u.familyDefault})};L8(function(a){L1=H2(a.styleDefault,{family:u.familyDefault})});E3();function g1(a,e){return(D3[a]||{})[e]}function F8(a,e){return(B3[a]||{})[e]}function c2(a,e){return(I3[a]||{})[e]}function W3(a){return R3[a]||{prefix:null,iconName:null}}function D8(a){var e=H3[a],c=g1(`fas`,a);return e||(c?{prefix:`fas`,iconName:c}:null)||{prefix:null,iconName:null}}function K(){return L1}var O3=function(){return{prefix:null,iconName:null,rest:[]}};function B8(a){var e=b,c=F3.reduce(function(l,r){return l[r]=``.concat(u.cssPrefix,`-`).concat(r),l},{});return M3.forEach(function(l){(a.includes(c[l])||a.some(function(r){return A8[l].includes(r)}))&&(e=l)}),e}function H2(a){var c=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,l=c===void 0?b:c,r=t8[l][a];if(l===M2&&!a)return`fad`;var i=L4[l][a]||L4[l][r],n=a in I.styles?a:null;return i||n||null}function R8(a){var e=[],c=null;return a.forEach(function(l){var r=T8(u.cssPrefix,l);r?c=r:l&&e.push(l)}),{iconName:c,rest:e}}function b4(a){return a.sort().filter(function(e,c,l){return l.indexOf(e)===c})}var N4=L3.concat(v3);function I2(a){var c=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,l=c===void 0?!1:c,r=null,i=b4(a.filter(function(d){return N4.includes(d)})),n=b4(a.filter(function(d){return!N4.includes(d)})),t=B2(i.filter(function(d){return r=d,!$4.includes(d)}),1)[0],z=t===void 0?null:t,m=B8(i),M=f(f({},R8(n)),{},{prefix:H2(z,{family:m})});return f(f(f({},M),W8({values:a,family:m,styles:d2,config:u,canonical:M,givenPrefix:r})),H8(l,r,M))}function H8(a,e,c){var l=c.prefix,r=c.iconName;if(a||!l||!r)return{prefix:l,iconName:r};var i=e===`fa`?W3(r):{},n=c2(l,r);return r=i.iconName||n||r,l=i.prefix||l,l===`far`&&!d2.far&&d2.fas&&!u.autoFetchSvg&&(l=`fas`),{prefix:l,iconName:r}}var I8=M3.filter(function(a){return a!==b||a!==M2});var E8=Object.keys(Q2).filter(function(a){return a!==b}).map(function(a){return Object.keys(Q2[a])}).flat();function W8(a){var e=a.values,c=a.family,l=a.canonical,r=a.givenPrefix,i=r===void 0?``:r,n=a.styles,s=n===void 0?{}:n,o=a.config,t=o===void 0?{}:o,z=c===M2,m=e.includes(`fa-duotone`)||e.includes(`fad`),M=t.familyDefault===`duotone`,d=l.prefix===`fad`||l.prefix===`fa-duotone`;if(!z&&(m||M||d)&&(l.prefix=`fad`),(e.includes(`fa-brands`)||e.includes(`fab`))&&(l.prefix=`fab`),!l.prefix&&I8.includes(c)){if(Object.keys(s).find(function(N){return E8.includes(N)})||t.autoFetchSvg)l.prefix=G0.get(c).defaultShortPrefixId,l.iconName=c2(l.prefix,l.iconName)||l.iconName}return(l.prefix===`fa`||i===`fa`)&&(l.prefix=K()||`fas`),l}var O8=(function(){function a(){s0(this,a),this.definitions={}}return o0(a,[{key:`add`,value:function(){for(var c=this,l=arguments.length,r=new Array(l),i=0;i<l;i++)r[i]=arguments[i];var n=r.reduce(this._pullDefinitions,{});Object.keys(n).forEach(function(s){c.definitions[s]=f(f({},c.definitions[s]||{}),n[s]),e1(s,n[s]);var o=d1[b][s];o&&e1(o,n[s]),E3()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(c,l){var r=l.prefix&&l.iconName&&l.icon?{0:l}:l;return Object.keys(r).map(function(i){var n=r[i],s=n.prefix,o=n.iconName,t=n.icon,z=t[2];c[s]||(c[s]={}),z.length>0&&z.forEach(function(m){typeof m==`string`&&(c[s][m]=t)}),c[s][o]=t}),c}}])})();var y4=[];var n2={};var s2={};var U8=Object.keys(s2);function _8(a,e){var c=e.mixoutsTo;return y4=a,n2={},Object.keys(s2).forEach(function(l){U8.indexOf(l)===-1&&delete s2[l]}),y4.forEach(function(l){var r=l.mixout?l.mixout():{};if(Object.keys(r).forEach(function(n){typeof r[n]==`function`&&(c[n]=r[n]),T2(r[n])===`object`&&Object.keys(r[n]).forEach(function(s){c[n]||(c[n]={}),c[n][s]=r[n][s]})}),l.hooks){var i=l.hooks();Object.keys(i).forEach(function(n){n2[n]||(n2[n]=[]),n2[n].push(i[n])})}l.provides&&l.provides(s2)}),c}function r1(a,e){for(var c=arguments.length,l=new Array(c>2?c-2:0),r=2;r<c;r++)l[r-2]=arguments[r];return(n2[a]||[]).forEach(function(n){e=n.apply(null,[e].concat(l))}),e}function e2(a){for(var e=arguments.length,c=new Array(e>1?e-1:0),l=1;l<e;l++)c[l-1]=arguments[l];(n2[a]||[]).forEach(function(i){i.apply(null,c)})}function Q(){var a=arguments[0],e=Array.prototype.slice.call(arguments,1);return s2[a]?s2[a].apply(null,e):void 0}function i1(a){a.prefix===`fa`&&(a.prefix=`fas`);var e=a.iconName,c=a.prefix||K();if(e)return e=c2(c,e)||e,x4(U3.definitions,c,e)||x4(I.styles,c,e)}var U3=new O8;var q8=function(){u.autoReplaceSvg=!1,u.observeMutations=!1,e2(`noAuto`)};var P={noAuto:q8,config:u,dom:{i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return j?(e2(`beforeI2svg`,e),Q(`pseudoElements2svg`,e),Q(`i2svg`,e)):Promise.reject(/* @__PURE__ */ new Error(`Operation requires a DOM of some kind.`))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},c=e.autoReplaceSvgRoot;u.autoReplaceSvg===!1&&(u.autoReplaceSvg=!0),u.observeMutations=!0,y8(function(){V8({autoReplaceSvgRoot:c}),e2(`watch`,e)})}},parse:{icon:function(e){if(e===null)return null;if(T2(e)===`object`&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:c2(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var c=e[1].indexOf(`fa-`)===0?e[1].slice(3):e[1],l=H2(e[0]);return{prefix:l,iconName:c2(l,c)||c}}if(typeof e==`string`&&(e.indexOf(``.concat(u.cssPrefix,`-`))>-1||e.match(m8))){var r=I2(e.split(` `),{skipLookups:!0});return{prefix:r.prefix||K(),iconName:c2(r.prefix,r.iconName)||r.iconName}}if(typeof e==`string`){var i=K();return{prefix:i,iconName:c2(i,e)||e}}}},library:U3,findIconDefinition:i1,toHtml:L2};var V8=function(){var c=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,l=c===void 0?v:c;(Object.keys(I.styles).length>0||u.autoFetchSvg)&&j&&u.autoReplaceSvg&&P.dom.i2svg({node:l})};function E2(a,e){return Object.defineProperty(a,"abstract",{get:e}),Object.defineProperty(a,"html",{get:function(){return a.abstract.map(function(l){return L2(l)})}}),Object.defineProperty(a,"node",{get:function(){if(j){var l=v.createElement(`div`);return l.innerHTML=a.html,l.children}}}),a}function $8(a){var e=a.children,c=a.main,l=a.mask,r=a.attributes,i=a.styles,n=a.transform;if(v1(n)&&c.found&&!l.found){var t={x:c.width/c.height/2,y:.5};r.style=R2(f(f({},i),{},{"transform-origin":``.concat(t.x+n.x/16,`em `).concat(t.y+n.y/16,`em`)}))}return[{tag:`svg`,attributes:r,children:e}]}function X8(a){var e=a.prefix,c=a.iconName,l=a.children,r=a.attributes,i=a.symbol,n=i===!0?``.concat(e,`-`).concat(u.cssPrefix,`-`).concat(c):i;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:f(f({},r),{},{id:n}),children:l}]}]}function Y8(a){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(c){return c in a})}function h1(a){var e=a.icons,c=e.main,l=e.mask,r=a.prefix,i=a.iconName,n=a.transform,s=a.symbol,o=a.maskId,t=a.extra,z=a.watchable,m=z===void 0?!1:z,M=l.found?l:c,d=M.width,h=M.height,L=[u.replacementClass,i?``.concat(u.cssPrefix,`-`).concat(i):``].filter(function(U){return t.classes.indexOf(U)===-1}).filter(function(U){return U!==``||!!U}).concat(t.classes).join(` `),N={children:[],attributes:f(f({},t.attributes),{},{"data-prefix":r,"data-icon":i,class:L,role:t.attributes.role||`img`,viewBox:`0 0 `.concat(d,` `).concat(h)})};!Y8(t.attributes)&&!t.attributes[`aria-hidden`]&&(N.attributes[`aria-hidden`]=`true`),m&&(N.attributes[l2]=``);var x=f(f({},N),{},{prefix:r,iconName:i,main:c,mask:l,maskId:o,transform:n,symbol:s,styles:f({},t.styles)}),w=l.found&&c.found?Q(`generateAbstractMask`,x)||{children:[],attributes:{}}:Q(`generateAbstractIcon`,x)||{children:[],attributes:{}},B=w.children,r2=w.attributes;return x.children=B,x.attributes=r2,s?X8(x):$8(x)}function w4(a){var e=a.content,c=a.width,l=a.height,r=a.transform,i=a.extra,n=a.watchable,s=n===void 0?!1:n,o=f(f({},i.attributes),{},{class:i.classes.join(` `)});s&&(o[l2]=``);var t=f({},i.styles);v1(r)&&(t.transform=S8({transform:r,startCentered:!0,width:c,height:l}),t[`-webkit-transform`]=t.transform);var z=R2(t);z.length>0&&(o.style=z);var m=[];return m.push({tag:`span`,attributes:o,children:[e]}),m}function K8(a){var e=a.content,c=a.extra,l=f(f({},c.attributes),{},{class:c.classes.join(` `)}),r=R2(c.styles);r.length>0&&(l.style=r);var i=[];return i.push({tag:`span`,attributes:l,children:[e]}),i}var X2=I.styles;function n1(a){var e=a[0],c=a[1],i=B2(a.slice(4),1)[0],n=null;return Array.isArray(i)?n={tag:`g`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(j2.GROUP)},children:[{tag:`path`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(j2.SECONDARY),fill:`currentColor`,d:i[0]}},{tag:`path`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(j2.PRIMARY),fill:`currentColor`,d:i[1]}}]}:n={tag:`path`,attributes:{fill:`currentColor`,d:i}},{found:!0,width:e,height:c,icon:n}}var Q8={found:!1,width:512,height:512};function J8(a,e){!S3&&!u.showMissingIcons&&a&&console.error(`Icon with name "`.concat(a,`" and prefix "`).concat(e,`" is missing.`))}function s1(a,e){var c=e;return e===`fa`&&u.styleDefault!==null&&(e=K()),new Promise(function(l,r){if(c===`fa`){var i=W3(a)||{};a=i.iconName||a,e=i.prefix||e}if(a&&e&&X2[e]&&X2[e][a]){var n=X2[e][a];return l(n1(n))}J8(a,e),l(f(f({},Q8),{},{icon:u.showMissingIcons&&a?Q(`missingIconAbstract`)||{}:{}}))})}var k4=function(){};var o1=u.measurePerformance&&b2&&b2.mark&&b2.measure?b2:{mark:k4,measure:k4};var z2=`FA "7.3.1"`;var Z8=function(e){return o1.mark(``.concat(z2,` `).concat(e,` begins`)),function(){return _3(e)}};var _3=function(e){o1.mark(``.concat(z2,` `).concat(e,` ends`)),o1.measure(``.concat(z2,` `).concat(e),``.concat(z2,` `).concat(e,` begins`),``.concat(z2,` `).concat(e,` ends`))};var C1={begin:Z8,end:_3};var A2=function(){};function A4(a){return typeof(a.getAttribute?a.getAttribute(l2):null)==`string`}function a5(a){var e=a.getAttribute?a.getAttribute(u1):null,c=a.getAttribute?a.getAttribute(p1):null;return e&&c}function c5(a){return a&&a.classList&&a.classList.contains&&a.classList.contains(u.replacementClass)}function l5(){if(u.autoReplaceSvg===!0)return P2.replace;return P2[u.autoReplaceSvg]||P2.replace}function e5(a){return v.createElementNS(`http://www.w3.org/2000/svg`,a)}function r5(a){return v.createElement(a)}function q3(a){var c=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,l=c===void 0?a.tag===`svg`?e5:r5:c;if(typeof a==`string`)return v.createTextNode(a);var r=l(a.tag);Object.keys(a.attributes||[]).forEach(function(n){r.setAttribute(n,a.attributes[n])});return(a.children||[]).forEach(function(n){r.appendChild(q3(n,{ceFn:l}))}),r}function i5(a){var e=` `.concat(a.outerHTML,` `);return e=``.concat(e,`Font Awesome fontawesome.com `),e}var P2={replace:function(e){var c=e[0];if(c.parentNode)if(e[1].forEach(function(r){c.parentNode.insertBefore(q3(r),c)}),c.getAttribute(l2)===null&&u.keepOriginalSource){var l=v.createComment(i5(c));c.parentNode.replaceChild(l,c)}else c.remove()},nest:function(e){var c=e[0],l=e[1];if(~M1(c).indexOf(u.replacementClass))return P2.replace(e);var r=new RegExp(``.concat(u.cssPrefix,`-.*`));if(delete l[0].attributes.id,l[0].attributes.class){var i=l[0].attributes.class.split(` `).reduce(function(s,o){return o===u.replacementClass||o.match(r)?s.toSvg.push(o):s.toNode.push(o),s},{toNode:[],toSvg:[]});l[0].attributes.class=i.toSvg.join(` `),i.toNode.length===0?c.removeAttribute(`class`):c.setAttribute(`class`,i.toNode.join(` `))}var n=l.map(function(s){return L2(s)}).join(`
`);c.setAttribute(l2,``),c.innerHTML=n}};function P4(a){a()}function G3(a,e){var c=typeof e==`function`?e:A2;if(a.length===0)c();else{var l=P4;u.mutateApproach===o8&&(l=Y.requestAnimationFrame||P4),l(function(){var r=l5(),i=C1.begin(`mutate`);a.map(r),i(),c()})}}var x1=!1;function j3(){x1=!0}function f1(){x1=!1}var D2=null;function T4(a){if(p4&&u.observeMutations){var e=a.treeCallback,c=e===void 0?A2:e,l=a.nodeCallback,r=l===void 0?A2:l,i=a.pseudoElementsCallback,n=i===void 0?A2:i,s=a.observeMutationsRoot,o=s===void 0?v:s;D2=new p4(function(t){if(!x1){var z=K();f2(t).forEach(function(m){if(m.type===`childList`&&m.addedNodes.length>0&&!A4(m.addedNodes[0])&&(u.searchPseudoElements&&n(m.target),c(m.target)),m.type===`attributes`&&m.target.parentNode&&u.searchPseudoElements&&n([m.target],!0),m.type===`attributes`&&A4(m.target)&&~p8.indexOf(m.attributeName))if(m.attributeName===`class`&&a5(m.target)){var M=I2(M1(m.target)),d=M.prefix,h=M.iconName;m.target.setAttribute(u1,d||z),h&&m.target.setAttribute(p1,h)}else c5(m.target)&&r(m.target)})}}),j&&D2.observe(o,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function n5(){D2&&D2.disconnect()}function s5(a){var e=a.getAttribute(`style`),c=[];return e&&(c=e.split(`;`).reduce(function(l,r){var i=r.split(`:`),n=i[0],s=i.slice(1);return n&&s.length>0&&(l[n]=s.join(`:`).trim()),l},{})),c}function o5(a){var e=a.getAttribute(`data-prefix`),c=a.getAttribute(`data-icon`),l=a.innerText!==void 0?a.innerText.trim():``,r=I2(M1(a));return r.prefix||(r.prefix=K()),e&&c&&(r.prefix=e,r.iconName=c),r.iconName&&r.prefix||(r.prefix&&l.length>0&&(r.iconName=F8(r.prefix,a.innerText)||g1(r.prefix,T3(a.innerText))),!r.iconName&&u.autoFetchSvg&&a.firstChild&&a.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=a.firstChild.data)),r}function f5(a){return f2(a.attributes).reduce(function(c,l){return c.name!==`class`&&c.name!==`style`&&(c[l.name]=l.value),c},{})}function t5(){return{iconName:null,prefix:null,transform:O,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function F4(a){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},c=o5(a),l=c.iconName,r=c.prefix,i=c.rest,n=f5(a),s=r1(`parseNodeAttributes`,{},a);return f({iconName:l,prefix:r,transform:O,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:e.styleParser?s5(a):[],attributes:n}},s)}var m5=I.styles;function V3(a){var e=u.autoReplaceSvg===`nest`?F4(a,{styleParser:!1}):F4(a);return~e.extra.classes.indexOf(N3)?Q(`generateLayersText`,a,e):Q(`generateSvgReplacementMutation`,a,e)}function z5(){return[].concat(E(v3),E(L3))}function D4(a){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!j)return Promise.resolve();var c=v.documentElement.classList,l=function(m){return c.add(``.concat(v4,`-`).concat(m))},r=function(m){return c.remove(``.concat(v4,`-`).concat(m))},i=u.autoFetchSvg?z5():$4.concat(Object.keys(m5));i.includes(`fa`)||i.push(`fa`);var n=[`.`.concat(N3,`:not([`).concat(l2,`])`)].concat(i.map(function(z){return`.`.concat(z,`:not([`).concat(l2,`])`)})).join(`, `);if(n.length===0)return Promise.resolve();var s=[];try{s=f2(a.querySelectorAll(n))}catch(z){}if(s.length>0)l(`pending`),r(`complete`);else return Promise.resolve();var o=C1.begin(`onTree`),t=s.reduce(function(z,m){try{var M=V3(m);M&&z.push(M)}catch(d){S3||d.name===`MissingIcon`&&console.error(d)}return z},[]);return new Promise(function(z,m){Promise.all(t).then(function(M){G3(M,function(){l(`active`),l(`complete`),r(`pending`),typeof e==`function`&&e(),o(),z()})}).catch(function(M){o(),m(M)})})}function u5(a){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;V3(a).then(function(c){c&&G3([c],e)})}function p5(a){return function(e){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=(e||{}).icon?e:i1(e||{}),r=c.mask;return r&&(r=(r||{}).icon?r:i1(r||{})),a(l,f(f({},c),{},{mask:r}))}}var d5=function(e){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=c.transform,r=l===void 0?O:l,i=c.symbol,n=i===void 0?!1:i,s=c.mask,o=s===void 0?null:s,t=c.maskId,z=t===void 0?null:t,m=c.classes,M=m===void 0?[]:m,d=c.attributes,h=d===void 0?{}:d,L=c.styles,N=L===void 0?{}:L;if(e){var x=e.prefix,w=e.iconName,B=e.icon;return E2(f({type:`icon`},e),function(){return e2(`beforeDOMElementCreation`,{iconDefinition:e,params:c}),h1({icons:{main:n1(B),mask:o?n1(o.icon):{found:!1,width:null,height:null,icon:{}}},prefix:x,iconName:w,transform:f(f({},O),r),symbol:n,maskId:z,extra:{attributes:h,styles:N,classes:M}})})}};var M5={mixout:function(){return{icon:p5(d5)}},hooks:function(){return{mutationObserverCallbacks:function(c){return c.treeCallback=D4,c.nodeCallback=u5,c}}},provides:function(e){e.i2svg=function(c){var l=c.node,r=l===void 0?v:l,i=c.callback;return D4(r,i===void 0?function(){}:i)},e.generateSvgReplacementMutation=function(c,l){var r=l.iconName,i=l.prefix,n=l.transform,s=l.symbol,o=l.mask,t=l.maskId,z=l.extra;return new Promise(function(m,M){Promise.all([s1(r,i),o.iconName?s1(o.iconName,o.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(d){var h=B2(d,2),L=h[0],N=h[1];m([c,h1({icons:{main:L,mask:N},prefix:i,iconName:r,transform:n,symbol:s,maskId:t,extra:z,watchable:!0})])}).catch(M)})},e.generateAbstractIcon=function(c){var l=c.children,r=c.attributes,i=c.main,n=c.transform,s=c.styles,o=R2(s);o.length>0&&(r.style=o);var t;return v1(n)&&(t=Q(`generateAbstractTransformGrouping`,{main:i,transform:n,containerWidth:i.width,iconWidth:i.width})),l.push(t||i.icon),{children:l,attributes:r}}}};var v5={mixout:function(){return{layer:function(c){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=l.classes,i=r===void 0?[]:r;return E2({type:`layer`},function(){e2(`beforeDOMElementCreation`,{assembler:c,params:l});var n=[];return c(function(s){Array.isArray(s)?s.map(function(o){n=n.concat(o.abstract)}):n=n.concat(s.abstract)}),[{tag:`span`,attributes:{class:[``.concat(u.cssPrefix,`-layers`)].concat(E(i)).join(` `)},children:n}]})}}}};var L5={mixout:function(){return{counter:function(c){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=l.title,i=r===void 0?null:r,n=l.classes,s=n===void 0?[]:n,o=l.attributes,t=o===void 0?{}:o,z=l.styles,m=z===void 0?{}:z;return E2({type:`counter`,content:c},function(){return e2(`beforeDOMElementCreation`,{content:c,params:l}),K8({content:c.toString(),title:i,extra:{attributes:t,styles:m,classes:[``.concat(u.cssPrefix,`-layers-counter`)].concat(E(s))}})})}}}};var g5={mixout:function(){return{text:function(c){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=l.transform,i=r===void 0?O:r,n=l.classes,s=n===void 0?[]:n,o=l.attributes,t=o===void 0?{}:o,z=l.styles,m=z===void 0?{}:z;return E2({type:`text`,content:c},function(){return e2(`beforeDOMElementCreation`,{content:c,params:l}),w4({content:c,transform:f(f({},O),i),extra:{attributes:t,styles:m,classes:[``.concat(u.cssPrefix,`-layers-text`)].concat(E(s))}})})}}},provides:function(e){e.generateLayersText=function(c,l){var r=l.transform,i=l.extra,n=null,s=null;if(j4){var o=parseInt(getComputedStyle(c).fontSize,10),t=c.getBoundingClientRect();n=t.width/o,s=t.height/o}return Promise.resolve([c,w4({content:c.innerHTML,width:n,height:s,transform:r,extra:i,watchable:!0})])}}};var $3=new RegExp(`"`,`ug`);var B4=[1105920,1112319];var R4=f(f(f(f({},{FontAwesome:{normal:`fas`,400:`fas`}}),q0),n8),J0);var t1=Object.keys(R4).reduce(function(a,e){return a[e.toLowerCase()]=R4[e],a},{});var h5=Object.keys(t1).reduce(function(a,e){var c=t1[e];return a[e]=c[900]||E(Object.entries(c))[0][1],a},{});function C5(a){return T3(E(a.replace($3,``))[0]||``)}function x5(a){var e=a.getPropertyValue(`font-feature-settings`).includes(`ss01`),l=a.getPropertyValue(`content`).replace($3,``),r=l.codePointAt(0),i=r>=B4[0]&&r<=B4[1],n=l.length===2?l[0]===l[1]:!1;return i||n||e}function S5(a,e){var c=a.replace(/^['"]|['"]$/g,``).toLowerCase(),l=parseInt(e),r=isNaN(l)?`normal`:l;return(t1[c]||{})[r]||h5[c]}function H4(a,e){var c=``.concat(s8).concat(e.replace(`:`,`-`));return new Promise(function(l,r){if(a.getAttribute(c)!==null)return l();var n=f2(a.children).filter(function(W2){return W2.getAttribute(Z2)===e})[0],s=Y.getComputedStyle(a,e),o=s.getPropertyValue(`font-family`),t=o.match(z8),z=s.getPropertyValue(`font-weight`),m=s.getPropertyValue(`content`);if(n&&!t)return a.removeChild(n),l();if(t&&m!==`none`&&m!==``){var M=s.getPropertyValue(`content`),d=S5(o,z),h=C5(M),L=t[0].startsWith(`FontAwesome`),N=x5(s),x=g1(d,h),w=x;if(L){var B=D8(h);B.iconName&&B.prefix&&(x=B.iconName,d=B.prefix)}if(x&&!N&&(!n||n.getAttribute(u1)!==d||n.getAttribute(p1)!==w)){a.setAttribute(c,w),n&&a.removeChild(n);var r2=t5(),U=r2.extra;U.attributes[Z2]=e,s1(x,d).then(function(W2){var e0=h1(f(f({},r2),{},{icons:{main:W2,mask:O3()},prefix:d,iconName:w,extra:U,watchable:!0})),O2=v.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e===`::before`?a.insertBefore(O2,a.firstChild):a.appendChild(O2),O2.outerHTML=e0.map(function(r0){return L2(r0)}).join(`
`),a.removeAttribute(c),l()}).catch(r)}else l()}else l()})}function b5(a){return Promise.all([H4(a,`::before`),H4(a,`::after`)])}function N5(a){return a.parentNode!==document.head&&!~f8.indexOf(a.tagName.toUpperCase())&&!a.getAttribute(Z2)&&(!a.parentNode||a.parentNode.tagName!==`svg`)}var y5=function(e){return!!e&&x3.some(function(c){return e.includes(c)})};var w5=function(e){if(!e)return[];var c=/* @__PURE__ */ new Set,l=e.split(/,(?![^()]*\))/).map(function(o){return o.trim()});l=l.flatMap(function(o){return o.includes(`(`)?o:o.split(`,`).map(function(t){return t.trim()})});var r=k2(l),i;try{for(r.s();!(i=r.n()).done;){var n=i.value;if(y5(n)){var s=x3.reduce(function(o,t){return o.replace(t,``)},n);s!==``&&s!==`*`&&c.add(s)}}}catch(o){r.e(o)}finally{r.f()}return c};function I4(a){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(j){var c;if(e)c=a;else if(u.searchPseudoElementsFullScan)c=a.querySelectorAll(`*`);else{var l=/* @__PURE__ */ new Set,r=k2(document.styleSheets),i;try{for(r.s();!(i=r.n()).done;){var n=i.value;try{var s=k2(n.cssRules),o;try{for(s.s();!(o=s.n()).done;){var t=o.value,m=k2(w5(t.selectorText)),M;try{for(m.s();!(M=m.n()).done;){var d=M.value;l.add(d)}}catch(L){m.e(L)}finally{m.f()}}}catch(L){s.e(L)}finally{s.f()}}catch(L){u.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: `.concat(n.href,` (`).concat(L.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(L){r.e(L)}finally{r.f()}if(!l.size)return;var h=Array.from(l).join(`, `);try{c=a.querySelectorAll(h)}catch(L){}}return new Promise(function(L,N){var x=f2(c).filter(N5).map(b5),w=C1.begin(`searchPseudoElements`);j3(),Promise.all(x).then(function(){w(),f1(),L()}).catch(function(){w(),f1(),N()})})}}var k5={hooks:function(){return{mutationObserverCallbacks:function(c){return c.pseudoElementsCallback=I4,c}}},provides:function(e){e.pseudoElements2svg=function(c){var l=c.node,r=l===void 0?v:l;u.searchPseudoElements&&I4(r)}}};var E4=!1;var A5={mixout:function(){return{dom:{unwatch:function(){j3(),E4=!0}}}},hooks:function(){return{bootstrap:function(){T4(r1(`mutationObserverCallbacks`,{}))},noAuto:function(){n5()},watch:function(c){var l=c.observeMutationsRoot;E4?f1():T4(r1(`mutationObserverCallbacks`,{observeMutationsRoot:l}))}}}};var W4=function(e){return e.toLowerCase().split(` `).reduce(function(l,r){var i=r.toLowerCase().split(`-`),n=i[0],s=i.slice(1).join(`-`);if(n&&s===`h`)return l.flipX=!0,l;if(n&&s===`v`)return l.flipY=!0,l;if(s=parseFloat(s),isNaN(s))return l;switch(n){case`grow`:l.size=l.size+s;break;case`shrink`:l.size=l.size-s;break;case`left`:l.x=l.x-s;break;case`right`:l.x=l.x+s;break;case`up`:l.y=l.y-s;break;case`down`:l.y=l.y+s;break;case`rotate`:l.rotate=l.rotate+s}return l},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})};var P5={mixout:function(){return{parse:{transform:function(c){return W4(c)}}}},hooks:function(){return{parseNodeAttributes:function(c,l){var r=l.getAttribute(`data-fa-transform`);return r&&(c.transform=W4(r)),c}}},provides:function(e){e.generateAbstractTransformGrouping=function(c){var l=c.main,r=c.transform,i=c.containerWidth,n=c.iconWidth,s={transform:`translate(`.concat(i/2,` 256)`)},o=`translate(`.concat(r.x*32,`, `).concat(r.y*32,`) `),t=`scale(`.concat(r.size/16*(r.flipX?-1:1),`, `).concat(r.size/16*(r.flipY?-1:1),`) `),z=`rotate(`.concat(r.rotate,` 0 0)`),d={outer:s,inner:{transform:``.concat(o,` `).concat(t,` `).concat(z)},path:{transform:`translate(`.concat(n/2*-1,` -256)`)}};return{tag:`g`,attributes:f({},d.outer),children:[{tag:`g`,attributes:f({},d.inner),children:[{tag:l.icon.tag,children:l.icon.children,attributes:f(f({},l.icon.attributes),d.path)}]}]}}}};var Y2={x:0,y:0,width:`100%`,height:`100%`};function O4(a){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return a.attributes&&(a.attributes.fill||e)&&(a.attributes.fill=`black`),a}function T5(a){return a.tag===`g`?a.children:[a]}_8([N8,M5,v5,L5,g5,k5,A5,P5,{hooks:function(){return{parseNodeAttributes:function(c,l){var r=l.getAttribute(`data-fa-mask`),i=r?I2(r.split(` `).map(function(n){return n.trim()})):O3();return i.prefix||(i.prefix=K()),c.mask=i,c.maskId=l.getAttribute(`data-fa-mask-id`),c}}},provides:function(e){e.generateAbstractMask=function(c){var l=c.children,r=c.attributes,i=c.main,n=c.mask,s=c.maskId,o=c.transform,t=i.width,z=i.icon,m=n.width,M=n.icon,d=x8({transform:o,containerWidth:m,iconWidth:t}),h={tag:`rect`,attributes:f(f({},Y2),{},{fill:`white`})},L=z.children?{children:z.children.map(O4)}:{},N={tag:`g`,attributes:f({},d.inner),children:[O4(f({tag:z.tag,attributes:f(f({},z.attributes),d.path)},L))]},x={tag:`g`,attributes:f({},d.outer),children:[N]},w=`mask-`.concat(s||h4()),B=`clip-`.concat(s||h4()),r2={tag:`mask`,attributes:f(f({},Y2),{},{id:w,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[h,x]},U={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:B},children:T5(M)},r2]};return l.push(U,{tag:`rect`,attributes:f({fill:`currentColor`,"clip-path":`url(#`.concat(B,`)`),mask:`url(#`.concat(w,`)`)},Y2)}),{children:l,attributes:r}}}},{provides:function(e){var c=!1;Y.matchMedia&&(c=Y.matchMedia(`(prefers-reduced-motion: reduce)`).matches),e.missingIconAbstract=function(){var l=[],r={fill:`currentColor`},i={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};l.push({tag:`path`,attributes:f(f({},r),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var n=f(f({},i),{},{attributeName:`opacity`}),s={tag:`circle`,attributes:f(f({},r),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return c||s.children.push({tag:`animate`,attributes:f(f({},i),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:f(f({},n),{},{values:`1;0;1;1;0;1;`})}),l.push(s),l.push({tag:`path`,attributes:f(f({},r),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:c?[]:[{tag:`animate`,attributes:f(f({},n),{},{values:`1;0;0;0;0;1;`})}]}),c||l.push({tag:`path`,attributes:f(f({},r),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:f(f({},n),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:l}}}},{hooks:function(){return{parseNodeAttributes:function(c,l){var r=l.getAttribute(`data-fa-symbol`);return c.symbol=r===null?!1:r===``?!0:r,c}}}}],{mixoutsTo:P});P.noAuto;var X3=P.config;P.library;var Y3=P.dom;var K3=P.parse;P.findIconDefinition;P.toHtml;var Q3=P.icon;P.layer;P.text;P.counter;var E5=(()=>{class a{defaultPrefix=`fas`;fallbackIcon=null;fixedWidth;set autoAddCss(c){X3.autoAddCss=c,this._autoAddCss=c}get autoAddCss(){return this._autoAddCss}_autoAddCss=!0;static ɵfac=function(l){return new(l||a)};static ɵprov=se({token:a,factory:a.ɵfac,providedIn:`root`})}return a})();var W5=(()=>{class a{definitions={};addIcons(...c){for(let l of c){l.prefix in this.definitions||(this.definitions[l.prefix]={}),this.definitions[l.prefix][l.iconName]=l;for(let r of l.icon[2])typeof r==`string`&&(this.definitions[l.prefix][r]=l)}}addIconPacks(...c){for(let l of c){let r=Object.keys(l).map(i=>l[i]);this.addIcons(...r)}}getIconDefinition(c,l){return c in this.definitions&&l in this.definitions[c]?this.definitions[c][l]:null}static ɵfac=function(l){return new(l||a)};static ɵprov=se({token:a,factory:a.ɵfac,providedIn:`root`})}return a})();var O5=a=>{throw new Error(`Could not find icon with iconName=${a.iconName} and prefix=${a.prefix} in the icon library.`)};var U5=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")};var Z3=a=>a!=null&&(a===90||a===180||a===270||a===`90`||a===`180`||a===`270`);var _5=a=>{let e=Z3(a.rotate),c={[`fa-${a.animation}`]:a.animation!=null&&!a.animation.startsWith(`spin`),"fa-spin":a.animation===`spin`||a.animation===`spin-reverse`,"fa-spin-pulse":a.animation===`spin-pulse`||a.animation===`spin-pulse-reverse`,"fa-spin-reverse":a.animation===`spin-reverse`||a.animation===`spin-pulse-reverse`,"fa-pulse":a.animation===`spin-pulse`||a.animation===`spin-pulse-reverse`,"fa-fw":a.fixedWidth,"fa-border":a.border,"fa-inverse":a.inverse,"fa-layers-counter":a.counter,"fa-flip-horizontal":a.flip===`horizontal`||a.flip===`both`,"fa-flip-vertical":a.flip===`vertical`||a.flip===`both`,[`fa-${a.size}`]:a.size!=null,[`fa-rotate-${a.rotate}`]:e,"fa-rotate-by":a.rotate!=null&&!e,[`fa-pull-${a.pull}`]:a.pull!=null,[`fa-stack-${a.stackItemSize}`]:a.stackItemSize!=null};return Object.keys(c).map(l=>c[l]?l:null).filter(l=>l!=null)};var S1=/* @__PURE__ */ new WeakSet;var J3=`fa-auto-css`;function q5(a,e,c){if(!e.autoAddCss||S1.has(a))return;if(a.getElementById(J3)!=null){e.autoAddCss=!1,S1.add(a);return}let l=a.createElement(`style`);l.setAttribute(`type`,`text/css`),l.setAttribute(`id`,J3),c&&l.setAttribute(`nonce`,c),l.innerHTML=Y3.css();let r=a.head.childNodes,i=null;for(let n=r.length-1;n>-1;n--){let s=r[n],o=s.nodeName.toUpperCase();[`STYLE`,`LINK`].indexOf(o)>-1&&(i=s)}a.head.insertBefore(l,i),e.autoAddCss=!1,S1.add(a)}var G5=a=>a.prefix!==void 0&&a.iconName!==void 0;var j5=(a,e)=>G5(a)?a:Array.isArray(a)&&a.length===2?{prefix:a[0],iconName:a[1]}:{prefix:e,iconName:a};var V5=(()=>{class a{stackItemSize=sP(`1x`);size=sP();_effect=yu(()=>{if(this.size())throw new Error(`fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.`)});static ɵfac=function(l){return new(l||a)};static ɵdir=xE({type:a,selectors:[[`fa-icon`,`stackItemSize`,``],[`fa-duotone-icon`,`stackItemSize`,``]],inputs:{stackItemSize:[1,`stackItemSize`],size:[1,`size`]}})}return a})();var $5=(()=>{class a{size=sP();classes=tD(()=>{let c=this.size(),l=c?{[`fa-${c}`]:!0}:{};return q$1(G$1({},l),{"fa-stack":!0})});static ɵfac=function(l){return new(l||a)};static ɵcmp=(function(){return TE({type:a,selectors:[[`fa-stack`]],hostVars:2,hostBindings:function(r,i){r&2&&SI(i.classes())},inputs:{size:[1,`size`]},ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,i){r&1&&(fI(),pI(0))},encapsulation:2})})()}return a})();var R7=(()=>{class a{icon=aP();title=aP();animation=aP();mask=aP();flip=aP();size=aP();pull=aP();border=aP();inverse=aP();symbol=aP();rotate=aP();fixedWidth=aP();transform=aP();a11yRole=aP();renderedIconHTML=tD(()=>{let c=this.icon()??this.config.fallbackIcon;if(!c)return U5(),``;let l=this.findIconDefinition(c);if(!l)return``;let r=this.buildParams();q5(this.document,this.config,this.cspNonce);let i=Q3(l,r);return this.sanitizer.bypassSecurityTrustHtml(i.html.join(`
`))});cspNonce=b$1(Lg);document=b$1(No);sanitizer=b$1(Hi);config=b$1(E5);iconLibrary=b$1(W5);stackItem=b$1(V5,{optional:!0});stack=b$1($5,{optional:!0});constructor(){this.stack!=null&&this.stackItem==null&&console.error(`FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x" />.`)}findIconDefinition(c){let l=j5(c,this.config.defaultPrefix);if(`icon`in l)return l;return this.iconLibrary.getIconDefinition(l.prefix,l.iconName)??(O5(l),null)}buildParams(){let c=this.fixedWidth(),l={flip:this.flip(),animation:this.animation(),border:this.border(),inverse:this.inverse(),size:this.size(),pull:this.pull(),rotate:this.rotate(),fixedWidth:typeof c==`boolean`?c:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize():void 0},r=this.transform(),i=typeof r==`string`?K3.transform(r):r,n=this.mask(),s=n!=null?this.findIconDefinition(n):null,o={},t=this.a11yRole();t!=null&&(o.role=t);let z={};return l.rotate!=null&&!Z3(l.rotate)&&(z[`--fa-rotate-angle`]=`${l.rotate}`),{title:this.title(),transform:i,classes:_5(l),mask:s??void 0,symbol:this.symbol(),attributes:o,styles:z}}static ɵfac=function(l){return new(l||a)};static ɵcmp=TE({type:a,selectors:[[`fa-icon`]],hostAttrs:[1,`ng-fa-icon`],hostVars:2,hostBindings:function(l,r){l&2&&(pp(`innerHTML`,r.renderedIconHTML(),cy),ap(`title`,r.title()??void 0))},inputs:{icon:[1,`icon`],title:[1,`title`],animation:[1,`animation`],mask:[1,`mask`],flip:[1,`flip`],size:[1,`size`],pull:[1,`pull`],border:[1,`border`],inverse:[1,`inverse`],symbol:[1,`symbol`],rotate:[1,`rotate`],fixedWidth:[1,`fixedWidth`],transform:[1,`transform`],a11yRole:[1,`a11yRole`]},outputs:{icon:`iconChange`,title:`titleChange`,animation:`animationChange`,mask:`maskChange`,flip:`flipChange`,size:`sizeChange`,pull:`pullChange`,border:`borderChange`,inverse:`inverseChange`,symbol:`symbolChange`,rotate:`rotateChange`,fixedWidth:`fixedWidthChange`,transform:`transformChange`,a11yRole:`a11yRoleChange`},decls:0,vars:0,template:function(l,r){},encapsulation:2})}return a})();var H7=(()=>{class a{static ɵfac=function(l){return new(l||a)};static ɵmod=NE({type:a});static ɵinj=Cl({})}return a})();var W7={prefix:`fas`,iconName:`minus`,icon:[448,512,[8211,8722,10134,`subtract`],`f068`,`M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z`]};var O7={prefix:`fas`,iconName:`hand-fist`,icon:[384,512,[9994,`fist-raised`],`f6de`,`M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64zm-96 88l0-.6c9.4 5.4 20.3 8.6 32 8.6 13.2 0 25.4-4 35.6-10.8 8.7 24.9 32.5 42.8 60.4 42.8 11.7 0 22.6-3.1 32-8.6l0 8.6c0 52.3-25.1 98.8-64 128l0 96c0 17.7-14.3 32-32 32l-160 0c-17.7 0-32-14.3-32-32l0-78.4c-17.3-7.9-33.2-18.8-46.9-32.5L37.5 357.5C13.5 333.5 0 300.9 0 267l0-27c0-35.3 28.7-64 64-64l88 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-56 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l56 0c39.8 0 72-32.2 72-72z`]};var U7={prefix:`fas`,iconName:`xmark`,icon:[384,512,[128473,10005,10006,10060,215,`close`,`multiply`,`remove`,`times`],`f00d`,`M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z`]};var _7={prefix:`fas`,iconName:`dice-three`,icon:[448,512,[9858],`f527`,`M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 96a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm64 128a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm128 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z`]};var q7={prefix:`fas`,iconName:`plus`,icon:[448,512,[10133,61543,`add`],`2b`,`M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z`]};var K5=[`*`];var $7=(()=>{class a{constructor(){this.type=sP(`default`),this.isIconButton=sP(!1,{alias:`icon-button`,transform:pP}),this.hideBackground=sP(!1,{alias:`no-background`,transform:pP}),this.hasShadow=sP(!1,{alias:`elevated`,transform:pP})}static{this.ɵfac=function(l){return new(l||a)}}static{this.ɵcmp=TE({type:a,selectors:[[`uav-button`]],inputs:{type:[1,`type`],isIconButton:[1,`icon-button`,`isIconButton`],hideBackground:[1,`no-background`,`hideBackground`],hasShadow:[1,`elevated`,`hasShadow`]},ngContentSelectors:K5,decls:2,vars:8,template:function(l,r){l&1&&(fI(),Dc(0,`div`),pI(1),wc()),l&2&&(SI(r.type()),Tp(`icon-button`,r.isIconButton())(`no-background`,r.hideBackground())(`elevated`,r.hasShadow()))},styles:[`div[_ngcontent-%COMP%]{background-color:#484848;color:#fff;border-radius:25px;padding:.2rem .5rem;display:flex;align-items:center;justify-content:center;gap:1rem;width:fit-content;font-size:.8em;padding:.5rem 1rem;letter-spacing:1px}div.icon-button[_ngcontent-%COMP%]{padding:0;height:var(--%NS%icon-button-size, 2.5rem);width:var(--%NS%icon-button-size, 2.5rem)}div.no-background[_ngcontent-%COMP%]{background-color:unset}div.elevated[_ngcontent-%COMP%]{box-shadow:1px 2px #171717}div.primary[_ngcontent-%COMP%]{background-color:var(--%NS%primary-color)}`]})}}return a})();var a0=`adventurer`;var g2=il(a0,{end:10,gold:0,hab:0,maxEnd:10,heroOrder:`KAI`});var J7=(()=>{class a{constructor(){this.dexterity=Mo(g2.hab),this.endurance=Mo(g2.end),this.gold=Mo(g2.gold),this.maxEndurance=Mo(g2.maxEnd),this.heroOrder=Mo(g2.heroOrder),yu(()=>{let c={hab:this.dexterity(),end:this.endurance(),gold:this.gold(),maxEnd:this.maxEndurance(),heroOrder:this.heroOrder()};localStorage.setItem(a0,JSON.stringify(c))})}static{this.ɵfac=function(l){return new(l||a)}}static{this.ɵprov=fr({token:a,factory:a.ɵfac})}}return a})();function Q5(a,e){if(a&1){let c=cI();ri(0,`mat-form-field`,1)(1,`input`,2),Pv(),Op(`ngModelChange`,function(r){Zl(c);let i=uI();return WI(i.value,r)||(i.value=r),Yl(r)}),Ic()()}if(a&2){let c=uI();Zy(),Rp(`ngModel`,c.value),jv()}}var p9=(()=>{class a{constructor(){this.value=aP(0),this.min=sP(0),this.max=sP(),this.withInput=sP(!1,{transform:pP}),this.readonly=sP(!1,{transform:pP}),this.size=sP(`medium`)}addValue(c){let l=this.max(),r=this.min(),i=(this.value()??0)+c;l&&i>l||i<r||this.value.set(i)}static{this.ɵfac=function(l){return new(l||a)}}static{this.ɵcmp=TE({type:a,selectors:[[`uav-counter`]],inputs:{value:[1,`value`],min:[1,`min`],max:[1,`max`],withInput:[1,`withInput`],readonly:[1,`readonly`],size:[1,`size`]},outputs:{value:`valueChange`},decls:5,vars:1,consts:[[`matRipple`,``,1,`input__modifier`,`uav-unselectable`,3,`click`],[1,`uav-input-number`],[`matInput`,``,`type`,`number`,`min`,`0`,3,`ngModelChange`,`ngModel`]],template:function(l,r){l&1&&(ri(0,`div`,0),gp(`click`,function(){return r.addValue(-1)}),HI(1,`-`),Ic(),YE(2,Q5,2,1,`mat-form-field`,1),ri(3,`div`,0),gp(`click`,function(){return r.addValue(1)}),HI(4,`+`),Ic()),l&2&&(Zy(2),JE(r.withInput()?2:-1))},dependencies:[gu,Iv,Tb,Ya,Nc,Ib,lc,Ec,Bg],styles:[`[_nghost-%COMP%]{display:flex;width:fit-content;align-items:center;gap:.5rem}.input__modifier[_ngcontent-%COMP%]{border:1px solid var(--%NS%border-color);border-radius:var(--%NS%border-radius);cursor:pointer;display:flex;align-items:center;justify-content:center;width:1em;height:1em;font-size:x-large;font-family:sans-serif}.input__modifier[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{padding:.5rem .7rem;font-size:small;color:#989898}`]})}}return a})();var J5=[{key:`DAGGER`,name:`Poignard`},{key:`SPEAR`,name:`Lance`},{key:`MACE`,name:`Masse d'armes`},{key:`SHORTSWORD`,name:`Épée courte`},{key:`WARHAMMER`,name:`Marteau de guerre`},{key:`SWORD`,name:`Épée`},{key:`AXE`,name:`Hache`},{key:`SWORD`,name:`Épée`},{key:`STAFF`,name:`Bâton`},{key:`GLAIVE`,name:`Glaive`}];var m2=J5.filter((a,e)=>e!==5).sort((a,e)=>a.name.localeCompare(e.name));var c0=(()=>{class a{constructor(){this.adventureState=b$1(Lv),this.ownedWeapons=tD(()=>m2.filter(c=>this.adventureState.ownedWeapons().has(c.key))),this.availableWeapons=tD(()=>m2.filter(c=>!this.adventureState.ownedWeapons().has(c.key))),this.masteredWeaponKey=this.adventureState.masteredWeapon,this.masteredWeapon=tD(()=>{let c=this.masteredWeaponKey();return c?m2.find(l=>l.key===c):void 0})}obtainWeapon(c){this.adventureState.ownedWeapons.update(l=>(l.add(c),new Set(l)))}releaseWeapon(c){this.adventureState.ownedWeapons.update(l=>(l.delete(c),new Set(l)))}static{this.ɵfac=function(l){return new(l||a)}}static{this.ɵprov=fr({token:a,factory:a.ɵfac})}}return a})();function Z5(a,e){a&1&&(ri(0,`div`,0),HI(1,`Vous ne pouvez avoir que deux armes en votre possession`),Ic())}function a7(a,e){if(a&1){let c=cI();ri(0,`button`,6),gp(`click`,function(){Zl(c);let r=uI().$implicit,i=uI();return Yl(i.addToAdventurer(r))}),ri(1,`mat-icon`),HI(2,`add`),Ic()()}}function c7(a,e){if(a&1){let c=cI();ri(0,`button`,6),gp(`click`,function(){Zl(c);let r=uI().$implicit,i=uI();return Yl(i.removeFromAdventurer(r))}),ri(1,`mat-icon`),HI(2,`remove`),Ic()()}}function l7(a,e){}function e7(a,e){a&1&&(ri(0,`div`,5),HI(1,`Arme maîtrisée : +2 HAB`),Ic())}function r7(a,e){if(a&1){let c=cI();ri(0,`button`,6),gp(`click`,function(){Zl(c);let r=uI(2).$implicit,i=uI();return Yl(i.toggleMasteredWeapon(r))}),ri(1,`mat-icon`),HI(2,`star`),Ic()()}}function i7(a,e){if(a&1){let c=cI();ri(0,`button`,8),gp(`click`,function(){Zl(c);let r=uI(2).$implicit,i=uI();return Yl(i.toggleMasteredWeapon(r))}),ri(1,`mat-icon`),HI(2,`star`),Ic()()}}function n7(a,e){if(a&1&&YE(0,r7,3,0,`button`,2)(1,i7,3,0,`button`,7),a&2){uI();let c=qI(4);JE(c?0:1)}}function s7(a,e){if(a&1&&(ri(0,`div`,1),YE(1,a7,3,0,`button`,2),YE(2,c7,3,0,`button`,2),YE(3,l7,0,0),Lp(4),ri(5,`div`,3)(6,`div`,4),HI(7),Ic(),YE(8,e7,2,0,`div`,5),Ic(),YE(9,n7,2,1),Ic()),a&2){let c=e.$implicit,l=uI();Zy(),JE(l.canAdd()?1:-1),Zy(),JE(l.canDelete()?2:-1),Zy(),JE(l.canSelect()?3:-1),Zy();let r=GI(l.masteredWeapon()===c.key);Zy(3),Ap(c.name),Zy(),JE(r?8:-1),Zy(),JE(l.isEditing()?9:-1)}}function o7(a,e){a&1&&(ri(0,`div`),HI(1,`Aucune arme`),Ic())}var k9=(()=>{class a{constructor(){this.weaponService=b$1(c0),this.list=sP(`all`),this.canAdd=sP(!1,{transform:pP}),this.canDelete=sP(!1,{transform:pP}),this.canSelect=sP(!1,{transform:pP}),this.hasModifiers=sP(!1,{transform:pP}),this.selected=iP(),this.masteredWeapon=this.weaponService.masteredWeaponKey,this.weapons=tD(()=>({owned:this.weaponService.ownedWeapons(),available:this.weaponService.availableWeapons(),all:[...m2]})[this.list()]),this.isEditing=tD(()=>this.canAdd()||this.canDelete())}addToAdventurer(c){this.weaponService.obtainWeapon(c.key)}removeFromAdventurer(c){this.weaponService.releaseWeapon(c.key)}toggleMasteredWeapon(c){this.weaponService.masteredWeaponKey.set(c.key===this.masteredWeapon()?void 0:c.key)}static{this.ɵfac=function(l){return new(l||a)}}static{this.ɵcmp=TE({type:a,selectors:[[`uav-weapon-list`]],inputs:{list:[1,`list`],canAdd:[1,`canAdd`],canDelete:[1,`canDelete`],canSelect:[1,`canSelect`],hasModifiers:[1,`hasModifiers`]},outputs:{selected:`selected`},decls:4,vars:2,consts:[[1,`warning`],[1,`uav-table__row`],[`mat-mini-fab`,``],[1,`weapon`],[1,`weapon__name`],[1,`weapon__description`],[`mat-mini-fab`,``,3,`click`],[`mat-icon-button`,``],[`mat-icon-button`,``,3,`click`]],template:function(l,r){l&1&&(YE(0,Z5,2,0,`div`,0),tI(1,s7,10,7,`div`,1,eI),YE(3,o7,2,0,`div`)),l&2&&(JE(r.list()===`owned`&&r.weapons().length>2?0:-1),Zy(),nI(r.weapons()),Zy(2),JE(r.weapons().length?-1:3))},dependencies:[lh,fb,Ud],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%table-row-space)}.weapon[_ngcontent-%COMP%]{width:100%;display:flex;justify-content:space-between;flex-direction:column;gap:.5rem}.weapon[_ngcontent-%COMP%]   .weapon__description[_ngcontent-%COMP%]{font-size:.8rem;color:var(--%NS%text-description-color)}.warning[_ngcontent-%COMP%]{color:#e8d000;font-size:small;margin-bottom:1rem}`]})}}return a})();var b1=class{constructor(e,c,l){this.storageKey=e,this.storage=l,this.data=Mo(this.storage.get(e,c)),this.value=this.data.asReadonly()}getValue(){return this.data()}setValue(e){this.data.set(e),this.storage.set(this.storageKey,e)}persist(){this.storage.set(this.storageKey,this.data())}};var l0=class extends b1{constructor(e,c,l,r){super(e,c,r),this.comparatorPredicate=l}addValue(e){this.setValue([...this.getValue(),e])}removeValue(e){this.setValue(this.getValue().filter(c=>!this.comparatorPredicate(c,e)))}updateValue(e,c){let l=this.getValue().map(r=>this.comparatorPredicate(r,e)?c(r):r);this.setValue(l)}};var F9=(()=>{class a{get(c,l){let r=localStorage.getItem(c);if(r===null)return l;try{return JSON.parse(r)}catch(i){return l}}set(c,l){if(l===void 0){this.remove(c);return}localStorage.setItem(c,JSON.stringify(l))}remove(c){localStorage.removeItem(c)}static{this.ɵfac=function(l){return new(l||a)}}static{this.ɵprov=fr({token:a,factory:a.ɵfac})}}return a})();export{J7 as a,U7 as c,b1 as d,c0 as f,q7 as g,p9 as h,J5 as i,W7 as l,l0 as m,F9 as n,O7 as o,k9 as p,H7 as r,R7 as s,$7 as t,_7 as u};