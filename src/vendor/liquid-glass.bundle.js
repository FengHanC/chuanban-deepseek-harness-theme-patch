/*! Liquid Glass UI subset — MIT License — https://github.com/bilalgursen/liquid-glass (commit 38ed8b9b2792e80cc6878230f395318a9c1d4d61). Generated file, see src/vendor/liquid-glass/NOTICE.md. */
var{defineProperty:Z7,getOwnPropertyNames:l8,getOwnPropertyDescriptor:s8}=Object,o8=Object.prototype.hasOwnProperty;function a8($){return this[$]}var t8=($)=>{var J=(y7??=new WeakMap).get($),K;if(J)return J;if(J=Z7({},"__esModule",{value:!0}),$&&typeof $==="object"||typeof $==="function"){for(var j of l8($))if(!o8.call(J,j))Z7(J,j,{get:a8.bind($,j),enumerable:!(K=s8($,j))||K.enumerable})}return y7.set($,J),J},y7;var e8=($)=>$;function J9($,J){this[$]=e8.bind(null,J)}var $9=($,J)=>{for(var K in J)Z7($,K,{get:J[K],enumerable:!0,configurable:!0,set:J9.bind(J,K)})};var z$={};$9(z$,{sweepPage:()=>i8,sweepFrom:()=>n8,SWEEP_CSS:()=>O7,SWEEP:()=>Q7,GlassSurfaceProvider:()=>j8,GlassStyles:()=>I7,GlassLayer:()=>I8,GLASS_CSS:()=>C8,DEFAULT_SURFACE:()=>K8});module.exports=t8(z$);var k0=require("react");var Q9=["TopLeft","TopRight","BottomRight","BottomLeft"];function w7($,J,K){let j=$.borderRadius;if(j&&!j.includes("%")&&!j.includes(" ")&&!j.includes("/"))return Math.min(parseFloat(j)||0,J/2,K/2);let Z=$.borderTopLeftRadius;if(!Z.includes("%")&&!Z.includes(" ")&&Z===$.borderTopRightRadius&&Z===$.borderBottomRightRadius&&Z===$.borderBottomLeftRadius)return Math.min(parseFloat(Z)||0,J/2,K/2);return Q9.map((Y)=>{let[F="0",V=F]=$[`border${Y}Radius`].split(" ");return{x:Math.max(0,c4(F,J)),y:Math.max(0,c4(V,K))}})}var c7=($)=>typeof $==="number"?$>0:$.some((J)=>J.x>0&&J.y>0),Z9=($,J)=>typeof $==="number"?Math.max(0,$-J):$.map((K)=>({x:Math.max(0,K.x-J),y:Math.max(0,K.y-J)})),j5=($)=>!!$&&$!=="transparent"&&!/rgba\(.*,\s*0\)$/.test($)&&!/\/\s*0\)$/.test($);function T4($,J){let K=[],j=0,Z=0;for(let Y=0;Y<$.length;Y++){let F=$[Y];if(F==="(")j++;else if(F===")")j--;else if(F===J&&j===0)K.push($.slice(Z,Y)),Z=Y+1}return K.push($.slice(Z)),K.map((Y)=>Y.trim()).filter(Boolean)}var c4=($,J)=>$.endsWith("%")?J*parseFloat($)/100:parseFloat($)||0;function Z5($,J){if(!$)return J/2;let K=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec($);if(K)return J*Number(K[1])/100+(K[2]==="-"?-1:1)*Number(K[3]);if(/^-?[\d.]/.test($))return c4($,J);return $==="left"||$==="top"?0:$==="right"||$==="bottom"?J:J/2}function V7($,J,K){let[j,Z,Y,F]=T4($," ");if(F)return[j==="right"?J-Z5(Z,J):Z5(Z,J),Y==="bottom"?K-Z5(F,K):Z5(F,K)];if(j==="top"||j==="bottom"||Z==="left"||Z==="right")[j,Z]=[Z,j];return[Z5(j,J),Z5(Z,K)]}var v7=new WeakMap;function q5($,J=""){let K=v7.get($);if(K&&K.key===J)return K.ok;let j=!1;try{let Z=document.createElement("canvas");Z.width=Z.height=1;let Y=Z.getContext("2d",{willReadFrequently:!0});if(Y)Y.drawImage($,0,0,1,1),Y.getImageData(0,0,1,1),j=!0}catch{}return v7.set($,{key:J,ok:j}),j}var K7=new WeakMap;function Y7($,J){if($.complete)return $.naturalWidth>0;if(!J)return!1;let K=K7.get($);if(!K){let j=K=new Set;K7.set($,j),$.addEventListener("load",()=>{K7.delete($),j.forEach((Z)=>Z())},{once:!0})}return K.add(J),!1}var K9=($)=>{try{let J=new URL($,location.href);return J.protocol==="data:"||J.protocol==="blob:"||J.origin===location.origin}catch{return!1}},c5=new Map;function d7($){let J=c5.get($);if(!J){if(c5.size>200)c5.clear();if(J=new Image,!K9($))J.crossOrigin="anonymous";J.decoding="async",J.src=$,c5.set($,J)}return J}function u7($,J,K,j,Z,Y,F){let V=F.objectFit,B=Z.w,X=Z.h;if(V!=="fill"){let G=Math.min(Z.w/K,Z.h/j),T=V==="cover"?Math.max(Z.w/K,Z.h/j):V==="none"?1:V==="scale-down"?Math.min(1,G):G;B=K*T,X=j*T}let[U,N]=V7(F.objectPosition,Z.w-B,Z.h-X),I=c7(Y)||B>Z.w+0.5||X>Z.h+0.5;if(I)$.save(),$.beginPath(),$.roundRect(Z.x,Z.y,Z.w,Z.h,Y),$.clip();if($.drawImage(J,Z.x+U,Z.y+N,B,X),I)$.restore()}var b7=new WeakMap,x7=!1;function q9($,J,K,j,Z,Y){if(x7)return;let F=`${K}|${Y}|${Math.round(j.w)}x${Math.round(j.h)}`,V=b7.get(J);if(!V||V.key!==F){let B=J.cloneNode(!0),X=[J,...J.querySelectorAll("*")],U=[B,...B.querySelectorAll("*")];X.forEach((I,G)=>{let T=getComputedStyle(I),y=U[G];y.removeAttribute("class"),y.style.fill=T.fill,y.style.stroke=T.stroke,y.style.animation="none"}),B.setAttribute("xmlns","http://www.w3.org/2000/svg"),B.setAttribute("width",String(j.w)),B.setAttribute("height",String(j.h)),B.style.color=K;let N=new Image;N.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(B))}`,V={key:F,image:N},b7.set(J,V)}if(!Y7(V.image,Z))return;if(q5(V.image))$.drawImage(V.image,j.x,j.y,j.w,j.h);else x7=!0}function f7($,J){let K=[];for(let j of $){let Z=T4(j," "),Y=[];while(Z.length&&/^-?[\d.]+(%|px)$/.test(Z[Z.length-1]))Y.unshift(Z.pop());if(!Z.length)continue;let F=Z.join(" ").replace(/currentcolor/gi,J);if(!Y.length)K.push({color:F,at:null,px:!1});for(let V of Y)K.push({color:F,at:parseFloat(V),px:V.endsWith("px")})}return K.length>1?K:null}function i7($,J){let K=/^url\((['"]?)(.*)\1\)$/.exec($);if(K)return{kind:"url",src:K[2]};let j=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec($);if(!j)return null;let Z=!!j[1],Y=T4(j[3],","),F=Y[0]??"",V=F.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),B=V===""&&F!=="";if(j[2]==="linear"){let T=Math.PI,y="",E=B;if(/^to\s/.test(V)){let p=/top/.test(V)?"t":/bottom/.test(V)?"b":"",_=/left/.test(V)?"l":/right/.test(V)?"r":"";if(p&&_)y=p+_;else T={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||_]??Math.PI;E=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(V)){let p=parseFloat(V);T=V.endsWith("turn")?p*Math.PI*2:V.endsWith("grad")?p*Math.PI/200:V.endsWith("rad")?p:p*Math.PI/180,E=!0}let r=f7(E?Y.slice(1):Y,J);return r&&{kind:"linear",repeating:Z,stops:r,angle:T,corner:y}}let X=B||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(V),[U="",N="center"]=X?V.split(/\s*\bat\s+/):[],I=U.match(/-?[\d.]+(px|%)/g)??[],G=f7(X?Y.slice(1):Y,J);return G&&{kind:"radial",repeating:Z,stops:G,circle:/circle/.test(U)||I.length===1,extent:/(closest|farthest)-(side|corner)/.exec(U)?.[0]??"farthest-corner",size:I,at:N}}var d5=new Map;function j9($){let J=$.backgroundImage,K=/currentcolor/i.test(J)?`${J}|${$.color}`:J,j=d5.get(K);if(!j){if(d5.size>300)d5.clear();j=T4(J,",").map((Z)=>i7(Z,$.color)),d5.set(K,j)}return j}function h7($){let J=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec($);if(J)return`rgba(${J[1]}, ${J[2]}, ${J[3]}, 0)`;let K=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec($);return K?`${K[1]} / 0)`:$}function m7($,J,K,j=1){let Z=$.map((U)=>U.at===null?null:U.px?U.at/Math.max(J,0.000001):U.at/100);if(Z[0]===null)Z[0]=0;if(Z[Z.length-1]===null)Z[Z.length-1]=1;for(let U=1;U<Z.length;U++){if(Z[U]===null){let N=U;while(Z[N]===null)N++;let I=Z[U-1],G=Math.max(Z[N],I);for(let T=U;T<N;T++)Z[T]=I+(G-I)*(T-U+1)/(N-U+1)}Z[U]=Math.max(Z[U],Z[U-1])}let Y=[];$.forEach((U,N)=>{let I=Z[N],G=$[N-1],T=$[N+1],y=!j5(U.color),E=y&&!!G&&j5(G.color),r=y&&!!T&&j5(T.color);if(E)Y.push([I,h7(G.color)]);if(r)Y.push([I,h7(T.color)]);if(!E&&!r)Y.push([I,U.color])});let F=Y[0][0],V=Y[Y.length-1][0],B=V-F;if(K&&B>0.0001){let U=Math.floor(-F/B),N=Math.ceil((j-F)/B)-U;if(N>200)return null;let I=Y;Y=[];for(let G=U;G<U+N;G++)for(let[T,y]of I)Y.push([T+G*B,y]);F+=U*B,V=F+N*B}let X=Math.max(V-F,0.02/Math.max(J,0.000001));return{from:F,to:F+X,stops:Y.map(([U,N])=>[Math.min(1,Math.max(0,(U-F)/X)),N])}}function n7($,J,K,j){if(J.kind==="linear"){let T=J.angle;if(J.corner){let w=Math.atan2(j,K);T={tr:w,br:Math.PI-w,bl:Math.PI+w,tl:-w}[J.corner]??w}let y=Math.sin(T),E=Math.cos(T),r=Math.abs(K*y)+Math.abs(j*E),p=m7(J.stops,r,J.repeating);if(!p)return;let _=(w)=>K/2+y*r*(w-0.5),z=(w)=>j/2-E*r*(w-0.5),v=$.createLinearGradient(_(p.from),z(p.from),_(p.to),z(p.to));for(let[w,i]of p.stops)v.addColorStop(w,i);$.fillStyle=v,$.fillRect(0,0,K,j);return}let[Z,Y]=V7(J.at,K,j),F=[Math.abs(Z),Math.abs(K-Z)],V=[Math.abs(Y),Math.abs(j-Y)],B=J.extent.startsWith("closest")?Math.min:Math.max,X=B(...F),U=B(...V);if(J.size.length)X=c4(J.size[0],K),U=J.size[1]?c4(J.size[1],j):X;else if(J.circle)X=U=J.extent.endsWith("corner")?Math.hypot(X,U):B(X,U);else if(J.extent.endsWith("corner"))X*=Math.SQRT2,U*=Math.SQRT2;if(X<0.01||U<0.01)return;let N=m7(J.stops,X,J.repeating,Math.hypot(Math.max(...F)/X,Math.max(...V)/U));if(!N)return;let I=Math.max(0,X*N.from),G=$.createRadialGradient(0,0,I,0,0,Math.max(X*N.to,I+0.001));for(let[T,y]of N.stops)G.addColorStop(T,y);$.save(),$.translate(Z,Y),$.scale(1,U/X),$.fillStyle=G,$.fillRect(-Z,-Y*X/U,K,j*X/U),$.restore()}function V9($,J,K,j,Z){let Y=j9(J),F=T4(J.backgroundSize,","),V=T4(J.backgroundPosition,","),B=T4(J.backgroundRepeat,",");for(let X=Y.length-1;X>=0;X--){let U=Y[X];if(!U)continue;let N=null,I=K.w,G=K.h;if(U.kind==="url"){if(N=d7(U.src),!Y7(N,Z)||!q5(N))continue;I=N.naturalWidth,G=N.naturalHeight}let T=F[X%F.length]??"auto";if(T==="cover"||T==="contain"){let BJ=(T==="cover"?Math.max:Math.min)(K.w/I,K.h/G);I*=BJ,G*=BJ}else{let[BJ="auto",_J="auto"]=T4(T," "),TJ=I/G;if(BJ!=="auto")I=c4(BJ,K.w);if(_J!=="auto")G=c4(_J,K.h);if(N&&BJ!=="auto"&&_J==="auto")G=I/TJ;if(N&&BJ==="auto"&&_J!=="auto")I=G*TJ}if(!(I>=0.5&&G>=0.5))continue;let[y,E]=V7(V[X%V.length]??"0% 0%",K.w-I,K.h-G),r=B[X%B.length]??"repeat",[p,_=p]=r.split(" "),z=r!=="repeat-y"&&p!=="no-repeat",v=r!=="repeat-x"&&_!=="no-repeat",w=K.x+y,i=K.y+E,d=z?Math.floor((j.x-w)/I):0,a=z?Math.floor((j.x+j.w-w-0.01)/I):0,$J=v?Math.floor((j.y-i)/G):0,WJ=v?Math.floor((j.y+j.h-i-0.01)/G):0;if((a-d+1)*(WJ-$J+1)>400)continue;try{for(let BJ=$J;BJ<=WJ;BJ++)for(let _J=d;_J<=a;_J++){if($.save(),$.translate(w+_J*I,i+BJ*G),N)$.drawImage(N,0,0,I,G);else n7($,U,I,G);$.restore()}}catch{$.restore()}}}function Y9($,J,K,j,Z,Y,F,V){let B=J.textContent??"",X=B.replace(/\s+/g," ").trim();if(!X)return;V.selectNodeContents(J);let U=[...V.getClientRects()].filter((_)=>_.width>0.5);if(!U.some(F))return;let N=K.textTransform;if(N==="uppercase")X=X.toLocaleUpperCase(Y);else if(N==="lowercase")X=X.toLocaleLowerCase(Y);else if(N==="capitalize")X=X.replace(/(^|\s)(\S)/g,(_,z,v)=>z+v.toUpperCase());let I=K.direction==="rtl";if($.font=`${K.fontStyle} ${K.fontWeight} ${K.fontSize} ${K.fontFamily}`,"letterSpacing"in $)$.letterSpacing=K.letterSpacing==="normal"?"0px":K.letterSpacing;$.direction=I?"rtl":"ltr",$.textAlign="left",$.fillStyle=K.color,$.textBaseline="alphabetic";let G=$.measureText("Hgİş"),T=G.fontBoundingBoxAscent,y=G.fontBoundingBoxDescent,E=$.measureText(" ").width,r=X.split(" "),p=0;return U.forEach((_,z)=>{let v="";if(z===U.length-1)v=r.slice(p).join(" ");else while(p<r.length){let d=v?`${v} ${r[p]}`:r[p];if(v&&$.measureText(d).width>_.width+1)break;v=d,p++}if(!v||!F(_))return;let w=z===0&&!I&&/^\s/.test(B)&&_.width-$.measureText(v).width>E*0.5?E:0,i=_.top-Z+(_.height-(T+y))/2+T;$.fillText(v,_.left-j+w,i)}),U}var L4;function B9($,J,K,j){let Z=$.getTransform(),Y=Z.a,F=Z.d,V=Math.max(0,Math.floor(J.x*Y+Z.e)),B=Math.max(0,Math.floor(J.y*F+Z.f)),X=Math.min($.canvas.width,Math.ceil((J.x+J.w)*Y+Z.e))-V,U=Math.min($.canvas.height,Math.ceil((J.y+J.h)*F+Z.f))-B;if(X<1||U<1)return;let N=Math.ceil(j*Y*3);L4??=document.createElement("canvas"),L4.width=X+2*N,L4.height=U+2*N;let I=L4.getContext("2d");if(!I)return;I.imageSmoothingEnabled=!1,I.drawImage($.canvas,V,B,X,U,N,N,X,U),I.drawImage(L4,N,N,1,U,0,N,N,U),I.drawImage(L4,N+X-1,N,1,U,N+X,N,N,U),I.drawImage(L4,0,N,X+2*N,1,0,0,X+2*N,N),I.drawImage(L4,0,N+U-1,X+2*N,1,0,N+U,X+2*N,N),$.save(),$.beginPath(),$.roundRect(J.x,J.y,J.w,J.h,K),$.clip(),$.setTransform(1,0,0,1,0,0),$.globalAlpha=1,$.clearRect(V,B,X,U),$.filter=`blur(${j*Y}px)`,$.drawImage(L4,V-N,B-N),$.restore()}function M9($,J){let K=$.maskImage||$.webkitMaskImage;if(!K||K==="none"||!K.includes("gradient("))return null;if(T4(K,",").length!==1)return null;let j=$.maskSize||"auto",Z=$.maskPosition||"0% 0%";if(j!=="auto"&&j!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(Z))return null;let F=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(K)?J.w:J.h,V=K.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(X,U,N,I)=>`${F*Number(U)/100+(N==="-"?-1:1)*Number(I)}px`);if(V.includes("calc("))return null;let B=i7(V,$.color);return B&&B.kind!=="url"?B:null}var X9=[],q7=0;function U9($,J,K,j){let Z=$.getTransform(),Y=Math.max(0,Math.floor(J.x*Z.a+Z.e)),F=Math.max(0,Math.floor(J.y*Z.d+Z.f)),V=Math.min($.canvas.width,Math.ceil((J.x+J.w)*Z.a+Z.e))-Y,B=Math.min($.canvas.height,Math.ceil((J.y+J.h)*Z.d+Z.f))-F;if(V<1||B<1)return;let X=X9[q7]??=[document.createElement("canvas"),document.createElement("canvas")],U=X.map((G)=>{return G.width=V,G.height=B,G.getContext("2d")}),[N,I]=U;if(!N||!I)return void j();N.drawImage($.canvas,Y,F,V,B,0,0,V,B),$.save(),$.beginPath(),$.rect(J.x,J.y,J.w,J.h),$.clip(),q7++;try{j()}finally{q7--,$.restore()}I.drawImage($.canvas,Y,F,V,B,0,0,V,B);try{for(let[G,T]of[[N,"destination-out"],[I,"destination-in"]])G.globalCompositeOperation=T,G.setTransform(Z.a,0,0,Z.d,Z.e-Y+J.x*Z.a,Z.f-F+J.y*Z.d),n7(G,K,J.w,J.h),G.setTransform(1,0,0,1,0,0),G.globalCompositeOperation="source-over"}catch{return}$.save(),$.setTransform(1,0,0,1,0,0),$.globalAlpha=1,$.filter="none",$.clearRect(Y,F,V,B),$.drawImage(X[0],Y,F),$.globalCompositeOperation="lighter",$.drawImage(X[1],Y,F),$.restore()}function F9($,J){let K=$.position!=="static",j=(K||J)&&$.zIndex!=="auto"?parseInt($.zIndex,10)||0:0;if(j)return[j<0?0:3,j];return[K||$.opacity!=="1"||$.transform!=="none"||$.filter!=="none"||$.isolation==="isolate"||($.backdropFilter||"none")!=="none"?2:1,0]}function _9($,J){if(!$||$==="none")return null;let K=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec($);if(K){let y=new Path2D;return y.addPath(new Path2D(K[1]),new DOMMatrix().translate(J.x,J.y)),y}let j=/^inset\((.*)\)$/s.exec($);if(!j)return null;let[Z,Y=""]=j[1].split(/\s+round\s+/),F=(y,E)=>y.endsWith("%")?parseFloat(y)/100*E:parseFloat(y)||0,V=Z.trim().split(/\s+/),B=F(V[0],J.h),X=F(V[1]??V[0],J.w),U=F(V[2]??V[0],J.h),N=F(V[3]??V[1]??V[0],J.w),I=Math.max(0,J.w-N-X),G=Math.max(0,J.h-B-U),T=new Path2D;return T.roundRect(J.x+N,J.y+B,I,G,Math.min(Y?F(Y.trim().split(/\s+/)[0],Math.min(I,G)):0,I/2,G/2)),T}var D9=["Top","Right","Bottom","Left"],K5=($,J)=>[2*$[0]-J[0],2*$[1]-J[1]],g7=($)=>$.width<=0||$.height<=0||$.width<=1&&$.height<=1,j7;function z9($){if(j7?.of===$)return j7.is;let J;try{J=Intl.getCanonicalLocales($)[0]}catch{}return j7={of:$,is:J},J}var p7=4;function d4($,J,K){let{origin:j,region:Z,pinnedIn:Y,skip:F,onStale:V,cacheKey:B=document.documentElement.className,found:X}=K,U=j.left,N=j.top,I=[],G=(_)=>!Z||_.right>Z.left&&_.left<Z.right&&_.bottom>Z.top&&_.top<Z.bottom,T=z9(document.documentElement.lang),y=document.createRange(),E=(_,z,v=!1,w=getComputedStyle(_),i)=>{if(F?.(_))return;let d=w.display;if(d==="none"||w.visibility==="hidden")return;let a=z*Number(w.opacity);if(a<0.01)return;let $J=v||_===J?"":w.position;if($J==="fixed"||$J==="sticky"){I.push({element:_,opacity:z}),X?.pinned.push(_);return}let WJ=()=>{let t=/flex|grid/.test(d),s=[];if(w.contentVisibility==="hidden")return;let QJ=_ instanceof HTMLDetailsElement&&!_.open?_.querySelector(":scope > summary"):void 0;for(let ZJ of _.childNodes){if(QJ!==void 0&&ZJ!==QJ)continue;if(!(ZJ instanceof Element)){s.push({node:ZJ,childStyle:null,layer:1,z:0});continue}let jJ=getComputedStyle(ZJ),VJ,yJ=jJ.position;if(yJ!=="fixed"&&yJ!=="sticky"&&jJ.display!=="contents"){if(VJ=ZJ.getBoundingClientRect(),g7(VJ)||!G(VJ))continue}let[YJ,h]=F9(jJ,t);s.push({node:ZJ,childStyle:jJ,layer:YJ,z:h,rect:VJ})}s.sort((ZJ,jJ)=>ZJ.layer-jJ.layer||ZJ.z-jJ.z);for(let{node:ZJ,childStyle:jJ,rect:VJ}of s)if(jJ)E(ZJ,a,!1,jJ,VJ);else if(ZJ.nodeType===Node.TEXT_NODE){$.globalAlpha=a;let yJ=Y9($,ZJ,w,U,N,T,G,y),YJ=X?.within;if(YJ&&!X.text&&yJ&&j5(w.color))X.text=yJ.some((h)=>Math.min(h.right,YJ.right)-Math.max(h.left,YJ.left)>p7&&Math.min(h.bottom,YJ.bottom)-Math.max(h.top,YJ.top)>p7)}};if(d==="contents"){WJ();return}let BJ=i??_.getBoundingClientRect();if(g7(BJ)||!G(BJ))return;if(X){if(v)X.touched=!0;else if(!X.loose){let t=_.style;X.loose=w.animationName!=="none"||w.backgroundImage!=="none"&&w.backgroundAttachment.includes("fixed")||!!t&&!!(t.transform||t.translate||t.rotate||t.scale)}}let _J={x:BJ.left-U,y:BJ.top-N,w:BJ.width,h:BJ.height},TJ=_9(w.clipPath,_J);if(TJ)$.save(),$.clip(TJ);try{let t=M9(w,_J);if(t)U9($,_J,t,()=>p(_,w,BJ,_J,a,WJ,d==="inline"));else p(_,w,BJ,_J,a,WJ,d==="inline")}finally{if(TJ)$.restore()}},r=(_,z,v)=>{let w=_.backgroundClip!=="text",i=w?_.backgroundColor:"";if(w&&j5(i))$.beginPath(),$.roundRect(z.x,z.y,z.w,z.h,v()),$.fillStyle=i,$.fill();if(w&&_.backgroundImage!=="none"){let d={...z};if(Z)d.x=Math.max(z.x,Z.left-U),d.y=Math.max(z.y,Z.top-N),d.w=Math.min(z.x+z.w,Z.right-U)-d.x,d.h=Math.min(z.y+z.h,Z.bottom-N)-d.y;let a=_.backgroundAttachment.includes("fixed")?{x:-U,y:-N,w:innerWidth,h:innerHeight}:z;$.save(),$.beginPath(),$.roundRect(z.x,z.y,z.w,z.h,v()),$.clip(),V9($,_,a,d,V),$.restore()}if(_.borderWidth!=="0px"){let d=D9.map((s)=>({width:parseFloat(_[`border${s}Width`])||0,line:_[`border${s}Style`],color:_[`border${s}Color`]})),[a,$J,WJ,BJ]=d.map((s)=>s.width),_J=d.every((s)=>s.width===a&&s.line===d[0].line&&s.color===d[0].color),TJ=[[z.x,z.y],[z.x+z.w,z.y],[z.x+z.w,z.y+z.h],[z.x,z.y+z.h]],t=[[z.x+BJ,z.y+a],[z.x+z.w-$J,z.y+a],[z.x+z.w-$J,z.y+z.h-WJ],[z.x+BJ,z.y+z.h-WJ]];d.forEach(({width:s,line:QJ,color:ZJ},jJ)=>{if(!(s>0)||QJ==="none"||!j5(ZJ)||_J&&jJ>0)return;if($.save(),$.beginPath(),_J)$.roundRect(z.x+s/2,z.y+s/2,z.w-s,z.h-s,Z9(v(),s/2));else{let[VJ,yJ,YJ,h]=[TJ[jJ],TJ[(jJ+1)%4],t[(jJ+1)%4],t[jJ]];if(c7(v()))$.roundRect(z.x,z.y,z.w,z.h,v()),$.clip(),$.beginPath();for(let[gJ,SJ]of[K5(VJ,h),K5(yJ,YJ),K5(YJ,yJ),K5(h,VJ)])$.lineTo(gJ,SJ);$.clip(),$.beginPath();let rJ=[(VJ[0]+h[0])/2,(VJ[1]+h[1])/2],J0=[(yJ[0]+YJ[0])/2,(yJ[1]+YJ[1])/2];$.moveTo(...K5(rJ,J0)),$.lineTo(...K5(J0,rJ))}$.lineWidth=s,$.strokeStyle=ZJ,$.setLineDash(QJ==="dashed"?[4,3]:[]),$.stroke(),$.restore()})}},p=(_,z,v,w,i,d,a)=>{let $J,WJ=()=>$J??=w7(z,v.width,v.height),BJ=/blur\(([\d.]+)px\)/.exec(z.backdropFilter);if(BJ)B9($,w,WJ(),Number(BJ[1]));$.globalAlpha=i;let _J=a?_.getClientRects():void 0;if(_J&&_J.length>1){let t=(z.boxDecorationBreak||z.getPropertyValue("-webkit-box-decoration-break"))==="clone",s=z.direction==="rtl",QJ=0;for(let jJ of _J)QJ+=jJ.width;let ZJ=0;for(let jJ of _J){let VJ={x:jJ.left-U,y:jJ.top-N,w:jJ.width,h:jJ.height};if($.save(),$.beginPath(),$.rect(VJ.x,VJ.y,VJ.w,VJ.h),$.clip(),!t)VJ.x-=s?QJ-ZJ-jJ.width:ZJ,VJ.w=QJ;ZJ+=jJ.width;let yJ;r(z,VJ,()=>yJ??=w7(z,VJ.w,VJ.h)),$.restore()}}else r(z,w,WJ);if(_ instanceof SVGSVGElement){q9($,_,z.color,w,V,B);return}if(_ instanceof HTMLCanvasElement){if(_.width&&_.height&&q5(_))$.drawImage(_,w.x,w.y,w.w,w.h);return}if(_ instanceof HTMLImageElement){let t=_.currentSrc||_.src;if(!t)return;let s=_.complete&&_.naturalWidth&&q5(_,t)?_:d7(t);if(Y7(s,V)&&q5(s,t))u7($,s,s.naturalWidth,s.naturalHeight,w,WJ(),z);return}if(_ instanceof HTMLVideoElement){if(_.readyState>=2&&_.videoWidth&&q5(_,_.currentSrc))u7($,_,_.videoWidth,_.videoHeight,w,WJ(),z);return}let TJ=_!==J&&z.overflow!=="visible"&&_!==document.body&&_!==document.documentElement;if(TJ)$.save(),$.beginPath(),$.roundRect(w.x,w.y,w.w,w.h,WJ()),$.clip();if(d(),TJ)$.restore()};E(J,1);for(let _=0;_<I.length;_++){if(Y){let z=I[_].element.getBoundingClientRect();if(!(z.right>Y.left&&z.left<Y.right&&z.bottom>Y.top&&z.top<Y.bottom))continue}E(I[_].element,I[_].opacity,!0)}$.globalAlpha=1}function r7($,J,K,j,Z){d4($,J,{...Z,origin:K,region:{left:K.left-j,top:K.top-j,right:K.left+K.width+j,bottom:K.top+K.height+j}})}function M4($,J,{omega:K,zeta:j},Z){let Y=$.x-J;if(j>0.9995){let B=$.v+K*Y,X=Math.exp(-K*Z);$.x=J+(Y+B*Z)*X,$.v=($.v-K*B*Z)*X}else{let B=K*Math.sqrt(1-j*j),X=($.v+j*K*Y)/B,U=Math.exp(-j*K*Z),N=Math.cos(B*Z),I=Math.sin(B*Z),G=(Y*N+X*I)*U;$.x=J+G,$.v=U*B*(X*N-Y*I)-j*K*G}let F=Math.max(1,Math.abs(J)),V=Math.abs($.x-J)<0.0005*F&&Math.abs($.v)<0.005*F;if(V)$.x=J,$.v=0;return!V}var T5={amount:3.55,stack:3,select:0.45,selectReach:1.6,selectSpread:1.2,selectLeave:0.5,reach:1.65,spread:3,hold:0.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:0.9,coverUntil:0.1,coverFadeSpeed:10,halo:0.35},EJ={line:1,band:0.7,depth:0.58,fall:1,soft:1,gain:1.8,dim:0.65,under:0.08,underFull:0.24,reach:0.55,reachMin:24,reachMax:96,near:0.25,mid:0.35,far:0.4,bounce:0.6,tint:1,fade:600},M7={...T5,reach:0.7,spread:0.7,riseSpeed:24,coverUntil:0.5},W9={hold:0.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},l7={...T5,stack:3.5,hold:0.5},C$={...M7,stack:l7.stack,hold:l7.hold},d0={on:!0,strength:0.3,strengthDark:0.16,press:1,size:0.9,sizeMin:36,sizeMax:180,rise:0.24,riseBounce:0.2,fade:0.42},_4={press:{omega:16,zeta:0.6},hoverX:{omega:17,zeta:0.42},hoverY:{omega:12,zeta:0.34},dropletOut:{omega:5,zeta:0.72},dropletIn:{omega:13,zeta:0.7},budBody:{omega:9,zeta:0.6},budOut:{omega:10.8,zeta:0.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:0.75},drag:{omega:40,zeta:0.999}},aJ={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:0.15,reach:3,reachPerPx:0.04,reachMax:10,resistance:0.55,follow:0.18,followPerPx:0.0005,release:0.5,releaseBounce:0.42,stretch:0.5,stretchPerSpeed:0.00007,stretchPerDrift:0.00005,smallStretchMax:0.2,stretchMax:0.12,driftIn:12,driftOut:10},P4={on:!0,reach:1.2,reachMin:2,reachMax:6,light:0.07,lightFade:1};function X7($){if(!P4.on)return 0;return Math.min(Math.max(P4.reach*$,P4.reachMin),Math.max(P4.reachMin,P4.reachMax))}var D4={wait:0.117,lead:0.05,stagger:0.02,from:0.5,seed:0.35,grown:0.55,grownStep:0.05,overshoot:0.06,softness:0.26},B7=new WeakSet;var t7=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function s7($,J,K=0.55){if(!(J>0))return 0;return Math.sign($)*J*(1-1/(Math.abs($)*K/J+1))}var F0=($,J,K)=>$+(J-$)*K,k=($,J=0,K=1)=>Math.max(J,Math.min(K,$)),F4=($,J,K)=>{let j=k((K-$)/(J-$));return j*j*(3-2*j)},i4=($,J,K)=>[F0($[0],J[0],K),F0($[1],J[1],K),F0($[2],J[2],K)],e7=($)=>`rgb(${Math.round($[0]*255)} ${Math.round($[1]*255)} ${Math.round($[2]*255)})`,N9=($)=>!!$&&$!=="transparent"&&!/rgba\(.*,\s*0\)$/.test($)&&!/\/\s*0\)$/.test($);function y4($){for(let J=$;J;J=J.parentElement){let K=getComputedStyle(J).backgroundColor;if(N9(K))return K}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var V5=120,o7=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],C9=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,I9=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,a7=`#version 300 es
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
`;function G9(){let $=document.createElement("canvas"),J=$.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!J)return null;let K=(Q,q)=>{let D=J.createShader(Q);if(!D)return null;return J.shaderSource(D,q),J.compileShader(D),D},j=K(J.VERTEX_SHADER,C9),Z=K(J.FRAGMENT_SHADER,a7),Y=J.createProgram();if(!j||!Z||!Y)return null;if(J.attachShader(Y,j),J.attachShader(Y,Z),J.linkProgram(Y),!J.getProgramParameter(Y,J.LINK_STATUS)){for(let Q of[j,Z])if(!J.getShaderParameter(Q,J.COMPILE_STATUS))console.warn("[liquid-glass] shader failed to compile",J.getShaderInfoLog(Q));return null}J.useProgram(Y),J.bindBuffer(J.ARRAY_BUFFER,J.createBuffer()),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),J.STATIC_DRAW);let F=J.getAttribLocation(Y,"a");J.enableVertexAttribArray(F),J.vertexAttribPointer(F,2,J.FLOAT,!1,0,0);let V=()=>{let Q=document.createElement("canvas");return{canvas:Q,ctx:Q.getContext("2d")}},B=(Q)=>{J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,Q?J.LINEAR_MIPMAP_LINEAR:J.LINEAR)},X=(Q)=>{let q=J.createTexture();if(J.bindTexture(J.TEXTURE_2D,q),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,new Uint8Array(4)),B(Q),Q)J.generateMipmap(J.TEXTURE_2D);return q},U=V(),N=(Q,q,D,W)=>{if(Q.tex&&Q.w===q&&Q.h===D)return J.bindTexture(J.TEXTURE_2D,Q.tex),!1;if(Q.tex)J.deleteTexture(Q.tex);return Q.tex=J.createTexture(),J.bindTexture(J.TEXTURE_2D,Q.tex),B(W),J.texStorage2D(J.TEXTURE_2D,W?Math.floor(Math.log2(Math.max(q,D)))+1:1,J.RGBA8,q,D),Q.w=q,Q.h=D,!0},I=(Q,q,D,W)=>{let{width:H,height:C}=q;if(N(Q,H,C,D))W=null;if(W&&U.ctx){let M=Math.min(H,Math.max(U.canvas.width,W.w)),O=Math.min(C,Math.max(U.canvas.height,W.h));if(U.canvas.width!==M||U.canvas.height!==O)U.canvas.width=M,U.canvas.height=O;W={x:Math.min(W.x,H-M),y:Math.min(W.y,C-O),w:M,h:O};let R=U.ctx;R.globalCompositeOperation="copy",R.imageSmoothingEnabled=!1,R.drawImage(q,W.x,W.y,W.w,W.h,0,0,W.w,W.h),J.texSubImage2D(J.TEXTURE_2D,0,W.x,C-W.y-W.h,J.RGBA,J.UNSIGNED_BYTE,U.canvas)}else W=null,J.texSubImage2D(J.TEXTURE_2D,0,0,0,J.RGBA,J.UNSIGNED_BYTE,q);if(D)J.generateMipmap(J.TEXTURE_2D);return W??null},G=V(),T=V();if(!G.ctx||!T.ctx)return null;let y=12,E=new Map,r=0,p=(Q,q)=>{let D=V();return D.canvas.width=Q,D.canvas.height=q,D},_=(Q,q,D,W)=>{let H=`${Q}x${q}|${D}x${W}`,C=E.get(H);if(!C){if(E.size>=y){let M="",O=1/0;for(let[b,KJ]of E)if(KJ.used<O)[M,O]=[b,KJ.used];let R=E.get(M);for(let b of R?[R.back,R.front]:[])if(b)b.canvas.width=b.canvas.height=0;E.delete(M)}E.set(H,C={back:p(Q,q),front:null,used:0})}if(D&&!C.front)C.front=p(D,W);return C.used=++r,C},z={most:2},v=(Q,q)=>{let D=Q.refraction;if(!D||Q.blob?.material||k(D.blurMix??1)<1)return 0;let W=Math.max(0,D.blur??0)*Math.min(1,Math.max(0.05,Q.tune?.frostEdge??1))*q;return W>0?k(Math.floor(Math.log2(W*0.8)-0.5),0,z.most):0},w=new Map,i=V();if(!i.ctx)return null;let d=[],a=new Map,$J=0.5,WJ=new Set,BJ=0.25,_J=2,TJ=document.createElement("canvas"),t=TJ.getContext("2d",{willReadFrequently:!0}),s=(Q)=>{if(!t)return null;let q=Math.max(1,Math.round(Q.width*BJ)),D=Math.max(1,Math.round(Q.height*BJ));if(TJ.width<q||TJ.height<D)TJ.width=Math.max(TJ.width,q),TJ.height=Math.max(TJ.height,D);return t.globalCompositeOperation="copy",t.imageSmoothingQuality="high",t.drawImage(Q,0,0,Q.width,Q.height,0,0,q,D),t.getImageData(0,0,q,D).data},QJ=(Q,q)=>{if(Q.length!==q.length)return!0;for(let D=0;D<Q.length;D++)if(Math.abs(Q[D]-q[D])>_J)return!0;return!1},ZJ,jJ=()=>{if(ZJ!==void 0)return ZJ;ZJ=null;let Q=K(J.FRAGMENT_SHADER,I9),q=J.createProgram(),D=J.createFramebuffer();if(!Q||!q||!D)return null;if(J.attachShader(q,j),J.attachShader(q,Q),J.bindAttribLocation(q,F,"a"),J.linkProgram(q),!J.getProgramParameter(q,J.LINK_STATUS))return null;return J.useProgram(q),J.uniform1i(J.getUniformLocation(q,"uWas"),4),J.uniform1i(J.getUniformLocation(q,"uNext"),5),J.useProgram(f.program),ZJ={program:q,at:J.getUniformLocation(q,"uMix"),fbo:D,sure:!1}},VJ=(Q)=>{[Q.pic,Q.next]=[Q.next,Q.pic],Q.since=0},yJ=(Q,q,D,W)=>{let H=jJ();if(!H)return VJ(Q);if(J.activeTexture(J.TEXTURE4),J.bindTexture(J.TEXTURE_2D,Q.was.tex),J.activeTexture(J.TEXTURE5),J.bindTexture(J.TEXTURE_2D,Q.next.tex),J.activeTexture(J.TEXTURE2),N(Q.pic,Q.w,Q.h,!0),J.bindFramebuffer(J.FRAMEBUFFER,H.fbo),J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Q.pic.tex,0),!H.sure){if(H.sure=!0,J.checkFramebufferStatus(J.FRAMEBUFFER)!==J.FRAMEBUFFER_COMPLETE)return J.bindFramebuffer(J.FRAMEBUFFER,null),ZJ=null,VJ(Q)}J.viewport(0,0,Q.w,Q.h),J.useProgram(H.program),J.uniform4f(H.at,Q.dx,Q.dy,q,0),J.drawArrays(J.TRIANGLES,0,3),J.bindFramebuffer(J.FRAMEBUFFER,null),J.useProgram(f.program),J.viewport(0,0,D,W),J.generateMipmap(J.TEXTURE_2D)},YJ=400,h=2000,rJ=!1,J0=!1,gJ={back:X(!0),front:X(!1)};J.activeTexture(J.TEXTURE3),J.bindTexture(J.TEXTURE_2D,gJ.front),J.activeTexture(J.TEXTURE0);let SJ=120,B0={reach:48,after:600};J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!0),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let UJ={area:150000,sigma:5,texel:2.5,most:3},u={tex:null,fbo:null,w:0,h:0,broken:!1},t0=(Q,q)=>{if(u.broken)return!1;if(u.tex&&u.w>=Q&&u.h>=q)return!0;let D=Math.max(u.w,Q),W=Math.max(u.h,q);if(u.tex)J.deleteTexture(u.tex);return u.tex=J.createTexture(),J.activeTexture(J.TEXTURE3),J.bindTexture(J.TEXTURE_2D,u.tex),B(!1),J.texStorage2D(J.TEXTURE_2D,1,J.RGBA8,D,W),u.fbo??=J.createFramebuffer(),J.bindFramebuffer(J.FRAMEBUFFER,u.fbo),J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,u.tex,0),u.broken=J.checkFramebufferStatus(J.FRAMEBUFFER)!==J.FRAMEBUFFER_COMPLETE,J.bindFramebuffer(J.FRAMEBUFFER,null),u.w=D,u.h=W,!u.broken},IJ=(Q)=>{return J.useProgram(Q),J.uniform1i(J.getUniformLocation(Q,"uBack"),0),J.uniform1i(J.getUniformLocation(Q,"uFront"),1),J.uniform1i(J.getUniformLocation(Q,"uAround"),2),J.uniform1i(J.getUniformLocation(Q,"uFrostPic"),3),{program:Q,at:new Map,held:new Map,frostPassAt:J.getUniformLocation(Q,"uFrostPass"),frostPassHeld:0}},n=IJ(Y),f=n,m,bJ=()=>{if(m!==void 0)return;m=null;let Q=K(J.FRAGMENT_SHADER,a7.replace(`
`,`
#define FACE
`)),q=J.createProgram();if(!Q||!q)return;J.attachShader(q,j),J.attachShader(q,Q),J.bindAttribLocation(q,F,"a"),J.linkProgram(q),m={started:q}},n0=()=>{if(bJ(),!m)return n;if(m.ready)return m.ready;if(J.getProgramParameter(m.started,J.LINK_STATUS))return m.ready=f=IJ(m.started);return console.warn("[liquid-glass] the frosted surface failed to compile",J.getAttachedShaders(m.started)?.map((Q)=>J.getShaderInfoLog(Q)).join(" ")),m=null,n},u0=(Q)=>{let{at:q}=f;if(!q.has(Q))q.set(Q,J.getUniformLocation(f.program,Q));return q.get(Q)??null},lJ=[],_0=[],pJ=[],L=(Q,q,D,W,H)=>{_0.push(Q),pJ.push(D===void 0?1:W===void 0?2:H===void 0?3:4),lJ.push(q,D??0,W??0,H??0)},y0=()=>{let{held:Q}=f;for(let q=0;q<_0.length;q++){let D=q*4,W=lJ[D],H=lJ[D+1],C=lJ[D+2],M=lJ[D+3],O=Q.get(_0[q]);if(O&&O[0]===W&&O[1]===H&&O[2]===C&&O[3]===M)continue;if(!O)Q.set(_0[q],O=[W,H,C,M]);else[O[0],O[1],O[2],O[3]]=[W,H,C,M];let R=u0(_0[q]);if(pJ[q]===1)J.uniform1f(R,W);else if(pJ[q]===2)J.uniform2f(R,W,H);else if(pJ[q]===3)J.uniform3f(R,W,H,C);else J.uniform4f(R,W,H,C,M)}},G0=new WeakMap,$0=new Set,Q0=window.matchMedia("(prefers-reduced-motion: reduce)"),f0=!1,P0=document.createElement("canvas");P0.width=P0.height=1;let D0=P0.getContext("2d",{willReadFrequently:!0}),z0=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,T0=new Map,S=(Q)=>{if(!D0)return[1,1,1,1];let q=z0.test(Q)&&!/currentcolor/i.test(Q),D=q?T0.get(Q):void 0;if(D)return[D[0],D[1],D[2],D[3]];let W=document.createElement("span");W.style.color=Q,document.body.appendChild(W);let H=getComputedStyle(W).color;W.remove(),D0.clearRect(0,0,1,1),D0.fillStyle=H,D0.fillRect(0,0,1,1);let[C,M,O,R]=D0.getImageData(0,0,1,1).data;if(q){if(T0.size>400)T0.clear();T0.set(Q,[C/255,M/255,O/255,R/255])}return[C/255,M/255,O/255,R/255]},LJ={x:0,y:0,active:!1,moved:!1,mix:0},NJ={x:0,y:0,over:null,id:-1},Z0=new Map,$4=!1,iJ=(Q)=>Q.canvas.parentElement,xJ=(Q)=>!!Q.blob&&Math.abs(NJ.x-(Q.sx-Q.bodyX+Q.blob.x))<=Q.blob.hx&&Math.abs(NJ.y-(Q.sy+Q.blob.y))<=Q.blob.hy,Q4=(Q,q)=>{if((Math.abs(NJ.x-q.sx)>q.hx||Math.abs(NJ.y-q.sy)>q.hy)&&!xJ(q))return!1;if(q.free)return!0;let D=iJ(Q);return!!D&&NJ.over instanceof Node&&D.contains(NJ.over)&&!D.matches(':disabled, [data-disabled], [aria-disabled="true"]')},MJ=(Q)=>{let q=iJ(Q);for(let[D,W]of Z0){let H=iJ(D);if(D!==Q&&!W.free&&D.visible&&q&&H&&H!==q&&q.contains(H)&&Q4(D,W))return!1}return!0},l=(Q,q,D)=>{let W=Z0.get(Q);if(!W)return!1;let H=W.press||W.key,C=d0.on&&H?d0.press:0;if(D){let M=W.glow.x!==C;return W.glow.x=C,W.glow.v=0,M}return M4(W.glow,C,H?{omega:2*Math.PI/Math.max(d0.rise,0.01),zeta:k(1-d0.riseBounce,0.05,1)}:{omega:2*Math.PI/Math.max(d0.fade,0.01),zeta:1},q)},XJ=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",o=new Map,GJ=(Q,q=!1)=>{if(q)return{...GJ(Q),...W9};if(Q<=0)return T5;if(Q>=1)return M7;let D={...T5};for(let W of Object.keys(D))D[W]=F0(T5[W],M7[W],Q);return D},wJ=(Q,q,D,W,H,C=!1,M=!1)=>{let O=iJ(Q);if(!O)return null;let R=o.get(Q);if(!R)o.set(Q,R={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let b=O.getBoundingClientRect();if(R.glow.x<0.08)R.spread.x=R.spread.v=0;R.x=q===void 0?0:k(q-(b.left+b.width/2),-b.width/2,b.width/2),R.y=D===void 0?0:k(D-(b.top+b.height/2),-b.height/2,b.height/2),R.choice=!!W,R.halo=C,R.brief=M,R.height=(W??H??O).offsetHeight,R.small=W?0:1-F4(2,2.4,(H??O).offsetWidth/Math.max(R.height,1));let KJ=GJ(R.small,R.brief),qJ=Q.button===!0?1:Q.flash??1;return R.level=Math.min(Math.max(R.glow.x,0)+(W?KJ.select:qJ),KJ.stack*qJ),R.hold=KJ.hold,x(),R},PJ=(Q,q,D)=>{let W=o.get(Q);if(!W)return!1;if(D){let b=W.glow.x!==0;return W.glow.x=W.glow.v=W.spread.x=W.spread.v=W.hold=0,b}let H=W.by!==-1||W.key||W.hold>0,C=W.hold>0;W.hold=Math.max(0,W.hold-q);let M=GJ(W.small,W.brief),O=M4(W.glow,H?W.level:0,{omega:H?M.riseSpeed:M.fadeSpeed,zeta:1},q),R=M4(W.spread,H||W.glow.x>0.004?1:0,{omega:M.spreadSpeed,zeta:1},q);return C||O||R&&W.glow.x>0.004},JJ=(Q)=>{let q=o.get(Q);if(!q||q.glow.x<=0.004)return;let D=GJ(q.small,q.brief),W=Math.max(0.5,Q.grow??1),H=k(q.spread.x),C=q.choice?D.selectReach+D.selectSpread*H:D.reach+D.spread*H;return{x:q.x/W,y:q.y/W,r:q.height*C,amount:Math.max(0,q.glow.x)*D.amount,blob:1,halo:q.halo?{around:"body",amount:D.halo}:void 0}},e=new Map,vJ=(Q)=>{let q=e.get(Q);if(!q)e.set(Q,q={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""});return q},h0=(Q,q)=>{let D=Q.getBoundingClientRect();return{x:D.left+D.width/2-q.x.x,y:D.top+D.height/2-q.y.x}},w0=(Q,q)=>{q.by=null,Q.held=!1},r0=(Q,q,D)=>{let W=e.get(Q);if(!W&&Q.grow===void 0)return!1;let H=iJ(Q);if(!H)return!1;let C=W??vJ(Q);if(C.by&&(Q.pull!==!0||!aJ.on))w0(Q,C);let M=1,O=1,R=!1;if(D)C.x.x=C.x.v=C.y.x=C.y.v=C.driftX=C.driftY=0;else if(C.by||C.x.x!==0||C.y.x!==0||C.x.v!==0||C.y.v!==0||C.driftX!==0||C.driftY!==0){let M0=Math.max(H.offsetWidth,1),zJ=Math.max(H.offsetHeight,1),tJ=Math.max(M0,zJ),W0=tJ<=aJ.smallUntil,N0=0,O0=0,HJ=C.by;if(HJ){let j0=h0(H,C),Y4=W0?HJ.nowX-HJ.x-(j0.x-HJ.cx):HJ.nowX-k(HJ.nowX,j0.x-M0/2,j0.x+M0/2),s0=W0?HJ.nowY-HJ.y-(j0.y-HJ.cy):HJ.nowY-k(HJ.nowY,j0.y-zJ/2,j0.y+zJ/2),R4=W0?aJ.smallReach+aJ.smallReachPerPx*tJ:Math.min(aJ.reachMax,aJ.reach+aJ.reachPerPx*tJ);if(N0=s7(Y4,R4,aJ.resistance),O0=s7(s0,R4,aJ.resistance),q>0)C.driftX+=((j0.x-HJ.lastX)/q-C.driftX)*Math.min(1,q*aJ.driftIn),C.driftY+=((j0.y-HJ.lastY)/q-C.driftY)*Math.min(1,q*aJ.driftIn);HJ.lastX=j0.x,HJ.lastY=j0.y}else C.driftX=Math.abs(C.driftX)<1?0:C.driftX*Math.exp(-q*aJ.driftOut),C.driftY=Math.abs(C.driftY)<1?0:C.driftY*Math.exp(-q*aJ.driftOut);let CJ=HJ?{omega:2*Math.PI/(aJ.follow+aJ.followPerPx*HJ.size),zeta:1}:{omega:2*Math.PI/aJ.release,zeta:1-aJ.releaseBounce},A4=M4(C.x,N0,CJ,q),g0=M4(C.y,O0,CJ,q),E0=W0?aJ.smallStretchMax:aJ.stretchMax,g4=(j0,Y4,s0)=>Math.min(E0,aJ.stretch*Math.abs(j0.x)/Y4+aJ.stretchPerSpeed*Math.abs(j0.v)+aJ.stretchPerDrift*Math.abs(s0)),S0=g4(C.x,M0,C.driftX),hJ=g4(C.y,zJ,C.driftY);M=(1+S0)/Math.sqrt(1+hJ),O=(1+hJ)/Math.sqrt(1+S0),R=!!HJ||A4||g0||C.driftX!==0||C.driftY!==0}let b=Math.abs(C.x.x)>0.01||Math.abs(C.y.x)>0.01,KJ=`${C.x.x.toFixed(3)}px`,qJ=`${C.y.x.toFixed(3)}px`,P=!b?"":C.own?`calc(${C.own[0]} + ${KJ}) calc(${C.own[1]??"0px"} + ${qJ})`:`${KJ} ${qJ}`,c=Q.grow??1,DJ=Math.abs(M-1)<0.0001&&Math.abs(O-1)<0.0001,g=DJ?c===1?"":c.toFixed(4):`${(c*M).toFixed(5)} ${(c*O).toFixed(5)}`;if(P!==C.moved||g!==C.scaled)R=!0;if(P!==C.moved)H.style.translate=C.moved=P;if(g!==C.scaled)H.style.scale=C.scaled=g;let sJ=Q.pulled??(Q.pulled={x:0,y:0,sx:1,sy:1});return sJ.x=b?C.x.x:0,sJ.y=b?C.y.x:0,sJ.sx=DJ?1:M,sJ.sy=DJ?1:O,R},j4=(Q)=>{let q=LJ.x-Q.screenX,D=LJ.y-Q.screenY,W=Math.hypot(q,D),H=Q.cursorLight||Q.face?.follow?LJ.mix:0;return{aim:H>0&&W>0.5?Math.round(Math.atan2(D,q)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:H}},v4=(Q,q)=>{let D=d0.on&&q.pointerLight!==!1?k(Q.glow.x):0;if(D<=0)return null;let W=0.2126*q.surface[0]+0.7152*q.surface[1]+0.0722*q.surface[2],H=Q.onBlob&&Q.blob?Math.max(Q.blob.hx,Q.blob.hy):Math.max(q.hx,q.hy),C=k(d0.size*2*H,d0.sizeMin,Math.max(d0.sizeMin,d0.sizeMax));return[Q.x,Q.y,C,D*k(F0(d0.strengthDark,d0.strength,F4(0.25,0.6,W)))]},z4=4,W4=Array.from({length:z4},(Q,q)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map((D)=>`${D}[${q}]`)),u5=Array.from({length:z4},(Q,q)=>`uNearPair[${q}]`),N4=W4[0].length*4+2,U4=(Q)=>Q.refraction?Q.strength*Math.max(0,Q.tune?.mirror??1)*k((1-(Q.face?.kitLight??Q.refraction.frost))/0.4):0,C4=(Q)=>{let q=Q.reflection?k(Q.reflection.height*EJ.reach,EJ.reachMin,Math.max(EJ.reachMin,EJ.reachMax)):0;return{deep:Math.max(0.01,EJ.depth)*Math.max(1,Math.min(Q.hx,Q.hy,q||1/0)),reach:U4(Q)>0&&Q.reflection?q:0,soft:Math.max(0,EJ.soft)*q}},v0=new Map,_5=new Set,Z4=!1,b5=(Q,q)=>{let D=iJ(Q);if(!D||!q||q.width<2||q.height<2)return null;let W=q.scale&&q.scale>0?q.scale:1,H=Math.max(0,Math.min(q.radius,q.hx-0.5,q.hy-0.5)),C=q.refraction?(q.band??0)*q.unit:0;return{v:Q,m:q,host:D,dialog:D.closest('dialog, [role="dialog"], [role="alertdialog"]'),g:W,sx:q.screenX,sy:q.screenY,x:q.screenX+q.bodyX*W,y:q.screenY,hx:Math.max(q.hx,0.5*q.unit)*W,hy:Math.max(q.hy,0.5*q.unit)*W,r:H*W,fr:Math.min(Math.max(H,C),Math.max(0,Math.min(q.hx,q.hy)-0.5))*W,rest:V5*q.unit*W,du:q.unit*W}},t4=(Q)=>Number.parseInt(getComputedStyle(Q).zIndex)||0,D5=(Q,q,D,W,H)=>{let C=1/Q.du,M=q.m,O=M.refraction,R=M.border?Math.max(0,M.borderWidth??1):0,b=M.border??M.color;H.push((q.x-Q.sx)*C,(q.y-Q.sy)*C,q.hx*C,q.hy*C),H.push(q.r*C,q.fr*C,Math.max(D*C,0.001),Math.max(M.bevel,2)*q.du*C),H.push(M.color[0],M.color[1],M.color[2],O?k(O.frost):0),H.push(b[0],b[1],b[2],R>0?k(M.borderAlpha??1):0),H.push((O?.refract??0)*q.du*C,O?1:0,R*q.g*C,j4(M).aim),H.push(M.shadow*M.strength,M.shadowSoftness*q.du*C,M.shadowOffset*q.du*C,q.du*C);let KJ=C4(M),qJ=U4(Q.m);H.push(KJ.deep*q.g*C,KJ.reach*q.g*C,KJ.soft*q.g*C,qJ>0?U4(M)/qJ:0);let P=M.glow??JJ(q.v);if(P)H.push((q.sx+P.x*q.g-Q.sx)*C,(q.sy+P.y*q.g-Q.sy)*C,P.r*q.g*C,Math.max(0,P.amount));else H.push(0,0,1,0);let c=Z0.get(q.v),DJ=c?v4(c,M):null;if(DJ)H.push((q.sx+DJ[0]*q.g-Q.sx)*C,(q.sy+DJ[1]*q.g-Q.sy)*C,DJ[2]*q.g*C,DJ[3]);else H.push(0,0,1,0);let[g,sJ]=[t4(Q.host),t4(q.host)];H.push((g!==sJ?sJ>g:Q.host.compareDocumentPosition(q.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,W)},z5=(Q)=>{let q=[],D=new Set;for(let M of $0){if(M.button!==!0||!M.visible)continue;D.add(M);let O=Q.get(M);if(O===void 0)Q.set(M,O=M.lens(!1));let R=b5(M,O);if(R)q.push(R)}_5=D;let W=new Set,H=new Set,C=new Set;for(let M of q){let O=[];for(let P of q){if(P===M||M.dialog!==P.dialog||M.host.contains(P.host)||P.host.contains(M.host))continue;let c=X7(Math.min(M.rest,P.rest));if(c<=0)continue;let DJ=Math.max(Math.abs(P.x-M.x)-M.hx-P.hx,Math.abs(P.y-M.y)-M.hy-P.hy),g=c*(1-F4(0.5,1,DJ/c));if(g>0.05)O.push({b:P,gap:DJ,k:g,join:(1-F4(c/4,c/2,DJ))*k(P4.light)})}O.sort((P,c)=>P.gap-c.gap);let R=[],b=[];for(let{b:P,k:c,join:DJ}of O.slice(0,z4))D5(M,P,c,DJ,R),b.push(P.host);let KJ=v0.get(M.v);if((KJ?.length??0)!==R.length||R.some((P,c)=>P!==KJ[c]))W.add(M.v);if(R.length)v0.set(M.v,R),C.add(M.v);else v0.delete(M.v);let qJ=M.v.near??[];if(qJ.length!==b.length||b.some((P)=>!qJ.includes(P)))M.v.near=b.length?b:void 0,H.add(M.v)}for(let M of[...v0.keys()]){if(C.has(M))continue;v0.delete(M),W.add(M)}return{changed:W,regrouped:H}},e4={grain:32,most:0.85},x5=(Q,q,D,W,H,C)=>{let M=q.refraction;if(!M?.part||C||q.face||(M.blur??0)>0||(M.radial??0)>0||M.bezel&&M.bezel.depth>0||M.magnify<=-1)return null;if(q.blob||q.droplet&&q.droplet.r>0||q.droplets?.length)return null;if(Q.button===!0&&P4.on&&v0.get(Q)?.length)return null;let O=q.unit,R=M.magnify>=0?1:1/(1+M.magnify),b=Math.max(q.hx,O/2)+2,KJ=Math.max(q.hy,O/2)+2,qJ=Math.abs(M.refract)*(1+0.35*Math.abs(M.dispersion))*O,P=Math.max(M.blurCenter,M.blurEdge)+Math.log2(Math.max(O*D/2.27,0.001)),c=2**(Math.ceil(Math.max(P,0))+2)+4,DJ=(tJ,W0,N0)=>{let O0=Math.max(0,Math.floor(k(tJ*D,0,N0)-c)),HJ=Math.min(N0,Math.ceil(k(W0*D,0,N0)+c)),CJ=Math.min(N0,Math.ceil((HJ-O0)/e4.grain)*e4.grain);return[Math.max(0,Math.min(O0,N0-CJ)),CJ]},[g,sJ]=DJ(q.cx+Math.min(0,R*(q.bodyX-b))-qJ,q.cx+Math.max(0,R*(q.bodyX+b))+qJ,W),[M0,zJ]=DJ(q.cy-R*KJ-qJ,q.cy+R*KJ+qJ,H);return sJ*zJ<e4.most*W*H?{x:g,y:M0,w:sJ,h:zJ}:null},fJ=(Q,q)=>!Q||!!q&&Q.x<=q.x&&Q.y<=q.y&&Q.x+Q.w>=q.x+q.w&&Q.y+Q.h>=q.y+q.h,E4={pad:3,most:0.85},e0=(Q,q,D,W,H,C)=>{if(H||C||Q.blob||Q.droplet&&Q.droplet.r>0||Q.droplets?.length)return null;let M=Q.unit,O=Math.max(Q.hx/M,0.5),R=Math.max(Q.hy/M,0.5),b=O,KJ=R,qJ=R;if(Q.face){let tJ=(2.6*Q.face.shadow.sigma+Q.face.shadow.y+3)/M;b=O+tJ,KJ=R+tJ,qJ=R+tJ}if((!Q.face||(Q.face.share??1)<1)&&Q.shadow*Q.strength>0){let{shadowSoftness:tJ,shadowOffset:W0}=Q;if(!(tJ>0)||!Number.isFinite(W0))return null;b=Math.max(b,O+1.5*tJ),KJ=Math.max(KJ,R+Math.max(0,tJ-W0,1.5*tJ-1.6*W0)),qJ=Math.max(qJ,R+Math.max(0,tJ+W0,1.5*tJ+1.6*W0))}let P=M*q,c=(Q.cx+Q.bodyX)/M,DJ=Q.cy/M,g=Math.max(0,Math.floor((c-b)*P)-E4.pad),sJ=Math.min(D,Math.ceil((c+b)*P)+E4.pad),M0=Math.max(0,Math.floor((DJ-KJ)*P)-E4.pad),zJ=Math.min(W,Math.ceil((DJ+qJ)*P)+E4.pad);if(!(sJ>g&&zJ>M0))return null;return(sJ-g)*(zJ-M0)<E4.most*D*W?{x:g,y:M0,w:sJ-g,h:zJ-M0}:null},W5=(Q,q,D,W,H=!1,C=!1)=>{let M=W!==void 0?W:Q.lens(q),O=G0.get(Q);if(!O)G0.set(Q,O={sent:[],box:""});if(!M||M.width<2||M.height<2){Q.ctx.clearRect(0,0,Q.canvas.width,Q.canvas.height),O.sent.length=0;return}let R=`${M.left}|${M.top}|${M.width}|${M.height}`;if(R!==O.box){O.box=R;let A=Q.canvas.style;A.left=`${M.left}px`,A.top=`${M.top}px`,A.width=`${M.width}px`,A.height=`${M.height}px`}let b=Math.min(window.devicePixelRatio||1,2),KJ=Math.max(2,Math.round(M.width*b)),qJ=Math.max(2,Math.round(M.height*b));if(Q.canvas.width!==KJ||Q.canvas.height!==qJ)Q.canvas.width=KJ,Q.canvas.height=qJ,O.sent.length=0;let{unit:P,refraction:c}=M,DJ=!0,g,sJ,M0=!!c&&c.paint.length>1,zJ=v(M,b),tJ=c?.part?x5(Q,M,b,KJ,qJ,zJ):null;if(c){if(g=w.get(Q),!g)w.set(Q,g={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let A=performance.now(),dJ=g.w===KJ&&g.h===qJ&&g.skip===zJ,FJ=fJ(g.held,tJ);if(LJ.active&&Math.abs(LJ.x-M.screenX)<=M.width/2+B0.reach&&Math.abs(LJ.y-M.screenY)<=M.height/2+B0.reach)g.near=A;let q0=C&&A-g.near>B0.after;if(DJ=!D&&dJ&&FJ&&(H||q0||A-g.at<SJ),!DJ){let U0=zJ?Math.max(2,Math.ceil(KJ/2**zJ)):KJ,I0=zJ?Math.max(2,Math.ceil(qJ/2**zJ)):qJ,OJ=_(U0,I0,M0?KJ:0,M0?qJ:0);if(OJ.back.ctx.setTransform(1,0,0,1,0,0),OJ.back.ctx.clearRect(0,0,U0,I0),zJ)OJ.back.ctx.setTransform(U0/M.width,0,0,I0/M.height,0,0);else OJ.back.ctx.setTransform(b,0,0,b,0,0);if(M0&&OJ.front)OJ.front.ctx.setTransform(1,0,0,1,0,0),OJ.front.ctx.clearRect(0,0,KJ,qJ),OJ.front.ctx.setTransform(b,0,0,b,0,0);if(DJ=c.paint(OJ.back.ctx,(OJ.front??T).ctx)===!1&&dJ&&FJ,!DJ)sJ=OJ,g.w=KJ,g.h=qJ,g.skip=zJ,g.at=A}}lJ.length=_0.length=pJ.length=0;let W0=c?k((1-(M.face?.kitLight??c.frost))/0.4):0,N0=M.strength*Math.max(0,M.tune?.mirror??1)*W0,O0=!!M.face&&M.face.kitLight===void 0,HJ=O0||N0>0.001?M.reflection:void 0;if(q&&M.reflection&&!HJ){let A=a.get(Q);if(A)A.due=!0}let CJ,A4=!1,g0,E0=-1;if(HJ){let A=a.get(Q);if(!A){if(EJ.fade>0)jJ();a.set(Q,A={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})}g0=A;let dJ=A,FJ=k(HJ.height*EJ.reach,O0?84:EJ.reachMin,Math.max(EJ.reachMin,EJ.reachMax,O0?84:0)),q0=Math.max(2,Math.ceil((M.width+2*FJ)*$J)),U0=Math.max(2,Math.ceil((M.height+2*FJ)*$J)),I0=performance.now();if(q||HJ.live&&D||A.w!==q0||A.h!==U0||A.reach!==FJ)A.due=!0;if(A.due&&A.w&&Q.around==="moving"&&!HJ.live);else if(A.due&&A.w&&rJ&&!HJ.live&&I0-A.at<h)A.busy=!0;else if(A.due&&A.w&&I0-A.at<YJ){if(!A.timer)A.timer=window.setTimeout(()=>{if(dJ.timer=0,a.get(Q)!==dJ)return;Q.repaint=!0,x()},YJ-(I0-A.at))}else if(A.due){if(A.due=!1,i.canvas.width!==q0||i.canvas.height!==U0)i.canvas.width=q0,i.canvas.height=U0;let OJ=i.ctx;if(OJ.setTransform(1,0,0,1,0,0),OJ.clearRect(0,0,q0,U0),OJ.setTransform($J,0,0,$J,FJ*$J,FJ*$J),HJ.paint(OJ,FJ),CJ=A,A.since&&I0-A.since>=A.over)VJ(A);let b0=Math.max(0,HJ.live?Math.min(EJ.fade,YJ):EJ.fade),a0=A.pic.tex!==null&&A.w===q0&&A.h===U0&&A.reach===FJ,k4=b0>0?s(i.canvas):null;if(a0&&k4&&A.glance&&QJ(k4,A.glance)&&jJ())A4=!0,A.since=I0,A.over=b0,A.even=!!HJ.live,A.dx=(M.left-A.left)*$J/q0,A.dy=-(M.top-A.top)*$J/U0;else if(!a0)A.since=0;A.glance=k4,A.w=q0,A.h=U0,A.at=I0,A.left=M.left,A.top=M.top,A.reach=FJ,d.push(A),DJ=!1}if(A.since){DJ=!1;let OJ=(I0-A.since)/A.over;if(E0=OJ>=1?1:A.even?OJ:0.5-0.5*Math.cos(Math.PI*OJ),OJ<1)WJ.add(Q)}L("uAroundBox",(A.left-M.left-A.reach)/P,(A.top-M.top-A.reach)/P,A.w/$J/P,A.h/$J/P),L("uAroundScale",$J*P),L("uReach",FJ/P)}else L("uAroundBox",0,0,1,1),L("uAroundScale",1),L("uReach",0);L("uTextured",c?1:0),L("uRefract",c?.refract??0),L("uMag",c?.magnify??0),L("uDisp",c?.dispersion??0),L("uBlurCenter",c?.blurCenter??0),L("uBlurEdge",c?.blurEdge??0),L("uBlurShift",Math.log2(Math.max(P*b/2.27,0.001))),L("uFrost",c?.frost??0),L("uBackSkip",zJ),L("uFrostBlur",Math.max(0,c?.blur??0)/P),L("uFrostMix",k(c?.blurMix??1));let g4=Math.max(0,c?.radial??0);L("uRadial",g4*window.innerWidth/P,g4*window.innerHeight/P);let S0=c?.bezel&&c.bezel.depth>0?c.bezel:void 0;L("uBezel",S0?S0.depth/P:0,S0?S0.bend/P:0,S0?k(S0.zoom??1,0.25,8):1,S0?Math.max(0,S0.split??0):0),L("uBezelShine",S0?k(S0.shine??0):0);let hJ=M.face;if(hJ||c?.tab||M.frame){let A=M.frame;L("uFrame",A?.shine??0,A?.sheen??0,A?.hairline??0,A?.hairlineCap??0),L("uFrameOn",k(A?.body??0),A?1:0),L("uTab",c?.tab?.lift??0,c?.tab?.size??0,c?.tab?.zoom??1,c?.tab?.dark?1:0),L("uFace",hJ?.lift??0,hJ?.gain??0,hJ?.curve??0,hJ?.saturation??0),L("uFaceBend",hJ?.bezel??0,hJ?.pull??0,k(hJ?.dim??0),hJ?.gamma??1),L("uFaceLight",hJ?.shine??0,hJ?.sheen??0,hJ?.hairline??0,hJ?.hairlineCap??0),L("uFaceMore",k(hJ?.share??1),Math.max(0,hJ?.frost??c?.blur??0)/P,Math.max(1,hJ?.spread??3)/P);let dJ=hJ?.tint;L("uFaceTint",dJ?.color[0]??0,dJ?.color[1]??0,dJ?.color[2]??0,k(dJ?.alpha??0)),L("uFaceMade",hJ?.split??0,hJ?.squircle?1:k(A?.body??0)),L("uFaceAim",hJ?.kitLight!==void 0?-1:(hJ?.follow??0)*j4(M).mix),L("uFaceCast",hJ?.shadow.y??0,hJ?.shadow.sigma??1,hJ?.shadow.alpha??0,c?.tab?.px??1)}L("uCssPx",1/P),L("uSize",KJ,qJ),L("uRoom",Math.max(0,M.room?.x??0)*b,Math.max(0,M.room?.top??0)*b),L("uUnit",P*b),L("uDevicePx",1/(P*b)),L("uCenter",M.cx/P,M.cy/P),L("uHalf",Math.max(M.hx/P,0.5),Math.max(M.hy/P,0.5));let j0=Math.max(0,Math.min(M.radius,M.hx-0.5,M.hy-0.5)/P);L("uRadius",j0);let Y4=c?S0?S0.depth/P:M.band??0:0;L("uBand",Y4);let s0=(A)=>Math.min(Math.max(A,Y4),Math.max(0,(Math.min(M.hx,M.hy)-0.5)/P));L("uFieldRadius",s0(j0));let[R4,$5,C5,h5]=M.corners?M.corners.map((A)=>Math.max(0,Math.min(A,M.hx-0.5,M.hy-0.5)/P)):[j0,j0,j0,j0];L("uCorners",R4,$5,C5,h5),L("uFieldCorners",s0(R4),s0($5),s0(C5),s0(h5)),L("uBodyX",M.bodyX/P),L("uDrop",(M.droplet?.x??0)/P,(M.droplet?.r??0)/P,(M.droplet?.k??0)/P);let AJ=M.droplets,m5=AJ?Math.min(o7.length,AJ.length):0;L("uDropCount",m5);for(let A=0;A<m5;A++)L(o7[A],AJ[A].x/P,AJ[A].y/P,AJ[A].r/P,AJ[A].k/P);let X0=M.blob;L("uBlob",(X0?.x??0)/P,(X0?.y??0)/P,(X0?.hx??0)/P,(X0?.hy??0)/P),L("uBlobShape",(X0?.r??0)/P,(X0?.k??0)/P),L("uBlobNeck",(X0?.neck?.x??0)/P,(X0?.neck?.w??0)/P),L("uBlobFade",X0?.fade?.amount??0,X0?.fade?.reach??0.5);let K4=X0?.material;L("uBlobMat",k(K4?.frost??0),Math.max(0,K4?.blur??0)/P,Math.max(0.05,K4?.bendCurve??1.6),0.35*Math.max(0.05,K4?.bendDepth??1)),L("uBlobLine",Math.max(0,K4?.borderWidth??0)/P,k(K4?.borderAlpha??0),K4?1:0,k(K4?.borderShade??1));let I5=K4?.color??M.color;L("uBlobLook",I5[0],I5[1],I5[2],Math.max(0,K4?.saturation??M.tune?.saturation??1)),L("uBevel",Math.max(M.bevel,2));let o0=M.tune??{};L("uRim",0.55*M.strength*(o0.rim??1)),L("uCaustic",0.08*M.strength*(o0.caustic??1)),L("uInner",0.1*M.strength*(o0.inner??1)),L("uTopRefl",0.3*M.strength*(o0.reflection??1)),L("uTopBase",0.02*M.strength*(o0.reflection??1)),L("uRimWidth",Math.max(0.05,o0.rimWidth??1)),L("uFresnel",0.02*(o0.fresnel??1));let G5=M.reflection?k(M.reflection.height*EJ.reach,EJ.reachMin,Math.max(EJ.reachMin,EJ.reachMax)):0,g5=Math.max(0.01,EJ.depth)*Math.max(1,Math.min(M.hx,M.hy,G5||1/0))/P;L("uMirror",k(EJ.line)*N0,EJ.band*N0,g5,k(EJ.dim)),L("uSoft",Math.max(0,EJ.soft)*G5/P);let P5=Math.max(EJ.near+EJ.mid+EJ.far,0.001);L("uSeen",EJ.near/P5,EJ.mid/P5,EJ.far/P5,Math.max(0,EJ.gain)),L("uBounce",Math.max(0,EJ.bounce),k(EJ.tint)*W0),L("uFall",Math.max(0.05,EJ.fall)),L("uUnder",Math.max(0,EJ.under),Math.max(EJ.under+0.001,EJ.underFull)),L("uBendCurve",Math.max(0.05,o0.bendCurve??1.6)),L("uEdgeBand",0.35*Math.max(0.05,o0.bendDepth??1)),L("uSaturation",Math.max(0,o0.saturation??1)),L("uFrostEdge",Math.max(0.05,o0.frostEdge??1)),L("uShadow",M.shadow*M.strength),L("uShadowSoft",M.shadowSoftness),L("uShadowOffset",M.shadowOffset),L("uShadowFlush",M.shadowFlush?1:0),L("uSurface",...M.surface),L("uColor",...M.color),L("uEdgeClear",M.edgeClear),L("uBorder",...M.border??M.color);let H5=M.outline&&M.outline.alpha>0?Math.max(0,M.outline.width):0;L("uBorderWidth",M.border?(Math.max(0,M.borderWidth??1)+H5)/P:0),L("uOutline",...M.outline?.color??M.color,H5?k(M.outline.alpha):0),L("uOutlineWidth",H5/P),L("uBorderAlpha",k(M.borderAlpha??1));let{aim:mJ,mix:p0}=j4(M);L("uLightDir",Math.cos(mJ),Math.sin(mJ)),L("uLightMix",p0);let nJ=M.glow??JJ(Q);L("uGlow",(nJ?.x??0)/P,(nJ?.y??0)/P,(nJ?.r??0)/P,Math.max(0,nJ?.amount??0)),L("uGlowHalo",nJ?.halo?nJ.halo.around==="blob"&&X0?2:1:0,k(nJ?.halo?.amount??0)),L("uGlowBlob",k(nJ?.blob??1));let kJ=Z0.get(Q),C0=M.lightOf&&M.lightOf!==Q?Z0.get(M.lightOf):void 0;if(C0)kJ={...C0,x:C0.x+C0.sx-C0.bodyX-M.screenX,y:C0.y+C0.sy-M.screenY};else if(d0.on&&M.pointerLight!==!1){if(!kJ){let dJ=iJ(Q);kJ={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!dJ&&getComputedStyle(dJ).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Z0.set(Q,kJ)}kJ.sx=M.screenX+M.bodyX,kJ.sy=M.screenY,kJ.hx=M.hx,kJ.hy=M.hy,kJ.bodyX=M.bodyX,kJ.blob=X0?{x:X0.x,y:X0.y,hx:X0.hx,hy:X0.hy}:null;let A=kJ.press||NJ.id!==-1&&Q4(Q,kJ)&&MJ(Q);if(A!==kJ.press){if($4=!0,A)kJ.x=NJ.x-M.screenX,kJ.y=NJ.y-M.screenY,kJ.onBlob=xJ(kJ)&&(Math.abs(NJ.x-kJ.sx)>kJ.hx||Math.abs(NJ.y-kJ.sy)>kJ.hy)}kJ.press=A}let V0=kJ?v4(kJ,M):null;if(V0)L("uLight",V0[0]/P,V0[1]/P,V0[2]/P,V0[3]);else L("uLight",0,0,1,0);let Y0=Q.button===!0&&P4.on?v0.get(Q):void 0,R0=Y0?Math.min(z4,Y0.length/N4):0;if(L("uNearCount",R0),R0)L("uNearFade",Math.max(0.01,P4.lightFade));for(let A=0;A<R0;A++){let dJ=W4[A];for(let FJ=0;FJ<dJ.length;FJ++){let q0=A*N4+FJ*4;L(dJ[FJ],Y0[q0],Y0[q0+1],Y0[q0+2],Y0[q0+3])}L(u5[A],Y0[A*N4+N4-2],Y0[A*N4+N4-1])}if(DJ&&O.sent.length===lJ.length&&lJ.every((A,dJ)=>A===O.sent[dJ]))return;if(O.sent=lJ.slice(),$.width<KJ||$.height<qJ)$.width=Math.max($.width,KJ),$.height=Math.max($.height,qJ);if(J.viewport(0,0,KJ,qJ),J.activeTexture(J.TEXTURE0),g&&sJ)g.held=I(g.back,sJ.back.canvas,!0,tJ);else J.bindTexture(J.TEXTURE_2D,g?.back.tex??gJ.back);if(J.activeTexture(J.TEXTURE1),g&&sJ?.front&&M0)I(g.front,sJ.front.canvas,!1);else J.bindTexture(J.TEXTURE_2D,M0&&g?.front.tex||gJ.front);if(CJ&&A4)[CJ.pic,CJ.was]=[CJ.was,CJ.pic],J.activeTexture(J.TEXTURE5),I(CJ.next,i.canvas,!0);else if(CJ)J.activeTexture(CJ.since?J.TEXTURE5:J.TEXTURE2),I(CJ.since?CJ.next:CJ.pic,i.canvas,!0);if(g0?.since)if(E0>=1)VJ(g0);else yJ(g0,E0,KJ,qJ);J.activeTexture(J.TEXTURE2),J.bindTexture(J.TEXTURE_2D,g0?.pic.tex||gJ.back);let I4=hJ||c?.tab||M.frame?n0():n;if(f!==I4)f=I4,J.useProgram(I4.program);y0();let uJ=c&&!X0?.material?Math.max(0,c.blur??0)*Math.min(1,Math.max(0.05,o0.frostEdge??1))*b:0,cJ=uJ>=UJ.sigma&&4*M.hx*M.hy*b*b>=UJ.area?Math.min(UJ.most,Math.floor(uJ/UJ.texel)):0,A0=cJ>=2?Math.ceil(KJ/cJ)+1:0,L0=cJ>=2?Math.ceil(qJ/cJ)+1:0;if(cJ>=2&&t0(A0,L0)){let A=1/(cJ*u.w),dJ=1/(cJ*u.h);J.activeTexture(J.TEXTURE3),J.bindTexture(J.TEXTURE_2D,gJ.front),J.bindFramebuffer(J.FRAMEBUFFER,u.fbo),J.invalidateFramebuffer(J.FRAMEBUFFER,[J.COLOR_ATTACHMENT0]),J.viewport(0,0,A0,L0),J.uniform4f(f.frostPassAt,1,cJ,A,dJ),J.drawArrays(J.TRIANGLES,0,3),J.bindFramebuffer(J.FRAMEBUFFER,null),J.viewport(0,0,KJ,qJ),J.bindTexture(J.TEXTURE_2D,u.tex),J.uniform4f(f.frostPassAt,2,cJ,A,dJ),f.frostPassHeld=2}else if(f.frostPassHeld)J.uniform4f(f.frostPassAt,0,1,0,0),f.frostPassHeld=0;let eJ=e0(M,b,KJ,qJ,R0,!!nJ?.halo);if(eJ)J.enable(J.SCISSOR_TEST),J.scissor(eJ.x,qJ-eJ.y-eJ.h,eJ.w,eJ.h);if(J.drawArrays(J.TRIANGLES,0,3),Q.ctx.clearRect(0,0,KJ,qJ),eJ)J.disable(J.SCISSOR_TEST),Q.ctx.drawImage($,eJ.x,$.height-qJ+eJ.y,eJ.w,eJ.h,eJ.x,eJ.y,eJ.w,eJ.h);else Q.ctx.drawImage($,0,$.height-qJ,KJ,qJ,0,0,KJ,qJ);Q.drawn?.()},S4=new Set,u4=(Q)=>{let q=!1;for(let D of[...S4])if(D(Q))q=!0;else S4.delete(D);return q},b4=!1,x4=0,l0=(Q)=>{let q=x4?Math.min((Q-x4)/1000,0.03333333333333333):0.016666666666666666;if(x4=Q,b4=u4(q),b4)requestAnimationFrame(l0);else x4=0},N5=()=>{if(b4||!S4.size)return;b4=!0,requestAnimationFrame(l0)},f4=0,h4=0,f5=(Q)=>{if(f4=0,f0)return;let q=h4?Math.min((Q-h4)/1000,0.03333333333333333):0.016666666666666666;h4=Q;let D=Q0.matches,W=LJ.active&&!D?1:0,H=LJ.mix;if(LJ.mix+=(W-LJ.mix)*Math.min(1,q*6),Math.abs(LJ.mix-W)<0.002)LJ.mix=W;let C=LJ.moved||LJ.mix!==H;LJ.moved=!1;let M=LJ.mix!==W;if(rJ=J0||M,u4(q))M=rJ=!0;let O=P4.on;if(!O&&v0.size){for(let P of v0.keys())P.near=void 0,P.dirty=!0;v0.clear()}let R=[],b=!1,KJ=!1,qJ=Z4;Z4=!1;for(let P of $0){let c=P.step(q,D),DJ=r0(P,q,D),g=c||DJ,sJ=l(P,q,D),M0=PJ(P,q,D),zJ=sJ||M0;if(g||zJ)M=rJ=!0;let tJ=O&&P.button===!0;if(tJ&&P.visible!==_5.has(P))qJ=!0;let W0=WJ.delete(P);if(!P.visible)continue;let N0=P.repaint===!0;if(P.around==="changed"){let O0=a.get(P);if(O0&&b)KJ=!0;else if(P.around=void 0,O0)b=W0=O0.due=!0}if(g||zJ||P.dirty||N0||C||W0){let O0=!(g||zJ||P.dirty||N0||C),HJ=P.dirty;P.dirty=!1,P.repaint=!1;let CJ=!(g||zJ||HJ||N0);if(tJ)R.push({v:P,refresh:HJ,repaint:g||HJ||N0,kept:O0,lightOnly:CJ});else W5(P,HJ,g||HJ||N0,void 0,O0,CJ)}}if(O&&(R.length||qJ)){let P=new Map;for(let g of R)P.set(g.v,g.v.lens(g.refresh));let{changed:c,regrouped:DJ}=z5(P);for(let g of R)W5(g.v,g.refresh,g.repaint||DJ.has(g.v),P.get(g.v),g.kept,g.lightOnly&&!c.has(g.v)&&!DJ.has(g.v));for(let g of c)if(g.visible&&!R.some((sJ)=>sJ.v===g))W5(g,!1,DJ.has(g),P.get(g))}if($4)M=!0;if($4=!1,M)for(let P of d)P.busy=!0;if(d.length=0,J0=M,M)x();else{if(!f4)h4=0;let P=!1;for(let[c,DJ]of a){if(!DJ.busy)continue;DJ.busy=!1,DJ.due=!0,DJ.at=0,c.repaint=!0,P=!0}if(P)x()}if(WJ.size||KJ)x()},x=()=>{if(!f4&&!f0)f4=requestAnimationFrame(f5)},oJ=()=>{for(let Q of $0)Q.dirty=!0;x()},K0=120,RJ={at:0,timer:0,boxes:new Set,beside:new Set},J4=()=>{let Q=K0-(performance.now()-RJ.at);if(Q>1){RJ.timer=window.setTimeout(J4,Q);return}RJ.timer=0,RJ.boxes.clear();let q=!1;for(let D of RJ.beside){if(!$0.has(D))continue;D.around="changed",q=!0}if(RJ.beside.clear(),q)x()};window.addEventListener("scroll",(Q)=>{let q=Q.target instanceof Element?Q.target:null;if(!q||!a.size)return;if(!RJ.boxes.has(q)){RJ.boxes.add(q);let D;for(let[W,H]of a){if(!W.visible||!H.w||RJ.beside.has(W)||q.contains(W.canvas))continue;D??=q.getBoundingClientRect();let C=W.canvas.getBoundingClientRect();if(!(D.right>C.left-H.reach&&D.left<C.right+H.reach&&D.bottom>C.top-H.reach&&D.top<C.bottom+H.reach))continue;RJ.beside.add(W),W.around="moving"}}if(RJ.at=Q.timeStamp,!RJ.timer)RJ.timer=window.setTimeout(J4,K0)},{passive:!0,capture:!0}),window.addEventListener("pointermove",(Q)=>{if(Q.pointerType!=="mouse")return;LJ.x=Q.clientX,LJ.y=Q.clientY,LJ.active=!0,LJ.moved=!0,x()},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{LJ.active=!1,LJ.moved=!0,x()}),window.addEventListener("pointerdown",(Q)=>{if(!aJ.on||Q.button!==0||Q0.matches||!(Q.target instanceof Node)||B7.has(Q))return;let q=null,D=null;for(let C of $0){let M=iJ(C);if(C.pull!==!0||!M||!M.contains(Q.target)||M.matches(':disabled, [data-disabled], [aria-disabled="true"]'))continue;if(e.get(C)?.by)return;if(!D||D.contains(M))q=C,D=M}if(!q||!D)return;let W=vJ(q);if(!W.moved){let C=getComputedStyle(D).translate;W.own=!C||C==="none"?null:C.split(" ")}let H=h0(D,W);W.by={id:Q.pointerId,x:Q.clientX,y:Q.clientY,nowX:Q.clientX,nowY:Q.clientY,cx:H.x,cy:H.y,lastX:H.x,lastY:H.y,size:Math.max(D.offsetWidth,D.offsetHeight)},W.driftX=W.driftY=0,q.held=!0,x()},{passive:!0,capture:!0}),window.addEventListener("pointermove",(Q)=>{for(let q of e.values()){if(q.by?.id!==Q.pointerId)continue;q.by.nowX=Q.clientX,q.by.nowY=Q.clientY,x()}},{passive:!0,capture:!0});let H0=(Q)=>{for(let[q,D]of e){if(D.by?.id!==Q.pointerId)continue;w0(q,D),x()}};window.addEventListener("pointerup",H0,{passive:!0,capture:!0}),window.addEventListener("pointercancel",H0,{passive:!0,capture:!0});let m0=()=>{LJ.moved=!0,x()};window.addEventListener("pointermove",(Q)=>{if(!d0.on||Q.pointerId!==NJ.id)return;NJ.x=Q.clientX,NJ.y=Q.clientY,NJ.over=Q.target,m0()},{passive:!0,capture:!0}),window.addEventListener("pointerdown",(Q)=>{if(!d0.on||Q.button!==0||B7.has(Q))return;NJ.x=Q.clientX,NJ.y=Q.clientY,NJ.over=Q.target,NJ.id=Q.pointerId,m0()},{passive:!0,capture:!0});let V4=(Q)=>{if(Q.pointerId!==NJ.id)return;NJ.id=-1;for(let q of Z0.values())q.press=!1;m0()};window.addEventListener("pointerup",V4,{passive:!0,capture:!0}),window.addEventListener("pointercancel",V4,{passive:!0,capture:!0}),window.addEventListener("pointerdown",(Q)=>{if(Q.button!==0||B7.has(Q)||!(Q.target instanceof Node))return;let q=Q.target instanceof Element?Q.target.closest(XJ):null,D=q&&!q.matches('[data-disabled], [aria-disabled="true"]')?q:null,W=null,H=null;for(let M of $0){let O=iJ(M);if(!O||O.matches(':disabled, [data-disabled], [aria-disabled="true"]'))continue;if(M.button===!0||!!M.flash?!(M.pressArea??O).contains(Q.target):!D||M.choices===!1||!M.visible||!O.contains(D))continue;if(!H||H.contains(O))W=M,H=O}let C=W&&wJ(W,Q.clientX,Q.clientY,W.button===!0||W.flash?void 0:D??void 0);if(C)C.by=Q.pointerId},{passive:!0,capture:!0});let H4=(Q)=>{for(let q of o.values()){if(q.by!==Q.pointerId)continue;q.by=-1,x()}};window.addEventListener("pointerup",H4,{passive:!0,capture:!0}),window.addEventListener("pointercancel",H4,{passive:!0,capture:!0});let m4=(Q)=>{if(Q.key!==" "&&Q.key!=="Enter")return;let q=Q.type==="keydown";if(q&&Q.repeat)return;if(!q){for(let O of o.values())O.key=!1;return x()}let D=document.activeElement;if(!D)return;let W=D.closest(XJ),H=W&&!W.matches('[data-disabled], [aria-disabled="true"]')?W:null,C=null,M=null;for(let O of $0){let R=iJ(O);if(!R||R.matches(':disabled, [data-disabled], [aria-disabled="true"]'))continue;if(O.button===!0){if(!D.contains(O.canvas))continue;let b=wJ(O);if(b)b.key=!0}else if(H&&O.choices!==!1&&O.visible&&R.contains(H)&&(!M||M.contains(R)))C=O,M=R}if(C&&H){let O=H.getBoundingClientRect(),R=wJ(C,O.left+O.width/2,O.top+O.height/2,H);if(R)R.key=!0}x()};window.addEventListener("keydown",m4,!0),window.addEventListener("keyup",m4,!0),window.addEventListener("focusout",()=>{for(let Q of o.values())Q.key=!1;x()},!0);let J5=(Q)=>{if(Q.key!==" "&&Q.key!=="Enter")return;let q=Q.type==="keydown";if(q&&(!d0.on||Q.repeat))return;let D=document.activeElement;for(let[W,H]of Z0){let C=q&&!H.free&&!!D&&D.contains(W.canvas);if(C&&!H.key&&!H.press)H.x=H.bodyX,H.y=0;H.key=C}x()};return window.addEventListener("keydown",J5,!0),window.addEventListener("keyup",J5,!0),window.addEventListener("focusout",()=>{for(let Q of Z0.values())Q.key=!1;x()},!0),new MutationObserver(oJ).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(oJ).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",oJ),window.addEventListener("resize",oJ,{passive:!0}),$.addEventListener("webglcontextlost",()=>{f0=!0;for(let Q of $0)Q.lost(),Q.ctx.clearRect(0,0,Q.canvas.width,Q.canvas.height);for(let[Q,q]of e){let D=iJ(Q);if(Q.held=!1,D&&q.moved)D.style.translate="";if(D&&q.scaled)D.style.scale=""}e.clear(),N5(),i5=void 0}),{prepare:bJ,add:(Q)=>{$0.add(Q),Z4=!0,x()},remove:(Q)=>{if($0.delete(Q),Z0.delete(Q),o.delete(Q),Q.button===!0)Z4=!0,x();v0.delete(Q),_5.delete(Q),Q.near=void 0;let q=e.get(Q);if(q){e.delete(Q),Q.held=!1;let H=iJ(Q);if(H&&q.moved)H.style.translate="";if(H&&q.scaled)H.style.scale=""}let D=a.get(Q);if(D)a.delete(Q),WJ.delete(Q),clearTimeout(D.timer),J.deleteTexture(D.pic.tex),J.deleteTexture(D.was.tex),J.deleteTexture(D.next.tex);let W=w.get(Q);if(!W)return;w.delete(Q),J.deleteTexture(W.back.tex),J.deleteTexture(W.front.tex)},wake:x,light:(Q,q)=>{if(Q.button===!0||q?.press)wJ(Q,void 0,void 0,void 0,q?.on,q?.press===!0&&Q.button!==!0,q?.brief);else wJ(Q,void 0,void 0,q?.on??iJ(Q)??void 0,void 0,!1,q?.brief)},lit:(Q)=>(o.get(Q)?.glow.x??0)>0.004||(Z0.get(Q)?.glow.x??0)>0.004,drive:(Q)=>{if(S4.add(Q),f0)N5();else x();return()=>void S4.delete(Q)},resolveColor:S}}var i5;function n4(){if(typeof window>"u")return null;if(i5===void 0)i5=G9();return i5}var O5={frosted:0.29,clear:0.55,hold:0.35,fade:0.5},U7={dim:0.35,busy:0.25,frost:3},J8={text:1.5,light:0.5},F7={reading:0.03,dim:0.06,frost:1};var E5=($,J,K)=>{let j=Math.min(1,Math.max(0,(K-$)/(J-$)));return j*j*(3-2*j)},$8=($)=>E5(0.1,0.4,$.detail),q4;function Q8($,J,K,j){if(q4===void 0)q4=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});let Z=Math.max(2,Math.min(384,Math.round(J.w/K))),Y=Math.max(2,Math.min(384,Math.round(J.h/K)));if(!q4)return null;if(q4.canvas.width<Z||q4.canvas.height<Y)q4.canvas.width=Math.max(q4.canvas.width,Z),q4.canvas.height=Math.max(q4.canvas.height,Y);q4.fillStyle=j,q4.fillRect(0,0,Z,Y),q4.drawImage($,J.x,J.y,J.w,J.h,0,0,Z,Y);let F;try{F=q4.getImageData(0,0,Z,Y).data}catch{return null}let V=(y,E)=>{let r=(Math.min(Y-1,E)*Z+Math.min(Z-1,y))*4;return(0.2126*F[r]+0.7152*F[r+1]+0.0722*F[r+2])/255},B=0,X=0,U=0,N=0;for(let y=0;y<16;y++)for(let E=0;E<16;E++){let r=Math.abs(Math.sin(E*12.9898+y*78.233)*43758.5453)%1,p=Math.abs(Math.sin(E*39.3468+y*11.135)*43758.5453)%1,_=Math.floor((E+r)/16*Z),z=Math.floor((y+p)/16*Y),v=V(_,z);N+=Math.abs((V(_+1,z)+V(_+2,z))/2-v)+Math.abs((V(_,z+1)+V(_,z+2))/2-v),B+=v,X+=v*v,U+=v>=0.6?1:0}let I=256,G=Math.min(2,Math.max(1,1/K)),T=B/I;return{luma:T,contrast:Math.min(1,2*Math.sqrt(Math.max(0,X/I-T*T))),bright:U/I,detail:Math.min(1,2*N*G/I)}}var _7=($)=>{let J=$8($);return{dim:U7.dim*E5(0.3,0.75,Math.max($.luma,2*$.bright))+U7.busy*J*E5(0.03,0.2,$.bright),frost:U7.frost*J}},D7=($,J)=>J==="light"?$.luma<0.6||$.contrast>0.32?"dark":"light":$.luma>0.7&&$.contrast<0.22?"light":"dark";function Z8($,J){let K=null,j=null,Z=J?"dark":"light",Y=J?1:0,F=0,V=(B)=>{if(!K)return!0;if(!$)return Object.keys(B).some((N)=>Math.abs(B[N]-K[N])>F7.reading);let[X,U]=[_7(K),_7(B)];return D7(B,Z)!==D7(K,Z)||Math.abs(U.dim-X.dim)>=F7.dim||Math.abs(U.frost-X.frost)>=F7.frost};return{read:(B)=>{if(!V(B))return!1;return K=B,!0},step:(B,X)=>{if(!K)return!1;let U=!j,N=!1;if(!j||X)j=K;else if(j!==K){let I=1-Math.exp(-Math.min(B,0.1)/($?O5.clear:O5.frosted)),G={...j};for(let T of Object.keys(G))G[T]+=(K[T]-G[T])*I;N=Object.keys(G).some((T)=>Math.abs(G[T]-K[T])>0.004),j=N?G:K}if($){let I=D7(K,Z);if(F=I===Z?0:F+B,I!==Z&&(U||X||F>=O5.hold))Z=I,F=0;let G=Z==="dark"?1:0;Y=U||X?G:Y<G?Math.min(G,Y+B/O5.fade):Math.max(G,Y-B/O5.fade),N||=Y!==G||F>0}return N},tone:()=>$&&K?Z:null,apply:(B,X=null)=>{if(!j)return;let U=$8(j);if($){let G=_7(j);B.frost=Math.max(B.frost??0,Math.round(G.frost/1.5)*1.5);let T=X?X==="light"?1:0:Y;B.dim=G.dim*T*T*(3-2*T);return}let N=Math.round(U*12)/64;B.lift=B.lift*(1-N)+((X?X==="light":J)?0:N),B.gain*=1-N,B.curve*=1-N,B.saturation*=1-N;let I=j.luma*(1-U)*(1-E5(0.1,0.4,j.contrast));B.shadow={...B.shadow,alpha:Math.min(1,B.shadow.alpha*(1+J8.text*U)*(1-J8.light*E5(0.6,0.95,I)))}}}}var n5=require("react");var M8=require("react/jsx-runtime"),K8="hybrid",q8=n5.createContext(null);function j8({surface:$,children:J}){return M8.jsx(q8.Provider,{value:$,children:J})}function V8($,J="liquid"){let K=n5.useContext(q8);return $??K??J}var O4={frost:10,light:{gamma:1.4,lift:0.5019607843137255,gain:0.55,curve:0.06,saturation:1.2,shine:0.198,sheen:0.099,hairline:0.38,hairlineCap:0.3},dark:{gamma:0.8,lift:0.11764705882352941,gain:0.83,curve:0.405,saturation:1.3,shine:0.275,sheen:0.0825,hairline:0.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:0.012},panel:{y:8,sigma:12,alpha:0.06},floating:{y:8,sigma:24,alpha:0.12},floatingDark:{y:8,sigma:24,alpha:0.18}}},S5={bezel:0.36,pull:1.3,split:0.22,light:{shine:0.165,sheen:0.099,hairline:0.34,hairlineCap:0.3},dark:{shine:0.22,sheen:0.0825,hairline:0.34,hairlineCap:0}};function W7($,J){if(J<0.45)return null;let K=0.2126*$[0]+0.7152*$[1]+0.0722*$[2];return K<0.52?"light":K>0.78?"dark":null}function Y8($,J=1){let{shine:K,sheen:j,hairline:Z,hairlineCap:Y}=$?O4.dark:O4.light;return{shine:K,sheen:j,hairline:Z,hairlineCap:Y,body:J}}var z7={follow:1,shine:1.5,dark:{gain:0.62,curve:0.34}};function B8($,J,K,j,Z=!1,Y=0.5){let F=j?O4.dark:O4.light,V=Math.max(1,Math.min(J,K)),B=k((V-64)/96),{control:X,panel:U,floating:N,floatingDark:I}=O4.shadow,G=$==="hybrid",T=$==="clear",y=$==="frosted"?k(Y)-0.5:0,E=1-(j?0.3:0.5)*y;return{...!y?F:{...F,lift:j?F.lift:k(F.lift*(1+0.5*y)),gain:F.gain*E,curve:F.curve*E,saturation:F.saturation*(1-0.4*y)},...y?{frost:O4.frost*(1+0.8*y)}:void 0,...T?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:S5.split}:void 0,...G&&j?z7.dark:void 0,shine:F.shine*(G?z7.shine:1),...T?j?S5.dark:S5.light:void 0,dark:j,follow:G&&!j?z7.follow:void 0,...G&&j?{kitLight:0.6,hairline:0}:void 0,bezel:Math.min(20,V*(T?S5.bezel:0.25)),pull:Math.min(T?S5.pull:1,120/V),shadow:Z?j?I:N:{y:F0(X.y,U.y,B),sigma:F0(X.sigma,U.sigma,B),alpha:F0(X.alpha,U.alpha,B)}}}var r4=require("react/jsx-runtime"),X8=1.08,P9=1.04,U8=0.08,H9=6,A9=0.25,F8=new WeakMap;var _8=new WeakMap;var R5={tint:0.85,blur:3,in:14,out:7,after:500},L9=200,D8=0.16,z8=0.15,r5={x:24,y:20},k5={amount:0.5,in:30,out:5,even:4,back:12},l5={after:120,apart:50},W8=0,N8=0;function T9($,J){let K=()=>{let j=Math.max(W8,N8+l5.after)-performance.now();if(j>0)return $(window.setTimeout(K,j));W8=performance.now()+l5.apart,$(0),J()};$(window.setTimeout(K,l5.after))}var N7=24,C7=128,C8=`
${t7}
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
`;function I7(){return null}function I8({material:$="clear",droplet:J="none",tint:K,blur:j,backdrop:Z,live:Y=!1,slack:F=0,except:V,trigger:B,disabled:X=!1,swell:U=!0,flash:N=0,pulse:I,pulseHold:G,pull:T=!0,restHeight:y,optics:E,surface:r,darkSurface:p,look:_,floating:z=!1}){let v=V8(r==="clear"?void 0:r),w=r==="clear"?r:v,i=$==="clear"&&w!=="liquid"?w:null,d=i&&(p??i),a=i==="frosted"||i==="clear"?_:void 0,$J=a?.amount??0.5,WJ=a?.color??"",BJ=!!a?.adaptive,_J=!!a,TJ=K??0.6,t=j??0,s=!i&&K===void 0&&j===void 0&&E?.dark?.tint===void 0,QJ=k0.useRef(null),ZJ=k0.useRef(J);ZJ.current=J;let jJ=Math.max(0,typeof F==="number"?F:F.x??0),VJ=Math.max(0,typeof F==="number"?F:F.y??0),yJ=typeof F==="object"&&!!F.fixedWidth,YJ=k0.useRef({tint:TJ,blur:t,covers:s,optics:E,restHeight:y,surfaced:i,surfacedDark:d,floating:z,amount:$J,dye:WJ,adaptive:BJ,squircle:_J});YJ.current={tint:TJ,blur:t,covers:s,optics:E,restHeight:y,surfaced:i,surfacedDark:d,floating:z,amount:$J,dye:WJ,adaptive:BJ,squircle:_J};let h=k0.useRef(null);k0.useEffect(()=>h.current?.(),[J,TJ,t,s,E,y,i,d,z,$J,WJ,BJ,_J]);let rJ=k0.useRef(null),J0=k0.useRef(G);J0.current=G;let gJ=k0.useRef(null),SJ=k0.useRef(J);k0.useEffect(()=>{let UJ=SJ.current;if(SJ.current=J,UJ!==J&&UJ!=="none"&&J!=="none")gJ.current?.()},[J]);let B0=k0.useRef(I);return k0.useEffect(()=>{if(Object.is(B0.current,I))return;B0.current=I,rJ.current?.()},[I]),k0.useEffect(()=>{let UJ=QJ.current,u=UJ?.parentElement,t0=UJ?.getContext("2d"),IJ=X?null:n4();if(!UJ||!u||!t0||!IJ)return;let n=$==="clear",f=0,m=0,bJ=!1,n0=null,u0=null,lJ=[1,1,1],_0=[[1,1,1],[1,1,1]],pJ=null,L=1,y0=null,G0=!1,$0,Q0=1,f0=!1,P0=!1,D0=!1,z0=!1,T0=!1,S={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},LJ={x:0,v:0},NJ={x:0,v:0},Z0={x:0,v:0},$4={x:1,v:0},iJ={x:0,v:0},xJ=[],Q4=[],MJ=(x,oJ,K0,RJ)=>{let J4=`${oJ.toFixed(1)}|${K0.toFixed(3)}|${RJ.toFixed(3)}`;if(Q4[x]===J4)return;Q4[x]=J4;let H0=xJ[x].el.style;H0.setProperty("--glass-drop-x",`${oJ.toFixed(1)}px`),H0.setProperty("--glass-drop-size",K0.toFixed(3)),H0.setProperty("--glass-drop-out",RJ.toFixed(3))},l=0,XJ=0,o=0,GJ=0,wJ=[],PJ=0,JJ=0,e=0,vJ=!1,h0=()=>{if(vJ=!1,z0)NJ.v+=r5.x,Z0.v+=r5.y;else e=D8},w0=0,r0=0,j4="",v4="",z4="",W4=0,u5=(x)=>{if(j4===x)return;if(j4=x,x)u.style.setProperty("--glass-bend",x);else u.style.removeProperty("--glass-bend")},N4=()=>1+2*H9/Math.max(f,1),U4=0,C4=null,v0=0,_5=(x)=>{if(x||C4===null){if(clearTimeout(v0),v0=0,C4===null)U4=x?1:0;if(C4!==(x?1:0)&&(x||C4!==null))fJ.dirty=!0;if(C4=x?1:0,x)IJ.wake()}else if(C4&&!v0)v0=window.setTimeout(()=>{v0=0,C4=0,IJ.wake()},R5.after)},Z4=null,b5="",t4=0,D5=0,z5=!1,e4=(x)=>{clearTimeout(D5);let oJ=performance.now(),K0=t4+L9-oJ;if(K0>0){D5=window.setTimeout(()=>e4(x),K0);return}t4=oJ;let RJ=Z4&&Q8(S.canvas,{x:x.x,y:x.y,w:f*x.a,h:m*x.d},x.a,S.fill);if(!RJ||!Z4?.read(RJ))return;z5=!0,fJ.dirty=!0,IJ.wake()},x5=()=>{let x=$0&&W7($0.color,$0.alpha),oJ=x?x==="light"?"dark":"light":Z4?.tone()??(G0?"dark":"light");if(u.dataset.glassTone!==oJ)u.dataset.glassTone=oJ},fJ={canvas:UJ,ctx:t0,dirty:!0,visible:!1,button:U,flash:N,pull:T&&U,grow:1,step:(x,oJ)=>{let K0=C4??0,RJ=U4!==K0;if(RJ){if(U4+=(K0-U4)*Math.min(1,x*(K0?R5.in:R5.out)),oJ||Math.abs(K0-U4)<0.004)U4=K0,fJ.dirty=!0}let J4=!!Z4?.step(x,oJ);if(Z4&&(J4||z5))x5(),fJ.dirty=!0;if(z5=J4,oJ){LJ.x=NJ.x=Z0.x=LJ.v=NJ.v=Z0.v=0,iJ.x=bJ&&ZJ.current==="apart"?1:0,iJ.v=0;for(let R of wJ)R.x=iJ.x,R.v=0;if(PJ=iJ.x?0:1,r0=z0?1:0,JJ=e=w0=0,vJ=!1,u5(""),$4.x=1,fJ.grow=1,Q0!==1)fJ.dirty=!0;return Q0=1,!1}let H0=JJ>0;JJ=Math.max(0,JJ-x);let m0=e>0;e=Math.max(0,e-x);let V4=z0||H0||m0?1:0,H4=D0||U&&fJ.held===!0||H0,m4=H4?Math.min(X8,N4()):V4?Math.min(P9,N4()):1,J5=M4(LJ,H4?1:0,_4.press,x),Q=M4(NJ,V4,_4.hoverX,x),q=M4(Z0,V4,_4.hoverY,x),D=M4($4,m4,_4.press,x),W=ZJ.current==="apart"&&fJ.visible&&!D0,H=xJ.length>0,C=bJ?M4(iJ,W?1:0,H?W?_4.budBody:_4.budIn:W?_4.dropletOut:_4.dropletIn,x):!1;GJ=H&&W?GJ+x:0;for(let R=0;R<xJ.length;R++){let b=W&&GJ>=D4.wait+(R?D4.lead+(R-1)*D4.stagger:0);if(M4(wJ[R]??={x:0,v:0},b?1:0,b?_4.budOut:_4.budIn,x)||W&&!b)C=!0}if(PJ=k(PJ+(W?-1:1)*x*12),vJ&&(W||iJ.x<z8))h0();if(w0=k(w0+((H0?1:0)-w0)*Math.min(1,x*(H0?k5.in:k5.out))),!H0&&w0<0.004)w0=0;r0=k(r0+(V4-r0)*Math.min(1,x*(V4>r0?k5.even:k5.back)));let M=w0*k5.amount*2*U8;u5(w0?`${(1+M*(NJ.x-r0)*m/Math.max(f,1)).toFixed(4)} ${(1+M*(Z0.x-r0)).toFixed(4)}`:""),fJ.grow=$4.x;let O=1-Q0>0.004;return Q0=O?Q0+(1-Q0)*Math.min(1,x*14):1,J5||Q||q||D||C||H0||m0||vJ||w0>0||O||RJ||J4||n&&Y&&fJ.visible},lens:(x)=>{if(x){f=u.offsetWidth,m=u.offsetHeight;let mJ=getComputedStyle(u),p0=(uJ)=>uJ.endsWith("%")?Math.min(f,m)*parseFloat(uJ)/100:parseFloat(uJ)||0,nJ=p0(mJ.borderTopLeftRadius);n0=nJ>=Math.min(f,m)/2-0.5?null:nJ;let kJ=[nJ,p0(mJ.borderTopRightRadius),p0(mJ.borderBottomRightRadius),p0(mJ.borderBottomLeftRadius)];u0=n0!==null&&kJ.some((uJ)=>Math.abs(uJ-nJ)>0.01)?kJ:null;let C0=bJ,V0=ZJ.current==="none"?[]:[...u.children].filter((uJ)=>uJ.hasAttribute("data-glass-drop"));bJ=V0.length>0;let Y0=V0.length===1?V0[0].dataset.glassDrop:"",R0=Y0==="above"||Y0==="beside";if(xJ=V0.length>1||R0?V0.map((uJ)=>({x:uJ.offsetLeft+u.clientLeft+uJ.offsetWidth/2-f/2,y:uJ.offsetTop+u.clientTop+uJ.offsetHeight/2-m/2,r:uJ.offsetWidth/2,el:uJ})).sort((uJ,cJ)=>uJ.x-cJ.x).slice(0,4):[],Q4.length=0,l=xJ.length>1?Math.max(0,f/2-(xJ[0].x-xJ[0].r-Math.max(0,xJ[1].x-xJ[1].r-xJ[0].x-xJ[0].r))):0,XJ=Y0==="above"?Math.max(0,-m/2-(xJ[0].y-xJ[0].r)):0,o=Y0!=="beside"?0:xJ[0].x<0?-Math.max(0,-f/2-(xJ[0].x-xJ[0].r)):Math.max(0,xJ[0].x+xJ[0].r-f/2),bJ!==C0)IJ.wake();let I4=IJ.resolveColor(y4(u.parentElement));if(lJ=[I4[0],I4[1],I4[2]],n){let uJ=YJ.current.optics,cJ=0.2126*lJ[0]+0.7152*lJ[1]+0.0722*lJ[2],A0=uJ?.tintColor||getComputedStyle(u).getPropertyValue("--glass-tint").trim()||(cJ>0.5?"":uJ?.dark?.tintColor??""),L0=A0?IJ.resolveColor(A0):null,eJ=L0?[L0[0],L0[1],L0[2]]:cJ>0.5?[1,1,1]:[0,0,0];G0=(0.2126*eJ[0]+0.7152*eJ[1]+0.0722*eJ[2]>0.5?"light":"dark")==="dark";let{dye:dJ,adaptive:FJ,surfaced:q0}=YJ.current,U0=dJ?IJ.resolveColor(dJ):null;$0=U0?{color:[U0[0],U0[1],U0[2]],alpha:U0[3]}:void 0;let I0=FJ?`${q0}:${G0}`:"";if(I0!==b5){if(b5=I0,Z4=I0?Z8(q0==="clear",G0):null,I0)S.stale=!0;t4=0}x5(),_0=[eJ,eJ];let OJ=G0?{...uJ,...uJ?.dark}:uJ,b0=OJ?.borderColor&&(OJ.borderAlpha??0)>0?IJ.resolveColor(OJ.borderColor):null;pJ=b0?[[b0[0],b0[1],b0[2]],[b0[0],b0[1],b0[2]]]:null,L=b0?k((OJ?.borderAlpha??0)*b0[3]):1;let a0=(OJ?.outlineAlpha??0)>0?IJ.resolveColor(OJ?.outlineColor||"#000000"):null;y0=a0?{color:[a0[0],a0[1],a0[2]],alpha:k((OJ?.outlineAlpha??0)*a0[3])}:null,Q0=1,P0=!0}else{let uJ="glassReady"in u.dataset,cJ=u.style.transition;if(u.style.transition="none",uJ)delete u.dataset.glassReady;let A0=getComputedStyle(u),L0=IJ.resolveColor(A0.backgroundColor),eJ=A0.borderTopStyle==="solid"?parseFloat(A0.borderTopWidth)||0:0,A=IJ.resolveColor(A0.borderTopColor),dJ=A0.backgroundImage!=="none"||A0.borderTopStyle!=="solid"&&A0.borderTopStyle!=="none";if(uJ)u.dataset.glassReady="",getComputedStyle(u).backgroundColor;u.style.transition=cJ;let FJ=i4(lJ,[L0[0],L0[1],L0[2]],L0[3]),q0=eJ>0&&A[3]>0.02?i4(FJ,[A[0],A[1],A[2]],A[3]):null;f0=dJ||L0[3]<0.02&&!q0;let U0=P0?i4(_0[0],_0[1],Q0):FJ,I0=P0&&pJ?i4(pJ[0],pJ[1],Q0):q0??FJ,OJ=P0&&(U0.some((b0,a0)=>Math.abs(b0-FJ[a0])>0.004)||!!pJ!==!!q0);if(_0=[U0,FJ],pJ=q0?[I0,q0]:null,Q0=OJ?0:1,P0=!0,OJ)IJ.wake()}}if(f<2||m<2)return null;if(f0){if(T0)T0=!1,delete u.dataset.glassReady;return null}let oJ=k(LJ.x,-0.12,1.15),K0=Math.max(0.5,$4.x),RJ=F0(1,Math.min(X8,N4()),oJ)/K0,J4=m*U8/K0,H0=xJ.length>0,m0=bJ?k(iJ.x,0,H0?1.2:1.06):0,V4=H0?l*m0:m*(1+A9)*m0,H4=XJ*(1-m0),m4=Math.abs(o)*(1-m0),J5=Math.sign(o),Q=Math.max(1,YJ.current.restHeight??m),q=m/2*RJ+J4*Z0.x,D=(f/2-m/2)*RJ+J4*F0(NJ.x-Z0.x,NJ.x*0.5,F4(0,0.15,m0)),W=H0?Math.ceil((xJ[xJ.length-1].x-(f/2-l))*D4.overshoot)+2:0,H=Math.max(f/2*RJ+J4*NJ.x,!H0&&m0>0.001?D+q:0),C=fJ.pulled?.sx??1,M=fJ.pulled?.sy??1,O=W4>0?W4:C===1&&M===1?0:Math.max(f,m)<=aJ.smallUntil?aJ.smallStretchMax:aJ.stretchMax,R=U?Math.ceil(X7(m)/4)+3:0,b=YJ.current.optics,KJ=(b?.shadow??1)>0,qJ=(U?34:20.4)*Math.max(0.05,b?.shadowSoftness??1)*1.5,P=((U?22:11)*Math.max(0,b?.shadowOffset??1)*1.6+qJ)/V5,c=KJ&&(b?.shadowSoftness??1)>1?Math.ceil(Q*qJ/V5)+8:0,DJ=b?.bendMode!=="bezel"?0:b.bendDepth===void 0?Math.min(0.3*Math.min(f,m),36):k(b.bendDepth)*Math.min(f,m)/2,g=DJ>0?{depth:DJ,bend:(b?.refraction??2)*0.5*DJ,zoom:b?.zoom,split:0.2*Math.max(0,b?.dispersion??0.6),shine:b?.rimShine}:void 0,sJ=g&&g.bend<0?Math.ceil(-g.bend)+2:0,M0=G0?YJ.current.surfacedDark:YJ.current.surfaced,zJ=M0&&M0!=="liquid"?B8(M0,f,Q,G0,YJ.current.floating,YJ.current.amount):void 0;if(zJ&&YJ.current.squircle)zJ.squircle=!0,zJ.tint=$0,Z4?.apply(zJ,$0&&W7($0.color,$0.alpha));let tJ=zJ?Math.ceil(2.5*Math.max(O4.frost,zJ.frost??0,zJ.shadow.sigma))+2:0,W0=!zJ&&b?.frame?Y8(G0):void 0,N0=!W0?0:yJ?14:26,O0=(mJ)=>Math.max(8,tJ,N0,Math.ceil(H*(1+mJ)-f/2+2),R,W,c,sJ,o?Math.ceil(Math.abs(o))+10:0),HJ=(mJ)=>Math.max(10,tJ,N0,Math.ceil(q*(1+mJ)-m/2+2),R,Math.ceil(c/3),sJ,XJ?Math.ceil(XJ)+10:0),CJ=O0(O),A4=HJ(O),g0=Math.max(zJ?tJ+zJ.shadow.y:!KJ?A4:Math.round(Q*Math.max(0.8,P+0.08)+4)+(c?8:0),sJ),E0=A4+(jJ>0||VJ>0?(N7-(Math.ceil(m)+A4+g0)%N7)%N7:0),g4=O?{x:CJ-O0(0),top:A4-HJ(0)}:void 0,S0=jJ>0&&!yJ?(C7-(Math.ceil(f)+2*CJ)%C7)%C7:0,hJ=`${CJ+f/2}px ${E0+m/2}px`,j0=C===1&&M===1?"":`${(1/C).toFixed(6)} ${(1/M).toFixed(6)}`;if(j0!==v4||j0&&hJ!==z4)UJ.style.transformOrigin=z4=hJ,UJ.style.scale=v4=j0;let Y4=u.getBoundingClientRect(),s0=k(LJ.x),R4=Q/V5,$5=F0(V5*0.42,62,s0),C5=n0===null?999:n0*(q/(m/2)),h5=u0?u0.map((mJ)=>mJ*(q/(m/2))):void 0,{optics:AJ,covers:m5}=YJ.current,X0=m5||zJ?.kitLight!==void 0?U4:0,K4=X0?F0(YJ.current.tint,Math.max(YJ.current.tint,R5.tint),X0):YJ.current.tint,I5=X0?F0(YJ.current.blur,Math.max(YJ.current.blur,R5.blur),X0):YJ.current.blur,o0=k(G0?AJ?.dark?.tint??K4:K4);if(zJ?.kitLight!==void 0)zJ.kitLight=o0;let G5=Math.max(k(AJ?.light??1,0,3),0.0001),g5=m*0.34*M*F4(0,0.15,m0)*(1-F4(0.8,1,m0)),P5=Math.hypot(q*M,V4*RJ*C/2)-q*M,H5=!H0?void 0:xJ.flatMap((mJ,p0)=>{let nJ=Math.min(wJ[p0]?.x??0,1+D4.overshoot),kJ=F0(D4.seed,1,F4(0,Math.min(1,D4.grown+p0*D4.grownStep),nJ)),C0=F0(F0(xJ[0].x,mJ.x,k(D4.from)),mJ.x,nJ);if(MJ(p0,C0-mJ.x,kJ,k(nJ)),nJ<=0.001)return[];let V0=Q*D4.softness*F4(0,0.15,nJ)*(1-F4(0.8,1,nJ));return[{x:C0,y:mJ.y+H4/2,r:mJ.r*kJ,k:V0*(1-0.6*PJ)}]});return{left:-CJ-u.clientLeft,top:-E0-u.clientTop,width:f+2*CJ+S0,height:m+E0+g0,room:g4,unit:R4,cx:CJ+f/2,cy:E0+m/2-H4/2,hx:((f/2-V4/2)*RJ+J4*NJ.x)*C+m4/2,hy:q*M+H4/2,radius:C5,corners:h5,bodyX:-V4/2*RJ*C+J5*m4/2,droplets:H5,droplet:!H0&&m0>0.001?{x:D*C,r:q*M,k:F0(g5,Math.min(g5,4*P5),PJ)}:void 0,bevel:(n0===null?$5:Math.min($5,C5/R4*1.2))*Math.max(0.05,AJ?.bevel??1),band:n0===null||bJ?void 0:$5*0.35*Math.max(0.05,AJ?.bendDepth??1),face:zJ,frame:W0,shadow:0.12*F0(0.55,1,s0)*Math.max(0,AJ?.shadow??1)/G5,shadowSoftness:34*F0(0.6,1,s0)*Math.max(0.05,AJ?.shadowSoftness??1),shadowOffset:22*F0(0.5,1,s0)*Math.max(0,AJ?.shadowOffset??1),shadowFlush:AJ?.shadowFlush,strength:G5,tune:AJ&&{rim:AJ.rim,rimWidth:AJ.rimWidth,fresnel:AJ.fresnel,inner:AJ.inner,reflection:AJ.reflection,caustic:AJ.caustic,mirror:AJ.mirror,bendCurve:AJ.bendCurve,bendDepth:AJ.bendDepth,saturation:AJ.saturation,frostEdge:AJ.frostEdge},color:i4(_0[0],_0[1],Q0),border:pJ?i4(pJ[0],pJ[1],Q0):void 0,borderAlpha:n?L:void 0,borderWidth:n?AJ?.borderWidth:void 0,outline:n&&y0?{...y0,width:Math.max(0,AJ?.outlineWidth??1)}:void 0,surface:lJ,edgeClear:0.2,cursorLight:AJ?.cursorLight??!0,pointerLight:AJ?.pointerLight??!0,reflection:!n?void 0:{height:Q,live:Y,paint:(mJ,p0)=>{let nJ=u.getBoundingClientRect(),kJ={left:nJ.left+(nJ.width-f)/2-CJ,top:nJ.top+(nJ.height-m)/2-E0,width:f+2*CJ+S0,height:m+E0+g0};r7(mJ,(Z?u.closest(Z):null)??document.body,kJ,p0,{skip:(C0)=>C0===u||C0.hasAttribute("data-glass-skip")||!!V&&C0.matches(V),onStale:e0})}},refraction:n?{paint:(mJ)=>{mJ.translate(CJ,E0);let p0=e7(lJ),nJ=p0!==S.fill;S.fill=p0,mJ.fillStyle=p0,mJ.fillRect(-CJ,-E0,f+2*CJ+S0,m+E0+g0);let kJ=(Z?u.closest(Z):null)??document.body,C0=u.getBoundingClientRect(),V0=C0.left+(C0.width-f)/2,Y0=C0.top+(C0.height-m)/2,R0=mJ.canvas,I4=`${R0.width}:${R0.height}:${Math.round(V0*2)}:${Math.round(Y0*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,uJ=performance.now();if(!S.ctx)S.ctx=S.canvas.getContext("2d");let cJ={left:V0-CJ,top:Y0-E0,right:V0+f+CJ,bottom:Y0+m+g0},A0=V0-S.lx+scrollX-S.sx,L0=Y0-S.ly+scrollY-S.sy,eJ=S.pinned.filter((c0)=>{let B4=c0.getBoundingClientRect();return B4.width>0&&B4.height>0&&B4.right>cJ.left&&B4.left<cJ.right&&B4.bottom>cJ.top&&B4.top<cJ.bottom}),A=scrollX===S.sx&&scrollY===S.sy?eJ.every((c0)=>S.painted.includes(c0)):S.rigid&&!eJ.length&&!S.pins.some((c0)=>c0.right>A0-CJ&&c0.left<A0+f+CJ&&c0.bottom>L0-E0&&c0.top<L0+m+g0),dJ=!Y&&A&&S.size===`${R0.width}:${R0.height}`&&Math.abs(A0)<0.05&&Math.abs(L0)<0.05,FJ=mJ.getTransform(),q0=I4!==S.key,U0=!Y&&S.ex+S.ey>0&&A&&FJ.a===S.a&&FJ.d===S.d&&A0-CJ>S.box.left-0.05&&L0-E0>S.box.top-0.05&&A0+f+CJ<S.box.right+0.05&&L0+m+g0<S.box.bottom+0.05,I0=S.scrolled;if(S.scrolled=!1,S.near!==fJ.near)S.near=fJ.near,S.stale=!0;let OJ=uJ-S.at>(Y?12:120),b0=dJ&&I0,a0=!!S.ctx&&(S.stale||(U0?nJ:q0&&!dJ||OJ&&!b0));if(clearTimeout(S.timer),S.timer=0,S.ctx&&a0){S.stale=!1,S.key=I4,S.at=uJ,S.size=`${R0.width}:${R0.height}`,S.lx=V0,S.ly=Y0,S.sx=scrollX,S.sy=scrollY;let c0=Y?0:jJ,B4=Y?0:VJ,A5=Math.round(c0*FJ.a),L5=Math.round(B4*FJ.d);S.ex=A5,S.ey=L5,S.a=FJ.a,S.d=FJ.d,S.e=FJ.e,S.f=FJ.f,S.box={left:-CJ-c0,top:-E0-B4,right:f+CJ+c0,bottom:m+g0+B4};let r8={left:cJ.left-c0,top:cJ.top-B4,right:cJ.right+c0,bottom:cJ.bottom+B4};if(S.canvas.width!==R0.width+2*A5||S.canvas.height!==R0.height+2*L5)S.canvas.width=R0.width+2*A5,S.canvas.height=R0.height+2*L5;let p5=S.ctx;p5.setTransform(1,0,0,1,0,0),p5.clearRect(0,0,S.canvas.width,S.canvas.height),p5.setTransform(FJ.a,FJ.b,FJ.c,FJ.d,FJ.e+A5,FJ.f+L5);let Q5={pinned:[],touched:!1,loose:!1,text:!1,within:{left:V0,top:Y0,right:V0+f,bottom:Y0+m}};if(d4(p5,kJ,{origin:{left:V0,top:Y0},region:r8,pinnedIn:cJ,skip:(p4)=>p4===u||p4.hasAttribute("data-glass-skip")||!!fJ.near?.includes(p4)||!!V&&p4.matches(V),onStale:()=>{S.stale=!0,fJ.dirty=!0,IJ.wake()},found:Q5}),YJ.current.covers||YJ.current.surfaced==="hybrid")_5(Q5.text);if(Z4)e4({x:FJ.e+A5,y:FJ.f+L5,a:FJ.a,d:FJ.d});S.pinned=Q5.pinned,S.rigid=!Q5.loose,S.painted=[],S.pins=[];for(let p4 of Q5.touched?Q5.pinned:[]){let G4=p4.getBoundingClientRect();if(!(G4.width>0&&G4.height>0&&G4.right>cJ.left&&G4.left<cJ.right&&G4.bottom>cJ.top&&G4.top<cJ.bottom))continue;S.painted.push(p4),S.pins.push({left:G4.left-V0,top:G4.top-Y0,right:G4.right-V0,bottom:G4.bottom-Y0})}}mJ.save(),mJ.setTransform(1,0,0,1,0,0);let k4=U0&&!a0,E7=k4?-Math.round(S.ex+S.a*A0+S.e-FJ.e):-S.ex,S7=k4?-Math.round(S.ey+S.d*L0+S.f-FJ.f):-S.ey;if(mJ.drawImage(S.canvas,E7,S7),mJ.restore(),k4?!dJ||!I0&&uJ-S.at>l5.after:b0&&OJ&&!a0)T9((c0)=>S.timer=c0,()=>{S.stale=!0,fJ.repaint=!0,IJ.wake()});let R7=`${R0.width}:${R0.height}:${E7}:${S7}`,k7=R7!==S.read;if(S.read=R7,k4&&k7)N8=uJ;return a0||nJ||k7},refract:F0(44,37,s0)*Math.max(0,AJ?.refraction??1),magnify:Math.max(0,AJ?.magnify??0),dispersion:Math.max(0,AJ?.dispersion??0.12),blurCenter:Math.max(0,AJ?.clearBlur??0.35),blurEdge:Math.max(0,AJ?.clearBlurEdge??2.2),frost:zJ?0:o0,blur:zJ?zJ.frost??O4.frost:I5,blurMix:AJ?.frostMix,radial:AJ?.bendMode==="radial"?0.065*Math.max(0,AJ?.refraction??1):void 0,bezel:g}:void 0,screenX:Y4.left+Y4.width/2,screenY:Y4.top+Y4.height/2,scale:Y4.width/Math.max(f*C,0.001)}},drawn:()=>{if(T0)return;T0=!0,u.dataset.glassReady=""},lost:()=>{delete u.dataset.glassReady,fJ.grow=1}},E4=()=>u.matches(":disabled, [aria-disabled='true']"),e0=()=>{fJ.dirty=!0,IJ.wake()};h.current=e0,gJ.current=()=>{if(!U||u.matches(":disabled"))return;if(bJ&&ZJ.current==="merged"&&iJ.x>=z8)vJ=!0;else h0();e0()},rJ.current=()=>{if(!U||u.matches(":disabled"))return;if(z0)NJ.v+=r5.x,Z0.v+=r5.y;JJ=Math.max(0,J0.current??D8),IJ.light(fJ),e0()},F8.set(u,()=>{IJ.light(fJ),e0()}),_8.set(u,(x,oJ,K0)=>{if(W4!==K0)fJ.dirty=!0;W4=K0,fJ.pulled={x:0,y:0,sx:x,sy:oJ},fJ.repaint=!0,IJ.wake()});let W5=()=>{F8.delete(u),_8.delete(u)},S4=()=>{if(!U||E4())return;D0=!0,IJ.wake()},u4=()=>{D0=!1,IJ.wake()},b4=(x)=>{if(!U||x.pointerType!=="mouse"||E4())return;z0=!0,e0()},x4=()=>{D0=!1,z0=!1,e0()},l0=(B?u.closest(B):null)??u;if(l0!==u)fJ.pressArea=l0;l0.addEventListener("pointerdown",S4),l0.addEventListener("pointerup",u4),l0.addEventListener("pointercancel",u4),l0.addEventListener("pointerenter",b4),l0.addEventListener("pointerleave",x4);let N5=new IntersectionObserver(([x])=>{fJ.visible=x.isIntersecting,e0()});N5.observe(u);let f4=new ResizeObserver(e0);f4.observe(u),u.addEventListener("glass-measure",e0);let h4=new MutationObserver(e0);h4.observe(u,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let f5=(x)=>{let oJ=x.target instanceof Element?x.target:null;if(!oJ)S.scrolled=!0;else if(oJ.contains(u))S.stale=!0;else{let K0=oJ.getBoundingClientRect(),RJ=UJ.getBoundingClientRect();if(!(K0.right>RJ.left&&K0.left<RJ.right&&K0.bottom>RJ.top&&K0.top<RJ.bottom))return}fJ.repaint=!0,IJ.wake()};if(n)addEventListener("scroll",f5,{passive:!0,capture:!0});return IJ.add(fJ),()=>{IJ.remove(fJ),clearTimeout(S.timer),clearTimeout(v0),clearTimeout(D5),t0.clearRect(0,0,UJ.width,UJ.height),N5.disconnect(),f4.disconnect(),u.removeEventListener("glass-measure",e0),h4.disconnect(),removeEventListener("scroll",f5,{capture:!0}),l0.removeEventListener("pointerdown",S4),l0.removeEventListener("pointerup",u4),l0.removeEventListener("pointercancel",u4),l0.removeEventListener("pointerenter",b4),l0.removeEventListener("pointerleave",x4),delete u.dataset.glassReady,delete u.dataset.glassTone,u.style.removeProperty("--glass-bend");for(let x of xJ)for(let oJ of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])x.el.style.removeProperty(oJ);UJ.style.scale="",h.current=null,rJ.current=null,gJ.current=null,W5()}},[$,Z,Y,jJ,VJ,yJ,V,B,X,U,N,T]),r4.jsxs(r4.Fragment,{children:[r4.jsx(I7,{}),r4.jsx("canvas",{ref:QJ,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var x0={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:0.08,tight:28,pull:0.16,falloff:0.45,haze:16,crest:22,trough:8,wake:14,split:2},O9=120,E9=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,S9=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,s5=0.19;function R9($,J,K,j){let Z=(V)=>V*$*Math.exp(-V/K)+J*Math.exp(-2*V/K);if($*K/Math.E+J*Math.exp(-96/K)<s5)return 0;if(Z(j)>=s5)return j;let Y=Math.min(K,j);if(Z(Y)<s5)return Y;let F=j;for(let V=0;V<24;V++){let B=(Y+F)/2;if(Z(B)>=s5)Y=B;else F=B}return F}var Y5;function P8(){if(Y5!==void 0)return Y5;Y5=null;let $=document.createElement("canvas"),J=$.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),K=document.createElement("canvas"),j=K.getContext("2d");if(!J||!j)return null;let Z=(U,N)=>{let I=J.createShader(U);if(!I)return null;return J.shaderSource(I,N),J.compileShader(I),I},Y=Z(J.VERTEX_SHADER,E9),F=Z(J.FRAGMENT_SHADER,S9),V=J.createProgram();if(!Y||!F||!V)return null;if(J.attachShader(V,Y),J.attachShader(V,F),J.linkProgram(V),!J.getProgramParameter(V,J.LINK_STATUS)){for(let U of[Y,F])if(!J.getShaderParameter(U,J.COMPILE_STATUS))console.warn("[liquid-glass] gather shader failed to compile",J.getShaderInfoLog(U));return null}J.useProgram(V),J.bindBuffer(J.ARRAY_BUFFER,J.createBuffer()),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),J.STATIC_DRAW);let B=J.getAttribLocation(V,"aPos");J.enableVertexAttribArray(B),J.vertexAttribPointer(B,2,J.FLOAT,!1,0,0),J.uniform1i(J.getUniformLocation(V,"uPage"),0);let X={};for(let U of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])X[U]=J.getUniformLocation(V,U);return $.setAttribute("aria-hidden","true"),$.setAttribute("data-glass-skip",""),$.setAttribute("data-glass-gather",""),$.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",$.addEventListener("webglcontextlost",()=>{B5?.end(),Y5=null}),Y5={canvas:$,gl:J,at:X,tex:null,tw:0,th:0,picture:K,ctx:j},Y5}var w4=null,k9=["scroll","load","input","change","toggle","pointerover","pointerdown","focusin","focusout","keydown","animationstart","transitionrun","fullscreenchange"];function y9($,J,K){let j=(X)=>{let U=X instanceof Element?X:X instanceof Node?X.parentElement:null;for(;U;U=U.parentElement)if(U===J||K(U))return!1;return!0},Z=(X)=>X.some((U)=>{if(U.type==="attributes"&&U.attributeName?.startsWith("data-glass"))return!1;if(U.type==="childList"&&[...U.addedNodes,...U.removedNodes].every((N)=>N instanceof Element&&N.hasAttribute("data-glass-skip")))return!1;return j(U.target)}),Y=new AbortController,F=()=>{if(V.disconnect(),Y.abort(),w4===B)w4=null},V=new MutationObserver((X)=>void(Z(X)&&F())),B={key:$,keep:J,fresh:()=>!Z(V.takeRecords()),drop:F};V.observe(document.documentElement,{subtree:!0,childList:!0,characterData:!0,attributes:!0});for(let X of k9)addEventListener(X,(U)=>void(j(U.target)&&F()),{capture:!0,passive:!0,signal:Y.signal});document.fonts?.addEventListener("loadingdone",F,{signal:Y.signal}),w4=B}var B5=null;function w9($,J,K,j,Z){if(!v9())return null;let Y=n4(),F=P8();if(!Y||!F)return null;let{canvas:V,gl:B,at:X,picture:U,ctx:N}=F,I=Math.max(120,J.span??x0.span),G=I*x0.reach,T=Math.max(0,Math.floor($.x-G)),y=Math.max(0,Math.ceil(J.above??0),Math.floor($.y-G)),E=Math.min(innerWidth,Math.ceil($.x+G)),r=Math.min(innerHeight,Math.ceil($.y+G)),p=E-T,_=r-y;if(p<8||_<8)return null;let z=Math.min(2,devicePixelRatio||1),v=B5?.gather??0;B5?.end();let w=(n)=>n.hasAttribute("data-glass-skip")||!!J.skip?.(n),i=!1,d=()=>{if(!i)Z?.();i=!0,w4?.drop()},a=()=>{i=!1,N.setTransform(z,0,0,z,0,0),N.fillStyle=y4(document.body),N.fillRect(0,0,p,_),d4(N,document.body,{origin:{left:T,top:y},region:{left:T,top:y,right:E,bottom:r},skip:w,onStale:d}),B.texSubImage2D(B.TEXTURE_2D,0,0,0,B.RGBA,B.UNSIGNED_BYTE,U),B.generateMipmap(B.TEXTURE_2D)},$J=()=>document.getAnimations().some((n)=>{if(n.playState!=="running")return!1;let f=n.effect?.target;if(!f)return!1;for(let bJ=f;bJ;bJ=bJ.parentElement)if(w(bJ))return!1;let m=f.getBoundingClientRect();return m.width>0&&m.height>0&&m.right>T&&m.left<E&&m.bottom>y&&m.top<r}),WJ=Math.round(p*z),BJ=Math.round(_*z);for(let n of[U,V]){if(n.width!==WJ)n.width=WJ;if(n.height!==BJ)n.height=BJ}V.style.left=`${T}px`,V.style.top=`${y}px`,V.style.width=`${p}px`,V.style.height=`${_}px`,B.viewport(0,0,V.width,V.height),B.activeTexture(B.TEXTURE0);let _J=[T,y,p,_,z,scrollX,scrollY,y4(document.body)].join(),TJ=!Z&&!!F.tex&&w4?.key===_J&&w4.keep===J.keep&&w4.fresh()&&!$J();if(w4?.drop(),!F.tex||F.tw!==U.width||F.th!==U.height){if(F.tex)B.deleteTexture(F.tex);F.tex=B.createTexture(),B.bindTexture(B.TEXTURE_2D,F.tex),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_S,B.CLAMP_TO_EDGE),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_T,B.CLAMP_TO_EDGE),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MAG_FILTER,B.LINEAR),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MIN_FILTER,B.LINEAR_MIPMAP_LINEAR),B.texStorage2D(B.TEXTURE_2D,Math.floor(Math.log2(Math.max(U.width,U.height)))+1,B.RGBA8,U.width,U.height),F.tw=U.width,F.th=U.height}else B.bindTexture(B.TEXTURE_2D,F.tex);if(!TJ)a();if(Z&&!i&&!$J()&&![...document.querySelectorAll("video, canvas")].some((n)=>n!==V&&!J.keep?.contains(n)&&!n.closest("[data-glass-skip]")))y9(_J,J.keep,w);let t=performance.now(),s=k(I/600,0.25,1),QJ=0.5*G/Math.sqrt(x0.tight);B.uniform2f(X.uRes,p,_),B.uniform1f(X.uDpr,z),B.uniform2f(X.uO,$.x-T,$.y-y),B.uniform1f(X.uSpan,I),B.uniform1f(X.uReach,G),B.uniform1f(X.uScale,s),B.uniform1f(X.uWidth,QJ);let ZJ=x0.pull,jJ=x0.falloff*I,VJ=(J.haze??x0.haze)*s;B.uniform2f(X.uLean,ZJ,x0.falloff),B.uniform4f(X.uWave,J.haze??x0.haze,x0.crest,x0.trough,x0.wake),B.uniform1f(X.uSplit,x0.split);let yJ=J.keep?parseFloat(getComputedStyle(J.keep).borderTopLeftRadius)||0:0,YJ=Math.max(0,J.soft??0),h="",rJ=()=>{let n=J.keep?.getBoundingClientRect(),f=n?`${n.left},${n.top},${n.width},${n.height}`:"";if(!n||f===h)return;h=f,B.uniform4f(X.uKeep,n.left+n.width/2-T,n.top+n.height/2-y,n.width/2,n.height/2),B.uniform1f(X.uKeepR,Math.min(n.width/2,n.height/2,yJ));let m=J.keep instanceof HTMLElement&&J.keep.offsetWidth?n.width/J.keep.offsetWidth:1;B.uniform1f(X.uKeepSoft,YJ*m)};B.uniform4f(X.uKeep,0,0,0,0),B.uniform1f(X.uKeepR,0),B.uniform1f(X.uKeepSoft,0),rJ();let J0=performance.now(),gJ=!1,SJ=()=>{},B0=()=>{if(gJ)return;if(gJ=!0,SJ(),removeEventListener("scroll",UJ,{capture:!0}),removeEventListener("resize",B0),V.remove(),B5===u)B5=null},UJ=()=>{if(!j?.())B0()},u={end:B0,gather:v};B5=u;let t0=!0,IJ=()=>{if(gJ)return!1;let n=performance.now();if(!j?.()){if(i)a();else if(n-t>=O9){if(t=n,$J())a()}}if(J.keep?.isConnected&&!j?.())rJ();let f=K(n-J0,v,G);if(!f)return B0(),!1;u.gather=f.gather;let m=f.ring>0?G:R9(Math.abs(f.gather)*ZJ,Math.abs(f.haze)*VJ,jJ,G);if(m<=0){if(!t0)t0=!0,B.clearColor(0,0,0,0),B.clear(B.COLOR_BUFFER_BIT);return!0}t0=!1,B.uniform1f(X.uGather,f.gather),B.uniform1f(X.uHaze,f.haze),B.uniform1f(X.uFront,f.front),B.uniform1f(X.uRing,f.ring),B.clearColor(0,0,0,0),B.clear(B.COLOR_BUFFER_BIT);let bJ=Math.max(0,Math.floor(($.x-T-m-1)*z)),n0=Math.min(V.width,Math.ceil(($.x-T+m+1)*z)),u0=Math.max(0,Math.floor(($.y-y-m-1)*z)),lJ=Math.min(V.height,Math.ceil(($.y-y+m+1)*z)),_0=n0-bJ<V.width||lJ-u0<V.height;if(_0)B.enable(B.SCISSOR_TEST),B.scissor(bJ,V.height-lJ,Math.max(0,n0-bJ),Math.max(0,lJ-u0));if(B.drawArrays(B.TRIANGLES,0,3),_0)B.disable(B.SCISSOR_TEST);return!0};return addEventListener("scroll",UJ,{capture:!0,passive:!0}),addEventListener("resize",B0),B.clearColor(0,0,0,0),B.clear(B.COLOR_BUFFER_BIT),document.body.appendChild(V),SJ=Y.drive(IJ),{end:B0,canvas:V}}function v9(){if(typeof window>"u"||document.hidden)return!1;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;return!!n4()&&!!P8()}var G8=2;function H8($,J={}){let K=0,j=0,Z=0,Y=0,F=!1,V=w9($,J,(B,X,U)=>({gather:K,haze:j,front:Z*U,ring:Y}),()=>F);return V&&{lean:(B,X=B)=>{K=k(B,0,G8),j=k(X)},ripple:(B,X)=>{Z=k(B),Y=k(X,0,G8)},still:()=>void(F=!0),end:V.end,canvas:V.canvas}}var w5={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var T8={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function u9($){for(let J in w5)if(w5[J]===$)return T8[J];return $}var M5={colour:0.6,blur:0.35,trail:0.5};function O8($){let J={...$};if(J.strength*=M5.colour,J.rimStrength*=M5.colour,J.hairlineOpacity*=M5.colour,J.gatherGlow*=M5.colour,J.blur*=M5.blur,J.blurBehind*=M5.trail,$.palette===w5.mono||$.palette===T8.mono)J.hairlineOpacity=0;return J.palette=u9($.palette),J}function E8($){let J={type:$,anticipation:0.5,travel:2.28,launchGap:0,linger:-0.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:0.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:0.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:0.92,rimWidth:14,rimUnevenness:1,rimStrength:0.82,rimSoftness:343,cornerRadius:62,rimPulse:0.6,hairlineWidth:1.5,hairlineOpacity:0.9,hairlineWhite:0.95,hairlineLinger:0.47,hairlineFade:3,orientation:0.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:w5.colorful};if($!=="center")return J;return{...J,anticipation:0.25,travel:3.43,rimFade:2.51,hairlineLinger:0.96,strength:0.6,rimStrength:0.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:0.64,palette:w5.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function P7($){return $.anticipation+Math.max($.travel*0.6,$.linger+$.rimFade,$.linger+$.hairlineLinger+$.hairlineFade,$.particleLife)}function H7($,J,K,j){let Z=(Y,F,V)=>{let B=1-Y;return 3*B*B*Y*F+3*B*Y*Y*V+Y*Y*Y};return(Y)=>{if(Y<=0)return 0;if(Y>=1)return 1;let F=0,V=1;for(let B=0;B<24;B++){let X=(F+V)/2;if(Z(X,$,K)<Y)F=X;else V=X}return Z((F+V)/2,J,j)}}var S8=H7(0.22,1,0.36,1),y5=[0.22,1,0.36,1],A8=S8;function b9($){let J=$.easeX1??0.22,K=$.easeY1??1,j=$.easeX2??0.36,Z=$.easeY2??1;if(J===0.22&&K===1&&j===0.36&&Z===1)return S8;if(J!==y5[0]||K!==y5[1]||j!==y5[2]||Z!==y5[3])y5=[J,K,j,Z],A8=H7(Math.min(Math.max(J,0),1),K,Math.min(Math.max(j,0),1),Z);return A8}var L8=H7(0.42,0,0.58,1),i0=($,J,K)=>{let j=Math.min(Math.max((K-$)/(J-$),0),1);return j*j*(3-2*j)};function A7(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var X5=60,x9=1.4,f9=0.22,h9=0.5,m9=100,g9=0.45,p9=0.2,c9=0.55;function R8($,J,K,j,Z,Y,F){let V=P7(Z),B=Math.min(Math.max($,0),1)*V,X=B-Z.anticipation,U=i0(0,Math.max(Z.anticipation,0.001),B),N=Math.min(Math.max(X/Z.travel,0),1),I=b9(Z)(N),G=Z.type==="center",T=Z.type==="horizontal",y=G?1:x9,E=J.x+J.w/2,r=J.y+J.h/2,p=Math.min(J.w,J.h)/2,_=T?J.h:J.w,z=G?0:Math.max(0,_/2-p),v=T?Math.PI/2:0,w=Math.cos(v),i=Math.sin(v),d=0;if(!G&&Y){let J0=T?Y.y-r:Y.x-E;d=Math.min(Math.max(J0/Math.max(_/2,1),-1),1)}let a=d*_/2*Z.orientation,$J=d*Z.orientation*g9,WJ=v+$J,BJ=i0(0,0.45,I),_J=Math.cos(WJ),TJ=Math.sin(WJ),t=0;for(let J0=0;J0<4;J0++){let gJ=(J0&1?K:0)-E-a*w,SJ=(J0&2?j:0)-r-a*i;t=Math.max(t,Math.hypot((_J*gJ+TJ*SJ)*y,-TJ*gJ+_J*SJ))}let s=t+(Z.swell+X5)*y,QJ=1-i0(p9,c9,N),ZJ=p+Math.max(Z.launchGap,0),jJ=X<0?ZJ+Z.inhale*(1-U):ZJ+(s+m9-ZJ)*I,VJ=Math.min(h9*Math.max(Z.gatherGlow,0),1),yJ=p-Z.rimSoftness,YJ=t+(Z.rimSoftness+Z.swell)*y,h=F??A7(),rJ=i0(0,0.1,I);return h.ox=E+a*rJ*w,h.oy=r+a*rJ*i,h.tilt=v+$J*rJ,h.spine=z*(1-BJ),h.radius=jJ,h.moved=I,h.squash=1+(y-1)*i0(0,0.5,I),h.time=B,h.energy=i0(0,0.05,N)*QJ,h.swell=Z.swell*i0(0,0.3,I),h.width=K,h.height=j,h.gravity=Z.pull*U*(1-i0(0,f9,X)),h.glow=X<0?VJ*U:(VJ+(1-VJ)*i0(0,0.07,N))*QJ,h.clearRadius=yJ+(YJ-yJ)*L8((X-Z.linger)/Math.max(Z.rimFade,0.01)),h.hairClearRadius=yJ+(YJ-yJ)*L8((X-Z.linger-Z.hairlineLinger)/Math.max(Z.hairlineFade,0.01)),h.rim=Z.rimStrength*i0(0,0.1,N)*(1-i0(0.9,1,B/V)),h.sparkle=i0(0,Math.max(Z.anticipation,0.001)*0.35,B),h.flying=Math.max(X,0),h.launched=X>0,h.hasCleared=jJ>s,h.ring=G,h.sideways=T,h.hold=G?p:0,h}var l4=7,d9=new Float32Array(l4*3),G7=($,J,K)=>{let j=Math.sin($*J+K)*43758.5453;return j-Math.floor(j)};function k8($,J,K,j,Z){let Y=Math.max(J/2-j,0),F=Math.max(K/2-j,0),V=4*(Y+F+0.5*Math.PI*j),B=d9;for(let X=0;X<l4;X++){let U=G7(X,12.9898,1.3),N=G7(X,78.233,4.1),I=G7(X,39.425,2.7),G=V*(X+0.35*U)/l4+$*(-22+44*N)*(1+2*Z),T=V/l4*(0.2+0.25*I),y=(0.25+0.3*Z)*Math.sin($*(1.1+1.2*U)*(1+Z)+X*2.4);B[X*3]=G,B[X*3+1]=T,B[X*3+2]=(0.2+2.6*N)*(1+y)}return B}var i9=0.22,n9=0.3,o5=($,J,K)=>{let j=Math.sin($*12.9898+J*78.233+K*37.719)*43758.5453;return j-Math.floor(j)};function y8($){let J=[];for(let K=0;K<Math.round($.particleCount);K++){let j=K+1,Z=(F)=>j*F%1,Y=Z(0.5497004779);J.push({index:j,column:(Z(0.7548776662)*2-1)*0.92,heading:Z(0.7548776662)*2*Math.PI,pace:0.35+0.72*Math.sqrt(Z(0.8191725134)),drift:15+50*Z(0.6710436067),sway:3+11*Z(0.4142135624),swayRate:2.5+3.5*Z(0.7320508076),twinkleRate:8+12*Z(0.2360679775),phase:Z(0.6180339887)*2*Math.PI,life:$.particleLife*(0.4+0.6*Z(0.6457513111)),size:$.particleSize*(0.55+0.45*Y*Y),brightness:0.3+0.7*Z(0.6055512755),hop:0.16+0.14*Z(0.1231056256),hopOffset:Z(0.472135955)})}return J}function w8($,J,K,j,Z={x:0,y:0,a:0}){let Y=0.5+0.5*Math.sin(J.time*$.twinkleRate+$.phase),F=$.brightness*(0.7+0.3*Y),V=Math.min(Math.max(j.particleSpread,0),1),B=K.x+K.w/2,X=K.y+K.h/2;if(!J.launched){let _=J.time/$.hop+$.hopOffset,z=Math.floor(_),v=_-z,w=i0(0,0.25,v)*(1-i0(0.55,1,v)),i=1-i0(j.anticipation*0.75,j.anticipation,J.time),d=J.sparkle*w*i*F*j.gatherDots;if(J.ring){let h=o5($.index,z,1)*2*Math.PI,rJ=Math.min(K.w,K.h)/2+j.particleGap+j.particleFlight,gJ=rJ+Math.max(j.particleReach-rJ,0)*o5($.index,z,2)-j.particleFlight*v*v;return Z.x=B+Math.cos(h)*gJ,Z.y=X+Math.sin(h)*gJ,Z.a=d,Z}let a=(J.sideways?K.h:K.w)/2,$J=(J.sideways?K.w:K.h)/2,WJ=(o5($.index,z,1)*2-1)*(a+24),BJ=j.particleGap+j.particleFlight,_J=BJ+Math.max(j.particleReach-BJ,0)*o5($.index,z,2),TJ=Math.min(K.w,K.h)/2,t=$J+_J,s=Math.min(Math.max(WJ,-a+TJ),a-TJ),QJ=J.sideways?B+t:B+WJ,ZJ=J.sideways?X+WJ:X-t,jJ=(J.sideways?B+$J:B+s)-QJ,VJ=(J.sideways?X+s:X-$J)-ZJ,yJ=Math.max(Math.hypot(jJ,VJ),1),YJ=j.particleFlight*v*v;return Z.x=QJ+jJ/yJ*YJ,Z.y=ZJ+VJ/yJ*YJ,Z.a=d,Z}let N=(1-i0($.life*0.55,$.life,J.flying))*F,I=$.sway*Math.sin($.swayRate*J.flying+$.phase)*Math.min(J.flying/0.25,1);if(J.ring){let _=Math.min(K.w,K.h)/2,z=_+((J.radius-_)*$.pace+$.drift*J.flying)*V,v=Math.cos($.heading),w=Math.sin($.heading);return Z.x=J.ox+v*z-w*I,Z.y=J.oy+w*z+v*I,Z.a=N,Z}let G=Math.min(K.w,K.h)/2,T=1+i9*J.moved*$.pace*V,y=$.column*(J.sideways?K.h:K.w)/2*T+I,E=(G+(J.radius-G)*$.pace*V)*(1-n9*$.column*$.column)+$.drift*J.flying*V,r=Math.cos(J.tilt),p=Math.sin(J.tilt);return Z.x=J.ox+r*y+p*E,Z.y=J.oy+p*y-r*E,Z.a=N,Z}function a5($){let J=(B)=>{let X=B/255;return X<=0.04045?X/12.92:Math.pow((X+0.055)/1.055,2.4)},[K,j,Z]=[J($[0]),J($[1]),J($[2])],Y=Math.cbrt(0.4122214708*K+0.5363325363*j+0.0514459929*Z),F=Math.cbrt(0.2119034982*K+0.6806995451*j+0.1073969566*Z),V=Math.cbrt(0.0883024619*K+0.2817188376*j+0.6299787005*Z);return[0.2104542553*Y+0.793617785*F-0.0040720468*V,1.9779984951*Y-2.428592205*F+0.4505937099*V,0.0259040371*Y+0.7827717662*F-0.808675766*V]}var L7=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,r9=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,l9=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,s9=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${l4}];
out vec4 outColor;

const float coverZone = ${X5.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${l4}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,o9=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,a9=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function v8($,J,K){let j=$.createShader(J);if($.shaderSource(j,K),$.compileShader(j),!$.getShaderParameter(j,$.COMPILE_STATUS))throw Error(`${J===$.VERTEX_SHADER?"vertex":"fragment"} shader: ${$.isContextLost()?"context lost":$.getShaderInfoLog(j)}`);return j}function t5($,J,K){let j=$.createProgram();if($.attachShader(j,v8($,$.VERTEX_SHADER,J)),$.attachShader(j,v8($,$.FRAGMENT_SHADER,K)),$.bindAttribLocation(j,0,"aPos"),$.bindAttribLocation(j,0,"aDot"),$.linkProgram(j),!$.getProgramParameter(j,$.LINK_STATUS))throw Error($.getProgramInfoLog(j)||"link");let Z=new Map;return{p:j,loc:(F)=>{if(!Z.has(F))Z.set(F,$.getUniformLocation(j,F));return Z.get(F)}}}var t9=["uC0","uC1","uC2","uR0","uR1","uR2"],s4=7;function u8($){let J=$;return{w:J.naturalWidth||J.videoWidth||J.displayWidth||J.width||1,h:J.naturalHeight||J.videoHeight||J.displayHeight||J.height||1}}class T7{canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;constructor($,J={}){this.canvas=$;this.alpha=!!J.alpha;let K=$.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!K,this.gl=K,!K){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=t5(K,L7,s9),this.blur=t5(K,L7,r9),this.copy=t5(K,L7,l9),this.dot=t5(K,o9,a9),this.quad=K.createBuffer(),K.bindBuffer(K.ARRAY_BUFFER,this.quad),K.bufferData(K.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),K.STATIC_DRAW),this.dots=K.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has($){return!!this.screens[$]}texture($,J,K,j=!1){let Z=this.gl,Y=Z.createTexture();if(Z.bindTexture(Z.TEXTURE_2D,Y),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),K)Z.texImage2D(Z.TEXTURE_2D,0,Z.RGBA,Z.RGBA,Z.UNSIGNED_BYTE,K);else Z.texImage2D(Z.TEXTURE_2D,0,Z.RGBA,$,J,0,Z.RGBA,Z.UNSIGNED_BYTE,null);if(Z.texParameteri(Z.TEXTURE_2D,Z.TEXTURE_MIN_FILTER,j?Z.LINEAR_MIPMAP_LINEAR:Z.LINEAR),Z.texParameteri(Z.TEXTURE_2D,Z.TEXTURE_MAG_FILTER,Z.LINEAR),Z.texParameteri(Z.TEXTURE_2D,Z.TEXTURE_WRAP_S,Z.CLAMP_TO_EDGE),Z.texParameteri(Z.TEXTURE_2D,Z.TEXTURE_WRAP_T,Z.CLAMP_TO_EDGE),j)Z.generateMipmap(Z.TEXTURE_2D);return Y}target($,J){let K=this.gl,j=this.texture($,J),Z=K.createFramebuffer();return K.bindFramebuffer(K.FRAMEBUFFER,Z),K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,j,0),{tex:j,fb:Z,w:$,h:J}}drop($){if(!$)return;this.gl.deleteTexture($.tex),this.gl.deleteFramebuffer($.fb)}quadDraw($){let J=this.gl;J.useProgram($.p),J.bindBuffer(J.ARRAY_BUFFER,this.quad),J.enableVertexAttribArray(0),J.vertexAttribPointer(0,2,J.FLOAT,!1,0,0),J.drawArrays(J.TRIANGLE_STRIP,0,4)}blurred($,J,K,j,Z){let Y=this.gl,F=J/this.sizePt.w,V=j*F,B=Math.max(1,Math.round(V/5)),X=Math.max(1,Math.round(J/B)),U=Math.max(1,Math.round(K/B)),N=Z;if(!N||N.w!==X||N.h!==U)this.drop(N),N=this.target(X,U);let I=this.scratch(X,U);Y.viewport(0,0,X,U),Y.bindFramebuffer(Y.FRAMEBUFFER,N.fb),Y.activeTexture(Y.TEXTURE0),Y.bindTexture(Y.TEXTURE_2D,$),Y.useProgram(this.copy.p),Y.uniform1i(this.copy.loc("uTex"),0),Y.uniform1f(this.copy.loc("uLod"),Math.log2(B)),this.quadDraw(this.copy);let G=V/B;return Y.useProgram(this.blur.p),Y.uniform1i(this.blur.loc("uTex"),0),Y.uniform1f(this.blur.loc("uSigma"),Math.max(G,0.01)),Y.bindFramebuffer(Y.FRAMEBUFFER,I.fb),Y.bindTexture(Y.TEXTURE_2D,N.tex),Y.uniform2f(this.blur.loc("uStep"),1/X,0),this.quadDraw(this.blur),Y.bindFramebuffer(Y.FRAMEBUFFER,N.fb),Y.bindTexture(Y.TEXTURE_2D,I.tex),Y.uniform2f(this.blur.loc("uStep"),0,1/U),this.quadDraw(this.blur),Y.bindFramebuffer(Y.FRAMEBUFFER,null),N}scratches=new Map;scratch($,J){let K=`${$}x${J}`,j=this.scratches.get(K);if(!j){for(let[Z,Y]of this.scratches){if(this.scratches.size<2)break;this.drop(Y),this.scratches.delete(Z)}j=this.target($,J),this.scratches.set(K,j)}return j}setScreen($,J,K,j,Z="content"){if(!this.ok)return;let Y=this.gl,{w:F,h:V}=u8($);this.sizePt.w=J,this.sizePt.h=K;let B=this.screens[Z];if(B&&(B.w!==F||B.h!==V))this.dropScreen(B),B=null;if(!B)B={sharp:this.texture(F,V,$,!0),near:null,far:null,w:F,h:V};else Y.bindTexture(Y.TEXTURE_2D,B.sharp),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),Y.texSubImage2D(Y.TEXTURE_2D,0,0,0,Y.RGBA,Y.UNSIGNED_BYTE,$),Y.generateMipmap(Y.TEXTURE_2D);B.near=this.blurred(B.sharp,B.w,B.h,s4,B.near),B.far=this.blurred(B.sharp,B.w,B.h,Math.max(j,s4),B.far),this.screens[Z]=B,this.farBlur=j}setSize($,J){this.sizePt.w=Math.max($,1),this.sizePt.h=Math.max(J,1)}clearScreen($){if(!this.ok)return;this.dropScreen(this.screens[$]),this.screens[$]=null}dropScreen($){if(!$)return;this.gl.deleteTexture($.sharp),this.drop($.near),this.drop($.far)}patchScreen($,J,K,j){if(!this.ok)return;let Z=this.screens[$];if(!Z)return;let{w:Y,h:F}=u8(J);if(K<0||j<0||K+Y>Z.w||j+F>Z.h)return;let V=this.gl;V.bindTexture(V.TEXTURE_2D,Z.sharp),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),V.texSubImage2D(V.TEXTURE_2D,0,K,j,V.RGBA,V.UNSIGNED_BYTE,J),V.generateMipmap(V.TEXTURE_2D)}reblur($){if(!this.ok)return;let J=this.screens[$];if(!J)return;J.near=this.blurred(J.sharp,J.w,J.h,s4,J.near),J.far=this.blurred(J.sharp,J.w,J.h,Math.max(this.farBlur,s4),J.far)}setBlur($){if(!this.ok||$===this.farBlur)return;this.farBlur=$;for(let J of[this.screens.content,this.screens.revealed])if(J)J.far=this.blurred(J.sharp,J.w,J.h,Math.max($,s4),J.far)}clear(){if(!this.ok)return;let $=this.gl;$.bindFramebuffer($.FRAMEBUFFER,null),$.viewport(0,0,this.canvas.width,this.canvas.height),$.clearColor(0,0,0,0),$.clear($.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let $=this.gl;this.blank=$.createTexture(),$.bindTexture($.TEXTURE_2D,this.blank),$.texImage2D($.TEXTURE_2D,0,$.RGBA,1,1,0,$.RGBA,$.UNSIGNED_BYTE,new Uint8Array(4)),$.texParameteri($.TEXTURE_2D,$.TEXTURE_MIN_FILTER,$.NEAREST),$.texParameteri($.TEXTURE_2D,$.TEXTURE_MAG_FILTER,$.NEAREST)}return this.blank}render($,J,K,j,Z={}){if(!this.ok)return;let Y=this.screens.content;if(!Y&&!this.alpha)return;if(!$&&this.alpha){this.clear();return}let F=Z.same?Y:this.screens.revealed??Y,V=this.gl,B=this.canvas.width,X=this.canvas.height;V.bindFramebuffer(V.FRAMEBUFFER,null),V.viewport(0,0,B,X),V.disable(V.BLEND);let U=this.main;V.useProgram(U.p);let N=Y?null:this.blankTexture();for(let _=0;_<6;_++){let z=_<3?Y:F,v=!z?N:_%3===0?z.sharp:_%3===1?z.near.tex:z.far.tex;V.activeTexture(V.TEXTURE0+_),V.bindTexture(V.TEXTURE_2D,v),V.uniform1i(U.loc(t9[_]),_)}V.uniform2f(U.loc("uSize"),this.sizePt.w,this.sizePt.h),V.uniform2f(U.loc("uPx"),B,X);let I=!!$;if(V.uniform1i(U.loc("uLive"),I?1:0),!$){V.uniform1i(U.loc("uRevealed"),0),this.quadDraw(U);return}let G=Y?Math.min(Math.max(Z.gain??1,0),1):0,T=$.energy*G,y=$.gravity*G,E=this.field;E[0]=$.ox,E[1]=$.oy,E[2]=$.spine,E[3]=$.radius,E[4]=$.squash,E[5]=$.time,E[6]=T,E[7]=$.swell,E[8]=$.width,E[9]=$.height,E[10]=y,E[11]=$.glow,E[12]=$.clearRadius,E[13]=$.rim,E[14]=$.tilt,E[15]=$.ring?1:0,E[16]=$.hold,E[17]=$.launched?1:0,E[18]=$.hairClearRadius,V.uniform1fv(U.loc("uF"),E);let r=T>0;V.uniform1i(U.loc("uContent"),$.hasCleared?0:1),V.uniform1i(U.loc("uRevealed"),$.launched?1:0),V.uniform1i(U.loc("uLens"),r||y>0?1:0),V.uniform1i(U.loc("uSame"),Z.same||F===Y?1:0),V.uniform1i(U.loc("uRound"),Z.round?1:0),V.uniform1f(U.loc("uFloor"),Math.min(Math.max(Z.floor??(this.alpha?0:1),0),1)),V.uniform1f(U.loc("uRelease"),Math.max(Z.release??0,0)),V.uniform1f(U.loc("uAmplitude"),J.amplitude),V.uniform1f(U.loc("uLensWidth"),J.lensWidth),V.uniform1f(U.loc("uAberration"),J.aberration),V.uniform1f(U.loc("uBlur"),r?Math.max(J.blur,s4):0),V.uniform1f(U.loc("uBlurAhead"),J.blurAhead),V.uniform1f(U.loc("uBlurBehind"),J.blurBehind),V.uniform1f(U.loc("uNear"),s4);let p=Math.min(J.palette.colors.length,9);if(this.palKey!==J.palette){this.palKey=J.palette;for(let _=0;_<p;_++)this.pal.set(a5(J.palette.colors[_]),_*3);this.ahead.set(a5(J.palette.ahead)),this.behind.set(a5(J.palette.behind))}if(V.uniform3fv(U.loc("uPal"),this.pal),V.uniform1i(U.loc("uPalCount"),Math.max(p,1)),V.uniform3fv(U.loc("uAhead"),this.ahead),V.uniform3fv(U.loc("uBehind"),this.behind),V.uniform1f(U.loc("uLead"),J.lead),V.uniform1f(U.loc("uTail"),J.tail),V.uniform1f(U.loc("uStrength"),J.strength),V.uniform1f(U.loc("uRimWidth"),J.rimWidth),V.uniform1f(U.loc("uRimSoftness"),J.rimSoftness),V.uniform1f(U.loc("uCorner"),J.cornerRadius),V.uniform1f(U.loc("uUneven"),J.rimUnevenness),V.uniform1f(U.loc("uPulse"),J.rimPulse),V.uniform1f(U.loc("uHairW"),J.hairlineWidth),V.uniform1f(U.loc("uHairO"),J.hairlineOpacity),V.uniform1f(U.loc("uHairWhite"),J.hairlineWhite),V.uniform1f(U.loc("uLight"),Z.light?1:0),V.uniform3fv(U.loc("uLumps"),K),this.quadDraw(U),j&&j.count>0){let _=this.dot;V.enable(V.BLEND),V.blendFunc(V.ONE,V.ONE_MINUS_SRC_ALPHA),V.useProgram(_.p),V.uniform2f(_.loc("uSize"),this.sizePt.w,this.sizePt.h);let z=B/this.sizePt.w;if(V.uniform1f(_.loc("uScale"),z),V.uniform1f(_.loc("uLight"),Z.light?1:0),V.uniform1f(_.loc("uPoint"),Math.ceil((J.particleSize+1)*z)+2),V.bindBuffer(V.ARRAY_BUFFER,this.dots),this.dotsSize<j.data.length)V.bufferData(V.ARRAY_BUFFER,j.data.byteLength,V.DYNAMIC_DRAW),this.dotsSize=j.data.length;V.bufferSubData(V.ARRAY_BUFFER,0,j.data,0,j.count*3),V.enableVertexAttribArray(0),V.vertexAttribPointer(0,3,V.FLOAT,!1,0,0),V.drawArrays(V.POINTS,0,j.count),V.disable(V.BLEND)}}prime($,J,K,j,Z={}){if(!this.ok)return;let Y=this.gl;Y.enable(Y.SCISSOR_TEST),Y.scissor(0,0,1,1),this.render($,J,K,j,Z),Y.disable(Y.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let $=this.gl;if(this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank)$.deleteTexture(this.blank);this.blank=null;for(let J of this.scratches.values())this.drop(J);this.scratches.clear();for(let J of[this.main,this.blur,this.copy,this.dot])$.deleteProgram(J.p);$.deleteBuffer(this.quad),$.deleteBuffer(this.dots)}}var e9=["top","bottom","left","right","center"],Q7={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:0.5,linger:0.5,drag:0.2,dragCurve:3,dragHaze:1,warm:3000,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:0.08,tight:15,curve:0.4,alpha:1.1,brightness:1.8,dim:1.8,swell:0.3,palette:{a:[0.3868,0.4775,0.9051],b:[0.3987,0.2431,0.0931],c:[0.5,0.5,0.5],d:[0.4333,0.0268,0.7671]}},O7=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,x8=200,J7=["pointerdown","wheel","keydown"],J$=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,$$=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,U5;function Q$(){if(U5!==void 0)return U5;U5=null;let $=document.createElement("canvas"),J=$.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!J)return null;let K=(B,X)=>{let U=J.createShader(B);if(!U)return null;return J.shaderSource(U,X),J.compileShader(U),U},j=K(J.VERTEX_SHADER,J$),Z=K(J.FRAGMENT_SHADER,$$),Y=J.createProgram();if(!j||!Z||!Y)return null;if(J.attachShader(Y,j),J.attachShader(Y,Z),J.linkProgram(Y),!J.getProgramParameter(Y,J.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",J.getShaderInfoLog(Z)),null;J.useProgram(Y),J.bindBuffer(J.ARRAY_BUFFER,J.createBuffer()),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let F=J.getAttribLocation(Y,"a");J.enableVertexAttribArray(F),J.vertexAttribPointer(F,2,J.FLOAT,!1,0,0);let V={};for(let B of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])V[B]=J.getUniformLocation(Y,B);return $.setAttribute("aria-hidden","true"),$.setAttribute("data-glass-skip",""),$.setAttribute("data-sweep-band",""),$.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",$.addEventListener("webglcontextlost",()=>{$.remove(),U5=void 0}),f8(),U5={canvas:$,gl:J,at:V,hue:Math.random()*0.4,born:performance.now()},U5}function f8(){if(document.querySelector("style[data-sweep-css]"))return;let $=document.createElement("style");$.setAttribute("data-sweep-css",""),$.textContent=O7,document.head.appendChild($)}function $7($){let J=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),K=J.nextNode();while(K){let j=!0;if(!$.has(K)&&!K.hasAttribute("data-glass-gather")&&!K.hasAttribute("data-sweep-band")){let Z=getComputedStyle(K),Y=Z.getPropertyValue("view-transition-name");if(Y&&Y!=="none")K.setAttribute("data-sweep-unnamed",""),$.add(K);j=Z.display!=="none"}K=j?J.nextNode():Z$(J)}}function Z$($){do if($.nextSibling())return $.currentNode;while($.parentNode());return null}function h8($){for(let J of $)J.removeAttribute("data-sweep-unnamed");$.clear()}var v5,K$=334836,q$=9000000,j$={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function V$(){if(v5!==void 0)return v5;v5=null;let $=document.createElement("canvas"),J=new T7($,{alpha:!0});if(!J.ok)return null;$.setAttribute("aria-hidden","true"),$.setAttribute("data-glass-skip",""),$.setAttribute("data-sweep-band",""),$.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let K=()=>{let Z=document.createElement("canvas");return Z.setAttribute("aria-hidden","true"),Z.setAttribute("data-glass-skip",""),Z.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",Z},j={canvas:$,renderer:J,pictures:[K(),K()],cut:null};$.addEventListener("webglcontextlost",()=>{$.remove();for(let Z of j.pictures)Z.remove();v5=void 0}),f8();try{let Z=document.createElement("style");Z.setAttribute("data-sweep-cut",""),document.head.appendChild(Z);let Y=Z.sheet;if(Y)Y.insertRule("html[data-sweep]::view-transition-old(root) {}",0),Y.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),j.cut=[Y.cssRules[0],Y.cssRules[1]]}catch{}return v5=j,j}var Y$=($)=>{let[J,K,j]=g8($);return[J*255,K*255,j*255]},e5=($,J,K)=>[$[0]+(J[0]-$[0])*K,$[1]+(J[1]-$[1])*K,$[2]+(J[2]-$[2])*K];function B$($,J){if($){let[j,Z,Y,F]=[0,1,2,3].map((V)=>Y$($[V%$.length]));return{colors:[Z,Y,j,F,Z,e5(Y,F,0.5),e5(Z,j,0.5)],ahead:F,behind:j}}let K=(j)=>[0,1,2].map((Z)=>k(J.a[Z]+J.b[Z]*Math.cos(2*Math.PI*(J.c[Z]*j+J.d[Z])))*255);return{colors:[0,1,2,3,4,5,6].map((j)=>K(j/7)),ahead:e5(K(0.2),[255,255,255],0.45),behind:e5(K(0.7),[0,0,0],0.3)}}var o4=null;function M$($){if(!o4){let Y=document.createElement("canvas");Y.width=Y.height=1,o4=Y.getContext("2d",{willReadFrequently:!0})}if(!o4)return!1;o4.clearRect(0,0,1,1),o4.fillStyle=$,o4.fillRect(0,0,1,1);let[J,K,j]=o4.getImageData(0,0,1,1).data,Z=(Y)=>(Y/=255)<=0.04045?Y/12.92:Math.pow((Y+0.055)/1.055,2.4);return 0.2126*Z(J)+0.7152*Z(K)+0.0722*Z(j)>0.3}function X$({point:$,keep:J,under:K,span:j,above:Z,work:Y,change:F,S:V,from:B,colors:X,taken:U,engine:N,w:I}){a4=!0;let G=J instanceof HTMLElement?J:null,T=G?.contains(document.activeElement)?document.activeElement:null;if(G)G.inert=!0;let y=()=>{if(!G||!G.inert)return;if(G.inert=!1,T?.isConnected&&document.activeElement===document.body)T.focus({preventScroll:!0})},{canvas:E,renderer:r,pictures:p}=I,_=document.documentElement,z=innerWidth,v=innerHeight,w=U?.lean.canvas.isConnected?U:null,i=!w,d=w?w.lean:i?null:c8($,j,J,Z),a=w?.gather??0,$J=w?.haze??0,WJ=d8(J,$,V.sink,a),BJ=()=>V.beat>0?F5(V.beat):void 0,_J=B==="center",TJ=_J?"center":B==="left"||B==="right"?"horizontal":"vertical",t=B==="right",s=B==="top",QJ=k(Math.sqrt(z*v/K$),0.6,2.2),ZJ=z/QJ,jJ=v/QJ,VJ=E8(TJ),yJ=VJ;for(let[l,XJ]of Object.entries({..._J&&!i?j$:null,...V.wave}))if(typeof XJ==="number"&&Number.isFinite(XJ))yJ[l]=XJ;VJ.palette=B$(X,V.palette),VJ.cornerRadius=0,VJ.hairlineWidth/=Math.sqrt(QJ),VJ.particleSize/=Math.sqrt(QJ);let YJ=M$(y4(document.body)),h=YJ?O8(VJ):VJ,rJ=P7(h),J0=y8(h),gJ={data:new Float32Array(J0.length*3),count:0},SJ=A7(),B0={x:0,y:0,a:0},UJ=_J&&K?.isConnected?K.getBoundingClientRect():null,u=t?z-$.x:$.x,t0=s?v-$.y:$.y,IJ;if(_J)IJ=UJ&&UJ.width>0?{x:UJ.left,y:UJ.top,w:UJ.width,h:UJ.height}:{x:u-29*QJ,y:t0-29*QJ,w:58*QJ,h:58*QJ};else if(TJ==="horizontal"){let l=v-48*QJ;IJ={x:-20*QJ,y:(v-l)/2,w:40*QJ,h:l}}else{let l=z-48*QJ;IJ={x:(z-l)/2,y:v-20*QJ,w:l,h:40*QJ}}let n={x:IJ.x/QJ,y:IJ.y/QJ,w:IJ.w/QJ,h:IJ.h/QJ},f=Math.min(2,devicePixelRatio||1,Math.sqrt(q$/(z*v))),m=Math.max(1,Math.round(z*f)),bJ=Math.max(1,Math.round(v*f)),n0=(l)=>l.hasAttribute("data-glass-skip")||l===J,u0=(l,XJ)=>{let o=p[l];if(!o.isConnected)document.body.appendChild(o);if(o.width!==m||o.height!==bJ)o.width=m,o.height=bJ;let GJ=o.getContext("2d");if(!GJ)return!1;return GJ.setTransform(t?-f:f,0,0,s?-f:f,t?m:0,s?bJ:0),GJ.globalAlpha=1,GJ.fillStyle=y4(document.body),GJ.fillRect(0,0,z,v),d4(GJ,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:z,bottom:v},skip:n0}),r.setScreen(o,ZJ,jJ,h.blur,XJ),!0};if(E.width!==m)E.width=m;if(E.height!==bJ)E.height=bJ;E.style.width=`${z}px`,E.style.height=`${v}px`,E.style.transform=t||s?`scale(${t?-1:1}, ${s?-1:1})`:"",r.clear();let lJ=(l=0,XJ=0)=>{let o=SJ.radius-X5;if(o<=0)return"none";let GJ=[],wJ=(e,vJ)=>GJ.push(`${(e-l).toFixed(1)}px ${(vJ-XJ).toFixed(1)}px`);for(let[e,vJ]of[[-0.02,-0.02],[1.02,-0.02],[1.02,1.02],[-0.02,1.02],[-0.02,-0.02]])wJ(e*z,vJ*v);let PJ=Math.cos(SJ.tilt),JJ=Math.sin(SJ.tilt);for(let e=0;e<=56;e++){let vJ=e/56*Math.PI*2,h0=((Math.cos(vJ)>=0?SJ.spine:-SJ.spine)+o*Math.cos(vJ))/SJ.squash,w0=o*Math.sin(vJ),r0=(SJ.ox+PJ*h0-JJ*w0)*QJ,j4=(SJ.oy+JJ*h0+PJ*w0)*QJ;wJ(t?z-r0:r0,s?v-j4:j4)}return`polygon(evenodd, ${GJ.join(", ")})`},_0=X5+h.swell+12,pJ="waiting",L=performance.now(),y0=0,G0=0,$0=0,Q0=1,f0={gather:a,haze:$J},P0=!1,D0=null,z0=null,T0=new Set,S=()=>{for(let l of I.cut??[])l.style.clipPath=""},LJ=()=>{let l=!!D0&&!SJ.hasCleared;if(D0?.skipTransition(),d?.end(),d=null,y(),l&&P0)P0=!1,u0(1,"content")},NJ=(l)=>{if(LJ(),l instanceof PointerEvent&&l.isPrimary&&l.button===0)p8(l)},Z0=()=>{D0=null,z0?.cancel(),z0=null,S();for(let l of J7)removeEventListener(l,NJ,!0);if(_.removeAttribute("data-sweep"),h8(T0),J?.removeAttribute("data-sweep-kept"),pJ==="run")LJ()},$4=()=>{$0=performance.now(),Q0=f0.gather,pJ="run"},iJ=(l)=>l.catch(()=>{}).then(()=>{LJ(),P0=!1,u0(0,"content"),requestAnimationFrame($4)}),xJ=()=>{if(pJ="turn",d?.still(),u0(0,"content"),document.body.appendChild(E),$7(T0),_.setAttribute("data-sweep",""),UJ)J?.setAttribute("data-sweep-kept","");let l=Promise.resolve(),XJ=!1,o=document.startViewTransition(async()=>{if(l=Promise.resolve().then(F),XJ=!await Promise.race([l.then(()=>!0,()=>!0),F5(x8).then(()=>!1)]),!XJ)P0=u0(1,"revealed"),$7(T0)});D0=o,o.finished.catch(()=>{}).then(Z0),o.ready.then(()=>{if(XJ){o.skipTransition(),iJ(l);return}if(UJ)try{z0=_.animate({opacity:[1,0]},{duration:1000,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),z0.pause()}catch{}for(let GJ of J7)addEventListener(GJ,NJ,{capture:!0,passive:!0});$4()},()=>void iJ(l))},Q4=()=>{if(d?.end(),d=null,WJ.end(),D0?.skipTransition(),S(),!r.lost)r.clear();E.remove(),a4=!1,y()};Promise.all([Y,F5(i?0:V.gather)]).then(BJ).then(()=>{y0=performance.now(),G0=f0.gather,pJ="snap"},Q4);let MJ=UJ?Math.max(...[UJ.left,UJ.right].flatMap((l)=>[UJ.top,UJ.bottom].map((XJ)=>Math.hypot(l-(UJ.left+UJ.width/2),XJ-(UJ.top+UJ.height/2))))):0;return N.drive(()=>{if(!a4)return!1;let l=performance.now(),{gather:XJ,haze:o}=f0;if(i&&pJ==="snap")return xJ(),!0;if(i&&pJ==="waiting")return!0;if(pJ==="waiting"||pJ==="snap"){let GJ=k((l-L)/(V.gather+V.beat));if(XJ=a+Math.max(0,V.hold-a)*X4(GJ)*GJ,o=$J,pJ==="snap"){let wJ=Math.max(V.strike,G0),PJ=wJ>0?V.snap*(1-G0/wJ):0,JJ=PJ>0?k((l-y0)/PJ):1;if(XJ=G0+(wJ-G0)*m8(JJ),o=$J+(1-$J)*X4(JJ),JJ>=1)return f0={gather:XJ,haze:o},d?.lean(XJ,o),WJ.to(XJ),xJ(),!0}}else if(pJ==="run"){if(r.lost)return Q4(),!1;let GJ=l-$0,wJ=k(GJ/(rJ*1000)),PJ=Math.max(0,1-Math.max(0,GJ-h.anticipation*1000)/Math.max(1,V.letGo))**2;if(XJ=Q0*PJ,o=Math.min(1,Q0)*PJ,wJ>=1)return Q4(),!1;if(R8(wJ,n,ZJ,jJ,h,null,SJ),D0){if(SJ.hasCleared)LJ();else if(I.cut){I.cut[0].style.clipPath=lJ();let e=d?.canvas.getBoundingClientRect();I.cut[1].style.clipPath=e?lJ(e.left,e.top):""}if(z0)z0.currentTime=X4(k((SJ.radius*QJ-MJ-24)/(0.3*v)))*1000}let JJ=0;for(let e of J0){if(w8(e,SJ,n,h,B0),B0.a<=0.002)continue;gJ.data[JJ*3]=B0.x,gJ.data[JJ*3+1]=B0.y,gJ.data[JJ*3+2]=Math.floor(e.size*10)+Math.min(B0.a,0.999),JJ++}gJ.count=JJ,r.setSize(ZJ,jJ),r.setBlur(h.blur),r.render(SJ,h,k8(wJ*rJ,ZJ,jJ,0,h.rimPulse),gJ,{floor:0,gain:1,round:!0,same:!P0,light:YJ,release:P0?_0:0})}return f0={gather:XJ,haze:o},d?.lean(XJ,o),WJ.to(XJ),!0}),!0}var X4=($)=>$*$*(3-2*$),m8=($)=>1-(1-$)**3,g8=($)=>{let J=$.replace("#",""),K=parseInt(J.length===3?J.replace(/./g,"$&$&"):J,16)||0;return[(K>>16)/255,(K>>8&255)/255,(K&255)/255]},F5=($)=>new Promise((J)=>setTimeout(J,$));function p8($){let J=(Z)=>{if(j(),Z.target!==document.documentElement)return;let Y=document.elementFromPoint($.clientX,$.clientY);if(!(Y instanceof HTMLElement)||Y===document.documentElement)return;Z.stopImmediatePropagation(),Y.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),Y.click()},K=setTimeout(()=>j(),1500),j=()=>{clearTimeout(K),removeEventListener("click",J,!0)};addEventListener("click",J,!0)}function U$({zone:$,along:J,lag:K,center:j,sideways:Z,far:Y}){let B=K+$,X=Math.ceil((B+$+1.5*J)/4),U=X*4,N=document.createElement("canvas");N.width=Z?X:96,N.height=Z?96:X;let I=N.getContext("2d");if(!I)return null;let G=I.createImageData(N.width,N.height);for(let E=0;E<96;E++){let r=k(((E+0.5)/96-j)/0.5,-1,1),p=B-K*r*r;for(let _=0;_<X;_++){let z=k(((_+0.5)*4-p+$)/(2*$)),v=Y?X-1-_:_;G.data[(Z?E*N.width+v:v*N.width+E)*4+3]=Math.round(255*z*z*(3-2*z))}}I.putImageData(G,0,0);let T=N.toDataURL("image/png"),y=new Image;return y.src=T,y.decode?.().catch(()=>{}),{url:T,length:U,crest:B,read:y}}var a4=!1,F$=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition==="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,c8=($,J,K,j)=>H8($,{span:J??Math.min(innerWidth,innerHeight),keep:K,soft:_$(K),above:j,skip:K&&((Z)=>Z===K)}),_$=($)=>{if(!$?.hasAttribute("data-sweep-keep"))return 0;let J=getComputedStyle($);return Math.max(0,Math.min(parseFloat(J.paddingTop),parseFloat(J.paddingRight),parseFloat(J.paddingBottom),parseFloat(J.paddingLeft))||0)};function d8($,J,K,j){let Z=K>0&&$ instanceof HTMLElement?$:null;if(!Z)return{to:(V)=>{},end:()=>{}};let Y=Z.getBoundingClientRect(),F={origin:Z.style.transformOrigin,transform:Z.style.transform};return Z.style.transformOrigin=`${J.x-Y.left}px ${J.y-Y.top}px`,{to:(V)=>void(Z.style.transform=`scale(${(1/(1+K*x0.pull*Math.max(0,V-j))).toFixed(4)})`),end:()=>{Z.style.transformOrigin=F.origin,Z.style.transform=F.transform}}}var b8=null;function i8({at:$,keep:J,under:K=J,span:j,above:Z,tune:Y,work:F,change:V,...B}){let X={...Q7,...Y},U=B.from??X.from,N=B.colors!==void 0?B.colors:X.colors,I=b8;b8=null;let G=F$()&&!a4?n4():null,T=G&&X.look==="wave"?V$():null;if(G&&T)return X$({point:$,keep:J,under:K,span:j,above:Z,work:F,change:V,S:X,from:U,colors:N?.length?N:null,taken:I,engine:G,w:T});let y=G&&Q$();if(!G||!y)return I?.lean.end(),!1;a4=!0;let E=J instanceof HTMLElement?J:null,r=E?.contains(document.activeElement)?document.activeElement:null;if(E)E.inert=!0;let{canvas:p,gl:_,at:z}=y,v=document.documentElement,w=innerWidth,i=innerHeight,d=Math.min(2,devicePixelRatio||1),a=I?.lean.canvas.isConnected?I:null,$J=a?a.lean:c8($,j,J,Z),WJ=a?.gather??0,BJ=a?.haze??0,_J=d8(J,$,X.sink,WJ),TJ=()=>X.beat>0?F5(X.beat):void 0,t=N?.length?N:null,s=U==="center",QJ=U==="left"||U==="right",ZJ=U==="bottom"||U==="right",jJ=X.wake>0&&!!t,VJ=Math.max(0.2,X.linger),yJ=jJ?VJ:Math.max(0.2,Math.sqrt(4.6/X.tight)),YJ=Math.hypot(Math.max($.x,w-$.x),Math.max($.y,i-$.y))/i,h=s?{start:0,end:YJ+yJ}:{start:-0.2,end:1+yJ+X.curve},rJ=k(QJ?$.y/i:$.x/w),J0=(MJ,l)=>{let XJ=ZJ?1-l:l;return QJ?[XJ*w,MJ*i]:[MJ*w,XJ*i]},gJ=(MJ,l=0,XJ=0)=>{let o=h.start+(h.end-h.start)*MJ,GJ=[],wJ=(PJ,JJ)=>GJ.push(`${(PJ-l).toFixed(1)}px ${(JJ-XJ).toFixed(1)}px`);if(s){let PJ=[[-0.02,-0.02],[1.02,-0.02],[1.02,1.02],[-0.02,1.02],[-0.02,-0.02]];for(let[JJ,e]of PJ)wJ(JJ*w,e*i);for(let JJ=0;JJ<=48;JJ++){let e=JJ/48*Math.PI*2;wJ($.x+Math.cos(e)*o*i,$.y+Math.sin(e)*o*i)}return`polygon(evenodd, ${GJ.join(", ")})`}for(let PJ=0;PJ<=32;PJ++){let JJ=-0.02+1.04*PJ/32,e=k((JJ-rJ)/0.5,-1,1);wJ(...J0(JJ,o-X.curve*e*e))}return wJ(...J0(1.02,o+3)),wJ(...J0(-0.02,o+3)),`polygon(${GJ.join(", ")})`},SJ=QJ?w:i,B0=s?0:Math.max(0,X.soft)*0.5*SJ/Math.sqrt(X.tight),UJ=B0>0?U$({zone:B0,along:SJ,lag:X.curve*SJ,center:rJ,sideways:QJ,far:ZJ}):null,u=((s?YJ:1+X.curve+B0/SJ)-h.start)/(h.end-h.start),t0=Math.round(w*d),IJ=Math.round(i*d);if(p.width!==t0)p.width=t0;if(p.height!==IJ)p.height=IJ;p.style.width=`${w}px`,p.style.height=`${i}px`,_.viewport(0,0,p.width,p.height),_.uniform2f(z.uRes,p.width,p.height),_.uniform1f(z.uTight,X.tight),_.uniform2f(z.uTravel,h.start,h.end),_.uniform1f(z.uHue,y.hue),_.uniform1f(z.uBrightness,v.getAttribute("data-theme")==="dark"?X.dim:X.brightness),_.uniform1f(z.uSwell,X.swell),_.uniform1f(z.uCurve,X.curve),_.uniform1f(z.uCenter,rJ),_.uniform1f(z.uFrom,e9.indexOf(U)),_.uniform2f(z.uOrigin,$.x*d,$.y*d),_.uniform1f(z.uEdge,X.edge*d),_.uniform1f(z.uTones,X.tones),_.uniform1f(z.uWake,X.wake*d),_.uniform1f(z.uLine,Math.max(0.5,X.line)*d),_.uniform1f(z.uDots,X.dots),_.uniform1f(z.uDpr,d),_.uniform1f(z.uLinger,VJ);let n=s&&K?K.getBoundingClientRect():null,f=()=>{let MJ=K?.isConnected?K.getBoundingClientRect():null;if(!K||!MJ||MJ.width<=0)return;let l=Math.min(MJ.width/2,MJ.height/2,parseFloat(getComputedStyle(K).borderTopLeftRadius)||0);_.uniform4f(z.uUnder,(MJ.left+MJ.width/2)*d,(MJ.top+MJ.height/2)*d,MJ.width/2*d,MJ.height/2*d),_.uniform1f(z.uUnderR,l*d)};if(_.uniform4f(z.uUnder,0,0,0,0),n)f();let m=n?Math.max(Math.hypot(n.left-$.x,n.top-$.y),Math.hypot(n.right-$.x,n.top-$.y),Math.hypot(n.left-$.x,n.bottom-$.y),Math.hypot(n.right-$.x,n.bottom-$.y)):0,bJ=[(m+24)/(h.end*i),(m+24)/(h.end*i)+0.3/h.end].map((MJ)=>k(MJ,0,0.98)),n0=(MJ)=>1-X4(k((MJ-bJ[0])/Math.max(0.001,bJ[1]-bJ[0])));if(_.uniform1f(z.uStops,t?1:0),t)for(let MJ=0;MJ<4;MJ++)_.uniform3f(z[`uC${MJ}`],...g8(t[MJ%t.length]));let{a:u0,b:lJ,c:_0,d:pJ}=X.palette;_.uniform3f(z.uPalA,u0[0],u0[1],u0[2]),_.uniform3f(z.uPalB,lJ[0],lJ[1],lJ[2]),_.uniform3f(z.uPalC,_0[0],_0[1],_0[2]),_.uniform3f(z.uPalD,pJ[0],pJ[1],pJ[2]),_.clearColor(0,0,0,0),_.clear(_.COLOR_BUFFER_BIT),document.body.appendChild(p);let L=X.hold>=X.strike,y0="waiting",G0=performance.now(),$0=0,Q0=0,f0=0,P0=1,D0=1,z0={gather:WJ,haze:BJ,progress:0,strength:0},T0=null,S=[],LJ=new Set,NJ=()=>{T0?.skipTransition(),$J?.end(),$J=null},Z0=(MJ)=>{if(NJ(),MJ instanceof PointerEvent&&MJ.isPrimary&&MJ.button===0)p8(MJ)},$4=()=>{T0=null;for(let MJ of S)MJ.cancel();S=[];for(let MJ of J7)removeEventListener(MJ,Z0,!0);if(v.removeAttribute("data-sweep"),h8(LJ),J?.removeAttribute("data-sweep-kept"),y0==="run")NJ()},iJ=()=>{f0=performance.now(),P0=z0.strength,D0=z0.gather,y0="run"},xJ=()=>{if(y0="turn",$J?.still(),$7(LJ),v.setAttribute("data-sweep",""),n)J?.setAttribute("data-sweep-kept","");let MJ=Promise.resolve(),l=!1,XJ=document.startViewTransition(async()=>{if(MJ=Promise.resolve().then(V),l=!await Promise.race([MJ.then(()=>!0,()=>!0),F5(x8).then(()=>!1)]),!l)$7(LJ)});T0=XJ,XJ.finished.catch(()=>{}).then($4),XJ.ready.then(()=>{if(l){XJ.skipTransition(),MJ.catch(()=>{}).then(()=>{NJ(),requestAnimationFrame(iJ)});return}let o=(JJ,e=0,vJ=0)=>{try{let h0=v.animate({clipPath:[gJ(0,e,vJ),gJ(1,e,vJ)]},{duration:1000,fill:"both",easing:"linear",pseudoElement:JJ});h0.pause(),S.push(h0)}catch{}},GJ=(JJ,e=0,vJ=0)=>{if(!UJ)return!1;try{let h0=(v4)=>{let z4=(h.start+(h.end-h.start)*v4)*SJ-UJ.crest,W4=ZJ?SJ-z4-UJ.length:z4;return QJ?`${(W4-e).toFixed(1)}px ${-vJ}px`:`${-e}px ${(W4-vJ).toFixed(1)}px`},w0=QJ?`${UJ.length}px ${i}px`:`${w}px ${UJ.length}px`,r0=`url("${UJ.url}")`,j4=v.animate({maskImage:[r0,r0],maskSize:[w0,w0],maskRepeat:["no-repeat","no-repeat"],maskPosition:[h0(0),h0(1)]},{duration:1000,fill:"both",easing:"linear",pseudoElement:JJ});return j4.pause(),S.push(j4),!0}catch{return!1}},wJ=(JJ,e=0,vJ=0)=>void(GJ(JJ,e,vJ)||o(JJ,e,vJ));wJ("::view-transition-old(root)");let PJ=$J?.canvas.getBoundingClientRect();if(PJ)wJ("::view-transition-new(sweep-lean)",PJ.left,PJ.top);if(n)try{let JJ=v.animate({opacity:[1,1,0,0],offset:[0,bJ[0],bJ[1],1]},{duration:1000,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});JJ.pause(),S.push(JJ)}catch{}for(let JJ of J7)addEventListener(JJ,Z0,{capture:!0,passive:!0});iJ()},()=>MJ.catch(()=>{}).then(()=>{NJ(),iJ()}))},Q4=()=>{if($J?.end(),$J=null,_J.end(),T0?.skipTransition(),p.remove(),a4=!1,E){if(E.inert=!1,r?.isConnected&&document.activeElement===document.body)r.focus({preventScroll:!0})}};return Promise.all([F,F5(X.gather)]).then(TJ).then(()=>{$0=performance.now(),Q0=z0.gather,y0="snap"},Q4),G.drive(()=>{if(!a4)return!1;let MJ=performance.now(),{gather:l,haze:XJ,progress:o,strength:GJ}=z0,wJ={along:0,ring:0};if(y0==="waiting"||y0==="snap"){let PJ=k((MJ-G0)/(X.gather+X.beat));if(l=WJ+Math.max(0,X.hold-WJ)*X4(PJ)*PJ,XJ=L?Math.max(BJ,Math.min(1,l)):BJ,GJ=(L?1:0.55)*X4(PJ),o=X.peek*X4(PJ),y0==="snap"){let JJ=Math.max(X.strike,Q0),e=JJ>0?X.snap*(1-Q0/JJ):0,vJ=e>0?k((MJ-$0)/e):1;if(l=Q0+(JJ-Q0)*m8(vJ),XJ=BJ+(1-BJ)*X4(vJ),GJ=Math.max(GJ,X4(vJ)),vJ>=1)xJ()}}else if(y0==="run"){let PJ=MJ-f0,JJ=k(PJ/X.run),e=Math.max(0,1-PJ/X.release)**2;l=D0*e,XJ=Math.min(1,D0)*e;let vJ=X.rippleRun>0?k(PJ/X.rippleRun):1;wJ={along:x0.peek+(1-x0.peek)*(1-(1-vJ)**2.4),ring:X.ripple*(1-vJ)**1.2*X4(k(PJ/X.ramp))},o=X.peek+(1-X.peek)*(1-(1-JJ)**2.4),GJ=(jJ?1-X4(k((JJ-0.7)/0.3)):(1-JJ)**1.2)*(P0+(1-P0)*X4(k(PJ/X.ramp)));for(let h0 of S)h0.currentTime=k(o)*1000;if(T0&&o>=u)NJ();if(JJ>=1)return Q4(),!1}if(z0={gather:l,haze:XJ,progress:o,strength:GJ},$J?.lean(l,XJ),_J.to(l),$J?.ripple(wJ.along,wJ.ring),_.uniform1f(z.uTime,(MJ-y.born)/1000),_.uniform1f(z.uProgress,o),_.uniform1f(z.uAlpha,k(GJ*X.alpha,0,1.5)),_.uniform1f(z.uUnderA,y0==="run"?n0(o):1),_.uniform1f(z.uDusk,k(X.dusk)*k(l)),n)f();return _.clear(_.COLOR_BUFFER_BIT),_.drawArrays(_.TRIANGLE_STRIP,0,4),!0}),!0}var D$=($)=>$.closest("[data-glass-value]")??$;function n8($,J=Q7.from){let K=D$($),j=K.getBoundingClientRect(),Z=J==="center"&&K.matches('[data-glass-value], [role="slider"]'),Y={x:Z?j.right-j.height/2:j.left+j.width/2,y:j.top+j.height/2},F=0;for(let N of document.querySelectorAll("[data-sweep-above]"))F=Math.max(F,N.getBoundingClientRect().bottom);let V=F<Y.y?F:0,B=J==="top"?{x:Y.x,y:V}:J==="bottom"?{x:Y.x,y:innerHeight}:J==="left"?{x:0,y:Y.y}:J==="right"?{x:innerWidth,y:Y.y}:Y,X=J==="center"&&F<Y.y?(Y.y-F)/x0.reach:1/0,U=Z&&K.querySelector('[data-glass-slide="disc"]')||K;return{at:B,keep:K.closest("[data-sweep-keep]")??K,under:U,span:Math.min(innerWidth,innerHeight,X),above:V,from:J}}
