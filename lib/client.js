window.__ModuleLoader__.load({id:`chuanban-dsh-theme-patch`,factory:require=>{
var module={exports:{}};var exports=module.exports;
Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});
/* Liquid Glass UI subset — MIT — https://github.com/bilalgursen/liquid-glass (see src/vendor/liquid-glass/NOTICE.md) */
var __CB_LIQUID_GLASS__=(function(){
var React=require("react");
var createElement=React.createElement;
var Fragment=React.Fragment||Symbol.for("react.fragment");
function makeJsx(){return function(type,props,key){var p=props||{};var out={};var hasKey=key!==undefined;for(var k in p){if(!Object.prototype.hasOwnProperty.call(p,k))continue;if(k==="key"){hasKey=true}else{out[k]=p[k]}}if(hasKey)out.key=key;var ch=p.children;if(ch===undefined)return createElement(type,out);return Array.isArray(ch)?createElement.apply(null,[type,out].concat(ch)):createElement(type,out,ch)}}
var jsx=makeJsx();
var jsxRuntime={jsx:jsx,jsxs:jsx,jsxDEV:jsx,Fragment:Fragment};
var module={exports:{}};
function localRequire(id){if(id==="react")return React;if(id==="react/jsx-runtime"||id==="react/jsx-dev-runtime")return jsxRuntime;return require(id)}
(function(module,exports,require){
/*! Liquid Glass UI subset — MIT License — https://github.com/bilalgursen/liquid-glass (commit 38ed8b9b2792e80cc6878230f395318a9c1d4d61). Generated file, see src/vendor/liquid-glass/NOTICE.md. */
var{defineProperty:O4,getOwnPropertyNames:d5,getOwnPropertyDescriptor:i5}=Object,n5=Object.prototype.hasOwnProperty;function l5($){return this[$]}var r5=($)=>{var J=(t4??=new WeakMap).get($),K;if(J)return J;if(J=O4({},"__esModule",{value:!0}),$&&typeof $==="object"||typeof $==="function"){for(var M of d5($))if(!n5.call(J,M))O4(J,M,{get:l5.bind($,M),enumerable:!(K=i5($,M))||K.enumerable})}return t4.set($,J),J},t4;var s5=($)=>$;function o5($,J){this[$]=s5.bind(null,J)}var a5=($,J)=>{for(var K in J)O4($,K,{get:J[K],enumerable:!0,configurable:!0,set:o5.bind(J,K)})};var H6={};a5(H6,{GlassSurfaceProvider:()=>S5,GlassStyles:()=>l4,GlassLayer:()=>p5,GLASS_CSS:()=>g5,DEFAULT_SURFACE:()=>L5});module.exports=r5(H6);var QQ=require("react");var t5=["TopLeft","TopRight","BottomRight","BottomLeft"];function e4($,J,K){let M=$.borderRadius;if(M&&!M.includes("%")&&!M.includes(" ")&&!M.includes("/"))return Math.min(parseFloat(M)||0,J/2,K/2);let j=$.borderTopLeftRadius;if(!j.includes("%")&&!j.includes(" ")&&j===$.borderTopRightRadius&&j===$.borderBottomRightRadius&&j===$.borderBottomLeftRadius)return Math.min(parseFloat(j)||0,J/2,K/2);return t5.map((U)=>{let[P="0",D=P]=$[`border${U}Radius`].split(" ");return{x:Math.max(0,E0(P,J)),y:Math.max(0,E0(D,K))}})}var Y5=($)=>typeof $==="number"?$>0:$.some((J)=>J.x>0&&J.y>0),e5=($,J)=>typeof $==="number"?Math.max(0,$-J):$.map((K)=>({x:Math.max(0,K.x-J),y:Math.max(0,K.y-J)})),p0=($)=>!!$&&$!=="transparent"&&!/rgba\(.*,\s*0\)$/.test($)&&!/\/\s*0\)$/.test($);function Q0($,J){let K=[],M=0,j=0;for(let U=0;U<$.length;U++){let P=$[U];if(P==="(")M++;else if(P===")")M--;else if(P===J&&M===0)K.push($.slice(j,U)),j=U+1}return K.push($.slice(j)),K.map((U)=>U.trim()).filter(Boolean)}var E0=($,J)=>$.endsWith("%")?J*parseFloat($)/100:parseFloat($)||0;function h0($,J){if(!$)return J/2;let K=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec($);if(K)return J*Number(K[1])/100+(K[2]==="-"?-1:1)*Number(K[3]);if(/^-?[\d.]/.test($))return E0($,J);return $==="left"||$==="top"?0:$==="right"||$==="bottom"?J:J/2}function w4($,J,K){let[M,j,U,P]=Q0($," ");if(P)return[M==="right"?J-h0(j,J):h0(j,J),U==="bottom"?K-h0(P,K):h0(P,K)];if(M==="top"||M==="bottom"||j==="left"||j==="right")[M,j]=[j,M];return[h0(M,J),h0(j,K)]}var J5=new WeakMap;function g0($,J=""){let K=J5.get($);if(K&&K.key===J)return K.ok;let M=!1;try{let j=document.createElement("canvas");j.width=j.height=1;let U=j.getContext("2d",{willReadFrequently:!0});if(U)U.drawImage($,0,0,1,1),U.getImageData(0,0,1,1),M=!0}catch{}return J5.set($,{key:J,ok:M}),M}var R4=new WeakMap;function v4($,J){if($.complete)return $.naturalWidth>0;if(!J)return!1;let K=R4.get($);if(!K){let M=K=new Set;R4.set($,M),$.addEventListener("load",()=>{R4.delete($),M.forEach((j)=>j())},{once:!0})}return K.add(J),!1}var J6=($)=>{try{let J=new URL($,location.href);return J.protocol==="data:"||J.protocol==="blob:"||J.origin===location.origin}catch{return!1}},I4=new Map;function M5($){let J=I4.get($);if(!J){if(I4.size>200)I4.clear();if(J=new Image,!J6($))J.crossOrigin="anonymous";J.decoding="async",J.src=$,I4.set($,J)}return J}function Q5($,J,K,M,j,U,P){let D=P.objectFit,G=j.w,N=j.h;if(D!=="fill"){let E=Math.min(j.w/K,j.h/M),v=D==="cover"?Math.max(j.w/K,j.h/M):D==="none"?1:D==="scale-down"?Math.min(1,E):E;G=K*v,N=M*v}let[X,_]=w4(P.objectPosition,j.w-G,j.h-N),T=Y5(U)||G>j.w+0.5||N>j.h+0.5;if(T)$.save(),$.beginPath(),$.roundRect(j.x,j.y,j.w,j.h,U),$.clip();if($.drawImage(J,j.x+X,j.y+_,G,N),T)$.restore()}var $5=new WeakMap,Z5=!1;function Q6($,J,K,M,j,U){if(Z5)return;let P=`${K}|${U}|${Math.round(M.w)}x${Math.round(M.h)}`,D=$5.get(J);if(!D||D.key!==P){let G=J.cloneNode(!0),N=[J,...J.querySelectorAll("*")],X=[G,...G.querySelectorAll("*")];N.forEach((T,E)=>{let v=getComputedStyle(T),b=X[E];b.removeAttribute("class"),b.style.fill=v.fill,b.style.stroke=v.stroke,b.style.animation="none"}),G.setAttribute("xmlns","http://www.w3.org/2000/svg"),G.setAttribute("width",String(M.w)),G.setAttribute("height",String(M.h)),G.style.color=K;let _=new Image;_.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(G))}`,D={key:P,image:_},$5.set(J,D)}if(!v4(D.image,j))return;if(g0(D.image))$.drawImage(D.image,M.x,M.y,M.w,M.h);else Z5=!0}function q5($,J){let K=[];for(let M of $){let j=Q0(M," "),U=[];while(j.length&&/^-?[\d.]+(%|px)$/.test(j[j.length-1]))U.unshift(j.pop());if(!j.length)continue;let P=j.join(" ").replace(/currentcolor/gi,J);if(!U.length)K.push({color:P,at:null,px:!1});for(let D of U)K.push({color:P,at:parseFloat(D),px:D.endsWith("px")})}return K.length>1?K:null}function B5($,J){let K=/^url\((['"]?)(.*)\1\)$/.exec($);if(K)return{kind:"url",src:K[2]};let M=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec($);if(!M)return null;let j=!!M[1],U=Q0(M[3],","),P=U[0]??"",D=P.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),G=D===""&&P!=="";if(M[2]==="linear"){let v=Math.PI,b="",i=G;if(/^to\s/.test(D)){let $J=/top/.test(D)?"t":/bottom/.test(D)?"b":"",L=/left/.test(D)?"l":/right/.test(D)?"r":"";if($J&&L)b=$J+L;else v={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[$J||L]??Math.PI;i=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(D)){let $J=parseFloat(D);v=D.endsWith("turn")?$J*Math.PI*2:D.endsWith("grad")?$J*Math.PI/200:D.endsWith("rad")?$J:$J*Math.PI/180,i=!0}let t=q5(i?U.slice(1):U,J);return t&&{kind:"linear",repeating:j,stops:t,angle:v,corner:b}}let N=G||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(D),[X="",_="center"]=N?D.split(/\s*\bat\s+/):[],T=X.match(/-?[\d.]+(px|%)/g)??[],E=q5(N?U.slice(1):U,J);return E&&{kind:"radial",repeating:j,stops:E,circle:/circle/.test(X)||T.length===1,extent:/(closest|farthest)-(side|corner)/.exec(X)?.[0]??"farthest-corner",size:T,at:_}}var H4=new Map;function $6($){let J=$.backgroundImage,K=/currentcolor/i.test(J)?`${J}|${$.color}`:J,M=H4.get(K);if(!M){if(H4.size>300)H4.clear();M=Q0(J,",").map((j)=>B5(j,$.color)),H4.set(K,M)}return M}function K5($){let J=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec($);if(J)return`rgba(${J[1]}, ${J[2]}, ${J[3]}, 0)`;let K=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec($);return K?`${K[1]} / 0)`:$}function V5($,J,K,M=1){let j=$.map((X)=>X.at===null?null:X.px?X.at/Math.max(J,0.000001):X.at/100);if(j[0]===null)j[0]=0;if(j[j.length-1]===null)j[j.length-1]=1;for(let X=1;X<j.length;X++){if(j[X]===null){let _=X;while(j[_]===null)_++;let T=j[X-1],E=Math.max(j[_],T);for(let v=X;v<_;v++)j[v]=T+(E-T)*(v-X+1)/(_-X+1)}j[X]=Math.max(j[X],j[X-1])}let U=[];$.forEach((X,_)=>{let T=j[_],E=$[_-1],v=$[_+1],b=!p0(X.color),i=b&&!!E&&p0(E.color),t=b&&!!v&&p0(v.color);if(i)U.push([T,K5(E.color)]);if(t)U.push([T,K5(v.color)]);if(!i&&!t)U.push([T,X.color])});let P=U[0][0],D=U[U.length-1][0],G=D-P;if(K&&G>0.0001){let X=Math.floor(-P/G),_=Math.ceil((M-P)/G)-X;if(_>200)return null;let T=U;U=[];for(let E=X;E<X+_;E++)for(let[v,b]of T)U.push([v+E*G,b]);P+=X*G,D=P+_*G}let N=Math.max(D-P,0.02/Math.max(J,0.000001));return{from:P,to:P+N,stops:U.map(([X,_])=>[Math.min(1,Math.max(0,(X-P)/N)),_])}}function X5($,J,K,M){if(J.kind==="linear"){let v=J.angle;if(J.corner){let u=Math.atan2(M,K);v={tr:u,br:Math.PI-u,bl:Math.PI+u,tl:-u}[J.corner]??u}let b=Math.sin(v),i=Math.cos(v),t=Math.abs(K*b)+Math.abs(M*i),$J=V5(J.stops,t,J.repeating);if(!$J)return;let L=(u)=>K/2+b*t*(u-0.5),A=(u)=>M/2-i*t*(u-0.5),l=$.createLinearGradient(L($J.from),A($J.from),L($J.to),A($J.to));for(let[u,VJ]of $J.stops)l.addColorStop(u,VJ);$.fillStyle=l,$.fillRect(0,0,K,M);return}let[j,U]=w4(J.at,K,M),P=[Math.abs(j),Math.abs(K-j)],D=[Math.abs(U),Math.abs(M-U)],G=J.extent.startsWith("closest")?Math.min:Math.max,N=G(...P),X=G(...D);if(J.size.length)N=E0(J.size[0],K),X=J.size[1]?E0(J.size[1],M):N;else if(J.circle)N=X=J.extent.endsWith("corner")?Math.hypot(N,X):G(N,X);else if(J.extent.endsWith("corner"))N*=Math.SQRT2,X*=Math.SQRT2;if(N<0.01||X<0.01)return;let _=V5(J.stops,N,J.repeating,Math.hypot(Math.max(...P)/N,Math.max(...D)/X));if(!_)return;let T=Math.max(0,N*_.from),E=$.createRadialGradient(0,0,T,0,0,Math.max(N*_.to,T+0.001));for(let[v,b]of _.stops)E.addColorStop(v,b);$.save(),$.translate(j,U),$.scale(1,X/N),$.fillStyle=E,$.fillRect(-j,-U*N/X,K,M*N/X),$.restore()}function Z6($,J,K,M,j){let U=$6(J),P=Q0(J.backgroundSize,","),D=Q0(J.backgroundPosition,","),G=Q0(J.backgroundRepeat,",");for(let N=U.length-1;N>=0;N--){let X=U[N];if(!X)continue;let _=null,T=K.w,E=K.h;if(X.kind==="url"){if(_=M5(X.src),!v4(_,j)||!g0(_))continue;T=_.naturalWidth,E=_.naturalHeight}let v=P[N%P.length]??"auto";if(v==="cover"||v==="contain"){let FJ=(v==="cover"?Math.max:Math.min)(K.w/T,K.h/E);T*=FJ,E*=FJ}else{let[FJ="auto",CJ="auto"]=Q0(v," "),wJ=T/E;if(FJ!=="auto")T=E0(FJ,K.w);if(CJ!=="auto")E=E0(CJ,K.h);if(_&&FJ!=="auto"&&CJ==="auto")E=T/wJ;if(_&&FJ==="auto"&&CJ!=="auto")T=E*wJ}if(!(T>=0.5&&E>=0.5))continue;let[b,i]=w4(D[N%D.length]??"0% 0%",K.w-T,K.h-E),t=G[N%G.length]??"repeat",[$J,L=$J]=t.split(" "),A=t!=="repeat-y"&&$J!=="no-repeat",l=t!=="repeat-x"&&L!=="no-repeat",u=K.x+b,VJ=K.y+i,e=A?Math.floor((M.x-u)/T):0,YJ=A?Math.floor((M.x+M.w-u-0.01)/T):0,EJ=l?Math.floor((M.y-VJ)/E):0,yJ=l?Math.floor((M.y+M.h-VJ-0.01)/E):0;if((YJ-e+1)*(yJ-EJ+1)>400)continue;try{for(let FJ=EJ;FJ<=yJ;FJ++)for(let CJ=e;CJ<=YJ;CJ++){if($.save(),$.translate(u+CJ*T,VJ+FJ*E),_)$.drawImage(_,0,0,T,E);else X5($,X,T,E);$.restore()}}catch{$.restore()}}}function q6($,J,K,M,j,U,P,D){let G=J.textContent??"",N=G.replace(/\s+/g," ").trim();if(!N)return;D.selectNodeContents(J);let X=[...D.getClientRects()].filter((L)=>L.width>0.5);if(!X.some(P))return;let _=K.textTransform;if(_==="uppercase")N=N.toLocaleUpperCase(U);else if(_==="lowercase")N=N.toLocaleLowerCase(U);else if(_==="capitalize")N=N.replace(/(^|\s)(\S)/g,(L,A,l)=>A+l.toUpperCase());let T=K.direction==="rtl";if($.font=`${K.fontStyle} ${K.fontWeight} ${K.fontSize} ${K.fontFamily}`,"letterSpacing"in $)$.letterSpacing=K.letterSpacing==="normal"?"0px":K.letterSpacing;$.direction=T?"rtl":"ltr",$.textAlign="left",$.fillStyle=K.color,$.textBaseline="alphabetic";let E=$.measureText("Hgİş"),v=E.fontBoundingBoxAscent,b=E.fontBoundingBoxDescent,i=$.measureText(" ").width,t=N.split(" "),$J=0;return X.forEach((L,A)=>{let l="";if(A===X.length-1)l=t.slice($J).join(" ");else while($J<t.length){let e=l?`${l} ${t[$J]}`:t[$J];if(l&&$.measureText(e).width>L.width+1)break;l=e,$J++}if(!l||!P(L))return;let u=A===0&&!T&&/^\s/.test(G)&&L.width-$.measureText(l).width>i*0.5?i:0,VJ=L.top-j+(L.height-(v+b))/2+v;$.fillText(l,L.left-M+u,VJ)}),X}var J0;function K6($,J,K,M){let j=$.getTransform(),U=j.a,P=j.d,D=Math.max(0,Math.floor(J.x*U+j.e)),G=Math.max(0,Math.floor(J.y*P+j.f)),N=Math.min($.canvas.width,Math.ceil((J.x+J.w)*U+j.e))-D,X=Math.min($.canvas.height,Math.ceil((J.y+J.h)*P+j.f))-G;if(N<1||X<1)return;let _=Math.ceil(M*U*3);J0??=document.createElement("canvas"),J0.width=N+2*_,J0.height=X+2*_;let T=J0.getContext("2d");if(!T)return;T.imageSmoothingEnabled=!1,T.drawImage($.canvas,D,G,N,X,_,_,N,X),T.drawImage(J0,_,_,1,X,0,_,_,X),T.drawImage(J0,_+N-1,_,1,X,_+N,_,_,X),T.drawImage(J0,0,_,N+2*_,1,0,0,N+2*_,_),T.drawImage(J0,0,_+X-1,N+2*_,1,0,_+X,N+2*_,_),$.save(),$.beginPath(),$.roundRect(J.x,J.y,J.w,J.h,K),$.clip(),$.setTransform(1,0,0,1,0,0),$.globalAlpha=1,$.clearRect(D,G,N,X),$.filter=`blur(${M*U}px)`,$.drawImage(J0,D-_,G-_),$.restore()}function V6($,J){let K=$.maskImage||$.webkitMaskImage;if(!K||K==="none"||!K.includes("gradient("))return null;if(Q0(K,",").length!==1)return null;let M=$.maskSize||"auto",j=$.maskPosition||"0% 0%";if(M!=="auto"&&M!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(j))return null;let P=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(K)?J.w:J.h,D=K.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(N,X,_,T)=>`${P*Number(X)/100+(_==="-"?-1:1)*Number(T)}px`);if(D.includes("calc("))return null;let G=B5(D,$.color);return G&&G.kind!=="url"?G:null}var F6=[],k4=0;function j6($,J,K,M){let j=$.getTransform(),U=Math.max(0,Math.floor(J.x*j.a+j.e)),P=Math.max(0,Math.floor(J.y*j.d+j.f)),D=Math.min($.canvas.width,Math.ceil((J.x+J.w)*j.a+j.e))-U,G=Math.min($.canvas.height,Math.ceil((J.y+J.h)*j.d+j.f))-P;if(D<1||G<1)return;let N=F6[k4]??=[document.createElement("canvas"),document.createElement("canvas")],X=N.map((E)=>{return E.width=D,E.height=G,E.getContext("2d")}),[_,T]=X;if(!_||!T)return void M();_.drawImage($.canvas,U,P,D,G,0,0,D,G),$.save(),$.beginPath(),$.rect(J.x,J.y,J.w,J.h),$.clip(),k4++;try{M()}finally{k4--,$.restore()}T.drawImage($.canvas,U,P,D,G,0,0,D,G);try{for(let[E,v]of[[_,"destination-out"],[T,"destination-in"]])E.globalCompositeOperation=v,E.setTransform(j.a,0,0,j.d,j.e-U+J.x*j.a,j.f-P+J.y*j.d),X5(E,K,J.w,J.h),E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over"}catch{return}$.save(),$.setTransform(1,0,0,1,0,0),$.globalAlpha=1,$.filter="none",$.clearRect(U,P,D,G),$.drawImage(N[0],U,P),$.globalCompositeOperation="lighter",$.drawImage(N[1],U,P),$.restore()}function Y6($,J){let K=$.position!=="static",M=(K||J)&&$.zIndex!=="auto"?parseInt($.zIndex,10)||0:0;if(M)return[M<0?0:3,M];return[K||$.opacity!=="1"||$.transform!=="none"||$.filter!=="none"||$.isolation==="isolate"||($.backdropFilter||"none")!=="none"?2:1,0]}function M6($,J){if(!$||$==="none")return null;let K=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec($);if(K){let b=new Path2D;return b.addPath(new Path2D(K[1]),new DOMMatrix().translate(J.x,J.y)),b}let M=/^inset\((.*)\)$/s.exec($);if(!M)return null;let[j,U=""]=M[1].split(/\s+round\s+/),P=(b,i)=>b.endsWith("%")?parseFloat(b)/100*i:parseFloat(b)||0,D=j.trim().split(/\s+/),G=P(D[0],J.h),N=P(D[1]??D[0],J.w),X=P(D[2]??D[0],J.h),_=P(D[3]??D[1]??D[0],J.w),T=Math.max(0,J.w-_-N),E=Math.max(0,J.h-G-X),v=new Path2D;return v.roundRect(J.x+_,J.y+G,T,E,Math.min(U?P(U.trim().split(/\s+/)[0],Math.min(T,E)):0,T/2,E/2)),v}var B6=["Top","Right","Bottom","Left"],m0=($,J)=>[2*$[0]-J[0],2*$[1]-J[1]],F5=($)=>$.width<=0||$.height<=0||$.width<=1&&$.height<=1,y4;function X6($){if(y4?.of===$)return y4.is;let J;try{J=Intl.getCanonicalLocales($)[0]}catch{}return y4={of:$,is:J},J}var j5=4;function u4($,J,K){let{origin:M,region:j,pinnedIn:U,skip:P,onStale:D,cacheKey:G=document.documentElement.className,found:N}=K,X=M.left,_=M.top,T=[],E=(L)=>!j||L.right>j.left&&L.left<j.right&&L.bottom>j.top&&L.top<j.bottom,v=X6(document.documentElement.lang),b=document.createRange(),i=(L,A,l=!1,u=getComputedStyle(L),VJ)=>{if(P?.(L))return;let e=u.display;if(e==="none"||u.visibility==="hidden")return;let YJ=A*Number(u.opacity);if(YJ<0.01)return;let EJ=l||L===J?"":u.position;if(EJ==="fixed"||EJ==="sticky"){T.push({element:L,opacity:A}),N?.pinned.push(L);return}let yJ=()=>{let UJ=/flex|grid/.test(e),o=[];if(u.contentVisibility==="hidden")return;let CQ=L instanceof HTMLDetailsElement&&!L.open?L.querySelector(":scope > summary"):void 0;for(let MJ of L.childNodes){if(CQ!==void 0&&MJ!==CQ)continue;if(!(MJ instanceof Element)){o.push({node:MJ,childStyle:null,layer:1,z:0});continue}let ZJ=getComputedStyle(MJ),_J,$Q=ZJ.position;if($Q!=="fixed"&&$Q!=="sticky"&&ZJ.display!=="contents"){if(_J=MJ.getBoundingClientRect(),F5(_J)||!E(_J))continue}let[a,KQ]=Y6(ZJ,UJ);o.push({node:MJ,childStyle:ZJ,layer:a,z:KQ,rect:_J})}o.sort((MJ,ZJ)=>MJ.layer-ZJ.layer||MJ.z-ZJ.z);for(let{node:MJ,childStyle:ZJ,rect:_J}of o)if(ZJ)i(MJ,YJ,!1,ZJ,_J);else if(MJ.nodeType===Node.TEXT_NODE){$.globalAlpha=YJ;let $Q=q6($,MJ,u,X,_,v,E,b),a=N?.within;if(a&&!N.text&&$Q&&p0(u.color))N.text=$Q.some((KQ)=>Math.min(KQ.right,a.right)-Math.max(KQ.left,a.left)>j5&&Math.min(KQ.bottom,a.bottom)-Math.max(KQ.top,a.top)>j5)}};if(e==="contents"){yJ();return}let FJ=VJ??L.getBoundingClientRect();if(F5(FJ)||!E(FJ))return;if(N){if(l)N.touched=!0;else if(!N.loose){let UJ=L.style;N.loose=u.animationName!=="none"||u.backgroundImage!=="none"&&u.backgroundAttachment.includes("fixed")||!!UJ&&!!(UJ.transform||UJ.translate||UJ.rotate||UJ.scale)}}let CJ={x:FJ.left-X,y:FJ.top-_,w:FJ.width,h:FJ.height},wJ=M6(u.clipPath,CJ);if(wJ)$.save(),$.clip(wJ);try{let UJ=V6(u,CJ);if(UJ)j6($,CJ,UJ,()=>$J(L,u,FJ,CJ,YJ,yJ,e==="inline"));else $J(L,u,FJ,CJ,YJ,yJ,e==="inline")}finally{if(wJ)$.restore()}},t=(L,A,l)=>{let u=L.backgroundClip!=="text",VJ=u?L.backgroundColor:"";if(u&&p0(VJ))$.beginPath(),$.roundRect(A.x,A.y,A.w,A.h,l()),$.fillStyle=VJ,$.fill();if(u&&L.backgroundImage!=="none"){let e={...A};if(j)e.x=Math.max(A.x,j.left-X),e.y=Math.max(A.y,j.top-_),e.w=Math.min(A.x+A.w,j.right-X)-e.x,e.h=Math.min(A.y+A.h,j.bottom-_)-e.y;let YJ=L.backgroundAttachment.includes("fixed")?{x:-X,y:-_,w:innerWidth,h:innerHeight}:A;$.save(),$.beginPath(),$.roundRect(A.x,A.y,A.w,A.h,l()),$.clip(),Z6($,L,YJ,e,D),$.restore()}if(L.borderWidth!=="0px"){let e=B6.map((o)=>({width:parseFloat(L[`border${o}Width`])||0,line:L[`border${o}Style`],color:L[`border${o}Color`]})),[YJ,EJ,yJ,FJ]=e.map((o)=>o.width),CJ=e.every((o)=>o.width===YJ&&o.line===e[0].line&&o.color===e[0].color),wJ=[[A.x,A.y],[A.x+A.w,A.y],[A.x+A.w,A.y+A.h],[A.x,A.y+A.h]],UJ=[[A.x+FJ,A.y+YJ],[A.x+A.w-EJ,A.y+YJ],[A.x+A.w-EJ,A.y+A.h-yJ],[A.x+FJ,A.y+A.h-yJ]];e.forEach(({width:o,line:CQ,color:MJ},ZJ)=>{if(!(o>0)||CQ==="none"||!p0(MJ)||CJ&&ZJ>0)return;if($.save(),$.beginPath(),CJ)$.roundRect(A.x+o/2,A.y+o/2,A.w-o,A.h-o,e5(l(),o/2));else{let[_J,$Q,a,KQ]=[wJ[ZJ],wJ[(ZJ+1)%4],UJ[(ZJ+1)%4],UJ[ZJ]];if(Y5(l()))$.roundRect(A.x,A.y,A.w,A.h,l()),$.clip(),$.beginPath();for(let[fQ,R0]of[m0(_J,KQ),m0($Q,a),m0(a,$Q),m0(KQ,_J)])$.lineTo(fQ,R0);$.clip(),$.beginPath();let uQ=[(_J[0]+KQ[0])/2,(_J[1]+KQ[1])/2],Z0=[($Q[0]+a[0])/2,($Q[1]+a[1])/2];$.moveTo(...m0(uQ,Z0)),$.lineTo(...m0(Z0,uQ))}$.lineWidth=o,$.strokeStyle=MJ,$.setLineDash(CQ==="dashed"?[4,3]:[]),$.stroke(),$.restore()})}},$J=(L,A,l,u,VJ,e,YJ)=>{let EJ,yJ=()=>EJ??=e4(A,l.width,l.height),FJ=/blur\(([\d.]+)px\)/.exec(A.backdropFilter);if(FJ)K6($,u,yJ(),Number(FJ[1]));$.globalAlpha=VJ;let CJ=YJ?L.getClientRects():void 0;if(CJ&&CJ.length>1){let UJ=(A.boxDecorationBreak||A.getPropertyValue("-webkit-box-decoration-break"))==="clone",o=A.direction==="rtl",CQ=0;for(let ZJ of CJ)CQ+=ZJ.width;let MJ=0;for(let ZJ of CJ){let _J={x:ZJ.left-X,y:ZJ.top-_,w:ZJ.width,h:ZJ.height};if($.save(),$.beginPath(),$.rect(_J.x,_J.y,_J.w,_J.h),$.clip(),!UJ)_J.x-=o?CQ-MJ-ZJ.width:MJ,_J.w=CQ;MJ+=ZJ.width;let $Q;t(A,_J,()=>$Q??=e4(A,_J.w,_J.h)),$.restore()}}else t(A,u,yJ);if(L instanceof SVGSVGElement){Q6($,L,A.color,u,D,G);return}if(L instanceof HTMLCanvasElement){if(L.width&&L.height&&g0(L))$.drawImage(L,u.x,u.y,u.w,u.h);return}if(L instanceof HTMLImageElement){let UJ=L.currentSrc||L.src;if(!UJ)return;let o=L.complete&&L.naturalWidth&&g0(L,UJ)?L:M5(UJ);if(v4(o,D)&&g0(o,UJ))Q5($,o,o.naturalWidth,o.naturalHeight,u,yJ(),A);return}if(L instanceof HTMLVideoElement){if(L.readyState>=2&&L.videoWidth&&g0(L,L.currentSrc))Q5($,L,L.videoWidth,L.videoHeight,u,yJ(),A);return}let wJ=L!==J&&A.overflow!=="visible"&&L!==document.body&&L!==document.documentElement;if(wJ)$.save(),$.beginPath(),$.roundRect(u.x,u.y,u.w,u.h,yJ()),$.clip();if(e(),wJ)$.restore()};i(J,1);for(let L=0;L<T.length;L++){if(U){let A=T[L].element.getBoundingClientRect();if(!(A.right>U.left&&A.left<U.right&&A.bottom>U.top&&A.top<U.bottom))continue}i(T[L].element,T[L].opacity,!0)}$.globalAlpha=1}function W5($,J,K,M,j){u4($,J,{...j,origin:K,region:{left:K.left-M,top:K.top-M,right:K.left+K.width+M,bottom:K.top+K.height+M}})}function vQ($,J,{omega:K,zeta:M},j){let U=$.x-J;if(M>0.9995){let G=$.v+K*U,N=Math.exp(-K*j);$.x=J+(U+G*j)*N,$.v=($.v-K*G*j)*N}else{let G=K*Math.sqrt(1-M*M),N=($.v+M*K*U)/G,X=Math.exp(-M*K*j),_=Math.cos(G*j),T=Math.sin(G*j),E=(U*_+N*T)*X;$.x=J+E,$.v=X*G*(N*_-U*T)-M*K*E}let P=Math.max(1,Math.abs(J)),D=Math.abs($.x-J)<0.0005*P&&Math.abs($.v)<0.005*P;if(D)$.x=J,$.v=0;return!D}var j4={amount:3.55,stack:3,select:0.45,selectReach:1.6,selectSpread:1.2,selectLeave:0.5,reach:1.65,spread:3,hold:0.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:0.9,coverUntil:0.1,coverFadeSpeed:10,halo:0.35},QJ={line:1,band:0.7,depth:0.58,fall:1,soft:1,gain:1.8,dim:0.65,under:0.08,underFull:0.24,reach:0.55,reachMin:24,reachMax:96,near:0.25,mid:0.35,far:0.4,bounce:0.6,tint:1,fade:600},b4={...j4,reach:0.7,spread:0.7,riseSpeed:24,coverUntil:0.5},W6={hold:0.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},z5={...j4,stack:3.5,hold:0.5},L6={...b4,stack:z5.stack,hold:z5.hold},WQ={on:!0,strength:0.3,strengthDark:0.16,press:1,size:0.9,sizeMin:36,sizeMax:180,rise:0.24,riseBounce:0.2,fade:0.42},gQ={press:{omega:16,zeta:0.6},hoverX:{omega:17,zeta:0.42},hoverY:{omega:12,zeta:0.34},dropletOut:{omega:5,zeta:0.72},dropletIn:{omega:13,zeta:0.7},budBody:{omega:9,zeta:0.6},budOut:{omega:10.8,zeta:0.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:0.75},drag:{omega:40,zeta:0.999}},LJ={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:0.15,reach:3,reachPerPx:0.04,reachMax:10,resistance:0.55,follow:0.18,followPerPx:0.0005,release:0.5,releaseBounce:0.42,stretch:0.5,stretchPerSpeed:0.00007,stretchPerDrift:0.00005,smallStretchMax:0.2,stretchMax:0.12,driftIn:12,driftOut:10},lQ={on:!0,reach:1.2,reachMin:2,reachMax:6,light:0.07,lightFade:1};function x4($){if(!lQ.on)return 0;return Math.min(Math.max(lQ.reach*$,lQ.reachMin),Math.max(lQ.reachMin,lQ.reachMax))}var pQ={wait:0.117,lead:0.05,stagger:0.02,from:0.5,seed:0.35,grown:0.55,grownStep:0.05,overshoot:0.06,softness:0.26},f4=new WeakSet;var N5=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function U5($,J,K=0.55){if(!(J>0))return 0;return Math.sign($)*J*(1-1/(Math.abs($)*K/J+1))}var mJ=($,J,K)=>$+(J-$)*K,f=($,J=0,K=1)=>Math.max(J,Math.min(K,$)),mQ=($,J,K)=>{let M=f((K-$)/(J-$));return M*M*(3-2*M)},S0=($,J,K)=>[mJ($[0],J[0],K),mJ($[1],J[1],K),mJ($[2],J[2],K)],D5=($)=>`rgb(${Math.round($[0]*255)} ${Math.round($[1]*255)} ${Math.round($[2]*255)})`,z6=($)=>!!$&&$!=="transparent"&&!/rgba\(.*,\s*0\)$/.test($)&&!/\/\s*0\)$/.test($);function P5($){for(let J=$;J;J=J.parentElement){let K=getComputedStyle(J).backgroundColor;if(z6(K))return K}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var c0=120,_5=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],U6=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,_6=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,G5=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
#ifdef FACE
uniform vec4 uTab;
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
// How much its light leans to the pointer's side; under 0, the light is the kit's own.
uniform float uFaceAim;
// How much of the glass is the face (under 1: laid over the lens's own), how far its frost gathers,
// and how far past the body it fades out over a blob.
uniform vec3 uFaceMore;
// Coloured glass: its colour and how much of it. How far the rim parts the colours; 1 = corners that ease into the edges.
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
// The frame of a Card on another glass (GlassLens.frame): its light, its dark line; how much of it the body takes; 1 = there is one.
uniform vec4 uFrame;
uniform vec2 uFrameOn;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
// The lifted lens of a tab bar (GlassTabBar): the optics of github.com/unzoid/liquid-glass (MIT,
// notice in glass-tab-bar-motion.ts), its numbers as they stand, in CSS px. Two rays per point:
// the bar and the page behind it pass round the lens, not magnified, pushed out past the rim
// they were near (so the bar's own edge bends in towards the middle), while the labels on the
// front layer are magnified and curl in at the rim.
// uTab: how far the lens is up, its size with it, the magnification, 1 = dark glass.
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
// A thin line that fades out from the edge towards positive d.
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
// A gaussian edge: 0 far below x, 1 far above it.
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The light on a frosted face, from straight above: a faint shade inside the lit edge and along
// the flanks, a sheen just inside the top and the bottom, and a thin line of light on the rim.
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  // (Below 0: the kit's own light is laid on it instead, in main.)
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  // (follow: how much of it comes from the pointer's side, on the glass that asks for it.)
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  // The side the pointer is on is the lit one, the far side only answers it.
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
// The dark line just outside the rim, over what lies there: darkest on the flanks.
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
// A capsule: the way out at a point, and how far out it is.
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  // (On dark glass the ink takes some of the light behind it.)
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
// What the lens shows at a point. (Its light, rim and shadow are the kit's own, or tabFace's.)
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  // The colours part along the rim: seven images, each in its share of the spectrum.
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
// The lens over a bar with a frosted face: its light goes with the bar's. Outside it, a soft ring
// of shadow just past its lower edge, and a hairline round it.
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
// Corners that ease into the edges: a squircle at smoothing 0.8125, that of
// github.com/unzoid/liquid-glass (corners.glsl, MIT, notice in glass-surface.tsx), its fit as it
// stands. A corner of radius r keeps a circular arc in its middle and leaves it over a stretch that
// reaches (1 + s) r along each edge; a side too short for that eases in less (s). psi: the angle
// round the arc's centre from the edge's own axis. Returns rho / r and its slope.
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  // The corner lies between the rays (1, -s.y) and (-s.x, 1).
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

#ifdef FACE
// The frost of a frosted face: as frosted, averaged as colour^gamma (uFaceBend.w).
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
// A frosted face at a point (design units) d from the rim, n the way out there. frost: what lies behind,
// already bent and blurred. The tone, the colour around it caught by the rim, and the light.
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  // (No lift: clear glass, which has no tone of its own.)
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  // The outermost point sees both sides of the edge.
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  // Colour brighter than what is under the rim, up to 60px off, spills onto it.
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    // (Read from the picture of the surroundings: the glass's own ends well before that.)
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      // Sharp glass: a narrow fan of points, so that one stroke counts for little.
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  // Laid over the lens's own glass: that one is drawn too, and has the frost's own pass to itself.
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  // Where the frame of a Card goes: all of the shape, or what came out of the body.
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      // The light of a press is the kit's own (GLOW, LIGHT).
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
    }
  }
#endif

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    // Under the kit's own light: everything below is what liquid glass gets.
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    // Colour brighter than what is under the rim spills onto it, as on the Card. (It is read from
    // the glass's own picture of the page, so from no further off than that has room for.)
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function G6(){let $=document.createElement("canvas"),J=$.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!J)return null;let K=(Q,Z)=>{let V=J.createShader(Q);if(!V)return null;return J.shaderSource(V,Z),J.compileShader(V),V},M=K(J.VERTEX_SHADER,U6),j=K(J.FRAGMENT_SHADER,G5),U=J.createProgram();if(!M||!j||!U)return null;if(J.attachShader(U,M),J.attachShader(U,j),J.linkProgram(U),!J.getProgramParameter(U,J.LINK_STATUS)){for(let Q of[M,j])if(!J.getShaderParameter(Q,J.COMPILE_STATUS))console.warn("[liquid-glass] shader failed to compile",J.getShaderInfoLog(Q));return null}J.useProgram(U),J.bindBuffer(J.ARRAY_BUFFER,J.createBuffer()),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),J.STATIC_DRAW);let P=J.getAttribLocation(U,"a");J.enableVertexAttribArray(P),J.vertexAttribPointer(P,2,J.FLOAT,!1,0,0);let D=()=>{let Q=document.createElement("canvas");return{canvas:Q,ctx:Q.getContext("2d")}},G=(Q)=>{J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,Q?J.LINEAR_MIPMAP_LINEAR:J.LINEAR)},N=(Q)=>{let Z=J.createTexture();if(J.bindTexture(J.TEXTURE_2D,Z),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,new Uint8Array(4)),G(Q),Q)J.generateMipmap(J.TEXTURE_2D);return Z},X=D(),_=(Q,Z,V,F)=>{if(Q.tex&&Q.w===Z&&Q.h===V)return J.bindTexture(J.TEXTURE_2D,Q.tex),!1;if(Q.tex)J.deleteTexture(Q.tex);return Q.tex=J.createTexture(),J.bindTexture(J.TEXTURE_2D,Q.tex),G(F),J.texStorage2D(J.TEXTURE_2D,F?Math.floor(Math.log2(Math.max(Z,V)))+1:1,J.RGBA8,Z,V),Q.w=Z,Q.h=V,!0},T=(Q,Z,V,F)=>{let{width:W,height:Y}=Z;if(_(Q,W,Y,V))F=null;if(F&&X.ctx){let q=Math.min(W,Math.max(X.canvas.width,F.w)),C=Math.min(Y,Math.max(X.canvas.height,F.h));if(X.canvas.width!==q||X.canvas.height!==C)X.canvas.width=q,X.canvas.height=C;F={x:Math.min(F.x,W-q),y:Math.min(F.y,Y-C),w:q,h:C};let H=X.ctx;H.globalCompositeOperation="copy",H.imageSmoothingEnabled=!1,H.drawImage(Z,F.x,F.y,F.w,F.h,0,0,F.w,F.h),J.texSubImage2D(J.TEXTURE_2D,0,F.x,Y-F.y-F.h,J.RGBA,J.UNSIGNED_BYTE,X.canvas)}else F=null,J.texSubImage2D(J.TEXTURE_2D,0,0,0,J.RGBA,J.UNSIGNED_BYTE,Z);if(V)J.generateMipmap(J.TEXTURE_2D);return F??null},E=D(),v=D();if(!E.ctx||!v.ctx)return null;let b=12,i=new Map,t=0,$J=(Q,Z)=>{let V=D();return V.canvas.width=Q,V.canvas.height=Z,V},L=(Q,Z,V,F)=>{let W=`${Q}x${Z}|${V}x${F}`,Y=i.get(W);if(!Y){if(i.size>=b){let q="",C=1/0;for(let[O,x]of i)if(x.used<C)[q,C]=[O,x.used];let H=i.get(q);for(let O of H?[H.back,H.front]:[])if(O)O.canvas.width=O.canvas.height=0;i.delete(q)}i.set(W,Y={back:$J(Q,Z),front:null,used:0})}if(V&&!Y.front)Y.front=$J(V,F);return Y.used=++t,Y},A={most:2},l=(Q,Z)=>{let V=Q.refraction;if(!V||Q.blob?.material||f(V.blurMix??1)<1)return 0;let F=Math.max(0,V.blur??0)*Math.min(1,Math.max(0.05,Q.tune?.frostEdge??1))*Z;return F>0?f(Math.floor(Math.log2(F*0.8)-0.5),0,A.most):0},u=new Map,VJ=D();if(!VJ.ctx)return null;let e=[],YJ=new Map,EJ=0.5,yJ=new Set,FJ=0.25,CJ=2,wJ=document.createElement("canvas"),UJ=wJ.getContext("2d",{willReadFrequently:!0}),o=(Q)=>{if(!UJ)return null;let Z=Math.max(1,Math.round(Q.width*FJ)),V=Math.max(1,Math.round(Q.height*FJ));if(wJ.width<Z||wJ.height<V)wJ.width=Math.max(wJ.width,Z),wJ.height=Math.max(wJ.height,V);return UJ.globalCompositeOperation="copy",UJ.imageSmoothingQuality="high",UJ.drawImage(Q,0,0,Q.width,Q.height,0,0,Z,V),UJ.getImageData(0,0,Z,V).data},CQ=(Q,Z)=>{if(Q.length!==Z.length)return!0;for(let V=0;V<Q.length;V++)if(Math.abs(Q[V]-Z[V])>CJ)return!0;return!1},MJ,ZJ=()=>{if(MJ!==void 0)return MJ;MJ=null;let Q=K(J.FRAGMENT_SHADER,_6),Z=J.createProgram(),V=J.createFramebuffer();if(!Q||!Z||!V)return null;if(J.attachShader(Z,M),J.attachShader(Z,Q),J.bindAttribLocation(Z,P,"a"),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))return null;return J.useProgram(Z),J.uniform1i(J.getUniformLocation(Z,"uWas"),4),J.uniform1i(J.getUniformLocation(Z,"uNext"),5),J.useProgram(m.program),MJ={program:Z,at:J.getUniformLocation(Z,"uMix"),fbo:V,sure:!1}},_J=(Q)=>{[Q.pic,Q.next]=[Q.next,Q.pic],Q.since=0},$Q=(Q,Z,V,F)=>{let W=ZJ();if(!W)return _J(Q);if(J.activeTexture(J.TEXTURE4),J.bindTexture(J.TEXTURE_2D,Q.was.tex),J.activeTexture(J.TEXTURE5),J.bindTexture(J.TEXTURE_2D,Q.next.tex),J.activeTexture(J.TEXTURE2),_(Q.pic,Q.w,Q.h,!0),J.bindFramebuffer(J.FRAMEBUFFER,W.fbo),J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Q.pic.tex,0),!W.sure){if(W.sure=!0,J.checkFramebufferStatus(J.FRAMEBUFFER)!==J.FRAMEBUFFER_COMPLETE)return J.bindFramebuffer(J.FRAMEBUFFER,null),MJ=null,_J(Q)}J.viewport(0,0,Q.w,Q.h),J.useProgram(W.program),J.uniform4f(W.at,Q.dx,Q.dy,Z,0),J.drawArrays(J.TRIANGLES,0,3),J.bindFramebuffer(J.FRAMEBUFFER,null),J.useProgram(m.program),J.viewport(0,0,V,F),J.generateMipmap(J.TEXTURE_2D)},a=400,KQ=2000,uQ=!1,Z0=!1,fQ={back:N(!0),front:N(!1)};J.activeTexture(J.TEXTURE3),J.bindTexture(J.TEXTURE_2D,fQ.front),J.activeTexture(J.TEXTURE0);let R0=120,k0={reach:48,after:600};J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!0),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let ZQ={area:150000,sigma:5,texel:2.5,most:3},k={tex:null,fbo:null,w:0,h:0,broken:!1},d0=(Q,Z)=>{if(k.broken)return!1;if(k.tex&&k.w>=Q&&k.h>=Z)return!0;let V=Math.max(k.w,Q),F=Math.max(k.h,Z);if(k.tex)J.deleteTexture(k.tex);return k.tex=J.createTexture(),J.activeTexture(J.TEXTURE3),J.bindTexture(J.TEXTURE_2D,k.tex),G(!1),J.texStorage2D(J.TEXTURE_2D,1,J.RGBA8,V,F),k.fbo??=J.createFramebuffer(),J.bindFramebuffer(J.FRAMEBUFFER,k.fbo),J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,k.tex,0),k.broken=J.checkFramebufferStatus(J.FRAMEBUFFER)!==J.FRAMEBUFFER_COMPLETE,J.bindFramebuffer(J.FRAMEBUFFER,null),k.w=V,k.h=F,!k.broken},HJ=(Q)=>{return J.useProgram(Q),J.uniform1i(J.getUniformLocation(Q,"uBack"),0),J.uniform1i(J.getUniformLocation(Q,"uFront"),1),J.uniform1i(J.getUniformLocation(Q,"uAround"),2),J.uniform1i(J.getUniformLocation(Q,"uFrostPic"),3),{program:Q,at:new Map,held:new Map,frostPassAt:J.getUniformLocation(Q,"uFrostPass"),frostPassHeld:0}},AQ=HJ(U),m=AQ,g,bQ=()=>{if(g!==void 0)return;g=null;let Q=K(J.FRAGMENT_SHADER,G5.replace(`
`,`
#define FACE
`)),Z=J.createProgram();if(!Q||!Z)return;J.attachShader(Z,M),J.attachShader(Z,Q),J.bindAttribLocation(Z,P,"a"),J.linkProgram(Z),g={started:Z}},q0=()=>{if(bQ(),!g)return AQ;if(g.ready)return g.ready;if(J.getProgramParameter(g.started,J.LINK_STATUS))return g.ready=m=HJ(g.started);return console.warn("[liquid-glass] the frosted surface failed to compile",J.getAttachedShaders(g.started)?.map((Q)=>J.getShaderInfoLog(Q)).join(" ")),g=null,AQ},i0=(Q)=>{let{at:Z}=m;if(!Z.has(Q))Z.set(Q,J.getUniformLocation(m.program,Q));return Z.get(Q)??null},VQ=[],TQ=[],zQ=[],I=(Q,Z,V,F,W)=>{TQ.push(Q),zQ.push(V===void 0?1:F===void 0?2:W===void 0?3:4),VQ.push(Z,V??0,F??0,W??0)},n0=()=>{let{held:Q}=m;for(let Z=0;Z<TQ.length;Z++){let V=Z*4,F=VQ[V],W=VQ[V+1],Y=VQ[V+2],q=VQ[V+3],C=Q.get(TQ[Z]);if(C&&C[0]===F&&C[1]===W&&C[2]===Y&&C[3]===q)continue;if(!C)Q.set(TQ[Z],C=[F,W,Y,q]);else[C[0],C[1],C[2],C[3]]=[F,W,Y,q];let H=i0(TQ[Z]);if(zQ[Z]===1)J.uniform1f(H,F);else if(zQ[Z]===2)J.uniform2f(H,F,W);else if(zQ[Z]===3)J.uniform3f(H,F,W,Y);else J.uniform4f(H,F,W,Y,q)}},OQ=new WeakMap,oJ=new Set,UQ=window.matchMedia("(prefers-reduced-motion: reduce)"),z0=!1,rQ=document.createElement("canvas");rQ.width=rQ.height=1;let xQ=rQ.getContext("2d",{willReadFrequently:!0}),K0=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,sQ=new Map,S=(Q)=>{if(!xQ)return[1,1,1,1];let Z=K0.test(Q)&&!/currentcolor/i.test(Q),V=Z?sQ.get(Q):void 0;if(V)return[V[0],V[1],V[2],V[3]];let F=document.createElement("span");F.style.color=Q,document.body.appendChild(F);let W=getComputedStyle(F).color;F.remove(),xQ.clearRect(0,0,1,1),xQ.fillStyle=W,xQ.fillRect(0,0,1,1);let[Y,q,C,H]=xQ.getImageData(0,0,1,1).data;if(Z){if(sQ.size>400)sQ.clear();sQ.set(Q,[Y/255,q/255,C/255,H/255])}return[Y/255,q/255,C/255,H/255]},DJ={x:0,y:0,active:!1,moved:!1,mix:0},BJ={x:0,y:0,over:null,id:-1},nJ=new Map,V0=!1,gJ=(Q)=>Q.canvas.parentElement,AJ=(Q)=>!!Q.blob&&Math.abs(BJ.x-(Q.sx-Q.bodyX+Q.blob.x))<=Q.blob.hx&&Math.abs(BJ.y-(Q.sy+Q.blob.y))<=Q.blob.hy,y0=(Q,Z)=>{if((Math.abs(BJ.x-Z.sx)>Z.hx||Math.abs(BJ.y-Z.sy)>Z.hy)&&!AJ(Z))return!1;if(Z.free)return!0;let V=gJ(Q);return!!V&&BJ.over instanceof Node&&V.contains(BJ.over)&&!V.matches(':disabled, [data-disabled], [aria-disabled="true"]')},S4=(Q)=>{let Z=gJ(Q);for(let[V,F]of nJ){let W=gJ(V);if(V!==Q&&!F.free&&V.visible&&Z&&W&&W!==Z&&Z.contains(W)&&y0(V,F))return!1}return!0},l0=(Q,Z,V)=>{let F=nJ.get(Q);if(!F)return!1;let W=F.press||F.key,Y=WQ.on&&W?WQ.press:0;if(V){let q=F.glow.x!==Y;return F.glow.x=Y,F.glow.v=0,q}return vQ(F.glow,Y,W?{omega:2*Math.PI/Math.max(WQ.rise,0.01),zeta:f(1-WQ.riseBounce,0.05,1)}:{omega:2*Math.PI/Math.max(WQ.fade,0.01),zeta:1},Z)},U0=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",_Q=new Map,F0=(Q,Z=!1)=>{if(Z)return{...F0(Q),...W6};if(Q<=0)return j4;if(Q>=1)return b4;let V={...j4};for(let F of Object.keys(V))V[F]=mJ(j4[F],b4[F],Q);return V},oQ=(Q,Z,V,F,W,Y=!1,q=!1)=>{let C=gJ(Q);if(!C)return null;let H=_Q.get(Q);if(!H)_Q.set(Q,H={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let O=C.getBoundingClientRect();if(H.glow.x<0.08)H.spread.x=H.spread.v=0;H.x=Z===void 0?0:f(Z-(O.left+O.width/2),-O.width/2,O.width/2),H.y=V===void 0?0:f(V-(O.top+O.height/2),-O.height/2,O.height/2),H.choice=!!F,H.halo=Y,H.brief=q,H.height=(F??W??C).offsetHeight,H.small=F?0:1-mQ(2,2.4,(W??C).offsetWidth/Math.max(H.height,1));let x=F0(H.small,H.brief),h=Q.button===!0?1:Q.flash??1;return H.level=Math.min(Math.max(H.glow.x,0)+(F?x.select:h),x.stack*h),H.hold=x.hold,R(),H},_0=(Q,Z,V)=>{let F=_Q.get(Q);if(!F)return!1;if(V){let O=F.glow.x!==0;return F.glow.x=F.glow.v=F.spread.x=F.spread.v=F.hold=0,O}let W=F.by!==-1||F.key||F.hold>0,Y=F.hold>0;F.hold=Math.max(0,F.hold-Z);let q=F0(F.small,F.brief),C=vQ(F.glow,W?F.level:0,{omega:W?q.riseSpeed:q.fadeSpeed,zeta:1},Z),H=vQ(F.spread,W||F.glow.x>0.004?1:0,{omega:q.spreadSpeed,zeta:1},Z);return Y||C||H&&F.glow.x>0.004},j0=(Q)=>{let Z=_Q.get(Q);if(!Z||Z.glow.x<=0.004)return;let V=F0(Z.small,Z.brief),F=Math.max(0.5,Q.grow??1),W=f(Z.spread.x),Y=Z.choice?V.selectReach+V.selectSpread*W:V.reach+V.spread*W;return{x:Z.x/F,y:Z.y/F,r:Z.height*Y,amount:Math.max(0,Z.glow.x)*V.amount,blob:1,halo:Z.halo?{around:"body",amount:V.halo}:void 0}},jQ=new Map,Y0=(Q)=>{let Z=jQ.get(Q);if(!Z)jQ.set(Q,Z={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""});return Z},r0=(Q,Z)=>{let V=Q.getBoundingClientRect();return{x:V.left+V.width/2-Z.x.x,y:V.top+V.height/2-Z.y.x}},RQ=(Q,Z)=>{Z.by=null,Q.held=!1},aQ=(Q,Z,V)=>{let F=jQ.get(Q);if(!F&&Q.grow===void 0)return!1;let W=gJ(Q);if(!W)return!1;let Y=F??Y0(Q);if(Y.by&&(Q.pull!==!0||!LJ.on))RQ(Q,Y);let q=1,C=1,H=!1;if(V)Y.x.x=Y.x.v=Y.y.x=Y.y.v=Y.driftX=Y.driftY=0;else if(Y.by||Y.x.x!==0||Y.y.x!==0||Y.x.v!==0||Y.y.v!==0||Y.driftX!==0||Y.driftY!==0){let bJ=Math.max(W.offsetWidth,1),d=Math.max(W.offsetHeight,1),SJ=Math.max(bJ,d),pJ=SJ<=LJ.smallUntil,cJ=0,aJ=0,r=Y.by;if(r){let vJ=r0(W,Y),yQ=pJ?r.nowX-r.x-(vJ.x-r.cx):r.nowX-f(r.nowX,vJ.x-bJ/2,vJ.x+bJ/2),NQ=pJ?r.nowY-r.y-(vJ.y-r.cy):r.nowY-f(r.nowY,vJ.y-d/2,vJ.y+d/2),X0=pJ?LJ.smallReach+LJ.smallReachPerPx*SJ:Math.min(LJ.reachMax,LJ.reach+LJ.reachPerPx*SJ);if(cJ=U5(yQ,X0,LJ.resistance),aJ=U5(NQ,X0,LJ.resistance),Z>0)Y.driftX+=((vJ.x-r.lastX)/Z-Y.driftX)*Math.min(1,Z*LJ.driftIn),Y.driftY+=((vJ.y-r.lastY)/Z-Y.driftY)*Math.min(1,Z*LJ.driftIn);r.lastX=vJ.x,r.lastY=vJ.y}else Y.driftX=Math.abs(Y.driftX)<1?0:Y.driftX*Math.exp(-Z*LJ.driftOut),Y.driftY=Math.abs(Y.driftY)<1?0:Y.driftY*Math.exp(-Z*LJ.driftOut);let n=r?{omega:2*Math.PI/(LJ.follow+LJ.followPerPx*r.size),zeta:1}:{omega:2*Math.PI/LJ.release,zeta:1-LJ.releaseBounce},eQ=vQ(Y.x,cJ,n,Z),MQ=vQ(Y.y,aJ,n,Z),tJ=pJ?LJ.smallStretchMax:LJ.stretchMax,T0=(vJ,yQ,NQ)=>Math.min(tJ,LJ.stretch*Math.abs(vJ.x)/yQ+LJ.stretchPerSpeed*Math.abs(vJ.v)+LJ.stretchPerDrift*Math.abs(NQ)),eJ=T0(Y.x,bJ,Y.driftX),WJ=T0(Y.y,d,Y.driftY);q=(1+eJ)/Math.sqrt(1+WJ),C=(1+WJ)/Math.sqrt(1+eJ),H=!!r||eQ||MQ||Y.driftX!==0||Y.driftY!==0}let O=Math.abs(Y.x.x)>0.01||Math.abs(Y.y.x)>0.01,x=`${Y.x.x.toFixed(3)}px`,h=`${Y.y.x.toFixed(3)}px`,B=!O?"":Y.own?`calc(${Y.own[0]} + ${x}) calc(${Y.own[1]??"0px"} + ${h})`:`${x} ${h}`,w=Q.grow??1,c=Math.abs(q-1)<0.0001&&Math.abs(C-1)<0.0001,y=c?w===1?"":w.toFixed(4):`${(w*q).toFixed(5)} ${(w*C).toFixed(5)}`;if(B!==Y.moved||y!==Y.scaled)H=!0;if(B!==Y.moved)W.style.translate=Y.moved=B;if(y!==Y.scaled)W.style.scale=Y.scaled=y;let IJ=Q.pulled??(Q.pulled={x:0,y:0,sx:1,sy:1});return IJ.x=O?Y.x.x:0,IJ.y=O?Y.y.x:0,IJ.sx=c?1:q,IJ.sy=c?1:C,H},w0=(Q)=>{let Z=DJ.x-Q.screenX,V=DJ.y-Q.screenY,F=Math.hypot(Z,V),W=Q.cursorLight||Q.face?.follow?DJ.mix:0;return{aim:W>0&&F>0.5?Math.round(Math.atan2(V,Z)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:W}},s0=(Q,Z)=>{let V=WQ.on&&Z.pointerLight!==!1?f(Q.glow.x):0;if(V<=0)return null;let F=0.2126*Z.surface[0]+0.7152*Z.surface[1]+0.0722*Z.surface[2],W=Q.onBlob&&Q.blob?Math.max(Q.blob.hx,Q.blob.hy):Math.max(Z.hx,Z.hy),Y=f(WQ.size*2*W,WQ.sizeMin,Math.max(WQ.sizeMin,WQ.sizeMax));return[Q.x,Q.y,Y,V*f(mJ(WQ.strengthDark,WQ.strength,mQ(0.25,0.6,F)))]},G0=4,N0=Array.from({length:G0},(Q,Z)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map((V)=>`${V}[${Z}]`)),z4=Array.from({length:G0},(Q,Z)=>`uNearPair[${Z}]`),cQ=N0[0].length*4+2,hQ=(Q)=>Q.refraction?Q.strength*Math.max(0,Q.tune?.mirror??1)*f((1-(Q.face?.kitLight??Q.refraction.frost))/0.4):0,dQ=(Q)=>{let Z=Q.reflection?f(Q.reflection.height*QJ.reach,QJ.reachMin,Math.max(QJ.reachMin,QJ.reachMax)):0;return{deep:Math.max(0.01,QJ.depth)*Math.max(1,Math.min(Q.hx,Q.hy,Z||1/0)),reach:hQ(Q)>0&&Q.reflection?Z:0,soft:Math.max(0,QJ.soft)*Z}},qQ=new Map,o0=new Set,LQ=!1,U4=(Q,Z)=>{let V=gJ(Q);if(!V||!Z||Z.width<2||Z.height<2)return null;let F=Z.scale&&Z.scale>0?Z.scale:1,W=Math.max(0,Math.min(Z.radius,Z.hx-0.5,Z.hy-0.5)),Y=Z.refraction?(Z.band??0)*Z.unit:0;return{v:Q,m:Z,host:V,dialog:V.closest('dialog, [role="dialog"], [role="alertdialog"]'),g:F,sx:Z.screenX,sy:Z.screenY,x:Z.screenX+Z.bodyX*F,y:Z.screenY,hx:Math.max(Z.hx,0.5*Z.unit)*F,hy:Math.max(Z.hy,0.5*Z.unit)*F,r:W*F,fr:Math.min(Math.max(W,Y),Math.max(0,Math.min(Z.hx,Z.hy)-0.5))*F,rest:c0*Z.unit*F,du:Z.unit*F}},v0=(Q)=>Number.parseInt(getComputedStyle(Q).zIndex)||0,a0=(Q,Z,V,F,W)=>{let Y=1/Q.du,q=Z.m,C=q.refraction,H=q.border?Math.max(0,q.borderWidth??1):0,O=q.border??q.color;W.push((Z.x-Q.sx)*Y,(Z.y-Q.sy)*Y,Z.hx*Y,Z.hy*Y),W.push(Z.r*Y,Z.fr*Y,Math.max(V*Y,0.001),Math.max(q.bevel,2)*Z.du*Y),W.push(q.color[0],q.color[1],q.color[2],C?f(C.frost):0),W.push(O[0],O[1],O[2],H>0?f(q.borderAlpha??1):0),W.push((C?.refract??0)*Z.du*Y,C?1:0,H*Z.g*Y,w0(q).aim),W.push(q.shadow*q.strength,q.shadowSoftness*Z.du*Y,q.shadowOffset*Z.du*Y,Z.du*Y);let x=dQ(q),h=hQ(Q.m);W.push(x.deep*Z.g*Y,x.reach*Z.g*Y,x.soft*Z.g*Y,h>0?hQ(q)/h:0);let B=q.glow??j0(Z.v);if(B)W.push((Z.sx+B.x*Z.g-Q.sx)*Y,(Z.sy+B.y*Z.g-Q.sy)*Y,B.r*Z.g*Y,Math.max(0,B.amount));else W.push(0,0,1,0);let w=nJ.get(Z.v),c=w?s0(w,q):null;if(c)W.push((Z.sx+c[0]*Z.g-Q.sx)*Y,(Z.sy+c[1]*Z.g-Q.sy)*Y,c[2]*Z.g*Y,c[3]);else W.push(0,0,1,0);let[y,IJ]=[v0(Q.host),v0(Z.host)];W.push((y!==IJ?IJ>y:Q.host.compareDocumentPosition(Z.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,F)},t0=(Q)=>{let Z=[],V=new Set;for(let q of oJ){if(q.button!==!0||!q.visible)continue;V.add(q);let C=Q.get(q);if(C===void 0)Q.set(q,C=q.lens(!1));let H=U4(q,C);if(H)Z.push(H)}o0=V;let F=new Set,W=new Set,Y=new Set;for(let q of Z){let C=[];for(let B of Z){if(B===q||q.dialog!==B.dialog||q.host.contains(B.host)||B.host.contains(q.host))continue;let w=x4(Math.min(q.rest,B.rest));if(w<=0)continue;let c=Math.max(Math.abs(B.x-q.x)-q.hx-B.hx,Math.abs(B.y-q.y)-q.hy-B.hy),y=w*(1-mQ(0.5,1,c/w));if(y>0.05)C.push({b:B,gap:c,k:y,join:(1-mQ(w/4,w/2,c))*f(lQ.light)})}C.sort((B,w)=>B.gap-w.gap);let H=[],O=[];for(let{b:B,k:w,join:c}of C.slice(0,G0))a0(q,B,w,c,H),O.push(B.host);let x=qQ.get(q.v);if((x?.length??0)!==H.length||H.some((B,w)=>B!==x[w]))F.add(q.v);if(H.length)qQ.set(q.v,H),Y.add(q.v);else qQ.delete(q.v);let h=q.v.near??[];if(h.length!==O.length||O.some((B)=>!h.includes(B)))q.v.near=O.length?O:void 0,W.add(q.v)}for(let q of[...qQ.keys()]){if(Y.has(q))continue;qQ.delete(q),F.add(q)}return{changed:F,regrouped:W}},u0={grain:32,most:0.85},_4=(Q,Z,V,F,W,Y)=>{let q=Z.refraction;if(!q?.part||Y||Z.face||(q.blur??0)>0||(q.radial??0)>0||q.bezel&&q.bezel.depth>0||q.magnify<=-1)return null;if(Z.blob||Z.droplet&&Z.droplet.r>0||Z.droplets?.length)return null;if(Q.button===!0&&lQ.on&&qQ.get(Q)?.length)return null;let C=Z.unit,H=q.magnify>=0?1:1/(1+q.magnify),O=Math.max(Z.hx,C/2)+2,x=Math.max(Z.hy,C/2)+2,h=Math.abs(q.refract)*(1+0.35*Math.abs(q.dispersion))*C,B=Math.max(q.blurCenter,q.blurEdge)+Math.log2(Math.max(C*V/2.27,0.001)),w=2**(Math.ceil(Math.max(B,0))+2)+4,c=(SJ,pJ,cJ)=>{let aJ=Math.max(0,Math.floor(f(SJ*V,0,cJ)-w)),r=Math.min(cJ,Math.ceil(f(pJ*V,0,cJ)+w)),n=Math.min(cJ,Math.ceil((r-aJ)/u0.grain)*u0.grain);return[Math.max(0,Math.min(aJ,cJ-n)),n]},[y,IJ]=c(Z.cx+Math.min(0,H*(Z.bodyX-O))-h,Z.cx+Math.max(0,H*(Z.bodyX+O))+h,F),[bJ,d]=c(Z.cy-H*x-h,Z.cy+H*x+h,W);return IJ*d<u0.most*F*W?{x:y,y:bJ,w:IJ,h:d}:null},XJ=(Q,Z)=>!Q||!!Z&&Q.x<=Z.x&&Q.y<=Z.y&&Q.x+Q.w>=Z.x+Z.w&&Q.y+Q.h>=Z.y+Z.h,M0={pad:3,most:0.85},IQ=(Q,Z,V,F,W,Y)=>{if(W||Y||Q.blob||Q.droplet&&Q.droplet.r>0||Q.droplets?.length)return null;let q=Q.unit,C=Math.max(Q.hx/q,0.5),H=Math.max(Q.hy/q,0.5),O=C,x=H,h=H;if(Q.face){let SJ=(2.6*Q.face.shadow.sigma+Q.face.shadow.y+3)/q;O=C+SJ,x=H+SJ,h=H+SJ}if((!Q.face||(Q.face.share??1)<1)&&Q.shadow*Q.strength>0){let{shadowSoftness:SJ,shadowOffset:pJ}=Q;if(!(SJ>0)||!Number.isFinite(pJ))return null;O=Math.max(O,C+1.5*SJ),x=Math.max(x,H+Math.max(0,SJ-pJ,1.5*SJ-1.6*pJ)),h=Math.max(h,H+Math.max(0,SJ+pJ,1.5*SJ+1.6*pJ))}let B=q*Z,w=(Q.cx+Q.bodyX)/q,c=Q.cy/q,y=Math.max(0,Math.floor((w-O)*B)-M0.pad),IJ=Math.min(V,Math.ceil((w+O)*B)+M0.pad),bJ=Math.max(0,Math.floor((c-x)*B)-M0.pad),d=Math.min(F,Math.ceil((c+h)*B)+M0.pad);if(!(IJ>y&&d>bJ))return null;return(IJ-y)*(d-bJ)<M0.most*V*F?{x:y,y:bJ,w:IJ-y,h:d-bJ}:null},e0=(Q,Z,V,F,W=!1,Y=!1)=>{let q=F!==void 0?F:Q.lens(Z),C=OQ.get(Q);if(!C)OQ.set(Q,C={sent:[],box:""});if(!q||q.width<2||q.height<2){Q.ctx.clearRect(0,0,Q.canvas.width,Q.canvas.height),C.sent.length=0;return}let H=`${q.left}|${q.top}|${q.width}|${q.height}`;if(H!==C.box){C.box=H;let z=Q.canvas.style;z.left=`${q.left}px`,z.top=`${q.top}px`,z.width=`${q.width}px`,z.height=`${q.height}px`}let O=Math.min(window.devicePixelRatio||1,2),x=Math.max(2,Math.round(q.width*O)),h=Math.max(2,Math.round(q.height*O));if(Q.canvas.width!==x||Q.canvas.height!==h)Q.canvas.width=x,Q.canvas.height=h,C.sent.length=0;let{unit:B,refraction:w}=q,c=!0,y,IJ,bJ=!!w&&w.paint.length>1,d=l(q,O),SJ=w?.part?_4(Q,q,O,x,h,d):null;if(w){if(y=u.get(Q),!y)u.set(Q,y={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let z=performance.now(),NJ=y.w===x&&y.h===h&&y.skip===d,p=XJ(y.held,SJ);if(DJ.active&&Math.abs(DJ.x-q.screenX)<=q.width/2+k0.reach&&Math.abs(DJ.y-q.screenY)<=q.height/2+k0.reach)y.near=z;let kJ=Y&&z-y.near>k0.after;if(c=!V&&NJ&&p&&(W||kJ||z-y.at<R0),!c){let hJ=d?Math.max(2,Math.ceil(x/2**d)):x,iJ=d?Math.max(2,Math.ceil(h/2**d)):h,JJ=L(hJ,iJ,bJ?x:0,bJ?h:0);if(JJ.back.ctx.setTransform(1,0,0,1,0,0),JJ.back.ctx.clearRect(0,0,hJ,iJ),d)JJ.back.ctx.setTransform(hJ/q.width,0,0,iJ/q.height,0,0);else JJ.back.ctx.setTransform(O,0,0,O,0,0);if(bJ&&JJ.front)JJ.front.ctx.setTransform(1,0,0,1,0,0),JJ.front.ctx.clearRect(0,0,x,h),JJ.front.ctx.setTransform(O,0,0,O,0,0);if(c=w.paint(JJ.back.ctx,(JJ.front??v).ctx)===!1&&NJ&&p,!c)IJ=JJ,y.w=x,y.h=h,y.skip=d,y.at=z}}VQ.length=TQ.length=zQ.length=0;let pJ=w?f((1-(q.face?.kitLight??w.frost))/0.4):0,cJ=q.strength*Math.max(0,q.tune?.mirror??1)*pJ,aJ=!!q.face&&q.face.kitLight===void 0,r=aJ||cJ>0.001?q.reflection:void 0;if(Z&&q.reflection&&!r){let z=YJ.get(Q);if(z)z.due=!0}let n,eQ=!1,MQ,tJ=-1;if(r){let z=YJ.get(Q);if(!z){if(QJ.fade>0)ZJ();YJ.set(Q,z={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})}MQ=z;let NJ=z,p=f(r.height*QJ.reach,aJ?84:QJ.reachMin,Math.max(QJ.reachMin,QJ.reachMax,aJ?84:0)),kJ=Math.max(2,Math.ceil((q.width+2*p)*EJ)),hJ=Math.max(2,Math.ceil((q.height+2*p)*EJ)),iJ=performance.now();if(Z||r.live&&V||z.w!==kJ||z.h!==hJ||z.reach!==p)z.due=!0;if(z.due&&z.w&&Q.around==="moving"&&!r.live);else if(z.due&&z.w&&uQ&&!r.live&&iJ-z.at<KQ)z.busy=!0;else if(z.due&&z.w&&iJ-z.at<a){if(!z.timer)z.timer=window.setTimeout(()=>{if(NJ.timer=0,YJ.get(Q)!==NJ)return;Q.repaint=!0,R()},a-(iJ-z.at))}else if(z.due){if(z.due=!1,VJ.canvas.width!==kJ||VJ.canvas.height!==hJ)VJ.canvas.width=kJ,VJ.canvas.height=hJ;let JJ=VJ.ctx;if(JJ.setTransform(1,0,0,1,0,0),JJ.clearRect(0,0,kJ,hJ),JJ.setTransform(EJ,0,0,EJ,p*EJ,p*EJ),r.paint(JJ,p),n=z,z.since&&iJ-z.since>=z.over)_J(z);let FQ=Math.max(0,r.live?Math.min(QJ.fade,a):QJ.fade),PQ=z.pic.tex!==null&&z.w===kJ&&z.h===hJ&&z.reach===p,W0=FQ>0?o(VJ.canvas):null;if(PQ&&W0&&z.glance&&CQ(W0,z.glance)&&ZJ())eQ=!0,z.since=iJ,z.over=FQ,z.even=!!r.live,z.dx=(q.left-z.left)*EJ/kJ,z.dy=-(q.top-z.top)*EJ/hJ;else if(!PQ)z.since=0;z.glance=W0,z.w=kJ,z.h=hJ,z.at=iJ,z.left=q.left,z.top=q.top,z.reach=p,e.push(z),c=!1}if(z.since){c=!1;let JJ=(iJ-z.since)/z.over;if(tJ=JJ>=1?1:z.even?JJ:0.5-0.5*Math.cos(Math.PI*JJ),JJ<1)yJ.add(Q)}I("uAroundBox",(z.left-q.left-z.reach)/B,(z.top-q.top-z.reach)/B,z.w/EJ/B,z.h/EJ/B),I("uAroundScale",EJ*B),I("uReach",p/B)}else I("uAroundBox",0,0,1,1),I("uAroundScale",1),I("uReach",0);I("uTextured",w?1:0),I("uRefract",w?.refract??0),I("uMag",w?.magnify??0),I("uDisp",w?.dispersion??0),I("uBlurCenter",w?.blurCenter??0),I("uBlurEdge",w?.blurEdge??0),I("uBlurShift",Math.log2(Math.max(B*O/2.27,0.001))),I("uFrost",w?.frost??0),I("uBackSkip",d),I("uFrostBlur",Math.max(0,w?.blur??0)/B),I("uFrostMix",f(w?.blurMix??1));let T0=Math.max(0,w?.radial??0);I("uRadial",T0*window.innerWidth/B,T0*window.innerHeight/B);let eJ=w?.bezel&&w.bezel.depth>0?w.bezel:void 0;I("uBezel",eJ?eJ.depth/B:0,eJ?eJ.bend/B:0,eJ?f(eJ.zoom??1,0.25,8):1,eJ?Math.max(0,eJ.split??0):0),I("uBezelShine",eJ?f(eJ.shine??0):0);let WJ=q.face;if(WJ||w?.tab||q.frame){let z=q.frame;I("uFrame",z?.shine??0,z?.sheen??0,z?.hairline??0,z?.hairlineCap??0),I("uFrameOn",f(z?.body??0),z?1:0),I("uTab",w?.tab?.lift??0,w?.tab?.size??0,w?.tab?.zoom??1,w?.tab?.dark?1:0),I("uFace",WJ?.lift??0,WJ?.gain??0,WJ?.curve??0,WJ?.saturation??0),I("uFaceBend",WJ?.bezel??0,WJ?.pull??0,f(WJ?.dim??0),WJ?.gamma??1),I("uFaceLight",WJ?.shine??0,WJ?.sheen??0,WJ?.hairline??0,WJ?.hairlineCap??0),I("uFaceMore",f(WJ?.share??1),Math.max(0,WJ?.frost??w?.blur??0)/B,Math.max(1,WJ?.spread??3)/B);let NJ=WJ?.tint;I("uFaceTint",NJ?.color[0]??0,NJ?.color[1]??0,NJ?.color[2]??0,f(NJ?.alpha??0)),I("uFaceMade",WJ?.split??0,WJ?.squircle?1:f(z?.body??0)),I("uFaceAim",WJ?.kitLight!==void 0?-1:(WJ?.follow??0)*w0(q).mix),I("uFaceCast",WJ?.shadow.y??0,WJ?.shadow.sigma??1,WJ?.shadow.alpha??0,w?.tab?.px??1)}I("uCssPx",1/B),I("uSize",x,h),I("uRoom",Math.max(0,q.room?.x??0)*O,Math.max(0,q.room?.top??0)*O),I("uUnit",B*O),I("uDevicePx",1/(B*O)),I("uCenter",q.cx/B,q.cy/B),I("uHalf",Math.max(q.hx/B,0.5),Math.max(q.hy/B,0.5));let vJ=Math.max(0,Math.min(q.radius,q.hx-0.5,q.hy-0.5)/B);I("uRadius",vJ);let yQ=w?eJ?eJ.depth/B:q.band??0:0;I("uBand",yQ);let NQ=(z)=>Math.min(Math.max(z,yQ),Math.max(0,(Math.min(q.hx,q.hy)-0.5)/B));I("uFieldRadius",NQ(vJ));let[X0,b0,Q4,N4]=q.corners?q.corners.map((z)=>Math.max(0,Math.min(z,q.hx-0.5,q.hy-0.5)/B)):[vJ,vJ,vJ,vJ];I("uCorners",X0,b0,Q4,N4),I("uFieldCorners",NQ(X0),NQ(b0),NQ(Q4),NQ(N4)),I("uBodyX",q.bodyX/B),I("uDrop",(q.droplet?.x??0)/B,(q.droplet?.r??0)/B,(q.droplet?.k??0)/B);let s=q.droplets,D4=s?Math.min(_5.length,s.length):0;I("uDropCount",D4);for(let z=0;z<D4;z++)I(_5[z],s[z].x/B,s[z].y/B,s[z].r/B,s[z].k/B);let xJ=q.blob;I("uBlob",(xJ?.x??0)/B,(xJ?.y??0)/B,(xJ?.hx??0)/B,(xJ?.hy??0)/B),I("uBlobShape",(xJ?.r??0)/B,(xJ?.k??0)/B),I("uBlobNeck",(xJ?.neck?.x??0)/B,(xJ?.neck?.w??0)/B),I("uBlobFade",xJ?.fade?.amount??0,xJ?.fade?.reach??0.5);let EQ=xJ?.material;I("uBlobMat",f(EQ?.frost??0),Math.max(0,EQ?.blur??0)/B,Math.max(0.05,EQ?.bendCurve??1.6),0.35*Math.max(0.05,EQ?.bendDepth??1)),I("uBlobLine",Math.max(0,EQ?.borderWidth??0)/B,f(EQ?.borderAlpha??0),EQ?1:0,f(EQ?.borderShade??1));let $4=EQ?.color??q.color;I("uBlobLook",$4[0],$4[1],$4[2],Math.max(0,EQ?.saturation??q.tune?.saturation??1)),I("uBevel",Math.max(q.bevel,2));let DQ=q.tune??{};I("uRim",0.55*q.strength*(DQ.rim??1)),I("uCaustic",0.08*q.strength*(DQ.caustic??1)),I("uInner",0.1*q.strength*(DQ.inner??1)),I("uTopRefl",0.3*q.strength*(DQ.reflection??1)),I("uTopBase",0.02*q.strength*(DQ.reflection??1)),I("uRimWidth",Math.max(0.05,DQ.rimWidth??1)),I("uFresnel",0.02*(DQ.fresnel??1));let Z4=q.reflection?f(q.reflection.height*QJ.reach,QJ.reachMin,Math.max(QJ.reachMin,QJ.reachMax)):0,P4=Math.max(0.01,QJ.depth)*Math.max(1,Math.min(q.hx,q.hy,Z4||1/0))/B;I("uMirror",f(QJ.line)*cJ,QJ.band*cJ,P4,f(QJ.dim)),I("uSoft",Math.max(0,QJ.soft)*Z4/B);let q4=Math.max(QJ.near+QJ.mid+QJ.far,0.001);I("uSeen",QJ.near/q4,QJ.mid/q4,QJ.far/q4,Math.max(0,QJ.gain)),I("uBounce",Math.max(0,QJ.bounce),f(QJ.tint)*pJ),I("uFall",Math.max(0.05,QJ.fall)),I("uUnder",Math.max(0,QJ.under),Math.max(QJ.under+0.001,QJ.underFull)),I("uBendCurve",Math.max(0.05,DQ.bendCurve??1.6)),I("uEdgeBand",0.35*Math.max(0.05,DQ.bendDepth??1)),I("uSaturation",Math.max(0,DQ.saturation??1)),I("uFrostEdge",Math.max(0.05,DQ.frostEdge??1)),I("uShadow",q.shadow*q.strength),I("uShadowSoft",q.shadowSoftness),I("uShadowOffset",q.shadowOffset),I("uShadowFlush",q.shadowFlush?1:0),I("uSurface",...q.surface),I("uColor",...q.color),I("uEdgeClear",q.edgeClear),I("uBorder",...q.border??q.color);let K4=q.outline&&q.outline.alpha>0?Math.max(0,q.outline.width):0;I("uBorderWidth",q.border?(Math.max(0,q.borderWidth??1)+K4)/B:0),I("uOutline",...q.outline?.color??q.color,K4?f(q.outline.alpha):0),I("uOutlineWidth",K4/B),I("uBorderAlpha",f(q.borderAlpha??1));let{aim:zJ,mix:BQ}=w0(q);I("uLightDir",Math.cos(zJ),Math.sin(zJ)),I("uLightMix",BQ);let PJ=q.glow??j0(Q);I("uGlow",(PJ?.x??0)/B,(PJ?.y??0)/B,(PJ?.r??0)/B,Math.max(0,PJ?.amount??0)),I("uGlowHalo",PJ?.halo?PJ.halo.around==="blob"&&xJ?2:1:0,f(PJ?.halo?.amount??0)),I("uGlowBlob",f(PJ?.blob??1));let KJ=nJ.get(Q),dJ=q.lightOf&&q.lightOf!==Q?nJ.get(q.lightOf):void 0;if(dJ)KJ={...dJ,x:dJ.x+dJ.sx-dJ.bodyX-q.screenX,y:dJ.y+dJ.sy-q.screenY};else if(WQ.on&&q.pointerLight!==!1){if(!KJ){let NJ=gJ(Q);KJ={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!NJ&&getComputedStyle(NJ).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},nJ.set(Q,KJ)}KJ.sx=q.screenX+q.bodyX,KJ.sy=q.screenY,KJ.hx=q.hx,KJ.hy=q.hy,KJ.bodyX=q.bodyX,KJ.blob=xJ?{x:xJ.x,y:xJ.y,hx:xJ.hx,hy:xJ.hy}:null;let z=KJ.press||BJ.id!==-1&&y0(Q,KJ)&&S4(Q);if(z!==KJ.press){if(V0=!0,z)KJ.x=BJ.x-q.screenX,KJ.y=BJ.y-q.screenY,KJ.onBlob=AJ(KJ)&&(Math.abs(BJ.x-KJ.sx)>KJ.hx||Math.abs(BJ.y-KJ.sy)>KJ.hy)}KJ.press=z}let uJ=KJ?s0(KJ,q):null;if(uJ)I("uLight",uJ[0]/B,uJ[1]/B,uJ[2]/B,uJ[3]);else I("uLight",0,0,1,0);let fJ=Q.button===!0&&lQ.on?qQ.get(Q):void 0,JQ=fJ?Math.min(G0,fJ.length/cQ):0;if(I("uNearCount",JQ),JQ)I("uNearFade",Math.max(0.01,lQ.lightFade));for(let z=0;z<JQ;z++){let NJ=N0[z];for(let p=0;p<NJ.length;p++){let kJ=z*cQ+p*4;I(NJ[p],fJ[kJ],fJ[kJ+1],fJ[kJ+2],fJ[kJ+3])}I(z4[z],fJ[z*cQ+cQ-2],fJ[z*cQ+cQ-1])}if(c&&C.sent.length===VQ.length&&VQ.every((z,NJ)=>z===C.sent[NJ]))return;if(C.sent=VQ.slice(),$.width<x||$.height<h)$.width=Math.max($.width,x),$.height=Math.max($.height,h);if(J.viewport(0,0,x,h),J.activeTexture(J.TEXTURE0),y&&IJ)y.held=T(y.back,IJ.back.canvas,!0,SJ);else J.bindTexture(J.TEXTURE_2D,y?.back.tex??fQ.back);if(J.activeTexture(J.TEXTURE1),y&&IJ?.front&&bJ)T(y.front,IJ.front.canvas,!1);else J.bindTexture(J.TEXTURE_2D,bJ&&y?.front.tex||fQ.front);if(n&&eQ)[n.pic,n.was]=[n.was,n.pic],J.activeTexture(J.TEXTURE5),T(n.next,VJ.canvas,!0);else if(n)J.activeTexture(n.since?J.TEXTURE5:J.TEXTURE2),T(n.since?n.next:n.pic,VJ.canvas,!0);if(MQ?.since)if(tJ>=1)_J(MQ);else $Q(MQ,tJ,x,h);J.activeTexture(J.TEXTURE2),J.bindTexture(J.TEXTURE_2D,MQ?.pic.tex||fQ.back);let iQ=WJ||w?.tab||q.frame?q0():AQ;if(m!==iQ)m=iQ,J.useProgram(iQ.program);n0();let jJ=w&&!xJ?.material?Math.max(0,w.blur??0)*Math.min(1,Math.max(0.05,DQ.frostEdge??1))*O:0,GJ=jJ>=ZQ.sigma&&4*q.hx*q.hy*O*O>=ZQ.area?Math.min(ZQ.most,Math.floor(jJ/ZQ.texel)):0,rJ=GJ>=2?Math.ceil(x/GJ)+1:0,sJ=GJ>=2?Math.ceil(h/GJ)+1:0;if(GJ>=2&&d0(rJ,sJ)){let z=1/(GJ*k.w),NJ=1/(GJ*k.h);J.activeTexture(J.TEXTURE3),J.bindTexture(J.TEXTURE_2D,fQ.front),J.bindFramebuffer(J.FRAMEBUFFER,k.fbo),J.invalidateFramebuffer(J.FRAMEBUFFER,[J.COLOR_ATTACHMENT0]),J.viewport(0,0,rJ,sJ),J.uniform4f(m.frostPassAt,1,GJ,z,NJ),J.drawArrays(J.TRIANGLES,0,3),J.bindFramebuffer(J.FRAMEBUFFER,null),J.viewport(0,0,x,h),J.bindTexture(J.TEXTURE_2D,k.tex),J.uniform4f(m.frostPassAt,2,GJ,z,NJ),m.frostPassHeld=2}else if(m.frostPassHeld)J.uniform4f(m.frostPassAt,0,1,0,0),m.frostPassHeld=0;let OJ=IQ(q,O,x,h,JQ,!!PJ?.halo);if(OJ)J.enable(J.SCISSOR_TEST),J.scissor(OJ.x,h-OJ.y-OJ.h,OJ.w,OJ.h);if(J.drawArrays(J.TRIANGLES,0,3),Q.ctx.clearRect(0,0,x,h),OJ)J.disable(J.SCISSOR_TEST),Q.ctx.drawImage($,OJ.x,$.height-h+OJ.y,OJ.w,OJ.h,OJ.x,OJ.y,OJ.w,OJ.h);else Q.ctx.drawImage($,0,$.height-h,x,h,0,0,x,h);Q.drawn?.()},B0=new Set,D0=(Q)=>{let Z=!1;for(let V of[...B0])if(V(Q))Z=!0;else B0.delete(V);return Z},P0=!1,C0=0,GQ=(Q)=>{let Z=C0?Math.min((Q-C0)/1000,0.03333333333333333):0.016666666666666666;if(C0=Q,P0=D0(Z),P0)requestAnimationFrame(GQ);else C0=0},J4=()=>{if(P0||!B0.size)return;P0=!0,requestAnimationFrame(GQ)},I0=0,H0=0,G4=(Q)=>{if(I0=0,z0)return;let Z=H0?Math.min((Q-H0)/1000,0.03333333333333333):0.016666666666666666;H0=Q;let V=UQ.matches,F=DJ.active&&!V?1:0,W=DJ.mix;if(DJ.mix+=(F-DJ.mix)*Math.min(1,Z*6),Math.abs(DJ.mix-F)<0.002)DJ.mix=F;let Y=DJ.moved||DJ.mix!==W;DJ.moved=!1;let q=DJ.mix!==F;if(uQ=Z0||q,D0(Z))q=uQ=!0;let C=lQ.on;if(!C&&qQ.size){for(let B of qQ.keys())B.near=void 0,B.dirty=!0;qQ.clear()}let H=[],O=!1,x=!1,h=LQ;LQ=!1;for(let B of oJ){let w=B.step(Z,V),c=aQ(B,Z,V),y=w||c,IJ=l0(B,Z,V),bJ=_0(B,Z,V),d=IJ||bJ;if(y||d)q=uQ=!0;let SJ=C&&B.button===!0;if(SJ&&B.visible!==o0.has(B))h=!0;let pJ=yJ.delete(B);if(!B.visible)continue;let cJ=B.repaint===!0;if(B.around==="changed"){let aJ=YJ.get(B);if(aJ&&O)x=!0;else if(B.around=void 0,aJ)O=pJ=aJ.due=!0}if(y||d||B.dirty||cJ||Y||pJ){let aJ=!(y||d||B.dirty||cJ||Y),r=B.dirty;B.dirty=!1,B.repaint=!1;let n=!(y||d||r||cJ);if(SJ)H.push({v:B,refresh:r,repaint:y||r||cJ,kept:aJ,lightOnly:n});else e0(B,r,y||r||cJ,void 0,aJ,n)}}if(C&&(H.length||h)){let B=new Map;for(let y of H)B.set(y.v,y.v.lens(y.refresh));let{changed:w,regrouped:c}=t0(B);for(let y of H)e0(y.v,y.refresh,y.repaint||c.has(y.v),B.get(y.v),y.kept,y.lightOnly&&!w.has(y.v)&&!c.has(y.v));for(let y of w)if(y.visible&&!H.some((IJ)=>IJ.v===y))e0(y,!1,c.has(y),B.get(y))}if(V0)q=!0;if(V0=!1,q)for(let B of e)B.busy=!0;if(e.length=0,Z0=q,q)R();else{if(!I0)H0=0;let B=!1;for(let[w,c]of YJ){if(!c.busy)continue;c.busy=!1,c.due=!0,c.at=0,w.repaint=!0,B=!0}if(B)R()}if(yJ.size||x)R()},R=()=>{if(!I0&&!z0)I0=requestAnimationFrame(G4)},TJ=()=>{for(let Q of oJ)Q.dirty=!0;R()},RJ=120,qJ={at:0,timer:0,boxes:new Set,beside:new Set},HQ=()=>{let Q=RJ-(performance.now()-qJ.at);if(Q>1){qJ.timer=window.setTimeout(HQ,Q);return}qJ.timer=0,qJ.boxes.clear();let Z=!1;for(let V of qJ.beside){if(!oJ.has(V))continue;V.around="changed",Z=!0}if(qJ.beside.clear(),Z)R()};window.addEventListener("scroll",(Q)=>{let Z=Q.target instanceof Element?Q.target:null;if(!Z||!YJ.size)return;if(!qJ.boxes.has(Z)){qJ.boxes.add(Z);let V;for(let[F,W]of YJ){if(!F.visible||!W.w||qJ.beside.has(F)||Z.contains(F.canvas))continue;V??=Z.getBoundingClientRect();let Y=F.canvas.getBoundingClientRect();if(!(V.right>Y.left-W.reach&&V.left<Y.right+W.reach&&V.bottom>Y.top-W.reach&&V.top<Y.bottom+W.reach))continue;qJ.beside.add(F),F.around="moving"}}if(qJ.at=Q.timeStamp,!qJ.timer)qJ.timer=window.setTimeout(HQ,RJ)},{passive:!0,capture:!0}),window.addEventListener("pointermove",(Q)=>{if(Q.pointerType!=="mouse")return;DJ.x=Q.clientX,DJ.y=Q.clientY,DJ.active=!0,DJ.moved=!0,R()},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{DJ.active=!1,DJ.moved=!0,R()}),window.addEventListener("pointerdown",(Q)=>{if(!LJ.on||Q.button!==0||UQ.matches||!(Q.target instanceof Node)||f4.has(Q))return;let Z=null,V=null;for(let Y of oJ){let q=gJ(Y);if(Y.pull!==!0||!q||!q.contains(Q.target)||q.matches(':disabled, [data-disabled], [aria-disabled="true"]'))continue;if(jQ.get(Y)?.by)return;if(!V||V.contains(q))Z=Y,V=q}if(!Z||!V)return;let F=Y0(Z);if(!F.moved){let Y=getComputedStyle(V).translate;F.own=!Y||Y==="none"?null:Y.split(" ")}let W=r0(V,F);F.by={id:Q.pointerId,x:Q.clientX,y:Q.clientY,nowX:Q.clientX,nowY:Q.clientY,cx:W.x,cy:W.y,lastX:W.x,lastY:W.y,size:Math.max(V.offsetWidth,V.offsetHeight)},F.driftX=F.driftY=0,Z.held=!0,R()},{passive:!0,capture:!0}),window.addEventListener("pointermove",(Q)=>{for(let Z of jQ.values()){if(Z.by?.id!==Q.pointerId)continue;Z.by.nowX=Q.clientX,Z.by.nowY=Q.clientY,R()}},{passive:!0,capture:!0});let lJ=(Q)=>{for(let[Z,V]of jQ){if(V.by?.id!==Q.pointerId)continue;RQ(Z,V),R()}};window.addEventListener("pointerup",lJ,{passive:!0,capture:!0}),window.addEventListener("pointercancel",lJ,{passive:!0,capture:!0});let YQ=()=>{DJ.moved=!0,R()};window.addEventListener("pointermove",(Q)=>{if(!WQ.on||Q.pointerId!==BJ.id)return;BJ.x=Q.clientX,BJ.y=Q.clientY,BJ.over=Q.target,YQ()},{passive:!0,capture:!0}),window.addEventListener("pointerdown",(Q)=>{if(!WQ.on||Q.button!==0||f4.has(Q))return;BJ.x=Q.clientX,BJ.y=Q.clientY,BJ.over=Q.target,BJ.id=Q.pointerId,YQ()},{passive:!0,capture:!0});let kQ=(Q)=>{if(Q.pointerId!==BJ.id)return;BJ.id=-1;for(let Z of nJ.values())Z.press=!1;YQ()};window.addEventListener("pointerup",kQ,{passive:!0,capture:!0}),window.addEventListener("pointercancel",kQ,{passive:!0,capture:!0}),window.addEventListener("pointerdown",(Q)=>{if(Q.button!==0||f4.has(Q)||!(Q.target instanceof Node))return;let Z=Q.target instanceof Element?Q.target.closest(U0):null,V=Z&&!Z.matches('[data-disabled], [aria-disabled="true"]')?Z:null,F=null,W=null;for(let q of oJ){let C=gJ(q);if(!C||C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))continue;if(q.button===!0||!!q.flash?!(q.pressArea??C).contains(Q.target):!V||q.choices===!1||!q.visible||!C.contains(V))continue;if(!W||W.contains(C))F=q,W=C}let Y=F&&oQ(F,Q.clientX,Q.clientY,F.button===!0||F.flash?void 0:V??void 0);if(Y)Y.by=Q.pointerId},{passive:!0,capture:!0});let tQ=(Q)=>{for(let Z of _Q.values()){if(Z.by!==Q.pointerId)continue;Z.by=-1,R()}};window.addEventListener("pointerup",tQ,{passive:!0,capture:!0}),window.addEventListener("pointercancel",tQ,{passive:!0,capture:!0});let A0=(Q)=>{if(Q.key!==" "&&Q.key!=="Enter")return;let Z=Q.type==="keydown";if(Z&&Q.repeat)return;if(!Z){for(let C of _Q.values())C.key=!1;return R()}let V=document.activeElement;if(!V)return;let F=V.closest(U0),W=F&&!F.matches('[data-disabled], [aria-disabled="true"]')?F:null,Y=null,q=null;for(let C of oJ){let H=gJ(C);if(!H||H.matches(':disabled, [data-disabled], [aria-disabled="true"]'))continue;if(C.button===!0){if(!V.contains(C.canvas))continue;let O=oQ(C);if(O)O.key=!0}else if(W&&C.choices!==!1&&C.visible&&H.contains(W)&&(!q||q.contains(H)))Y=C,q=H}if(Y&&W){let C=W.getBoundingClientRect(),H=oQ(Y,C.left+C.width/2,C.top+C.height/2,W);if(H)H.key=!0}R()};window.addEventListener("keydown",A0,!0),window.addEventListener("keyup",A0,!0),window.addEventListener("focusout",()=>{for(let Q of _Q.values())Q.key=!1;R()},!0);let f0=(Q)=>{if(Q.key!==" "&&Q.key!=="Enter")return;let Z=Q.type==="keydown";if(Z&&(!WQ.on||Q.repeat))return;let V=document.activeElement;for(let[F,W]of nJ){let Y=Z&&!W.free&&!!V&&V.contains(F.canvas);if(Y&&!W.key&&!W.press)W.x=W.bodyX,W.y=0;W.key=Y}R()};return window.addEventListener("keydown",f0,!0),window.addEventListener("keyup",f0,!0),window.addEventListener("focusout",()=>{for(let Q of nJ.values())Q.key=!1;R()},!0),new MutationObserver(TJ).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(TJ).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",TJ),window.addEventListener("resize",TJ,{passive:!0}),$.addEventListener("webglcontextlost",()=>{z0=!0;for(let Q of oJ)Q.lost(),Q.ctx.clearRect(0,0,Q.canvas.width,Q.canvas.height);for(let[Q,Z]of jQ){let V=gJ(Q);if(Q.held=!1,V&&Z.moved)V.style.translate="";if(V&&Z.scaled)V.style.scale=""}jQ.clear(),J4(),A4=void 0}),{prepare:bQ,add:(Q)=>{oJ.add(Q),LQ=!0,R()},remove:(Q)=>{if(oJ.delete(Q),nJ.delete(Q),_Q.delete(Q),Q.button===!0)LQ=!0,R();qQ.delete(Q),o0.delete(Q),Q.near=void 0;let Z=jQ.get(Q);if(Z){jQ.delete(Q),Q.held=!1;let W=gJ(Q);if(W&&Z.moved)W.style.translate="";if(W&&Z.scaled)W.style.scale=""}let V=YJ.get(Q);if(V)YJ.delete(Q),yJ.delete(Q),clearTimeout(V.timer),J.deleteTexture(V.pic.tex),J.deleteTexture(V.was.tex),J.deleteTexture(V.next.tex);let F=u.get(Q);if(!F)return;u.delete(Q),J.deleteTexture(F.back.tex),J.deleteTexture(F.front.tex)},wake:R,light:(Q,Z)=>{if(Q.button===!0||Z?.press)oQ(Q,void 0,void 0,void 0,Z?.on,Z?.press===!0&&Q.button!==!0,Z?.brief);else oQ(Q,void 0,void 0,Z?.on??gJ(Q)??void 0,void 0,!1,Z?.brief)},lit:(Q)=>(_Q.get(Q)?.glow.x??0)>0.004||(nJ.get(Q)?.glow.x??0)>0.004,drive:(Q)=>{if(B0.add(Q),z0)J4();else R();return()=>void B0.delete(Q)},resolveColor:S}}var A4;function C5(){if(typeof window>"u")return null;if(A4===void 0)A4=G6();return A4}var Y4={frosted:0.29,clear:0.55,hold:0.35,fade:0.5},h4={dim:0.35,busy:0.25,frost:3},I5={text:1.5,light:0.5},m4={reading:0.03,dim:0.06,frost:1};var M4=($,J,K)=>{let M=Math.min(1,Math.max(0,(K-$)/(J-$)));return M*M*(3-2*M)},H5=($)=>M4(0.1,0.4,$.detail),SQ;function A5($,J,K,M){if(SQ===void 0)SQ=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});let j=Math.max(2,Math.min(384,Math.round(J.w/K))),U=Math.max(2,Math.min(384,Math.round(J.h/K)));if(!SQ)return null;if(SQ.canvas.width<j||SQ.canvas.height<U)SQ.canvas.width=Math.max(SQ.canvas.width,j),SQ.canvas.height=Math.max(SQ.canvas.height,U);SQ.fillStyle=M,SQ.fillRect(0,0,j,U),SQ.drawImage($,J.x,J.y,J.w,J.h,0,0,j,U);let P;try{P=SQ.getImageData(0,0,j,U).data}catch{return null}let D=(b,i)=>{let t=(Math.min(U-1,i)*j+Math.min(j-1,b))*4;return(0.2126*P[t]+0.7152*P[t+1]+0.0722*P[t+2])/255},G=0,N=0,X=0,_=0;for(let b=0;b<16;b++)for(let i=0;i<16;i++){let t=Math.abs(Math.sin(i*12.9898+b*78.233)*43758.5453)%1,$J=Math.abs(Math.sin(i*39.3468+b*11.135)*43758.5453)%1,L=Math.floor((i+t)/16*j),A=Math.floor((b+$J)/16*U),l=D(L,A);_+=Math.abs((D(L+1,A)+D(L+2,A))/2-l)+Math.abs((D(L,A+1)+D(L,A+2))/2-l),G+=l,N+=l*l,X+=l>=0.6?1:0}let T=256,E=Math.min(2,Math.max(1,1/K)),v=G/T;return{luma:v,contrast:Math.min(1,2*Math.sqrt(Math.max(0,N/T-v*v))),bright:X/T,detail:Math.min(1,2*_*E/T)}}var g4=($)=>{let J=H5($);return{dim:h4.dim*M4(0.3,0.75,Math.max($.luma,2*$.bright))+h4.busy*J*M4(0.03,0.2,$.bright),frost:h4.frost*J}},p4=($,J)=>J==="light"?$.luma<0.6||$.contrast>0.32?"dark":"light":$.luma>0.7&&$.contrast<0.22?"light":"dark";function T5($,J){let K=null,M=null,j=J?"dark":"light",U=J?1:0,P=0,D=(G)=>{if(!K)return!0;if(!$)return Object.keys(G).some((_)=>Math.abs(G[_]-K[_])>m4.reading);let[N,X]=[g4(K),g4(G)];return p4(G,j)!==p4(K,j)||Math.abs(X.dim-N.dim)>=m4.dim||Math.abs(X.frost-N.frost)>=m4.frost};return{read:(G)=>{if(!D(G))return!1;return K=G,!0},step:(G,N)=>{if(!K)return!1;let X=!M,_=!1;if(!M||N)M=K;else if(M!==K){let T=1-Math.exp(-Math.min(G,0.1)/($?Y4.clear:Y4.frosted)),E={...M};for(let v of Object.keys(E))E[v]+=(K[v]-E[v])*T;_=Object.keys(E).some((v)=>Math.abs(E[v]-K[v])>0.004),M=_?E:K}if($){let T=p4(K,j);if(P=T===j?0:P+G,T!==j&&(X||N||P>=Y4.hold))j=T,P=0;let E=j==="dark"?1:0;U=X||N?E:U<E?Math.min(E,U+G/Y4.fade):Math.max(E,U-G/Y4.fade),_||=U!==E||P>0}return _},tone:()=>$&&K?j:null,apply:(G,N=null)=>{if(!M)return;let X=H5(M);if($){let E=g4(M);G.frost=Math.max(G.frost??0,Math.round(E.frost/1.5)*1.5);let v=N?N==="light"?1:0:U;G.dim=E.dim*v*v*(3-2*v);return}let _=Math.round(X*12)/64;G.lift=G.lift*(1-_)+((N?N==="light":J)?0:_),G.gain*=1-_,G.curve*=1-_,G.saturation*=1-_;let T=M.luma*(1-X)*(1-M4(0.1,0.4,M.contrast));G.shadow={...G.shadow,alpha:Math.min(1,G.shadow.alpha*(1+I5.text*X)*(1-I5.light*M4(0.6,0.95,T)))}}}}var T4=require("react");var y5=require("react/jsx-runtime"),L5="hybrid",E5=T4.createContext(null);function S5({surface:$,children:J}){return y5.jsx(E5.Provider,{value:$,children:J})}function O5($,J="liquid"){let K=T4.useContext(E5);return $??K??J}var $0={frost:10,light:{gamma:1.4,lift:0.5019607843137255,gain:0.55,curve:0.06,saturation:1.2,shine:0.198,sheen:0.099,hairline:0.38,hairlineCap:0.3},dark:{gamma:0.8,lift:0.11764705882352941,gain:0.83,curve:0.405,saturation:1.3,shine:0.275,sheen:0.0825,hairline:0.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:0.012},panel:{y:8,sigma:12,alpha:0.06},floating:{y:8,sigma:24,alpha:0.12},floatingDark:{y:8,sigma:24,alpha:0.18}}},B4={bezel:0.36,pull:1.3,split:0.22,light:{shine:0.165,sheen:0.099,hairline:0.34,hairlineCap:0.3},dark:{shine:0.22,sheen:0.0825,hairline:0.34,hairlineCap:0}};function d4($,J){if(J<0.45)return null;let K=0.2126*$[0]+0.7152*$[1]+0.0722*$[2];return K<0.52?"light":K>0.78?"dark":null}function R5($,J=1){let{shine:K,sheen:M,hairline:j,hairlineCap:U}=$?$0.dark:$0.light;return{shine:K,sheen:M,hairline:j,hairlineCap:U,body:J}}var c4={follow:1,shine:1.5,dark:{gain:0.62,curve:0.34}};function k5($,J,K,M,j=!1,U=0.5){let P=M?$0.dark:$0.light,D=Math.max(1,Math.min(J,K)),G=f((D-64)/96),{control:N,panel:X,floating:_,floatingDark:T}=$0.shadow,E=$==="hybrid",v=$==="clear",b=$==="frosted"?f(U)-0.5:0,i=1-(M?0.3:0.5)*b;return{...!b?P:{...P,lift:M?P.lift:f(P.lift*(1+0.5*b)),gain:P.gain*i,curve:P.curve*i,saturation:P.saturation*(1-0.4*b)},...b?{frost:$0.frost*(1+0.8*b)}:void 0,...v?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:B4.split}:void 0,...E&&M?c4.dark:void 0,shine:P.shine*(E?c4.shine:1),...v?M?B4.dark:B4.light:void 0,dark:M,follow:E&&!M?c4.follow:void 0,...E&&M?{kitLight:0.6,hairline:0}:void 0,bezel:Math.min(20,D*(v?B4.bezel:0.25)),pull:Math.min(v?B4.pull:1,120/D),shadow:j?M?T:_:{y:mJ(N.y,X.y,G),sigma:mJ(N.sigma,X.sigma,G),alpha:mJ(N.alpha,X.alpha,G)}}}var O0=require("react/jsx-runtime"),w5=1.08,N6=1.04,v5=0.08,D6=6,P6=0.25,u5=new WeakMap;var f5=new WeakMap;var X4={tint:0.85,blur:3,in:14,out:7,after:500},C6=200,b5=0.16,x5=0.15,L4={x:24,y:20},W4={amount:0.5,in:30,out:5,even:4,back:12},E4={after:120,apart:50},h5=0,m5=0;function I6($,J){let K=()=>{let M=Math.max(h5,m5+E4.after)-performance.now();if(M>0)return $(window.setTimeout(K,M));h5=performance.now()+E4.apart,$(0),J()};$(window.setTimeout(K,E4.after))}var i4=24,n4=128,g5=`
${N5}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function l4(){return null}function p5({material:$="clear",droplet:J="none",tint:K,blur:M,backdrop:j,live:U=!1,slack:P=0,except:D,trigger:G,disabled:N=!1,swell:X=!0,flash:_=0,pulse:T,pulseHold:E,pull:v=!0,restHeight:b,optics:i,surface:t,darkSurface:$J,look:L,floating:A=!1}){let l=O5(t==="clear"?void 0:t),u=t==="clear"?t:l,VJ=$==="clear"&&u!=="liquid"?u:null,e=VJ&&($J??VJ),YJ=VJ==="frosted"||VJ==="clear"?L:void 0,EJ=YJ?.amount??0.5,yJ=YJ?.color??"",FJ=!!YJ?.adaptive,CJ=!!YJ,wJ=K??0.6,UJ=M??0,o=!VJ&&K===void 0&&M===void 0&&i?.dark?.tint===void 0,CQ=QQ.useRef(null),MJ=QQ.useRef(J);MJ.current=J;let ZJ=Math.max(0,typeof P==="number"?P:P.x??0),_J=Math.max(0,typeof P==="number"?P:P.y??0),$Q=typeof P==="object"&&!!P.fixedWidth,a=QQ.useRef({tint:wJ,blur:UJ,covers:o,optics:i,restHeight:b,surfaced:VJ,surfacedDark:e,floating:A,amount:EJ,dye:yJ,adaptive:FJ,squircle:CJ});a.current={tint:wJ,blur:UJ,covers:o,optics:i,restHeight:b,surfaced:VJ,surfacedDark:e,floating:A,amount:EJ,dye:yJ,adaptive:FJ,squircle:CJ};let KQ=QQ.useRef(null);QQ.useEffect(()=>KQ.current?.(),[J,wJ,UJ,o,i,b,VJ,e,A,EJ,yJ,FJ,CJ]);let uQ=QQ.useRef(null),Z0=QQ.useRef(E);Z0.current=E;let fQ=QQ.useRef(null),R0=QQ.useRef(J);QQ.useEffect(()=>{let ZQ=R0.current;if(R0.current=J,ZQ!==J&&ZQ!=="none"&&J!=="none")fQ.current?.()},[J]);let k0=QQ.useRef(T);return QQ.useEffect(()=>{if(Object.is(k0.current,T))return;k0.current=T,uQ.current?.()},[T]),QQ.useEffect(()=>{let ZQ=CQ.current,k=ZQ?.parentElement,d0=ZQ?.getContext("2d"),HJ=N?null:C5();if(!ZQ||!k||!d0||!HJ)return;let AQ=$==="clear",m=0,g=0,bQ=!1,q0=null,i0=null,VQ=[1,1,1],TQ=[[1,1,1],[1,1,1]],zQ=null,I=1,n0=null,OQ=!1,oJ,UQ=1,z0=!1,rQ=!1,xQ=!1,K0=!1,sQ=!1,S={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},DJ={x:0,v:0},BJ={x:0,v:0},nJ={x:0,v:0},V0={x:1,v:0},gJ={x:0,v:0},AJ=[],y0=[],S4=(R,TJ,RJ,qJ)=>{let HQ=`${TJ.toFixed(1)}|${RJ.toFixed(3)}|${qJ.toFixed(3)}`;if(y0[R]===HQ)return;y0[R]=HQ;let lJ=AJ[R].el.style;lJ.setProperty("--glass-drop-x",`${TJ.toFixed(1)}px`),lJ.setProperty("--glass-drop-size",RJ.toFixed(3)),lJ.setProperty("--glass-drop-out",qJ.toFixed(3))},l0=0,U0=0,_Q=0,F0=0,oQ=[],_0=0,j0=0,jQ=0,Y0=!1,r0=()=>{if(Y0=!1,K0)BJ.v+=L4.x,nJ.v+=L4.y;else jQ=b5},RQ=0,aQ=0,w0="",s0="",G0="",N0=0,z4=(R)=>{if(w0===R)return;if(w0=R,R)k.style.setProperty("--glass-bend",R);else k.style.removeProperty("--glass-bend")},cQ=()=>1+2*D6/Math.max(m,1),hQ=0,dQ=null,qQ=0,o0=(R)=>{if(R||dQ===null){if(clearTimeout(qQ),qQ=0,dQ===null)hQ=R?1:0;if(dQ!==(R?1:0)&&(R||dQ!==null))XJ.dirty=!0;if(dQ=R?1:0,R)HJ.wake()}else if(dQ&&!qQ)qQ=window.setTimeout(()=>{qQ=0,dQ=0,HJ.wake()},X4.after)},LQ=null,U4="",v0=0,a0=0,t0=!1,u0=(R)=>{clearTimeout(a0);let TJ=performance.now(),RJ=v0+C6-TJ;if(RJ>0){a0=window.setTimeout(()=>u0(R),RJ);return}v0=TJ;let qJ=LQ&&A5(S.canvas,{x:R.x,y:R.y,w:m*R.a,h:g*R.d},R.a,S.fill);if(!qJ||!LQ?.read(qJ))return;t0=!0,XJ.dirty=!0,HJ.wake()},_4=()=>{let R=oJ&&d4(oJ.color,oJ.alpha),TJ=R?R==="light"?"dark":"light":LQ?.tone()??(OQ?"dark":"light");if(k.dataset.glassTone!==TJ)k.dataset.glassTone=TJ},XJ={canvas:ZQ,ctx:d0,dirty:!0,visible:!1,button:X,flash:_,pull:v&&X,grow:1,step:(R,TJ)=>{let RJ=dQ??0,qJ=hQ!==RJ;if(qJ){if(hQ+=(RJ-hQ)*Math.min(1,R*(RJ?X4.in:X4.out)),TJ||Math.abs(RJ-hQ)<0.004)hQ=RJ,XJ.dirty=!0}let HQ=!!LQ?.step(R,TJ);if(LQ&&(HQ||t0))_4(),XJ.dirty=!0;if(t0=HQ,TJ){DJ.x=BJ.x=nJ.x=DJ.v=BJ.v=nJ.v=0,gJ.x=bQ&&MJ.current==="apart"?1:0,gJ.v=0;for(let H of oQ)H.x=gJ.x,H.v=0;if(_0=gJ.x?0:1,aQ=K0?1:0,j0=jQ=RQ=0,Y0=!1,z4(""),V0.x=1,XJ.grow=1,UQ!==1)XJ.dirty=!0;return UQ=1,!1}let lJ=j0>0;j0=Math.max(0,j0-R);let YQ=jQ>0;jQ=Math.max(0,jQ-R);let kQ=K0||lJ||YQ?1:0,tQ=xQ||X&&XJ.held===!0||lJ,A0=tQ?Math.min(w5,cQ()):kQ?Math.min(N6,cQ()):1,f0=vQ(DJ,tQ?1:0,gQ.press,R),Q=vQ(BJ,kQ,gQ.hoverX,R),Z=vQ(nJ,kQ,gQ.hoverY,R),V=vQ(V0,A0,gQ.press,R),F=MJ.current==="apart"&&XJ.visible&&!xQ,W=AJ.length>0,Y=bQ?vQ(gJ,F?1:0,W?F?gQ.budBody:gQ.budIn:F?gQ.dropletOut:gQ.dropletIn,R):!1;F0=W&&F?F0+R:0;for(let H=0;H<AJ.length;H++){let O=F&&F0>=pQ.wait+(H?pQ.lead+(H-1)*pQ.stagger:0);if(vQ(oQ[H]??={x:0,v:0},O?1:0,O?gQ.budOut:gQ.budIn,R)||F&&!O)Y=!0}if(_0=f(_0+(F?-1:1)*R*12),Y0&&(F||gJ.x<x5))r0();if(RQ=f(RQ+((lJ?1:0)-RQ)*Math.min(1,R*(lJ?W4.in:W4.out))),!lJ&&RQ<0.004)RQ=0;aQ=f(aQ+(kQ-aQ)*Math.min(1,R*(kQ>aQ?W4.even:W4.back)));let q=RQ*W4.amount*2*v5;z4(RQ?`${(1+q*(BJ.x-aQ)*g/Math.max(m,1)).toFixed(4)} ${(1+q*(nJ.x-aQ)).toFixed(4)}`:""),XJ.grow=V0.x;let C=1-UQ>0.004;return UQ=C?UQ+(1-UQ)*Math.min(1,R*14):1,f0||Q||Z||V||Y||lJ||YQ||Y0||RQ>0||C||qJ||HQ||AQ&&U&&XJ.visible},lens:(R)=>{if(R){m=k.offsetWidth,g=k.offsetHeight;let zJ=getComputedStyle(k),BQ=(jJ)=>jJ.endsWith("%")?Math.min(m,g)*parseFloat(jJ)/100:parseFloat(jJ)||0,PJ=BQ(zJ.borderTopLeftRadius);q0=PJ>=Math.min(m,g)/2-0.5?null:PJ;let KJ=[PJ,BQ(zJ.borderTopRightRadius),BQ(zJ.borderBottomRightRadius),BQ(zJ.borderBottomLeftRadius)];i0=q0!==null&&KJ.some((jJ)=>Math.abs(jJ-PJ)>0.01)?KJ:null;let dJ=bQ,uJ=MJ.current==="none"?[]:[...k.children].filter((jJ)=>jJ.hasAttribute("data-glass-drop"));bQ=uJ.length>0;let fJ=uJ.length===1?uJ[0].dataset.glassDrop:"",JQ=fJ==="above"||fJ==="beside";if(AJ=uJ.length>1||JQ?uJ.map((jJ)=>({x:jJ.offsetLeft+k.clientLeft+jJ.offsetWidth/2-m/2,y:jJ.offsetTop+k.clientTop+jJ.offsetHeight/2-g/2,r:jJ.offsetWidth/2,el:jJ})).sort((jJ,GJ)=>jJ.x-GJ.x).slice(0,4):[],y0.length=0,l0=AJ.length>1?Math.max(0,m/2-(AJ[0].x-AJ[0].r-Math.max(0,AJ[1].x-AJ[1].r-AJ[0].x-AJ[0].r))):0,U0=fJ==="above"?Math.max(0,-g/2-(AJ[0].y-AJ[0].r)):0,_Q=fJ!=="beside"?0:AJ[0].x<0?-Math.max(0,-m/2-(AJ[0].x-AJ[0].r)):Math.max(0,AJ[0].x+AJ[0].r-m/2),bQ!==dJ)HJ.wake();let iQ=HJ.resolveColor(P5(k.parentElement));if(VQ=[iQ[0],iQ[1],iQ[2]],AQ){let jJ=a.current.optics,GJ=0.2126*VQ[0]+0.7152*VQ[1]+0.0722*VQ[2],rJ=jJ?.tintColor||getComputedStyle(k).getPropertyValue("--glass-tint").trim()||(GJ>0.5?"":jJ?.dark?.tintColor??""),sJ=rJ?HJ.resolveColor(rJ):null,OJ=sJ?[sJ[0],sJ[1],sJ[2]]:GJ>0.5?[1,1,1]:[0,0,0];OQ=(0.2126*OJ[0]+0.7152*OJ[1]+0.0722*OJ[2]>0.5?"light":"dark")==="dark";let{dye:NJ,adaptive:p,surfaced:kJ}=a.current,hJ=NJ?HJ.resolveColor(NJ):null;oJ=hJ?{color:[hJ[0],hJ[1],hJ[2]],alpha:hJ[3]}:void 0;let iJ=p?`${kJ}:${OQ}`:"";if(iJ!==U4){if(U4=iJ,LQ=iJ?T5(kJ==="clear",OQ):null,iJ)S.stale=!0;v0=0}_4(),TQ=[OJ,OJ];let JJ=OQ?{...jJ,...jJ?.dark}:jJ,FQ=JJ?.borderColor&&(JJ.borderAlpha??0)>0?HJ.resolveColor(JJ.borderColor):null;zQ=FQ?[[FQ[0],FQ[1],FQ[2]],[FQ[0],FQ[1],FQ[2]]]:null,I=FQ?f((JJ?.borderAlpha??0)*FQ[3]):1;let PQ=(JJ?.outlineAlpha??0)>0?HJ.resolveColor(JJ?.outlineColor||"#000000"):null;n0=PQ?{color:[PQ[0],PQ[1],PQ[2]],alpha:f((JJ?.outlineAlpha??0)*PQ[3])}:null,UQ=1,rQ=!0}else{let jJ="glassReady"in k.dataset,GJ=k.style.transition;if(k.style.transition="none",jJ)delete k.dataset.glassReady;let rJ=getComputedStyle(k),sJ=HJ.resolveColor(rJ.backgroundColor),OJ=rJ.borderTopStyle==="solid"?parseFloat(rJ.borderTopWidth)||0:0,z=HJ.resolveColor(rJ.borderTopColor),NJ=rJ.backgroundImage!=="none"||rJ.borderTopStyle!=="solid"&&rJ.borderTopStyle!=="none";if(jJ)k.dataset.glassReady="",getComputedStyle(k).backgroundColor;k.style.transition=GJ;let p=S0(VQ,[sJ[0],sJ[1],sJ[2]],sJ[3]),kJ=OJ>0&&z[3]>0.02?S0(p,[z[0],z[1],z[2]],z[3]):null;z0=NJ||sJ[3]<0.02&&!kJ;let hJ=rQ?S0(TQ[0],TQ[1],UQ):p,iJ=rQ&&zQ?S0(zQ[0],zQ[1],UQ):kJ??p,JJ=rQ&&(hJ.some((FQ,PQ)=>Math.abs(FQ-p[PQ])>0.004)||!!zQ!==!!kJ);if(TQ=[hJ,p],zQ=kJ?[iJ,kJ]:null,UQ=JJ?0:1,rQ=!0,JJ)HJ.wake()}}if(m<2||g<2)return null;if(z0){if(sQ)sQ=!1,delete k.dataset.glassReady;return null}let TJ=f(DJ.x,-0.12,1.15),RJ=Math.max(0.5,V0.x),qJ=mJ(1,Math.min(w5,cQ()),TJ)/RJ,HQ=g*v5/RJ,lJ=AJ.length>0,YQ=bQ?f(gJ.x,0,lJ?1.2:1.06):0,kQ=lJ?l0*YQ:g*(1+P6)*YQ,tQ=U0*(1-YQ),A0=Math.abs(_Q)*(1-YQ),f0=Math.sign(_Q),Q=Math.max(1,a.current.restHeight??g),Z=g/2*qJ+HQ*nJ.x,V=(m/2-g/2)*qJ+HQ*mJ(BJ.x-nJ.x,BJ.x*0.5,mQ(0,0.15,YQ)),F=lJ?Math.ceil((AJ[AJ.length-1].x-(m/2-l0))*pQ.overshoot)+2:0,W=Math.max(m/2*qJ+HQ*BJ.x,!lJ&&YQ>0.001?V+Z:0),Y=XJ.pulled?.sx??1,q=XJ.pulled?.sy??1,C=N0>0?N0:Y===1&&q===1?0:Math.max(m,g)<=LJ.smallUntil?LJ.smallStretchMax:LJ.stretchMax,H=X?Math.ceil(x4(g)/4)+3:0,O=a.current.optics,x=(O?.shadow??1)>0,h=(X?34:20.4)*Math.max(0.05,O?.shadowSoftness??1)*1.5,B=((X?22:11)*Math.max(0,O?.shadowOffset??1)*1.6+h)/c0,w=x&&(O?.shadowSoftness??1)>1?Math.ceil(Q*h/c0)+8:0,c=O?.bendMode!=="bezel"?0:O.bendDepth===void 0?Math.min(0.3*Math.min(m,g),36):f(O.bendDepth)*Math.min(m,g)/2,y=c>0?{depth:c,bend:(O?.refraction??2)*0.5*c,zoom:O?.zoom,split:0.2*Math.max(0,O?.dispersion??0.6),shine:O?.rimShine}:void 0,IJ=y&&y.bend<0?Math.ceil(-y.bend)+2:0,bJ=OQ?a.current.surfacedDark:a.current.surfaced,d=bJ&&bJ!=="liquid"?k5(bJ,m,Q,OQ,a.current.floating,a.current.amount):void 0;if(d&&a.current.squircle)d.squircle=!0,d.tint=oJ,LQ?.apply(d,oJ&&d4(oJ.color,oJ.alpha));let SJ=d?Math.ceil(2.5*Math.max($0.frost,d.frost??0,d.shadow.sigma))+2:0,pJ=!d&&O?.frame?R5(OQ):void 0,cJ=!pJ?0:$Q?14:26,aJ=(zJ)=>Math.max(8,SJ,cJ,Math.ceil(W*(1+zJ)-m/2+2),H,F,w,IJ,_Q?Math.ceil(Math.abs(_Q))+10:0),r=(zJ)=>Math.max(10,SJ,cJ,Math.ceil(Z*(1+zJ)-g/2+2),H,Math.ceil(w/3),IJ,U0?Math.ceil(U0)+10:0),n=aJ(C),eQ=r(C),MQ=Math.max(d?SJ+d.shadow.y:!x?eQ:Math.round(Q*Math.max(0.8,B+0.08)+4)+(w?8:0),IJ),tJ=eQ+(ZJ>0||_J>0?(i4-(Math.ceil(g)+eQ+MQ)%i4)%i4:0),T0=C?{x:n-aJ(0),top:eQ-r(0)}:void 0,eJ=ZJ>0&&!$Q?(n4-(Math.ceil(m)+2*n)%n4)%n4:0,WJ=`${n+m/2}px ${tJ+g/2}px`,vJ=Y===1&&q===1?"":`${(1/Y).toFixed(6)} ${(1/q).toFixed(6)}`;if(vJ!==s0||vJ&&WJ!==G0)ZQ.style.transformOrigin=G0=WJ,ZQ.style.scale=s0=vJ;let yQ=k.getBoundingClientRect(),NQ=f(DJ.x),X0=Q/c0,b0=mJ(c0*0.42,62,NQ),Q4=q0===null?999:q0*(Z/(g/2)),N4=i0?i0.map((zJ)=>zJ*(Z/(g/2))):void 0,{optics:s,covers:D4}=a.current,xJ=D4||d?.kitLight!==void 0?hQ:0,EQ=xJ?mJ(a.current.tint,Math.max(a.current.tint,X4.tint),xJ):a.current.tint,$4=xJ?mJ(a.current.blur,Math.max(a.current.blur,X4.blur),xJ):a.current.blur,DQ=f(OQ?s?.dark?.tint??EQ:EQ);if(d?.kitLight!==void 0)d.kitLight=DQ;let Z4=Math.max(f(s?.light??1,0,3),0.0001),P4=g*0.34*q*mQ(0,0.15,YQ)*(1-mQ(0.8,1,YQ)),q4=Math.hypot(Z*q,kQ*qJ*Y/2)-Z*q,K4=!lJ?void 0:AJ.flatMap((zJ,BQ)=>{let PJ=Math.min(oQ[BQ]?.x??0,1+pQ.overshoot),KJ=mJ(pQ.seed,1,mQ(0,Math.min(1,pQ.grown+BQ*pQ.grownStep),PJ)),dJ=mJ(mJ(AJ[0].x,zJ.x,f(pQ.from)),zJ.x,PJ);if(S4(BQ,dJ-zJ.x,KJ,f(PJ)),PJ<=0.001)return[];let uJ=Q*pQ.softness*mQ(0,0.15,PJ)*(1-mQ(0.8,1,PJ));return[{x:dJ,y:zJ.y+tQ/2,r:zJ.r*KJ,k:uJ*(1-0.6*_0)}]});return{left:-n-k.clientLeft,top:-tJ-k.clientTop,width:m+2*n+eJ,height:g+tJ+MQ,room:T0,unit:X0,cx:n+m/2,cy:tJ+g/2-tQ/2,hx:((m/2-kQ/2)*qJ+HQ*BJ.x)*Y+A0/2,hy:Z*q+tQ/2,radius:Q4,corners:N4,bodyX:-kQ/2*qJ*Y+f0*A0/2,droplets:K4,droplet:!lJ&&YQ>0.001?{x:V*Y,r:Z*q,k:mJ(P4,Math.min(P4,4*q4),_0)}:void 0,bevel:(q0===null?b0:Math.min(b0,Q4/X0*1.2))*Math.max(0.05,s?.bevel??1),band:q0===null||bQ?void 0:b0*0.35*Math.max(0.05,s?.bendDepth??1),face:d,frame:pJ,shadow:0.12*mJ(0.55,1,NQ)*Math.max(0,s?.shadow??1)/Z4,shadowSoftness:34*mJ(0.6,1,NQ)*Math.max(0.05,s?.shadowSoftness??1),shadowOffset:22*mJ(0.5,1,NQ)*Math.max(0,s?.shadowOffset??1),shadowFlush:s?.shadowFlush,strength:Z4,tune:s&&{rim:s.rim,rimWidth:s.rimWidth,fresnel:s.fresnel,inner:s.inner,reflection:s.reflection,caustic:s.caustic,mirror:s.mirror,bendCurve:s.bendCurve,bendDepth:s.bendDepth,saturation:s.saturation,frostEdge:s.frostEdge},color:S0(TQ[0],TQ[1],UQ),border:zQ?S0(zQ[0],zQ[1],UQ):void 0,borderAlpha:AQ?I:void 0,borderWidth:AQ?s?.borderWidth:void 0,outline:AQ&&n0?{...n0,width:Math.max(0,s?.outlineWidth??1)}:void 0,surface:VQ,edgeClear:0.2,cursorLight:s?.cursorLight??!0,pointerLight:s?.pointerLight??!0,reflection:!AQ?void 0:{height:Q,live:U,paint:(zJ,BQ)=>{let PJ=k.getBoundingClientRect(),KJ={left:PJ.left+(PJ.width-m)/2-n,top:PJ.top+(PJ.height-g)/2-tJ,width:m+2*n+eJ,height:g+tJ+MQ};W5(zJ,(j?k.closest(j):null)??document.body,KJ,BQ,{skip:(dJ)=>dJ===k||dJ.hasAttribute("data-glass-skip")||!!D&&dJ.matches(D),onStale:IQ})}},refraction:AQ?{paint:(zJ)=>{zJ.translate(n,tJ);let BQ=D5(VQ),PJ=BQ!==S.fill;S.fill=BQ,zJ.fillStyle=BQ,zJ.fillRect(-n,-tJ,m+2*n+eJ,g+tJ+MQ);let KJ=(j?k.closest(j):null)??document.body,dJ=k.getBoundingClientRect(),uJ=dJ.left+(dJ.width-m)/2,fJ=dJ.top+(dJ.height-g)/2,JQ=zJ.canvas,iQ=`${JQ.width}:${JQ.height}:${Math.round(uJ*2)}:${Math.round(fJ*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,jJ=performance.now();if(!S.ctx)S.ctx=S.canvas.getContext("2d");let GJ={left:uJ-n,top:fJ-tJ,right:uJ+m+n,bottom:fJ+g+MQ},rJ=uJ-S.lx+scrollX-S.sx,sJ=fJ-S.ly+scrollY-S.sy,OJ=S.pinned.filter((XQ)=>{let wQ=XQ.getBoundingClientRect();return wQ.width>0&&wQ.height>0&&wQ.right>GJ.left&&wQ.left<GJ.right&&wQ.bottom>GJ.top&&wQ.top<GJ.bottom}),z=scrollX===S.sx&&scrollY===S.sy?OJ.every((XQ)=>S.painted.includes(XQ)):S.rigid&&!OJ.length&&!S.pins.some((XQ)=>XQ.right>rJ-n&&XQ.left<rJ+m+n&&XQ.bottom>sJ-tJ&&XQ.top<sJ+g+MQ),NJ=!U&&z&&S.size===`${JQ.width}:${JQ.height}`&&Math.abs(rJ)<0.05&&Math.abs(sJ)<0.05,p=zJ.getTransform(),kJ=iQ!==S.key,hJ=!U&&S.ex+S.ey>0&&z&&p.a===S.a&&p.d===S.d&&rJ-n>S.box.left-0.05&&sJ-tJ>S.box.top-0.05&&rJ+m+n<S.box.right+0.05&&sJ+g+MQ<S.box.bottom+0.05,iJ=S.scrolled;if(S.scrolled=!1,S.near!==XJ.near)S.near=XJ.near,S.stale=!0;let JJ=jJ-S.at>(U?12:120),FQ=NJ&&iJ,PQ=!!S.ctx&&(S.stale||(hJ?PJ:kJ&&!NJ||JJ&&!FQ));if(clearTimeout(S.timer),S.timer=0,S.ctx&&PQ){S.stale=!1,S.key=iQ,S.at=jJ,S.size=`${JQ.width}:${JQ.height}`,S.lx=uJ,S.ly=fJ,S.sx=scrollX,S.sy=scrollY;let XQ=U?0:ZJ,wQ=U?0:_J,V4=Math.round(XQ*p.a),F4=Math.round(wQ*p.d);S.ex=V4,S.ey=F4,S.a=p.a,S.d=p.d,S.e=p.e,S.f=p.f,S.box={left:-n-XQ,top:-tJ-wQ,right:m+n+XQ,bottom:g+MQ+wQ};let c5={left:GJ.left-XQ,top:GJ.top-wQ,right:GJ.right+XQ,bottom:GJ.bottom+wQ};if(S.canvas.width!==JQ.width+2*V4||S.canvas.height!==JQ.height+2*F4)S.canvas.width=JQ.width+2*V4,S.canvas.height=JQ.height+2*F4;let C4=S.ctx;C4.setTransform(1,0,0,1,0,0),C4.clearRect(0,0,S.canvas.width,S.canvas.height),C4.setTransform(p.a,p.b,p.c,p.d,p.e+V4,p.f+F4);let x0={pinned:[],touched:!1,loose:!1,text:!1,within:{left:uJ,top:fJ,right:uJ+m,bottom:fJ+g}};if(u4(C4,KJ,{origin:{left:uJ,top:fJ},region:c5,pinnedIn:GJ,skip:(L0)=>L0===k||L0.hasAttribute("data-glass-skip")||!!XJ.near?.includes(L0)||!!D&&L0.matches(D),onStale:()=>{S.stale=!0,XJ.dirty=!0,HJ.wake()},found:x0}),a.current.covers||a.current.surfaced==="hybrid")o0(x0.text);if(LQ)u0({x:p.e+V4,y:p.f+F4,a:p.a,d:p.d});S.pinned=x0.pinned,S.rigid=!x0.loose,S.painted=[],S.pins=[];for(let L0 of x0.touched?x0.pinned:[]){let nQ=L0.getBoundingClientRect();if(!(nQ.width>0&&nQ.height>0&&nQ.right>GJ.left&&nQ.left<GJ.right&&nQ.bottom>GJ.top&&nQ.top<GJ.bottom))continue;S.painted.push(L0),S.pins.push({left:nQ.left-uJ,top:nQ.top-fJ,right:nQ.right-uJ,bottom:nQ.bottom-fJ})}}zJ.save(),zJ.setTransform(1,0,0,1,0,0);let W0=hJ&&!PQ,r4=W0?-Math.round(S.ex+S.a*rJ+S.e-p.e):-S.ex,s4=W0?-Math.round(S.ey+S.d*sJ+S.f-p.f):-S.ey;if(zJ.drawImage(S.canvas,r4,s4),zJ.restore(),W0?!NJ||!iJ&&jJ-S.at>E4.after:FQ&&JJ&&!PQ)I6((XQ)=>S.timer=XQ,()=>{S.stale=!0,XJ.repaint=!0,HJ.wake()});let o4=`${JQ.width}:${JQ.height}:${r4}:${s4}`,a4=o4!==S.read;if(S.read=o4,W0&&a4)m5=jJ;return PQ||PJ||a4},refract:mJ(44,37,NQ)*Math.max(0,s?.refraction??1),magnify:Math.max(0,s?.magnify??0),dispersion:Math.max(0,s?.dispersion??0.12),blurCenter:Math.max(0,s?.clearBlur??0.35),blurEdge:Math.max(0,s?.clearBlurEdge??2.2),frost:d?0:DQ,blur:d?d.frost??$0.frost:$4,blurMix:s?.frostMix,radial:s?.bendMode==="radial"?0.065*Math.max(0,s?.refraction??1):void 0,bezel:y}:void 0,screenX:yQ.left+yQ.width/2,screenY:yQ.top+yQ.height/2,scale:yQ.width/Math.max(m*Y,0.001)}},drawn:()=>{if(sQ)return;sQ=!0,k.dataset.glassReady=""},lost:()=>{delete k.dataset.glassReady,XJ.grow=1}},M0=()=>k.matches(":disabled, [aria-disabled='true']"),IQ=()=>{XJ.dirty=!0,HJ.wake()};KQ.current=IQ,fQ.current=()=>{if(!X||k.matches(":disabled"))return;if(bQ&&MJ.current==="merged"&&gJ.x>=x5)Y0=!0;else r0();IQ()},uQ.current=()=>{if(!X||k.matches(":disabled"))return;if(K0)BJ.v+=L4.x,nJ.v+=L4.y;j0=Math.max(0,Z0.current??b5),HJ.light(XJ),IQ()},u5.set(k,()=>{HJ.light(XJ),IQ()}),f5.set(k,(R,TJ,RJ)=>{if(N0!==RJ)XJ.dirty=!0;N0=RJ,XJ.pulled={x:0,y:0,sx:R,sy:TJ},XJ.repaint=!0,HJ.wake()});let e0=()=>{u5.delete(k),f5.delete(k)},B0=()=>{if(!X||M0())return;xQ=!0,HJ.wake()},D0=()=>{xQ=!1,HJ.wake()},P0=(R)=>{if(!X||R.pointerType!=="mouse"||M0())return;K0=!0,IQ()},C0=()=>{xQ=!1,K0=!1,IQ()},GQ=(G?k.closest(G):null)??k;if(GQ!==k)XJ.pressArea=GQ;GQ.addEventListener("pointerdown",B0),GQ.addEventListener("pointerup",D0),GQ.addEventListener("pointercancel",D0),GQ.addEventListener("pointerenter",P0),GQ.addEventListener("pointerleave",C0);let J4=new IntersectionObserver(([R])=>{XJ.visible=R.isIntersecting,IQ()});J4.observe(k);let I0=new ResizeObserver(IQ);I0.observe(k),k.addEventListener("glass-measure",IQ);let H0=new MutationObserver(IQ);H0.observe(k,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let G4=(R)=>{let TJ=R.target instanceof Element?R.target:null;if(!TJ)S.scrolled=!0;else if(TJ.contains(k))S.stale=!0;else{let RJ=TJ.getBoundingClientRect(),qJ=ZQ.getBoundingClientRect();if(!(RJ.right>qJ.left&&RJ.left<qJ.right&&RJ.bottom>qJ.top&&RJ.top<qJ.bottom))return}XJ.repaint=!0,HJ.wake()};if(AQ)addEventListener("scroll",G4,{passive:!0,capture:!0});return HJ.add(XJ),()=>{HJ.remove(XJ),clearTimeout(S.timer),clearTimeout(qQ),clearTimeout(a0),d0.clearRect(0,0,ZQ.width,ZQ.height),J4.disconnect(),I0.disconnect(),k.removeEventListener("glass-measure",IQ),H0.disconnect(),removeEventListener("scroll",G4,{capture:!0}),GQ.removeEventListener("pointerdown",B0),GQ.removeEventListener("pointerup",D0),GQ.removeEventListener("pointercancel",D0),GQ.removeEventListener("pointerenter",P0),GQ.removeEventListener("pointerleave",C0),delete k.dataset.glassReady,delete k.dataset.glassTone,k.style.removeProperty("--glass-bend");for(let R of AJ)for(let TJ of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])R.el.style.removeProperty(TJ);ZQ.style.scale="",KQ.current=null,uQ.current=null,fQ.current=null,e0()}},[$,j,U,ZJ,_J,$Q,D,G,N,X,_,v]),O0.jsxs(O0.Fragment,{children:[O0.jsx(l4,{}),O0.jsx("canvas",{ref:CQ,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}

})(module,module.exports,localRequire);
return module.exports;
})();

/**
 * 川版 · DeepSeek Harness 主题补丁 —— 浏览器端 Cordis 插件（可读源码）
 *
 * build.mjs 会把本文件包进 window.__ModuleLoader__.load(...) 外壳，并把
 *   /*__THEMES__*\/ []      → 构建出的 8 套皮肤（令牌 + 预览色）
 *   /*__STYLE_CSS__*\/ ''   → src/plugin.css
 * 两处占位符替换为真实数据后写入 lib/client.js。
 *
 * 机制（全部走 dsh 官方扩展点，不修改应用本体）：
 *   - ctx.theme.register()  注册 8 套主题（别名层令牌覆盖 + Shiki 语法色）
 *   - ctx.theme.setTheme()  切换当前主题
 *   - ctx.slots.register()  settings.general.item → 「皮肤主题」胶囊面板
 *                           sidebar.footer.action → 左下角「配额卡片」
 *                           sidebar.panellist     → 侧栏「Token 统计」入口
 *                           main (key)            → 「Token 统计」整页视图
 *   - localStorage          记住 皮肤/排版/打磨/配额卡片 偏好
 *   - fetch('/chuanban-api') 由 Host 半边（lib/index.js）提供本机用量只读聚合
 */
const React = require('react')
const h = React.createElement
// 明细浮层需要挂到 document.body（侧栏容器可能 overflow:hidden / 有层叠上下文），失败时降级为原地 fixed
let ReactDOM = null
try {
  ReactDOM = require('react-dom')
} catch {
  ReactDOM = null
}

const THEMES = [{"id":"chuanban-morandi-light","zhLabel":"莫兰迪矿灰","enLabel":"Morandi Mineral","badge":"MO","order":10,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#f4f1ea","sidebar":"#e8e3d9","card":"#faf8f3","line":"#d7d4ce","fg":"#24221f","primary":"#c86d51","onPrimary":"#ffffff","glow":"#3F6E7A0D","link":"#3f6e7a"},"tokens":{"--dsw-alias-bg-base":"#f4f1ea","--dsw-alias-bg-document-preview":"#e8e3d9","--dsw-alias-bg-document-selection":"rgba(200, 109, 81, 0.32)","--dsw-alias-label-document-preview":"#5e5c58","--dsw-alias-bg-layer-1":"#faf8f3","--dsw-alias-bg-layer-2":"#fcfbf7","--dsw-alias-bg-layer-3":"#fcfbf7","--dsw-alias-bg-overlay":"#dfd9cd","--dsw-alias-bg-module-platform":"#dfd9cd","--dsw-alias-bg-multi-select":"#dfd9cd","--dsw-alias-bg-skeleton":"rgba(36, 34, 31, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(252, 251, 247, 0.72)","--dsw-alias-bg-presentation-stage":"#dfd9cd","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(36, 34, 31, 0.05)","--dsw-alias-border-l2":"rgba(199, 195, 188, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(36, 34, 31, 0.06)","--dsw-alias-border-l3":"rgba(36, 34, 31, 0.15)","--dsw-alias-border-l4":"rgba(36, 34, 31, 0.22)","--dsw-alias-border-selected":"#c86d51","--dsw-alias-brand-primary":"#24221f","--dsw-alias-brand-primary-invert":"#f4f1ea","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c86d51","--dsw-alias-brand-text":"#24221f","--dsw-alias-button-contrast-fill":"#24221f","--dsw-alias-button-elevated-fill":"#faf8f3","--dsw-alias-button-floating-fill":"#faf8f3","--dsw-alias-button-floating-hover":"#e8e3d9","--dsw-alias-button-ghost-active-border":"rgba(36, 34, 31, 0.42)","--dsw-alias-button-ghost-active-fill":"#f1e9e1","--dsw-alias-button-ghost-active-hover":"#efe1d8","--dsw-alias-button-info-fill":"#c86d51","--dsw-alias-button-info-hover":"#3e2e27","--dsw-alias-button-primary-dimmed":"#efe1d8","--dsw-alias-button-primary-fill":"#c86d51","--dsw-alias-button-primary-hover":"#3e2e27","--dsw-alias-appearance-selected-fill":"#f1e9e1","--dsw-alias-appearance-selected-border":"#c86d51","--dsw-alias-card-fill":"#faf8f3","--dsw-alias-card-fill-hover":"#2b2926","--dsw-alias-card-tile-fill":"rgba(252, 251, 247, 0.55)","--dsw-alias-label-primary":"#24221f","--dsw-alias-label-primary-bluish":"#6e4436","--dsw-alias-label-primary-dimmed":"#24221f","--dsw-alias-label-primary-foreground":"#faf8f3","--dsw-alias-label-primary-inverted":"#f4f1ea","--dsw-alias-label-secondary":"#5e5c58","--dsw-alias-label-tertiary":"#827f7a","--dsw-alias-label-caption":"#9d9a95","--dsw-alias-label-dimmed":"#bab7b1","--dsw-alias-label-on-color":"#faf8f3","--dsw-alias-label-shimmer":"rgba(36, 34, 31, 0.28)","--dsw-alias-link":"#3f6e7a","--dsw-alias-menu-icon":"#5e5c58","--dsw-alias-interactive-bg-hover":"rgba(36, 34, 31, 0.055)","--dsw-alias-interactive-bg-active":"rgba(36, 34, 31, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(200, 109, 81, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(184, 74, 62, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#eae7e0","--dsw-alias-markdown-citation":"#e8e5de","--dsw-alias-markdown-code-block":"#ebe8e1","--dsw-alias-markdown-code-block-banner":"#eeebe4","--dsw-alias-markdown-code-segment-selected":"#faf8f3","--dsw-alias-markdown-code-segment-unselected":"#ebe8e1","--dsw-alias-markdown-inline-code":"#ebe8e1","--dsw-alias-markdown-placeholder":"#ebe8e1","--dsw-alias-markdown-tag":"#e3e0da","--dsw-alias-turn-trigger-bg":"#ebe8e1","--dsw-alias-turn-trigger-bg-hover":"rgba(36, 34, 31, 0.055)","--dsw-alias-hovercard-bg":"#393733","--dsw-alias-hovercard-label-primary":"#f4f1ea","--dsw-alias-hovercard-label-secondary":"#c0bdb7","--dsw-alias-hovercard-label-tertiary":"#a09d98","--dsw-alias-hovercard-state-done":"#bcccd0","--dsw-alias-hovercard-state-error":"#edd2cf","--dsw-alias-toast-bg":"#393733","--dsw-alias-toast-label":"#f4f1ea","--dsw-alias-toast-action":"#3f6e7a","--dsw-alias-tooltip-bg":"#393733","--dsw-alias-tooltip-label":"#f4f1ea","--dsw-alias-tooltip-key-bg":"#575550","--dsw-alias-scrollbar-bg-l1":"#d9d6d0","--dsw-alias-scrollbar-bg-l2":"#d9d6d0","--dsw-alias-scrollbar-hover-l1":"#c2bfb9","--dsw-alias-scrollbar-hover-l2":"#c2bfb9","--dsw-alias-state-business-primary":"#c86d51","--dsw-alias-state-business-tertiary":"#efe1d8","--dsw-alias-state-done-primary":"#6e5679","--dsw-alias-state-error-primary":"#b84a3e","--dsw-alias-state-error-secondary":"#c56f64","--dsw-alias-state-idle-primary":"#bab7b1","--dsw-alias-state-success-primary":"#2b5e53","--dsw-alias-state-success-secondary":"#577e74","--dsw-alias-state-success-tertiary":"#d8dcd5","--dsw-alias-state-warn-label":"#9a6b28","--dsw-alias-state-warn-primary":"#9a6b28","--dsw-alias-state-warn-secondary":"#ae8853","--dsw-alias-state-warn-tertiary":"#e7decf","--dsw-alias-code-diff-added":"rgba(43, 94, 83, 0.12)","--dsw-alias-code-diff-deleted":"rgba(184, 74, 62, 0.12)","--dsw-alias-file-diff-added-bg":"#d8dcd5","--dsw-alias-file-diff-added-gutter":"#e4e5de","--dsw-alias-file-diff-added-marker":"#2b5e53","--dsw-alias-file-diff-deleted-bg":"#edddd5","--dsw-alias-file-diff-deleted-gutter":"#f0e5de","--dsw-alias-file-diff-deleted-marker":"#b84a3e","--dsw-alias-switch-thumb":"#fcfbf7","--dsw-alias-chart-messages":"#c86d51","--dsw-alias-chart-system":"#827f7a","--dsw-alias-chart-tools":"#6e5679","--dsw-alias-trajectory-accent":"#c86d51","--dsw-alias-illustration-background":"#e8e3d9","--dsw-alias-illustration-backing":"#d3d0ca","--dsw-alias-illustration-detail":"#b6b3ad","--dsw-alias-illustration-inset":"#dfd9cd","--dsw-alias-illustration-shadow":"#dfd9cd","--dsw-alias-illustration-surface":"#dfd9cd","--dsw-specific-bubble":"#f1e8df","--dsw-specific-bubble-highlight":"#ebd7cb","--dsw-specific-file-upload-track":"rgba(36, 34, 31, 0.08)","--dsw-specific-guide-hero":"#dfd9cd","--dsw-specific-input-major":"#faf8f3","--dsw-specific-login-input":"#e8e3d9","--dsw-specific-menu":"rgba(247, 245, 239, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(232, 227, 217, 0.94)","--dsw-specific-selector":"#dfd9cd","--dsw-specific-sidebar-fill":"#e8e3d9","--dsw-specific-sidebar-nav-item-active":"#dfd9cd","--dsw-specific-sidebar-nav-item-active-accent":"#efe1d8","--dsw-specific-sidebar-right-flash":"#c86d51","--dsw-specific-tip":"#dfd9cd","--cb-glow":"#3F6E7A0D","--shiki-token-comment":"#857E73","--shiki-token-keyword":"#3F6E7A","--shiki-token-string":"#2B5E53","--shiki-token-string-expression":"#2B5E53","--shiki-token-constant":"#6E5679","--shiki-token-function":"#B3583D","--shiki-token-parameter":"#9A6B28","--shiki-token-punctuation":"#6E685E","--shiki-token-link":"#3F6E7A"},"syntax":{"comment":"#857E73","punctuation":"#6E685E","property":"#6E5679","deleted":"#B84A3E","inserted":"#2B5E53","tag":"#655070","constant":"#6E5679","number":"#8A6228","string":"#2B5E53","attrName":"#386B5F","builtin":"#386B5F","operator":"#7D5E3C","variable":"#9A6B28","attrValue":"#3F6E7A","keyword":"#3F6E7A","function":"#B3583D","className":"#9E4A32","regex":"#8A6228"}},{"id":"chuanban-absolutely-light","zhLabel":"Absolutely!","enLabel":"Absolutely!","badge":"✳️","order":20,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#fcfcfb","sidebar":"#f7f5f0","card":"#ffffff","line":"#dddddc","fg":"#1f1e1d","primary":"#d97757","onPrimary":"#ffffff","glow":"#00000000","link":"#b85b3c"},"tokens":{"--dsw-alias-bg-base":"#fcfcfb","--dsw-alias-bg-document-preview":"#f7f5f0","--dsw-alias-bg-document-selection":"rgba(217, 119, 87, 0.32)","--dsw-alias-label-document-preview":"#5d5c5b","--dsw-alias-bg-layer-1":"#ffffff","--dsw-alias-bg-layer-2":"#ffffff","--dsw-alias-bg-layer-3":"#ffffff","--dsw-alias-bg-overlay":"#efece5","--dsw-alias-bg-module-platform":"#efece5","--dsw-alias-bg-multi-select":"#efece5","--dsw-alias-bg-skeleton":"rgba(31, 30, 29, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(255, 255, 255, 0.72)","--dsw-alias-bg-presentation-stage":"#efece5","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(31, 30, 29, 0.05)","--dsw-alias-border-l2":"rgba(156, 156, 156, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(31, 30, 29, 0.06)","--dsw-alias-border-l3":"rgba(31, 30, 29, 0.15)","--dsw-alias-border-l4":"rgba(31, 30, 29, 0.22)","--dsw-alias-border-selected":"#d97757","--dsw-alias-brand-primary":"#1f1e1d","--dsw-alias-brand-primary-invert":"#fcfcfb","--dsw-alias-brand-primary-new-colorprimary-new-color":"#d97757","--dsw-alias-brand-text":"#1f1e1d","--dsw-alias-button-contrast-fill":"#1f1e1d","--dsw-alias-button-elevated-fill":"#ffffff","--dsw-alias-button-floating-fill":"#ffffff","--dsw-alias-button-floating-hover":"#f7f5f0","--dsw-alias-button-ghost-active-border":"rgba(31, 30, 29, 0.42)","--dsw-alias-button-ghost-active-fill":"#faf4f1","--dsw-alias-button-ghost-active-hover":"#f8ece7","--dsw-alias-button-info-fill":"#d97757","--dsw-alias-button-info-hover":"#3d2c26","--dsw-alias-button-primary-dimmed":"#f8ece7","--dsw-alias-button-primary-fill":"#d97757","--dsw-alias-button-primary-hover":"#3d2c26","--dsw-alias-appearance-selected-fill":"#faf4f1","--dsw-alias-appearance-selected-border":"#d97757","--dsw-alias-card-fill":"#ffffff","--dsw-alias-card-fill-hover":"#272625","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.55)","--dsw-alias-label-primary":"#1f1e1d","--dsw-alias-label-primary-bluish":"#734637","--dsw-alias-label-primary-dimmed":"#1f1e1d","--dsw-alias-label-primary-foreground":"#ffffff","--dsw-alias-label-primary-inverted":"#fcfcfb","--dsw-alias-label-secondary":"#5d5c5b","--dsw-alias-label-tertiary":"#828281","--dsw-alias-label-caption":"#9f9f9e","--dsw-alias-label-dimmed":"#bebebd","--dsw-alias-label-on-color":"#ffffff","--dsw-alias-label-shimmer":"rgba(31, 30, 29, 0.28)","--dsw-alias-link":"#b85b3c","--dsw-alias-menu-icon":"#5d5c5b","--dsw-alias-interactive-bg-hover":"rgba(31, 30, 29, 0.055)","--dsw-alias-interactive-bg-active":"rgba(31, 30, 29, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(217, 119, 87, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(220, 38, 38, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#f1f1f0","--dsw-alias-markdown-citation":"#efefee","--dsw-alias-markdown-code-block":"#f2f2f1","--dsw-alias-markdown-code-block-banner":"#f6f6f5","--dsw-alias-markdown-code-segment-selected":"#ffffff","--dsw-alias-markdown-code-segment-unselected":"#f2f2f1","--dsw-alias-markdown-inline-code":"#f2f2f1","--dsw-alias-markdown-placeholder":"#f2f2f1","--dsw-alias-markdown-tag":"#eaeae9","--dsw-alias-turn-trigger-bg":"#f2f2f1","--dsw-alias-turn-trigger-bg-hover":"rgba(31, 30, 29, 0.055)","--dsw-alias-hovercard-bg":"#353433","--dsw-alias-hovercard-label-primary":"#fcfcfb","--dsw-alias-hovercard-label-secondary":"#c4c4c3","--dsw-alias-hovercard-label-tertiary":"#a2a2a1","--dsw-alias-hovercard-state-done":"#e6c6bb","--dsw-alias-hovercard-state-error":"#f6c9c9","--dsw-alias-toast-bg":"#353433","--dsw-alias-toast-label":"#fcfcfb","--dsw-alias-toast-action":"#b85b3c","--dsw-alias-tooltip-bg":"#353433","--dsw-alias-tooltip-label":"#fcfcfb","--dsw-alias-tooltip-key-bg":"#555453","--dsw-alias-scrollbar-bg-l1":"#dfdfde","--dsw-alias-scrollbar-bg-l2":"#dfdfde","--dsw-alias-scrollbar-hover-l1":"#c7c7c6","--dsw-alias-scrollbar-hover-l2":"#c7c7c6","--dsw-alias-state-business-primary":"#d97757","--dsw-alias-state-business-tertiary":"#f8ece7","--dsw-alias-state-done-primary":"#7b4e6e","--dsw-alias-state-error-primary":"#dc2626","--dsw-alias-state-error-secondary":"#e35555","--dsw-alias-state-idle-primary":"#bebebd","--dsw-alias-state-success-primary":"#15803d","--dsw-alias-state-success-secondary":"#489b67","--dsw-alias-state-success-tertiary":"#dcebe0","--dsw-alias-state-warn-label":"#b45309","--dsw-alias-state-warn-primary":"#b45309","--dsw-alias-state-warn-secondary":"#c4783e","--dsw-alias-state-warn-tertiary":"#f2e4d9","--dsw-alias-code-diff-added":"rgba(21, 128, 61, 0.12)","--dsw-alias-code-diff-deleted":"rgba(220, 38, 38, 0.12)","--dsw-alias-file-diff-added-bg":"#dcebe0","--dsw-alias-file-diff-added-gutter":"#eaf2ec","--dsw-alias-file-diff-added-marker":"#15803d","--dsw-alias-file-diff-deleted-bg":"#f8e2e1","--dsw-alias-file-diff-deleted-gutter":"#faedec","--dsw-alias-file-diff-deleted-marker":"#dc2626","--dsw-alias-switch-thumb":"#ffffff","--dsw-alias-chart-messages":"#d97757","--dsw-alias-chart-system":"#828281","--dsw-alias-chart-tools":"#7b4e6e","--dsw-alias-trajectory-accent":"#d97757","--dsw-alias-illustration-background":"#f7f5f0","--dsw-alias-illustration-backing":"#d9d8d7","--dsw-alias-illustration-detail":"#bab9b8","--dsw-alias-illustration-inset":"#efece5","--dsw-alias-illustration-shadow":"#efece5","--dsw-alias-illustration-surface":"#efece5","--dsw-specific-bubble":"#faf3f0","--dsw-specific-bubble-highlight":"#f5e1da","--dsw-specific-file-upload-track":"rgba(31, 30, 29, 0.08)","--dsw-specific-guide-hero":"#efece5","--dsw-specific-input-major":"#ffffff","--dsw-specific-login-input":"#f7f5f0","--dsw-specific-menu":"rgba(254, 254, 253, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(247, 245, 240, 0.94)","--dsw-specific-selector":"#efece5","--dsw-specific-sidebar-fill":"#f7f5f0","--dsw-specific-sidebar-nav-item-active":"#efece5","--dsw-specific-sidebar-nav-item-active-accent":"#f8ece7","--dsw-specific-sidebar-right-flash":"#d97757","--dsw-specific-tip":"#efece5","--cb-glow":"#00000000","--shiki-token-comment":"#847C73","--shiki-token-keyword":"#2B647A","--shiki-token-string":"#1D6F42","--shiki-token-string-expression":"#1D6F42","--shiki-token-constant":"#8B5424","--shiki-token-function":"#B85134","--shiki-token-parameter":"#9B5E1F","--shiki-token-punctuation":"#6A645D","--shiki-token-link":"#2B647A"},"syntax":{"comment":"#847C73","punctuation":"#6A645D","property":"#7B4E6E","deleted":"#C63A32","inserted":"#1D6F42","tag":"#A64229","constant":"#8B5424","number":"#8B5424","string":"#1D6F42","attrName":"#2F6B5D","builtin":"#2F6B5D","operator":"#7A5A3A","variable":"#9B5E1F","attrValue":"#2B647A","keyword":"#2B647A","function":"#B85134","className":"#9E3F26","regex":"#8B5424"}},{"id":"chuanban-claude-purewhite-light","zhLabel":"素绢浅雾","enLabel":"Silk Mist","badge":"PW","order":30,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#f8f6f1","sidebar":"#efece5","card":"#fcfbf8","line":"#dbd9d4","fg":"#262421","primary":"#c86d51","onPrimary":"#ffffff","glow":"#3F6E7A0A","link":"#3f6e7a"},"tokens":{"--dsw-alias-bg-base":"#f8f6f1","--dsw-alias-bg-document-preview":"#efece5","--dsw-alias-bg-document-selection":"rgba(200, 109, 81, 0.32)","--dsw-alias-label-document-preview":"#615f5b","--dsw-alias-bg-layer-1":"#fcfbf8","--dsw-alias-bg-layer-2":"#ffffff","--dsw-alias-bg-layer-3":"#ffffff","--dsw-alias-bg-overlay":"#e6e2d9","--dsw-alias-bg-module-platform":"#e6e2d9","--dsw-alias-bg-multi-select":"#e6e2d9","--dsw-alias-bg-skeleton":"rgba(38, 36, 33, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(255, 255, 255, 0.72)","--dsw-alias-bg-presentation-stage":"#e6e2d9","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(38, 36, 33, 0.05)","--dsw-alias-border-l2":"rgba(219, 217, 211, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(38, 36, 33, 0.06)","--dsw-alias-border-l3":"rgba(38, 36, 33, 0.15)","--dsw-alias-border-l4":"rgba(38, 36, 33, 0.22)","--dsw-alias-border-selected":"#c86d51","--dsw-alias-brand-primary":"#262421","--dsw-alias-brand-primary-invert":"#f8f6f1","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c86d51","--dsw-alias-brand-text":"#262421","--dsw-alias-button-contrast-fill":"#262421","--dsw-alias-button-elevated-fill":"#fcfbf8","--dsw-alias-button-floating-fill":"#fcfbf8","--dsw-alias-button-floating-hover":"#efece5","--dsw-alias-button-ghost-active-border":"rgba(38, 36, 33, 0.42)","--dsw-alias-button-ghost-active-fill":"#f5eee7","--dsw-alias-button-ghost-active-hover":"#f2e6de","--dsw-alias-button-info-fill":"#c86d51","--dsw-alias-button-info-hover":"#403029","--dsw-alias-button-primary-dimmed":"#f2e6de","--dsw-alias-button-primary-fill":"#c86d51","--dsw-alias-button-primary-hover":"#403029","--dsw-alias-appearance-selected-fill":"#f5eee7","--dsw-alias-appearance-selected-border":"#c86d51","--dsw-alias-card-fill":"#fcfbf8","--dsw-alias-card-fill-hover":"#2d2c29","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.55)","--dsw-alias-label-primary":"#262421","--dsw-alias-label-primary-bluish":"#6f4537","--dsw-alias-label-primary-dimmed":"#262421","--dsw-alias-label-primary-foreground":"#fcfbf8","--dsw-alias-label-primary-inverted":"#f8f6f1","--dsw-alias-label-secondary":"#615f5b","--dsw-alias-label-tertiary":"#85837f","--dsw-alias-label-caption":"#a09e9a","--dsw-alias-label-dimmed":"#bdbbb7","--dsw-alias-label-on-color":"#fcfbf8","--dsw-alias-label-shimmer":"rgba(38, 36, 33, 0.28)","--dsw-alias-link":"#3f6e7a","--dsw-alias-menu-icon":"#615f5b","--dsw-alias-interactive-bg-hover":"rgba(38, 36, 33, 0.055)","--dsw-alias-interactive-bg-active":"rgba(38, 36, 33, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(200, 109, 81, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(184, 74, 62, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#eeece7","--dsw-alias-markdown-citation":"#ebe9e5","--dsw-alias-markdown-code-block":"#efede8","--dsw-alias-markdown-code-block-banner":"#f2f0eb","--dsw-alias-markdown-code-segment-selected":"#fcfbf8","--dsw-alias-markdown-code-segment-unselected":"#efede8","--dsw-alias-markdown-inline-code":"#efede8","--dsw-alias-markdown-placeholder":"#efede8","--dsw-alias-markdown-tag":"#e7e5e0","--dsw-alias-turn-trigger-bg":"#efede8","--dsw-alias-turn-trigger-bg-hover":"rgba(38, 36, 33, 0.055)","--dsw-alias-hovercard-bg":"#3b3936","--dsw-alias-hovercard-label-primary":"#f8f6f1","--dsw-alias-hovercard-label-secondary":"#c3c1bd","--dsw-alias-hovercard-label-tertiary":"#a3a19d","--dsw-alias-hovercard-state-done":"#bcccd0","--dsw-alias-hovercard-state-error":"#edd2cf","--dsw-alias-toast-bg":"#3b3936","--dsw-alias-toast-label":"#f8f6f1","--dsw-alias-toast-action":"#3f6e7a","--dsw-alias-tooltip-bg":"#3b3936","--dsw-alias-tooltip-label":"#f8f6f1","--dsw-alias-tooltip-key-bg":"#595754","--dsw-alias-scrollbar-bg-l1":"#dddbd6","--dsw-alias-scrollbar-bg-l2":"#dddbd6","--dsw-alias-scrollbar-hover-l1":"#c6c4bf","--dsw-alias-scrollbar-hover-l2":"#c6c4bf","--dsw-alias-state-business-primary":"#c86d51","--dsw-alias-state-business-tertiary":"#f2e6de","--dsw-alias-state-done-primary":"#6e5679","--dsw-alias-state-error-primary":"#b84a3e","--dsw-alias-state-error-secondary":"#c67065","--dsw-alias-state-idle-primary":"#bdbbb7","--dsw-alias-state-success-primary":"#2b5e53","--dsw-alias-state-success-secondary":"#587f76","--dsw-alias-state-success-tertiary":"#dbe1db","--dsw-alias-state-warn-label":"#9a6b28","--dsw-alias-state-warn-primary":"#9a6b28","--dsw-alias-state-warn-secondary":"#af8a54","--dsw-alias-state-warn-tertiary":"#ebe3d5","--dsw-alias-code-diff-added":"rgba(43, 94, 83, 0.12)","--dsw-alias-code-diff-deleted":"rgba(184, 74, 62, 0.12)","--dsw-alias-file-diff-added-bg":"#dbe1db","--dsw-alias-file-diff-added-gutter":"#e8eae4","--dsw-alias-file-diff-added-marker":"#2b5e53","--dsw-alias-file-diff-deleted-bg":"#f0e1dc","--dsw-alias-file-diff-deleted-gutter":"#f4eae4","--dsw-alias-file-diff-deleted-marker":"#b84a3e","--dsw-alias-switch-thumb":"#ffffff","--dsw-alias-chart-messages":"#c86d51","--dsw-alias-chart-system":"#85837f","--dsw-alias-chart-tools":"#6e5679","--dsw-alias-trajectory-accent":"#c86d51","--dsw-alias-illustration-background":"#efece5","--dsw-alias-illustration-backing":"#d6d4d0","--dsw-alias-illustration-detail":"#b9b7b3","--dsw-alias-illustration-inset":"#e6e2d9","--dsw-alias-illustration-shadow":"#e6e2d9","--dsw-alias-illustration-surface":"#e6e2d9","--dsw-specific-bubble":"#f5ece6","--dsw-specific-bubble-highlight":"#eedbd1","--dsw-specific-file-upload-track":"rgba(38, 36, 33, 0.08)","--dsw-specific-guide-hero":"#e6e2d9","--dsw-specific-input-major":"#fcfbf8","--dsw-specific-login-input":"#efece5","--dsw-specific-menu":"rgba(250, 249, 245, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(239, 236, 229, 0.94)","--dsw-specific-selector":"#e6e2d9","--dsw-specific-sidebar-fill":"#efece5","--dsw-specific-sidebar-nav-item-active":"#e6e2d9","--dsw-specific-sidebar-nav-item-active-accent":"#f2e6de","--dsw-specific-sidebar-right-flash":"#c86d51","--dsw-specific-tip":"#e6e2d9","--cb-glow":"#3F6E7A0A","--shiki-token-comment":"#857E73","--shiki-token-keyword":"#3F6E7A","--shiki-token-string":"#2B5E53","--shiki-token-string-expression":"#2B5E53","--shiki-token-constant":"#6E5679","--shiki-token-function":"#B3583D","--shiki-token-parameter":"#9A6B28","--shiki-token-punctuation":"#6E685E","--shiki-token-link":"#3F6E7A"},"syntax":{"comment":"#857E73","punctuation":"#6E685E","property":"#6E5679","deleted":"#B84A3E","inserted":"#2B5E53","tag":"#655070","constant":"#6E5679","number":"#8A6228","string":"#2B5E53","attrName":"#386B5F","builtin":"#386B5F","operator":"#7D5E3C","variable":"#9A6B28","attrValue":"#3F6E7A","keyword":"#3F6E7A","function":"#B3583D","className":"#9E4A32","regex":"#8A6228"}},{"id":"chuanban-vintage-deep-light","zhLabel":"敦煌古壁","enLabel":"Dunhuang Fresco","badge":"VD","order":40,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#efe8dc","sidebar":"#e3d9c8","card":"#f6f0e6","line":"#d3cdc2","fg":"#28241f","primary":"#c2664a","onPrimary":"#ffffff","glow":"#3F6E7A0D","link":"#3f6e7a"},"tokens":{"--dsw-alias-bg-base":"#efe8dc","--dsw-alias-bg-document-preview":"#e3d9c8","--dsw-alias-bg-document-selection":"rgba(194, 102, 74, 0.32)","--dsw-alias-label-document-preview":"#605b54","--dsw-alias-bg-layer-1":"#f6f0e6","--dsw-alias-bg-layer-2":"#faf5ec","--dsw-alias-bg-layer-3":"#faf5ec","--dsw-alias-bg-overlay":"#d9ccb8","--dsw-alias-bg-module-platform":"#d9ccb8","--dsw-alias-bg-multi-select":"#d9ccb8","--dsw-alias-bg-skeleton":"rgba(40, 36, 31, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(250, 245, 236, 0.72)","--dsw-alias-bg-presentation-stage":"#d9ccb8","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(40, 36, 31, 0.05)","--dsw-alias-border-l2":"rgba(203, 195, 182, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(40, 36, 31, 0.06)","--dsw-alias-border-l3":"rgba(40, 36, 31, 0.15)","--dsw-alias-border-l4":"rgba(40, 36, 31, 0.22)","--dsw-alias-border-selected":"#c2664a","--dsw-alias-brand-primary":"#28241f","--dsw-alias-brand-primary-invert":"#efe8dc","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c2664a","--dsw-alias-brand-text":"#28241f","--dsw-alias-button-contrast-fill":"#28241f","--dsw-alias-button-elevated-fill":"#f6f0e6","--dsw-alias-button-floating-fill":"#f6f0e6","--dsw-alias-button-floating-hover":"#e3d9c8","--dsw-alias-button-ghost-active-border":"rgba(40, 36, 31, 0.42)","--dsw-alias-button-ghost-active-fill":"#ece0d3","--dsw-alias-button-ghost-active-hover":"#ead8ca","--dsw-alias-button-info-fill":"#c2664a","--dsw-alias-button-info-hover":"#412f26","--dsw-alias-button-primary-dimmed":"#ead8ca","--dsw-alias-button-primary-fill":"#c2664a","--dsw-alias-button-primary-hover":"#412f26","--dsw-alias-appearance-selected-fill":"#ece0d3","--dsw-alias-appearance-selected-border":"#c2664a","--dsw-alias-card-fill":"#f6f0e6","--dsw-alias-card-fill-hover":"#2f2b26","--dsw-alias-card-tile-fill":"rgba(250, 245, 236, 0.55)","--dsw-alias-label-primary":"#28241f","--dsw-alias-label-primary-bluish":"#6d4232","--dsw-alias-label-primary-dimmed":"#28241f","--dsw-alias-label-primary-foreground":"#faf6ee","--dsw-alias-label-primary-inverted":"#efe8dc","--dsw-alias-label-secondary":"#605b54","--dsw-alias-label-tertiary":"#827c74","--dsw-alias-label-caption":"#9b968d","--dsw-alias-label-dimmed":"#b7b1a7","--dsw-alias-label-on-color":"#faf6ee","--dsw-alias-label-shimmer":"rgba(40, 36, 31, 0.28)","--dsw-alias-link":"#3f6e7a","--dsw-alias-menu-icon":"#605b54","--dsw-alias-interactive-bg-hover":"rgba(40, 36, 31, 0.055)","--dsw-alias-interactive-bg-active":"rgba(40, 36, 31, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(194, 102, 74, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(184, 74, 62, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#e5ded3","--dsw-alias-markdown-citation":"#e3dcd1","--dsw-alias-markdown-code-block":"#e6dfd3","--dsw-alias-markdown-code-block-banner":"#e9e3d7","--dsw-alias-markdown-code-segment-selected":"#f6f0e6","--dsw-alias-markdown-code-segment-unselected":"#e6dfd3","--dsw-alias-markdown-inline-code":"#e6dfd3","--dsw-alias-markdown-placeholder":"#e6dfd3","--dsw-alias-markdown-tag":"#dfd8cd","--dsw-alias-turn-trigger-bg":"#e6dfd3","--dsw-alias-turn-trigger-bg-hover":"rgba(40, 36, 31, 0.055)","--dsw-alias-hovercard-bg":"#3c3832","--dsw-alias-hovercard-label-primary":"#efe8dc","--dsw-alias-hovercard-label-secondary":"#bdb7ac","--dsw-alias-hovercard-label-tertiary":"#9e9990","--dsw-alias-hovercard-state-done":"#bcccd0","--dsw-alias-hovercard-state-error":"#edd2cf","--dsw-alias-toast-bg":"#3c3832","--dsw-alias-toast-label":"#efe8dc","--dsw-alias-toast-action":"#3f6e7a","--dsw-alias-tooltip-bg":"#3c3832","--dsw-alias-tooltip-label":"#efe8dc","--dsw-alias-tooltip-key-bg":"#59544d","--dsw-alias-scrollbar-bg-l1":"#d5cfc3","--dsw-alias-scrollbar-bg-l2":"#d5cfc3","--dsw-alias-scrollbar-hover-l1":"#bfb9af","--dsw-alias-scrollbar-hover-l2":"#bfb9af","--dsw-alias-state-business-primary":"#c2664a","--dsw-alias-state-business-tertiary":"#ead8ca","--dsw-alias-state-done-primary":"#6e5679","--dsw-alias-state-error-primary":"#b84a3e","--dsw-alias-state-error-secondary":"#c46d61","--dsw-alias-state-idle-primary":"#b7b1a7","--dsw-alias-state-success-primary":"#2b5e53","--dsw-alias-state-success-secondary":"#567c71","--dsw-alias-state-success-tertiary":"#d4d5c9","--dsw-alias-state-warn-label":"#9a6b28","--dsw-alias-state-warn-primary":"#9a6b28","--dsw-alias-state-warn-secondary":"#ad8750","--dsw-alias-state-warn-tertiary":"#e3d7c3","--dsw-alias-code-diff-added":"rgba(43, 94, 83, 0.12)","--dsw-alias-code-diff-deleted":"rgba(184, 74, 62, 0.12)","--dsw-alias-file-diff-added-bg":"#d4d5c9","--dsw-alias-file-diff-added-gutter":"#dfddd1","--dsw-alias-file-diff-added-marker":"#2b5e53","--dsw-alias-file-diff-deleted-bg":"#e8d5c9","--dsw-alias-file-diff-deleted-gutter":"#ebddd1","--dsw-alias-file-diff-deleted-marker":"#b84a3e","--dsw-alias-switch-thumb":"#faf5ec","--dsw-alias-chart-messages":"#c2664a","--dsw-alias-chart-system":"#827c74","--dsw-alias-chart-tools":"#6e5679","--dsw-alias-trajectory-accent":"#c2664a","--dsw-alias-illustration-background":"#e3d9c8","--dsw-alias-illustration-backing":"#cfc9be","--dsw-alias-illustration-detail":"#b3ada3","--dsw-alias-illustration-inset":"#d9ccb8","--dsw-alias-illustration-shadow":"#d9ccb8","--dsw-alias-illustration-surface":"#d9ccb8","--dsw-specific-bubble":"#ecdfd2","--dsw-specific-bubble-highlight":"#e6cebf","--dsw-specific-file-upload-track":"rgba(40, 36, 31, 0.08)","--dsw-specific-guide-hero":"#d9ccb8","--dsw-specific-input-major":"#f6f0e6","--dsw-specific-login-input":"#e3d9c8","--dsw-specific-menu":"rgba(243, 236, 226, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(227, 217, 200, 0.94)","--dsw-specific-selector":"#d9ccb8","--dsw-specific-sidebar-fill":"#e3d9c8","--dsw-specific-sidebar-nav-item-active":"#d9ccb8","--dsw-specific-sidebar-nav-item-active-accent":"#ead8ca","--dsw-specific-sidebar-right-flash":"#c2664a","--dsw-specific-tip":"#d9ccb8","--cb-glow":"#3F6E7A0D","--shiki-token-comment":"#857E73","--shiki-token-keyword":"#3F6E7A","--shiki-token-string":"#2B5E53","--shiki-token-string-expression":"#2B5E53","--shiki-token-constant":"#6E5679","--shiki-token-function":"#B3583D","--shiki-token-parameter":"#9A6B28","--shiki-token-punctuation":"#6E685E","--shiki-token-link":"#3F6E7A"},"syntax":{"comment":"#857E73","punctuation":"#6E685E","property":"#6E5679","deleted":"#B84A3E","inserted":"#2B5E53","tag":"#655070","constant":"#6E5679","number":"#8A6228","string":"#2B5E53","attrName":"#386B5F","builtin":"#386B5F","operator":"#7D5E3C","variable":"#9A6B28","attrValue":"#3F6E7A","keyword":"#3F6E7A","function":"#B3583D","className":"#9E4A32","regex":"#8A6228"}},{"id":"chuanban-meadow-light","zhLabel":"草墨石砚","enLabel":"Meadow Inkstone","badge":"🌱","order":50,"colorScheme":"light","typography":"native-sans","preview":{"bg":"#fafbf9","sidebar":"#e9ede9","card":"#ffffff","line":"#dadbd9","fg":"#141614","primary":"#386b4b","onPrimary":"#ffffff","glow":"#00000000","link":"#337044"},"tokens":{"--dsw-alias-bg-base":"#fafbf9","--dsw-alias-bg-document-preview":"#e9ede9","--dsw-alias-bg-document-selection":"rgba(56, 107, 75, 0.32)","--dsw-alias-label-document-preview":"#545654","--dsw-alias-bg-layer-1":"#ffffff","--dsw-alias-bg-layer-2":"#ffffff","--dsw-alias-bg-layer-3":"#ffffff","--dsw-alias-bg-overlay":"#dfe5df","--dsw-alias-bg-module-platform":"#dfe5df","--dsw-alias-bg-multi-select":"#dfe5df","--dsw-alias-bg-skeleton":"rgba(20, 22, 20, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(255, 255, 255, 0.72)","--dsw-alias-bg-presentation-stage":"#dfe5df","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(20, 22, 20, 0.05)","--dsw-alias-border-l2":"rgba(214, 221, 214, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(20, 22, 20, 0.06)","--dsw-alias-border-l3":"rgba(20, 22, 20, 0.15)","--dsw-alias-border-l4":"rgba(20, 22, 20, 0.22)","--dsw-alias-border-selected":"#386b4b","--dsw-alias-brand-primary":"#141614","--dsw-alias-brand-primary-invert":"#fafbf9","--dsw-alias-brand-primary-new-colorprimary-new-color":"#386b4b","--dsw-alias-brand-text":"#141614","--dsw-alias-button-contrast-fill":"#141614","--dsw-alias-button-elevated-fill":"#ffffff","--dsw-alias-button-floating-fill":"#ffffff","--dsw-alias-button-floating-hover":"#e9ede9","--dsw-alias-button-ghost-active-border":"rgba(20, 22, 20, 0.42)","--dsw-alias-button-ghost-active-fill":"#eef2ef","--dsw-alias-button-ghost-active-hover":"#e3eae4","--dsw-alias-button-info-fill":"#386b4b","--dsw-alias-button-info-hover":"#1a241d","--dsw-alias-button-primary-dimmed":"#e3eae4","--dsw-alias-button-primary-fill":"#386b4b","--dsw-alias-button-primary-hover":"#1a241d","--dsw-alias-appearance-selected-fill":"#eef2ef","--dsw-alias-appearance-selected-border":"#386b4b","--dsw-alias-card-fill":"#ffffff","--dsw-alias-card-fill-hover":"#1c1e1c","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.55)","--dsw-alias-label-primary":"#141614","--dsw-alias-label-primary-bluish":"#243c2d","--dsw-alias-label-primary-dimmed":"#141614","--dsw-alias-label-primary-foreground":"#fdfdfd","--dsw-alias-label-primary-inverted":"#fafbf9","--dsw-alias-label-secondary":"#545654","--dsw-alias-label-tertiary":"#7b7d7b","--dsw-alias-label-caption":"#999b99","--dsw-alias-label-dimmed":"#babbb9","--dsw-alias-label-on-color":"#fdfdfd","--dsw-alias-label-shimmer":"rgba(20, 22, 20, 0.28)","--dsw-alias-link":"#337044","--dsw-alias-menu-icon":"#545654","--dsw-alias-interactive-bg-hover":"rgba(20, 22, 20, 0.055)","--dsw-alias-interactive-bg-active":"rgba(20, 22, 20, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(56, 107, 75, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(214, 72, 67, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#eff0ee","--dsw-alias-markdown-citation":"#ecedeb","--dsw-alias-markdown-code-block":"#f0f1ef","--dsw-alias-markdown-code-block-banner":"#f4f5f3","--dsw-alias-markdown-code-segment-selected":"#ffffff","--dsw-alias-markdown-code-segment-unselected":"#f0f1ef","--dsw-alias-markdown-inline-code":"#f0f1ef","--dsw-alias-markdown-placeholder":"#f0f1ef","--dsw-alias-markdown-tag":"#e8e9e7","--dsw-alias-turn-trigger-bg":"#f0f1ef","--dsw-alias-turn-trigger-bg-hover":"rgba(20, 22, 20, 0.055)","--dsw-alias-hovercard-bg":"#2b2d2b","--dsw-alias-hovercard-label-primary":"#fafbf9","--dsw-alias-hovercard-label-secondary":"#c0c1bf","--dsw-alias-hovercard-label-tertiary":"#9d9e9c","--dsw-alias-hovercard-state-done":"#b8cdbe","--dsw-alias-hovercard-state-error":"#f5d1d0","--dsw-alias-toast-bg":"#2b2d2b","--dsw-alias-toast-label":"#fafbf9","--dsw-alias-toast-action":"#337044","--dsw-alias-tooltip-bg":"#2b2d2b","--dsw-alias-tooltip-label":"#fafbf9","--dsw-alias-tooltip-key-bg":"#4c4e4c","--dsw-alias-scrollbar-bg-l1":"#dcdddb","--dsw-alias-scrollbar-bg-l2":"#dcdddb","--dsw-alias-scrollbar-hover-l1":"#c3c4c2","--dsw-alias-scrollbar-hover-l2":"#c3c4c2","--dsw-alias-state-business-primary":"#386b4b","--dsw-alias-state-business-tertiary":"#e3eae4","--dsw-alias-state-done-primary":"#2b629e","--dsw-alias-state-error-primary":"#d64843","--dsw-alias-state-error-secondary":"#de6f6b","--dsw-alias-state-idle-primary":"#babbb9","--dsw-alias-state-success-primary":"#4e9e60","--dsw-alias-state-success-secondary":"#74b282","--dsw-alias-state-success-tertiary":"#e2eee4","--dsw-alias-state-warn-label":"#c98a2c","--dsw-alias-state-warn-primary":"#c98a2c","--dsw-alias-state-warn-secondary":"#d4a359","--dsw-alias-state-warn-tertiary":"#f3ebdc","--dsw-alias-code-diff-added":"rgba(78, 158, 96, 0.12)","--dsw-alias-code-diff-deleted":"rgba(214, 72, 67, 0.12)","--dsw-alias-file-diff-added-bg":"#e2eee4","--dsw-alias-file-diff-added-gutter":"#ecf4ed","--dsw-alias-file-diff-added-marker":"#4e9e60","--dsw-alias-file-diff-deleted-bg":"#f6e6e3","--dsw-alias-file-diff-deleted-gutter":"#f7eeec","--dsw-alias-file-diff-deleted-marker":"#d64843","--dsw-alias-switch-thumb":"#ffffff","--dsw-alias-chart-messages":"#386b4b","--dsw-alias-chart-system":"#7b7d7b","--dsw-alias-chart-tools":"#2b629e","--dsw-alias-trajectory-accent":"#386b4b","--dsw-alias-illustration-background":"#e9ede9","--dsw-alias-illustration-backing":"#d5d6d4","--dsw-alias-illustration-detail":"#b5b6b4","--dsw-alias-illustration-inset":"#dfe5df","--dsw-alias-illustration-shadow":"#dfe5df","--dsw-alias-illustration-surface":"#dfe5df","--dsw-specific-bubble":"#ecf1ed","--dsw-specific-bubble-highlight":"#d3ded6","--dsw-specific-file-upload-track":"rgba(20, 22, 20, 0.08)","--dsw-specific-guide-hero":"#dfe5df","--dsw-specific-input-major":"#ffffff","--dsw-specific-login-input":"#e9ede9","--dsw-specific-menu":"rgba(253, 253, 252, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(233, 237, 233, 0.94)","--dsw-specific-selector":"#dfe5df","--dsw-specific-sidebar-fill":"#e9ede9","--dsw-specific-sidebar-nav-item-active":"#dfe5df","--dsw-specific-sidebar-nav-item-active-accent":"#e3eae4","--dsw-specific-sidebar-right-flash":"#386b4b","--dsw-specific-tip":"#dfe5df","--cb-glow":"#00000000","--shiki-token-comment":"#838C84","--shiki-token-keyword":"#256847","--shiki-token-string":"#357A42","--shiki-token-string-expression":"#357A42","--shiki-token-constant":"#685094","--shiki-token-function":"#2B629E","--shiki-token-parameter":"#2A5C43","--shiki-token-punctuation":"#5E665F","--shiki-token-link":"#2E6B7E"},"syntax":{"comment":"#838C84","punctuation":"#5E665F","property":"#2B629E","deleted":"#C9423D","inserted":"#357A42","tag":"#256847","constant":"#685094","number":"#9C5A25","string":"#357A42","attrName":"#2B6E57","builtin":"#2B6E57","operator":"#526155","variable":"#2A5C43","attrValue":"#2E6B7E","keyword":"#256847","function":"#2B629E","className":"#8F5B24","regex":"#8A5A28"}},{"id":"chuanban-onyx-slate-dark","zhLabel":"深海石青","enLabel":"Deep Mineral Slate","badge":"🌙","order":60,"colorScheme":"dark","typography":"editorial-serif","preview":{"bg":"#15191c","sidebar":"#101417","card":"#1b2125","line":"#323639","fg":"#e4e8e9","primary":"#4c7c89","onPrimary":"#ffffff","glow":"#6E9AA61A","link":"#86b0bc"},"tokens":{"--dsw-alias-bg-base":"#15191c","--dsw-alias-bg-document-preview":"#101417","--dsw-alias-bg-document-selection":"rgba(76, 124, 137, 0.32)","--dsw-alias-label-document-preview":"#aaaeb0","--dsw-alias-bg-layer-1":"#1b2125","--dsw-alias-bg-layer-2":"#20272c","--dsw-alias-bg-layer-3":"#20272c","--dsw-alias-bg-overlay":"#0c0f12","--dsw-alias-bg-module-platform":"#0c0f12","--dsw-alias-bg-multi-select":"#0c0f12","--dsw-alias-bg-skeleton":"rgba(255, 255, 255, 0.07)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.24)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(12, 15, 18, 0.72)","--dsw-alias-bg-presentation-stage":"#0c0f12","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.06)","--dsw-alias-border-l1":"rgba(228, 232, 233, 0.08)","--dsw-alias-border-l2":"rgba(40, 44, 47, 0.14)","--dsw-alias-border-l2-darkmode-thin":"rgba(228, 232, 233, 0.08)","--dsw-alias-border-l3":"rgba(228, 232, 233, 0.17)","--dsw-alias-border-l4":"rgba(228, 232, 233, 0.22)","--dsw-alias-border-selected":"#4c7c89","--dsw-alias-brand-primary":"#e4e8e9","--dsw-alias-brand-primary-invert":"#15191c","--dsw-alias-brand-primary-new-colorprimary-new-color":"#4c7c89","--dsw-alias-brand-text":"#e4e8e9","--dsw-alias-button-contrast-fill":"#e4e8e9","--dsw-alias-button-elevated-fill":"#1b2125","--dsw-alias-button-floating-fill":"#1b2125","--dsw-alias-button-floating-hover":"#101417","--dsw-alias-button-ghost-active-border":"rgba(228, 232, 233, 0.42)","--dsw-alias-button-ghost-active-fill":"#1b2327","--dsw-alias-button-ghost-active-hover":"#212f34","--dsw-alias-button-info-fill":"#4c7c89","--dsw-alias-button-info-hover":"#ccd7da","--dsw-alias-button-primary-dimmed":"#212f34","--dsw-alias-button-primary-fill":"#4c7c89","--dsw-alias-button-primary-hover":"#ccd7da","--dsw-alias-appearance-selected-fill":"#1b2327","--dsw-alias-appearance-selected-border":"#4c7c89","--dsw-alias-card-fill":"#1b2125","--dsw-alias-card-fill-hover":"#dde1e2","--dsw-alias-card-tile-fill":"rgba(32, 39, 44, 0.06)","--dsw-alias-label-primary":"#e4e8e9","--dsw-alias-label-primary-bluish":"#e4e8e9","--dsw-alias-label-primary-dimmed":"#e4e8e9","--dsw-alias-label-primary-foreground":"#f5f8f9","--dsw-alias-label-primary-inverted":"#15191c","--dsw-alias-label-secondary":"#aaaeb0","--dsw-alias-label-tertiary":"#878b8d","--dsw-alias-label-caption":"#6c7072","--dsw-alias-label-dimmed":"#4f5355","--dsw-alias-label-on-color":"#f5f8f9","--dsw-alias-label-shimmer":"rgba(228, 232, 233, 0.42)","--dsw-alias-link":"#86b0bc","--dsw-alias-menu-icon":"#aaaeb0","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.11)","--dsw-alias-interactive-bg-hover-accent":"rgba(76, 124, 137, 0.22)","--dsw-alias-interactive-bg-hover-danger":"rgba(217, 115, 104, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#262a2c","--dsw-alias-markdown-citation":"#212528","--dsw-alias-markdown-code-block":"#25292b","--dsw-alias-markdown-code-block-banner":"#1e2225","--dsw-alias-markdown-code-segment-selected":"#1b2125","--dsw-alias-markdown-code-segment-unselected":"#25292b","--dsw-alias-markdown-inline-code":"#25292b","--dsw-alias-markdown-placeholder":"#1e2225","--dsw-alias-markdown-tag":"#262a2c","--dsw-alias-turn-trigger-bg":"#25292b","--dsw-alias-turn-trigger-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-hovercard-bg":"#363a3d","--dsw-alias-hovercard-label-primary":"#e4e8e9","--dsw-alias-hovercard-label-secondary":"#b3b7b9","--dsw-alias-hovercard-label-tertiary":"#969a9c","--dsw-alias-hovercard-state-done":"#bea9ca","--dsw-alias-hovercard-state-error":"#d97368","--dsw-alias-toast-bg":"#363a3d","--dsw-alias-toast-label":"#e4e8e9","--dsw-alias-toast-action":"#86b0bc","--dsw-alias-tooltip-bg":"#363a3d","--dsw-alias-tooltip-label":"#e4e8e9","--dsw-alias-tooltip-key-bg":"#525659","--dsw-alias-scrollbar-bg-l1":"#3e4245","--dsw-alias-scrollbar-bg-l2":"#3e4245","--dsw-alias-scrollbar-hover-l1":"#5b5f62","--dsw-alias-scrollbar-hover-l2":"#5b5f62","--dsw-alias-state-business-primary":"#4c7c89","--dsw-alias-state-business-tertiary":"#212f34","--dsw-alias-state-done-primary":"#bea9ca","--dsw-alias-state-error-primary":"#d97368","--dsw-alias-state-error-secondary":"#ae5f57","--dsw-alias-state-idle-primary":"#4f5355","--dsw-alias-state-success-primary":"#8ec0af","--dsw-alias-state-success-secondary":"#739b8f","--dsw-alias-state-success-tertiary":"#263031","--dsw-alias-state-warn-label":"#d6b475","--dsw-alias-state-warn-primary":"#d6b475","--dsw-alias-state-warn-secondary":"#ac9261","--dsw-alias-state-warn-tertiary":"#302f28","--dsw-alias-code-diff-added":"rgba(142, 192, 175, 0.12)","--dsw-alias-code-diff-deleted":"rgba(217, 115, 104, 0.12)","--dsw-alias-file-diff-added-bg":"#2d3a39","--dsw-alias-file-diff-added-gutter":"#242d2e","--dsw-alias-file-diff-added-marker":"#8ec0af","--dsw-alias-file-diff-deleted-bg":"#3c2b2b","--dsw-alias-file-diff-deleted-gutter":"#2d2425","--dsw-alias-file-diff-deleted-marker":"#d97368","--dsw-alias-switch-thumb":"#e4e8e9","--dsw-alias-chart-messages":"#4c7c89","--dsw-alias-chart-system":"#878b8d","--dsw-alias-chart-tools":"#bea9ca","--dsw-alias-trajectory-accent":"#4c7c89","--dsw-alias-illustration-background":"#101417","--dsw-alias-illustration-backing":"#363a3d","--dsw-alias-illustration-detail":"#535759","--dsw-alias-illustration-inset":"#0c0f12","--dsw-alias-illustration-shadow":"#0c0f12","--dsw-alias-illustration-surface":"#0c0f12","--dsw-specific-bubble":"#262a2c","--dsw-specific-bubble-highlight":"#26373d","--dsw-specific-file-upload-track":"rgba(228, 232, 233, 0.08)","--dsw-specific-guide-hero":"#0c0f12","--dsw-specific-input-major":"#1b2125","--dsw-specific-login-input":"#101417","--dsw-specific-menu":"rgba(27, 33, 37, 0.78)","--dsw-alias-menu-group-header-fill":"rgba(16, 20, 23, 0.94)","--dsw-specific-selector":"#0c0f12","--dsw-specific-sidebar-fill":"#101417","--dsw-specific-sidebar-nav-item-active":"#0c0f12","--dsw-specific-sidebar-nav-item-active-accent":"#212f34","--dsw-specific-sidebar-right-flash":"#b6babc","--dsw-specific-tip":"#0c0f12","--cb-glow":"#6E9AA61A","--shiki-token-comment":"#7D8B90","--shiki-token-keyword":"#8EB6C2","--shiki-token-string":"#93C4B0","--shiki-token-string-expression":"#93C4B0","--shiki-token-constant":"#BEA9CA","--shiki-token-function":"#E59B82","--shiki-token-parameter":"#DFBE82","--shiki-token-punctuation":"#95A3A8","--shiki-token-link":"#8EB6C2"},"syntax":{"comment":"#7D8B90","punctuation":"#95A3A8","property":"#BEA9CA","deleted":"#E08075","inserted":"#93C4B0","tag":"#B49EC0","constant":"#BEA9CA","number":"#DFBE82","string":"#93C4B0","attrName":"#85B8A6","builtin":"#85B8A6","operator":"#C7B293","variable":"#DFBE82","attrValue":"#8EB6C2","keyword":"#8EB6C2","function":"#E59B82","className":"#E08567","regex":"#CFA063"}},{"id":"chuanban-claude-warm-dark","zhLabel":"暖纸深色","enLabel":"Warm Parchment Night","badge":"📖","order":70,"colorScheme":"dark","typography":"editorial-serif","preview":{"bg":"#242320","sidebar":"#1b1a18","card":"#2b2a26","line":"#41403b","fg":"#f3f0e4","primary":"#d97757","onPrimary":"#ffffff","glow":"#D977571A","link":"#dfa07e"},"tokens":{"--dsw-alias-bg-base":"#242320","--dsw-alias-bg-document-preview":"#1b1a18","--dsw-alias-bg-document-selection":"rgba(217, 119, 87, 0.32)","--dsw-alias-label-document-preview":"#b9b7ad","--dsw-alias-bg-layer-1":"#2b2a26","--dsw-alias-bg-layer-2":"#32302b","--dsw-alias-bg-layer-3":"#32302b","--dsw-alias-bg-overlay":"#151412","--dsw-alias-bg-module-platform":"#151412","--dsw-alias-bg-multi-select":"#151412","--dsw-alias-bg-skeleton":"rgba(255, 255, 255, 0.07)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.24)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(21, 20, 18, 0.72)","--dsw-alias-bg-presentation-stage":"#151412","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.06)","--dsw-alias-border-l1":"rgba(243, 240, 228, 0.08)","--dsw-alias-border-l2":"rgba(55, 53, 50, 0.14)","--dsw-alias-border-l2-darkmode-thin":"rgba(243, 240, 228, 0.08)","--dsw-alias-border-l3":"rgba(243, 240, 228, 0.17)","--dsw-alias-border-l4":"rgba(243, 240, 228, 0.22)","--dsw-alias-border-selected":"#d97757","--dsw-alias-brand-primary":"#f3f0e4","--dsw-alias-brand-primary-invert":"#242320","--dsw-alias-brand-primary-new-colorprimary-new-color":"#d97757","--dsw-alias-brand-text":"#f3f0e4","--dsw-alias-button-contrast-fill":"#f3f0e4","--dsw-alias-button-elevated-fill":"#2b2a26","--dsw-alias-button-floating-fill":"#2b2a26","--dsw-alias-button-floating-hover":"#1b1a18","--dsw-alias-button-ghost-active-border":"rgba(243, 240, 228, 0.42)","--dsw-alias-button-ghost-active-fill":"#362b26","--dsw-alias-button-ghost-active-hover":"#4c352c","--dsw-alias-button-info-fill":"#d97757","--dsw-alias-button-info-hover":"#efddcd","--dsw-alias-button-primary-dimmed":"#4c352c","--dsw-alias-button-primary-fill":"#d97757","--dsw-alias-button-primary-hover":"#efddcd","--dsw-alias-appearance-selected-fill":"#362b26","--dsw-alias-appearance-selected-border":"#d97757","--dsw-alias-card-fill":"#2b2a26","--dsw-alias-card-fill-hover":"#ece9dd","--dsw-alias-card-tile-fill":"rgba(50, 48, 43, 0.06)","--dsw-alias-label-primary":"#f3f0e4","--dsw-alias-label-primary-bluish":"#f3f0e4","--dsw-alias-label-primary-dimmed":"#f3f0e4","--dsw-alias-label-primary-foreground":"#fffbf2","--dsw-alias-label-primary-inverted":"#242320","--dsw-alias-label-secondary":"#b9b7ad","--dsw-alias-label-tertiary":"#96948c","--dsw-alias-label-caption":"#7b7972","--dsw-alias-label-dimmed":"#5e5c57","--dsw-alias-label-on-color":"#fffbf2","--dsw-alias-label-shimmer":"rgba(243, 240, 228, 0.42)","--dsw-alias-link":"#dfa07e","--dsw-alias-menu-icon":"#b9b7ad","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.11)","--dsw-alias-interactive-bg-hover-accent":"rgba(217, 119, 87, 0.22)","--dsw-alias-interactive-bg-hover-danger":"rgba(224, 115, 92, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#353330","--dsw-alias-markdown-citation":"#302f2c","--dsw-alias-markdown-code-block":"#34322f","--dsw-alias-markdown-code-block-banner":"#2d2c29","--dsw-alias-markdown-code-segment-selected":"#2b2a26","--dsw-alias-markdown-code-segment-unselected":"#34322f","--dsw-alias-markdown-inline-code":"#34322f","--dsw-alias-markdown-placeholder":"#2d2c29","--dsw-alias-markdown-tag":"#353330","--dsw-alias-turn-trigger-bg":"#34322f","--dsw-alias-turn-trigger-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-hovercard-bg":"#45443f","--dsw-alias-hovercard-label-primary":"#f3f0e4","--dsw-alias-hovercard-label-secondary":"#c2c0b6","--dsw-alias-hovercard-label-tertiary":"#a5a39a","--dsw-alias-hovercard-state-done":"#c8b0d2","--dsw-alias-hovercard-state-error":"#e0735c","--dsw-alias-toast-bg":"#45443f","--dsw-alias-toast-label":"#f3f0e4","--dsw-alias-toast-action":"#dfa07e","--dsw-alias-tooltip-bg":"#45443f","--dsw-alias-tooltip-label":"#f3f0e4","--dsw-alias-tooltip-key-bg":"#616059","--dsw-alias-scrollbar-bg-l1":"#4d4c47","--dsw-alias-scrollbar-bg-l2":"#4d4c47","--dsw-alias-scrollbar-hover-l1":"#6a6963","--dsw-alias-scrollbar-hover-l2":"#6a6963","--dsw-alias-state-business-primary":"#d97757","--dsw-alias-state-business-tertiary":"#4c352c","--dsw-alias-state-done-primary":"#c8b0d2","--dsw-alias-state-error-primary":"#e0735c","--dsw-alias-state-error-secondary":"#b7614f","--dsw-alias-state-idle-primary":"#5e5c57","--dsw-alias-state-success-primary":"#93ae78","--dsw-alias-state-success-secondary":"#7b8f65","--dsw-alias-state-success-tertiary":"#34362c","--dsw-alias-state-warn-label":"#dfaf5f","--dsw-alias-state-warn-primary":"#dfaf5f","--dsw-alias-state-warn-secondary":"#b69051","--dsw-alias-state-warn-tertiary":"#3e3729","--dsw-alias-code-diff-added":"rgba(147, 174, 120, 0.12)","--dsw-alias-code-diff-deleted":"rgba(224, 115, 92, 0.12)","--dsw-alias-file-diff-added-bg":"#3a3f32","--dsw-alias-file-diff-added-gutter":"#31342b","--dsw-alias-file-diff-added-marker":"#93ae78","--dsw-alias-file-diff-deleted-bg":"#4a332c","--dsw-alias-file-diff-deleted-gutter":"#3b2d27","--dsw-alias-file-diff-deleted-marker":"#e0735c","--dsw-alias-switch-thumb":"#f3f0e4","--dsw-alias-chart-messages":"#d97757","--dsw-alias-chart-system":"#96948c","--dsw-alias-chart-tools":"#c8b0d2","--dsw-alias-trajectory-accent":"#d97757","--dsw-alias-illustration-background":"#1b1a18","--dsw-alias-illustration-backing":"#45443f","--dsw-alias-illustration-detail":"#62615b","--dsw-alias-illustration-inset":"#151412","--dsw-alias-illustration-shadow":"#151412","--dsw-alias-illustration-surface":"#151412","--dsw-specific-bubble":"#353330","--dsw-specific-bubble-highlight":"#5a3c31","--dsw-specific-file-upload-track":"rgba(243, 240, 228, 0.08)","--dsw-specific-guide-hero":"#151412","--dsw-specific-input-major":"#2b2a26","--dsw-specific-login-input":"#1b1a18","--dsw-specific-menu":"rgba(44, 42, 38, 0.78)","--dsw-alias-menu-group-header-fill":"rgba(27, 26, 24, 0.94)","--dsw-specific-selector":"#151412","--dsw-specific-sidebar-fill":"#1b1a18","--dsw-specific-sidebar-nav-item-active":"#151412","--dsw-specific-sidebar-nav-item-active-accent":"#4c352c","--dsw-specific-sidebar-right-flash":"#c5c3b9","--dsw-specific-tip":"#151412","--cb-glow":"#D977571A","--shiki-token-comment":"#8E8979","--shiki-token-keyword":"#9BC0CA","--shiki-token-string":"#9FC49A","--shiki-token-string-expression":"#9FC49A","--shiki-token-constant":"#C8B0D2","--shiki-token-function":"#E89B80","--shiki-token-parameter":"#E4C083","--shiki-token-punctuation":"#A8A292","--shiki-token-link":"#9BC0CA"},"syntax":{"comment":"#8E8979","punctuation":"#A8A292","property":"#C8B0D2","deleted":"#E08075","inserted":"#9FC49A","tag":"#C2A8CE","constant":"#C8B0D2","number":"#E4C083","string":"#9FC49A","attrName":"#8EC0AF","builtin":"#8EC0AF","operator":"#CBB697","variable":"#E4C083","attrValue":"#9BC0CA","keyword":"#9BC0CA","function":"#E89B80","className":"#E28668","regex":"#D4A366"}},{"id":"chuanban-forest-night-dark","zhLabel":"幽林深色","enLabel":"Forest Night","badge":"🌲","order":80,"colorScheme":"dark","typography":"native-sans","preview":{"bg":"#181b18","sidebar":"#131614","card":"#202420","line":"#353935","fg":"#eaefea","primary":"#469155","onPrimary":"#ffffff","glow":"#00000000","link":"#7ad482"},"tokens":{"--dsw-alias-bg-base":"#181b18","--dsw-alias-bg-document-preview":"#131614","--dsw-alias-bg-document-selection":"rgba(70, 145, 85, 0.32)","--dsw-alias-label-document-preview":"#afb4af","--dsw-alias-bg-layer-1":"#202420","--dsw-alias-bg-layer-2":"#252b25","--dsw-alias-bg-layer-3":"#252b25","--dsw-alias-bg-overlay":"#0e110f","--dsw-alias-bg-module-platform":"#0e110f","--dsw-alias-bg-multi-select":"#0e110f","--dsw-alias-bg-skeleton":"rgba(255, 255, 255, 0.07)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.24)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(14, 17, 15, 0.72)","--dsw-alias-bg-presentation-stage":"#0e110f","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.06)","--dsw-alias-border-l1":"rgba(234, 239, 234, 0.08)","--dsw-alias-border-l2":"rgba(45, 52, 46, 0.14)","--dsw-alias-border-l2-darkmode-thin":"rgba(234, 239, 234, 0.08)","--dsw-alias-border-l3":"rgba(234, 239, 234, 0.17)","--dsw-alias-border-l4":"rgba(234, 239, 234, 0.22)","--dsw-alias-border-selected":"#469155","--dsw-alias-brand-primary":"#eaefea","--dsw-alias-brand-primary-invert":"#181b18","--dsw-alias-brand-primary-new-colorprimary-new-color":"#469155","--dsw-alias-brand-text":"#eaefea","--dsw-alias-button-contrast-fill":"#eaefea","--dsw-alias-button-elevated-fill":"#202420","--dsw-alias-button-floating-fill":"#202420","--dsw-alias-button-floating-hover":"#131614","--dsw-alias-button-ghost-active-border":"rgba(234, 239, 234, 0.42)","--dsw-alias-button-ghost-active-fill":"#1d271e","--dsw-alias-button-ghost-active-hover":"#223525","--dsw-alias-button-info-fill":"#469155","--dsw-alias-button-info-hover":"#d0e0d2","--dsw-alias-button-primary-dimmed":"#223525","--dsw-alias-button-primary-fill":"#469155","--dsw-alias-button-primary-hover":"#d0e0d2","--dsw-alias-appearance-selected-fill":"#1d271e","--dsw-alias-appearance-selected-border":"#469155","--dsw-alias-card-fill":"#202420","--dsw-alias-card-fill-hover":"#e3e8e3","--dsw-alias-card-tile-fill":"rgba(37, 43, 37, 0.06)","--dsw-alias-label-primary":"#eaefea","--dsw-alias-label-primary-bluish":"#eaefea","--dsw-alias-label-primary-dimmed":"#eaefea","--dsw-alias-label-primary-foreground":"#f7fbf7","--dsw-alias-label-primary-inverted":"#181b18","--dsw-alias-label-secondary":"#afb4af","--dsw-alias-label-tertiary":"#8c908c","--dsw-alias-label-caption":"#707470","--dsw-alias-label-dimmed":"#535653","--dsw-alias-label-on-color":"#f7fbf7","--dsw-alias-label-shimmer":"rgba(234, 239, 234, 0.42)","--dsw-alias-link":"#7ad482","--dsw-alias-menu-icon":"#afb4af","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.11)","--dsw-alias-interactive-bg-hover-accent":"rgba(70, 145, 85, 0.22)","--dsw-alias-interactive-bg-hover-danger":"rgba(236, 98, 94, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#292c29","--dsw-alias-markdown-citation":"#252825","--dsw-alias-markdown-code-block":"#282b28","--dsw-alias-markdown-code-block-banner":"#212521","--dsw-alias-markdown-code-segment-selected":"#202420","--dsw-alias-markdown-code-segment-unselected":"#282b28","--dsw-alias-markdown-inline-code":"#282b28","--dsw-alias-markdown-placeholder":"#212521","--dsw-alias-markdown-tag":"#292c29","--dsw-alias-turn-trigger-bg":"#282b28","--dsw-alias-turn-trigger-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-hovercard-bg":"#3a3d3a","--dsw-alias-hovercard-label-primary":"#eaefea","--dsw-alias-hovercard-label-secondary":"#b9bdb9","--dsw-alias-hovercard-label-tertiary":"#9b9f9b","--dsw-alias-hovercard-state-done":"#8ac2f7","--dsw-alias-hovercard-state-error":"#ec625e","--dsw-alias-toast-bg":"#3a3d3a","--dsw-alias-toast-label":"#eaefea","--dsw-alias-toast-action":"#7ad482","--dsw-alias-tooltip-bg":"#3a3d3a","--dsw-alias-tooltip-label":"#eaefea","--dsw-alias-tooltip-key-bg":"#565956","--dsw-alias-scrollbar-bg-l1":"#424542","--dsw-alias-scrollbar-bg-l2":"#424542","--dsw-alias-scrollbar-hover-l1":"#5f635f","--dsw-alias-scrollbar-hover-l2":"#5f635f","--dsw-alias-state-business-primary":"#469155","--dsw-alias-state-business-tertiary":"#223525","--dsw-alias-state-done-primary":"#8ac2f7","--dsw-alias-state-error-primary":"#ec625e","--dsw-alias-state-error-secondary":"#bd524f","--dsw-alias-state-idle-primary":"#535653","--dsw-alias-state-success-primary":"#73cd94","--dsw-alias-state-success-secondary":"#5fa679","--dsw-alias-state-success-tertiary":"#253429","--dsw-alias-state-warn-label":"#e5a93c","--dsw-alias-state-warn-primary":"#e5a93c","--dsw-alias-state-warn-secondary":"#b88a34","--dsw-alias-state-warn-tertiary":"#352f1d","--dsw-alias-code-diff-added":"rgba(115, 205, 148, 0.12)","--dsw-alias-code-diff-deleted":"rgba(236, 98, 94, 0.12)","--dsw-alias-file-diff-added-bg":"#2a3f31","--dsw-alias-file-diff-added-gutter":"#233027","--dsw-alias-file-diff-added-marker":"#73cd94","--dsw-alias-file-diff-deleted-bg":"#422926","--dsw-alias-file-diff-deleted-gutter":"#312420","--dsw-alias-file-diff-deleted-marker":"#ec625e","--dsw-alias-switch-thumb":"#eaefea","--dsw-alias-chart-messages":"#469155","--dsw-alias-chart-system":"#8c908c","--dsw-alias-chart-tools":"#8ac2f7","--dsw-alias-trajectory-accent":"#469155","--dsw-alias-illustration-background":"#131614","--dsw-alias-illustration-backing":"#3a3d3a","--dsw-alias-illustration-detail":"#575b57","--dsw-alias-illustration-inset":"#0e110f","--dsw-alias-illustration-shadow":"#0e110f","--dsw-alias-illustration-surface":"#0e110f","--dsw-specific-bubble":"#292c29","--dsw-specific-bubble-highlight":"#263e2a","--dsw-specific-file-upload-track":"rgba(234, 239, 234, 0.08)","--dsw-specific-guide-hero":"#0e110f","--dsw-specific-input-major":"#202420","--dsw-specific-login-input":"#131614","--dsw-specific-menu":"rgba(31, 36, 31, 0.78)","--dsw-alias-menu-group-header-fill":"rgba(19, 22, 20, 0.94)","--dsw-specific-selector":"#0e110f","--dsw-specific-sidebar-fill":"#131614","--dsw-specific-sidebar-nav-item-active":"#0e110f","--dsw-specific-sidebar-nav-item-active-accent":"#223525","--dsw-specific-sidebar-right-flash":"#bcc0bc","--dsw-specific-tip":"#0e110f","--cb-glow":"#00000000","--shiki-token-comment":"#768277","--shiki-token-keyword":"#80D488","--shiki-token-string":"#9BE6B3","--shiki-token-string-expression":"#9BE6B3","--shiki-token-constant":"#C5A8F0","--shiki-token-function":"#7EB8F7","--shiki-token-parameter":"#B2E2BE","--shiki-token-punctuation":"#94A195","--shiki-token-link":"#7AD6BA"},"syntax":{"comment":"#768277","punctuation":"#94A195","property":"#8AC2F7","deleted":"#F0807C","inserted":"#9BE6B3","tag":"#80D488","constant":"#C5A8F0","number":"#E5B976","string":"#9BE6B3","attrName":"#82CFA8","builtin":"#82CFA8","operator":"#A8B8AA","variable":"#B2E2BE","attrValue":"#7AD6BA","keyword":"#80D488","function":"#7EB8F7","className":"#E5B976","regex":"#D9AD6B"}}]
const PATCH_CSS = "/* ==========================================================================\n   川版 · DeepSeek Harness 主题补丁 —— 注入样式表\n   1) 设置页「皮肤主题」面板（.cb-*）\n   2) 编辑衬线排版（body[data-chuanban-typo=\"serif\"]）\n   3) 细节打磨（body[data-chuanban-polish=\"1\"]）\n   全部基于 dsh 的 --dsw-alias-* / --dsw-specific-* 令牌，随皮肤自动换色。\n   ========================================================================== */\n\n/* ── 1. 设置页皮肤面板 ─────────────────────────────────────────────── */\n.cb-root {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n  padding: 16px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  user-select: none;\n}\n\n.cb-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n}\n\n.cb-title {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 400;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-title-en {\n  font-size: 11px;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-now {\n  flex-shrink: 0;\n  max-width: 60%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-capsule {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 6px;\n  padding: 6px;\n  border-radius: 18px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n/* 固定两行、每行 4 个：不随面板宽度变成 5:3（类名避开宿主已有的 .cb-row） */\n.cb-theme-row {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  padding: 4px 8px 4px 4px;\n  border-radius: 999px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;\n}\n\n.cb-chip:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-chip[data-on='1'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  border-color: var(--dsw-alias-border-selected);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.10);\n}\n\n.cb-chip[data-live='1'] .cb-name::after {\n  content: ' ●';\n  font-size: 8px;\n  vertical-align: 1px;\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.cb-swatch {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  flex-shrink: 0;\n}\n\n.cb-swatch-dot {\n  position: absolute;\n  right: -1px;\n  bottom: -1px;\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  border: 1.5px solid transparent;\n  box-sizing: border-box;\n}\n\n.cb-name {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.cb-tag {\n  flex-shrink: 0;\n  padding: 0 5px;\n  border-radius: 4px;\n  font-size: 10px;\n  line-height: 14px;\n  color: var(--dsw-alias-label-tertiary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n/* 窄窗口下进一步收紧主题胶囊间距，保证 4:4 且名称仍完整可读 */\n@media (max-width: 960px) {\n  .cb-theme-row {\n    gap: 4px;\n  }\n  .cb-theme-row .cb-chip {\n    gap: 4px;\n    padding: 4px 5px 4px 4px;\n  }\n  .cb-theme-row .cb-tag {\n    padding: 0 3px;\n  }\n  .cb-theme-row .cb-swatch {\n    width: 20px;\n    height: 20px;\n  }\n}\n\n.cb-toggles {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 3px;\n}\n\n.cb-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 7px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;\n}\n\n.cb-toggle:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-toggle[data-on='1'] {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-button-ghost-active-fill);\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-led {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.5;\n}\n\n.cb-toggle[data-on='1'] .cb-led {\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 1;\n}\n\n.cb-reset {\n  margin-left: auto;\n  padding: 4px 4px;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.cb-reset:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-hint {\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-caption);\n}\n\n/* ── 2. 编辑衬线排版 ───────────────────────────────────────────────── */\n/* 仅作用于正文 Markdown 根节点（CSS Modules 类名含 _markdown），\n   代码块/工具栏仍走等宽与界面字体；用户在 dsh 原生字体设置里自选的\n   字体优先（--dsh-font-family-text）。 */\nbody[data-chuanban-typo='serif'] [class*='_markdown'] {\n  font-family: var(--dsh-font-family-text, 'LXGW WenKai', '霞鹜文楷', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', 'SimSun', Georgia, 'Times New Roman', serif);\n}\n\nbody[data-chuanban-typo='serif'] [class*='_markdown'] :where(h1, h2, h3, h4, h5, h6, p, li, blockquote, td, th, strong, em, a) {\n  font-family: inherit;\n}\n\n/* ── 3. 细节打磨 ───────────────────────────────────────────────────── */\nbody[data-chuanban-polish='1'] {\n  background-image: radial-gradient(1100px 520px at 84% -10%, var(--cb-glow, transparent), transparent 70%);\n  background-attachment: fixed;\n}\n\nbody[data-chuanban-polish='1'] ::selection {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 28%, transparent);\n}\n\nbody[data-chuanban-polish='1'] *::-webkit-scrollbar-thumb {\n  border-radius: 999px;\n}\n\nbody[data-chuanban-polish='1'] *::-webkit-scrollbar-thumb:hover {\n  border-radius: 999px;\n}\n\nbody[data-chuanban-polish='1'] {\n  accent-color: var(--dsw-alias-state-business-primary);\n}\n\nbody[data-chuanban-polish='1'] [class*='_markdown'] a {\n  text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);\n  text-underline-offset: 3px;\n}\n\nbody[data-chuanban-polish='1'] [class*='_markdown'] blockquote {\n  border-left: 3px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent);\n  border-radius: 2px;\n}\n\n/* ── 4. 设置页：配额卡片与 Token 统计（设置项） ─────────────────────── */\n.cb-divider {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-top: 4px;\n  padding-top: 14px;\n  border-top: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-linkbtn {\n  flex-shrink: 0;\n  padding: 3px 8px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-state-business-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n}\n\n.cb-linkbtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px 14px;\n}\n\n.cb-row-label {\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.cb-segs {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 999px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-seg {\n  padding: 3px 10px;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.cb-seg:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-seg[data-on='1'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\n}\n\n.cb-budget {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin-left: auto;\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.cb-budget input {\n  width: 112px;\n  padding: 4px 8px;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  outline: none;\n  box-sizing: border-box;\n}\n\n.cb-budget input:focus {\n  border-color: var(--dsw-alias-border-selected);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, transparent);\n}\n\n.cb-budget input::placeholder {\n  color: var(--dsw-alias-label-caption);\n}\n\n/* ── 5. 左下角配额卡片（sidebar.footer.action） ─────────────────────── */\n.cb-quota {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 8px 8px;\n  padding: 9px 10px 9px 12px;\n  border-radius: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  user-select: none;\n  box-sizing: border-box;\n  min-width: 0;\n  overflow: hidden;\n  transition: opacity 0.18s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;\n}\n\n/* 悬停 / 浮层打开时的柔光扫过（对齐原版卡片的 prism-sweep 渐进显色） */\n.cb-quota::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  background: linear-gradient(\n    115deg,\n    transparent 18%,\n    color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent) 46%,\n    transparent 74%\n  );\n  background-size: 240% 100%;\n  background-position: 130% 0;\n  opacity: 0;\n  transition: opacity 0.28s ease, background-position 0.7s ease;\n}\n\n.cb-quota:hover::before,\n.cb-quota[data-open='1']::before,\n.cb-quota:focus-visible::before {\n  opacity: 1;\n  background-position: 15% 0;\n}\n\n.cb-quota-main,\n.cb-quota-refresh {\n  position: relative;\n  z-index: 1;\n}\n\n.cb-quota:hover,\n.cb-quota:focus-visible,\n.cb-quota[data-open='1'] {\n  border-color: var(--dsw-alias-border-l4);\n  background: var(--dsw-alias-bg-layer-2);\n  outline: none;\n  opacity: 1;\n  box-shadow:\n    0 2px 10px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent),\n    0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);\n}\n\n.cb-quota[data-open='1'] {\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-quota[data-dim='1'] {\n  opacity: 0.58;\n}\n\n.cb-quota[data-dim='1']:hover,\n.cb-quota[data-dim='1']:focus-visible,\n.cb-quota[data-dim='1'][data-open='1'] {\n  opacity: 1;\n}\n\n.cb-quota-main {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.cb-quota-row {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-quota-label {\n  flex-shrink: 0;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-quota-value {\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 18px;\n  letter-spacing: -0.01em;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-quota-badge {\n  flex-shrink: 0;\n  margin-left: auto;\n  padding: 0 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 16px;\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n\n.cb-quota-bar {\n  position: relative;\n  height: 4px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  overflow: hidden;\n}\n\n.cb-quota-bar > i {\n  display: block;\n  height: 100%;\n  min-width: 2px;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-success-primary);\n  transition: width 0.35s ease, background-color 0.2s ease;\n}\n\n.cb-quota-bar > i[data-level='warn'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-quota-bar > i[data-level='crit'] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.cb-quota-bar > i[data-level='muted'] {\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.45;\n}\n\n.cb-quota-sub {\n  font-size: 11px;\n  line-height: 15px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-quota-count {\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-quota-refresh {\n  flex-shrink: 0;\n  width: 22px;\n  height: 22px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-caption);\n  font-size: 13px;\n  line-height: 1;\n  cursor: pointer;\n  opacity: 0;\n  transition: opacity 0.15s ease, background 0.15s ease, color 0.15s ease;\n}\n\n.cb-quota:hover .cb-quota-refresh,\n.cb-quota:focus-within .cb-quota-refresh {\n  opacity: 1;\n}\n\n.cb-quota-refresh:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-quota-refresh.is-loading {\n  opacity: 1;\n  animation: cb-spin 1s linear infinite;\n}\n\n@keyframes cb-spin {\n  to { transform: rotate(360deg); }\n}\n\n/* 圆环样式 */\n.cb-quota[data-style='ring'] .cb-quota-main {\n  flex-direction: row;\n  align-items: center;\n  gap: 9px;\n}\n\n.cb-quota-ringwrap {\n  position: relative;\n  flex-shrink: 0;\n  width: 38px;\n  height: 38px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.cb-quota-ring {\n  display: block;\n}\n\n.cb-ring-track {\n  fill: none;\n  stroke: var(--dsw-alias-interactive-bg-hover);\n  stroke-width: 3;\n}\n\n.cb-ring-fill {\n  fill: none;\n  stroke: var(--dsw-alias-state-success-primary);\n  stroke-width: 3;\n  stroke-linecap: round;\n  transition: stroke-dashoffset 0.4s ease, stroke 0.2s ease;\n}\n\n.cb-ring-fill[data-level='warn'] {\n  stroke: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-ring-fill[data-level='crit'] {\n  stroke: var(--dsw-alias-state-error-primary);\n}\n\n.cb-ring-fill[data-level='muted'] {\n  stroke: var(--dsw-alias-label-caption);\n  opacity: 0.45;\n}\n\n.cb-ring-text {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-quota-col {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n\n.cb-quota-col .cb-quota-value {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.cb-quota-col .cb-quota-badge {\n  margin-left: 0;\n}\n\n/* 极简样式 */\n.cb-quota[data-style='minimal'] {\n  padding: 6px 10px;\n  border-radius: 10px;\n}\n\n.cb-quota[data-style='minimal'] .cb-quota-main {\n  flex-direction: row;\n  align-items: center;\n  gap: 6px;\n}\n\n.cb-quota-dot {\n  flex-shrink: 0;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dsw-alias-state-success-primary);\n}\n\n.cb-quota-dot[data-level='warn'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-quota-dot[data-level='crit'] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.cb-quota-dot[data-level='muted'] {\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.6;\n}\n\n.cb-quota-min-text {\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n/* ── 5b. 配额卡片悬停明细浮层（对齐原版 #ag-quota-tooltip） ─────────────── */\n.cb-qt {\n  --cb-qt-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, var(--dsw-alias-bg-overlay) 14%);\n  --cb-qt-card-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);\n  --cb-qt-shadow:\n    0 12px 30px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent),\n    0 1px 3px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  position: fixed;\n  z-index: 2147483000;\n  width: 318px;\n  max-width: calc(100vw - 24px);\n  max-height: calc(100vh - 20px);\n  overflow-y: auto;\n  box-sizing: border-box;\n  padding: 12px 14px;\n  border-radius: 12px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: var(--cb-qt-bg);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: var(--cb-qt-shadow);\n  font-family: inherit;\n  font-size: 12px;\n  line-height: 1.45;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n  opacity: 0;\n  transform: translateY(5px) scale(0.985);\n  transform-origin: left bottom;\n  pointer-events: auto;\n  transition: opacity 0.14s ease, transform 0.14s ease;\n}\n\nbody[data-ds-dark-theme] .cb-qt {\n  --cb-qt-bg: var(--dsw-alias-bg-layer-2);\n  --cb-qt-card-bg: color-mix(in srgb, var(--dsw-alias-bg-base) 52%, transparent);\n  --cb-qt-shadow:\n    0 14px 34px rgba(0, 0, 0, 0.46),\n    0 1px 3px rgba(0, 0, 0, 0.3);\n}\n\n.cb-qt[data-visible='1'] {\n  opacity: 1;\n  transform: none;\n}\n\n.cb-qt * {\n  box-sizing: border-box;\n}\n\n.cb-qt-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n\n.cb-qt-title-wrap {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  flex-wrap: wrap;\n}\n\n.cb-qt-title {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-qt-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n  color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 66%, var(--dsw-alias-label-primary));\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n}\n\n.cb-qt-meta {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 140px;\n}\n\n.cb-qt-list {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n\n.cb-qt-card {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--cb-qt-card-bg);\n}\n\n.cb-qt-card[data-active='1'] {\n  border-color: var(--dsw-alias-border-l3);\n}\n\n.cb-qt-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-qt-tag {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n  color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 66%, var(--dsw-alias-label-primary));\n  white-space: nowrap;\n}\n\n.cb-qt-row {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\n.cb-qt-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11px;\n}\n\n.cb-qt-k {\n  color: var(--dsw-alias-label-tertiary);\n  font-weight: 500;\n}\n\n.cb-qt-v {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.cb-qt-v[data-level='warn'] {\n  color: var(--dsw-alias-state-warn-label);\n}\n\n.cb-qt-v[data-level='crit'] {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.cb-qt-v[data-level='muted'] {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.cb-qt-track {\n  width: 100%;\n  height: 5px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  overflow: hidden;\n}\n\n.cb-qt-fill {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-success-primary);\n  transition: width 0.26s ease, background-color 0.2s ease;\n}\n\n.cb-qt-fill[data-level='warn'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-qt-fill[data-level='crit'] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.cb-qt-fill[data-level='muted'] {\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.45;\n}\n\n.cb-qt-sub {\n  font-size: 10.5px;\n  line-height: 1.3;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-qt-empty {\n  padding: 6px 2px 2px;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-qt-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: 10px;\n  padding-top: 8px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-qt-foot-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-qt-updated {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-qt-iconbtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border-radius: 6px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  transition: background-color 0.12s ease, color 0.12s ease, border-color 0.12s ease;\n}\n\n.cb-qt-iconbtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-l4);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-qt-iconbtn.is-loading svg {\n  animation: cb-qt-spin 0.8s linear infinite;\n}\n\n@keyframes cb-qt-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n.cb-qt-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.cb-qt-linkbtn {\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  border-radius: 6px;\n  padding: 3px 8px;\n  font: inherit;\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 16px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n\n.cb-qt-linkbtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-l4);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .cb-qt,\n  .cb-quota,\n  .cb-quota::before {\n    transition: none;\n  }\n}\n\n/* ── 6. Token 统计整页 ─────────────────────────────────────────────── */\n.cb-stats {\n  /* main 插槽外层是 display:contents，本页直接作为 .mainPanel(flex) 的子项占满主区；\n     不能用 position:absolute; inset:0 —— 那会相对 .frame 定位并盖住左侧栏（配额卡片/导航）。 */\n  position: relative;\n  flex: 1 1 auto;\n  align-self: stretch;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  box-sizing: border-box;\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding: 26px 34px 56px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats * {\n  box-sizing: border-box;\n}\n\n.cb-stats-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 14px 24px;\n  margin-bottom: 18px;\n}\n\n.cb-stats-heading {\n  min-width: 0;\n}\n\n.cb-stats-title {\n  margin: 0;\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  font-size: 22px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  line-height: 30px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats-en {\n  font-size: 11px;\n  font-weight: 500;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-stats-sub {\n  margin: 4px 0 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-stats-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.cb-range {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 999px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-range-btn {\n  padding: 4px 12px;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.cb-range-btn:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-range-btn[data-on='1'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\n}\n\n.cb-btn {\n  padding: 6px 14px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;\n}\n\n.cb-btn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.cb-stats-state {\n  margin-top: 48px;\n  padding: 36px 24px;\n  border-radius: 14px;\n  border: 0.5px dashed var(--dsw-alias-border-l3);\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n}\n\n.cb-stats-state-title {\n  margin: 0;\n  font-size: 14px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats-state-sub {\n  margin: 0;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  max-width: 560px;\n  word-break: break-word;\n}\n\n.cb-cards {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 12px;\n}\n\n@media (max-width: 900px) {\n  .cb-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n.cb-stat-card {\n  padding: 14px 16px 13px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n  min-width: 0;\n}\n\n.cb-stat-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.cb-stat-label {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-stat-value {\n  margin-top: 6px;\n  font-size: 24px;\n  font-weight: 600;\n  line-height: 32px;\n  letter-spacing: -0.02em;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-stat-sub {\n  margin-top: 4px;\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-delta {\n  flex-shrink: 0;\n  padding: 0 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  line-height: 16px;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-delta[data-dir='up'] {\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n\n.cb-facts {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 14px;\n  margin: 12px 0 16px;\n  padding: 9px 14px;\n  border-radius: 10px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-facts > span {\n  white-space: nowrap;\n}\n\n.cb-panel {\n  margin-top: 14px;\n  padding: 16px 18px 16px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n  min-width: 0;\n}\n\n.cb-panel-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 10px;\n}\n\n.cb-panel-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-panel-note {\n  font-size: 11px;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-legend {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 12px;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-legend > span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  white-space: nowrap;\n}\n\n.cb-leg {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary);\n}\n\n.cb-leg-in { opacity: 0.45; }\n.cb-leg-cache { opacity: 0.18; }\n.cb-leg-cw { opacity: 0.3; }\n\n.cb-chart-wrap {\n  min-width: 0;\n}\n\n.cb-chart-scroll {\n  overflow-x: auto;\n  overflow-y: hidden;\n  padding-bottom: 4px;\n}\n\n.cb-chart {\n  display: block;\n  height: 164px;\n}\n\n.cb-bar-out { fill: var(--dsw-alias-state-business-primary); opacity: 0.95; }\n.cb-bar-in { fill: var(--dsw-alias-state-business-primary); opacity: 0.45; }\n.cb-bar-cache { fill: var(--dsw-alias-state-business-primary); opacity: 0.18; }\n.cb-bar-cw { fill: var(--dsw-alias-state-business-primary); opacity: 0.3; }\n\n.cb-bar-hit {\n  cursor: default;\n}\n\n.cb-chart-axis {\n  display: flex;\n  justify-content: space-between;\n  padding-top: 4px;\n  font-size: 10px;\n  color: var(--dsw-alias-label-caption);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-empty {\n  padding: 22px 12px;\n  text-align: center;\n  font-size: 12px;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-split {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 14px;\n}\n\n@media (max-width: 900px) {\n  .cb-split { grid-template-columns: minmax(0, 1fr); }\n}\n\n.cb-panel-half {\n  margin-top: 0;\n}\n\n.cb-split {\n  margin-top: 14px;\n}\n\n.cb-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.cb-list-item {\n  min-width: 0;\n}\n\n.cb-list-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.cb-list-name {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-family: var(--dsw-alias-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n}\n\n.cb-list-val {\n  flex-shrink: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.cb-list-val em {\n  font-style: normal;\n  font-size: 11px;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-list-bar {\n  margin-top: 4px;\n  height: 5px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  overflow: hidden;\n}\n\n.cb-list-bar > i {\n  display: block;\n  height: 100%;\n  min-width: 3px;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.82;\n}\n\n.cb-list-sub {\n  margin-top: 3px;\n  font-size: 11px;\n  line-height: 15px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-table-wrap {\n  overflow-x: auto;\n  margin: 0 -4px;\n}\n\n.cb-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n  line-height: 18px;\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-table th {\n  padding: 6px 8px;\n  text-align: left;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-caption);\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  white-space: nowrap;\n}\n\n.cb-table td {\n  padding: 8px;\n  vertical-align: middle;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n\n.cb-table tbody tr:last-child td {\n  border-bottom: none;\n}\n\n.cb-tr {\n  cursor: pointer;\n  transition: background 0.12s ease;\n}\n\n.cb-tr:hover td {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-num {\n  text-align: right !important;\n}\n\n.cb-th-session {\n  min-width: 190px;\n}\n\n.cb-td-session {\n  max-width: 300px;\n  min-width: 180px;\n}\n\n.cb-td-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-td-title-text {\n  color: var(--dsw-alias-label-primary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 240px;\n}\n\n.cb-td-id {\n  margin-top: 1px;\n  font-size: 10px;\n  color: var(--dsw-alias-label-caption);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n}\n\n.cb-badge-sub {\n  flex-shrink: 0;\n  padding: 0 5px;\n  border-radius: 4px;\n  font-size: 10px;\n  line-height: 15px;\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n\n.cb-td-ws {\n  color: var(--dsw-alias-label-primary) !important;\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-td-model {\n  color: var(--dsw-alias-label-tertiary) !important;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 11px;\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-td-time {\n  color: var(--dsw-alias-label-tertiary) !important;\n}\n\n.cb-td-total {\n  position: relative;\n  min-width: 86px;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n.cb-total-bar {\n  position: absolute;\n  right: 8px;\n  bottom: 3px;\n  height: 2px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.5;\n  max-width: calc(100% - 16px);\n}\n\n.cb-td-total b {\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats-foot {\n  margin: 16px 0 0;\n  font-size: 11px;\n  line-height: 17px;\n  color: var(--dsw-alias-label-caption);\n}\n/* ── 15. 液态玻璃开关（Liquid Glass，8 套皮肤通用，全部取当前主题令牌） ── */\n/* 氛围底色：叠在宿主原背景之上，不改布局；配合插件内的 WebGL 玻璃层。 */\nbody[data-chuanban-glass='1'] {\n  background-image:\n    radial-gradient(1100px 560px at 8% -10%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent), transparent 62%),\n    radial-gradient(900px 540px at 100% 0%, color-mix(in srgb, var(--dsw-alias-state-success-primary) 11%, transparent), transparent 60%),\n    radial-gradient(900px 620px at 50% 110%, color-mix(in srgb, var(--dsw-alias-link) 11%, transparent), transparent 65%);\n  background-attachment: fixed;\n}\n\nbody[data-chuanban-glass='1'] .cb-stats {\n  background:\n    radial-gradient(900px 460px at 8% -8%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent), transparent 62%),\n    radial-gradient(760px 480px at 96% 0%, color-mix(in srgb, var(--dsw-alias-state-success-primary) 11%, transparent), transparent 60%),\n    radial-gradient(820px 560px at 55% 108%, color-mix(in srgb, var(--dsw-alias-link) 10%, transparent), transparent 66%),\n    var(--dsw-alias-bg-base);\n}\n\n/* 设置弹窗外层卡片玻璃化（仅在液态玻璃开启且面板挂载时由组件加类，关闭即移除） */\nbody[data-chuanban-glass='1'] .cb-glass-modal {\n  background: linear-gradient(155deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 84%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 70%, transparent)) !important;\n  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l3) 62%, transparent) !important;\n  box-shadow:\n    0 26px 90px color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent),\n    inset 0 1px 0 color-mix(in srgb, #ffffff 62%, transparent) !important;\n  backdrop-filter: blur(30px) saturate(1.45);\n  -webkit-backdrop-filter: blur(30px) saturate(1.45);\n}\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-glass-modal {\n  background: linear-gradient(155deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 78%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 64%, transparent)) !important;\n  box-shadow:\n    0 28px 90px rgba(0, 0, 0, 0.5),\n    inset 0 1px 0 color-mix(in srgb, #ffffff 16%, transparent) !important;\n}\n\n/* WebGL 玻璃尚未就绪 / 无 WebGL2 时的 CSS 回退玻璃外观（就绪后由 GLASS_CSS 让位给 canvas） */\nbody[data-chuanban-glass='1'] .cb-capsule,\nbody[data-chuanban-glass='1'] .cb-quota,\nbody[data-chuanban-glass='1'] .cb-qt {\n  background: linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 64%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 38%, transparent));\n  border-color: color-mix(in srgb, var(--dsw-alias-border-l3) 82%, transparent);\n  box-shadow:\n    0 12px 34px color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent),\n    inset 0 1px 0 color-mix(in srgb, #ffffff 52%, transparent);\n  backdrop-filter: blur(18px) saturate(1.4);\n  -webkit-backdrop-filter: blur(18px) saturate(1.4);\n}\n\nbody[data-chuanban-glass='1'] .cb-chip,\nbody[data-chuanban-glass='1'] .cb-toggle,\nbody[data-chuanban-glass='1'] .cb-seg,\nbody[data-chuanban-glass='1'] .cb-reset,\nbody[data-chuanban-glass='1'] .cb-linkbtn,\nbody[data-chuanban-glass='1'] .cb-btn,\nbody[data-chuanban-glass='1'] .cb-range-btn[data-on='1'] {\n  background: linear-gradient(140deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 46%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 26%, transparent));\n  border-color: color-mix(in srgb, var(--dsw-alias-border-l3) 78%, transparent);\n  box-shadow:\n    inset 0 1px 0 color-mix(in srgb, #ffffff 42%, transparent),\n    0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);\n}\n\nbody[data-chuanban-glass='1'] .cb-chip[data-glass-host][data-glass-ready][data-on='1'],\nbody[data-chuanban-glass='1'] .cb-toggle[data-glass-host][data-glass-ready][data-on='1'],\nbody[data-chuanban-glass='1'] .cb-seg[data-glass-host][data-glass-ready][data-on='1'] {\n  outline: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 58%, transparent);\n  outline-offset: -1px;\n}\n\nbody[data-chuanban-glass='1'] .cb-qt {\n  background: linear-gradient(150deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 58%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 34%, transparent));\n}\n\n/* GlassLayer 的 canvas 会比宿主四周各外扩约 32px 用于折射/回弹；浮层开启玻璃时裁掉外扩部分，避免出现滚动条 */\nbody[data-chuanban-glass='1'] .cb-qt[data-glass-host] {\n  overflow: hidden;\n}\n\nbody[data-chuanban-glass='1'] .cb-qt-card {\n  background: linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 52%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 34%, transparent));\n  border-color: color-mix(in srgb, var(--dsw-alias-border-l3) 72%, transparent);\n  box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff 38%, transparent);\n}\n\nbody[data-chuanban-glass='1'] .cb-panel,\nbody[data-chuanban-glass='1'] .cb-facts,\nbody[data-chuanban-glass='1'] .cb-stats-state {\n  background: linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 66%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 40%, transparent));\n  border-color: color-mix(in srgb, var(--dsw-alias-border-l3) 78%, transparent);\n  box-shadow:\n    0 12px 32px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent),\n    inset 0 1px 0 color-mix(in srgb, #ffffff 48%, transparent);\n  backdrop-filter: blur(16px) saturate(1.35);\n  -webkit-backdrop-filter: blur(16px) saturate(1.35);\n}\n\nbody[data-chuanban-glass='1'] .cb-quota::before {\n  background: linear-gradient(\n    115deg,\n    transparent 16%,\n    color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent) 46%,\n    color-mix(in srgb, #ffffff 12%, transparent) 56%,\n    transparent 76%\n  );\n}\n\n/* 深色皮肤：降低白色内高光与背景不透明度，保持玻璃层次 */\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-capsule,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-quota,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-qt,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-panel,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-facts,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-stats-state,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-qt-card {\n  background: linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 58%, transparent), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 34%, transparent));\n  box-shadow:\n    0 14px 36px rgba(0, 0, 0, 0.34),\n    inset 0 1px 0 color-mix(in srgb, #ffffff 20%, transparent);\n}\n\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-chip,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-toggle,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-seg,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-reset,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-linkbtn,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-btn,\nbody[data-chuanban-glass='1'][data-ds-dark-theme] .cb-range-btn[data-on='1'] {\n  box-shadow:\n    inset 0 1px 0 color-mix(in srgb, #ffffff 18%, transparent),\n    0 2px 10px rgba(0, 0, 0, 0.28);\n}\n"
// liquid-glass 零依赖 WebGL2 玻璃材质子集（MIT，随机构建内联；缺省失败时自动退回纯 CSS 外观）
const LIQUID_GLASS = __CB_LIQUID_GLASS__
const FULL_CSS = PATCH_CSS + (LIQUID_GLASS && typeof LIQUID_GLASS.GLASS_CSS === 'string' ? '\n' + LIQUID_GLASS.GLASS_CSS : '')
function hasLiquidGlass() {
  return !!(LIQUID_GLASS && typeof LIQUID_GLASS.GlassLayer === 'function')
}
function glassNode(on, key, props) {
  if (!on || !hasLiquidGlass()) return null
  const p = props && typeof props === 'object' ? props : {}
  return h(LIQUID_GLASS.GlassLayer, Object.assign({ key: 'cb-glass-' + key }, p))
}
function glassHostProps(on) {
  return on && hasLiquidGlass() ? { 'data-glass-host': '' } : null
}

const STORAGE_KEY = 'chuanban.dsh.theme.v1'
const QUOTA_META_KEY = 'chuanban.dsh.quota.v1'
const STYLE_ID = 'chuanban-dsh-theme-patch-style'
const ATTR_SKIN = 'data-chuanban-skin'
const ATTR_TYPO = 'data-chuanban-typo'
const ATTR_POLISH = 'data-chuanban-polish'
const ATTR_GLASS = 'data-chuanban-glass'
const SLOT_NAME = 'settings.general.item'
const SLOT_ID = 'chuanban-theme'
const PANEL_ID = 'chuanban-stats'
const API_BASE = '/chuanban-api'
const QUOTA_STYLES = ['bar', 'ring', 'minimal']

const byId = new Map(THEMES.map((t) => [t.id, t]))
const DEFAULT_LIGHT = 'chuanban-morandi-light'
const DEFAULT_DARK = 'chuanban-onyx-slate-dark'

const QUOTA_DEFAULTS = Object.freeze({
  quotaCard: true,
  quotaStyle: 'bar',
  quotaWindows: true,
  quotaCountdown: false,
  quotaDim: true,
  quotaAuto: false,
  quotaBudget: 0,
})

const DEFAULT_STATE = Object.freeze({
  light: DEFAULT_LIGHT,
  dark: DEFAULT_DARK,
  auto: true,
  active: DEFAULT_LIGHT,
  typography: true,
  polish: true,
  glass: false,
  ...QUOTA_DEFAULTS,
})

function normalizeState(raw) {
  const src = raw && typeof raw === 'object' ? raw : {}
  const light = byId.get(src.light)?.colorScheme === 'light' ? src.light : DEFAULT_LIGHT
  const dark = byId.get(src.dark)?.colorScheme === 'dark' ? src.dark : DEFAULT_DARK
  // active === null 表示用户主动「还原原生主题」（固定使用 dsh 内置主题）
  const active = src.active === null ? null : byId.has(src.active) ? src.active : light
  const budget = Number(src.quotaBudget)
  return {
    light,
    dark,
    auto: src.auto !== false,
    active,
    typography: src.typography !== false,
    polish: src.polish !== false,
    glass: src.glass === true,
    quotaCard: src.quotaCard !== false,
    quotaStyle: QUOTA_STYLES.includes(src.quotaStyle) ? src.quotaStyle : 'bar',
    quotaWindows: src.quotaWindows !== false,
    quotaCountdown: src.quotaCountdown === true,
    quotaDim: src.quotaDim !== false,
    quotaAuto: src.quotaAuto === true,
    quotaBudget: Number.isFinite(budget) && budget > 0 ? budget : 0,
  }
}

function loadState() {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    return normalizeState(JSON.parse(raw))
  } catch {
    return { ...DEFAULT_STATE }
  }
}

function saveState(state) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* 隐私模式或存储被禁用时静默降级为仅本次会话有效 */
  }
}

function isOurId(id) {
  return byId.has(id)
}

/* ────────────────────────── 格式化小工具 ────────────────────────── */

function fmtTokens(n) {
  const v = Number(n) || 0
  if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B'
  if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e8 ? 0 : 1) + 'M'
  if (v >= 1e3) return (v / 1e3).toFixed(v >= 1e5 ? 0 : 1) + 'K'
  return String(Math.round(v))
}

function fmtInt(n) {
  return (Number(n) || 0).toLocaleString('en-US')
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function fmtClock(ts) {
  const d = new Date(ts)
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
}

function fmtDateTime(ts) {
  const d = new Date(ts)
  return d.getMonth() + 1 + '/' + d.getDate() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
}

function fmtDayShort(dateStr) {
  const parts = String(dateStr || '').split('-')
  return parts.length === 3 ? Number(parts[1]) + '/' + Number(parts[2]) : String(dateStr || '')
}

function fmtRelative(ts, now) {
  if (!ts) return '—'
  const diff = Math.max(0, now - ts)
  if (diff < 60e3) return '刚刚'
  if (diff < 3600e3) return Math.floor(diff / 60e3) + ' 分钟前'
  if (diff < 86400e3) return Math.floor(diff / 3600e3) + ' 小时前'
  if (diff < 30 * 86400e3) return Math.floor(diff / 86400e3) + ' 天前'
  return fmtDateTime(ts)
}

function fmtCountdown(ms) {
  if (!(ms > 0)) return '即将重置'
  const s = Math.floor(ms / 1000)
  const hh = Math.floor(s / 3600)
  const mm = Math.floor((s % 3600) / 60)
  const ss = s % 60
  if (hh > 0) return hh + ':' + pad2(mm) + ':' + pad2(ss)
  return mm + ':' + pad2(ss)
}

/** 原版口径的自然语言倒计时："3小时14分" / "6天16小时"（浮层「N后重置」用） */
function fmtResetDuration(ms) {
  if (!(ms > 0)) return ''
  const s = Math.floor(ms / 1000)
  if (s < 60) return '<1分钟'
  const mins = Math.floor(s / 60)
  if (mins < 60) return mins + '分钟'
  const hours = Math.floor(mins / 60)
  const remMins = mins % 60
  if (hours < 24) return remMins > 0 ? hours + '小时' + remMins + '分' : hours + '小时'
  const days = Math.floor(hours / 24)
  const remHours = hours % 24
  return remHours > 0 ? days + '天' + remHours + '小时' : days + '天'
}

/** 原版口径的重置时刻：当天只显示 HH:MM，跨天显示 MM/DD HH:MM */
function fmtResetClock(ts) {
  const d = new Date(ts)
  const now = new Date()
  const hh = pad2(d.getHours()) + ':' + pad2(d.getMinutes())
  const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
  return sameDay ? hh : pad2(d.getMonth() + 1) + '/' + pad2(d.getDate()) + ' ' + hh
}

/** 浮层底部「N 分钟前更新」（对齐原版「6分钟前手动查询」） */
function fmtUpdatedAgo(ts, now) {
  if (!ts) return '待刷新'
  const diff = Math.max(0, Math.floor((now - ts) / 1000))
  if (diff < 15) return '刚刚更新'
  if (diff < 60) return diff + ' 秒前更新'
  const mins = Math.floor(diff / 60)
  if (mins < 60) return mins + ' 分钟前更新'
  const hours = Math.floor(mins / 60)
  if (hours < 24) return hours + ' 小时前更新'
  return Math.floor(hours / 24) + ' 天前更新'
}

/** 剩余比例 → 档位（沿用原版阈值：≤10% crit，≤25% warn，其余 ok） */
function levelOfRemaining(pct) {
  if (typeof pct !== 'number' || !Number.isFinite(pct)) return 'muted'
  if (pct <= 10) return 'crit'
  if (pct <= 25) return 'warn'
  return 'ok'
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function pctText(v) {
  return Math.round((Number(v) || 0) * 100) + '%'
}

function currencySymbol(c) {
  if (c === 'USD') return '$'
  if (c === 'CNY' || c === 'RMB') return '¥'
  return c ? String(c) + ' ' : '¥'
}

/** 环比（上一周期 → 本周期） */
function Delta(props) {
  const prev = Number(props.prev) || 0
  const cur = Number(props.cur) || 0
  if (!(prev > 0)) return null
  const p = ((cur - prev) / prev) * 100
  const dir = p > 0.5 ? 'up' : p < -0.5 ? 'down' : 'flat'
  const arrow = dir === 'up' ? '↑' : dir === 'down' ? '↓' : '→'
  return h('span', { className: 'cb-delta', 'data-dir': dir }, '较上期 ' + arrow + ' ' + Math.abs(p).toFixed(1) + '%')
}

/** 命中率环比（百分点） */
function HitDelta(props) {
  const prev = Number(props.prev) || 0
  const cur = Number(props.cur) || 0
  if (!(prev > 0)) return null
  const diff = (cur - prev) * 100
  const dir = diff > 0.15 ? 'up' : diff < -0.15 ? 'down' : 'flat'
  const arrow = dir === 'up' ? '↑' : dir === 'down' ? '↓' : '→'
  return h('span', { className: 'cb-delta', 'data-dir': dir }, '较上期 ' + arrow + ' ' + Math.abs(diff).toFixed(1) + 'pp')
}

/* ────────────────────────── 设置页面板 ────────────────────────── */

/** 设置页里的「皮肤主题」面板（React 函数组件，无 JSX）。 */
function ChuanbanPanel(props) {
  const view = React.useSyncExternalStore(props.subscribe, props.getSnapshot)
  const st = view.state
  const activeTheme = view.activeSkinId ? byId.get(view.activeSkinId) : null
  const nowLabel = activeTheme ? activeTheme.badge + ' ' + activeTheme.zhLabel : '原生主题 Native'
  const glassOn = !!st.glass && !!view.activeSkinId && hasLiquidGlass()
  const glassKey = 'panel:' + (view.activeSkinId || '')
  const gHost = glassHostProps(glassOn)
  const gLayer = (opts) => glassNode(glassOn, glassKey, opts)
  const rootRef = React.useRef(null)

  // 液态玻璃开启时，把设置弹窗外层卡片也变成半透明玻璃，让玻璃折射有层次（关闭时还原宿主原样）
  React.useEffect(() => {
    if (!glassOn) return
    const root = rootRef.current
    if (!root) return
    let node = root.parentElement
    let modal = null
    while (node && node !== document.body) {
      const cs = window.getComputedStyle(node)
      const radius = parseFloat(cs.borderRadius) || 0
      if (radius >= 12 && cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') {
        modal = node
        break
      }
      node = node.parentElement
    }
    if (!modal) return
    modal.classList.add('cb-glass-modal')
    return () => modal.classList.remove('cb-glass-modal')
  }, [glassOn, view.activeSkinId])

  const chip = (t) => {
    const on = st.auto
      ? (t.colorScheme === 'light' ? st.light === t.id : st.dark === t.id)
      : st.active === t.id
    const live = view.activeSkinId === t.id
    return h(
      'button',
      {
        key: t.id,
        type: 'button',
        className: 'cb-chip',
        ...gHost,
        'data-on': on ? '1' : '0',
        'data-live': live ? '1' : '0',
        'data-scheme': t.colorScheme,
        'aria-pressed': on ? 'true' : 'false',
        title: t.zhLabel + ' · ' + t.enLabel + '（' + (t.colorScheme === 'dark' ? '深色' : '浅色') + '）',
        onClick: () => props.select(t.id),
      },
      gLayer({ surface: 'hybrid', swell: true }),
      h(
        'span',
        {
          className: 'cb-swatch',
          style: {
            background: t.preview.bg,
            color: t.preview.fg,
            boxShadow: 'inset 0 0 0 1.5px ' + t.preview.line,
          },
        },
        t.badge,
        h('i', {
          className: 'cb-swatch-dot',
          style: { background: t.preview.primary, borderColor: t.preview.bg },
        }),
      ),
      h('span', { className: 'cb-name' }, t.zhLabel),
      st.auto ? h('span', { className: 'cb-tag' }, t.colorScheme === 'light' ? '浅' : '深') : null,
    )
  }

  const toggle = (key, label, on, onClick) =>
    h(
      'button',
      {
        key,
        type: 'button',
        className: 'cb-toggle',
        ...gHost,
        'data-on': on ? '1' : '0',
        'aria-pressed': on ? 'true' : 'false',
        onClick,
      },
      gLayer({ surface: 'hybrid', swell: true }),
      h('i', { className: 'cb-led' }),
      label,
    )

  const styleSeg = (value, label) =>
    h(
      'button',
      {
        key: value,
        type: 'button',
        className: 'cb-seg',
        ...gHost,
        'data-on': st.quotaStyle === value ? '1' : '0',
        'aria-pressed': st.quotaStyle === value ? 'true' : 'false',
        onClick: () => props.setQuota({ quotaStyle: value }),
      },
      gLayer({ surface: 'hybrid', swell: true }),
      label,
    )

  return h(
    'div',
    { ref: rootRef, className: 'cb-root', 'data-cb-panel': '' },
    h(
      'div',
      { className: 'cb-head' },
      h(
        'div',
        { className: 'cb-title' },
        '皮肤主题',
        h('span', { className: 'cb-title-en' }, 'Chuanban Themes'),
      ),
      h('span', { className: 'cb-now', title: nowLabel }, '当前：' + nowLabel),
    ),
    h(
      'div',
      { className: 'cb-capsule', role: 'group', 'aria-label': '川版皮肤主题', ...gHost },
      gLayer({ surface: 'hybrid', swell: false }),
      h(
        'div',
        { className: 'cb-theme-row', 'data-row': '0' },
        THEMES.slice(0, 4).map(chip),
      ),
      h(
        'div',
        { className: 'cb-theme-row', 'data-row': '1' },
        THEMES.slice(4, 8).map(chip),
      ),
    ),
    h(
      'div',
      { className: 'cb-toggles' },
      toggle('auto', '跟随系统 Auto', st.auto, () => props.setAuto(!st.auto)),
      toggle('serif', '衬线排版 Serif', st.typography, () => props.setTypography(!st.typography)),
      toggle('polish', '细节打磨 Polish', st.polish, () => props.setPolish(!st.polish)),
      toggle('glass', '液态玻璃 Glass', st.glass, () => props.setGlass(!st.glass)),
      h('button', { type: 'button', className: 'cb-reset', onClick: () => props.reset() }, '还原原生主题'),
    ),
    h(
      'div',
      { className: 'cb-hint' },
      activeTheme
        ? '当前皮肤：' + activeTheme.zhLabel + '（' + activeTheme.enLabel + '） · ' + (st.auto ? '跟随系统在浅色/深色槽位间自动切换' : '已固定此皮肤')
        : '当前使用 DeepSeek Harness 原生主题；点选上方任意皮肤即可启用川版补丁。',
    ),

    /* ── 配额卡片与 Token 统计 ─────────────────────────────── */
    h(
      'div',
      { className: 'cb-divider' },
      h(
        'div',
        { className: 'cb-title' },
        '配额卡片与 Token 统计',
        h('span', { className: 'cb-title-en' }, 'Quota & Analytics'),
      ),
      h('button', { type: 'button', className: 'cb-linkbtn', onClick: () => props.openStats() }, '打开 Token 统计 →'),
    ),
    h(
      'div',
      { className: 'cb-toggles' },
      toggle('quotaCard', '左下角配额卡片', st.quotaCard, () => props.setQuota({ quotaCard: !st.quotaCard })),
      toggle('quotaWindows', '显示 5h / 7d 消耗', st.quotaWindows, () => props.setQuota({ quotaWindows: !st.quotaWindows })),
      toggle('quotaCountdown', '5h 重置倒计时', st.quotaCountdown, () => props.setQuota({ quotaCountdown: !st.quotaCountdown })),
      toggle('quotaDim', '卡片褪色', st.quotaDim, () => props.setQuota({ quotaDim: !st.quotaDim })),
      toggle('quotaAuto', '按消耗自动刷新', st.quotaAuto, () => props.setQuota({ quotaAuto: !st.quotaAuto })),
    ),
    h(
      'div',
      { className: 'cb-row' },
      h('span', { className: 'cb-row-label' }, '配额样式'),
      h(
        'div',
        { className: 'cb-segs', role: 'group', 'aria-label': '配额卡片样式' },
        styleSeg('bar', '进度条'),
        styleSeg('ring', '圆环'),
        styleSeg('minimal', '极简'),
      ),
      h(
        'label',
        { className: 'cb-budget' },
        h('span', null, '余额预算/预警线 ¥'),
        h('input', {
          type: 'number',
          min: 0,
          step: 10,
          value: st.quotaBudget === 0 ? '' : String(st.quotaBudget),
          placeholder: '0=按最高余额',
          onChange: (e) => {
            const v = Number(e.target.value)
            props.setQuota({ quotaBudget: Number.isFinite(v) && v > 0 ? v : 0 })
          },
        }),
      ),
    ),
    h(
      'div',
      { className: 'cb-hint' },
      '配额卡片读取 DeepSeek 账号余额（未登录时只展示本机 5h / 7d token 消耗）；「Token 统计」页面入口在侧栏，数据只读自本机会话日志。',
    ),
  )
}

/* ────────────────────────── 左下角配额卡片 ────────────────────────── */

/**
 * 配额卡片悬停明细浮层 —— 对齐原版 Antigravity 的 #ag-quota-tooltip：
 * 318px 浮层卡片，标题 + 状态徽标，分组的池卡片（标题 + 每项「标签 / 数值 / 细条进度 / 重置或口径说明」），
 * 底部左侧刷新图标 + 「N 分钟前更新」，右侧「Token 统计 →」按钮。
 */
function QuotaPopover(props) {
  const { vm, popRef, pos, onEnter, onLeave, onRefresh, openStats } = props
  const { st, now, loading, balance: bal, analytics: an, report } = vm
  const glassOn = !!vm.glassOn && hasLiquidGlass()
  const glassKey = vm.glassKey || 'qt'
  const posLeft = pos ? pos.left : -1
  const posTop = pos ? pos.top : -1

  // 浮层落位后通知玻璃层重新测量（fixed 定位的 left/top 变化不会触发 ResizeObserver）
  React.useEffect(() => {
    if (!glassOn) return
    const el = popRef && popRef.current
    if (el && typeof Event === 'function') el.dispatchEvent(new Event('glass-measure'))
  }, [posLeft, posTop, glassOn, glassKey])
  const { amount, currency, ratio, remainPct, balanceText, budget, w5, w7, today, total30 } = vm
  const sym = currencySymbol(currency)

  const bonusText = (bal.bonus || [])
    .map((w) => currencySymbol(w.currency) + (Number(w.balance) || 0).toFixed(2))
    .join(' / ')

  let tag = '读取中'
  if (bal.status === 'ready' && amount !== null) tag = '实时'
  else if (bal.status === 'signed-out') tag = '未登录'
  else if (bal.status === 'failed') tag = '余额离线'
  else if (bal.status === 'unavailable') tag = '仅本机'

  const balLevel = levelOfRemaining(remainPct)
  let balSub
  if (amount !== null) balSub = (bonusText ? '赠送余额 ' + bonusText + ' · ' : '') + '实时读取自 DeepSeek 账号'
  else if (bal.status === 'signed-out') balSub = '登录 DeepSeek 账号后显示实时余额'
  else if (bal.status === 'failed') balSub = '余额查询失败' + (bal.error ? '：' + String(bal.error).slice(0, 42) : '')
  else if (bal.status === 'unavailable') balSub = '账号服务不可用，仅展示本机消耗'
  else balSub = '正在读取账号余额…'

  const manual = st.quotaBudget > 0
  const baselineLabel = manual ? '手动预算' : '历史最高余额'
  const baselineSub = remainPct !== null
    ? baselineLabel + ' ' + sym + Number(budget).toFixed(2) + ' · 余额占基线 ' + Math.round((1 - remainPct / 100) * 100) + '%' + (manual ? '' : '（可在设置 → 通用改预算）')
    : '余额读取后自动计算'

  const share5 = w5.total > 0 && w7.total > 0 ? clamp01(w5.total / w7.total) : 0
  const share7 = w7.total > 0 && total30 > 0 ? clamp01(w7.total / total30) : 0
  const shareToday = today.total > 0 && w7.total > 0 ? clamp01(today.total / w7.total) : 0
  const sub5 = w5.resetAt > now ? fmtResetDuration(w5.resetAt - now) + '后重置 (' + fmtResetClock(w5.resetAt) + ')' : '窗口空闲 · 近 5 小时无消耗'
  const sub7 = w7.resetAt > now ? fmtResetDuration(w7.resetAt - now) + '后重置 (' + fmtResetClock(w7.resetAt) + ')' : '窗口空闲 · 近 7 天无消耗'
  const subToday = '自 00:00 起 · 占近 7 天 ' + Math.round(shareToday * 100) + '%'

  const updatedAt = Math.max((bal && bal.at) || 0, (report && report.generatedAt) || 0)
  const updatedText = loading ? '更新中…' : fmtUpdatedAgo(updatedAt, now)

  const row = (key, k, v, fraction, level, sub, withBar) =>
    h(
      'div',
      { key, className: 'cb-qt-row' },
      h('div', { className: 'cb-qt-top' }, h('span', { className: 'cb-qt-k' }, k), h('span', { className: 'cb-qt-v', 'data-level': level }, v)),
      withBar === false
        ? null
        : h('div', { className: 'cb-qt-track' }, h('i', { className: 'cb-qt-fill', 'data-level': level, style: { width: (clamp01(fraction) * 100).toFixed(1) + '%' } })),
      sub ? h('div', { className: 'cb-qt-sub' }, sub) : null,
    )

  const tokenRow = (key, k, total, fraction, sub) =>
    row(key, k, fmtTokens(total) + ' tokens', fraction, total > 0 ? 'ok' : 'muted', sub, true)

  return h(
    'div',
    {
      ref: popRef,
      className: 'cb-qt',
      ...glassHostProps(glassOn),
      role: 'dialog',
      'aria-label': '账户与用量明细',
      'data-open': '1',
      'data-visible': pos ? '1' : '0',
      'data-style': st.quotaStyle,
      style: pos ? { left: pos.left + 'px', top: pos.top + 'px' } : { left: '-9999px', top: '-9999px', visibility: 'hidden' },
      onMouseEnter: onEnter,
      onMouseLeave: onLeave,
    },
    glassNode(glassOn, 'qt-' + glassKey, { surface: 'hybrid', swell: false }),
    h(
      'div',
      { className: 'cb-qt-head' },
      h('div', { className: 'cb-qt-title-wrap' }, h('span', { className: 'cb-qt-title' }, '账户与用量'), h('span', { className: 'cb-qt-badge' }, tag)),
      h('span', { className: 'cb-qt-meta' }, '本机只读聚合'),
    ),
    h(
      'div',
      { className: 'cb-qt-list' },
      h(
        'div',
        { className: 'cb-qt-card', 'data-active': '1' },
        h('div', { className: 'cb-qt-card-head' }, h('span', null, 'DeepSeek 账号'), h('span', { className: 'cb-qt-tag' }, '余额')),
        row('bal', '账户余额', balanceText, ratio === null ? 0 : ratio, ratio === null ? 'muted' : balLevel, balSub, ratio !== null),
        amount !== null
          ? row('base', baselineLabel, remainPct !== null ? '剩 ' + remainPct + '%' : '—', 0, 'muted', baselineSub, false)
          : null,
      ),
      h(
        'div',
        { className: 'cb-qt-card' },
        h('div', { className: 'cb-qt-card-head' }, h('span', null, '本机 Token 消耗'), h('span', { className: 'cb-qt-tag' }, '只读')),
        an.status === 'error' && !report
          ? h('div', { className: 'cb-qt-empty' }, '用量读取失败：' + String(an.error || 'Host 半边接口不可用'))
          : [
              tokenRow('w5', '5 小时窗口', w5.total, share5, sub5),
              tokenRow('w7', '7 天窗口', w7.total, share7, sub7),
              tokenRow('today', '今日', today.total, shareToday, subToday),
            ],
      ),
    ),
    h(
      'div',
      { className: 'cb-qt-foot' },
      h(
        'div',
        { className: 'cb-qt-foot-left' },
        h(
          'button',
          {
            type: 'button',
            className: 'cb-qt-iconbtn' + (loading ? ' is-loading' : ''),
            'aria-label': '刷新余额与用量',
            onClick: (e) => {
              e.stopPropagation()
              onRefresh()
            },
          },
          h(
            'svg',
            { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
            h('path', { d: 'M13.2 8a5.2 5.2 0 1 1-1.6-3.75' }),
            h('path', { d: 'M13.4 2.6v3.2h-3.2' }),
          ),
        ),
        h('span', { className: 'cb-qt-updated' }, updatedText),
      ),
      h(
        'div',
        { className: 'cb-qt-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'cb-qt-linkbtn',
            onClick: (e) => {
              e.stopPropagation()
              openStats()
            },
          },
          'Token 统计 →',
        ),
      ),
    ),
  )
}

function QuotaCard(props) {
  const themeView = React.useSyncExternalStore(props.theme.subscribe, props.theme.getSnapshot)
  const an = React.useSyncExternalStore(props.analytics.subscribe, props.analytics.getSnapshot)
  const bal = React.useSyncExternalStore(props.balance.subscribe, props.balance.getSnapshot)
  const st = themeView.state
  const glassOn = !!st.glass && !!themeView.activeSkinId && hasLiquidGlass()
  const glassKey = 'quota:' + (themeView.activeSkinId || '')
  const [now, setNow] = React.useState(() => Date.now())
  const [hovered, setHovered] = React.useState(false)
  // ── 悬停明细浮层（对齐原版：悬停 260ms 打开、移出 180ms 收起；指针移入浮层保持打开）──
  const [popOpen, setPopOpen] = React.useState(false)
  const [popPos, setPopPos] = React.useState(null)
  const cardRef = React.useRef(null)
  const popRef = React.useRef(null)
  const openTimerRef = React.useRef(0)
  const closeTimerRef = React.useRef(0)

  const cancelOpenTimer = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = 0
    }
  }
  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = 0
    }
  }
  const closePop = () => {
    cancelOpenTimer()
    cancelCloseTimer()
    setPopOpen(false)
    setPopPos(null)
  }
  const schedulePopClose = () => {
    cancelOpenTimer()
    cancelCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = 0
      setPopOpen(false)
      setPopPos(null)
    }, 180)
  }
  const openPopNow = () => {
    cancelOpenTimer()
    cancelCloseTimer()
    setPopOpen(true)
  }
  const schedulePopOpen = () => {
    cancelCloseTimer()
    if (popOpen) return
    cancelOpenTimer()
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = 0
      setPopOpen(true)
      props.onHoverRefresh()
    }, 260)
  }

  React.useEffect(() => {
    props.onMount()
    const t = setInterval(() => setNow(Date.now()), 20000)
    const onVis = () => {
      if (!document.hidden) props.onVisible()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', onVis)
      cancelOpenTimer()
      cancelCloseTimer()
      props.onUnmount()
    }
  }, [])

  // 浮层打开期间每秒走一次，让「N 分钟后重置」倒计时平滑更新
  React.useEffect(() => {
    if (!popOpen) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [popOpen])

  // 浮层定位：卡片正上方左对齐；上方放不下则落到下方；四周留 10px 安全边距（与原版 positionTooltip 一致）
  React.useLayoutEffect(() => {
    if (!popOpen) return
    const card = cardRef.current
    const pop = popRef.current
    if (!card || !pop) return
    const ar = card.getBoundingClientRect()
    // 用 offset 尺寸而不是 getBoundingClientRect：浮层入场时有 translateY/scale 过渡，rect 会偏小导致落位后与卡片错开几像素
    const tw = pop.offsetWidth
    const th = pop.offsetHeight
    if (!(tw > 0 && th > 0)) return
    const vw = window.innerWidth || 1280
    const vh = window.innerHeight || 820
    let left = ar.left
    let top = ar.top - th - 8
    if (top < 10) top = ar.bottom + 8
    left = Math.max(10, Math.min(left, vw - tw - 10))
    top = Math.max(10, Math.min(top, vh - th - 10))
    const nl = Math.round(left)
    const nt = Math.round(top)
    setPopPos((prev) => (prev && prev.left === nl && prev.top === nt ? prev : { left: nl, top: nt }))
  })

  // 浮层打开时：点浮层与卡片以外的任何地方、或按 Esc，立即收起
  React.useEffect(() => {
    if (!popOpen) return
    const onDown = (e) => {
      const c = cardRef.current
      const p = popRef.current
      if (c && c.contains(e.target)) return
      if (p && p.contains(e.target)) return
      closePop()
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closePop()
    }
    document.addEventListener('pointerdown', onDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [popOpen])

  if (!st.quotaCard) return null

  const report = an.report
  const w5 = (report && report.windows && report.windows.h5) || { total: 0, messages: 0, resetAt: 0 }
  const w7 = (report && report.windows && report.windows.d7) || { total: 0, messages: 0, resetAt: 0 }
  const today = (report && report.windows && report.windows.today) || { total: 0, messages: 0 }
  const total30 = (report && report.ranges && report.ranges['30d'] && report.ranges['30d'].totals && report.ranges['30d'].totals.total) || 0
  const wallets = bal.wallets || []
  const primary = wallets[0] || null
  const amount = primary ? Number(primary.balance) || 0 : null
  const currency = (primary && primary.currency) || 'CNY'
  const budget = st.quotaBudget > 0 ? st.quotaBudget : Number((bal.peaks && bal.peaks[currency]) || 0)
  const ratio = amount !== null && budget > 0 ? clamp01(amount / budget) : null
  const remainPct = ratio === null ? null : Math.round(ratio * 100)
  const dim = st.quotaDim && !hovered && !popOpen

  const loading = an.status === 'loading' || bal.status === 'loading'
  let balanceText
  if (amount !== null) balanceText = currencySymbol(currency) + amount.toFixed(2)
  else if (bal.status === 'loading' || bal.status === 'idle') balanceText = '读取中…'
  else if (bal.status === 'signed-out') balanceText = '未登录账号'
  else if (bal.status === 'unavailable') balanceText = '本机用量'
  else if (bal.status === 'failed') balanceText = '余额暂不可用'
  else balanceText = '本机用量'

  const tokensText = '5h ' + fmtTokens(w5.total) + ' · 7d ' + fmtTokens(w7.total)
  const resetText = w5.resetAt ? '5h 重置 ' + fmtCountdown(w5.resetAt - now) : '5h 窗口空闲'
  const hasLocal = w5.total > 0 || w7.total > 0
  const balLevel = levelOfRemaining(remainPct)

  const common = {
    className: 'cb-quota',
    'data-style': st.quotaStyle,
    'data-dim': dim ? '1' : '0',
    'data-open': popOpen ? '1' : '0',
    'aria-haspopup': 'dialog',
    'aria-expanded': popOpen ? 'true' : 'false',
  }

  let body
  if (st.quotaStyle === 'minimal') {
    body = [
      h('i', { key: 'dot', className: 'cb-quota-dot', 'data-level': ratio === null ? 'muted' : balLevel }),
      h(
        'span',
        { key: 'txt', className: 'cb-quota-min-text' },
        balanceText,
        st.quotaWindows ? ' · ' + tokensText : null,
        st.quotaCountdown && w5.resetAt ? ' · ' + resetText : null,
      ),
    ]
  } else if (st.quotaStyle === 'ring') {
    const C = 2 * Math.PI * 15.5
    body = [
      h(
        'div',
        { key: 'ring', className: 'cb-quota-ringwrap' },
        h(
          'svg',
          { width: 38, height: 38, viewBox: '0 0 38 38', className: 'cb-quota-ring', 'aria-hidden': 'true' },
          h('circle', { cx: 19, cy: 19, r: 15.5, className: 'cb-ring-track' }),
          ratio !== null
            ? h('circle', {
                cx: 19,
                cy: 19,
                r: 15.5,
                className: 'cb-ring-fill',
                'data-level': balLevel,
                strokeDasharray: C.toFixed(2),
                strokeDashoffset: (C * (1 - ratio)).toFixed(2),
                transform: 'rotate(-90 19 19)',
              })
            : null,
        ),
        h('span', { className: 'cb-ring-text' }, remainPct !== null ? String(remainPct) : amount !== null ? currencySymbol(currency) : hasLocal ? fmtTokens(w7.total).replace(/[KMB]$/, '') : '◔'),
      ),
      h(
        'div',
        { key: 'col', className: 'cb-quota-col' },
        h('span', { className: 'cb-quota-value' }, balanceText, remainPct !== null ? h('em', { className: 'cb-quota-badge' }, '剩 ' + remainPct + '%') : null),
        st.quotaWindows ? h('span', { className: 'cb-quota-sub' }, tokensText) : null,
        st.quotaCountdown ? h('span', { className: 'cb-quota-sub cb-quota-count' }, resetText) : null,
      ),
    ]
  } else {
    body = [
      h(
        'div',
        { key: 'row', className: 'cb-quota-row' },
        h('span', { className: 'cb-quota-label' }, amount !== null ? '账户余额' : '配额'),
        h('span', { className: 'cb-quota-value' }, balanceText),
        remainPct !== null ? h('span', { className: 'cb-quota-badge' }, '剩 ' + remainPct + '%') : null,
      ),
      ratio !== null
        ? h('div', { key: 'bar', className: 'cb-quota-bar', role: 'presentation' }, h('i', { 'data-level': balLevel, style: { width: (ratio * 100).toFixed(1) + '%' } }))
        : null,
      st.quotaWindows ? h('div', { key: 'sub', className: 'cb-quota-sub' }, tokensText) : null,
      st.quotaCountdown ? h('div', { key: 'cnt', className: 'cb-quota-sub cb-quota-count' }, resetText) : null,
    ]
  }

  const vm = { st, now, loading, balance: bal, analytics: an, report, amount, currency, budget, ratio, remainPct, balanceText, w5, w7, today, total30, glassOn, glassKey }

  const cardNode = h(
    'div',
    {
      ...common,
      ...glassHostProps(glassOn),
      ref: cardRef,
      role: 'button',
      tabIndex: 0,
      'aria-label': '川版配额卡片：悬停查看明细，点击打开 Token 统计',
      onClick: () => {
        closePop()
        props.openStats()
      },
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          closePop()
          props.openStats()
        } else if (e.key === 'Escape') {
          closePop()
        }
      },
      onMouseEnter: () => {
        setHovered(true)
        schedulePopOpen()
      },
      onMouseLeave: () => {
        setHovered(false)
        cancelOpenTimer()
        schedulePopClose()
      },
      onFocus: (e) => {
        // 仅键盘 focus 打开浮层（鼠标点击走 onClick，避免闪一下）
        if (e.target === cardRef.current && cardRef.current && cardRef.current.matches(':focus-visible')) {
          openPopNow()
          props.onHoverRefresh()
        }
      },
      onBlur: (e) => {
        const rt = e.relatedTarget
        if (rt && ((popRef.current && popRef.current.contains(rt)) || (cardRef.current && cardRef.current.contains(rt)))) return
        schedulePopClose()
      },
    },
    glassNode(glassOn, 'card-' + glassKey, { surface: 'hybrid', swell: false }),
    h('div', { className: 'cb-quota-main' }, body),
    h(
      'button',
      {
        type: 'button',
        className: 'cb-quota-refresh' + (loading ? ' is-loading' : ''),
        'aria-label': '刷新余额与用量',
        onClick: (e) => {
          e.stopPropagation()
          props.onRefresh()
        },
      },
      '↻',
    ),
  )

  const popNode = popOpen
    ? h(QuotaPopover, {
        vm,
        popRef,
        pos: popPos,
        onEnter: () => cancelCloseTimer(),
        onLeave: () => schedulePopClose(),
        onRefresh: () => props.onRefresh(),
        openStats: () => {
          closePop()
          props.openStats()
        },
      })
    : null

  const canPortal = popNode && typeof document !== 'undefined' && document.body && ReactDOM && typeof ReactDOM.createPortal === 'function'
  return h(React.Fragment, null, cardNode, canPortal ? ReactDOM.createPortal(popNode, document.body) : popNode)
}

/* ────────────────────────── Token 统计整页 ────────────────────────── */

function StatsIcon(props) {
  const size = (props && props.size) || 18
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.4,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M2.5 13.5h11' }),
    h('path', { d: 'M4.6 13.5V8.2' }),
    h('path', { d: 'M8 13.5V4.4' }),
    h('path', { d: 'M11.4 13.5V6.6' }),
  )
}

function StatCard(props) {
  const glassOn = !!props.glassOn && hasLiquidGlass()
  const glassKey = props.glassSkin || 'stats'
  return h(
    'div',
    { className: 'cb-stat-card', ...glassHostProps(glassOn) },
    glassNode(glassOn, 'stat-' + props.label + '-' + glassKey, { surface: 'hybrid', swell: false }),
    h('div', { className: 'cb-stat-top' }, h('span', { className: 'cb-stat-label' }, props.label), props.delta || null),
    h('div', { className: 'cb-stat-value', title: props.title || String(props.value) }, props.display),
    h('div', { className: 'cb-stat-sub' }, props.sub),
  )
}

function ShareList(props) {
  const items = props.items || []
  if (!items.length) return h('div', { className: 'cb-empty' }, props.emptyText || '暂无数据')
  const max = Math.max(1, ...items.map((it) => it.total || 0))
  return h(
    'div',
    { className: 'cb-list' },
    items.map((it) =>
      h(
        'div',
        { key: it.key, className: 'cb-list-item', title: it.title || it.name },
        h(
          'div',
          { className: 'cb-list-top' },
          h('span', { className: 'cb-list-name' }, it.name),
          h('span', { className: 'cb-list-val' }, fmtTokens(it.total), h('em', null, ' ' + pctText(it.share))),
        ),
        h('div', { className: 'cb-list-bar' }, h('i', { style: { width: clamp01((it.total || 0) / max) * 100 + '%' } })),
        it.sub ? h('div', { className: 'cb-list-sub' }, it.sub) : null,
      ),
    ),
  )
}

function DayChart(props) {
  const days = props.days || []
  if (!days.length) return h('div', { className: 'cb-empty' }, '所选范围内还没有按天数据')
  const max = Math.max(1, ...days.map((d) => d.total || 0))
  const n = days.length
  const barW = n > 120 ? 7 : n > 45 ? 11 : 16
  const gap = n > 120 ? 2 : 3
  const W = Math.max(560, n * (barW + gap) + gap)
  const H = 164
  const innerH = H - 8
  const bars = []
  for (let i = 0; i < n; i++) {
    const d = days[i]
    const total = d.total || 0
    const hgt = total > 0 ? Math.max(1.5, (total / max) * innerH) : 0
    const x = gap + i * (barW + gap)
    let y = H
    const segs = [
      ['out', d.output],
      ['in', d.input],
      ['cache', d.cacheRead],
      ['cw', d.cacheWrite],
    ]
    const rects = []
    if (hgt > 0) {
      for (let k = 0; k < segs.length; k++) {
        const cls = segs[k][0]
        const v = segs[k][1] || 0
        const sh = (v / total) * hgt
        if (sh > 0.2) {
          y -= sh
          rects.push(h('rect', { key: cls, className: 'cb-bar cb-bar-' + cls, x, y, width: barW, height: Math.max(0.8, sh - 0.3), rx: 0.6 }))
        }
      }
    }
    const tip = d.date + '\n合计 ' + fmtTokens(total) + ' · 消息 ' + (d.messages || 0) + '\n输出 ' + fmtTokens(d.output) + ' · 未缓存输入 ' + fmtTokens(d.input) + ' · 缓存读 ' + fmtTokens(d.cacheRead) + (d.cacheWrite ? ' · 缓存写 ' + fmtTokens(d.cacheWrite) : '')
    bars.push(
      h(
        'g',
        { key: d.date },
        rects,
        h('rect', { className: 'cb-bar-hit', x: Math.max(0, x - gap / 2), y: 0, width: barW + gap, height: H, fill: 'transparent' }, h('title', null, tip)),
      ),
    )
  }
  const first = days[0].date
  const last = days[days.length - 1].date
  const mid = days[Math.floor((days.length - 1) / 2)].date
  const axis = [fmtDayShort(first), fmtDayShort(mid), fmtDayShort(last)]
  return h(
    'div',
    { className: 'cb-chart-wrap' },
    h('div', { className: 'cb-chart-scroll' }, h('svg', { className: 'cb-chart', viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', 'aria-label': '每日 token 用量柱状图' }, bars)),
    h(
      'div',
      { className: 'cb-chart-axis' },
      h('span', null, axis[0]),
      h('span', null, axis[1]),
      h('span', null, axis[2]),
    ),
  )
}

function ChuanbanStatsPage(props) {
  const snap = React.useSyncExternalStore(props.analytics.subscribe, props.analytics.getSnapshot)
  const themeView = React.useSyncExternalStore(props.theme.subscribe, props.theme.getSnapshot)
  const glassOn = !!(themeView && themeView.state && themeView.state.glass) && !!themeView.activeSkinId && hasLiquidGlass()
  const glassSkin = (themeView && themeView.activeSkinId) || 'stats'
  const [range, setRange] = React.useState('30d')
  const [now, setNow] = React.useState(() => Date.now())

  React.useEffect(() => {
    props.onMount()
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])

  const report = snap.report
  const busy = snap.status === 'loading' || snap.status === 'refreshing'

  const header = h(
    'header',
    { className: 'cb-stats-head' },
    h(
      'div',
      { className: 'cb-stats-heading' },
      h('h1', { className: 'cb-stats-title' }, 'Token 统计', h('span', { className: 'cb-stats-en' }, 'Token Analytics')),
      h(
        'p',
        { className: 'cb-stats-sub' },
        report
          ? '本地只读 · 共 ' + report.scan.files + ' 个会话日志（本次解压 ' + report.scan.scanned + ' 个，缓存 ' + report.scan.cached + ' 个，' + report.scan.ms + ' ms）· 更新于 ' + fmtClock(report.generatedAt)
          : '本地只读 · 扫描本机 DeepSeek Harness 会话日志',
      ),
    ),
    h(
      'div',
      { className: 'cb-stats-actions' },
      h(
        'div',
        { className: 'cb-range', role: 'group', 'aria-label': '时间范围' },
        [['7d', '7 天'], ['30d', '30 天'], ['90d', '90 天'], ['all', '全部']].map(([k, label]) =>
          h(
            'button',
            {
              key: k,
              type: 'button',
              className: 'cb-range-btn',
              'data-on': range === k ? '1' : '0',
              'aria-pressed': range === k ? 'true' : 'false',
              onClick: () => setRange(k),
            },
            label,
          ),
        ),
      ),
      h('button', { type: 'button', className: 'cb-btn', disabled: busy, onClick: () => props.refresh() }, busy ? '刷新中…' : '刷新'),
    ),
  )

  if (!report && (snap.status === 'error' || (snap.status !== 'loading' && snap.status !== 'idle' && snap.status !== 'refreshing'))) {
    return h(
      'div',
      { className: 'cb-stats' },
      header,
      h(
        'div',
        { className: 'cb-stats-state' },
        h('p', { className: 'cb-stats-state-title' }, '读取本机用量失败'),
        h('p', { className: 'cb-stats-state-sub' }, String(snap.error || 'Host 半边接口不可用（/chuanban-api/usage）')),
        h('button', { type: 'button', className: 'cb-btn', onClick: () => props.refresh() }, '重试'),
      ),
    )
  }
  if (!report) {
    return h('div', { className: 'cb-stats' }, header, h('div', { className: 'cb-stats-state' }, h('p', { className: 'cb-stats-state-title' }, '正在扫描本机会话日志…'), h('p', { className: 'cb-stats-state-sub' }, '首次会解压 ~/.dsh/sessions 下的 zstd 会话文件，通常只需几百毫秒。')))
  }

  const R = report.ranges[range] || report.ranges['30d']
  const T = R.totals || {}
  const P = R.prevTotals || {}
  const promptSide = (T.input || 0) + (T.cacheRead || 0) + (T.cacheWrite || 0)
  const prevPrompt = (P.input || 0) + (P.cacheRead || 0) + (P.cacheWrite || 0)
  const sessionTotal = Math.max(1, ...R.sessions.map((s) => s.total || 0))

  const cards = h(
    'section',
    { className: 'cb-cards' },
    h(StatCard, {
      label: '总 Token',
      display: fmtTokens(T.total),
      value: T.total,
      delta: h(Delta, { prev: P.total, cur: T.total }),
      sub: '消息 ' + fmtInt(T.messages) + ' · 轮次 ' + fmtInt(T.turns) + ' · 会话 ' + fmtInt(T.sessions),
      glassOn,
      glassSkin,
    }),
    h(StatCard, {
      label: '输入 Token（提示侧）',
      display: fmtTokens(promptSide),
      value: promptSide,
      delta: h(Delta, { prev: prevPrompt, cur: promptSide }),
      sub: '未缓存 ' + fmtTokens(T.input) + ' · 缓存读 ' + fmtTokens(T.cacheRead) + (T.cacheWrite ? ' · 缓存写 ' + fmtTokens(T.cacheWrite) : ''),
      glassOn,
      glassSkin,
    }),
    h(StatCard, {
      label: '输出 Token',
      display: fmtTokens(T.output),
      value: T.output,
      delta: h(Delta, { prev: P.output, cur: T.output }),
      sub: '平均每轮 ' + fmtTokens(T.turns > 0 ? T.output / T.turns : 0),
      glassOn,
      glassSkin,
    }),
    h(StatCard, {
      label: '缓存命中率',
      display: pctText(T.cacheHitRate),
      value: T.cacheHitRate,
      delta: h(HitDelta, { prev: P.cacheHitRate || 0, cur: T.cacheHitRate || 0 }),
      sub: '缓存读 ' + fmtTokens(T.cacheRead) + ' / 提示侧 ' + fmtTokens(promptSide),
      glassOn,
      glassSkin,
    }),
  )

  const facts = h(
    'div',
    { className: 'cb-facts' },
    h('span', null, '主会话 ' + fmtInt(R.main.sessions) + ' 个 · ' + fmtTokens(R.main.total)),
    h('span', null, '子会话 ' + fmtInt(R.subagent.sessions) + ' 个 · ' + fmtTokens(R.subagent.total)),
    h('span', null, '近 5 小时 ' + fmtTokens(report.windows.h5.total)),
    h('span', null, '近 7 天 ' + fmtTokens(report.windows.d7.total)),
    h('span', null, '今日 ' + fmtTokens(report.windows.today.total)),
    h('span', null, '工作区 ' + fmtInt(R.workspaces.length) + ' · 模型 ' + fmtInt(R.models.length)),
  )

  const chartPanel = h(
    'section',
    { className: 'cb-panel' },
    h(
      'div',
      { className: 'cb-panel-head' },
      h('h2', { className: 'cb-panel-title' }, '每日用量'),
      h(
        'div',
        { className: 'cb-legend' },
        h('span', null, h('i', { className: 'cb-leg cb-leg-out' }), '输出'),
        h('span', null, h('i', { className: 'cb-leg cb-leg-in' }), '未缓存输入'),
        h('span', null, h('i', { className: 'cb-leg cb-leg-cache' }), '缓存读'),
        h('span', null, h('i', { className: 'cb-leg cb-leg-cw' }), '缓存写'),
      ),
    ),
    h(DayChart, { days: R.days }),
  )

  const modelItems = R.models.map((m) => ({
    key: m.key,
    name: m.model === 'unknown' ? '未知模型' : m.model,
    title: m.provider + ' / ' + m.model,
    total: m.total,
    share: T.total > 0 ? m.total / T.total : 0,
    sub: m.provider + ' · 消息 ' + fmtInt(m.messages) + ' · 命中率 ' + pctText(m.cacheHitRate),
  }))
  const wsItems = R.workspaces.map((w) => ({
    key: w.path || '(none)',
    name: w.name,
    title: w.path,
    total: w.total,
    share: T.total > 0 ? w.total / T.total : 0,
    sub: fmtInt(w.sessions) + ' 个会话 · 消息 ' + fmtInt(w.messages) + ' · 命中率 ' + pctText(w.cacheHitRate),
  }))

  const breakdown = h(
    'section',
    { className: 'cb-split' },
    h('div', { className: 'cb-panel cb-panel-half' }, h('div', { className: 'cb-panel-head' }, h('h2', { className: 'cb-panel-title' }, '按模型')), h(ShareList, { items: modelItems, emptyText: '所选范围内没有模型数据' })),
    h('div', { className: 'cb-panel cb-panel-half' }, h('div', { className: 'cb-panel-head' }, h('h2', { className: 'cb-panel-title' }, '按工作区')), h(ShareList, { items: wsItems, emptyText: '所选范围内没有工作区数据' })),
  )

  const sessionRows = R.sessions
  const sessionsPanel = h(
    'section',
    { className: 'cb-panel' },
    h('div', { className: 'cb-panel-head' }, h('h2', { className: 'cb-panel-title' }, '会话明细'), h('span', { className: 'cb-panel-note' }, '共 ' + fmtInt(sessionRows.length) + ' 个会话 · 点击行可打开该会话')),
    !sessionRows.length
      ? h('div', { className: 'cb-empty' }, '所选范围内还没有带 usage 的会话')
      : h(
          'div',
          { className: 'cb-table-wrap' },
          h(
            'table',
            { className: 'cb-table' },
            h(
              'thead',
              null,
              h(
                'tr',
                null,
                h('th', { className: 'cb-th-session' }, '会话'),
                h('th', null, '工作区'),
                h('th', null, '模型'),
                h('th', null, '最近活动'),
                h('th', { className: 'cb-num' }, '消息'),
                h('th', { className: 'cb-num' }, '轮次'),
                h('th', { className: 'cb-num' }, '未缓存输入'),
                h('th', { className: 'cb-num' }, '输出'),
                h('th', { className: 'cb-num' }, '缓存读'),
                h('th', { className: 'cb-num' }, '命中率'),
                h('th', { className: 'cb-num cb-th-total' }, '合计'),
              ),
            ),
            h(
              'tbody',
              null,
              sessionRows.map((s) =>
                h(
                  'tr',
                  {
                    key: s.id,
                    className: 'cb-tr',
                    title: s.cwd ? s.cwd : undefined,
                    onClick: () => props.openSession(s.id),
                  },
                  h(
                    'td',
                    { className: 'cb-td-session' },
                    h('div', { className: 'cb-td-title' }, h('span', { className: 'cb-td-title-text' }, s.title || '(未命名会话)'), s.depth > 0 ? h('span', { className: 'cb-badge-sub' }, '子会话') : null),
                    h('div', { className: 'cb-td-id' }, String(s.id).slice(0, 18)),
                  ),
                  h('td', { className: 'cb-td-ws' }, s.workspace),
                  h('td', { className: 'cb-td-model', title: s.models.join(', ') }, s.models.join(', ')),
                  h('td', { className: 'cb-td-time', title: s.lastActive ? new Date(s.lastActive).toLocaleString() : '' }, fmtRelative(s.lastActive, now)),
                  h('td', { className: 'cb-num' }, fmtInt(s.messages)),
                  h('td', { className: 'cb-num' }, fmtInt(s.turns)),
                  h('td', { className: 'cb-num' }, fmtTokens(s.input)),
                  h('td', { className: 'cb-num' }, fmtTokens(s.output)),
                  h('td', { className: 'cb-num' }, fmtTokens(s.cacheRead)),
                  h('td', { className: 'cb-num' }, pctText(s.cacheHitRate)),
                  h('td', { className: 'cb-num cb-td-total' }, h('span', { className: 'cb-total-bar', style: { width: clamp01((s.total || 0) / sessionTotal) * 100 + '%' } }), h('b', null, fmtTokens(s.total))),
                ),
              ),
            ),
          ),
        ),
  )

  return h(
    'div',
    { className: 'cb-stats' },
    header,
    cards,
    facts,
    chartPanel,
    breakdown,
    sessionsPanel,
    h(
      'p',
      { className: 'cb-stats-foot' },
      '统计口径：只统计带 usage 的 assistant 消息；同一 (turn, step) 的重试以最后一次为准；数据只读自本机 ' + (report.home || '~/.dsh/sessions') + ' 下的会话日志，不上传任何内容。',
    ),
  )
}

/**
 * 客户端插件主体。
 * @param {object} ctx Cordis 客户端上下文（已注入 theme / slots 服务）。
 */
function apply(ctx) {
  const theme = ctx.theme
  const body = document.body
  const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null
  const initialPreference = theme.getTheme().preference

  let state = loadState()
  let view = null
  const listeners = new Set()
  /** 正在由本插件主动调用 setTheme（用于区分外部 theme/change 与自身调用） */
  let callingSetTheme = false
  let reassertQueued = false
  let applyRetryTimer = 0
  let applyRetryCount = 0

  const safeGet = (name) => {
    try {
      if (typeof ctx.get === 'function') {
        const svc = ctx.get(name)
        if (svc !== undefined) return svc
      }
    } catch {
      /* 服务未提供 */
    }
    try {
      return ctx[name]
    } catch {
      return undefined
    }
  }

  // 说明：dsh 的 ui-theme 只把内置偏好（light/dark/system）持久化到 Host 设置；
  // 第三方主题 id 只存在于内存里，Host 设置一旦回灌（启动加载/其它设置变化）就会
  // 被 adopt() 覆盖回内置偏好。所以本插件在 theme/change 里发现「偏好被冲掉」时
  // 会用排队的微任务重新 setTheme 回目标皮肤，既尊重原生 Appearance 行的切换，
  // 又保证皮肤不会被 Host 回灌悄悄重置。
  const resolveTargetId = () => {
    if (!state.auto) return isOurId(state.active) ? state.active : null
    const osDark = media ? media.matches : false
    return osDark ? state.dark : state.light
  }

  /** 期望的主题偏好：有目标皮肤 → 该皮肤 id；否则恢复进入前的内置偏好 */
  const desiredPreference = (target) => target ?? initialPreference

  const buildView = () => {
    const preference = theme.getTheme().preference
    return {
      state: { ...state },
      preference,
      activeSkinId: isOurId(preference) ? preference : null,
      resolvedId: resolveTargetId(),
      osDark: media ? media.matches : false,
    }
  }

  const emit = () => {
    view = buildView()
    for (const listener of listeners) {
      try {
        listener()
      } catch (error) {
        console.warn('[chuanban-theme] listener failed', error)
      }
    }
  }

  const syncDom = () => {
    const active = view?.activeSkinId ? byId.get(view.activeSkinId) : null
    if (active) {
      body.setAttribute(ATTR_SKIN, active.id)
      if (state.typography && active.typography === 'editorial-serif') body.setAttribute(ATTR_TYPO, 'serif')
      else body.removeAttribute(ATTR_TYPO)
      if (state.polish) body.setAttribute(ATTR_POLISH, '1')
      else body.removeAttribute(ATTR_POLISH)
      if (state.glass) body.setAttribute(ATTR_GLASS, '1')
      else body.removeAttribute(ATTR_GLASS)
    } else {
      body.removeAttribute(ATTR_SKIN)
      body.removeAttribute(ATTR_TYPO)
      body.removeAttribute(ATTR_POLISH)
      body.removeAttribute(ATTR_GLASS)
    }
  }

  const applySkin = () => {
    const target = resolveTargetId()
    const wanted = desiredPreference(target)
    if (theme.getTheme().preference !== wanted) {
      callingSetTheme = true
      try {
        theme.setTheme(wanted)
        applyRetryCount = 0
      } catch (error) {
        console.warn('[chuanban-theme] 无法切换到主题 ' + wanted, error)
        // 热重载时旧实例的皮肤可能稍晚才注销，等 register 重试完成后再补一次，避免首屏停在原生主题
        if (applyRetryCount < 3 && !applyRetryTimer) {
          applyRetryCount += 1
          applyRetryTimer = setTimeout(() => {
            applyRetryTimer = 0
            applySkin()
          }, 180)
        }
      } finally {
        callingSetTheme = false
      }
    }
    emit()
    syncDom()
  }

  /** 外部（Host 设置回灌）把偏好冲回内置值时，排队重新应用目标皮肤 */
  const queueReassert = () => {
    if (reassertQueued) return
    reassertQueued = true
    queueMicrotask(() => {
      reassertQueued = false
      const wanted = desiredPreference(resolveTargetId())
      if (theme.getTheme().preference !== wanted) applySkin()
      else {
        emit()
        syncDom()
      }
    })
  }

  /* ── Token 统计（本机用量）数据源：GET /chuanban-api/usage ───────── */

  let analytics = { status: 'idle', report: null, error: '', fetchedAt: 0 }
  let analyticsSnap = { ...analytics }
  const analyticsListeners = new Set()
  let analyticsInflight = null

  const emitAnalytics = () => {
    analyticsSnap = { ...analytics }
    for (const l of analyticsListeners) {
      try { l() } catch { /* ignore */ }
    }
  }

  const loadAnalytics = (force) => {
    if (analyticsInflight) return analyticsInflight
    analytics = { ...analytics, status: analytics.report ? 'refreshing' : 'loading', error: '' }
    emitAnalytics()
    analyticsInflight = (async () => {
      try {
        const res = await fetch(API_BASE + '/usage' + (force ? '?refresh=1' : ''), {
          credentials: 'same-origin',
          headers: { accept: 'application/json' },
        })
        if (!res.ok) throw new Error('HTTP ' + res.status)
        const data = await res.json()
        if (!data || data.ok === false) throw new Error((data && data.error) || '接口返回异常')
        analytics = { status: 'ready', report: data, error: '', fetchedAt: Date.now() }
      } catch (error) {
        analytics = {
          ...analytics,
          status: analytics.report ? 'ready' : 'error',
          error: String((error && error.message) || error),
        }
      } finally {
        analyticsInflight = null
        emitAnalytics()
      }
      return analyticsSnap
    })()
    return analyticsInflight
  }

  const ensureAnalytics = (maxAge) => {
    if (analyticsInflight) return
    const age = Date.now() - analytics.fetchedAt
    if (analytics.status === 'idle' || analytics.status === 'error' || age > maxAge) loadAnalytics(false)
  }

  /* ── 配额数据源：ctx.remote.account.getBalance（DeepSeek 账号余额） ─ */

  const loadQuotaMeta = () => {
    try {
      const raw = JSON.parse(globalThis.localStorage?.getItem(QUOTA_META_KEY) || '{}')
      return raw && typeof raw === 'object' ? raw : {}
    } catch {
      return {}
    }
  }
  let quotaMeta = loadQuotaMeta()
  const saveQuotaMeta = () => {
    try {
      globalThis.localStorage?.setItem(QUOTA_META_KEY, JSON.stringify(quotaMeta))
    } catch { /* ignore */ }
  }

  let balance = { status: 'idle', wallets: [], bonus: [], at: 0, error: '', peaks: quotaMeta.peaks || {} }
  let balanceSnap = { ...balance }
  const balanceListeners = new Set()
  let balanceInflight = null

  const emitBalance = () => {
    balanceSnap = { ...balance }
    for (const l of balanceListeners) {
      try { l() } catch { /* ignore */ }
    }
  }

  const refreshBalance = () => {
    if (balanceInflight) return balanceInflight
    // 注意：ctx.remote 是 Cordis 的子服务命名空间，访问 remote.account 需要 inject 声明 'remote.account'，
    // 否则会抛 "cannot get property remote.account without inject"；这里同时包一层 try/catch 做降级。
    let account = null
    try {
      const remote = safeGet('remote')
      account = remote && remote.account && typeof remote.account.getBalance === 'function' ? remote.account : null
    } catch {
      account = null
    }
    if (!account) {
      balance = { ...balance, status: 'unavailable', error: '账号服务不可用' }
      emitBalance()
      return Promise.resolve(balanceSnap)
    }
    balance = { ...balance, status: 'loading', error: '' }
    emitBalance()
    balanceInflight = (async () => {
      try {
        const locale = (typeof navigator !== 'undefined' && navigator.language) || 'zh-CN'
        let meta = { version: '0.0.0', locale, timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60 }
        try {
          const accountUi = safeGet('accountUi')
          if (accountUi && typeof accountUi.clientMetadata === 'function') {
            const m = accountUi.clientMetadata(locale)
            if (m && typeof m === 'object') meta = { ...meta, ...m }
          }
        } catch { /* 使用默认元信息 */ }
        const raw = await account.getBalance(meta)
        // remote 方法返回 Result 包装 { ok, value }（与官方 settings-account 的 result.value 用法一致）
        let res = raw
        if (raw && typeof raw === 'object' && typeof raw.ok === 'boolean') {
          res = raw.ok ? raw.value : { status: 'failed' }
        }
        if (res === null || res === undefined) {
          balance = { ...balance, status: 'signed-out', wallets: [], bonus: [], error: '' }
        } else if (res.status === 'ready') {
          const wallets = Array.isArray(res.value) ? res.value : []
          const bonus = Array.isArray(res.bonusWallets) ? res.bonusWallets : []
          const peaks = { ...(quotaMeta.peaks || {}) }
          for (const w of wallets) {
            const cur = w.currency || 'CNY'
            const v = Number(w.balance) || 0
            if (!(peaks[cur] >= v)) peaks[cur] = v
          }
          quotaMeta = { ...quotaMeta, peaks }
          saveQuotaMeta()
          balance = { ...balance, status: 'ready', wallets, bonus, at: Date.now(), error: '', peaks }
        } else {
          balance = { ...balance, status: 'failed', error: String((res && (res.reason || res.error)) || '余额查询失败'), at: Date.now() }
        }
      } catch (error) {
        balance = { ...balance, status: 'failed', error: String((error && error.message) || error) }
      } finally {
        balanceInflight = null
        emitBalance()
      }
      return balanceSnap
    })()
    return balanceInflight
  }

  const ensureBalance = (maxAge) => {
    if (balanceInflight) return
    const age = Date.now() - balance.at
    if (balance.status === 'idle' || (balance.status !== 'unavailable' && age > maxAge)) refreshBalance()
  }

  /* ── 按消耗自动刷新（设置项 quotaAuto 开启时轮询本机用量 + 余额） ── */
  let quotaTimer = null
  const syncQuotaAuto = () => {
    const on = !!state.quotaCard && !!state.quotaAuto
    if (on && !quotaTimer) {
      quotaTimer = setInterval(() => {
        refreshBalance()
        loadAnalytics(true)
      }, 60000)
    } else if (!on && quotaTimer) {
      clearInterval(quotaTimer)
      quotaTimer = null
    }
  }

  const commit = () => {
    state = normalizeState(state)
    saveState(state)
    applySkin()
    syncQuotaAuto()
  }

  // 1) 注入样式表（面板 + 配额卡片 + 统计页 + 排版 + 打磨），随插件生命周期移除
  ctx.effect(() => {
    if (typeof document === 'undefined') return
    let style = document.getElementById(STYLE_ID)
    if (!style) {
      style = document.createElement('style')
      style.id = STYLE_ID
      document.head.append(style)
    }
    style.textContent = FULL_CSS
    return () => {
      style.remove()
    }
  }, 'chuanban-theme: patch stylesheet')

  // 2) 注册 8 套皮肤（ctx.theme.register 返回 disposer）
  ctx.effect(() => {
    const disposers = []
    let disposed = false
    const register = (t) => theme.register({
      id: t.id,
      colorScheme: t.colorScheme,
      tokens: t.tokens,
    })
    for (const t of THEMES) {
      try {
        disposers.push(register(t))
      } catch (error) {
        // 热重载时上一实例的 effect 清理可能晚于本实例注册：稍后重试一次，避免皮肤丢失
        let retried = null
        const timer = setTimeout(() => {
          if (disposed) return
          try {
            retried = register(t)
          } catch (error2) {
            console.warn('[chuanban-theme] 跳过已存在的主题 ' + t.id, error2)
          }
        }, 120)
        disposers.push(() => {
          clearTimeout(timer)
          if (retried) {
            try { retried() } catch { /* 已释放 */ }
          }
        })
      }
    }
    return () => {
      disposed = true
      for (const dispose of disposers.reverse()) {
        try {
          dispose()
        } catch {
          /* 已释放 */
        }
      }
    }
  }, 'chuanban-theme: register skins')

  // 3) 主题变化（含原生 Appearance 行切换、系统配色变化、面板切换、Host 设置回灌）→ 同步 DOM 与面板状态
  ctx.on('theme/change', () => {
    emit()
    syncDom()
    if (!callingSetTheme) {
      const wanted = desiredPreference(resolveTargetId())
      if (theme.getTheme().preference !== wanted) queueReassert()
    }
  })

  // 4) 跟随系统：OS 浅/深切换时重选槽位皮肤（dsh 自己的 system 监听只在内置偏好 system 时生效）
  ctx.effect(() => {
    if (!media) return
    const onChange = () => {
      if (state.auto) applySkin()
      else emit()
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, 'chuanban-theme: prefers-color-scheme listener')

  // 5) 首次应用（等所有皮肤注册完再 setTheme）
  emit()
  applySkin()
  syncQuotaAuto()

  // 6) 插件卸载时：若当前仍是我们注册的皮肤，恢复到进入前的内置偏好，避免指针悬空
  ctx.effect(() => () => {
    if (quotaTimer) {
      clearInterval(quotaTimer)
      quotaTimer = null
    }
    if (applyRetryTimer) {
      clearTimeout(applyRetryTimer)
      applyRetryTimer = 0
    }
    try {
      if (isOurId(theme.getTheme().preference)) theme.setTheme(initialPreference)
    } catch {
      /* ui-theme 可能已先一步卸载 */
    }
    body.removeAttribute(ATTR_SKIN)
    body.removeAttribute(ATTR_TYPO)
    body.removeAttribute(ATTR_POLISH)
    body.removeAttribute(ATTR_GLASS)
  }, 'chuanban-theme: restore on dispose')

  // 7) 设置 → 通用 → 皮肤主题 面板
  const openStatsPanel = () => {
    try {
      const layout = safeGet('layout')
      if (layout && typeof layout.selectPanel === 'function') {
        layout.selectPanel(PANEL_ID)
        // 入口按钮位于设置弹窗内：切完主面板后发送 Esc 关掉弹窗（Radix Dialog 监听 keydown Escape）
        if (typeof document !== 'undefined' && document.querySelector('.cb-chip')) {
          const target = document.activeElement || document.body
          target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }))
        }
        return
      }
      console.warn('[chuanban-theme] layout.selectPanel 不可用')
    } catch (error) {
      console.warn('[chuanban-theme] 无法打开 Token 统计面板', error)
    }
  }
  void openStatsPanel

  const face = {
    react: React,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    getSnapshot: () => view,
    select: (id) => {
      const t = byId.get(id)
      if (!t) return
      if (state.auto) {
        // 点选任意皮肤都立即生效：写入对应槽位；若与当前系统深浅不一致，则退出跟随系统以便直接预览
        if (t.colorScheme === 'light') state = { ...state, light: id }
        else state = { ...state, dark: id }
        state = { ...state, active: id }
        if (resolveTargetId() !== id) state = { ...state, auto: false }
      } else {
        state = { ...state, active: id }
      }
      commit()
    },
    setAuto: (auto) => {
      const resolved = resolveTargetId()
      state = { ...state, auto: !!auto, active: resolved }
      commit()
    },
    setTypography: (value) => {
      state = { ...state, typography: !!value }
      commit()
    },
    setPolish: (value) => {
      state = { ...state, polish: !!value }
      commit()
    },
    setGlass: (value) => {
      state = { ...state, glass: !!value }
      commit()
    },
    setQuota: (patch) => {
      state = { ...state, ...(patch && typeof patch === 'object' ? patch : {}) }
      commit()
    },
    openStats: () => openStatsPanel(),
    reset: () => {
      // 还原 dsh 原生主题：固定为内置偏好（不再跟随系统/皮肤）
      state = { ...state, auto: false, active: null }
      saveState(state)
      applySkin()
    },
  }

  ctx.slots.inject(SLOT_NAME, () =>
    ctx.slots.register(
      {
        name: SLOT_NAME,
        id: SLOT_ID,
        order: 12,
        inject: () => face,
      },
      ChuanbanPanel,
    ),
  )

  // 8) 左下角「配额卡片」（sidebar.footer.action，位于账号/设置区上方）
  const quotaFace = {
    react: React,
    theme: { subscribe: (l) => { listeners.add(l); return () => listeners.delete(l) }, getSnapshot: () => view },
    analytics: { subscribe: (l) => { analyticsListeners.add(l); return () => analyticsListeners.delete(l) }, getSnapshot: () => analyticsSnap },
    balance: { subscribe: (l) => { balanceListeners.add(l); return () => balanceListeners.delete(l) }, getSnapshot: () => balanceSnap },
    onMount: () => {
      ensureAnalytics(30000)
      ensureBalance(30000)
    },
    onUnmount: () => {},
    onVisible: () => {
      ensureAnalytics(20000)
      ensureBalance(20000)
    },
    onHoverRefresh: () => {
      if (Date.now() - analytics.fetchedAt > 20000) loadAnalytics(false)
      if (Date.now() - balance.at > 20000) refreshBalance()
    },
    onRefresh: () => {
      loadAnalytics(true)
      refreshBalance()
    },
    openStats: () => openStatsPanel(),
  }

  ctx.slots.inject('sidebar.footer.action', () =>
    ctx.slots.register(
      {
        name: 'sidebar.footer.action',
        id: 'chuanban-quota',
        order: 30,
        inject: () => quotaFace,
      },
      QuotaCard,
    ),
  )

  // 9) 侧栏「Token 统计」入口 + 整页视图
  const statsFace = {
    react: React,
    theme: { subscribe: (l) => { listeners.add(l); return () => listeners.delete(l) }, getSnapshot: () => view },
    analytics: { subscribe: (l) => { analyticsListeners.add(l); return () => analyticsListeners.delete(l) }, getSnapshot: () => analyticsSnap },
    onMount: () => {
      ensureAnalytics(5000)
    },
    refresh: () => loadAnalytics(true),
    openSession: (id) => {
      try {
        const ws = safeGet('uiWorkspace')
        if (ws && typeof ws.openSession === 'function') {
          ws.openSession(id)
          return
        }
        console.warn('[chuanban-theme] uiWorkspace.openSession 不可用')
      } catch (error) {
        console.warn('[chuanban-theme] 无法打开会话 ' + id, error)
      }
    },
  }

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 30,
        label: () => 'Token 统计',
      },
      StatsIcon,
    ),
  )

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        inject: () => statsFace,
      },
      ChuanbanStatsPage,
    ),
  )
}

exports.NAME = 'chuanban-theme-patch'
exports.PANEL_ID = PANEL_ID
exports.THEMES = THEMES
exports.apply = apply
// layout：打开/切换「Token 统计」整页面板；remote + remote.account：读取 DeepSeek 账号余额作为配额
exports.inject = ['theme', 'slots', 'layout', 'remote', 'remote.account']
return module.exports}})
