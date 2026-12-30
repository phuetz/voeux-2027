var s1=Object.defineProperty;var au=(i,e)=>()=>(i&&(e=i(i=0)),e);var o1=(i,e)=>{for(var t in e)s1(i,t,{get:e[t],enumerable:!0})};function a1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function c1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){let i=xs("canvas");return i.style.display="block",i}function vo(...i){let e="THREE."+i.shift();vs?vs("log",e,...i):console.log(e,...i)}function kp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=kp(i);let e="THREE."+i.shift();if(vs)vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=kp(i);let e="THREE."+i.shift();if(vs)vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yo(...i){let e=i.join(" ");e in Sd||(Sd[e]=!0,We(...i))}function Gp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function ph(i,e){return(i%e+e)%e}function l1(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function u1(i,e,t){return i!==e?(t-i)/(e-i):0}function bo(i,e,t){return(1-t)*i+t*e}function h1(i,e,t,n){return bo(i,e,1-Math.exp(-t*n))}function f1(i,e=1){return e-Math.abs(ph(i,e*2)-e)}function d1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function p1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function m1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function g1(i,e){return i+Math.random()*(e-i)}function b1(i){return i*(.5-Math.random())}function x1(i){i!==void 0&&(Ed=i);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v1(i){return i*go}function y1(i){return i*Cr}function _1(i){return(i&i-1)===0&&i!==0}function M1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function S1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E1(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function T1(){let i={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=ms(r.r),r.g=ms(r.g),r.b=ms(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return yo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return yo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zt]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:wd,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:wd,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),i}function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}function du(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function _u(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){_r.fromArray(i,s);let a=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),c=e.dot(_r),l=t.dot(_r),u=n.dot(_r);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function z1(i,e,t,n,r,s,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Yn,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:i}}function Ba(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,La),i.getVertexPosition(c,Da),i.getVertexPosition(l,Na);let u=z1(i,e,t,n,La,Da,Na,Od);if(u){let h=new Y;ir.getBarycoord(Od,La,Da,Na,h),r&&(u.uv=ir.getInterpolatedAttribute(r,a,c,l,h,new ze)),s&&(u.uv1=ir.getInterpolatedAttribute(s,a,c,l,h,new ze)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,c,l,h,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new Y,materialIndex:0};ir.getNormal(La,Da,Na,d.normal),u.face=d,u.barycoord=h}return u}function ka(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(uc.fromBufferAttribute(a,r),hc.fromBufferAttribute(a,s),t.distanceSqToSegment(uc,hc,Iu,Yd)>n)return;Iu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Iu);if(!(l<e.near||l>e.far))return{distance:l,point:Yd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Jd(i,e,t,n,r,s,o){let a=Vu.distanceSqToPoint(i);if(a<t){let c=new Y;Vu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function $1(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=$p(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=K1(i,e,s,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<r;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Do(s,o,t,a,c,l,0),o}function $p(i,e,t,n,r){let s;if(r===cb(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Qd(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Qd(o/n|0,i[o],i[o+1],s);return s&&ws(s,s.next)&&(Uo(s),s=s.next),s}function Ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ws(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(i,e,t,n,r,s,o){if(!i)return;!o&&s&&nb(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Y1(i,n,r,s):j1(i)){e.push(c.i,i.i,l.i),Uo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=q1(Ir(i),e),Do(i,e,t,n,r,s,2)):o===2&&Z1(i,e,t,n,r,s):Do(Ir(i),e,t,n,r,s,1);break}}}function j1(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&mo(r,a,s,c,o,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y1(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ct(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),b=Math.max(a,c,l),p=Math.max(u,h,d),m=Hu(f,g,e,t,n),x=Hu(b,p,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&mo(a,u,c,h,l,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=b&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&mo(a,u,c,h,l,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&mo(a,u,c,h,l,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&mo(a,u,c,h,l,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ws(n,r)&&Yp(n,t,t.next,r)&&No(n,r)&&No(r,n)&&(e.push(n.i,t.i,r.i),Uo(t),Uo(t.next),t=i=r),t=t.next}while(t!==i);return Ir(t)}function Z1(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sb(o,a)){let c=qp(o,a);o=Ir(o,o.next),c=Ir(c,c.next),Do(o,e,t,n,r,s,0),Do(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function K1(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=$p(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(rb(l))}r.sort(J1);for(let s=0;s<r.length;s++)t=Q1(r[s],t);return t}function J1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Q1(i,e){let t=eb(i,e);if(!t)return e;let n=qp(t,i);return Ir(n,n.next),Ir(t,t.next)}function eb(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(ws(i,t))return t;do{if(ws(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&jp(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);No(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&tb(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function tb(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function nb(i,e,t,n){let r=i;do r.z===0&&(r.z=Hu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ib(r)}function ib(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Hu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jp(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function mo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&jp(i,e,t,n,r,s,o,a)}function sb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ob(i,e)&&(No(i,e)&&No(e,i)&&ab(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||ws(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ws(i,e){return i.x===e.x&&i.y===e.y}function Yp(i,e,t,n){let r=$a(Ct(i,e,t)),s=$a(Ct(i,e,n)),o=$a(Ct(t,n,i)),a=$a(Ct(t,n,e));return!!(r!==s&&o!==a||r===0&&Xa(i,t,e)||s===0&&Xa(i,n,e)||o===0&&Xa(t,i,n)||a===0&&Xa(t,e,n))}function Xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $a(i){return i>0?1:i<0?-1:0}function ob(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function No(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function ab(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qp(i,e){let t=ku(i.i,i.x,i.y),n=ku(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qd(i,e,t,n){let r=ku(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ku(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cb(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function ep(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Vr(i[t]);for(let r in n)e[r]=n[r]}return e}function lb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}function ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fb(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function np(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function Kp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}function db(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return Bo;case"quaternion":return pi;case"bool":case"boolean":return zi;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=db(i.type);if(i.times===void 0){let t=[],n=[];Kp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function ip(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function xh(i,e,t,n){let r=Sb(n);switch(t){case uh:return i*e;case Ns:return i*e/r.components*r.byteLength;case Cc:return i*e/r.components*r.byteLength;case zr:return i*e*2/r.components*r.byteLength;case Pc:return i*e*2/r.components*r.byteLength;case hh:return i*e*3/r.components*r.byteLength;case Cn:return i*e*4/r.components*r.byteLength;case Ic:return i*e*4/r.components*r.byteLength;case $o:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Uc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Fc:case Bc:case zc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oc:case Hc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case il:case rl:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sb(i){switch(i){case yn:case oh:return{byteLength:1,components:1};case Ls:case ah:case xi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ei:case wc:case Rn:return{byteLength:4,components:1};case ch:case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var cp,qu,lp,Ur,up,Ps,Yn,jt,lt,bi,Tr,Fr,Zu,Ku,hp,rr,fp,dp,pp,mp,gp,bp,xp,vp,Ka,Ja,yp,_p,Mp,Sp,Ep,Tp,wp,Ap,Rp,Qa,ec,tc,wr,nc,ic,rc,sc,Ju,Cp,Pp,Qn,Qu,eh,th,nh,ih,rh,Wo,Nu,Ip,sh,ur,Br,Sc,Ec,Xo,on,Dn,gs,Dt,Tc,Or,dt,Is,Qt,yn,oh,ah,Ls,wc,ei,Rn,xi,Ac,Rc,Ds,ch,lh,uh,hh,Cn,li,hr,Ns,Cc,zr,Pc,Ic,$o,jo,Yo,qo,Lc,Dc,Nc,Uc,Fc,Bc,Oc,zc,Vc,Hc,kc,Gc,Wc,Xc,$c,jc,Yc,qc,Zc,Kc,Jc,Qc,el,tl,nl,il,rl,sl,ol,al,cl,ll,Ar,Rr,Za,Uu,Fu,Bu,Ou,Lp,fh,Zo,Us,Dp,dh,Np,ki,ot,Zt,xo,pt,Er,zu,Up,Fp,Bp,ul,Op,zp,hl,Vp,oc,vi,Ko,$n,bs,Sd,vs,Wp,Fi,rn,Ed,go,Cr,pn,ze,an,Y,cu,Td,Je,lu,wd,Ad,ct,ts,ac,w1,ys,A1,hu,Mt,St,cc,Kt,_o,lc,qe,ns,kn,R1,C1,Ki,Ma,En,Rd,Cd,wn,Mo,P1,Pd,is,Ci,Sa,ao,I1,L1,Id,Ld,Dd,Nd,D1,rs,fu,wt,Tt,N1,_s,Xp,Ji,Ea,De,sn,So,qn,Gn,Pi,pu,Ii,ss,os,Ud,mu,gu,bu,xu,vu,yu,ir,An,Li,Wn,Ta,as,cs,ls,Qi,er,yr,co,wa,Aa,_r,Ot,Ra,U1,$e,Eo,To,Ke,F1,lo,Mu,Nt,B1,Ln,Su,us,Tn,uo,Wt,tt,sr,dn,ui,O1,Xt,Di,Eu,Ca,tr,Tu,Pa,wu,Pr,$t,Fd,Mr,Ia,Bd,La,Da,Na,Au,Ua,Od,Fa,Ze,zd,Vd,Hd,V1,kd,Oa,Ru,Gd,Cu,wo,Ms,Nn,Wd,H1,Ao,hi,hs,Xd,za,$d,k1,ho,fo,Jt,Pu,G1,W1,ai,Sr,X1,Va,Bi,Ss,uc,hc,jd,po,Ha,Iu,Yd,Oi,qd,Zd,Ro,Co,Es,Kd,Vu,Ga,Wa,cn,Po,Ut,or,fc,Io,Zn,Ts,Lo,Gu,ln,Fo,Kn,As,ar,Zp,ub,hb,Pt,Rs,nt,xn,dc,pc,fi,mc,gc,bc,xc,vn,zi,Bo,di,vc,pi,Vi,mi,Oo,ci,zo,Jp,Jn,Ni,Wu,Cs,fs,yc,cr,Lr,Dr,Lu,rp,sp,Vo,Ya,qa,oi,Nr,nr,op,ap,Rt,Xu,Ho,$u,ko,lr,ju,gi,Hi,Du,Go,ds,ps,_c,Mc,gh,mb,bh,gb,bb,xb,vb,yb,_b,Mb,Yu,_t,OS,vh=au(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */cp=0,qu=1,lp=2,Ur=1,up=2,Ps=3,Yn=0,jt=1,lt=2,bi=0,Tr=1,Fr=2,Zu=3,Ku=4,hp=5,rr=100,fp=101,dp=102,pp=103,mp=104,gp=200,bp=201,xp=202,vp=203,Ka=204,Ja=205,yp=206,_p=207,Mp=208,Sp=209,Ep=210,Tp=211,wp=212,Ap=213,Rp=214,Qa=0,ec=1,tc=2,wr=3,nc=4,ic=5,rc=6,sc=7,Ju=0,Cp=1,Pp=2,Qn=0,Qu=1,eh=2,th=3,nh=4,ih=5,rh=6,Wo=7,Nu="attached",Ip="detached",sh=300,ur=301,Br=302,Sc=303,Ec=304,Xo=306,on=1e3,Dn=1001,gs=1002,Dt=1003,Tc=1004,Or=1005,dt=1006,Is=1007,Qt=1008,yn=1009,oh=1010,ah=1011,Ls=1012,wc=1013,ei=1014,Rn=1015,xi=1016,Ac=1017,Rc=1018,Ds=1020,ch=35902,lh=35899,uh=1021,hh=1022,Cn=1023,li=1026,hr=1027,Ns=1028,Cc=1029,zr=1030,Pc=1031,Ic=1033,$o=33776,jo=33777,Yo=33778,qo=33779,Lc=35840,Dc=35841,Nc=35842,Uc=35843,Fc=36196,Bc=37492,Oc=37496,zc=37488,Vc=37489,Hc=37490,kc=37491,Gc=37808,Wc=37809,Xc=37810,$c=37811,jc=37812,Yc=37813,qc=37814,Zc=37815,Kc=37816,Jc=37817,Qc=37818,el=37819,tl=37820,nl=37821,il=36492,rl=36494,sl=36495,ol=36283,al=36284,cl=36285,ll=36286,Ar=2300,Rr=2301,Za=2302,Uu=2303,Fu=2400,Bu=2401,Ou=2402,Lp=2500,fh=0,Zo=1,Us=2,Dp=3200,dh=0,Np=1,ki="",ot="srgb",Zt="srgb-linear",xo="linear",pt="srgb",Er=7680,zu=519,Up=512,Fp=513,Bp=514,ul=515,Op=516,zp=517,hl=518,Vp=519,oc=35044,vi=35048,Ko="300 es",$n=2e3,bs=2001;Sd={},vs=null;Wp={[Qa]:ec,[tc]:rc,[nc]:sc,[wr]:ic,[ec]:Qa,[rc]:tc,[sc]:nc,[ic]:wr},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,go=Math.PI/180,Cr=180/Math.PI;pn={DEG2RAD:go,RAD2DEG:Cr,generateUUID:jn,clamp:st,euclideanModulo:ph,mapLinear:l1,inverseLerp:u1,lerp:bo,damp:h1,pingpong:f1,smoothstep:d1,smootherstep:p1,randInt:m1,randFloat:g1,randFloatSpread:b1,seededRandom:x1,degToRad:v1,radToDeg:y1,isPowerOfTwo:_1,ceilPowerOfTwo:M1,floorPowerOfTwo:S1,setQuaternionFromProperEuler:E1,normalize:mt,denormalize:Xn},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],b=s[o+3];if(h!==b||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*b;p<0&&(d=-d,f=-f,g=-g,b=-b,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);m=Math.sin(m*x)/v,a=Math.sin(a*x)/v,c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+b*a}else{c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+b*a;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new Y,Td=new an,Je=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],b=r[0],p=r[3],m=r[6],x=r[1],v=r[4],y=r[7],S=r[2],_=r[5],w=r[8];return s[0]=o*b+a*x+c*S,s[3]=o*p+a*v+c*_,s[6]=o*m+a*y+c*w,s[1]=l*b+u*x+h*S,s[4]=l*p+u*v+h*_,s[7]=l*m+u*y+h*w,s[2]=d*b+f*x+g*S,s[5]=d*p+f*v+g*_,s[8]=d*m+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(r*l-u*n)*b,e[2]=(a*n-r*o)*b,e[3]=d*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-a*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lu.makeScale(e,t)),this}rotate(e){return this.premultiply(lu.makeRotation(-e)),this}translate(e,t){return this.premultiply(lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lu=new Je,wd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct=T1();ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=xs("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},w1=0,ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(uu(r[o].image)):s.push(uu(r[o]))}else s=uu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};A1=0,hu=new Y,Mt=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,r=Dn,s=dt,o=Qt,a=Cn,c=yn,l=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=jn(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null;Mt.DEFAULT_MAPPING=sh;Mt.DEFAULT_ANISOTROPY=1;St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],b=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,S=(m+1)/2,_=(u+d)/4,w=(h+b)/4,M=(g+p)/4;return v>y&&v>S?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=_/n,s=w/n):y>S?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=_/r,s=M/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=w/s,r=M/s),this.set(n,r,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-b)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new Mt(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lc=class extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qe=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,d,f,g,b,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,d,f,g,b,p)}set(e,t,n,r,s,o,a,c,l,u,h,d,f,g,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-a*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,b=l*h;t[0]=d+b*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=b+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,b=l*h;t[0]=d-b*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=b-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R1,e,C1)}lookAt(e,t,n){let r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ki.crossVectors(n,En),Ki.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ki.crossVectors(n,En)),Ki.normalize(),Ma.crossVectors(En,Ki),r[0]=Ki.x,r[4]=Ma.x,r[8]=En.x,r[1]=Ki.y,r[5]=Ma.y,r[9]=En.y,r[2]=Ki.z,r[6]=Ma.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],b=n[6],p=n[10],m=n[14],x=n[3],v=n[7],y=n[11],S=n[15],_=r[0],w=r[4],M=r[8],E=r[12],D=r[1],P=r[5],U=r[9],A=r[13],R=r[2],C=r[6],L=r[10],T=r[14],N=r[3],F=r[7],V=r[11],z=r[15];return s[0]=o*_+a*D+c*R+l*N,s[4]=o*w+a*P+c*C+l*F,s[8]=o*M+a*U+c*L+l*V,s[12]=o*E+a*A+c*T+l*z,s[1]=u*_+h*D+d*R+f*N,s[5]=u*w+h*P+d*C+f*F,s[9]=u*M+h*U+d*L+f*V,s[13]=u*E+h*A+d*T+f*z,s[2]=g*_+b*D+p*R+m*N,s[6]=g*w+b*P+p*C+m*F,s[10]=g*M+b*U+p*L+m*V,s[14]=g*E+b*A+p*T+m*z,s[3]=x*_+v*D+y*R+S*N,s[7]=x*w+v*P+y*C+S*F,s[11]=x*M+v*U+y*L+S*V,s[15]=x*E+v*A+y*T+S*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],b=e[7],p=e[11],m=e[15],x=c*f-l*d,v=a*f-l*h,y=a*d-c*h,S=o*f-l*u,_=o*d-c*u,w=o*h-a*u;return t*(b*x-p*v+m*y)-n*(g*x-p*S+m*_)+r*(g*v-b*S+m*w)-s*(g*y-b*_+p*w)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],b=e[13],p=e[14],m=e[15],x=t*a-n*o,v=t*c-r*o,y=t*l-s*o,S=n*c-r*a,_=n*l-s*a,w=r*l-s*c,M=u*b-h*g,E=u*p-d*g,D=u*m-f*g,P=h*p-d*b,U=h*m-f*b,A=d*m-f*p,R=x*A-v*U+y*P+S*D-_*E+w*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=(a*A-c*U+l*P)*C,e[1]=(r*U-n*A-s*P)*C,e[2]=(b*w-p*_+m*S)*C,e[3]=(d*_-h*w-f*S)*C,e[4]=(c*D-o*A-l*E)*C,e[5]=(t*A-r*D+s*E)*C,e[6]=(p*y-g*w-m*v)*C,e[7]=(u*w-d*y+f*v)*C,e[8]=(o*U-a*D+l*M)*C,e[9]=(n*D-t*U-s*M)*C,e[10]=(g*_-b*y+m*x)*C,e[11]=(h*y-u*_-f*x)*C,e[12]=(a*E-o*P-c*M)*C,e[13]=(t*P-n*E+r*M)*C,e[14]=(b*v-g*S-p*x)*C,e[15]=(u*S-h*v+d*x)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,g=s*h,b=o*u,p=o*h,m=a*h,x=c*l,v=c*u,y=c*h,S=n.x,_=n.y,w=n.z;return r[0]=(1-(b+m))*S,r[1]=(f+y)*S,r[2]=(g-v)*S,r[3]=0,r[4]=(f-y)*_,r[5]=(1-(d+m))*_,r[6]=(p+x)*_,r[7]=0,r[8]=(g+v)*w,r[9]=(p-x)*w,r[10]=(1-(d+b))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ns.set(r[0],r[1],r[2]).length(),a=ns.set(r[4],r[5],r[6]).length(),c=ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),kn.copy(this);let l=1/o,u=1/a,h=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,r,s,o,a=$n,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),g,b;if(c)g=s/(o-s),b=o*s/(o-s);else if(a===$n)g=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===bs)g=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=$n,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),g,b;if(c)g=1/(o-s),b=o/(o-s);else if(a===$n)g=-2/(o-s),b=-(o+s)/(o-s);else if(a===bs)g=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new Y,kn=new qe,R1=new Y(0,0,0),C1=new Y(1,1,1),Ki=new Y,Ma=new Y,En=new Y,Rd=new qe,Cd=new an,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P1=0,Pd=new Y,is=new an,Ci=new qe,Sa=new Y,ao=new Y,I1=new Y,L1=new an,Id=new Y(1,0,0),Ld=new Y(0,1,0),Dd=new Y(0,0,1),Nd={type:"added"},D1={type:"removed"},rs={type:"childadded",child:null},fu={type:"childremoved",child:null},wt=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new wn,n=new an,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(ao,Sa,this.up):Ci.lookAt(Sa,ao,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),is.setFromRotationMatrix(Ci),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nd),rs.child=e,this.dispatchEvent(rs),rs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D1),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nd),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,I1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,L1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new Y(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Tt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},N1={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),m=this._getHandJoint(l,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ea={h:0,s:0,l:0};De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=ph(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=du(o,s,e+1/3),this.g=du(o,s,e),this.b=du(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=ot){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=Xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return ct.workingToColorSpace(sn.copy(this),e),Math.round(st(sn.r*255,0,255))*65536+Math.round(st(sn.g*255,0,255))*256+Math.round(st(sn.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(sn.copy(this),t);let n=sn.r,r=sn.g,s=sn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=ot){ct.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,r=sn.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Ea);let n=bo(Ji.h,Ea.h,t),r=bo(Ji.s,Ea.s,t),s=bo(Ji.l,Ea.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new De;De.NAMES=Xp;So=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qn=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new Y,Pi=new Y,pu=new Y,Ii=new Y,ss=new Y,os=new Y,Ud=new Y,mu=new Y,gu=new Y,bu=new Y,xu=new St,vu=new St,yu=new St,ir=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Gn.subVectors(r,t),Pi.subVectors(n,t),pu.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(Pi),c=Gn.dot(pu),l=Pi.dot(Pi),u=Pi.dot(pu),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return xu.setScalar(0),vu.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xu,s.x),o.addScaledVector(vu,s.y),o.addScaledVector(yu,s.z),o}static isFrontFacing(e,t,n,r){return Gn.subVectors(n,t),Pi.subVectors(e,t),Gn.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Gn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ss.subVectors(r,n),os.subVectors(s,n),mu.subVectors(e,n);let c=ss.dot(mu),l=os.dot(mu);if(c<=0&&l<=0)return t.copy(n);gu.subVectors(e,r);let u=ss.dot(gu),h=os.dot(gu);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ss,o);bu.subVectors(e,s);let f=ss.dot(bu),g=os.dot(bu);if(g>=0&&f<=g)return t.copy(s);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(os,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Ud.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Ud,a);let m=1/(p+b+d);return o=b*m,a=d*m,t.copy(n).addScaledVector(ss,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(s,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),wa.subVectors(this.max,co),as.subVectors(e.a,co),cs.subVectors(e.b,co),ls.subVectors(e.c,co),Qi.subVectors(cs,as),er.subVectors(ls,cs),yr.subVectors(as,ls);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-yr.z,yr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,yr.z,0,-yr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-yr.y,yr.x,0];return!_u(t,as,cs,ls,wa)||(t=[1,0,0,0,1,0,0,0,1],!_u(t,as,cs,ls,wa))?!1:(Aa.crossVectors(Qi,er),t=[Aa.x,Aa.y,Aa.z],_u(t,as,cs,ls,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Wn=new Y,Ta=new An,as=new Y,cs=new Y,ls=new Y,Qi=new Y,er=new Y,yr=new Y,co=new Y,wa=new Y,Aa=new Y,_r=new Y;Ot=new Y,Ra=new ze,U1=0,$e=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}},Eo=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}},To=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ke=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},F1=new An,lo=new Y,Mu=new Y,Nt=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(lo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Mu)),this.expandByPoint(lo.copy(e.center).sub(Mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B1=0,Ln=new qe,Su=new wt,us=new Y,Tn=new An,uo=new An,Wt=new Y,tt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a1(e)?To:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Tn.min,uo.min),Tn.expandByPoint(Wt),Wt.addVectors(Tn.max,uo.max),Tn.expandByPoint(Wt)):(Tn.expandByPoint(uo.min),Tn.expandByPoint(uo.max))}Tn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wt.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(e,l),Wt.add(us)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new Y,c[M]=new Y;let l=new Y,u=new Y,h=new Y,d=new ze,f=new ze,g=new ze,b=new Y,p=new Y;function m(M,E,D){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,D),d.fromBufferAttribute(s,M),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,D),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[M].add(b),a[E].add(b),a[D].add(b),c[M].add(p),c[E].add(p),c[D].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let M=0,E=x.length;M<E;++M){let D=x[M],P=D.start,U=D.count;for(let A=P,R=P+U;A<R;A+=3)m(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let v=new Y,y=new Y,S=new Y,_=new Y;function w(M){S.fromBufferAttribute(r,M),_.copy(S);let E=a[M];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),y.crossVectors(_,E);let P=y.dot(c[M])<0?-1:1;o.setXYZW(M,v.x,v.y,v.z,P)}for(let M=0,E=x.length;M<E;++M){let D=x[M],P=D.start,U=D.count;for(let A=P,R=P+U;A<R;A+=3)w(e.getX(A+0)),w(e.getX(A+1)),w(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new Y,s=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,h=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let b=0,p=c.length;b<p;b++){a.isInterleavedBufferAttribute?f=c[b]*a.data.stride+a.offset:f=c[b]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new $e(d,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new Y,ui=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new $e(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},O1=0,Xt=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Tr,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Ja,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Di=new Y,Eu=new Y,Ca=new Y,tr=new Y,Tu=new Y,Pa=new Y,wu=new Y,Pr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eu.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(Eu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=tr.dot(this.direction),c=-tr.dot(Ca),l=tr.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Eu).addScaledVector(Ca,d),f}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),r=Di.dot(Di)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,r,s){Tu.subVectors(t,e),Pa.subVectors(n,e),wu.crossVectors(Tu,Pa);let o=this.direction.dot(wu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;tr.subVectors(this.origin,e);let c=a*this.direction.dot(Pa.crossVectors(tr,Pa));if(c<0)return null;let l=a*this.direction.dot(Tu.cross(tr));if(l<0||c+l>o)return null;let u=-a*tr.dot(wu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends Xt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fd=new qe,Mr=new Pr,Ia=new Nt,Bd=new Y,La=new Y,Da=new Y,Na=new Y,Au=new Y,Ua=new Y,Od=new Y,Fa=new Y,Ze=class extends wt{constructor(e=new tt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ua.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Au.fromBufferAttribute(h,e),o?Ua.addScaledVector(Au,u):Ua.addScaledVector(Au.sub(t),u))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Mr.copy(e.ray).recast(e.near),!(Ia.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Ia,Bd)===null||Mr.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Fd.copy(s).invert(),Mr.copy(e.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,S=v;y<S;y+=3){let _=a.getX(y),w=a.getX(y+1),M=a.getX(y+2);r=Ba(this,m,e,n,l,u,h,_,w,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){let x=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);r=Ba(this,o,e,n,l,u,h,x,v,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,S=v;y<S;y+=3){let _=y,w=y+1,M=y+2;r=Ba(this,m,e,n,l,u,h,_,w,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){let x=p,v=p+1,y=p+2;r=Ba(this,o,e,n,l,u,h,x,v,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};zd=new Y,Vd=new St,Hd=new St,V1=new Y,kd=new qe,Oa=new Y,Ru=new Nt,Gd=new qe,Cu=new Pr,wo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(r),e.ray.intersectsSphere(Ru)!==!1&&(Gd.copy(r).invert(),Cu.copy(e.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Vd.fromBufferAttribute(r.attributes.skinIndex,e),Hd.fromBufferAttribute(r.attributes.skinWeight,e),zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Hd.getComponent(s);if(o!==0){let a=Vd.getComponent(s);kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(V1.copy(zd).applyMatrix4(kd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ms=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends Mt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Dt,u=Dt,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new qe,H1=new qe,Ao=class i{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:H1;Wd.multiplyMatrices(a,t[s]),Wd.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nn(t,e,e,Cn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(We("Skeleton: No bone found with UUID:",s),o=new Ms),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hi=class extends $e{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new qe,Xd=new qe,za=[],$d=new An,k1=new qe,ho=new Ze,fo=new Nt,Jt=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,k1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),$d.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union($d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),fo.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,hs),Xd.multiplyMatrices(n,hs),ho.matrixWorld=Xd,ho.raycast(e,za);for(let o=0,a=za.length;o<a;o++){let c=za[o];c.instanceId=s,c.object=this,t.push(c)}za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(r*this.count),r,this.count,Ns,Rn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pu=new Y,G1=new Y,W1=new Je,ai=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pu.subVectors(n,t).cross(G1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||W1.getNormalMatrix(e),r=this.coplanarPoint(Pu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Nt,X1=new ze(.5,.5),Va=new Y,Bi=class{constructor(e=new ai,t=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],b=s[9],p=s[10],m=s[11],x=s[12],v=s[13],y=s[14],S=s[15];if(r[0].setComponents(l-o,f-u,m-g,S-x).normalize(),r[1].setComponents(l+o,f+u,m+g,S+x).normalize(),r[2].setComponents(l+a,f+h,m+b,S+v).normalize(),r[3].setComponents(l-a,f-h,m-b,S-v).normalize(),n)r[4].setComponents(c,d,p,y).normalize(),r[5].setComponents(l-c,f-d,m-p,S-y).normalize();else if(r[4].setComponents(l-c,f-d,m-p,S-y).normalize(),t===$n)r[5].setComponents(l+c,f+d,m+p,S+y).normalize();else if(t===bs)r[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=X1.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Va.x=r.normal.x>0?e.max.x:e.min.x,Va.y=r.normal.y>0?e.max.y:e.min.y,Va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ss=class extends Xt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new Y,hc=new Y,jd=new qe,po=new Pr,Ha=new Nt,Iu=new Y,Yd=new Y,Oi=class extends wt{constructor(e=new tt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)uc.fromBufferAttribute(t,r-1),hc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=uc.distanceTo(hc);e.setAttribute("lineDistance",new Ke(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;jd.copy(r).invert(),po.copy(e.ray).applyMatrix4(jd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=f,p=g-1;b<p;b+=l){let m=u.getX(b),x=u.getX(b+1),v=ka(this,e,po,c,m,x,b);v&&t.push(v)}if(this.isLineLoop){let b=u.getX(g-1),p=u.getX(f),m=ka(this,e,po,c,b,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let b=f,p=g-1;b<p;b+=l){let m=ka(this,e,po,c,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=ka(this,e,po,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};qd=new Y,Zd=new Y,Ro=class extends Oi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)qd.fromBufferAttribute(t,r),Zd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+qd.distanceTo(Zd);e.setAttribute("lineDistance",new Ke(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Co=class extends Oi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Es=class extends Xt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new qe,Vu=new Pr,Ga=new Nt,Wa=new Y,cn=class extends wt{constructor(e=new tt,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;Kd.copy(r).invert(),Vu.copy(e.ray).applyMatrix4(Kd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,b=f;g<b;g++){let p=l.getX(g);Wa.fromBufferAttribute(h,p),Jd(Wa,p,c,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,b=f;g<b;g++)Wa.fromBufferAttribute(h,g),Jd(Wa,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Po=class extends Mt{constructor(e=[],t=ur,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ut=class extends Mt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},or=class extends Mt{constructor(e,t,n=ei,r,s,o,a=Dt,c=Dt,l,u=li,h=1){if(u!==li&&u!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fc=class extends or{constructor(e,t=ei,n=ur,r,s,o=Dt,a=Dt,c,l=li){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends Mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function g(b,p,m,x,v,y,S,_,w,M,E){let D=y/w,P=S/M,U=y/2,A=S/2,R=_/2,C=w+1,L=M+1,T=0,N=0,F=new Y;for(let V=0;V<L;V++){let z=V*P-A;for(let X=0;X<C;X++){let ee=X*D-U;F[b]=ee*x,F[p]=z*v,F[m]=R,l.push(F.x,F.y,F.z),F[b]=0,F[p]=0,F[m]=_>0?1:-1,u.push(F.x,F.y,F.z),h.push(X/w),h.push(1-V/M),T+=1}}for(let V=0;V<M;V++)for(let z=0;z<w;z++){let X=d+z+C*V,ee=d+z+C*(V+1),G=d+(z+1)+C*(V+1),Z=d+(z+1)+C*V;c.push(X,ee,Z),c.push(ee,G,Z),N+=6}a.addGroup(f,N,E),f+=N,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ts=class i extends tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new Y,u=new ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lo=class i extends tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],g=0,b=[],p=n/2,m=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function x(){let y=new Y,S=new Y,_=0,w=(t-e)/n;for(let M=0;M<=s;M++){let E=[],D=M/s,P=D*(t-e)+e;for(let U=0;U<=r;U++){let A=U/r,R=A*c+a,C=Math.sin(R),L=Math.cos(R);S.x=P*C,S.y=-D*n+p,S.z=P*L,h.push(S.x,S.y,S.z),y.set(C,w,L).normalize(),d.push(y.x,y.y,y.z),f.push(A,1-D),E.push(g++)}b.push(E)}for(let M=0;M<r;M++)for(let E=0;E<s;E++){let D=b[E][M],P=b[E+1][M],U=b[E+1][M+1],A=b[E][M+1];(e>0||E!==0)&&(u.push(D,P,A),_+=3),(t>0||E!==s-1)&&(u.push(P,U,A),_+=3)}l.addGroup(m,_,0),m+=_}function v(y){let S=g,_=new ze,w=new Y,M=0,E=y===!0?e:t,D=y===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,p*D,0),d.push(0,D,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=r;U++){let R=U/r*c+a,C=Math.cos(R),L=Math.sin(R);w.x=E*L,w.y=p*D,w.z=E*C,h.push(w.x,w.y,w.z),d.push(0,D,0),_.x=C*.5+.5,_.y=L*.5*D+.5,f.push(_.x,_.y),g++}for(let U=0;U<r;U++){let A=S+U,R=P+U;y===!0?u.push(R,R+1,A):u.push(R+1,R,A),M+=3}l.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};Gu=class{static triangulate(e,t,n=2){return $1(e,t,n)}},ln=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];ep(e),tp(n,e);let o=e.length;t.forEach(ep);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,tp(n,t[c]);let a=Gu.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};Fo=class i extends tt{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new Y,d=new ze,f=new Y,g=new Y,b=new Y,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(g)}for(let x=0;x<=t;x++){let v=n+x*u*r,y=Math.sin(v),S=Math.cos(v);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*y,h.y=e[_].y,h.z=e[_].x*S,o.push(h.x,h.y,h.z),d.x=x/t,d.y=_/(e.length-1),a.push(d.x,d.y);let w=c[3*_+0]*y,M=c[3*_+1],E=c[3*_+0]*S;l.push(w,M,E)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,S=y,_=y+e.length,w=y+e.length+1,M=y+1;s.push(S,_,M),s.push(w,M,_)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Kn=class i extends tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],b=[],p=[];for(let m=0;m<u;m++){let x=m*d-o;for(let v=0;v<l;v++){let y=v*h-s;g.push(y,-x,0),b.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let v=x+l*m,y=x+l*(m+1),S=x+1+l*(m+1),_=x+1+l*m;f.push(v,y,_),f.push(y,S,_)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},As=class i extends tt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/r,f=new Y,g=new ze;for(let b=0;b<=r;b++){for(let p=0;p<=n;p++){let m=s+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let b=0;b<r;b++){let p=b*(n+1);for(let m=0;m<n;m++){let x=m+p,v=x,y=x+n+1,S=x+n+2,_=x+1;a.push(v,y,_),a.push(y,S,_)}}this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ar=class i extends tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Y,d=new Y,f=[],g=[],b=[],p=[];for(let m=0;m<=n;m++){let x=[],v=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let _=S/t;h.x=-e*Math.cos(r+_*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(r+_*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),p.push(_+y,1-v),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let v=u[m][x+1],y=u[m][x],S=u[m+1][x],_=u[m+1][x+1];(m!==0||o>0)&&f.push(v,y,_),(m!==n-1||c<Math.PI)&&f.push(y,S,_)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};Zp={clone:Vr,merge:un},ub=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Xt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ub,this.fragmentShader=hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=lb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rs=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nt=class extends Xt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dc=class extends Xt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends Xt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};fi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends fi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:s=e,a=2*t-n;break;case Ou:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bu:o=e,c=2*n-t;break;case Ou:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),b=g*g,p=b*g,m=-d*p+2*d*b-d*g,x=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*b+.5*g,y=f*p-f*b;for(let S=0;S!==a;++S)s[S]=m*o[u+S]+x*o[l+S]+v*o[c+S]+y*o[h+S];return s}},gc=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},bc=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends fi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.settings||this.DefaultSettings_,h=u.inTangents,d=u.outTangents;if(!h||!d){let b=(n-t)/(r-t),p=1-b;for(let m=0;m!==a;++m)s[m]=o[l+m]*p+o[c+m]*b;return s}let f=a*2,g=e-1;for(let b=0;b!==a;++b){let p=o[l+b],m=o[c+b],x=g*f+b*2,v=d[x],y=d[x+1],S=e*f+b*2,_=h[S],w=h[S+1],M=(n-t)/(r-t),E,D,P,U,A;for(let R=0;R<8;R++){E=M*M,D=E*M,P=1-M,U=P*P,A=U*P;let L=A*t+3*U*M*v+3*P*E*_+D*r-n;if(Math.abs(L)<1e-10)break;let T=3*U*(v-t)+6*P*M*(_-v)+3*E*(r-_);if(Math.abs(T)<1e-10)break;M=M-L/T,M=Math.max(0,Math.min(1,M))}s[b]=A*p+3*U*M*y+3*P*E*w+D*m}return s}},vn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case Uu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&c1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Za,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Rr;zi=class extends vn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ar;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Bo=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName="color";di=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};di.prototype.ValueTypeName="number";vc=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)an.slerpFlat(s,0,o,l-a,o,l,c);return s}},pi=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends vn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ar;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;mi=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};mi.prototype.ValueTypeName="vector";Oo=class{constructor(e="",t=-1,n=[],r=Lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(pb(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(vn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=fb(c);c=np(c,1,u),l=np(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new di(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(We("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ye("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,b){if(f.length!==0){let p=[],m=[];Kp(f,p,m,g),p.length!==0&&b.push(new h(d,p,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)f[d[g].morphTargets[b]]=-1;for(let b in f){let p=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){let v=d[g];p.push(v.time),m.push(v.morphTarget===b?1:0)}r.push(new di(".morphTargetInfluence["+b+"]",p,m))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(mi,f+".position",d,"pos",r),n(pi,f+".quaternion",d,"rot",r),n(mi,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ip(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ip(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};zo=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new zo,Jn=class{constructor(e){this.manager=e!==void 0?e:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";Ni={},Wu=class extends Error{constructor(e,t){super(e),this.response=t}},Cs=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ci.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:r});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ni[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,b=0,p=new ReadableStream({start(m){x();function x(){h.read().then(({done:v,value:y})=>{if(v)m.close();else{b+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let _=0,w=u.length;_<w;_++){let M=u[_];M.onProgress&&M.onProgress(S)}m.enqueue(y),x()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Wu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ci.add(`file:${e}`,l);let u=Ni[e];delete Ni[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ni[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ni[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fs=new WeakMap,yc=class extends Jn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=fs.get(o);h===void 0&&(h=[],fs.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=xs("img");function c(){u(),t&&t(this);let h=fs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}fs.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),ci.remove(`image:${e}`);let d=fs.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}fs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},cr=class extends Jn{constructor(e){super(e)}load(e,t,n,r){let s=new Mt,o=new yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Lr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lu=new qe,rp=new Y,sp=new Y,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),Lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===bs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ya=new Y,qa=new an,oi=new Y,Nr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ya,qa,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,qa,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ya,qa,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,qa,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nr=new Y,op=new ze,ap=new ze,Rt=class extends Nr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,op,ap),t.subVectors(ap,op)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xu=class extends Vo{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ho=class extends Lr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$u=class extends Vo{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0}},ko=class extends Lr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lr=class extends Nr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ju=class extends Vo{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new ju}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Du=new WeakMap,Go=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Du.has(o)===!0)r&&r(Du.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ci.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Du.set(c,l),ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ds=-90,ps=1,_c=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rt(ds,ps,e,t);r.layers=this.layers,this.add(r);let s=new Rt(ds,ps,e,t);s.layers=this.layers,this.add(s);let o=new Rt(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new Rt(ds,ps,e,t);a.layers=this.layers,this.add(a);let c=new Rt(ds,ps,e,t);c.layers=this.layers,this.add(c);let l=new Rt(ds,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mc=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},gh="\\[\\]\\.:\\/",mb=new RegExp("["+gh+"]","g"),bh="[^"+gh+"]",gb="[^"+gh.replace("\\.","")+"]",bb=/((?:WC+[\/:])*)/.source.replace("WC",bh),xb=/(WCOD+)?/.source.replace("WCOD",gb),vb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),yb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),_b=new RegExp("^"+bb+xb+vb+yb+"$"),Mb=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let r=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mb,"")}static parseTrackName(e){let t=_b.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Mb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Yu;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];OS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183")});function _m(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Tb(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],b=h[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let b=h[f];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function ov(i,e,t,n,r,s){let o=new De(0),a=r===!0?0:1,c,l,u=null,h=0,d=null;function f(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=e.get(v,y)}return v}function g(x){let v=!1,y=f(x);y===null?p(o,a):y&&y.isColor&&(p(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,v){let y=f(v);y&&(y.isCubeTexture||y.mapping===Xo)?(l===void 0&&(l=new Ze(new Zn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Vr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Hr.copy(v.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Hr)),l.material.toneMapped=ct.getTransfer(y.colorSpace)!==pt,(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new Kn(2,2),new Pt({name:"BackgroundMaterial",uniforms:Vr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ct.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(fl,mh(i)),t.buffers.color.setClear(fl.r,fl.g,fl.b,v,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:b,dispose:m}}function av(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(P,U,A,R,C){let L=!1,T=h(P,R,A,U);s!==T&&(s=T,l(s.object)),L=f(P,R,A,C),L&&g(P,R,A,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(P,U,A,R),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,A,R){let C=R.wireframe===!0,L=n[U.id];L===void 0&&(L={},n[U.id]=L);let T=P.isInstancedMesh===!0?P.id:0,N=L[T];N===void 0&&(N={},L[T]=N);let F=N[A.id];F===void 0&&(F={},N[A.id]=F);let V=F[C];return V===void 0&&(V=d(c()),F[C]=V),V}function d(P){let U=[],A=[],R=[];for(let C=0;C<t;C++)U[C]=0,A[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:A,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,U,A,R){let C=s.attributes,L=U.attributes,T=0,N=A.getAttributes();for(let F in N)if(N[F].location>=0){let z=C[F],X=L[F];if(X===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),z===void 0||z.attribute!==X||X&&z.data!==X.data)return!0;T++}return s.attributesNum!==T||s.index!==R}function g(P,U,A,R){let C={},L=U.attributes,T=0,N=A.getAttributes();for(let F in N)if(N[F].location>=0){let z=L[F];z===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(z=P.instanceColor));let X={};X.attribute=z,z&&z.data&&(X.data=z.data),C[F]=X,T++}s.attributes=C,s.attributesNum=T,s.index=R}function b(){let P=s.newAttributes;for(let U=0,A=P.length;U<A;U++)P[U]=0}function p(P){m(P,0)}function m(P,U){let A=s.newAttributes,R=s.enabledAttributes,C=s.attributeDivisors;A[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),C[P]!==U&&(i.vertexAttribDivisor(P,U),C[P]=U)}function x(){let P=s.newAttributes,U=s.enabledAttributes;for(let A=0,R=U.length;A<R;A++)U[A]!==P[A]&&(i.disableVertexAttribArray(A),U[A]=0)}function v(P,U,A,R,C,L,T){T===!0?i.vertexAttribIPointer(P,U,A,C,L):i.vertexAttribPointer(P,U,A,R,C,L)}function y(P,U,A,R){b();let C=R.attributes,L=A.getAttributes(),T=U.defaultAttributeValues;for(let N in L){let F=L[N];if(F.location>=0){let V=C[N];if(V===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let z=V.normalized,X=V.itemSize,ee=e.get(V);if(ee===void 0)continue;let G=ee.buffer,Z=ee.type,W=ee.bytesPerElement,j=Z===i.INT||Z===i.UNSIGNED_INT||V.gpuType===wc;if(V.isInterleavedBufferAttribute){let k=V.data,J=k.stride,ie=V.offset;if(k.isInstancedInterleavedBuffer){for(let re=0;re<F.locationSize;re++)m(F.location+re,k.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let re=0;re<F.locationSize;re++)p(F.location+re);i.bindBuffer(i.ARRAY_BUFFER,G);for(let re=0;re<F.locationSize;re++)v(F.location+re,X/F.locationSize,Z,z,J*W,(ie+X/F.locationSize*re)*W,j)}else{if(V.isInstancedBufferAttribute){for(let k=0;k<F.locationSize;k++)m(F.location+k,V.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let k=0;k<F.locationSize;k++)p(F.location+k);i.bindBuffer(i.ARRAY_BUFFER,G);for(let k=0;k<F.locationSize;k++)v(F.location+k,X/F.locationSize,Z,z,X*W,X/F.locationSize*k*W,j)}}else if(T!==void 0){let z=T[N];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(F.location,z);break;case 3:i.vertexAttrib3fv(F.location,z);break;case 4:i.vertexAttrib4fv(F.location,z);break;default:i.vertexAttrib1fv(F.location,z)}}}}x()}function S(){E();for(let P in n){let U=n[P];for(let A in U){let R=U[A];for(let C in R){let L=R[C];for(let T in L)u(L[T].object),delete L[T];delete R[C]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let A in U){let R=U[A];for(let C in R){let L=R[C];for(let T in L)u(L[T].object),delete L[T];delete R[C]}}delete n[P.id]}function w(P){for(let U in n){let A=n[U];for(let R in A){let C=A[R];if(C[P.id]===void 0)continue;let L=C[P.id];for(let T in L)u(L[T].object),delete L[T];delete C[P.id]}}}function M(P){for(let U in n){let A=n[U],R=P.isInstancedMesh===!0?P.id:0,C=A[R];if(C!==void 0){for(let L in C){let T=C[L];for(let N in T)u(T[N].object),delete T[N];delete C[L]}delete A[R],Object.keys(A).length===0&&delete n[U]}}}function E(){D(),o=!0,s!==r&&(s=r,l(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:D,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:p,disableUnusedAttributes:x}}function cv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*d[b];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let M=w===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Rn&&!M)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:_}}function uv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ai,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{let x=s?0:n,v=x*4,y=m.clippingState||null;c.value=y,y=u(g,d,v,f);for(let S=0;S!==v;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=c.value,g!==!0||p===null){let m=f+b*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=f;v!==b;++v,y+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}function dv(i){let e=[],t=[],n=[],r=i,s=i-fr+1+Qp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-fr?c=Qp[o-i+fr-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,b=3,p=2,m=1,x=new Float32Array(b*g*f),v=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let _=0;_<f;_++){let w=_%3*2/3-1,M=_>2?0:-1,E=[w,M,0,w+2/3,M,0,w+2/3,M+1,0,w,M,0,w+2/3,M+1,0,w,M+1,0];x.set(E,b*g*_),v.set(d,p*g*_);let D=[_,_,_,_,_,_];y.set(D,m*g*_)}let S=new tt;S.setAttribute("position",new $e(x,b)),S.setAttribute("uv",new $e(v,p)),S.setAttribute("faceIndex",new $e(y,m)),n.push(new Ze(S,null)),r>fr&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function tm(i,e,t){let n=new Kt(i,e,t);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function pv(i,e,t){return new Pt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:gl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function mv(i,e,t){let n=new Float32Array(Gr),r=new Y(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function nm(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function im(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sc||f===Ec)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new pl(g.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,g=f===Sc||f===Ec,b=f===ur||f===Br;if(g||b){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Wr(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Wr(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,f){return f===Sc?d.mapping=ur:f===Ec&&(d.mapping=Br),d}function c(d){let f=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function bv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&yo("WebGLRenderer: "+n+" extension not supported."),r}}}function xv(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,b=0;if(g===void 0)return;if(f!==null){let x=f.array;b=f.version;for(let v=0,y=x.length;v<y;v+=3){let S=x[v+0],_=x[v+1],w=x[v+2];d.push(S,_,_,w,w,S)}}else{let x=g.array;b=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let S=v+0,_=v+1,w=v+2;d.push(S,_,_,w,w,S)}}let p=new(g.count>=65535?To:Eo)(d,1);p.version=b;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function vv(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(d,f,g,b){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],b[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,b,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*b[x];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function _v(i,e,t){let n=new WeakMap,r=new St;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let _=new Float32Array(y*S*4*h),w=new _o(_,y,S,h);w.type=Rn,w.needsUpdate=!0;let M=v*4;for(let D=0;D<h;D++){let P=p[D],U=m[D],A=x[D],R=y*S*4*D;for(let C=0;C<P.count;C++){let L=C*M;f===!0&&(r.fromBufferAttribute(P,C),_[R+L+0]=r.x,_[R+L+1]=r.y,_[R+L+2]=r.z,_[R+L+3]=0),g===!0&&(r.fromBufferAttribute(U,C),_[R+L+4]=r.x,_[R+L+5]=r.y,_[R+L+6]=r.z,_[R+L+7]=0),b===!0&&(r.fromBufferAttribute(A,C),_[R+L+8]=r.x,_[R+L+9]=r.y,_[R+L+10]=r.z,_[R+L+11]=A.itemSize===4?r.w:1)}}d={count:h,texture:w,size:new ze(y,S)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Mv(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function Ev(i,e,t,n,r){let s=new Kt(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),o=new Kt(e,t,{type:xi,depthBuffer:!1,stencilBuffer:!1}),a=new tt;a.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let c=new Rs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Ze(a,c),u=new lr(-1,1,1,-1,0,1),h=null,d=null,f=!1,g,b=null,p=[],m=!1;this.setSize=function(x,v){s.setSize(x,v),o.setSize(x,v);for(let y=0;y<p.length;y++){let S=p[y];S.setSize&&S.setSize(x,v)}},this.setEffects=function(x){p=x,m=p.length>0&&p[0].isRenderPass===!0;let v=s.width,y=s.height;for(let S=0;S<p.length;S++){let _=p[S];_.setSize&&_.setSize(v,y)}},this.begin=function(x,v){if(f||x.toneMapping===Qn&&p.length===0)return!1;if(b=v,v!==null){let y=v.width,S=v.height;(s.width!==y||s.height!==S)&&this.setSize(y,S)}return m===!1&&x.setRenderTarget(s),g=x.toneMapping,x.toneMapping=Qn,!0},this.hasRenderPass=function(){return m},this.end=function(x,v){x.toneMapping=g,f=!0;let y=s,S=o;for(let _=0;_<p.length;_++){let w=p[_];if(w.enabled!==!1&&(w.render(x,S,y,v),w.needsSwap!==!1)){let M=y;y=S,S=M}}if(h!==x.outputColorSpace||d!==x.toneMapping){h=x.outputColorSpace,d=x.toneMapping,c.defines={},ct.getTransfer(h)===pt&&(c.defines.SRGB_TRANSFER="");let _=Sv[d];_&&(c.defines[_]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=y.texture,x.setRenderTarget(b),x.render(l,u),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=rm[r];if(s===void 0&&(s=new Float32Array(r),rm[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;cm.set(n),i.uniformMatrix2fv(this.addr,!1,cm),Vt(t,n)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),Vt(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;om.set(n),i.uniformMatrix4fv(this.addr,!1,om),Vt(t,n)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Vv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wh.compareFunction=t.isReversedDepthBuffer()?hl:ul,s=wh):s=Mm,t.setTexture2D(e||s,r)}function Hv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Em,r)}function kv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Tm,r)}function Gv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Sm,r)}function Wv(i){switch(i){case 5126:return Tv;case 35664:return wv;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Bv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Xv(i,e){i.uniform1fv(this.addr,e)}function $v(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function jv(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function Yv(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function qv(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jv(i,e){i.uniform1iv(this.addr,e)}function Qv(i,e){i.uniform2iv(this.addr,e)}function ey(i,e){i.uniform3iv(this.addr,e)}function ty(i,e){i.uniform4iv(this.addr,e)}function ny(i,e){i.uniform1uiv(this.addr,e)}function iy(i,e){i.uniform2uiv(this.addr,e)}function ry(i,e){i.uniform3uiv(this.addr,e)}function sy(i,e){i.uniform4uiv(this.addr,e)}function oy(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=wh:o=Mm;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function ay(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Em,s[o])}function cy(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Tm,s[o])}function ly(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Sm,s[o])}function uy(i){switch(i){case 5126:return Xv;case 35664:return $v;case 35665:return jv;case 35666:return Yv;case 35674:return qv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return Jv;case 35667:case 35671:return Qv;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return ry;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}function lm(i,e){i.seq.push(e),i.map[e.id]=e}function hy(i,e,t){let n=i.name,r=n.length;for(Eh.lastIndex=0;;){let s=Eh.exec(n),o=Eh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){lm(t,l===void 0?new Ah(a,i,e):new Rh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ch(a),lm(t,h)),t=h}}}function um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function py(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function my(i){ct._getMatrix(hm,ct.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case xo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+py(i.getShaderSource(e),a)}else return s}function gy(i,e){let t=my(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xy(i,e){let t=by[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vy(){ct.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function _y(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function My(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ea(i){return i!==""}function dm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ph(i){return i.replace(Sy,Ty)}function Ty(i,e){let t=et[e];if(t===void 0){let n=Ey.get(e);if(n!==void 0)t=et[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ph(t)}function mm(i){return i.replace(wy,Ay)}function Ay(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cy(i){return Ry[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Iy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Py[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function Dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[i.combine]||"ENVMAP_BLENDING_NONE"}function Fy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function By(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Cy(t),l=Iy(t),u=Dy(t),h=Uy(t),d=Fy(t),f=yy(t),g=_y(s),b=r.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(p=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?et.tonemapping_pars_fragment:"",t.toneMapping!==Qn?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,gy("linearToOutputTexel",t.outputColorSpace),vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=Ph(o),o=dm(o,t),o=pm(o,t),a=Ph(a),a=dm(a,t),a=pm(a,t),o=mm(o),a=mm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+p+o,y=x+m+a,S=um(r,r.VERTEX_SHADER,v),_=um(r,r.FRAGMENT_SHADER,y);r.attachShader(b,S),r.attachShader(b,_),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function w(P){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(b)||"",A=r.getShaderInfoLog(S)||"",R=r.getShaderInfoLog(_)||"",C=U.trim(),L=A.trim(),T=R.trim(),N=!0,F=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,S,_);else{let V=fm(r,S,"vertex"),z=fm(r,_,"fragment");Ye("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+V+`
`+z)}else C!==""?We("WebGLProgram: Program Info Log:",C):(L===""||T==="")&&(F=!1);F&&(P.diagnostics={runnable:N,programLog:C,vertexShader:{log:L,prefix:p},fragmentShader:{log:T,prefix:m}})}r.deleteShader(S),r.deleteShader(_),M=new Bs(r,b),E=My(r,b)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(b,fy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dy++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=_,this}function zy(i,e,t,n,r,s){let o=new Mo,a=new Ih,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function b(M,E,D,P,U){let A=P.fog,R=U.geometry,C=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,L=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,T=e.get(M.envMap||C,L),N=T&&T.mapping===Xo?T.image.height:null,F=f[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&We("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,z=V!==void 0?V.length:0,X=0;R.morphAttributes.position!==void 0&&(X=1),R.morphAttributes.normal!==void 0&&(X=2),R.morphAttributes.color!==void 0&&(X=3);let ee,G,Z,W;if(F){let rt=_i[F];ee=rt.vertexShader,G=rt.fragmentShader}else ee=M.vertexShader,G=M.fragmentShader,a.update(M),Z=a.getVertexShaderID(M),W=a.getFragmentShaderID(M);let j=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),J=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,re=!!M.map,de=!!M.matcap,ce=!!T,be=!!M.aoMap,xe=!!M.lightMap,ye=!!M.bumpMap,Ce=!!M.normalMap,$=!!M.displacementMap,se=!!M.emissiveMap,oe=!!M.metalnessMap,me=!!M.roughnessMap,ue=M.anisotropy>0,B=M.clearcoat>0,I=M.dispersion>0,H=M.iridescence>0,q=M.sheen>0,Q=M.transmission>0,ne=ue&&!!M.anisotropyMap,Ae=B&&!!M.clearcoatMap,ve=B&&!!M.clearcoatNormalMap,_e=B&&!!M.clearcoatRoughnessMap,Pe=H&&!!M.iridescenceMap,he=H&&!!M.iridescenceThicknessMap,ge=q&&!!M.sheenColorMap,Ee=q&&!!M.sheenRoughnessMap,Se=!!M.specularMap,Re=!!M.specularColorMap,Ve=!!M.specularIntensityMap,K=Q&&!!M.transmissionMap,we=Q&&!!M.thicknessMap,Te=!!M.gradientMap,Ie=!!M.alphaMap,Me=M.alphaTest>0,pe=!!M.alphaHash,Fe=!!M.extensions,je=Qn;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=i.toneMapping);let ht={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:G,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:J,instancingColor:J&&U.instanceColor!==null,instancingMorph:J&&U.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Zt,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:de,envMap:ce,envMapMode:ce&&T.mapping,envMapCubeUVHeight:N,aoMap:be,lightMap:xe,bumpMap:ye,normalMap:Ce,displacementMap:$,emissiveMap:se,normalMapObjectSpace:Ce&&M.normalMapType===Np,normalMapTangentSpace:Ce&&M.normalMapType===dh,metalnessMap:oe,roughnessMap:me,anisotropy:ue,anisotropyMap:ne,clearcoat:B,clearcoatMap:Ae,clearcoatNormalMap:ve,clearcoatRoughnessMap:_e,dispersion:I,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:he,sheen:q,sheenColorMap:ge,sheenRoughnessMap:Ee,specularMap:Se,specularColorMap:Re,specularIntensityMap:Ve,transmission:Q,transmissionMap:K,thicknessMap:we,gradientMap:Te,opaque:M.transparent===!1&&M.blending===Tr&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Me,alphaHash:pe,combine:M.combine,mapUv:re&&g(M.map.channel),aoMapUv:be&&g(M.aoMap.channel),lightMapUv:xe&&g(M.lightMap.channel),bumpMapUv:ye&&g(M.bumpMap.channel),normalMapUv:Ce&&g(M.normalMap.channel),displacementMapUv:$&&g(M.displacementMap.channel),emissiveMapUv:se&&g(M.emissiveMap.channel),metalnessMapUv:oe&&g(M.metalnessMap.channel),roughnessMapUv:me&&g(M.roughnessMap.channel),anisotropyMapUv:ne&&g(M.anisotropyMap.channel),clearcoatMapUv:Ae&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(M.sheenRoughnessMap.channel),specularMapUv:Se&&g(M.specularMap.channel),specularColorMapUv:Re&&g(M.specularColorMap.channel),specularIntensityMapUv:Ve&&g(M.specularIntensityMap.channel),transmissionMapUv:K&&g(M.transmissionMap.channel),thicknessMapUv:we&&g(M.thicknessMap.channel),alphaMapUv:Ie&&g(M.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ce||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!R.attributes.uv&&(re||Ie),fog:!!A,useFog:M.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||R.attributes.normal===void 0&&Ce===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:k,skinning:U.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:X,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:se&&M.emissiveMap.isVideoTexture===!0&&ct.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===lt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(m(E,M),x(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let E=f[M.type],D;if(E){let P=_i[E];D=Zp.clone(P.uniforms)}else D=M.uniforms;return D}function y(M,E){let D=u.get(E);return D!==void 0?++D.usedTimes:(D=new By(i,E,M,r),l.push(D),u.set(E,D)),D}function S(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function _(M){a.remove(M)}function w(){a.dispose()}return{getParameters:b,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:_,programs:l,dispose:w}}function Vy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,b,p,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=o(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=p,x.group=m),e++,x}function c(d,f,g,b,p,m){let x=a(d,f,g,b,p,m);g.transmission>0?n.push(x):g.transparent===!0?r.push(x):t.push(x)}function l(d,f,g,b,p,m){let x=a(d,f,g,b,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||Hy),n.length>1&&n.sort(f||bm),r.length>1&&r.sort(f||bm)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function ky(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new xm,i.set(n,[o])):r>=s.length?(o=new xm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new De};break;case"SpotLight":t={position:new Y,direction:new Y,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function $y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jy(i){let e=new Gy,t=Wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let r=new Y,s=new qe,o=new qe;function a(l){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,b=0,p=0,m=0,x=0,v=0,y=0,S=0,_=0,w=0;l.sort($y);for(let E=0,D=l.length;E<D;E++){let P=l[E],U=P.color,A=P.intensity,R=P.distance,C=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zr?C=P.shadow.map.texture:C=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*A,h+=U.g*A,d+=U.b*A;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],A);w++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let T=P.shadow,N=t.get(P);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize=T.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=C,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=L,f++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(U).multiplyScalar(A),L.distance=R,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[b]=L;let T=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,T.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[b]=T.matrix,P.castShadow){let N=t.get(P);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize=T.mapSize,n.spotShadow[b]=N,n.spotShadowMap[b]=C,y++}b++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(U).multiplyScalar(A),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=L,p++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let T=P.shadow,N=t.get(P);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize=T.mapSize,N.shadowCameraNear=T.camera.near,N.shadowCameraFar=T.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=L,g++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(A),L.groundColor.copy(P.groundColor).multiplyScalar(A),n.hemi[m]=L,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let M=n.hash;(M.directionalLength!==f||M.pointLength!==g||M.spotLength!==b||M.rectAreaLength!==p||M.hemiLength!==m||M.numDirectionalShadows!==x||M.numPointShadows!==v||M.numSpotShadows!==y||M.numSpotMaps!==S||M.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+S-_,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=w,M.directionalLength=f,M.pointLength=g,M.spotLength=b,M.rectAreaLength=p,M.hemiLength=m,M.numDirectionalShadows=x,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=S,M.numLightProbes=w,n.version=Xy++)}function c(l,u){let h=0,d=0,f=0,g=0,b=0,p=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let v=l[m];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),h++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),b++}}}return{setup:a,setupView:c,state:n}}function vm(i){let e=new jy(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Yy(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new vm(i),e.set(r,[a])):s>=o.length?(a=new vm(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qy(i,e,t){let n=new Bi,r=new ze,s=new ze,o=new St,a=new dc,c=new pc,l={},u=t.maxTextureSize,h={[Yn]:jt,[jt]:Yn,[lt]:lt},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:qy,fragmentShader:Zy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ze(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let m=this.type;this.render=function(_,w,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===up&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ur);let E=i.getRenderTarget(),D=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let A=m!==this.type;A&&w.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(C=>C.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,C=_.length;R<C;R++){let L=_[R],T=L.shadow;if(T===void 0){We("WebGLShadowMap:",L,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;r.copy(T.mapSize);let N=T.getFrameExtents();r.multiply(N),s.copy(T.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,T.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,T.mapSize.y=s.y));let F=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=F,T.map===null||A===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===Ps){if(L.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Kt(r.x,r.y,{format:zr,type:xi,minFilter:dt,magFilter:dt,generateMipmaps:!1}),T.map.texture.name=L.name+".shadowMap",T.map.depthTexture=new or(r.x,r.y,Rn),T.map.depthTexture.name=L.name+".shadowMapDepth",T.map.depthTexture.format=li,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Dt,T.map.depthTexture.magFilter=Dt}else L.isPointLight?(T.map=new pl(r.x),T.map.depthTexture=new fc(r.x,ei)):(T.map=new Kt(r.x,r.y),T.map.depthTexture=new or(r.x,r.y,ei)),T.map.depthTexture.name=L.name+".shadowMap",T.map.depthTexture.format=li,this.type===Ur?(T.map.depthTexture.compareFunction=F?hl:ul,T.map.depthTexture.minFilter=dt,T.map.depthTexture.magFilter=dt):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Dt,T.map.depthTexture.magFilter=Dt);T.camera.updateProjectionMatrix()}let V=T.map.isWebGLCubeRenderTarget?6:1;for(let z=0;z<V;z++){if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,z),i.clear();else{z===0&&(i.setRenderTarget(T.map),i.clear());let X=T.getViewport(z);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),U.viewport(o)}if(L.isPointLight){let X=T.camera,ee=T.matrix,G=L.distance||X.far;G!==X.far&&(X.far=G,X.updateProjectionMatrix()),Qo.setFromMatrixPosition(L.matrixWorld),X.position.copy(Qo),Th.copy(X.position),Th.add(Ky[z]),X.up.copy(Jy[z]),X.lookAt(Th),X.updateMatrixWorld(),ee.makeTranslation(-Qo.x,-Qo.y,-Qo.z),ym.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),T._frustum.setFromProjectionMatrix(ym,X.coordinateSystem,X.reversedDepth)}else T.updateMatrices(L);n=T.getFrustum(),y(w,M,T.camera,L,this.type)}T.isPointLightShadow!==!0&&this.type===Ps&&x(T,M),T.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,D,P)};function x(_,w){let M=e.update(b);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Kt(r.x,r.y,{format:zr,type:xi})),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(w,null,M,d,b,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(w,null,M,f,b,null)}function v(_,w,M,E){let D=null,P=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)D=P;else if(D=M.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=D.uuid,A=w.uuid,R=l[U];R===void 0&&(R={},l[U]=R);let C=R[A];C===void 0&&(C=D.clone(),R[A]=C,w.addEventListener("dispose",S)),D=C}if(D.visible=w.visible,D.wireframe=w.wireframe,E===Ps?D.side=w.shadowSide!==null?w.shadowSide:w.side:D.side=w.shadowSide!==null?w.shadowSide:h[w.side],D.alphaMap=w.alphaMap,D.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,D.map=w.map,D.clipShadows=w.clipShadows,D.clippingPlanes=w.clippingPlanes,D.clipIntersection=w.clipIntersection,D.displacementMap=w.displacementMap,D.displacementScale=w.displacementScale,D.displacementBias=w.displacementBias,D.wireframeLinewidth=w.wireframeLinewidth,D.linewidth=w.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let U=i.properties.get(D);U.light=M}return D}function y(_,w,M,E,D){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Ps)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let A=e.update(_),R=_.material;if(Array.isArray(R)){let C=A.groups;for(let L=0,T=C.length;L<T;L++){let N=C[L],F=R[N.materialIndex];if(F&&F.visible){let V=v(_,F,E,D);_.onBeforeShadow(i,_,w,M,A,V,N),i.renderBufferDirect(M,null,A,V,_,N),_.onAfterShadow(i,_,w,M,A,V,N)}}}else if(R.visible){let C=v(_,R,E,D);_.onBeforeShadow(i,_,w,M,A,C,null),i.renderBufferDirect(M,null,A,C,_,null),_.onAfterShadow(i,_,w,M,A,C,null)}}let U=_.children;for(let A=0,R=U.length;A<R;A++)y(U[A],w,M,E,D)}function S(_){_.target.removeEventListener("dispose",S);for(let M in l){let E=l[M],D=_.target.uuid;D in E&&(E[D].dispose(),delete E[D])}}}function e_(i,e){function t(){let K=!1,we=new St,Te=null,Ie=new St(0,0,0,0);return{setMask:function(Me){Te!==Me&&!K&&(i.colorMask(Me,Me,Me,Me),Te=Me)},setLocked:function(Me){K=Me},setClear:function(Me,pe,Fe,je,ht){ht===!0&&(Me*=je,pe*=je,Fe*=je),we.set(Me,pe,Fe,je),Ie.equals(we)===!1&&(i.clearColor(Me,pe,Fe,je),Ie.copy(we))},reset:function(){K=!1,Te=null,Ie.set(-1,0,0,0)}}}function n(){let K=!1,we=!1,Te=null,Ie=null,Me=null;return{setReversed:function(pe){if(we!==pe){let Fe=e.get("EXT_clip_control");pe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),we=pe;let je=Me;Me=null,this.setClear(je)}},getReversed:function(){return we},setTest:function(pe){pe?j(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(pe){Te!==pe&&!K&&(i.depthMask(pe),Te=pe)},setFunc:function(pe){if(we&&(pe=Wp[pe]),Ie!==pe){switch(pe){case Qa:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=pe}},setLocked:function(pe){K=pe},setClear:function(pe){Me!==pe&&(Me=pe,we&&(pe=1-pe),i.clearDepth(pe))},reset:function(){K=!1,Te=null,Ie=null,Me=null,we=!1}}}function r(){let K=!1,we=null,Te=null,Ie=null,Me=null,pe=null,Fe=null,je=null,ht=null;return{setTest:function(rt){K||(rt?j(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(rt){we!==rt&&!K&&(i.stencilMask(rt),we=rt)},setFunc:function(rt,en,tn){(Te!==rt||Ie!==en||Me!==tn)&&(i.stencilFunc(rt,en,tn),Te=rt,Ie=en,Me=tn)},setOp:function(rt,en,tn){(pe!==rt||Fe!==en||je!==tn)&&(i.stencilOp(rt,en,tn),pe=rt,Fe=en,je=tn)},setLocked:function(rt){K=rt},setClear:function(rt){ht!==rt&&(i.clearStencil(rt),ht=rt)},reset:function(){K=!1,we=null,Te=null,Ie=null,Me=null,pe=null,Fe=null,je=null,ht=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,b=!1,p=null,m=null,x=null,v=null,y=null,S=null,_=null,w=new De(0,0,0),M=0,E=!1,D=null,P=null,U=null,A=null,R=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,T=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=T>=1):N.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=T>=2);let F=null,V={},z=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),ee=new St().fromArray(z),G=new St().fromArray(X);function Z(K,we,Te,Ie){let Me=new Uint8Array(4),pe=i.createTexture();i.bindTexture(K,pe),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Te;Fe++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(we+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return pe}let W={};W[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(wr),ye(!1),Ce(qu),j(i.CULL_FACE),be(bi);function j(K){u[K]!==!0&&(i.enable(K),u[K]=!0)}function k(K){u[K]!==!1&&(i.disable(K),u[K]=!1)}function J(K,we){return h[K]!==we?(i.bindFramebuffer(K,we),h[K]=we,K===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=we),K===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=we),!0):!1}function ie(K,we){let Te=f,Ie=!1;if(K){Te=d.get(we),Te===void 0&&(Te=[],d.set(we,Te));let Me=K.textures;if(Te.length!==Me.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Fe=Me.length;pe<Fe;pe++)Te[pe]=i.COLOR_ATTACHMENT0+pe;Te.length=Me.length,Ie=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Te)}function re(K){return g!==K?(i.useProgram(K),g=K,!0):!1}let de={[rr]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};de[pp]=i.MIN,de[mp]=i.MAX;let ce={[gp]:i.ZERO,[bp]:i.ONE,[xp]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[yp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[_p]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function be(K,we,Te,Ie,Me,pe,Fe,je,ht,rt){if(K===bi){b===!0&&(k(i.BLEND),b=!1);return}if(b===!1&&(j(i.BLEND),b=!0),K!==hp){if(K!==p||rt!==E){if((m!==rr||y!==rr)&&(i.blendEquation(i.FUNC_ADD),m=rr,y=rr),rt)switch(K){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",K);break}else switch(K){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zu:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",K);break}x=null,v=null,S=null,_=null,w.set(0,0,0),M=0,p=K,E=rt}return}Me=Me||we,pe=pe||Te,Fe=Fe||Ie,(we!==m||Me!==y)&&(i.blendEquationSeparate(de[we],de[Me]),m=we,y=Me),(Te!==x||Ie!==v||pe!==S||Fe!==_)&&(i.blendFuncSeparate(ce[Te],ce[Ie],ce[pe],ce[Fe]),x=Te,v=Ie,S=pe,_=Fe),(je.equals(w)===!1||ht!==M)&&(i.blendColor(je.r,je.g,je.b,ht),w.copy(je),M=ht),p=K,E=!1}function xe(K,we){K.side===lt?k(i.CULL_FACE):j(i.CULL_FACE);let Te=K.side===jt;we&&(Te=!Te),ye(Te),K.blending===Tr&&K.transparent===!1?be(bi):be(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),s.setMask(K.colorWrite);let Ie=K.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),se(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(K){D!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),D=K)}function Ce(K){K!==cp?(j(i.CULL_FACE),K!==P&&(K===qu?i.cullFace(i.BACK):K===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),P=K}function $(K){K!==U&&(L&&i.lineWidth(K),U=K)}function se(K,we,Te){K?(j(i.POLYGON_OFFSET_FILL),(A!==we||R!==Te)&&(A=we,R=Te,o.getReversed()&&(we=-we),i.polygonOffset(we,Te))):k(i.POLYGON_OFFSET_FILL)}function oe(K){K?j(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function me(K){K===void 0&&(K=i.TEXTURE0+C-1),F!==K&&(i.activeTexture(K),F=K)}function ue(K,we,Te){Te===void 0&&(F===null?Te=i.TEXTURE0+C-1:Te=F);let Ie=V[Te];Ie===void 0&&(Ie={type:void 0,texture:void 0},V[Te]=Ie),(Ie.type!==K||Ie.texture!==we)&&(F!==Te&&(i.activeTexture(Te),F=Te),i.bindTexture(K,we||W[K]),Ie.type=K,Ie.texture=we)}function B(){let K=V[F];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function q(){try{i.texSubImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function Q(){try{i.texSubImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function ve(){try{i.texStorage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function _e(){try{i.texStorage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function Pe(){try{i.texImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function he(){try{i.texImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function ge(K){ee.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),ee.copy(K))}function Ee(K){G.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),G.copy(K))}function Se(K,we){let Te=l.get(we);Te===void 0&&(Te=new WeakMap,l.set(we,Te));let Ie=Te.get(K);Ie===void 0&&(Ie=i.getUniformBlockIndex(we,K.name),Te.set(K,Ie))}function Re(K,we){let Ie=l.get(we).get(K);c.get(we)!==Ie&&(i.uniformBlockBinding(we,Ie,K.__bindingPointIndex),c.set(we,Ie))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},F=null,V={},h={},d=new WeakMap,f=[],g=null,b=!1,p=null,m=null,x=null,v=null,y=null,S=null,_=null,w=new De(0,0,0),M=0,E=!1,D=null,P=null,U=null,A=null,R=null,ee.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:k,bindFramebuffer:J,drawBuffers:ie,useProgram:re,setBlending:be,setMaterial:xe,setFlipSided:ye,setCullFace:Ce,setLineWidth:$,setPolygonOffset:se,setScissorTest:oe,activeTexture:me,bindTexture:ue,unbindTexture:B,compressedTexImage2D:I,compressedTexImage3D:H,texImage2D:Pe,texImage3D:he,updateUBOMapping:Se,uniformBlockBinding:Re,texStorage2D:ve,texStorage3D:_e,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ae,scissor:ge,viewport:Ee,reset:Ve}}function t_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,I){return f?new OffscreenCanvas(B,I):xs("canvas")}function b(B,I,H){let q=1,Q=ue(B);if((Q.width>H||Q.height>H)&&(q=H/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ne=Math.floor(q*Q.width),Ae=Math.floor(q*Q.height);h===void 0&&(h=g(ne,Ae));let ve=I?g(ne,Ae):h;return ve.width=ne,ve.height=Ae,ve.getContext("2d").drawImage(B,0,0,ne,Ae),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ne+"x"+Ae+")."),ve}else return"data"in B&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),B;return B}function p(B){return B.generateMipmaps}function m(B){i.generateMipmap(B)}function x(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(B,I,H,q,Q=!1){if(B!==null){if(i[B]!==void 0)return i[B];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ne=I;if(I===i.RED&&(H===i.FLOAT&&(ne=i.R32F),H===i.HALF_FLOAT&&(ne=i.R16F),H===i.UNSIGNED_BYTE&&(ne=i.R8)),I===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.R8UI),H===i.UNSIGNED_SHORT&&(ne=i.R16UI),H===i.UNSIGNED_INT&&(ne=i.R32UI),H===i.BYTE&&(ne=i.R8I),H===i.SHORT&&(ne=i.R16I),H===i.INT&&(ne=i.R32I)),I===i.RG&&(H===i.FLOAT&&(ne=i.RG32F),H===i.HALF_FLOAT&&(ne=i.RG16F),H===i.UNSIGNED_BYTE&&(ne=i.RG8)),I===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RG8UI),H===i.UNSIGNED_SHORT&&(ne=i.RG16UI),H===i.UNSIGNED_INT&&(ne=i.RG32UI),H===i.BYTE&&(ne=i.RG8I),H===i.SHORT&&(ne=i.RG16I),H===i.INT&&(ne=i.RG32I)),I===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),H===i.UNSIGNED_INT&&(ne=i.RGB32UI),H===i.BYTE&&(ne=i.RGB8I),H===i.SHORT&&(ne=i.RGB16I),H===i.INT&&(ne=i.RGB32I)),I===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),H===i.UNSIGNED_INT&&(ne=i.RGBA32UI),H===i.BYTE&&(ne=i.RGBA8I),H===i.SHORT&&(ne=i.RGBA16I),H===i.INT&&(ne=i.RGBA32I)),I===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),I===i.RGBA){let Ae=Q?xo:ct.getTransfer(q);H===i.FLOAT&&(ne=i.RGBA32F),H===i.HALF_FLOAT&&(ne=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ne=Ae===pt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(B,I){let H;return B?I===null||I===ei||I===Ds?H=i.DEPTH24_STENCIL8:I===Rn?H=i.DEPTH32F_STENCIL8:I===Ls&&(H=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ei||I===Ds?H=i.DEPTH_COMPONENT24:I===Rn?H=i.DEPTH_COMPONENT32F:I===Ls&&(H=i.DEPTH_COMPONENT16),H}function S(B,I){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==Dt&&B.minFilter!==dt?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function _(B){let I=B.target;I.removeEventListener("dispose",_),M(I),I.isVideoTexture&&u.delete(I)}function w(B){let I=B.target;I.removeEventListener("dispose",w),D(I)}function M(B){let I=n.get(B);if(I.__webglInit===void 0)return;let H=B.source,q=d.get(H);if(q){let Q=q[I.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(B),Object.keys(q).length===0&&d.delete(H)}n.remove(B)}function E(B){let I=n.get(B);i.deleteTexture(I.__webglTexture);let H=B.source,q=d.get(H);delete q[I.__cacheKey],o.memory.textures--}function D(B){let I=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(I.__webglFramebuffer[q]))for(let Q=0;Q<I.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(I.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(I.__webglFramebuffer[q]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[q])}else{if(Array.isArray(I.__webglFramebuffer))for(let q=0;q<I.__webglFramebuffer.length;q++)i.deleteFramebuffer(I.__webglFramebuffer[q]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let q=0;q<I.__webglColorRenderbuffer.length;q++)I.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[q]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let H=B.textures;for(let q=0,Q=H.length;q<Q;q++){let ne=n.get(H[q]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(B)}let P=0;function U(){P=0}function A(){let B=P;return B>=r.maxTextures&&We("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),P+=1,B}function R(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function C(B,I){let H=n.get(B);if(B.isVideoTexture&&oe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&H.__version!==B.version){let q=B.image;if(q===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,B,I);return}}else B.isExternalTexture&&(H.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+I)}function L(B,I){let H=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){W(H,B,I);return}else B.isExternalTexture&&(H.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+I)}function T(B,I){let H=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){W(H,B,I);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+I)}function N(B,I){let H=n.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&H.__version!==B.version){j(H,B,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+I)}let F={[on]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},V={[Dt]:i.NEAREST,[Tc]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[dt]:i.LINEAR,[Is]:i.LINEAR_MIPMAP_NEAREST,[Qt]:i.LINEAR_MIPMAP_LINEAR},z={[Up]:i.NEVER,[Vp]:i.ALWAYS,[Fp]:i.LESS,[ul]:i.LEQUAL,[Bp]:i.EQUAL,[hl]:i.GEQUAL,[Op]:i.GREATER,[zp]:i.NOTEQUAL};function X(B,I){if(I.type===Rn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===dt||I.magFilter===Is||I.magFilter===Or||I.magFilter===Qt||I.minFilter===dt||I.minFilter===Is||I.minFilter===Or||I.minFilter===Qt)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,F[I.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,F[I.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,F[I.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,V[I.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,V[I.minFilter]),I.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,z[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Dt||I.minFilter!==Or&&I.minFilter!==Qt||I.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ee(B,I){let H=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",_));let q=I.source,Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));let ne=R(I);if(ne!==B.__cacheKey){Q[ne]===void 0&&(Q[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[ne].usedTimes++;let Ae=Q[B.__cacheKey];Ae!==void 0&&(Q[B.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(I)),B.__cacheKey=ne,B.__webglTexture=Q[ne].texture}return H}function G(B,I,H){return Math.floor(Math.floor(B/H)/I)}function Z(B,I,H,q){let ne=B.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,H,q,I.data);else{ne.sort((he,ge)=>he.start-ge.start);let Ae=0;for(let he=1;he<ne.length;he++){let ge=ne[Ae],Ee=ne[he],Se=ge.start+ge.count,Re=G(Ee.start,I.width,4),Ve=G(ge.start,I.width,4);Ee.start<=Se+1&&Re===Ve&&G(Ee.start+Ee.count-1,I.width,4)===Re?ge.count=Math.max(ge.count,Ee.start+Ee.count-ge.start):(++Ae,ne[Ae]=Ee)}ne.length=Ae+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),_e=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let he=0,ge=ne.length;he<ge;he++){let Ee=ne[he],Se=Math.floor(Ee.start/4),Re=Math.ceil(Ee.count/4),Ve=Se%I.width,K=Math.floor(Se/I.width),we=Re,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,Ve,K,we,Te,H,q,I.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function W(B,I,H){let q=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(q=i.TEXTURE_3D);let Q=ee(B,I),ne=I.source;t.bindTexture(q,B.__webglTexture,i.TEXTURE0+H);let Ae=n.get(ne);if(ne.version!==Ae.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let ve=ct.getPrimaries(ct.workingColorSpace),_e=I.colorSpace===ki?null:ct.getPrimaries(I.colorSpace),Pe=I.colorSpace===ki||ve===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let he=b(I.image,!1,r.maxTextureSize);he=me(I,he);let ge=s.convert(I.format,I.colorSpace),Ee=s.convert(I.type),Se=v(I.internalFormat,ge,Ee,I.colorSpace,I.isVideoTexture);X(q,I);let Re,Ve=I.mipmaps,K=I.isVideoTexture!==!0,we=Ae.__version===void 0||Q===!0,Te=ne.dataReady,Ie=S(I,he);if(I.isDepthTexture)Se=y(I.format===hr,I.type),we&&(K?t.texStorage2D(i.TEXTURE_2D,1,Se,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Se,he.width,he.height,0,ge,Ee,null));else if(I.isDataTexture)if(Ve.length>0){K&&we&&t.texStorage2D(i.TEXTURE_2D,Ie,Se,Ve[0].width,Ve[0].height);for(let Me=0,pe=Ve.length;Me<pe;Me++)Re=Ve[Me],K?Te&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Re.width,Re.height,ge,Ee,Re.data):t.texImage2D(i.TEXTURE_2D,Me,Se,Re.width,Re.height,0,ge,Ee,Re.data);I.generateMipmaps=!1}else K?(we&&t.texStorage2D(i.TEXTURE_2D,Ie,Se,he.width,he.height),Te&&Z(I,he,ge,Ee)):t.texImage2D(i.TEXTURE_2D,0,Se,he.width,he.height,0,ge,Ee,he.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){K&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Se,Ve[0].width,Ve[0].height,he.depth);for(let Me=0,pe=Ve.length;Me<pe;Me++)if(Re=Ve[Me],I.format!==Cn)if(ge!==null)if(K){if(Te)if(I.layerUpdates.size>0){let Fe=xh(Re.width,Re.height,I.format,I.type);for(let je of I.layerUpdates){let ht=Re.data.subarray(je*Fe/Re.data.BYTES_PER_ELEMENT,(je+1)*Fe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,je,Re.width,Re.height,1,ge,ht)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Re.width,Re.height,he.depth,ge,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Se,Re.width,Re.height,he.depth,0,Re.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Re.width,Re.height,he.depth,ge,Ee,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Se,Re.width,Re.height,he.depth,0,ge,Ee,Re.data)}else{K&&we&&t.texStorage2D(i.TEXTURE_2D,Ie,Se,Ve[0].width,Ve[0].height);for(let Me=0,pe=Ve.length;Me<pe;Me++)Re=Ve[Me],I.format!==Cn?ge!==null?K?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Re.width,Re.height,ge,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Se,Re.width,Re.height,0,Re.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Te&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Re.width,Re.height,ge,Ee,Re.data):t.texImage2D(i.TEXTURE_2D,Me,Se,Re.width,Re.height,0,ge,Ee,Re.data)}else if(I.isDataArrayTexture)if(K){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Se,he.width,he.height,he.depth),Te)if(I.layerUpdates.size>0){let Me=xh(he.width,he.height,I.format,I.type);for(let pe of I.layerUpdates){let Fe=he.data.subarray(pe*Me/he.data.BYTES_PER_ELEMENT,(pe+1)*Me/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,he.width,he.height,1,ge,Ee,Fe)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ge,Ee,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,he.width,he.height,he.depth,0,ge,Ee,he.data);else if(I.isData3DTexture)K?(we&&t.texStorage3D(i.TEXTURE_3D,Ie,Se,he.width,he.height,he.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ge,Ee,he.data)):t.texImage3D(i.TEXTURE_3D,0,Se,he.width,he.height,he.depth,0,ge,Ee,he.data);else if(I.isFramebufferTexture){if(we)if(K)t.texStorage2D(i.TEXTURE_2D,Ie,Se,he.width,he.height);else{let Me=he.width,pe=he.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Se,Me,pe,0,ge,Ee,null),Me>>=1,pe>>=1}}else if(Ve.length>0){if(K&&we){let Me=ue(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Se,Me.width,Me.height)}for(let Me=0,pe=Ve.length;Me<pe;Me++)Re=Ve[Me],K?Te&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ge,Ee,Re):t.texImage2D(i.TEXTURE_2D,Me,Se,ge,Ee,Re);I.generateMipmaps=!1}else if(K){if(we){let Me=ue(he);t.texStorage2D(i.TEXTURE_2D,Ie,Se,Me.width,Me.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ee,he)}else t.texImage2D(i.TEXTURE_2D,0,Se,ge,Ee,he);p(I)&&m(q),Ae.__version=ne.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function j(B,I,H){if(I.image.length!==6)return;let q=ee(B,I),Q=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+H);let ne=n.get(Q);if(Q.version!==ne.__version||q===!0){t.activeTexture(i.TEXTURE0+H);let Ae=ct.getPrimaries(ct.workingColorSpace),ve=I.colorSpace===ki?null:ct.getPrimaries(I.colorSpace),_e=I.colorSpace===ki||Ae===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Pe=I.isCompressedTexture||I.image[0].isCompressedTexture,he=I.image[0]&&I.image[0].isDataTexture,ge=[];for(let pe=0;pe<6;pe++)!Pe&&!he?ge[pe]=b(I.image[pe],!0,r.maxCubemapSize):ge[pe]=he?I.image[pe].image:I.image[pe],ge[pe]=me(I,ge[pe]);let Ee=ge[0],Se=s.convert(I.format,I.colorSpace),Re=s.convert(I.type),Ve=v(I.internalFormat,Se,Re,I.colorSpace),K=I.isVideoTexture!==!0,we=ne.__version===void 0||q===!0,Te=Q.dataReady,Ie=S(I,Ee);X(i.TEXTURE_CUBE_MAP,I);let Me;if(Pe){K&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ve,Ee.width,Ee.height);for(let pe=0;pe<6;pe++){Me=ge[pe].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){let je=Me[Fe];I.format!==Cn?Se!==null?K?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,0,0,je.width,je.height,Se,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,Ve,je.width,je.height,0,je.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,0,0,je.width,je.height,Se,Re,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,Ve,je.width,je.height,0,Se,Re,je.data)}}}else{if(Me=I.mipmaps,K&&we){Me.length>0&&Ie++;let pe=ue(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ve,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(he){K?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ge[pe].width,ge[pe].height,Se,Re,ge[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ve,ge[pe].width,ge[pe].height,0,Se,Re,ge[pe].data);for(let Fe=0;Fe<Me.length;Fe++){let ht=Me[Fe].image[pe].image;K?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,0,0,ht.width,ht.height,Se,Re,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,Ve,ht.width,ht.height,0,Se,Re,ht.data)}}else{K?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Se,Re,ge[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ve,Se,Re,ge[pe]);for(let Fe=0;Fe<Me.length;Fe++){let je=Me[Fe];K?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,0,0,Se,Re,je.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,Ve,Se,Re,je.image[pe])}}}p(I)&&m(i.TEXTURE_CUBE_MAP),ne.__version=Q.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function k(B,I,H,q,Q,ne){let Ae=s.convert(H.format,H.colorSpace),ve=s.convert(H.type),_e=v(H.internalFormat,Ae,ve,H.colorSpace),Pe=n.get(I),he=n.get(H);if(he.__renderTarget=I,!Pe.__hasExternalTextures){let ge=Math.max(1,I.width>>ne),Ee=Math.max(1,I.height>>ne);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ne,_e,ge,Ee,I.depth,0,Ae,ve,null):t.texImage2D(Q,ne,_e,ge,Ee,0,Ae,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),se(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,he.__webglTexture,0,$(I)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,he.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(B,I,H){if(i.bindRenderbuffer(i.RENDERBUFFER,B),I.depthBuffer){let q=I.depthTexture,Q=q&&q.isDepthTexture?q.type:null,ne=y(I.stencilBuffer,Q),Ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(I),ne,I.width,I.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(I),ne,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ne,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,B)}else{let q=I.textures;for(let Q=0;Q<q.length;Q++){let ne=q[Q],Ae=s.convert(ne.format,ne.colorSpace),ve=s.convert(ne.type),_e=v(ne.internalFormat,Ae,ve,ne.colorSpace);se(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(I),_e,I.width,I.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(I),_e,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,_e,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(B,I,H){let q=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(I.depthTexture);if(Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),q){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,I.depthTexture.addEventListener("dispose",_)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),X(i.TEXTURE_CUBE_MAP,I.depthTexture);let Pe=s.convert(I.depthTexture.format),he=s.convert(I.depthTexture.type),ge;I.depthTexture.format===li?ge=i.DEPTH_COMPONENT24:I.depthTexture.format===hr&&(ge=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,I.width,I.height,0,Pe,he,null)}}else C(I.depthTexture,0);let ne=Q.__webglTexture,Ae=$(I),ve=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,_e=I.depthTexture.format===hr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===li)se(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ve,ne,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ve,ne,0);else if(I.depthTexture.format===hr)se(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ve,ne,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ve,ne,0);else throw new Error("Unknown depthTexture format")}function re(B){let I=n.get(B),H=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let q=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),q){let Q=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),I.__depthDisposeCallback=Q}I.__boundDepthTexture=q}if(B.depthTexture&&!I.__autoAllocateDepthBuffer)if(H)for(let q=0;q<6;q++)ie(I.__webglFramebuffer[q],B,q);else{let q=B.texture.mipmaps;q&&q.length>0?ie(I.__webglFramebuffer[0],B,0):ie(I.__webglFramebuffer,B,0)}else if(H){I.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[q]),I.__webglDepthbuffer[q]===void 0)I.__webglDepthbuffer[q]=i.createRenderbuffer(),J(I.__webglDepthbuffer[q],B,!1);else{let Q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=I.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ne)}}else{let q=B.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),J(I.__webglDepthbuffer,B,!1);else{let Q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(B,I,H){let q=n.get(B);I!==void 0&&k(q.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&re(B)}function ce(B){let I=B.texture,H=n.get(B),q=n.get(I);B.addEventListener("dispose",w);let Q=B.textures,ne=B.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=I.version,o.memory.textures++),ne){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let _e=0;_e<I.mipmaps.length;_e++)H.__webglFramebuffer[ve][_e]=i.createFramebuffer()}else H.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<I.mipmaps.length;ve++)H.__webglFramebuffer[ve]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ve=0,_e=Q.length;ve<_e;ve++){let Pe=n.get(Q[ve]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&se(B)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<Q.length;ve++){let _e=Q[ve];H.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);let Pe=s.convert(_e.format,_e.colorSpace),he=s.convert(_e.type),ge=v(_e.internalFormat,Pe,he,_e.colorSpace,B.isXRRenderTarget===!0),Ee=$(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ge,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),J(H.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),X(i.TEXTURE_CUBE_MAP,I);for(let ve=0;ve<6;ve++)if(I.mipmaps&&I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)k(H.__webglFramebuffer[ve][_e],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,_e);else k(H.__webglFramebuffer[ve],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(I)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ve=0,_e=Q.length;ve<_e;ve++){let Pe=Q[ve],he=n.get(Pe),ge=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ge=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,he.__webglTexture),X(ge,Pe),k(H.__webglFramebuffer,B,Pe,i.COLOR_ATTACHMENT0+ve,ge,0),p(Pe)&&m(ge)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ve=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,q.__webglTexture),X(ve,I),I.mipmaps&&I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)k(H.__webglFramebuffer[_e],B,I,i.COLOR_ATTACHMENT0,ve,_e);else k(H.__webglFramebuffer,B,I,i.COLOR_ATTACHMENT0,ve,0);p(I)&&m(ve),t.unbindTexture()}B.depthBuffer&&re(B)}function be(B){let I=B.textures;for(let H=0,q=I.length;H<q;H++){let Q=I[H];if(p(Q)){let ne=x(B),Ae=n.get(Q).__webglTexture;t.bindTexture(ne,Ae),m(ne),t.unbindTexture()}}}let xe=[],ye=[];function Ce(B){if(B.samples>0){if(se(B)===!1){let I=B.textures,H=B.width,q=B.height,Q=i.COLOR_BUFFER_BIT,ne=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(B),ve=I.length>1;if(ve)for(let Pe=0;Pe<I.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let _e=B.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Pe=0;Pe<I.length;Pe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);let he=n.get(I[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,Q,i.NEAREST),c===!0&&(xe.length=0,ye.length=0,xe.push(i.COLOR_ATTACHMENT0+Pe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(xe.push(ne),ye.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ye)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Pe=0;Pe<I.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);let he=n.get(I[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let I=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function $(B){return Math.min(r.maxSamples,B.samples)}function se(B){let I=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function oe(B){let I=o.render.frame;u.get(B)!==I&&(u.set(B,I),B.update())}function me(B,I){let H=B.colorSpace,q=B.format,Q=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||H!==Zt&&H!==ki&&(ct.getTransfer(H)===pt?(q!==Cn||Q!==yn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",H)),I}function ue(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=U,this.setTexture2D=C,this.setTexture2DArray=L,this.setTexture3D=T,this.setTextureCube=N,this.rebindTextures=de,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=k,this.useMultisampledRTT=se,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function n_(i,e){function t(n,r=ki){let s,o=ct.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===ah)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===hh)return i.RGB;if(n===Cn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Ns)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===zr)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===$o||n===jo||n===Yo||n===qo)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===Bc||n===Oc||n===zc||n===Vc||n===Hc||n===kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fc||n===Bc)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===zc)return s.COMPRESSED_R11_EAC;if(n===Vc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Hc)return s.COMPRESSED_RG11_EAC;if(n===kc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gc||n===Wc||n===Xc||n===$c||n===jc||n===Yc||n===qc||n===Zc||n===Kc||n===Jc||n===Qc||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Gc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===rl||n===sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===il)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ol)return s.COMPRESSED_RED_RGTC1_EXT;if(n===al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function o_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,x,v,y){m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),b(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,y=x.envMapRotation;v&&(p.envMap.value=v,kr.copy(y),kr.x*=-1,kr.y*=-1,kr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),p.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(kr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function a_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function l(x,v){let y=r[x.id];y===void 0&&(g(x),y=u(x),r[x.id]=y,x.addEventListener("dispose",p));let S=v.program;n.updateUBOMapping(x,S);let _=e.render.frame;s[x.id]!==_&&(d(x),s[x.id]=_)}function u(x){let v=h();x.__bindingPointIndex=v;let y=i.createBuffer(),S=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=r[x.id],y=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,w=y.length;_<w;_++){let M=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,D=M.length;E<D;E++){let P=M[E];if(f(P,_,E,S)===!0){let U=P.__offset,A=Array.isArray(P.value)?P.value:[P.value],R=0;for(let C=0;C<A.length;C++){let L=A[C],T=b(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,U+R,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,R),R+=T.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,y,S){let _=x.value,w=v+"_"+y;if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:S[w]=_.clone(),!0;{let M=S[w];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return S[w]=_,!0}else if(M.equals(_)===!1)return M.copy(_),!0}return!1}function g(x){let v=x.uniforms,y=0,S=16;for(let w=0,M=v.length;w<M;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let D=0,P=E.length;D<P;D++){let U=E[D],A=Array.isArray(U.value)?U.value:[U.value];for(let R=0,C=A.length;R<C;R++){let L=A[R],T=b(L),N=y%S,F=N%T.boundary,V=N+F;y+=F,V!==0&&S-V<T.storage&&(y+=S-V),U.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=T.storage}}}let _=y%S;return _>0&&(y+=S-_),x.__size=y,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(let x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}function l_(){return yi===null&&(yi=new Nn(c_,16,16,zr,xi),yi.name="DFG_LUT",yi.minFilter=dt,yi.magFilter=dt,yi.wrapS=Dn,yi.wrapT=Dn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var wb,Ab,Rb,Cb,Pb,Ib,Lb,Db,Nb,Ub,Fb,Bb,Ob,zb,Vb,Hb,kb,Gb,Wb,Xb,$b,jb,Yb,qb,Zb,Kb,Jb,Qb,ex,tx,nx,ix,rx,sx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,bx,xx,vx,yx,_x,Mx,Sx,Ex,Tx,wx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Bx,Ox,zx,Vx,Hx,kx,Gx,Wx,Xx,$x,jx,Yx,qx,Zx,Kx,Jx,Qx,e2,t2,n2,i2,r2,s2,o2,a2,c2,l2,u2,h2,f2,d2,p2,m2,g2,b2,x2,v2,y2,_2,M2,S2,E2,T2,w2,A2,R2,C2,P2,I2,L2,D2,N2,U2,F2,B2,O2,z2,V2,H2,k2,G2,W2,X2,$2,j2,Y2,q2,Z2,K2,J2,Q2,ev,tv,nv,iv,rv,et,Le,_i,fl,Hr,sv,fr,Qp,Gr,hv,Jo,em,yh,_h,Mh,Sh,fv,Wr,pl,Sv,Mm,wh,Sm,Em,Tm,rm,sm,om,am,cm,Ah,Rh,Ch,Eh,Bs,fy,dy,hm,by,dl,Sy,Ey,wy,Ry,Py,Ly,Ny,Oy,Ih,Lh,Xy,qy,Zy,Ky,Jy,ym,Qo,Th,i_,r_,Dh,Nh,kr,s_,c_,yi,ml,xt=au(()=>{vh();vh();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */wb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ab=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ib=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Db=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ob=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,xx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ux=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,d2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Z2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:wb,alphahash_pars_fragment:Ab,alphamap_fragment:Rb,alphamap_pars_fragment:Cb,alphatest_fragment:Pb,alphatest_pars_fragment:Ib,aomap_fragment:Lb,aomap_pars_fragment:Db,batching_pars_vertex:Nb,batching_vertex:Ub,begin_vertex:Fb,beginnormal_vertex:Bb,bsdfs:Ob,iridescence_fragment:zb,bumpmap_pars_fragment:Vb,clipping_planes_fragment:Hb,clipping_planes_pars_fragment:kb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Wb,color_fragment:Xb,color_pars_fragment:$b,color_pars_vertex:jb,color_vertex:Yb,common:qb,cube_uv_reflection_fragment:Zb,defaultnormal_vertex:Kb,displacementmap_pars_vertex:Jb,displacementmap_vertex:Qb,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:rx,envmap_common_pars_fragment:sx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:xx,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:ux,fog_fragment:hx,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:bx,lights_toon_fragment:vx,lights_toon_pars_fragment:yx,lights_phong_fragment:_x,lights_phong_pars_fragment:Mx,lights_physical_fragment:Sx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Tx,lights_fragment_maps:wx,lights_fragment_end:Ax,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Cx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Ix,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Nx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Bx,morphinstance_vertex:Ox,morphcolor_vertex:zx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Hx,morphtarget_vertex:kx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:$x,normal_vertex:jx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:Jx,opaque_fragment:Qx,packing:e2,premultiplied_alpha_fragment:t2,project_vertex:n2,dithering_fragment:i2,dithering_pars_fragment:r2,roughnessmap_fragment:s2,roughnessmap_pars_fragment:o2,shadowmap_pars_fragment:a2,shadowmap_pars_vertex:c2,shadowmap_vertex:l2,shadowmask_pars_fragment:u2,skinbase_vertex:h2,skinning_pars_vertex:f2,skinning_vertex:d2,skinnormal_vertex:p2,specularmap_fragment:m2,specularmap_pars_fragment:g2,tonemapping_fragment:b2,tonemapping_pars_fragment:x2,transmission_fragment:v2,transmission_pars_fragment:y2,uv_pars_fragment:_2,uv_pars_vertex:M2,uv_vertex:S2,worldpos_vertex:E2,background_vert:T2,background_frag:w2,backgroundCube_vert:A2,backgroundCube_frag:R2,cube_vert:C2,cube_frag:P2,depth_vert:I2,depth_frag:L2,distance_vert:D2,distance_frag:N2,equirect_vert:U2,equirect_frag:F2,linedashed_vert:B2,linedashed_frag:O2,meshbasic_vert:z2,meshbasic_frag:V2,meshlambert_vert:H2,meshlambert_frag:k2,meshmatcap_vert:G2,meshmatcap_frag:W2,meshnormal_vert:X2,meshnormal_frag:$2,meshphong_vert:j2,meshphong_frag:Y2,meshphysical_vert:q2,meshphysical_frag:Z2,meshtoon_vert:K2,meshtoon_frag:J2,points_vert:Q2,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:rv},Le={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},_i={basic:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:un([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:un([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:un([Le.points,Le.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:un([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:un([Le.common,Le.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:un([Le.sprite,Le.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:un([Le.common,Le.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:un([Le.lights,Le.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};_i.physical={uniforms:un([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};fl={r:0,b:0,g:0},Hr=new wn,sv=new qe;fr=4,Qp=[.125,.215,.35,.446,.526,.582],Gr=20,hv=256,Jo=new lr,em=new De,yh=null,_h=0,Mh=0,Sh=!1,fv=new Y,Wr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=fv}=s;yh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,_h,Mh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dt,minFilter:dt,generateMipmaps:!1,type:xi,format:Cn,colorSpace:Zt,depthBuffer:!1},r=tm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tm(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=dv(s)),this._blurMaterial=mv(s,e,t),this._ggxMaterial=pv(s,e,t)}return r}_compileMaterial(e){let t=new Ze(new tt,e);this._renderer.compile(t,Jo)}_sceneToCubeUV(e,t,n,r,s){let c=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(em),h.toneMapping=Qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new Zn,new $t({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,p=b.material,m=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,m=!0):(p.color.copy(em),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let S=this._cubeSize;Fs(r,y*S,v>2?S:0,S,S),h.setRenderTarget(r),m&&h.render(b,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ur||e.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Fs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=0+l*1.25,f=h*d,{_lodMax:g}=this,b=this._sizeLods[n],p=3*b*(n>g-fr?n-g+fr:0),m=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Fs(s,p,m,3*b,2*b),r.setRenderTarget(s),r.render(a,Jo),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,Fs(e,p,m,3*b,2*b),r.setRenderTarget(e),r.render(a,Jo)}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ye("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[r];h.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Gr-1),b=s/g,p=isFinite(s)?1+Math.floor(u*b):Gr;p>Gr&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gr}`);let m=[],x=0;for(let w=0;w<Gr;++w){let M=w/b,E=Math.exp(-M*M/2);m.push(E),w===0?x+=E:w<p&&(x+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[r],S=3*y*(r>v-fr?r-v+fr:0),_=4*(this._cubeSize-y);Fs(t,S,_,3*y,2*y),c.setRenderTarget(t),c.render(h,Jo)}};pl=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Zn(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:bi});s.uniforms.tEquirect.value=t;let o=new Ze(r,s),a=t.minFilter;return t.minFilter===Qt&&(t.minFilter=dt),new _c(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};Sv={[Qu]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};Mm=new Mt,wh=new or(1,1),Sm=new _o,Em=new lc,Tm=new Po,rm=[],sm=[],om=new Float32Array(16),am=new Float32Array(9),cm=new Float32Array(4);Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uy(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);hy(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};fy=37297,dy=0;hm=new Je;by={[Qu]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[nh]:"ACESFilmic",[rh]:"AgX",[Wo]:"Neutral",[ih]:"Custom"};dl=new Y;Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;Ey=new Map;wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ry={[Ur]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};Py={[ur]:"ENVMAP_TYPE_CUBE",[Br]:"ENVMAP_TYPE_CUBE",[Xo]:"ENVMAP_TYPE_CUBE_UV"};Ly={[Br]:"ENVMAP_MODE_REFRACTION"};Ny={[Ju]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Pp]:"ENVMAP_BLENDING_ADD"};Oy=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};Xy=0;qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Jy=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ym=new qe,Qo=new Y,Th=new Y;i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:i_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Fi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,b=typeof XRWebGLBinding<"u",p=new Dh,m={},x=t.getContextAttributes(),v=null,y=null,S=[],_=[],w=new ze,M=null,E=new Rt;E.viewport=new St;let D=new Rt;D.viewport=new St;let P=[E,D],U=new Mc,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=S[W];return j===void 0&&(j=new _s,S[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=S[W];return j===void 0&&(j=new _s,S[W]=j),j.getGripSpace()},this.getHand=function(W){let j=S[W];return j===void 0&&(j=new _s,S[W]=j),j.getHandSpace()};function C(W){let j=_.indexOf(W.inputSource);if(j===-1)return;let k=S[j];k!==void 0&&(k.update(W.inputSource,W.frame,l||o),k.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",T);for(let W=0;W<S.length;W++){let j=_[W];j!==null&&(_[W]=null,S[W].disconnect(j))}A=null,R=null,p.reset();for(let W in m)delete m[W];e.setRenderTarget(v),f=null,d=null,h=null,r=null,y=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",L),r.addEventListener("inputsourceschange",T),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,J=null,ie=null;x.depth&&(ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=x.stencil?hr:li,J=x.stencil?Ds:ei);let re={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Kt(d.textureWidth,d.textureHeight,{format:Cn,type:yn,depthTexture:new or(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Kt(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function T(W){for(let j=0;j<W.removed.length;j++){let k=W.removed[j],J=_.indexOf(k);J>=0&&(_[J]=null,S[J].disconnect(k))}for(let j=0;j<W.added.length;j++){let k=W.added[j],J=_.indexOf(k);if(J===-1){for(let re=0;re<S.length;re++)if(re>=_.length){_.push(k),J=re;break}else if(_[re]===null){_[re]=k,J=re;break}if(J===-1)break}let ie=S[J];ie&&ie.connect(k)}}let N=new Y,F=new Y;function V(W,j,k){N.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(k.matrixWorld);let J=N.distanceTo(F),ie=j.projectionMatrix.elements,re=k.projectionMatrix.elements,de=ie[14]/(ie[10]-1),ce=ie[14]/(ie[10]+1),be=(ie[9]+1)/ie[5],xe=(ie[9]-1)/ie[5],ye=(ie[8]-1)/ie[0],Ce=(re[8]+1)/re[0],$=de*ye,se=de*Ce,oe=J/(-ye+Ce),me=oe*-ye;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(me),W.translateZ(oe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ie[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ue=de+oe,B=ce+oe,I=$-me,H=se+(J-me),q=be*ce/B*ue,Q=xe*ce/B*ue;W.projectionMatrix.makePerspective(I,H,q,Q,ue,B),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function z(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let j=W.near,k=W.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(k=p.depthFar)),U.near=D.near=E.near=j,U.far=D.far=E.far=k,(A!==U.near||R!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),A=U.near,R=U.far),U.layers.mask=W.layers.mask|6,E.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let J=W.parent,ie=U.cameras;z(U,J);for(let re=0;re<ie.length;re++)z(ie[re],J);ie.length===2?V(U,E,D):U.projectionMatrix.copy(E.projectionMatrix),X(W,U,J)};function X(W,j,k){k===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(k.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Cr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(W){return m[W]};let ee=null;function G(W,j){if(u=j.getViewerPose(l||o),g=j,u!==null){let k=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let J=!1;k.length!==U.cameras.length&&(U.cameras.length=0,J=!0);for(let ce=0;ce<k.length;ce++){let be=k[ce],xe=null;if(f!==null)xe=f.getViewport(be);else{let Ce=h.getViewSubImage(d,be);xe=Ce.viewport,ce===0&&(e.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(y))}let ye=P[ce];ye===void 0&&(ye=new Rt,ye.layers.enable(ce),ye.viewport=new St,P[ce]=ye),ye.matrix.fromArray(be.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(be.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(xe.x,xe.y,xe.width,xe.height),ce===0&&(U.matrix.copy(ye.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),J===!0&&U.cameras.push(ye)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ce=h.getDepthInformation(k[0]);ce&&ce.isValid&&ce.texture&&p.init(ce,r.renderState)}if(ie&&ie.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ce=0;ce<k.length;ce++){let be=k[ce].camera;if(be){let xe=m[be];xe||(xe=new Io,m[be]=xe);let ye=h.getCameraImage(be);xe.sourceTexture=ye}}}}for(let k=0;k<S.length;k++){let J=_[k],ie=S[k];J!==null&&ie!==void 0&&ie.update(J,j,l||o)}ee&&ee(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Z=new _m;Z.setAnimationLoop(G),this.setAnimationLoop=function(W){ee=W},this.dispose=function(){}}},kr=new wn,s_=new qe;c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;ml=class{constructor(e={}){let{canvas:t=Hp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=f,p=new Set([Ic,Pc,Cc]),m=new Set([yn,ei,Ls,Ds,Ac,Rc]),x=new Uint32Array(4),v=new Int32Array(4),y=null,S=null,_=[],w=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1;this._outputColorSpace=ot;let P=0,U=0,A=null,R=-1,C=null,L=new St,T=new St,N=null,F=new De(0),V=0,z=t.width,X=t.height,ee=1,G=null,Z=null,W=new St(0,0,z,X),j=new St(0,0,z,X),k=!1,J=new Bi,ie=!1,re=!1,de=new qe,ce=new Y,be=new St,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ce(){return A===null?ee:1}let $=n;function se(O,te){return t.getContext(O,te)}try{let O={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ht,!1),$===null){let te="webgl2";if($=se(te,O),$===null)throw se(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw Ye("WebGLRenderer: "+O.message),O}let oe,me,ue,B,I,H,q,Q,ne,Ae,ve,_e,Pe,he,ge,Ee,Se,Re,Ve,K,we,Te,Ie;function Me(){oe=new bv($),oe.init(),we=new n_($,oe),me=new lv($,oe,e,we),ue=new e_($,oe),me.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),B=new yv($),I=new Vy,H=new t_($,oe,ue,I,me,we,B),q=new gv(E),Q=new Tb($),Te=new av($,Q),ne=new xv($,Q,B,Te),Ae=new Mv($,ne,Q,Te,B),Re=new _v($,me,H),ge=new uv(I),ve=new zy(E,q,oe,me,Te,ge),_e=new o_(E,I),Pe=new ky,he=new Yy(oe),Se=new ov(E,q,ue,Ae,g,c),Ee=new Qy(E,Ae,me),Ie=new a_($,B,me,ue),Ve=new cv($,oe,B),K=new vv($,oe,B),B.programs=ve.programs,E.capabilities=me,E.extensions=oe,E.properties=I,E.renderLists=Pe,E.shadowMap=Ee,E.state=ue,E.info=B}Me(),b!==yn&&(M=new Ev(b,t.width,t.height,r,s));let pe=new Nh(E,$);this.xr=pe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let O=oe.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=oe.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(O){O!==void 0&&(ee=O,this.setSize(z,X,!1))},this.getSize=function(O){return O.set(z,X)},this.setSize=function(O,te,fe=!0){if(pe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}z=O,X=te,t.width=Math.floor(O*ee),t.height=Math.floor(te*ee),fe===!0&&(t.style.width=O+"px",t.style.height=te+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,O,te)},this.getDrawingBufferSize=function(O){return O.set(z*ee,X*ee).floor()},this.setDrawingBufferSize=function(O,te,fe){z=O,X=te,ee=fe,t.width=Math.floor(O*fe),t.height=Math.floor(te*fe),this.setViewport(0,0,O,te)},this.setEffects=function(O){if(b===yn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let te=0;te<O.length;te++)if(O[te].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(L)},this.getViewport=function(O){return O.copy(W)},this.setViewport=function(O,te,fe,le){O.isVector4?W.set(O.x,O.y,O.z,O.w):W.set(O,te,fe,le),ue.viewport(L.copy(W).multiplyScalar(ee).round())},this.getScissor=function(O){return O.copy(j)},this.setScissor=function(O,te,fe,le){O.isVector4?j.set(O.x,O.y,O.z,O.w):j.set(O,te,fe,le),ue.scissor(T.copy(j).multiplyScalar(ee).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(O){ue.setScissorTest(k=O)},this.setOpaqueSort=function(O){G=O},this.setTransparentSort=function(O){Z=O},this.getClearColor=function(O){return O.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(O=!0,te=!0,fe=!0){let le=0;if(O){let ae=!1;if(A!==null){let Ne=A.texture.format;ae=p.has(Ne)}if(ae){let Ne=A.texture.type,Oe=m.has(Ne),Ue=Se.getClearColor(),He=Se.getClearAlpha(),Ge=Ue.r,Qe=Ue.g,it=Ue.b;Oe?(x[0]=Ge,x[1]=Qe,x[2]=it,x[3]=He,$.clearBufferuiv($.COLOR,0,x)):(v[0]=Ge,v[1]=Qe,v[2]=it,v[3]=He,$.clearBufferiv($.COLOR,0,v))}else le|=$.COLOR_BUFFER_BIT}te&&(le|=$.DEPTH_BUFFER_BIT),fe&&(le|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&$.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),Se.dispose(),Pe.dispose(),he.dispose(),I.dispose(),q.dispose(),Ae.dispose(),Te.dispose(),Ie.dispose(),ve.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",md),pe.removeEventListener("sessionend",gd),xr.stop()};function Fe(O){O.preventDefault(),vo("WebGLRenderer: Context Lost."),D=!0}function je(){vo("WebGLRenderer: Context Restored."),D=!1;let O=B.autoReset,te=Ee.enabled,fe=Ee.autoUpdate,le=Ee.needsUpdate,ae=Ee.type;Me(),B.autoReset=O,Ee.enabled=te,Ee.autoUpdate=fe,Ee.needsUpdate=le,Ee.type=ae}function ht(O){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function rt(O){let te=O.target;te.removeEventListener("dispose",rt),en(te)}function en(O){tn(O),I.remove(O)}function tn(O){let te=I.get(O).programs;te!==void 0&&(te.forEach(function(fe){ve.releaseProgram(fe)}),O.isShaderMaterial&&ve.releaseShaderCache(O))}this.renderBufferDirect=function(O,te,fe,le,ae,Ne){te===null&&(te=xe);let Oe=ae.isMesh&&ae.matrixWorld.determinant()<0,Ue=Qg(O,te,fe,le,ae);ue.setMaterial(le,Oe);let He=fe.index,Ge=1;if(le.wireframe===!0){if(He=ne.getWireframeAttribute(fe),He===void 0)return;Ge=2}let Qe=fe.drawRange,it=fe.attributes.position,Xe=Qe.start*Ge,gt=(Qe.start+Qe.count)*Ge;Ne!==null&&(Xe=Math.max(Xe,Ne.start*Ge),gt=Math.min(gt,(Ne.start+Ne.count)*Ge)),He!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,He.count)):it!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,it.count));let Lt=gt-Xe;if(Lt<0||Lt===1/0)return;Te.setup(ae,le,Ue,fe,He);let It,bt=Ve;if(He!==null&&(It=Q.get(He),bt=K,bt.setIndex(It)),ae.isMesh)le.wireframe===!0?(ue.setLineWidth(le.wireframeLinewidth*Ce()),bt.setMode($.LINES)):bt.setMode($.TRIANGLES);else if(ae.isLine){let nn=le.linewidth;nn===void 0&&(nn=1),ue.setLineWidth(nn*Ce()),ae.isLineSegments?bt.setMode($.LINES):ae.isLineLoop?bt.setMode($.LINE_LOOP):bt.setMode($.LINE_STRIP)}else ae.isPoints?bt.setMode($.POINTS):ae.isSprite&&bt.setMode($.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)yo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))bt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let nn=ae._multiDrawStarts,ke=ae._multiDrawCounts,Sn=ae._multiDrawCount,ft=He?Q.get(He).bytesPerElement:1,Hn=I.get(le).currentProgram.getUniforms();for(let si=0;si<Sn;si++)Hn.setValue($,"_gl_DrawID",si),bt.render(nn[si]/ft,ke[si])}else if(ae.isInstancedMesh)bt.renderInstances(Xe,Lt,ae.count);else if(fe.isInstancedBufferGeometry){let nn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,ke=Math.min(fe.instanceCount,nn);bt.renderInstances(Xe,Lt,ke)}else bt.render(Xe,Lt)};function Ri(O,te,fe){O.transparent===!0&&O.side===lt&&O.forceSinglePass===!1?(O.side=jt,O.needsUpdate=!0,_a(O,te,fe),O.side=Yn,O.needsUpdate=!0,_a(O,te,fe),O.side=lt):_a(O,te,fe)}this.compile=function(O,te,fe=null){fe===null&&(fe=O),S=he.get(fe),S.init(te),w.push(S),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(te.layers)&&(S.pushLight(ae),ae.castShadow&&S.pushShadow(ae))}),O!==fe&&O.traverseVisible(function(ae){ae.isLight&&ae.layers.test(te.layers)&&(S.pushLight(ae),ae.castShadow&&S.pushShadow(ae))}),S.setupLights();let le=new Set;return O.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let Oe=0;Oe<Ne.length;Oe++){let Ue=Ne[Oe];Ri(Ue,fe,ae),le.add(Ue)}else Ri(Ne,fe,ae),le.add(Ne)}),S=w.pop(),le},this.compileAsync=function(O,te,fe=null){let le=this.compile(O,te,fe);return new Promise(ae=>{function Ne(){if(le.forEach(function(Oe){I.get(Oe).currentProgram.isReady()&&le.delete(Oe)}),le.size===0){ae(O);return}setTimeout(Ne,10)}oe.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ri=null;function su(O){ri&&ri(O)}function md(){xr.stop()}function gd(){xr.start()}let xr=new _m;xr.setAnimationLoop(su),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(O){ri=O,pe.setAnimationLoop(O),O===null?xr.stop():xr.start()},pe.addEventListener("sessionstart",md),pe.addEventListener("sessionend",gd),this.render=function(O,te){if(te!==void 0&&te.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;let fe=pe.enabled===!0&&pe.isPresenting===!0,le=M!==null&&(A===null||fe)&&M.begin(E,A);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(te),te=pe.getCamera()),O.isScene===!0&&O.onBeforeRender(E,O,te,A),S=he.get(O,w.length),S.init(te),w.push(S),de.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),J.setFromProjectionMatrix(de,$n,te.reversedDepth),re=this.localClippingEnabled,ie=ge.init(this.clippingPlanes,re),y=Pe.get(O,_.length),y.init(),_.push(y),pe.enabled===!0&&pe.isPresenting===!0){let Oe=E.xr.getDepthSensingMesh();Oe!==null&&ou(Oe,te,-1/0,E.sortObjects)}ou(O,te,0,E.sortObjects),y.finish(),E.sortObjects===!0&&y.sort(G,Z),ye=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ye&&Se.addToRenderList(y,O),this.info.render.frame++,ie===!0&&ge.beginShadows();let ae=S.state.shadowsArray;if(Ee.render(ae,O,te),ie===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),(le&&M.hasRenderPass())===!1){let Oe=y.opaque,Ue=y.transmissive;if(S.setupLights(),te.isArrayCamera){let He=te.cameras;if(Ue.length>0)for(let Ge=0,Qe=He.length;Ge<Qe;Ge++){let it=He[Ge];xd(Oe,Ue,O,it)}ye&&Se.render(O);for(let Ge=0,Qe=He.length;Ge<Qe;Ge++){let it=He[Ge];bd(y,O,it,it.viewport)}}else Ue.length>0&&xd(Oe,Ue,O,te),ye&&Se.render(O),bd(y,O,te)}A!==null&&U===0&&(H.updateMultisampleRenderTarget(A),H.updateRenderTargetMipmap(A)),le&&M.end(E),O.isScene===!0&&O.onAfterRender(E,O,te),Te.resetDefaultState(),R=-1,C=null,w.pop(),w.length>0?(S=w[w.length-1],ie===!0&&ge.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?y=_[_.length-1]:y=null};function ou(O,te,fe,le){if(O.visible===!1)return;if(O.layers.test(te.layers)){if(O.isGroup)fe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(te);else if(O.isLight)S.pushLight(O),O.castShadow&&S.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||J.intersectsSprite(O)){le&&be.setFromMatrixPosition(O.matrixWorld).applyMatrix4(de);let Oe=Ae.update(O),Ue=O.material;Ue.visible&&y.push(O,Oe,Ue,fe,be.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||J.intersectsObject(O))){let Oe=Ae.update(O),Ue=O.material;if(le&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),be.copy(O.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),be.copy(Oe.boundingSphere.center)),be.applyMatrix4(O.matrixWorld).applyMatrix4(de)),Array.isArray(Ue)){let He=Oe.groups;for(let Ge=0,Qe=He.length;Ge<Qe;Ge++){let it=He[Ge],Xe=Ue[it.materialIndex];Xe&&Xe.visible&&y.push(O,Oe,Xe,fe,be.z,it)}}else Ue.visible&&y.push(O,Oe,Ue,fe,be.z,null)}}let Ne=O.children;for(let Oe=0,Ue=Ne.length;Oe<Ue;Oe++)ou(Ne[Oe],te,fe,le)}function bd(O,te,fe,le){let{opaque:ae,transmissive:Ne,transparent:Oe}=O;S.setupLightsView(fe),ie===!0&&ge.setGlobalState(E.clippingPlanes,fe),le&&ue.viewport(L.copy(le)),ae.length>0&&ya(ae,te,fe),Ne.length>0&&ya(Ne,te,fe),Oe.length>0&&ya(Oe,te,fe),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function xd(O,te,fe,le){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[le.id]===void 0){let Xe=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[le.id]=new Kt(1,1,{generateMipmaps:!0,type:Xe?xi:yn,minFilter:Qt,samples:Math.max(4,me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ne=S.state.transmissionRenderTarget[le.id],Oe=le.viewport||L;Ne.setSize(Oe.z*E.transmissionResolutionScale,Oe.w*E.transmissionResolutionScale);let Ue=E.getRenderTarget(),He=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(Ne),E.getClearColor(F),V=E.getClearAlpha(),V<1&&E.setClearColor(16777215,.5),E.clear(),ye&&Se.render(fe);let Qe=E.toneMapping;E.toneMapping=Qn;let it=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),S.setupLightsView(le),ie===!0&&ge.setGlobalState(E.clippingPlanes,le),ya(O,fe,le),H.updateMultisampleRenderTarget(Ne),H.updateRenderTargetMipmap(Ne),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,Lt=te.length;gt<Lt;gt++){let It=te[gt],{object:bt,geometry:nn,material:ke,group:Sn}=It;if(ke.side===lt&&bt.layers.test(le.layers)){let ft=ke.side;ke.side=jt,ke.needsUpdate=!0,vd(bt,fe,le,nn,ke,Sn),ke.side=ft,ke.needsUpdate=!0,Xe=!0}}Xe===!0&&(H.updateMultisampleRenderTarget(Ne),H.updateRenderTargetMipmap(Ne))}E.setRenderTarget(Ue,He,Ge),E.setClearColor(F,V),it!==void 0&&(le.viewport=it),E.toneMapping=Qe}function ya(O,te,fe){let le=te.isScene===!0?te.overrideMaterial:null;for(let ae=0,Ne=O.length;ae<Ne;ae++){let Oe=O[ae],{object:Ue,geometry:He,group:Ge}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&le!==null&&(Qe=le),Ue.layers.test(fe.layers)&&vd(Ue,te,fe,He,Qe,Ge)}}function vd(O,te,fe,le,ae,Ne){O.onBeforeRender(E,te,fe,le,ae,Ne),O.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ae.onBeforeRender(E,te,fe,le,O,Ne),ae.transparent===!0&&ae.side===lt&&ae.forceSinglePass===!1?(ae.side=jt,ae.needsUpdate=!0,E.renderBufferDirect(fe,te,le,ae,O,Ne),ae.side=Yn,ae.needsUpdate=!0,E.renderBufferDirect(fe,te,le,ae,O,Ne),ae.side=lt):E.renderBufferDirect(fe,te,le,ae,O,Ne),O.onAfterRender(E,te,fe,le,ae,Ne)}function _a(O,te,fe){te.isScene!==!0&&(te=xe);let le=I.get(O),ae=S.state.lights,Ne=S.state.shadowsArray,Oe=ae.state.version,Ue=ve.getParameters(O,ae.state,Ne,te,fe),He=ve.getProgramCacheKey(Ue),Ge=le.programs;le.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?te.environment:null,le.fog=te.fog;let Qe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;le.envMap=q.get(O.envMap||le.environment,Qe),le.envMapRotation=le.environment!==null&&O.envMap===null?te.environmentRotation:O.envMapRotation,Ge===void 0&&(O.addEventListener("dispose",rt),Ge=new Map,le.programs=Ge);let it=Ge.get(He);if(it!==void 0){if(le.currentProgram===it&&le.lightsStateVersion===Oe)return _d(O,Ue),it}else Ue.uniforms=ve.getUniforms(O),O.onBeforeCompile(Ue,E),it=ve.acquireProgram(Ue,He),Ge.set(He,it),le.uniforms=Ue.uniforms;let Xe=le.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Xe.clippingPlanes=ge.uniform),_d(O,Ue),le.needsLights=t1(O),le.lightsStateVersion=Oe,le.needsLights&&(Xe.ambientLightColor.value=ae.state.ambient,Xe.lightProbe.value=ae.state.probe,Xe.directionalLights.value=ae.state.directional,Xe.directionalLightShadows.value=ae.state.directionalShadow,Xe.spotLights.value=ae.state.spot,Xe.spotLightShadows.value=ae.state.spotShadow,Xe.rectAreaLights.value=ae.state.rectArea,Xe.ltc_1.value=ae.state.rectAreaLTC1,Xe.ltc_2.value=ae.state.rectAreaLTC2,Xe.pointLights.value=ae.state.point,Xe.pointLightShadows.value=ae.state.pointShadow,Xe.hemisphereLights.value=ae.state.hemi,Xe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ae.state.spotLightMatrix,Xe.spotLightMap.value=ae.state.spotLightMap,Xe.pointShadowMatrix.value=ae.state.pointShadowMatrix),le.currentProgram=it,le.uniformsList=null,it}function yd(O){if(O.uniformsList===null){let te=O.currentProgram.getUniforms();O.uniformsList=Bs.seqWithValue(te.seq,O.uniforms)}return O.uniformsList}function _d(O,te){let fe=I.get(O);fe.outputColorSpace=te.outputColorSpace,fe.batching=te.batching,fe.batchingColor=te.batchingColor,fe.instancing=te.instancing,fe.instancingColor=te.instancingColor,fe.instancingMorph=te.instancingMorph,fe.skinning=te.skinning,fe.morphTargets=te.morphTargets,fe.morphNormals=te.morphNormals,fe.morphColors=te.morphColors,fe.morphTargetsCount=te.morphTargetsCount,fe.numClippingPlanes=te.numClippingPlanes,fe.numIntersection=te.numClipIntersection,fe.vertexAlphas=te.vertexAlphas,fe.vertexTangents=te.vertexTangents,fe.toneMapping=te.toneMapping}function Qg(O,te,fe,le,ae){te.isScene!==!0&&(te=xe),H.resetTextureUnits();let Ne=te.fog,Oe=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?te.environment:null,Ue=A===null?E.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zt,He=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Ge=q.get(le.envMap||Oe,He),Qe=le.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,it=!!fe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Xe=!!fe.morphAttributes.position,gt=!!fe.morphAttributes.normal,Lt=!!fe.morphAttributes.color,It=Qn;le.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(It=E.toneMapping);let bt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,nn=bt!==void 0?bt.length:0,ke=I.get(le),Sn=S.state.lights;if(ie===!0&&(re===!0||O!==C)){let Gt=O===C&&le.id===R;ge.setState(le,O,Gt)}let ft=!1;le.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Sn.state.version||ke.outputColorSpace!==Ue||ae.isBatchedMesh&&ke.batching===!1||!ae.isBatchedMesh&&ke.batching===!0||ae.isBatchedMesh&&ke.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&ke.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&ke.instancing===!1||!ae.isInstancedMesh&&ke.instancing===!0||ae.isSkinnedMesh&&ke.skinning===!1||!ae.isSkinnedMesh&&ke.skinning===!0||ae.isInstancedMesh&&ke.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&ke.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&ke.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&ke.instancingMorph===!1&&ae.morphTexture!==null||ke.envMap!==Ge||le.fog===!0&&ke.fog!==Ne||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ge.numPlanes||ke.numIntersection!==ge.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==it||ke.morphTargets!==Xe||ke.morphNormals!==gt||ke.morphColors!==Lt||ke.toneMapping!==It||ke.morphTargetsCount!==nn)&&(ft=!0):(ft=!0,ke.__version=le.version);let Hn=ke.currentProgram;ft===!0&&(Hn=_a(le,te,ae));let si=!1,vr=!1,Qr=!1,yt=Hn.getUniforms(),qt=ke.uniforms;if(ue.useProgram(Hn.program)&&(si=!0,vr=!0,Qr=!0),le.id!==R&&(R=le.id,vr=!0),si||C!==O){ue.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),yt.setValue($,"projectionMatrix",O.projectionMatrix),yt.setValue($,"viewMatrix",O.matrixWorldInverse);let Zi=yt.map.cameraPosition;Zi!==void 0&&Zi.setValue($,ce.setFromMatrixPosition(O.matrixWorld)),me.logarithmicDepthBuffer&&yt.setValue($,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&yt.setValue($,"isOrthographic",O.isOrthographicCamera===!0),C!==O&&(C=O,vr=!0,Qr=!0)}if(ke.needsLights&&(Sn.state.directionalShadowMap.length>0&&yt.setValue($,"directionalShadowMap",Sn.state.directionalShadowMap,H),Sn.state.spotShadowMap.length>0&&yt.setValue($,"spotShadowMap",Sn.state.spotShadowMap,H),Sn.state.pointShadowMap.length>0&&yt.setValue($,"pointShadowMap",Sn.state.pointShadowMap,H)),ae.isSkinnedMesh){yt.setOptional($,ae,"bindMatrix"),yt.setOptional($,ae,"bindMatrixInverse");let Gt=ae.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),yt.setValue($,"boneTexture",Gt.boneTexture,H))}ae.isBatchedMesh&&(yt.setOptional($,ae,"batchingTexture"),yt.setValue($,"batchingTexture",ae._matricesTexture,H),yt.setOptional($,ae,"batchingIdTexture"),yt.setValue($,"batchingIdTexture",ae._indirectTexture,H),yt.setOptional($,ae,"batchingColorTexture"),ae._colorsTexture!==null&&yt.setValue($,"batchingColorTexture",ae._colorsTexture,H));let qi=fe.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&Re.update(ae,fe,Hn),(vr||ke.receiveShadow!==ae.receiveShadow)&&(ke.receiveShadow=ae.receiveShadow,yt.setValue($,"receiveShadow",ae.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&te.environment!==null&&(qt.envMapIntensity.value=te.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=l_()),vr&&(yt.setValue($,"toneMappingExposure",E.toneMappingExposure),ke.needsLights&&e1(qt,Qr),Ne&&le.fog===!0&&_e.refreshFogUniforms(qt,Ne),_e.refreshMaterialUniforms(qt,le,ee,X,S.state.transmissionRenderTarget[O.id]),Bs.upload($,yd(ke),qt,H)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Bs.upload($,yd(ke),qt,H),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&yt.setValue($,"center",ae.center),yt.setValue($,"modelViewMatrix",ae.modelViewMatrix),yt.setValue($,"normalMatrix",ae.normalMatrix),yt.setValue($,"modelMatrix",ae.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Gt=le.uniformsGroups;for(let Zi=0,es=Gt.length;Zi<es;Zi++){let Md=Gt[Zi];Ie.update(Md,Hn),Ie.bind(Md,Hn)}}return Hn}function e1(O,te){O.ambientLightColor.needsUpdate=te,O.lightProbe.needsUpdate=te,O.directionalLights.needsUpdate=te,O.directionalLightShadows.needsUpdate=te,O.pointLights.needsUpdate=te,O.pointLightShadows.needsUpdate=te,O.spotLights.needsUpdate=te,O.spotLightShadows.needsUpdate=te,O.rectAreaLights.needsUpdate=te,O.hemisphereLights.needsUpdate=te}function t1(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(O,te,fe){let le=I.get(O);le.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),I.get(O.texture).__webglTexture=te,I.get(O.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:fe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,te){let fe=I.get(O);fe.__webglFramebuffer=te,fe.__useDefaultFramebuffer=te===void 0};let n1=$.createFramebuffer();this.setRenderTarget=function(O,te=0,fe=0){A=O,P=te,U=fe;let le=null,ae=!1,Ne=!1;if(O){let Ue=I.get(O);if(Ue.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer($.FRAMEBUFFER,Ue.__webglFramebuffer),L.copy(O.viewport),T.copy(O.scissor),N=O.scissorTest,ue.viewport(L),ue.scissor(T),ue.setScissorTest(N),R=-1;return}else if(Ue.__webglFramebuffer===void 0)H.setupRenderTarget(O);else if(Ue.__hasExternalTextures)H.rebindTextures(O,I.get(O.texture).__webglTexture,I.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Qe=O.depthTexture;if(Ue.__boundDepthTexture!==Qe){if(Qe!==null&&I.has(Qe)&&(O.width!==Qe.image.width||O.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(O)}}let He=O.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);let Ge=I.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ge[te])?le=Ge[te][fe]:le=Ge[te],ae=!0):O.samples>0&&H.useMultisampledRTT(O)===!1?le=I.get(O).__webglMultisampledFramebuffer:Array.isArray(Ge)?le=Ge[fe]:le=Ge,L.copy(O.viewport),T.copy(O.scissor),N=O.scissorTest}else L.copy(W).multiplyScalar(ee).floor(),T.copy(j).multiplyScalar(ee).floor(),N=k;if(fe!==0&&(le=n1),ue.bindFramebuffer($.FRAMEBUFFER,le)&&ue.drawBuffers(O,le),ue.viewport(L),ue.scissor(T),ue.setScissorTest(N),ae){let Ue=I.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ue.__webglTexture,fe)}else if(Ne){let Ue=te;for(let He=0;He<O.textures.length;He++){let Ge=I.get(O.textures[He]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+He,Ge.__webglTexture,fe,Ue)}}else if(O!==null&&fe!==0){let Ue=I.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ue.__webglTexture,fe)}R=-1},this.readRenderTargetPixels=function(O,te,fe,le,ae,Ne,Oe,Ue=0){if(!(O&&O.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=I.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Oe!==void 0&&(He=He[Oe]),He){ue.bindFramebuffer($.FRAMEBUFFER,He);try{let Ge=O.textures[Ue],Qe=Ge.format,it=Ge.type;if(O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ue),!me.textureFormatReadable(Qe)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(it)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=O.width-le&&fe>=0&&fe<=O.height-ae&&$.readPixels(te,fe,le,ae,we.convert(Qe),we.convert(it),Ne)}finally{let Ge=A!==null?I.get(A).__webglFramebuffer:null;ue.bindFramebuffer($.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(O,te,fe,le,ae,Ne,Oe,Ue=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=I.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Oe!==void 0&&(He=He[Oe]),He)if(te>=0&&te<=O.width-le&&fe>=0&&fe<=O.height-ae){ue.bindFramebuffer($.FRAMEBUFFER,He);let Ge=O.textures[Ue],Qe=Ge.format,it=Ge.type;if(O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ue),!me.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Xe),$.bufferData($.PIXEL_PACK_BUFFER,Ne.byteLength,$.STREAM_READ),$.readPixels(te,fe,le,ae,we.convert(Qe),we.convert(it),0);let gt=A!==null?I.get(A).__webglFramebuffer:null;ue.bindFramebuffer($.FRAMEBUFFER,gt);let Lt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Gp($,Lt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Xe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ne),$.deleteBuffer(Xe),$.deleteSync(Lt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,te=null,fe=0){let le=Math.pow(2,-fe),ae=Math.floor(O.image.width*le),Ne=Math.floor(O.image.height*le),Oe=te!==null?te.x:0,Ue=te!==null?te.y:0;H.setTexture2D(O,0),$.copyTexSubImage2D($.TEXTURE_2D,fe,0,0,Oe,Ue,ae,Ne),ue.unbindTexture()};let i1=$.createFramebuffer(),r1=$.createFramebuffer();this.copyTextureToTexture=function(O,te,fe=null,le=null,ae=0,Ne=0){let Oe,Ue,He,Ge,Qe,it,Xe,gt,Lt,It=O.isCompressedTexture?O.mipmaps[Ne]:O.image;if(fe!==null)Oe=fe.max.x-fe.min.x,Ue=fe.max.y-fe.min.y,He=fe.isBox3?fe.max.z-fe.min.z:1,Ge=fe.min.x,Qe=fe.min.y,it=fe.isBox3?fe.min.z:0;else{let qt=Math.pow(2,-ae);Oe=Math.floor(It.width*qt),Ue=Math.floor(It.height*qt),O.isDataArrayTexture?He=It.depth:O.isData3DTexture?He=Math.floor(It.depth*qt):He=1,Ge=0,Qe=0,it=0}le!==null?(Xe=le.x,gt=le.y,Lt=le.z):(Xe=0,gt=0,Lt=0);let bt=we.convert(te.format),nn=we.convert(te.type),ke;te.isData3DTexture?(H.setTexture3D(te,0),ke=$.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(H.setTexture2DArray(te,0),ke=$.TEXTURE_2D_ARRAY):(H.setTexture2D(te,0),ke=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,te.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,te.unpackAlignment);let Sn=$.getParameter($.UNPACK_ROW_LENGTH),ft=$.getParameter($.UNPACK_IMAGE_HEIGHT),Hn=$.getParameter($.UNPACK_SKIP_PIXELS),si=$.getParameter($.UNPACK_SKIP_ROWS),vr=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,It.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,It.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),$.pixelStorei($.UNPACK_SKIP_ROWS,Qe),$.pixelStorei($.UNPACK_SKIP_IMAGES,it);let Qr=O.isDataArrayTexture||O.isData3DTexture,yt=te.isDataArrayTexture||te.isData3DTexture;if(O.isDepthTexture){let qt=I.get(O),qi=I.get(te),Gt=I.get(qt.__renderTarget),Zi=I.get(qi.__renderTarget);ue.bindFramebuffer($.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ue.bindFramebuffer($.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let es=0;es<He;es++)Qr&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,I.get(O).__webglTexture,ae,it+es),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,I.get(te).__webglTexture,Ne,Lt+es)),$.blitFramebuffer(Ge,Qe,Oe,Ue,Xe,gt,Oe,Ue,$.DEPTH_BUFFER_BIT,$.NEAREST);ue.bindFramebuffer($.READ_FRAMEBUFFER,null),ue.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ae!==0||O.isRenderTargetTexture||I.has(O)){let qt=I.get(O),qi=I.get(te);ue.bindFramebuffer($.READ_FRAMEBUFFER,i1),ue.bindFramebuffer($.DRAW_FRAMEBUFFER,r1);for(let Gt=0;Gt<He;Gt++)Qr?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,qt.__webglTexture,ae,it+Gt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,qt.__webglTexture,ae),yt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,qi.__webglTexture,Ne,Lt+Gt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,qi.__webglTexture,Ne),ae!==0?$.blitFramebuffer(Ge,Qe,Oe,Ue,Xe,gt,Oe,Ue,$.COLOR_BUFFER_BIT,$.NEAREST):yt?$.copyTexSubImage3D(ke,Ne,Xe,gt,Lt+Gt,Ge,Qe,Oe,Ue):$.copyTexSubImage2D(ke,Ne,Xe,gt,Ge,Qe,Oe,Ue);ue.bindFramebuffer($.READ_FRAMEBUFFER,null),ue.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else yt?O.isDataTexture||O.isData3DTexture?$.texSubImage3D(ke,Ne,Xe,gt,Lt,Oe,Ue,He,bt,nn,It.data):te.isCompressedArrayTexture?$.compressedTexSubImage3D(ke,Ne,Xe,gt,Lt,Oe,Ue,He,bt,It.data):$.texSubImage3D(ke,Ne,Xe,gt,Lt,Oe,Ue,He,bt,nn,It):O.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ne,Xe,gt,Oe,Ue,bt,nn,It.data):O.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ne,Xe,gt,It.width,It.height,bt,It.data):$.texSubImage2D($.TEXTURE_2D,Ne,Xe,gt,Oe,Ue,bt,nn,It);$.pixelStorei($.UNPACK_ROW_LENGTH,Sn),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ft),$.pixelStorei($.UNPACK_SKIP_PIXELS,Hn),$.pixelStorei($.UNPACK_SKIP_ROWS,si),$.pixelStorei($.UNPACK_SKIP_IMAGES,vr),Ne===0&&te.generateMipmaps&&$.generateMipmap(ke),ue.unbindTexture()},this.initRenderTarget=function(O){I.get(O).__webglFramebuffer===void 0&&H.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?H.setTextureCube(O,0):O.isData3DTexture?H.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?H.setTexture2DArray(O,0):H.setTexture2D(O,0),ue.unbindTexture()},this.resetState=function(){P=0,U=0,A=null,ue.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}});var bg={};o1(bg,{matiereColmar:()=>HM});function HM(i){let n=new Float32Array(65536),r=new Uint8Array(4*65536),s=new Uint8Array(4*65536),o=new Uint8Array(4*65536),a=127,c=()=>(a=a*16807%2147483647)/2147483647,l=Float32Array.from({length:65536},()=>c()-.5),u=(p,m,x)=>{let v=x*p/256,y=x*m/256,S=Math.floor(v),_=Math.floor(y),w=(E,D)=>l[D%x*256+E%x],M=(E,D,P)=>E+(D-E)*P*P*(3-2*P);return M(M(w(S,_),w(S+1,_),v-S),M(w(S,_+1),w(S+1,_+1),v-S),y-_)},h=i==="paves",d=i==="pierre",f=h?10:d?3:i==="dalles"?5:i==="ardoise"?11:0,g=h?15:d||i==="dalles"?6:13;for(let p=0;p<256;p++)for(let m=0;m<256;m++){let x=p*256+m,v=l[x],y=u(m,p,5),S=u(m,p,34),_=i==="crepi"?v*.068+S*.017:v*.13+S*.16+u(m,p,14)*.11+y*.13,w=1+_,M=.33*_,E=.82+v*.14;if(f){let D=p*g/256+.065*S,P=m*f/256+Math.floor(D)*.5+.06*u(m,p,24),U=Math.floor(P),A=Math.floor(D),R=Math.abs(P-U-.5),C=Math.abs(D-A-.5),L=Math.pow(R*2,8)+Math.pow(C*2,8),T=Math.min(1,Math.max(0,L-.16)*1.28),N=l[(U+f)%f+256*((A+g)%g)];w+=.26*N-T*(d?.17:.32),M+=.27*N-.56*T-.14*L,E+=.14*T-.065}else i==="herbe"?w+=v*.38+y*.28:i==="tuile"&&(w+=u(m,p,8)*.21);n[x]=M;for(let D=0;D<3;D++)r[4*x+D]=Math.min(255,VM[i][D]*w),o[4*x+D]=Math.min(255,E*255);r[4*x+3]=o[4*x+3]=s[4*x+3]=255}for(let p=0;p<65536;p++){let m=p&-256,x=n[m+(p-1&255)]-n[m+(p+1&255)],v=n[(p+65536-256)%65536]-n[(p+256)%65536],y=127/Math.hypot(x,v,1);s.set([128+x*y,128+v*y,128+y],4*p)}let b=p=>{let m=new Nn(p,256,256);return m.generateMipmaps=!0,m.minFilter=Qt,m.magFilter=dt,m.needsUpdate=!0,m};return{c:b(r),n:b(s),r:b(o)}}var VM,xg=au(()=>{"use strict";xt();VM={route:[119,115,112],paves:[156,144,135],dalles:[178,167,151],trottoir:[173,165,155],herbe:[112,134,74],crepi:[231,230,224],pierre:[236,228,222],tuile:[204,151,126],ardoise:[91,97,104]}});xt();xt();function xl(i,e){i.traverse(t=>{if(t instanceof Jt&&e(t),t instanceof Ze||t instanceof Oi||t instanceof cn){e(t.geometry);for(let n of Array.isArray(t.material)?t.material:[t.material])e(n)}})}var vl=class{objets=new WeakSet;fermees=new WeakSet;liberer(e,t){if(!(this.objets.has(e)||t?.has(e))&&(this.objets.add(e),e.dispose(),e instanceof Mt&&typeof ImageBitmap<"u"&&e.image instanceof ImageBitmap&&!t?.has(e.image)&&!this.fermees.has(e.image)&&(this.fermees.add(e.image),e.image.close()),e instanceof Xt))for(let n of Object.values(e))n instanceof Mt&&this.liberer(n,t)}original(e,t){let n=new Set;xl(t,r=>{if(n.add(r),r instanceof Xt)for(let s of Object.values(r))s instanceof Mt&&(n.add(s),n.add(s.image))}),xl(e,r=>this.liberer(r,n))}},yl=class{arret=new AbortController;signal=this.arret.signal;groupes=new Set;ressources=new Set;liberations=new vl;sorties=[];constructor(e){e.addEventListener("pagehide",t=>{t.persisted||this.fermer()},{signal:this.signal}),e.addEventListener("pageshow",t=>{t.persisted&&this.retour?.()},{signal:this.signal})}retour;sortie(e){this.signal.aborted?e():this.sorties.push(e)}groupe(e){this.signal.aborted?xl(e,t=>this.liberations.liberer(t)):this.groupes.add(e)}garder(e){if(this.signal.aborted)return this.liberations.liberer(e);if(!this.ressources.has(e)&&(this.ressources.add(e),e instanceof Xt))for(let t of Object.values(e))t instanceof Mt&&this.garder(t)}rendre(e){this.ressources.delete(e),this.liberations.liberer(e)}fermer(){if(!this.signal.aborted){this.arret.abort(),this.retour=void 0;for(let e of this.groupes)xl(e,t=>this.liberations.liberer(t));this.groupes.clear();for(let e of this.ressources)this.liberations.liberer(e);this.ressources.clear();for(let e of this.sorties.reverse())e();this.sorties.length=0}}};var Cm={banc:"banc-double",potelet:"potelet-paris",fontaine:"fontaine-verte"},Pm=/^(Quai|Pont|Petit-Pont|Place|Parvis|Boulevard)/,Im=i=>Pm.test(i)?"candelabre":"lanterne-rue",Uh=new Set(["trottoir","paves","dalles"]),wm=(i,e)=>{let t=[],n=0;for(let r=0;r+3<i.length;r+=2){let[s,o,a,c]=i.slice(r,r+4),l=Math.hypot(a-s,c-o);if(!(l<1e-6)){for(let u=e-n%e;u<=l;u+=e)t.push({x:s+(a-s)*u/l,z:o+(c-o)*u/l,nx:-(c-o)/l,nz:(a-s)/l,s:n+u});n+=l}}return t};function Am(i,e,t){let n=!1;for(let r=0;r<13;r+=.25)if(!Uh.has(i.sol(e.x+e.nx*t*r,e.z+e.nz*t*r)))n=!0;else{if(n)return r;if(r>2)return null}return null}function Lm(i,e){let t=(c,l,u,h,d=i.hauteur(l,u),f=!0)=>{i.poses.push({piece:c,x:l,y:d,z:u,cap:h,invente:f})},n=["bouquiniste-ouvert","bouquiniste-ouvert-2","bouquiniste-ouvert-3","bouquiniste-ouvert-4"],r=-1;for(let[c,l,u,h,d,f]of i.d.complement?.mobilier??[]){if(c!=="bouquiniste")continue;let g=Math.floor(d/4),b=e.hasard(g*7.3,11)<.62&&e.hasard(d*3.1,5)<.93;b&&(r=(r+1+Math.floor(e.hasard(l+13,u)*3))%4),t(b?n[r]:"bouquiniste-ferme",l,u,h*Math.PI/180,f+i.d.trottoir+.99)}for(let[c,l]of i.d.arbres)Math.hypot(c,l)<i.d.jouable&&[0,1,2,3].every(u=>Uh.has(i.sol(c+[.9,0,-.9,0][u],l+[0,.9,0,-.9][u])))&&t("grille-arbre",c,l,0);for(let[c,l]of i.lieu.id==="paris-cite"?[[-205,-72]]:[]){let u=null;for(let h=-36;h<=36;h+=2)for(let d=-36;d<=36;d+=2)for(let f=0;f<8;f++){let g=Math.hypot(h,d);if(g>40||u&&g>=u.e)continue;let b=f*Math.PI/4,p=e.repere(c+h,l+d,b);!e.libre(i,p,-1.4-e.passage,1.4+e.passage,-2.8-e.passage,2.7+e.passage,.1)||!e.horsBoucle(i,p,-1.4,1.4,-2.7,2.7)||(u={r:p,cap:b,e:g})}u&&(t("bouche-metro",u.r.x,u.r.z,u.cap),e.bloquer(i,u.r,-1.27,1.27,-2.62,2.6))}let s=[];for(let{n:c,p:l}of i.d.rues)if(/^(Boulevard|Quai|Place|Parvis)/.test(c))for(let u of wm(l,6))for(let h of[-1,1]){let d=Am(i,u,h);if(d===null)continue;let f=u.x+u.nx*h*(d+1.25),g=u.z+u.nz*h*(d+1.25),b=e.repere(f,g,e.capDe(u.nx*h,u.nz*h));Math.hypot(f,g)>300||s.some(([p,m])=>Math.hypot(p-f,m-g)<85)||!e.libre(i,b,-1.1,1.1,-.9,.9+e.passage,.15)||!e.horsBoucle(i,b,-.9,.9,-.9,.9)||(s.push([f,g]),t("colonne-affiches",f,g,b===null?0:e.hasard(f,g)*6.28),i.ajouterRond([f,g,.8]))}let o=new Map,a=0;for(let c of i.d.rues)if(!(Pm.test(c.n)||["pedestrian","footway","steps","path","cycleway","service"].includes(c.k)))for(let l of wm(c.p,2.4))for(let u of[-1,1]){let h=Am(i,l,u);if(h===null||h>6||a>=420)continue;let d=l.x+l.nx*u*(h+.28),f=l.z+l.nz*u*(h+.28),g=`${Math.round(d/2)},${Math.round(f/2)}`,b=e.repere(d,f,0);Math.hypot(d,f)>260||o.has(g)||i.degagement(d,f)<1||!Uh.has(i.sol(d+l.nx*u*.9,f+l.nz*u*.9))||i.dansBatiment(d+l.nx*u*.9,f+l.nz*u*.9)||!e.horsBoucle(i,b,-.1,.1,-.1,.1)||(o.set(g,!0),a++,t("potelet-paris",d,f,0),i.ajouterRond([d,f,.08]))}}function u_(i,e,t,n){for(let r=0;r+3<i.length;r+=2){let s=i[r],o=i[r+1],a=i[r+2]-s,c=i[r+3]-o,l=Math.min(1,Math.max(0,((e-s)*a+(t-o)*c)/(a*a+c*c||1)));if(Math.hypot(e-s-a*l,t-o-c*l)<n)return!0}return!1}var Dm=(i,e)=>{let t=0;return i.filter(n=>!u_(e,n.x,n.z,14)||t++%3===0)};var Rm=new Set(["cafe","restaurant","bar","fast_food","pub"]);function Nm(i){let e=0;for(let t of i.batiments){if(t.s!=="annexe"||t.y||t.toit||Math.abs(t.h-6.4)>.05)continue;let n=t.p.length/2,r=0,s=0,o=0;for(let a=0;a<n;a++){let c=(a+1)%n;r+=t.p[2*a]*t.p[2*c+1]-t.p[2*c]*t.p[2*a+1],s+=t.p[2*a]/n,o+=t.p[2*a+1]/n}Math.abs(r)/2>70||t.m.filter(a=>a[1]===1).length<2||((t.avant??=[]).push([t.h,t.hs??"inconnue"]),t.hs="terrasse",t.h=3.3,t.f=1,delete t.t,delete t.tm,e++,(Rm.has(t.c??"")||(i.complement?.commerces??[]).some(([a,c,l])=>Rm.has(a)&&Math.hypot(c-s,l-o)<16))&&(t.c="cafe"))}return e}xt();var hn=2048,Et=(i,e,t,n)=>[(i+2)/hn,1-(e+n-2)/hn,(i+t-2)/hn,1-(e+2)/hn],Ht=Array.from({length:8},(i,e)=>Et(e*256,0,256,416)),Mi=Array.from({length:4},(i,e)=>Et(e*256,416,256,256)),Um=Array.from({length:3},(i,e)=>Et(512+e*256,800,256,288)),Fm=Et(1024,416,256,256),Fh=Et(1280,416,256,256),Xr=[Et(1536,416,128,416),Et(1664,416,128,416)],zs=[Et(1792,416,256,416),Et(0,672,256,416),Et(256,672,256,416)],Vs=Array.from({length:6},(i,e)=>Et(e%3*512,1088+Math.floor(e/3)*320,512,320)),Sl=Et(1536,1088,256,416),El=[Et(512,672,256,128),Et(768,672,256,128),Et(1024,672,256,128),Et(1280,672,256,128)],ut=Et(1800,1096,32,32),na={rideaux:Et(1280,832,256,256),vitrage:Et(1536,832,256,256)},Bh=Et(1792,832,128,128),Bm=Et(1920,832,128,128),Om=Et(1792,960,128,128),zm=[Et(1920,960,128,42),Et(1920,1002,128,42),Et(1920,1044,128,42)],ta={clothes:"Mode",shoes:"Chaussures",hairdresser:"Coiffeur",optician:"Opticien",books:"Librairie",bakery:"Boulangerie",pastry:"P\xE2tisserie",jewelry:"Bijouterie",restaurant:"Restaurant",cafe:"Caf\xE9",bar:"Bar",pharmacy:"Pharmacie",florist:"Fleurs",chocolate:"Chocolatier",wine:"Vins",alcohol:"Vins",interior_decoration:"D\xE9coration",furniture:"D\xE9coration",tea:"Th\xE9s",leather:"Maroquinier",toys:"Jouets",butcher:"Boucherie",cheese:"Fromagerie",confectionery:"Confiserie",gift:"Cadeaux",cosmetics:"Parfums",perfumery:"Parfums",convenience:"\xC9picerie"},_l=[],Ml=["#2f4a3c","#5b1f27","#22324a","#2b2724","#6b4a2a","#e9dfc9"],Vm=new Map;function Oh(i){Object.assign(ta,i),_l=[...new Set(Object.values(ta))],Vm=new Map(_l.map((e,t)=>[e,Et(t%5*400,1736+Math.floor(t/5)*60,400,60)]))}Oh({});var Tl=i=>ta[i],wl=i=>Vm.get(ta[i]??"")??null,Al=i=>{let e=_l.indexOf(ta[i]??"");return e<0?-1:e%Ml.length},ia=Ml.map(i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)]);function h_(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function Hm(i,e,t=!1,n=!1){let r=document.createElement("canvas"),s=document.createElement("canvas");r.width=r.height=hn,s.width=s.height=hn/2;let o=r.getContext("2d"),a=s.getContext("2d");a.scale(.5,.5);let c="rgb(0,200,0)",l="rgb(0,22,150)";a.fillStyle=c,a.fillRect(0,0,hn,hn),o.fillStyle="#fff",o.fillRect(0,0,hn,hn);let u=h_(77),h=(p,m,x,v,y)=>{let S=o.createLinearGradient(p,m,p,m+v);y===3?(S.addColorStop(0,"#6b5a40"),S.addColorStop(1,"#8d7345")):(S.addColorStop(0,"#3c4a55"),S.addColorStop(.6,"#242c33"),S.addColorStop(1,"#1a1f24")),o.fillStyle=S,o.fillRect(p,m,x,v),a.fillStyle=l,a.fillRect(p,m,x,v)},d=(p,m,x,v,y)=>{for(let S=0;S<x;S+=3){let _=.5+.5*Math.sin(S*.35+u()*.8);o.fillStyle=`rgba(${225+_*25},${222+_*25},${212+_*25},${y*(.72+_*.28)})`,o.fillRect(p+S,m,3.2,v)}a.fillStyle="rgb(0,60,70)",a.fillRect(p,m,x,v)},f=(p,m,x,v,y="#efece4")=>{o.fillStyle=y,o.fillRect(p,m,x,v),o.fillStyle="rgba(255,255,255,.55)",o.fillRect(p,m,x,Math.min(2.5,v/3)),o.fillStyle="rgba(40,35,30,.45)",o.fillRect(p,m+v-2.5,x,2.5),o.fillRect(p+x-2,m,2,v),a.fillStyle="rgb(0,120,0)",a.fillRect(p,m,x,v)};for(let p=0;p<8;p++){let m=p*256,x=0,v=256,y=416,S=p===5?"#8a5a3a":p===6?"#d8d4c6":"#f1eee6";h(m,x,v,y,p),(p===0||p===4)&&(d(m+16,x+14,74,y-24,.95),d(m+v-90,x+14,74,y-24,.95)),(p===1||p===6)&&d(m+14,x+y*.42,v-28,y*.56,.9),p===2&&d(m+14,x+14,v-28,y-24,.82),p===7&&(o.fillStyle="#c96f5b",o.fillRect(m+14,x+14,46,y),o.fillRect(m+v-60,x+14,46,y));let _=o.createLinearGradient(m,x,m+v,x+y);_.addColorStop(.1,"rgba(190,215,235,.0)"),_.addColorStop(.35,"rgba(190,215,235,.30)"),_.addColorStop(.5,"rgba(190,215,235,.04)"),_.addColorStop(.8,"rgba(190,215,235,.16)"),o.fillStyle=_,o.fillRect(m,x,v,y),o.fillStyle="rgba(10,12,14,.55)",o.fillRect(m,x,v,10),f(m,x,17,y,S),f(m+v-17,x,17,y,S),f(m,x+6,v,17,S),f(m,x+y-22,v,22,S),f(m+v/2-14,x,28,y,S);let w=p%3===1?1:2;for(let M=1;M<=w;M++)f(m+8,x+y*M/(w+1)-5,v-16,10,S);o.fillStyle="#b08a3c",o.fillRect(m+v/2-4,x+y*.55,8,22)}if(t){let p=(m,x,v,y,S=1)=>{let _=o.createLinearGradient(m,x+y*.15,m+v*.7,x+y*.8);_.addColorStop(0,"rgba(176,200,222,.34)"),_.addColorStop(.42,"rgba(150,176,200,.10)"),_.addColorStop(.43,"rgba(40,44,52,.0)"),_.addColorStop(1,"rgba(40,44,52,.0)"),o.fillStyle=_,o.fillRect(m+18,x+24,v-36,y-48);let w=o.createLinearGradient(m,x,m,x+58*S);w.addColorStop(0,"rgba(18,16,20,.78)"),w.addColorStop(.45,"rgba(18,16,20,.42)"),w.addColorStop(1,"rgba(18,16,20,0)"),o.fillStyle=w,o.fillRect(m,x,v,58*S);let M=o.createLinearGradient(m,x,m+40,x);M.addColorStop(0,"rgba(18,16,20,.6)"),M.addColorStop(1,"rgba(18,16,20,0)"),o.fillStyle=M,o.fillRect(m,x,40,y)};for(let m=0;m<8;m++)p(m*256,0,256,416);for(let m=0;m<3;m++){let x=512+m*256,v=800,y=256,S=288,_=m<2,w=m>0,M="#efeae0";if(o.save(),a.save(),o.fillStyle="#e4dccb",o.fillRect(x,v,y,S),a.fillStyle=c,a.fillRect(x,v,y,S),_)for(let E of[o,a])E.beginPath(),E.moveTo(x,v+S),E.lineTo(x,v+44),E.quadraticCurveTo(x+y/2,v-40,x+y,v+44),E.lineTo(x+y,v+S),E.closePath(),E.clip();if(h(x,v,y,S,0),d(x+14,v+20,62,S-30,.9),d(x+y-76,v+20,62,S-30,.9),f(x,v,16,S,M),f(x+y-16,v,16,S,M),f(x,v+(_?2:4),y,13,M),f(x,v+S-14,y,14,M),f(x+y/2-12,v,24,S,M),f(x+8,v+84,y-16,9,M),p(x,v,y,S,.95),w){let E=v+S-104;o.strokeStyle=o.fillStyle="#23262a",o.fillRect(x+4,E,y-8,7),o.fillRect(x+4,v+S-12,y-8,6),o.lineWidth=4;for(let D=0;D<=10;D++)o.fillRect(x+6+D*(y-16)/10,E,4,96);for(let D=0;D<5;D++){let P=x+30+D*49;o.beginPath(),o.arc(P,E+40,15,0,7),o.stroke(),o.beginPath(),o.arc(P,E+70,10,0,7),o.stroke()}}o.restore(),a.restore()}}if(t)for(let p=0;p<4;p++){let m=p*256,x=416,v=256,y=256,S=["#eceae4","#5d6266","#e6e2d8","#4b4540"][p];h(m,x,v,y,0),p!==1&&(d(m+12,x+12,46,y-26,.85),d(m+v-58,x+12,46,y-26,.85)),p===3&&d(m+12,x+y*.55,v-24,y*.4,.8);let _=o.createLinearGradient(m,x+30,m+v*.8,x+y);_.addColorStop(0,"rgba(176,200,222,.36)"),_.addColorStop(.42,"rgba(150,176,200,.12)"),_.addColorStop(.43,"rgba(40,44,52,0)"),_.addColorStop(1,"rgba(40,44,52,0)"),o.fillStyle=_,o.fillRect(m+14,x+14,v-28,y-30);let w=[96,0,34,0][p];if(w){o.fillStyle="#d9d6cd",o.fillRect(m+14,x+12,v-28,w),a.fillStyle=c,a.fillRect(m+14,x+12,v-28,w);for(let D=0;D<w;D+=9)o.fillStyle="rgba(90,86,80,.5)",o.fillRect(m+14,x+12+D,v-28,2);o.fillStyle="#b5b1a7",o.fillRect(m+14,x+8+w,v-28,6)}f(m,x,14,y,S),f(m+v-14,x,14,y,S),f(m,x,v,14,S),f(m,x+y-16,v,16,S),f(m+(p%2?v/2-9:v*.62),x,18,y,S);let M=o.createLinearGradient(m,x,m,x+44);M.addColorStop(0,"rgba(18,16,20,.7)"),M.addColorStop(1,"rgba(18,16,20,0)"),o.fillStyle=M,o.fillRect(m,x,v,44);let E=o.createLinearGradient(m,x,m+30,x);E.addColorStop(0,"rgba(18,16,20,.5)"),E.addColorStop(1,"rgba(18,16,20,0)"),o.fillStyle=E,o.fillRect(m,x,30,y)}else for(let p=0;p<4;p++){let m=p*256,x=416,v=256,y=256,S=["#f4f4f1","#6d7276","#e9e6de","#4b4540"][p];if(h(m,x,v,y,p===2?3:0),p!==1&&d(m+10,x+10,p===3?90:v-20,y-20,.75),p===1){o.fillStyle="#d9d6cd";for(let _=0;_<11;_++)o.fillRect(m+12,x+12+_*9,v-24,7)}f(m,x,14,y,S),f(m+v-14,x,14,y,S),f(m,x,v,14,S),f(m,x+y-16,v,16,S),f(m+(p%2?v/2-9:v*.62),x,18,y,S)}if(n){{let y="#2c211c";h(1280,832,256,256,0),d(1294,844,92,230,.8),d(1430,844,92,230,.74);let S=o.createLinearGradient(1280,832,1280+256*.8,1088);S.addColorStop(0,"rgba(176,200,222,.4)"),S.addColorStop(.42,"rgba(150,176,200,.12)"),S.addColorStop(.43,"rgba(40,44,52,0)"),o.fillStyle=S,o.fillRect(1292,844,232,232),f(1280,832,13,256,y),f(1523,832,13,256,y),f(1280,832,256,13,y),f(1280,1076,256,12,y),f(1280+256/2-17,832,34,256,y),f(1340,832,7,256,y),f(1469,832,7,256,y)}{let y="#33261f";h(1536,832,256,256,0),a.fillStyle="rgb(0,46,60)",a.fillRect(1536,832,256,256);let S=o.createLinearGradient(1536,832,1792,1088);S.addColorStop(0,"rgba(120,150,130,.36)"),S.addColorStop(.5,"rgba(120,150,140,.08)"),S.addColorStop(1,"rgba(200,170,120,.14)"),o.fillStyle=S,o.fillRect(1536,832,256,256);for(let _=0;_<=4;_++)f(1536+Math.min(247,_*62),832,_%2?6:10,256,y);for(let _ of[0,.3,.62,.96])f(1536,832+256*_,256,9,y)}{o.fillStyle="#15100e",o.fillRect(1792,832,128,128);for(let x=0;x<8;x++){let v=46+u()*16;o.fillStyle=`rgb(${v+14},${v+2},${v-5})`,o.fillRect(1792+x*16+2,832,11,128),o.fillStyle="rgba(255,240,225,.09)",o.fillRect(1792+x*16+2,832,2,128)}o.fillStyle="#2a1f1a",o.fillRect(1792,832,128,9),o.fillRect(1792,944,128,7)}{o.fillStyle="#1c1512",o.fillRect(1920,832,128,128);for(let x=0;x<10;x++){let v=74+u()*14;o.fillStyle=`rgb(${v+12},${v},${v-10})`,o.fillRect(1920,832+x*12.8+1,128,9.5)}}{o.save(),o.beginPath(),o.rect(1792,960,128,128),o.clip(),o.fillStyle="#69784f",o.fillRect(1792,960,128,128);for(let x=0;x<1500;x++){let v=130+u()*120;o.fillStyle=`rgb(${v*.86},${v},${v*.7})`,o.beginPath(),o.ellipse(1792+u()*128,960+u()*128,2+u()*1.8,1.3,u()*3.1,0,7),o.fill()}o.restore()}[["#ff7d98","#ffb4be","#f2567c"],["#f2402f","#ff6a48","#d92a2a"],["#d9dccb","#b9c0a6","#eceee2"]].forEach((p,m)=>{let v=960+m*42;o.save(),o.beginPath(),o.rect(1920,v,128,42),o.clip(),o.fillStyle=m<2?"#4d6b34":"#8f997a",o.fillRect(1920,v,128,42);for(let y=0;y<90;y++)o.fillStyle=m<2?["#658a45","#7c9f54","#43622f"][y%3]:p[y%3],o.beginPath(),o.arc(1920+u()*128,v+u()*42,2.2,0,7),o.fill();for(let y=0;y<(m<2?52:60);y++)o.fillStyle=p[y%3],o.beginPath(),o.arc(1920+u()*128,v+u()*38,m<2?3.6+u()*2.4:1.8,0,7),o.fill();o.restore()})}h(1024,416,256,256,0),d(1038,516,228,150,.8),f(1024,416,20,256),f(1260,416,20,256),f(1024,416,256,20),f(1024,648,256,24),f(1138,416,28,256),f(1024,536,256,12),o.fillStyle="#cbb79c",o.fillRect(1280,416,256,256),o.save(),o.beginPath(),o.arc(1408,544,92,0,7),o.clip(),h(1310,446,196,196,0),a.fillStyle=c,o.restore(),o.lineWidth=16,o.strokeStyle="#e6dccb",o.beginPath(),o.arc(1408,544,96,0,7),o.stroke(),o.lineWidth=9,o.strokeStyle="#eee",o.beginPath(),o.moveTo(1408,448),o.lineTo(1408,640),o.moveTo(1312,544),o.lineTo(1504,544),o.stroke();for(let p=0;p<2;p++){let m=1536+p*128,x=416,v=128,y=416;if(o.fillStyle="#dedede",o.fillRect(m,x,v,y),p===0)for(let[S,_]of[[16,196],[212,400]])for(let w=S;w<_;w+=9)o.fillStyle="#f6f6f6",o.fillRect(m+16,x+w,v-32,4),o.fillStyle="#8e8e8e",o.fillRect(m+16,x+w+5,v-32,4);else{for(let S=0;S<4;S++)o.fillStyle="#a9a9a9",o.fillRect(m+8+S*28+26,x+6,2.5,y-12);o.fillStyle="#cfcfcf",o.fillRect(m+8,x+60,v-16,26),o.fillRect(m+8,x+320,v-16,26),o.fillStyle="#909090",e&&(o.beginPath(),o.moveTo(m+64,x+215),o.bezierCurveTo(m+30,x+180,m+46,x+150,m+64,x+172),o.bezierCurveTo(m+82,x+150,m+98,x+180,m+64,x+215),o.fill())}o.strokeStyle="#9b9b9b",o.lineWidth=5,o.strokeRect(m+3,x+3,v-6,y-6),o.fillStyle="#5a5a5a",o.fillRect(m+(p?2:112),x+70,14,5),o.fillRect(m+(p?2:112),x+330,14,5)}[[1792,416],[0,672],[256,672]].forEach(([p,m],x)=>{if(p===void 0||m===void 0)return;let v=256,y=416;o.fillStyle="#cfcfcf",o.fillRect(p,m,v,y),h(p+14,m+14,v-28,78,0),o.strokeStyle="#e6e6e6",o.lineWidth=6;for(let _=1;_<5;_++)o.beginPath(),o.moveTo(p+128,m+92),o.lineTo(p+14+_*(v-28)/5,m+14),o.stroke();let S=x!==1;for(let[_,w]of S?[[14,110],[132,110]]:[[22,212]])for(let[M,E]of x===2?[[110,140],[266,130]]:[[110,86],[212,86],[314,80]])o.fillStyle="#8c8c8c",o.fillRect(p+_+8,m+M,w-16,E),o.fillStyle="#bdbdbd",o.fillRect(p+_+14,m+M+6,w-28,E-12),o.fillStyle="#e2e2e2",o.fillRect(p+_+14,m+M+E-9,w-28,3);S&&(o.fillStyle="#6f6f6f",o.fillRect(p+126,m+96,4,y-96)),o.fillStyle="#c9a14a",o.beginPath(),o.arc(p+(S?142:222),m+250,8,0,7),o.fill()}),[["#a33a34","#f1e8d8"],["#2f5a48","#f1e8d8"],["#c98b3a","#f5ead3"],["#34507a","#eef0ee"]].forEach(([p,m],x)=>{for(let v=0;v<8;v++)o.fillStyle=v%2?p:m,o.fillRect(512+x*256+v*32,672,32,128)});for(let p=0;p<6;p++){let m=p%3*512,x=1088+Math.floor(p/3)*320,v=512,y=320,S=o.createLinearGradient(m,x,m,x+y);S.addColorStop(0,"#c9b48c"),S.addColorStop(.45,"#9d8a6b"),S.addColorStop(1,"#5f5342"),o.fillStyle=S,o.fillRect(m,x,v,y),a.fillStyle="rgb(0,34,40)",a.fillRect(m,x,v,y);for(let M=0;M<5;M++){let E=m+50+M*103,D=o.createRadialGradient(E,x+24,2,E,x+40,90);D.addColorStop(0,"rgba(255,228,170,.95)"),D.addColorStop(1,"rgba(255,220,160,0)"),o.fillStyle=D,o.fillRect(E-90,x,180,150)}if(p===0)for(let M=0;M<5;M++){let E=m+60+M*98;o.fillStyle=["#a44c42","#d6c5a4","#3f5d72","#7d8a5a","#c98f58"][M],o.beginPath(),o.moveTo(E-24,x+100),o.lineTo(E+24,x+100),o.lineTo(E+18,x+165),o.lineTo(E+38,x+280),o.lineTo(E-38,x+280),o.lineTo(E-18,x+165),o.fill(),o.fillStyle="#e3d6c2",o.beginPath(),o.ellipse(E,x+76,11,15,0,0,7),o.fill()}else if(p===1)for(let M=0;M<3;M++){o.fillStyle="#a88a5e",o.fillRect(m+14,x+132+M*62,v-28,8);for(let E=0;E<13;E++)o.fillStyle=["#c98b45","#a9652f","#e0b475","#8a4a28"][(E+M)%4],o.beginPath(),o.ellipse(m+34+E*37,x+120+M*62,15,9+E%3*3,0,0,7),o.fill()}else if(p===2)for(let M=0;M<4;M++){o.fillStyle="#7d5d3b",o.fillRect(m+10,x+116+M*54,v-20,7);for(let E=0;E<44;E++){let D=26+u()*18;o.fillStyle=`hsl(${u()*360},${25+u()*30}%,${32+u()*35}%)`,o.fillRect(m+16+E*11,x+116+M*54-D,9,D)}}else if(p===3)for(let M=0;M<4;M++){let E=m+70+M*124;o.fillStyle="#1d1916",o.fillRect(E-3,x+220,6,70),o.fillStyle="#8b6137",o.beginPath(),o.ellipse(E,x+220,40,8,0,0,7),o.fill(),o.fillStyle="#e9dcc0",o.fillRect(E-6,x+205,12,14),o.fillStyle="#ffdf9c",o.beginPath(),o.arc(E,x+92,14,0,7),o.fill(),o.fillStyle="#222",o.fillRect(E-1,x,2,80)}else if(p===4)for(let M=0;M<9;M++){let E=m+40+M*54;o.fillStyle=M%2?"#7f8f95":"#b4764e",o.fillRect(E-14,x+232,28,52);for(let D=0;D<12;D++)o.fillStyle=["#d85a6a","#f0c24f","#e8e2ef","#b05aa0"][(M+D)%4],o.beginPath(),o.arc(E+(u()-.5)*48,x+200+(u()-.6)*60,8,0,7),o.fill();o.fillStyle="#4b6b3a",o.fillRect(E-16,x+218,32,14)}else d(m+8,x+130,v-16,y-130,.7);let _=o.createLinearGradient(m,x,m+v,x+y);_.addColorStop(.2,"rgba(200,220,235,0)"),_.addColorStop(.4,"rgba(200,220,235,.26)"),_.addColorStop(.52,"rgba(200,220,235,.03)"),_.addColorStop(.75,"rgba(200,220,235,.15)"),_.addColorStop(1,"rgba(200,220,235,0)"),o.fillStyle=_,o.fillRect(m,x,v,y);let w=["#2f2b28","#3b2c20","#29382f","#2f2b28","#3a2024","#3c4145"][p];f(m,x,12,y,w),f(m+v-12,x,12,y,w),f(m,x,v,12,w),f(m,x+y-14,v,14,w),f(m+v/2-5,x,10,y,w),f(m,x+66,v,7,w)}h(1536,1088,256,416,3),o.fillStyle="rgba(50,42,32,.25)",o.fillRect(1536,1088,256,416),f(1536,1088,24,416,"#5a4636"),f(1768,1088,24,416,"#5a4636"),f(1536,1088,256,24,"#5a4636"),f(1536,1418,256,86,"#5a4636"),f(1536,1172,256,10,"#5a4636"),o.fillStyle="#c9a14a",o.fillRect(1742,1278,8,70),o.textAlign="center",o.textBaseline="middle",_l.forEach((p,m)=>{let x=m%5*400,v=1736+Math.floor(m/5)*60,y=Ml[m%Ml.length];o.fillStyle=y,o.fillRect(x,v,400,60),o.fillStyle=y==="#e9dfc9"?"#3a2a1c":"#efe0b8",o.font=`${m%3===0?"italic ":""}600 40px Georgia, 'Times New Roman', serif`,o.fillText(p,x+200,v+32,370),a.fillStyle="rgb(0,120,0)",a.fillRect(x,v,400,60)}),o.fillStyle="#fff",o.fillRect(1792,1088,48,48);let g=new Ut(r),b=new Ut(s);g.colorSpace=ot;for(let p of[g,b])p.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),p.generateMipmaps=!0,p.minFilter=Qt;return{couleur:g,matiere:b}}xt();xt();var zh=Uint8Array.from({length:256},(i,e)=>Math.round(255*Math.pow(e/255,2.2))),Rl=i=>`gl_Position.z -= (${i}) * min(0.0000005 * gl_Position.w, 0.0144 / max(gl_Position.w, 1.))`,fn=class i{pos=new Float32Array(3*1024);nor=new Float32Array(3*1024);uv=new Float32Array(2*1024);col=new Uint8Array(3*1024);idx=new Uint32Array(1536);sommets=0;indices=0;place(e,t){if((this.sommets+e)*3>this.pos.length){let n=Math.max(this.pos.length/3*2,this.sommets+e),r=(s,o)=>{let a=new s.constructor(n*o);return a.set(s),a};this.pos=r(this.pos,3),this.nor=r(this.nor,3),this.uv=r(this.uv,2),this.col=r(this.col,3)}if(this.indices+t>this.idx.length){let n=new Uint32Array(Math.max(this.idx.length*2,this.indices+t));n.set(this.idx),this.idx=n}}sommet(e,t,n,r,s,o=1){let a=this.sommets++,c=a*3;return this.pos[c]=e[0],this.pos[c+1]=e[1],this.pos[c+2]=e[2],this.nor[c]=t[0],this.nor[c+1]=t[1],this.nor[c+2]=t[2],this.uv[a*2]=n,this.uv[a*2+1]=r,this.col[a*3]=Math.min(255,s[0]*o),this.col[a*3+1]=Math.min(255,s[1]*o),this.col[a*3+2]=Math.min(255,s[2]*o),a}quad(e,t,n,r,s,o,a,c=1,l=c){this.place(4,6);let u=this.sommet(e,s,o[0],o[1],a,c);this.sommet(t,s,o[2],o[1],a,c),this.sommet(n,s,o[2],o[3],a,l),this.sommet(r,s,o[0],o[3],a,l);let h=this.indices;this.idx[h]=u,this.idx[h+1]=u+1,this.idx[h+2]=u+2,this.idx[h+3]=u,this.idx[h+4]=u+2,this.idx[h+5]=u+3,this.indices+=6}quadOuTriangle(e,t,n,r,s,o,a,c=1,l=c){let u=(m,x)=>m[0]===x[0]&&m[1]===x[1]&&m[2]===x[2],h=!u(e,t)&&!u(t,n),d=!u(n,r)&&!u(r,e);if(h&&d)return this.quad(e,t,n,r,s,o,a,c,l);if(!h&&!d)return;let[f,g,b,p]=o;h?this.polygone([e,t,n],[[f,g],[b,g],[b,p]],s,[[0,1,2]],a,[c,c,l]):this.polygone([e,n,r],[[f,g],[b,p],[f,p]],s,[[0,1,2]],a,[c,l,l])}polygone(e,t,n,r,s,o,a){this.place(e.length,r.length*3);let c=this.sommets;e.forEach((l,u)=>this.sommet(l,a?.[u]??n,t[u][0],t[u][1],s,o?.[u]??1));for(let l of r)for(let u of l)this.idx[this.indices++]=c+u}aligner(){let e=-this.sommets&3,t=this.sommets-1;if(!(!e||t<0)){this.place(e,0);for(let n=0;n<e;n++,this.sommets++)for(let[r,s]of[[this.pos,3],[this.nor,3],[this.uv,2],[this.col,3]])r.copyWithin(this.sommets*s,t*s,t*s+s)}}carreler(e){let t=new Map;for(let n=0;n<this.indices;n+=3){let r=[this.idx[n],this.idx[n+1],this.idx[n+2]],s=c=>Math.floor((this.pos[r[0]*3+c]+this.pos[r[1]*3+c]+this.pos[r[2]*3+c])/3/e),o=`${s(0)},${s(2)}`,a=t.get(o)??t.set(o,{l:new i,vus:new Map}).get(o);a.l.place(3,3);for(let c of r){let l=a.vus.get(c);if(l===void 0){l=a.l.sommets++,a.vus.set(c,l);for(let u=0;u<3;u++)a.l.pos[l*3+u]=this.pos[c*3+u],a.l.nor[l*3+u]=this.nor[c*3+u],a.l.col[l*3+u]=this.col[c*3+u];a.l.uv[l*2]=this.uv[c*2],a.l.uv[l*2+1]=this.uv[c*2+1]}a.l.idx[a.l.indices++]=l}}return[...t.values()].map(n=>n.l)}ajouter(e,t,n=1){this.place(e.sommets,e.indices);let r=this.sommets,s=e.sommets,o=t.elements,a=new Je().getNormalMatrix(t).elements;for(let c=0;c<s*3;c+=3){let l=r*3+c,u=e.pos[c],h=e.pos[c+1],d=e.pos[c+2],f=e.nor[c],g=e.nor[c+1],b=e.nor[c+2];for(let m=0;m<3;m++)this.pos[l+m]=o[m]*u+o[4+m]*h+o[8+m]*d+o[12+m],this.nor[l+m]=a[m]*f+a[3+m]*g+a[6+m]*b,this.col[l+m]=Math.min(255,e.col[c+m]*n);let p=Math.hypot(this.nor[l],this.nor[l+1],this.nor[l+2])||1;for(let m=0;m<3;m++)this.nor[l+m]=this.nor[l+m]/p}this.uv.set(e.uv.subarray(0,s*2),r*2);for(let c=0;c<e.indices;c++)this.idx[this.indices+c]=e.idx[c]+r;this.sommets+=s,this.indices+=e.indices}geometrie(e=!1){if(!this.indices)return null;let t=new tt,n=this.sommets;t.setAttribute("position",new $e(this.pos.slice(0,n*3),3));let r=new Int8Array(n*4),s=new Uint8Array(n*4),o=1/0,a=1/0,c=1/0,l=-1/0,u=-1/0,h=-1/0;for(let g=0,b=0;g<n*3;g+=3,b+=4){let p=this.pos[g],m=this.pos[g+1],x=this.pos[g+2];o=Math.min(p,o),a=Math.min(m,a),c=Math.min(x,c),l=Math.max(p,l),u=Math.max(m,u),h=Math.max(x,h),r[b]=Math.round(this.nor[g]*127),r[b+1]=Math.round(this.nor[g+1]*127),r[b+2]=Math.round(this.nor[g+2]*127),s[b]=zh[this.col[g]],s[b+1]=zh[this.col[g+1]],s[b+2]=zh[this.col[g+2]],s[b+3]=255}let d=new Y((o+l)/2,(a+u)/2,(c+h)/2),f=0;for(let g=0;g<n*3;g+=3){let b=this.pos[g]-d.x,p=this.pos[g+1]-d.y,m=this.pos[g+2]-d.z;f=Math.max(f,b*b+p*p+m*m)}if(t.boundingSphere=new Nt(d,Math.sqrt(f)),t.setAttribute("normal",new $e(r,4,!0)),e){let g=new Uint16Array(n*2);for(let b=0;b<g.length;b++)g[b]=Math.round(this.uv[b]*65535);t.setAttribute("uv",new $e(g,2,!0))}else t.setAttribute("uv",new $e(this.uv.slice(0,n*2),2));return t.setAttribute("color",new $e(s,4,!0)),t.setIndex(new $e(n>65535?this.idx.slice(0,this.indices):new Uint16Array(this.idx.subarray(0,this.indices)),1)),t}},Vh=["crepi","pierre","menuiserie","tuile","ardoise","uni"],Gi=()=>Object.fromEntries(Vh.map(i=>[i,new fn])),Be=class{nx;nz;ux;uz;L;n;g;dr;ax;az;y;constructor(e,t,n,r,s){this.ax=e,this.az=t,this.y=s,this.L=Math.hypot(n-e,r-t),this.ux=(n-e)/this.L,this.uz=(r-t)/this.L,this.nx=-this.uz,this.nz=this.ux,this.n=[this.nx,0,this.nz],this.g=[-this.ux,0,-this.uz],this.dr=[this.ux,0,this.uz]}p(e,t,n=0){return[this.ax+this.ux*e+this.nx*n,this.y+t,this.az+this.uz*e+this.nz*n]}plat(e,t,n,r,s,o,a,c,l=1,u=l,h=0){r-t<.005||s-n<.005||e.quad(this.p(t,n,o),this.p(r,n,o),this.p(r,s,o),this.p(t,s,o),this.n,[(t+h)/c,n/c,(r+h)/c,s/c],a,l,u)}image(e,t,n,r,s,o,a,c=kt,l=1,u=l){e.quad(this.p(t,n,o),this.p(r,n,o),this.p(r,s,o),this.p(t,s,o),this.n,a,c,l,u)}boite(e,t,n,r,s,o,a,c,l=1,u="fgdhb"){let h=(d,f)=>[0,0,d/l,f/l];u.includes("f")&&e.quad(this.p(t,n,a),this.p(r,n,a),this.p(r,s,a),this.p(t,s,a),this.n,[t/l,n/l,r/l,s/l],c),u.includes("g")&&e.quad(this.p(t,n,o),this.p(t,n,a),this.p(t,s,a),this.p(t,s,o),this.g,h(a-o,s-n),c,.92),u.includes("d")&&e.quad(this.p(r,n,a),this.p(r,n,o),this.p(r,s,o),this.p(r,s,a),this.dr,h(a-o,s-n),c,.92),u.includes("h")&&e.quad(this.p(t,s,a),this.p(r,s,a),this.p(r,s,o),this.p(t,s,o),[0,1,0],h(r-t,a-o),c),u.includes("b")&&e.quad(this.p(t,n,o),this.p(r,n,o),this.p(r,n,a),this.p(t,n,a),[0,-1,0],h(r-t,a-o),c,.6)}},kt=[255,255,255];var f_=10;function d_(i,e=f_){let t=i.f??0,n=i.w/2,r=i.v+i.h-t;if(t<=0)return[[i.u-n,r],[i.u+n,r]];let s=(n*n+t*t)/(2*t),o=Math.asin(Math.min(1,n/s)),a=t>n?Math.PI-o:o;return Array.from({length:e+1},(c,l)=>{let u=-a+2*a*l/e;return[i.u+Math.sin(u)*s,r+t-s+Math.cos(u)*s]})}function ra(i,e,t,n,r,s,o,a,c={}){let{ech:l=3,bas:u=1,haut:h=1}=c,d=v=>u+(h-u)*Math.min(1,Math.max(0,(v-n)/(s-n))),f=v=>v.sort((y,S)=>y-S).filter((y,S,_)=>!S||y-_[S-1]>1e-4),g=f([t,r,...o.flatMap(v=>[v.u-v.w/2,v.u+v.w/2])]),b=f([n,s,...o.flatMap(v=>[v.v,v.v+v.h])]);for(let v=0;v+1<b.length;v++){let y=b[v],S=b[v+1],_=(y+S)/2;for(let w=0;w+1<g.length;w++){let M=g[w],E=g[w+1],D=(M+E)/2;o.some(P=>Math.abs(D-P.u)<P.w/2&&_>P.v&&_<P.v+P.h)||i.quad(e.p(M,y),e.p(E,y),e.p(E,S),e.p(M,S),e.n,[M/l,y/l,E/l,S/l],a,d(y),d(S))}}let p=c.tableau??i,m=c.teinteTableau??a,x=c.fond??i;for(let v of o){let y=v.u-v.w/2,S=v.u+v.w/2,_=v.prof??.22,w=d_(v),M=w[0][1],E=v.v+v.h;if(v.f)for(let T=0;T+1<w.length;T++){let[N,F]=w[T],[V,z]=w[T+1];i.quad(e.p(N,F),e.p(V,z),e.p(V,E+1e-4),e.p(N,E+1e-4),e.n,[N/l,F/l,V/l,E/l],a,d(E))}p.quad(e.p(y,v.v),e.p(y,v.v,-_),e.p(y,M,-_),e.p(y,M),e.dr,[0,v.v/l,_/l,M/l],m,.82),p.quad(e.p(S,v.v,-_),e.p(S,v.v),e.p(S,M),e.p(S,M,-_),e.g,[0,v.v/l,_/l,M/l],m,.82),p.quad(e.p(y,v.v),e.p(S,v.v),e.p(S,v.v,-_),e.p(y,v.v,-_),[0,1,0],[0,0,v.w/l,_/l],m,.95);for(let T=0;T+1<w.length;T++){let[N,F]=w[T],[V,z]=w[T+1],X=Math.hypot(V-N,z-F),ee=(z-F)/X,G=-(V-N)/X;p.quad(e.p(N,F,-_),e.p(V,z,-_),e.p(V,z),e.p(N,F),[e.ux*ee,G,e.uz*ee],[0,0,X/l,_/l],m,.6)}if(!v.im)continue;let D=v.im,P=-_+.004,U=T=>D[0]+(T-y)/v.w*(D[2]-D[0]),A=T=>D[1]+(T-v.v)/v.h*(D[3]-D[1]),R=v.teinte??[255,255,255],C=v.dans??x;if(!v.f){e.image(C,y,v.v,S,E,P,D,R);continue}let L=[[y,v.v],[S,v.v],...w.slice().reverse()];C.polygone(L.map(([T,N])=>e.p(T,N,P)),L.map(([T,N])=>[U(T),A(N)]),e.n,L.slice(2).map((T,N)=>[0,N+1,N+2]),R),C.aligner()}}function sa(i,e,t,n,r,s,o,a=2,c=0,l=0,u=2*Math.PI){for(let h=0;h<s;h++){let d=c+l+h*(u-l)/s,f=c+l+(h+1)*(u-l)/s,g=(d+f)/2;for(let b=0;b+1<r.length;b++){let[p,m]=r[b],[x,v]=r[b+1],y=v-m,S=x-p,_=Math.hypot(y,S)||1,w=(M,E,D)=>[e+Math.cos(E)*M,t+D,n+Math.sin(E)*M];i.quadOuTriangle(w(p,f,m),w(p,d,m),w(x,d,v),w(x,f,v),[Math.cos(g)*y/_,-S/_,Math.sin(g)*y/_],[0,m/a,Math.max(p,x)*(f-d)/a,(m+_)/a],o)}}}function oa(i,e,t,n=2,r=[0,1,0],s=1){let o=new Y;if(e.forEach((h,d)=>{let f=e[(d+1)%e.length];o.x+=(h[1]-f[1])*(h[2]+f[2]),o.y+=(h[2]-f[2])*(h[0]+f[0]),o.z+=(h[0]-f[0])*(h[1]+f[1])}),o.lengthSq()<1e-10)return;o.normalize(),o.x*r[0]+o.y*r[1]+o.z*r[2]<0&&(o=o.negate());let a=Math.abs(o.y)>.999?new Y(1,0,0):new Y(o.z,0,-o.x).normalize(),c=new Y().crossVectors(o,a),l=e.map(h=>[h[0]*a.x+h[1]*a.y+h[2]*a.z,h[0]*c.x+h[1]*c.y+h[2]*c.z]),u=ln.triangulateShape(l.map(h=>new ze(h[0],h[1])),[]).map(h=>{let[d,f,g]=h,b=l[d],p=l[f],m=l[g];return(p[0]-b[0])*(m[1]-b[1])-(p[1]-b[1])*(m[0]-b[0])<0?[d,g,f]:[d,f,g]});i.polygone(e,l.map(([h,d])=>[h/n,d/n]),[o.x,o.y,o.z],u,t,e.map(()=>s))}function mn(i,e,t,n,r,s,o){let a=Math.hypot(n[0]-t[0],n[1]-t[1]);if(a<.08)return;let c=-(n[1]-t[1])/a*(r/2),l=(n[0]-t[0])/a*(r/2),u=(h,d,f)=>e.p(h[0]+c*d,h[1]+l*d,f);i.quad(u(t,-1,s),u(n,-1,s),u(n,1,s),u(t,1,s),e.n,[0,0,0,0],o);for(let h of[-1,1]){let d=[e.ux*c*h*(2/r),l*h*(2/r),e.uz*c*h*(2/r)];h>0?i.quad(u(t,1,s),u(n,1,s),u(n,1,0),u(t,1,0),d,[0,0,0,0],o,d[1]>0?1:.7):i.quad(u(t,-1,0),u(n,-1,0),u(n,-1,s),u(t,-1,s),d,[0,0,0,0],o,d[1]>0?1:.7)}}function Hh(i,e,t,n,r,s,o){let a=(o.e??.17)*.8,c=(o.d??.05)*.8,l=r-t,u=s-n;if(!(l<.3||u<.25)){if(o.m===1){let h=Math.max(1,Math.round(l/.42));for(let d=1;d<h;d++)mn(i,e,[t+l*d/h,n],[t+l*d/h,s],a,c,o.bois);return}if(o.m===2){let h=(t+r)/2,d=(n+s)/2;for(let[f,g]of[[[t,d],[h,s]],[[h,s],[r,d]],[[r,d],[h,n]],[[h,n],[t,d]]])mn(i,e,f,g,a,c,o.bois);return}mn(i,e,[t,n],[r,s],a,c,o.bois),o.m!==3&&mn(i,e,[r,n],[t,s],a,c*.85,o.bois)}}function km(i,e){let t=1/0,n=-1/0;for(let r=0;r+1<i.length;r++){let[s,o]=i[r],[a,c]=i[r+1];if(!(Math.max(o,c)<e)&&(o>=e&&(t=Math.min(t,s),n=Math.max(n,s)),c>=e&&(t=Math.min(t,a),n=Math.max(n,a)),o<e!=c<e)){let l=s+(a-s)*(e-o)/(c-o);t=Math.min(t,l),n=Math.max(n,l)}}return n-t>.2?[t,n]:null}function p_(i,e){for(let t=0;t+1<i.length;t++){let[n,r]=i[t],[s,o]=i[t+1];if(e>=n-1e-6&&e<=s+1e-6&&s-n>1e-6)return r+(o-r)*(e-n)/(s-n)}return 0}function Gm(i,e,t){let n=[],r=Math.max(...i.map(s=>s[1]));for(let s=0;s*e+2.2<r;s++){let o=s*e+t+.75,a=s?.95:1.15,c=s?.75:.9,l=km(i,o+a+t);if(!l)break;let u=l[1]-l[0],h=i.reduce((d,f)=>f[1]>d[1]?f:d)[0];if(u<c+.7)break;for(let d of u>5.2?[h-1.35,h+1.35]:[Math.min(l[1]-c/2-.35,Math.max(l[0]+c/2+.35,h))])d-c/2-t>l[0]&&d+c/2+t<l[1]&&n.push({u:d,v:o,w:c,h:a})}return n}function kh(i,e,t,n,r,s){let o=s.e??.17,a=s.d??.05,c=s.etage??2.45,l=s.entraxe??1.15,u=Math.max(...t.map(f=>f[1])),h=t[0][0],d=t.at(-1)[0];for(let f=0;f+1<t.length;f++){let g=t[f],b=t[f+1],p=Math.hypot(b[0]-g[0],b[1]-g[1])||1,m=(b[1]-g[1])/p,x=-(b[0]-g[0])/p;mn(i,e,[g[0]+m*o*.6,g[1]+x*o*.6],[b[0]+m*o*.6,b[1]+x*o*.6],o,a,s.bois)}for(let f=0;n+f*c<u-.7;f++){let g=n+f*c,b=km(t,g+o/2)??(f?null:[h,d]);if(!b)break;mn(i,e,[b[0],g+o/2],[b[1],g+o/2],o,a*1.15,s.bois);let p=_=>Math.min(g+c,p_(t,_)-o*.6),m=r.filter(_=>_.v>g&&_.v<g+c),x=new Set(m.flatMap(_=>[_.u-_.w/2-o/2,_.u+_.w/2+o/2])),v=Math.max(2,Math.round((b[1]-b[0])/l));for(let _=0;_<=v;_++){let w=b[0]+o/2+(b[1]-b[0]-o)*_/v;[...x].every(M=>Math.abs(M-w)>.5)&&!m.some(M=>Math.abs(M.u-w)<M.w/2+o)&&x.add(w)}let y=[...x].sort((_,w)=>_-w);for(let _ of y)p(_)>g+o+.15&&mn(i,e,[_,g+o],[_,p(_)],o,a,s.bois);for(let _ of m){let w=_.u-_.w/2,M=_.u+_.w/2;mn(i,e,[w,_.v-.06],[M,_.v-.06],.12,a*1.3,s.bois),mn(i,e,[w,_.v+_.h+.06],[M,_.v+_.h+.06],.12,a,s.bois),Hh(i,e,w,g+o,M,_.v-.12,s)}for(let[_,w,M]of[[y[0],y[1],1],[y.at(-1),y.at(-2),-1]]){if(_===void 0||w===void 0||Math.abs(w-_)<.5)continue;let E=_+M*o/2,D=w-M*o/2,P=Math.min(p(E),p(D));P>g+o+.5&&mn(i,e,[E,g+o],[D,P],o*.85,a*.9,s.bois)}let S=(m[0]?.v??g+c*.42)-.06;for(let _=1;_+2<y.length;_++){let w=y[_]+o/2,M=y[_+1]-o/2;M-w>.4&&!m.some(E=>E.u>w&&E.u<M)&&Math.min(p(w),p(M))>S+.2&&mn(i,e,[w,S],[M,S],.12,a*.8,s.bois)}}}var Wi=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),dr=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},Cl=(i,e)=>[i.de??0,i.a??e];function Wm(i,e,t,n,r=[]){if(e.nus?.includes(t))return[];let s=(e.baies??[]).filter(o=>o.c===t);return s.length?s.flatMap(o=>{let[a,c]=Cl(o,n.p.L),l=Math.max(1,Math.round((c-a)/o.m)),u=[];for(let h=0;h<l;h++){let d=a+(c-a)*(h+.5)/l,f=Math.min(o.w,(c-a)/l);if([-f/2,0,f/2].some(b=>{let[p,,m]=n.p.p(d+b,0,.45);return r.some(x=>Hs(x,p,m))}))continue;let g=Math.max(...[-f/2,0,f/2].map(b=>{let[p,,m]=n.p.p(d+b,0,.45);return i.terrain(p,m)}))+i.d.trottoir;for(let b of o.y??[g]){let p=Math.max(b,g),m=b+o.h-p;m>1.1&&b+o.h<Math.min(n.haut(d-f/2),n.haut(d+f/2))-.06&&u.push({u:d,v:p,w:f,h:m,prof:.2,im:na[o.im]})}}return u}):null}function Xm(i,e,t,n,r,s,o,a,c,l,u=7,h=3,d=.55){let f=Math.cos(a),g=Math.sin(a),b=dr(e,n),p=(y,S)=>{let _=y%u/u*2*Math.PI,w=S/h*(Math.PI/2),M=S===h?1:.9+.2*dr(b*50+y%u,S),E=Math.cos(w)**.62*M*(S?1:.86),D=Math.cos(_)*E,P=Math.sin(_)*E,U=Math.cos(w)*.85,A=Math.cos(_)*U,R=Math.sin(_)*U;return{p:[e+D*r*f-P*o*g,t+Math.sin(w)*s*(.93+.1*M),n+D*r*g+P*o*f],n:[A*f-R*g,.3+.7*Math.sin(w),A*g+R*f]}},m=(c[2]-c[0])/4,x=(c[3]-c[1])/h,v=y=>d+(1-d)*y/h;for(let y=0;y<h;y++)for(let S=0;S<u;S++){let _=p(S,y),w=p(S+1,y),M=p(S+1,y+1),E=p(S,y+1),D=c[0]+m*((S+Math.floor(b*4))%4),P=c[1]+x*y,U=y+1===h;i.polygone([E.p,M.p,w.p,_.p],[[D,P+x],[D+m,P+x],[D+m,P],[D,P]],_.n,U?[[0,2,3]]:[[0,1,2],[0,2,3]],l,[v(y+1),v(y+1),v(y),v(y)],[E.n,M.n,w.n,_.n])}}function $m(i,e,t,n,r,s,o){let a=Math.max(1,Math.round((n-t)/.56)),c=Math.atan2(e.uz,e.ux);for(let l=0;l<a;l++){let u=t+(n-t)*(l+.5)/a,h=dr(u*1.3+e.n[0],l),d=l%9===4,[f,,g]=e.p(u,0,s);Xm(i.menuiserie,f,r-(d?.45:.2),g,.42+h*.16,(d?.66:.4)+dr(l,u)*.2,.27,c,zm[d?2:h<.5?0:1],[255,255,255],o?7:5,2,.8)}}function m_(i,e,t,n,r){let[s,o]=Cl(t,e.L),a=t.y,c=a+1.02;e.boite(i.uni,s,a-.2,o,a,0,t.p,n,1,"fgdhb");let l=(g,b,p)=>{let m=Math.max(1,Math.round(b/1.25));for(let x=0;x<m;x++){let v=b*x/m,y=b*(x+1)/m;g.image(i.menuiserie,v,a-.12,y,c,p,Bh),i.menuiserie.quad(g.p(y,a,p-.03),g.p(v,a,p-.03),g.p(v,c,p-.03),g.p(y,c,p-.03),[-g.nx,0,-g.nz],Bh,[150,150,150]),r&&g.boite(i.uni,v-.05,a-.16,v+.05,c+.02,p,p+.05,n,1,"fgd")}g.boite(i.uni,-.03,c,b+.03,c+.07,p-.09,p+.05,n,1,"fgdhb")},u=e.p(s,0),h=e.p(o,0),d=e.p(s,0,t.p),f=e.p(o,0,t.p);l(new Be(u[0],u[2],h[0],h[2],0),o-s,t.p),l(new Be(u[0],u[2],d[0],d[2],0),t.p,0),l(new Be(f[0],f[2],h[0],h[2],0),t.p,0),t.fleurs&&$m(i,e,s+.2,o-.2,c+.08,t.p+.08,r)}function g_(i,e,t,n,r){let[s,o]=Cl(t,e.L),[a,c,l]=t.y,u=Wi(t.teinte),h=.22;if(e.boite(i.crepi,s,c-.7,o,l,t.p-h,t.p,u,2,"fhb"),e.boite(i.crepi,s+h,a,o-h,c-.7,0,t.p-.8,[u[0]*.6,u[1]*.6,u[2]*.6],2,"fgd"),i.crepi.quad(e.p(o,c,t.p-h),e.p(s,c,t.p-h),e.p(s,l,t.p-h),e.p(o,l,t.p-h),[-e.nx,0,-e.nz],[0,0,(o-s)/2,(l-c)/2],u,.8),e.boite(i.crepi,s,c-.7,s+h,l,0,t.p,u,2,"gdh"),e.boite(i.crepi,o-h,c-.7,o,l,0,t.p,u,2,"gdh"),i.uni.quad(e.p(s,c,t.p),e.p(o,c,t.p),e.p(o,c,0),e.p(s,c,0),[0,1,0],[0,0,0,0],[178,168,152]),t.fleurs){$m(i,e,s+.3,o-.3,l+.05,t.p-.1,r);return}e.boite(i.uni,s,l+.22,o,l+.28,t.p-.16,t.p-.08,n);for(let d=s+.1;d<o;d+=1.4)e.boite(i.uni,d,l,d+.05,l+.24,t.p-.15,t.p-.1,n,1,"fgd")}function b_(i,e,t){let[n,r]=Cl(t,e.L),[s,o]=t.p,a=[],c=Math.max(2,Math.round((o-s)/1.9)),l=Math.round((r-n)/2);for(let u=0;u<c;u++)for(let h=0;h<l;h++){let d=dr(h*7.1+e.n[0],u*3.7+e.L),f=n+(r-n)*(h+.5+(u%2?.25:-.25)+(d-.5)*.4)/l,g=s+(o-s)*(u+.5+(dr(h,u+9)-.5)*.5)/c,[b,,p]=e.p(f,0,g);i.dansBatiment(b,p)||!["herbe","prairie","sousbois"].includes(i.sol(b,p))||a.push({x:b,z:p,r:.85+.5*d,h:.95+.75*dr(u+4,h),s:d})}return a}var x_=[[206,218,204],[190,214,140],[226,230,150],[168,198,130],[214,176,150],[214,222,208]];function jm(i,e,t,n,r,s){let o=Wi(n.rive);for(let a of n.balcons??[])m_(e,r[a.c].p,a,o,s);for(let a of n.murets??[])g_(e,r[a.c].p,a,o,s);for(let a of n.talus??[])for(let{x:c,z:l,r:u,h,s:d}of b_(i,r[a.c].p,a))Xm(e.menuiserie,c,i.terrain(c,l)-.1,l,u,h,u*.95,d*6,Om,x_[Math.floor(d*5.999)],s?10:7,s?4:3,.62),i.ajouterRond([c,l,u*.7]);for(let a of n.lattes??[]){let{p:c,haut:l}=r[a],u=Math.min(l(0),l(c.L))-1.2,h=Math.max(2,Math.round(c.L/1.5));for(let d=1;d<h;d++){let f=c.L*d/h;l(f)>u+.5&&mn(e.uni,c,[f,u],[f,l(f)-.1],.13,.05,o)}}if(n.coffre){let{a,t:c,y:l}=n.coffre,u=Math.cos(t.a),h=Math.sin(t.a),d=(b,p)=>[t.c[0]+u*b-h*p,t.c[1]+h*b+u*p],f=[d(a[0],c[1]),d(a[1],c[1]),d(a[1],c[0]),d(a[0],c[0])];for(let b=0;b<4;b++){let p=f[b],m=f[(b+1)%4],x=new Be(p[0],p[1],m[0],m[1],0),v=Math.max(1,Math.round(x.L/1.6)),y=Math.max(1,Math.round((l[1]-l[0])/1.6));for(let S=0;S<y;S++)for(let _=0;_<v;_++)x.image(e.menuiserie,x.L*_/v,l[0]+(l[1]-l[0])*S/y,x.L*(_+1)/v,l[0]+(l[1]-l[0])*(S+1)/y,0,Bm);x.boite(e.uni,-.08,l[1]-.06,x.L+.08,l[1]+.08,-.1,.08,[150,146,140],1,"fgdb")}let g=b=>[f[b][0],l[1]+.05,f[b][1]];e.uni.quad(g(0),g(1),g(2),g(3),[0,1,0],[0,0,0,0],[206,206,202])}n.contreforts&&v_(i,e,t,n,r)}function v_(i,e,t,n,r){let s=t.e[0]<t.e[1]?0:1,{p:o}=r[s?0:1],a=t.e[s],c=n.retrait??0,l=n.avance[s]+c,u=(n.bord?.[s]??a-l+c)-.12,h=l+n.contreforts,d=Wi(n.mur??"#ead9b0"),f=.28;for(let g of[0,o.L-f]){let b=S=>{let[_,,w]=o.p(g,0,S);return i.terrain(_,w)-.3},p=[[0,b(0)],[h,b(h)],[h,b(h)+.5],[l,u],[0,a-.1+c*(t.r-a)/((s?1-t.f:t.f)*t.l)]],m=[[0,1,2],[0,2,3],[0,3,4]],x=p.map(([S,_])=>[S/2,_/2]);e.crepi.polygone(p.map(([S,_])=>o.p(g+f,_,S)),x,o.dr,m.map(S=>[S[0],S[2],S[1]]),d,[.8,.8,.9,1,1]),e.crepi.polygone(p.map(([S,_])=>o.p(g,_,S)),x,o.g,m,d,[.8,.8,.9,1,1]);let v=Math.hypot(h-l,u-p[2][1]),y=[o.nx*(u-p[2][1])/v,(h-l)/v,o.nz*(u-p[2][1])/v];e.uni.quad(o.p(g-.04,p[2][1],h+.05),o.p(g+f+.04,p[2][1],h+.05),o.p(g+f+.04,u+.02,l),o.p(g-.04,u+.02,l),y,[0,0,0,0],[196,186,168]),e.crepi.quad(o.p(g,b(h),h),o.p(g+f,b(h),h),o.p(g+f,p[2][1],h),o.p(g,p[2][1],h),o.n,[0,0,.15,.4],d,.8)}if(dr(t.c[0],t.c[1])<.4){let[g,,b]=o.p(o.L*.55,0,l+.5),p=i.terrain(g,b),m=1.15,x=8;new Be(g-.03,b,g+.03,b,0).boite(e.uni,0,p,.06,p+2.3,-.03,.03,[226,222,212]);for(let v=0;v<x;v++){let y=v/x*2*Math.PI,S=(v+1)/x*2*Math.PI,_=(y+S)/2,w=M=>[g+Math.cos(M)*m,p+2.02,b+Math.sin(M)*m];e.uni.polygone([w(S),w(y),[g,p+2.5,b]],[[0,0],[0,0],[0,0]],[Math.cos(_)*.4,.9,Math.sin(_)*.4],[[0,1,2]],[196,44,48],[.9,.9,1]),e.uni.polygone([w(y),w(S),[g,p+2.48,b]],[[0,0],[0,0],[0,0]],[0,-1,0],[[0,1,2]],[150,30,36])}}}function Ym(i,e,t,n,r,s,o,a,c,l){let u=a(o[1])-.95,h=e(1,0,0),d=e(0,0,0),f=[(h[0]-d[0])*t,0,(h[2]-d[2])*t],g=[-f[0],0,-f[2]],[b,p]=t>0?[r,s]:[s,r],m=v=>n+t*v,x=Math.max(1,Math.round(Math.abs(s-r)/2.4));for(let v=0;v<x;v++){let y=b+(p-b)*v/x,S=b+(p-b)*(v+1)/x;i.menuiserie.quad(e(y,m(o[0]),u),e(S,m(o[0]),u),e(S,m(o[0]),a(o[0])),e(y,m(o[0]),a(o[0])),c,na.rideaux,[190,190,190])}i.uni.quad(e(b,m(o[1]),u),e(p,m(o[1]),u),e(p,m(o[0]),u),e(b,m(o[0]),u),[0,1,0],[0,0,0,0],[170,158,144]),i.crepi.quad(e(p,m(o[1]),u),e(b,m(o[1]),u),e(b,m(o[1]),a(o[1])),e(p,m(o[1]),a(o[1])),[-c[0],0,-c[2]],[0,0,2,.5],[236,230,218]);for(let[v,y]of[[b,1],[p,-1]]){let S=[e(v,m(o[1]),u),e(v,m(o[0]),u),e(v,m(o[0]),a(o[0])),e(v,m(o[1]),a(o[1]))];i.crepi.polygone(S,[[0,0],[.6,0],[.6,1],[0,.5]],y>0?f:g,[y>0?[0,1,2]:[0,2,1],y>0?[0,2,3]:[0,3,2]],l,[.7,.7,1,1])}}var qm=2.75,Pl=.38,y_=.28;function Hs(i,e,t,n=0){let r=Math.cos(i.a),s=Math.sin(i.a),o=e-i.c[0],a=t-i.c[1];return Math.abs(o*r+a*s)<i.L/2+n&&Math.abs(-o*s+a*r)<i.l/2+n}function Zm(i,e){let t=e/i.l+.5,n=t<i.f?t/Math.max(i.f,.001):(1-t)/Math.max(1-i.f,.001);return(t<i.f?i.e[0]:i.e[1])*(1-n)+i.r*n}function ks(i){let e=Math.cos(i.a),t=Math.sin(i.a),n=(a,c)=>[i.c[0]+e*a-t*c,i.c[1]+t*a+e*c],r=i.L/2,s=i.l/2,o=(a,c)=>new Be(a[0],a[1],c[0],c[1],0);return[{p:o(n(-r,s),n(r,s)),haut:()=>i.e[1],pignon:!1},{p:o(n(r,-s),n(-r,-s)),haut:()=>i.e[0],pignon:!1},{p:o(n(r,s),n(r,-s)),haut:a=>Zm(i,s-a),pignon:!0},{p:o(n(-r,-s),n(-r,s)),haut:a=>Zm(i,a-s),pignon:!0}]}function Km(i){let e=ks(i);return[0,2,1,3].flatMap(t=>{let[n,,r]=e[t].p.p(0,0);return[n,r]})}function __(i,e,t,n){let{p:r,haut:s}=e,o=Math.max(1,Math.round(r.L/3.05)),a=[],c=null,l=d=>{let[f,,g]=r.p(d,0,.4);return i.terrain(f,g)+i.d.trottoir},u=(d,f)=>[-f/2,0,f/2].every(g=>{let[b,,p]=r.p(d+g,0,.45);return!n.some(m=>Hs(m,b,p))}),h=Math.max(...Array.from({length:9},(d,f)=>s(r.L*f/8)));for(let d=0;t+d*qm+2<h;d++){let f=t+d*qm;for(let g=0;g<o;g++){let b=r.L*(g+.5)/o,p=Math.min(1.5,r.L/o-.9),m=(S,_,w)=>Math.min(s(b-w/2),s(b+w/2))>S+_+.22;if(p<.7||!u(b,p))continue;let x=Math.max(l(b-p/2),l(b+p/2)),v=f+.92,y=1.25;if(!c&&!e.pignon&&Math.abs(x-f)<.9&&g===Math.floor(o/2)&&m(x,2.1,1.1)){c={u:b,v:x,w:1.1,h:2.1,prof:.14,im:Ht[5]};continue}v>x+.45&&m(v,y,p)?a.push({u:b,v,w:p,h:y,prof:.16,im:Mi[3]}):x<f+.5&&m(v+.1,.75,.9)&&a.push({u:b,v:v+.1,w:.9,h:.75,prof:.16,im:Mi[3]})}}return{baies:a,porte:c}}function M_(i,e,t){let{p:n,haut:r}=e,s=Math.max(1,Math.round(n.L/5)),o=[];for(let l=0;l<s;l++){let u=n.L*(l+.5)/s,[h,,d]=n.p(u,0,.45),f=i.terrain(h,d),g=Math.min(4.2,r(u)-f-4.2);g>1.2&&r(u-.6)>f+3+g+.3&&!t.some(b=>Hs(b,h,d))&&o.push({u,v:f+3,w:1.05,h:g,f:.8,prof:.4,im:ut,teinte:[58,66,78]})}let a=n.p(n.L/2,0,.45),c=i.terrain(a[0],a[2]);return{baies:e.pignon&&s>1?o.filter(l=>Math.abs(l.u-n.L/2)>1.6):o,porte:e.pignon&&n.L>14&&!t.some(l=>Hs(l,a[0],a[2]))?{u:n.L/2,v:c,w:2,h:3,f:1,prof:.5,im:ut,teinte:[84,58,42]}:null}}function S_(i,e,t,n){let r=[112,150,128],s=[40,40,42],o=e.r-t,a=h=>t+o*h,c=(h,d,f,g,b,p)=>{for(let{p:m}of ks({...e,L:e.L*h,l:e.l*h})){let x=Array.from({length:g},(v,y)=>({u:m.L*(y+1)/(g+1),v:f-p-.7,w:b,h:p,f:b/2,prof:.35,im:ut,teinte:s}));ra(i.pierre,m,0,d,m.L,f,x,n,{ech:1.6,fond:i.menuiserie}),m.boite(i.pierre,-.25,f-.35,m.L+.25,f,0,.3,[n[0]*.86,n[1]*.84,n[2]*.82],2)}};c(1,t,a(.56),0,1,1),c(1,a(.56),a(.74),3,1.15,3.2),c(.8,a(.74),a(.88),2,.9,2.2);for(let{p:h}of ks({...e,L:e.L*1.04,l:e.l*1.04})){h.boite(i.pierre,0,a(.74)+.9,h.L,a(.74)+1.05,-.15,0,n,2,"fhb");for(let d=.2;d<h.L;d+=.45)h.boite(i.pierre,d,a(.74),d+.12,a(.74)+.9,-.12,-.02,n,2,"fgd")}let l=e.L*.56,u=a(.88);sa(i.uni,e.c[0],u,e.c[1],[[l,0],[l*.98,o*.03],[l*.82,o*.07],[l*.5,o*.1],[.25,o*.12],[.12,o*.17],[0,o*.17]],12,r)}function E_(i,e){let t=ks(i),n=i.e[0]<i.e[1]?1:0,{p:r}=t[n],s=r.p(0,0,-e),o=r.p(r.L,0,-e),a=(n?i.f:1-i.f)*i.l,c=Math.min(...i.e)+(i.r-Math.min(...i.e))*e/a;return t[n]={p:new Be(s[0],s[2],o[0],o[2],0),haut:()=>c,pignon:!1},t}function T_(i,e,t,n,r,s,o,a,[c,l],u,h,d,f){let g=r>0?1:0,b=r*e.l/2,p=e.e[g],m=Math.abs(b-a),x=(e.r-p)/m,v=t.avance?.[g]??Pl,y=t.bord?.[g]??p-x*v,S=e.r+.06,_=N=>a+r*N,w=N=>(N<=m?e.r-x*N:p-(p-y)*(N-m)/v)+.06,M=t.croupe,E=M?(e.r-M.y)/M.d:0,D=N=>M?Math.max(s,-e.L/2+M.d-(S-w(N))/E):s,P=(N,F,V=null,z=null)=>{let X=V??D(N),ee=V??D(F),G=z??o,Z=Math.hypot(F-N,w(N)-w(F)),W=[-l*r*(w(N)-w(F))/Z,(F-N)/Z,c*r*(w(N)-w(F))/Z],j=[n(ee,_(F),w(F)),n(G,_(F),w(F)),n(G,_(N),w(N)),n(X,_(N),w(N))],k=S-w(F),J=S-w(N),ie=[[ee,-k],[G,-k],[G,-J],[X,-J]].map(([re,de])=>[re*r/2.6,de*Z/Math.max(.01,w(N)-w(F))/2.6]);return i.tuile.polygone(j,ie,W,r>0?[[0,1,2],[0,2,3]]:[[0,2,1],[0,3,2]],u,[.93,.93,1,1]),W},U=t.entaille&&p===Math.min(...e.e)?t.entaille.d:null;if(U){P(0,U[0]),P(U[0],U[1],s,s+.5),P(U[0],U[1],o-.5,o);let F=P(U[1],m);Ym(i,n,r,a,s+.5,o-.5,U,w,F,f)}else P(0,m);P(m,m+v);let A=m+v,R=w(A),C=D(A),L=r>0?C:o,T=r>0?o:C;i.uni.quad(n(L,_(A),R-.24),n(T,_(A),R-.24),n(T,_(A),R),n(L,_(A),R),[-l*r,0,c*r],[0,0,0,0],h),i.uni.quad(n(T,_(A),R-.24),n(L,_(A),R-.24),n(L,b,p-.16),n(T,b,p-.16),[0,-1,0],[0,0,0,0],h,.75);for(let[N,F]of[[s,-1],[o,1]])if(F>0||!M)for(let[V,z]of[[0,m],[m,A]]){let X=n(N,_(z),w(z)-.2),ee=n(N,_(V),w(V)-.2),G=n(N,_(V),w(V)+.03),Z=n(N,_(z),w(z)+.03),W=F*r>0;i.uni.quad(W?X:ee,W?ee:X,W?G:Z,W?Z:G,[c*F,0,l*F],[0,0,0,0],d)}if(M&&M.av>0&&r>0){let N=e.e[0],F=a+e.l/2,V=(e.r-N)/F,z=t.avance?.[0]??Pl,X=N-V*z+.06,ee=-e.L/2+M.d,G=-e.L/2-M.av,Z=S-E*(ee-G),W=Math.hypot(1,E),j=[-c*E/W,1/W,-l*E/W],k=Math.max(G,C),J=Math.max(G,ee-(S-X)/E),ie=[[ee,a,S],[J,a-F-z,X],[G,a-F-z,Z],[G,_(A),Z],[k,_(A),R]];{let re=(be,xe,ye=G)=>n(ye,be,xe),de=a-F-z,ce=_(A);i.uni.quad(re(de,Z-.24),re(ce,Z-.24),re(ce,Z),re(de,Z),[-c,0,-l],[0,0,0,0],h),i.uni.quad(re(ce,Z-.24),re(de,Z-.24),re(de,Z-.1,-e.L/2+.4),re(ce,Z-.1,-e.L/2+.4),[0,-1,0],[0,0,0,0],h,.75),i.uni.quad(re(ce,Z-.24),re(ce,R-.24,k),re(ce,R,k),re(ce,Z),[-l,0,c],[0,0,0,0],h)}i.tuile.polygone(ie.map(([re,de,ce])=>n(re,de,ce)),ie.map(([re,de])=>[de/2.6,(re-ee)*W/2.6]),j,[[0,1,2],[0,2,3],[0,3,4]],u)}for(let[N,F]of r<0?t.bandes??[]:[]){let V=m*.66,z=m*.86;i.menuiserie.quad(n(F,_(z),w(z)+.05),n(N,_(z),w(z)+.05),n(N,_(V),w(V)+.05),n(F,_(V),w(V)+.05),[-l*r*x/Math.hypot(1,x),1/Math.hypot(1,x),c*r*x/Math.hypot(1,x)],na.vitrage,[96,100,104])}if(t.arrets)for(let N of[m+v-.7,m*.72]){let F=[-l*r*.7,.7,c*r*.7];i.uni.quad(n(L,_(N+.09),w(N+.09)+.05),n(T,_(N+.09),w(N+.09)+.05),n(T,_(N),w(N)+.09),n(L,_(N),w(N)+.09),F,[0,0,0,0],[150,104,88])}}function Jm(i,e,t,n,r){let[s,o,a]=(e.tv??["#eadcc4","#ffffff","#6b4a34"]).map(Wi);for(let c of e.v){let l=c.o,u=c.g!==void 0,h=c.mur??l?.mur?Wi(c.mur??l?.mur):s,d=l?Wi(l.rive):[222,210,190],f=l?.rampant?Wi(l.rampant):d,g=c.g==="eglise"?t.pierre:t.crepi,b=[172,126,106],p=l?.retrait?E_(c,l.retrait):ks(c),m=r.filter(A=>A!==c&&Math.hypot(A.c[0]-c.c[0],A.c[1]-c.c[1])<45),x=p.flatMap(({p:A})=>[0,.5,1].map(R=>{let[C,,L]=A.p(A.L*R,0);return i.terrain(C,L)})),v=Math.min(...x)-.8,y=Math.min(...x)+i.d.trottoir,S=c.r-Math.max(...c.e)<.05;if(c.g==="clocher"){S_(t,c,v,h);continue}for(let[A,R]of p.entries()){let{p:C,haut:L,pignon:T}=R,N=T?y:Math.min(...[0,.5,1].map(j=>{let[k,,J]=C.p(C.L*j,0,.4);return i.terrain(k,J)}))+i.d.trottoir,F=l?Wm(i,l,A,R,m):null,{baies:V,porte:z}=F?{baies:F,porte:null}:c.g==="eglise"?M_(i,R,m):__(i,R,N,m);if(c.g==="ancien"){for(let j of V)if(j.im=Ht[5],n)for(let[k,J,ie,re]of[[-.14,0,-.1,.14],[1,1.14,-.1,.14]])C.boite(t.pierre,j.u-j.w/2+(k<0?k:j.w),j.v+ie,j.u-j.w/2+(k<0?J:j.w+.14),j.v+j.h+re,0,.06,b,1.5,"fgd")}let X=l?.croupe,ee=X&&A<2?(c.e[A?0:1]-X.y)*X.d/(c.r-X.y):0,G=Math.max(v+.1,Math.min(L(0),L(C.L))),Z=n?[...V,...z?[z]:[]].filter(j=>j.v+j.h<(ee>0?X.y:G)-.05):[];if(X&&A===3){l.nus?.includes(3)||ra(g,C,0,v,C.L,X.y,[],h,{ech:2,bas:.8});continue}if(ee>0){let j=A?C.L:0,k=A?C.L-ee:ee,J=c.e[A?0:1];g.polygone([C.p(j,X.y),C.p(k,X.y),C.p(k,J)],[[j/2,X.y/2],[k/2,X.y/2],[k/2,J/2]],C.n,[A?[0,2,1]:[0,1,2]],h)}X&&X.av>0&&!A&&C.boite(g,-.35,v,.02,X.y-.45,-.4,0,h,2,"fg");let W=ee>0?X.y:G;if(ee>0&&ra(g,C,A?0:ee,W,A?C.L-ee:C.L,G,[],h,{ech:2}),ra(g,C,0,v,C.L,W,Z,h,{ech:u?1.7:2,bas:.8,fond:t.menuiserie,tableau:g}),T&&c.r>G+.05){let j=[[0,G],[C.L,G]];L(C.L)>G+.02&&j.push([C.L,L(C.L)]);let k=C.L*(Math.abs(L(C.L*c.f)-c.r)<.02?c.f:1-c.f);j.push([k,c.r]),L(0)>G+.02&&j.push([0,L(0)]),g.polygone(j.map(([J,ie])=>C.p(J,ie)),j.map(([J,ie])=>[J/(u?1.7:2),ie/(u?1.7:2)]),C.n,j.slice(2).map((J,ie)=>[0,ie+1,ie+2]),h)}for(let j of V)Z.includes(j)||C.image(t.menuiserie,j.u-j.w/2,j.v,j.u+j.w/2,j.v+j.h,.02,j.im,j.teinte);if(z&&!Z.includes(z)&&C.image(t.menuiserie,z.u-z.w/2,z.v,z.u+z.w/2,z.v+z.h,.02,z.im,z.teinte),n)for(let j of V)C.boite(t.uni,j.u-j.w/2-.05,j.v-.06,j.u+j.w/2+.05,j.v,0,.09,c.o?d:[196,190,178],1,"fgdh")}l&&jm(i,t,c,l,p,n);let _=Math.cos(c.a),w=Math.sin(c.a),M=(A,R,C)=>[c.c[0]+_*A-w*R,C,c.c[1]+w*A+_*R];if(S){let A=c.L/2+.12,R=c.l/2+.12;t.uni.quad(M(-A,R,c.r),M(A,R,c.r),M(A,-R,c.r),M(-A,-R,c.r),[0,1,0],[0,0,0,0],l?.plat?Wi(l.plat):[150,146,138]);for(let{p:C}of ks({...c,L:c.L+.2,l:c.l+.2}))C.boite(t.uni,0,c.r-.3,C.L,c.r+.06,-.05,.02,l?d:[206,200,188],1,"fh");continue}let E=A=>{let[R,,C]=M(A*(c.L/2+.45),(c.f-.5)*c.l,0);return m.some(L=>Hs(L,R,C))?.02:y_},D=-c.L/2-(l?.croupe?l.croupe.av:E(-1)),P=c.L/2+E(1),U=(c.f-.5)*c.l;for(let[A,R,C]of[[c.l/2,c.e[1],1],[-c.l/2,c.e[0],-1]]){if(l){T_(t,c,l,M,C,D,P,U,[_,w],o,d,f,h);continue}let L=Math.abs(A-U),T=(c.r-R)/Math.max(.1,L),N=A+C*Pl,F=R-T*Pl+.06,V=c.r+.06,z=Math.hypot(N-U,V-F),X=[-w*C*(V-F)/z,Math.abs(N-U)/z,_*C*(V-F)/z],ee=[0,0,(P-D)/2.6,z/2.6],G=C>0?D:P,Z=C>0?P:D;t.tuile.quad(M(G,N,F),M(Z,N,F),M(Z,U,V),M(G,U,V),X,ee,o,.92,1),t.uni.quad(M(G,N,F-.2),M(Z,N,F-.2),M(Z,N,F),M(G,N,F),[-w*C,0,_*C],[0,0,0,0],[222,210,190]);for(let[W,j]of[[D,-1],[P,1]]){let k=M(W,N,F-.2),J=M(W,U,V-.2),ie=M(W,U,V),re=M(W,N,F),de=j*C>0;t.uni.quad(de?k:J,de?J:k,de?ie:re,de?re:ie,[_*j,0,w*j],[0,0,0,0],[222,210,190])}if(t.uni.quad(M(Z,N,F-.2),M(G,N,F-.2),M(G,A,R-.14),M(Z,A,R-.14),[0,-1,0],[0,0,0,0],a,.6),!u&&L>3.4&&c.L<12){let W=(U+N)/2+C*.2,j=J=>V-Math.abs(J-U)*((V-F)/Math.abs(N-U))+.07,k=.42;t.uni.quad(M(-k*C,W+C*.5,j(W+C*.5)),M(k*C,W+C*.5,j(W+C*.5)),M(k*C,W-C*.5,j(W-C*.5)),M(-k*C,W-C*.5,j(W-C*.5)),X,[0,0,0,0],[66,80,94])}}}}var Qm=111320;function w_(i){let[e=0,t=0]=i.centre??[],n=Qm*Math.cos((i.origine?.[1]??t)*Math.PI/180);return(r,s)=>[(r-e)*n,-(s-t)*Qm]}var e0=(i,e)=>{let t=w_(e);return(i?.batiments??[]).flatMap(n=>(n.empreintes??[]).map(r=>r.flatMap(([s,o])=>t(s,o))))};var t0=["#e8e3d8","#d9d4c8","#e3d3bd","#cfcac0","#dcc7b0","#c9c4b8"],Il=["#5c3d27","#3f5243","#6b2d2a","#3a4a5b","#77573a"],pr={alsace:{enduits:["#efe0bd","#e8cda4","#f1e8d6","#dfae99","#ebc4ae","#cd8371","#e6d3a6","#d9ddc9","#cfd8d6","#f5efe1","#e7bf93","#d99f88","#eedccb","#c4cfba","#e6e0d3","#dfc198"],recents:t0,volets:["#47604a","#6d3b32","#5c6f7c","#7a5d42","#37546b","#8a8f7c","#a04a3a","#dedacb"],pierre:["#dfc2ae","#d3b2a1","#e4cfb8","#dccbb4"],tuiles:["#ffffff","#f0e6de","#ddd2cc","#f7e4d6","#cfc8c2"],portes:Il,coeur:!0,partVolets:.78,colombage:.42,fleurs:.4,enseignes:{bar:"Winstub"},pieces:{metal:"#2c4238",accent:"#a5402f",toile:"#f4ead6",mobilier:"#5b7a68",toiles:["#a33a34","#2f5a48","#c98b3a","#34507a"],fleurs:["#d4252f","#e8557a","#f4f0ea"]}},"alsace-claire":{enduits:["#f2ead8","#efe3c8","#f4efe3","#ecdcb8","#e9e4d6","#f0dfcb","#eadfc9","#efe6d2","#e8d3bd","#f1ecdf"],recents:["#efeae0","#e9e2d2","#e4dccb","#efe4cf","#ddd8cc"],volets:["#6b4a34","#47604a","#7a5d42","#6d3b32","#8a8f7c","#5c6f7c"],pierre:["#dccbb4","#d8c2ae","#e2d6c2"],tuiles:["#ecdccf","#e2cfc4","#d6c6bd","#f0dfd2"],portes:Il,coeur:!1,partVolets:.6,colombage:0,fleurs:.15,enseignes:{bar:"Winstub"},pieces:{metal:"#2c4238",accent:"#a5402f",toile:"#f4ead6",mobilier:"#5b7a68",toiles:["#a33a34","#2f5a48","#c98b3a","#34507a"],fleurs:["#d4252f","#e8557a","#f4f0ea"]}},"ile-de-france":{enduits:["#e9dfc8","#efe8d8","#e3d2b0","#dccaa6","#f3eee2","#ddd0b9","#d2c2a2","#e8dccb","#d9cfc0","#cdb893","#e6dcc6","#f0e6d0"],recents:["#efe9da","#d1d9d8","#e7d2b9","#c5c6ba","#e8d8c6","#c5b7a2","#dbb49b","#e7e8df"],volets:["#e6e3da","#cfd3d0","#b9c0bd","#8d9a94","#5f7268","#7c6a55","#a9b4b8","#ddd6c4"],pierre:["#e2d8c4","#d8ccb4","#e8dfcc","#cfc2a8"],tuiles:["#d8c4b4","#c9b3a4","#bba697","#e2cfbf","#ad9c90"],portes:Il,coeur:!1,partVolets:.6,colombage:0,fleurs:.15,enseignes:{},pieces:{metal:"#2f3a36",accent:"#2d6a5a",toile:"#f1ece0",mobilier:"#3f5a50",toiles:["#8c2f33","#28503f","#22324a","#b98a4a"],fleurs:["#c92f3c","#f4f0ea","#e58aa6"]}},paris:{enduits:["#e7dcc6","#ebe3d2","#e1d5bd","#ece6d8","#ddd2bf","#e6d9c0","#efe9dc","#e2dac9"],recents:["#e4ddcf","#d9d3c6","#cfcac0","#e8e2d4"],volets:["#d8d8d2","#c9cdca","#e2e0d8","#bfc5c4","#cfcabd"],pierre:["#ddd0b6","#d7c9ad","#e3d8c1","#d2c5ab"],tuiles:["#c4a48e","#b7988a","#cdb09a","#a98c7e"],portes:["#1f3d34","#23304a","#5a2324","#2c2a28","#3d2a1e","#274a47"],coeur:!1,partVolets:.55,colombage:0,fleurs:.2,enseignes:{},pieces:{metal:"#1f3a30",accent:"#1f4d3a",toile:"#f1ece0",mobilier:"#24483a",toiles:["#8c2f33","#28503f","#22324a","#b98a4a"],fleurs:["#c92f3c","#f4f0ea","#e58aa6"]}},neutre:{enduits:["#ece4d4","#e4d8c2","#f1ebdf","#dccfb8","#e8dccb","#d9d2c4","#e6d6bd","#efe6d6"],recents:t0,volets:["#8a8f7c","#7a5d42","#5c6f7c","#dedacb","#6f7a6c","#a9a294"],pierre:["#ddd2c0","#d3c7b3","#e4dac8"],tuiles:["#ecdccf","#ddcabd","#cbb9ad"],portes:Il,coeur:!1,partVolets:.6,colombage:0,fleurs:.2,enseignes:{},pieces:{metal:"#3a3f42",accent:"#2f6d8c",toile:"#f2efe6",mobilier:"#6b7478",toiles:["#a33a34","#2f5a48","#c98b3a","#34507a"],fleurs:["#d4252f","#e8557a","#f4f0ea"]}}};function A_(i){if(!Array.isArray(i)||!i.length||i.length>32)return;let e=[],t=(r,s,o)=>Number.isInteger(r)&&r>=s&&r<=o,n=r=>typeof r=="string"&&Gh.test(r);for(let r of i){if(!r||!t(r.arete,0,500)||!t(r.etages,1,7)||!t(r.travees,1,20)||![r.debut,r.fin,r.avance].every(Number.isFinite)||r.debut<0||r.fin>1||r.fin-r.debut<.1||r.avance<0||r.avance>.35||!t(r.premier,0,r.etages)||r.devanture!==void 0&&!n(r.devanture)||r.banne!==void 0&&(!r.devanture||!n(r.banne))||r.egout!==void 0&&(!Number.isFinite(r.egout)||r.egout<3||r.egout>30)||!n(r.mur)||r.volets!==null&&!n(r.volets)||(r.bois===null?r.dessin!=="sans":!n(r.bois)||!r.premier||!["croix","potelets","losanges","\xE9charpes"].includes(r.dessin))||!["maison","halle","douane","galerie"].includes(r.genre)||!["pignon","long pan","croupe"].includes(r.toit)||!Array.isArray(r.lucarnes)||r.lucarnes.length>4||!r.lucarnes.every(v=>t(v,1,8))||e.some(v=>v.arete===r.arete&&v.debut<r.fin&&v.fin>r.debut))return;let{arete:s,debut:o,fin:a,etages:c,travees:l,mur:u,bois:h,volets:d,avance:f,premier:g,dessin:b,toit:p,lucarnes:m,genre:x}=r;e.push({devanture:r.devanture,banne:r.banne,egout:r.egout,arete:s,debut:o,fin:a,etages:c,travees:l,mur:u,bois:h,volets:d,avance:f,premier:g,dessin:b,toit:p,lucarnes:m,genre:x,fleurs:r.fleurs===!0,balcon:r.balcon===!0})}return e}var Gh=/^#[\da-f]{6}$/i;function aa(i,e,t){let n=(Math.imul(Math.round(i*10),73856093)^Math.imul(Math.round(e*10),19349663))>>>0;for(let r=0;r<t.length;r++)n=Math.imul(n^t.charCodeAt(r),16777619)>>>0;return n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296}function n0(i,e,t){let n=i.devantures.reduce((s,o)=>s+o.part,0),r=e*n;for(let s of i.devantures){if(r<s.part)return s.couleurs[Math.floor(t*s.couleurs.length)];r-=s.part}return i.devantures.at(-1)?.couleurs[0]??"#e9e4d8"}function Wh(i){let e=i;if(!e||typeof e!="object"||!Gh.test(String(e.g)))return;let t={g:e.g,e:[0,1,2].includes(e.e)?e.e:0};for(let n of["s","h","b","r"])Gh.test(String(e[n]))&&(t[n]=e[n]);for(let n of["t","a","k","o","c","f"])e[n]===1&&(t[n]=1);return e.a===2&&(t.a=2),e.pans&&(t.pans=A_(e.pans)),(e.j===0||e.j===1)&&(t.j=e.j),[0,1,2,3].includes(e.m)&&(t.m=e.m),t}var i0={schema:"zone3d.lieu-velo.v1",id:"essai",nom:"Essai",titre:"Essai",accroche:"",description:"",centre:{nom:"",lon:0,lat:0},rayon:{jouable:300,detail:368,lointain:900},donnees:{ign:"",osm:""},palette:"neutre",accueil:null,depart:"",lieux:[],monuments:[],remplace:[],parties:0,cloches:null,decor:{bandes:[],bacs:[]},boucle:{},habillage:[]};var Xh=[196,194,188];function Ll(i,e){let t=i.m.length,n=i.p,r=[],s=[];for(let a=0;a<t;a++){let c=(a+t-1)%t,l=(a+1)%t,u=n[2*a]-n[2*c],h=n[2*a+1]-n[2*c+1],d=n[2*l]-n[2*a],f=n[2*l+1]-n[2*a+1],g=Math.hypot(u,h),b=s[a]=Math.hypot(d,f),p=u*f-h*d,m=g*b+u*d+h*f,x=i.m[c][0]<0||i.m[a][0]<0||g<.05||b<.05,v=p>0&&(e?.has(c)||e?.has(a)||p>2*m);r.push(x||v||m<=0?null:-p/m)}let o=.1;for(let a=0;a<t;a++){let c=Math.max(0,r[a]??0)+Math.max(0,r[(a+1)%t]??0);c>0&&(o=Math.min(o,.95*s[a]/Math.max(1,c)))}return{biais:r,d:o,P:n}}function Dl(i,e,t,n,r,s=r,o=!1){let{biais:a,d:c}=n,l=a[(s+1)%a.length],u=a[r],h=(l??0)*c,d=e.L-(u??0)*c,f=t-.08,g=o?1:2;e.boite(i,o?0:h,f,o?e.L:d,t,0,c,Xh,g,"f"+(l===null?"g":"")+(u===null?"d":""));let b=[0,0,e.L/g,c/g];i.quad(e.p(h,t,c),e.p(d,t,c),e.p(e.L,t),e.p(0,t),[0,1,0],b,Xh),i.quad(e.p(0,f),e.p(e.L,f),e.p(d,f,c),e.p(h,f,c),[0,-1,0],b,Xh,.6)}xt();xt();var $r=new WeakMap;function $h(i,e,t){let n=i.p,r=(_,w)=>new Be(n[_*2],n[_*2+1],n[w*2],n[w*2+1],t),s=(_,w,M)=>{let[E,D,P]=_.map(A=>new Y(...A)),U=D.sub(E).cross(P.sub(E)).normalize();U.y<0&&(U.negate(),_.reverse(),w.reverse()),e.tuile.polygone(_,w,[U.x,U.y,U.z],_.length===3?[[0,1,2]]:[[0,1,2],[0,2,3]],M)};if(i.id==="batiment.15896632"&&n.length===10){let _=(w,M,E,D)=>[n[w*2]*(1-E)+n[M*2]*E,t+D,n[w*2+1]*(1-E)+n[M*2+1]*E];for(let w=0;w<6;w++){let M=w/6,E=(w+1)/6,D=w%2?2.92:.08,P=3-D,U=_(4,3,M,D),A=_(1,2,M,D),R=_(1,2,E,P),C=_(4,3,E,P);s([U,A,R,C],[[0,0],[22,0],[22,3],[0,3]],[191,173,157]);let L=F=>[F[0],F[1]-.12,F[2]],T=new Y(...A).sub(new Y(...U)).cross(new Y(...C).sub(new Y(...U))).normalize(),N=[T.x,T.y,T.z];e.uni.quad(L(U),L(A),L(R),L(C),N,[0,0,1,1],[93,65,57]);for(let[F,V]of[[U,C],[R,A]]){let z=new Be(F[0],F[2],V[0],V[2],0);e.pierre.quad(L(F),L(V),V,F,z.n,[0,0,4,.1],[160,119,99])}}e.pierre.polygone([_(0,0,0,.08),_(4,4,0,.08),_(1,1,0,.08)],[[0,0],[2,1],[16,0]],[0,1,0],[[0,1,2]],[148,122,104]);for(let w=1;w<6;w++){let M=w%2?2.92:.08,E=_(4,3,w/6,M),D=_(1,2,w/6,M),P=new Be(E[0],E[2],D[0],D[2],t+M);P.boite(e.uni,0,-.045,P.L,.088,-.079,.079,w%2?[126,88,73]:[87,85,81])}for(let w of[r(4,3),r(2,1)]){w.boite(e.pierre,0,-.17,w.L,.103,-.022,.19,[182,143,122],1.7);for(let M=0;M<3;M++){let E=w.L*M/3,D=w.L*(M+1)/3,P=(E+D)/2;e.pierre.polygone([w.p(E,.08),w.p(D,.08),w.p(P,2.92)],[[0,0],[6,0],[3,1.5]],w.n,[[0,1,2]],[184,106,82]),w.boite(e.uni,P-1.6,0,P+1.6,1.12,0,.1,[92,53,49]);for(let U=-2;U<=2;U++)w.plat(e.uni,P+U*.56-.23,.07,P+U*.56+.23,1,.12,[57,63,64],1)}}return!0}if(i.id!=="batiment.26221729"||n.length<28)return!1;let o=r(13,12),a=o.L,c=10.72,l=7.7,u=-.69,h=a+.76,d=-16.6,f=.79,g=o.p(u,-.09,f),b=o.p(h,-.09,f),p=o.p(h,-.09,d),m=o.p(u,-.09,d),x=[99,71,47];o.boite(e.uni,u,-.36,h,-.09,d,f,x),e.uni.quad(o.p(h,-.36,d),o.p(u,-.36,d),m,p,[-o.nx,0,-o.nz],[0,0,1,1],x);for(let _=.17;_<a;_+=.93)o.boite(e.uni,_-.07,-.52,_+.07,-.34,0,.68,[81,58,43]);let v=o.p(5.3,c,-l),y=o.p(a-5.3,c,-l),S=[252,251,242];for(let[_,w,M,E]of[[g,b,y,v],[p,m,v,y]])s([_,w,M,E],[[512,0],[528,0],[525.3,6.4],[514.7,6.4]],S);for(let[_,w,M]of[[b,p,y],[m,g,v]])s([_,w,M],[[512,0],[519.7,0],[515.85,5.7]],S);o.boite(e.uni,5.17,c-.08,a-5.17,c+.13,-l-.1,-l+.1,[99,82,45]);for(let _ of[5.3,a-5.3])o.boite(e.uni,_-.06,c,_+.06,c+1.35,-l-.06,-l+.06,[179,142,67]);return!0}function jh(i){i.customProgramCacheKey=()=>"ecailles-alsace",i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      #ifdef USE_MAP
        vec2 t=vMapUv*vec2(11.,12.);
        float net=1.-smoothstep(.3,1.5,max(fwidth(t.x),fwidth(t.y)));
        float rang=floor(t.y);
        t.x+=.5*mod(rang,2.);
        vec2 f=fract(t);
        float bord=.23*pow(abs(f.x-.5)*2.,2.);
        if (f.y<bord) {t.y-=1.;t.x+=.5;}
        float nu=fract(52.982*fract(dot(floor(t),vec2(.06711,.005837))));
        float joint=min(min(f.x,1.-f.x),abs(f.y-bord));
        // Argile cuite, reprises par petites nappes et lichen aux joints.
        vec2 q=vMapUv;
        float patine=.5+.24*sin(4.1*q.x+sin(7.*q.y))+.18*sin(5.7*q.y+2.7*q.x)+.08*sin(29.*q.x-11.*q.y);
        float mousse=smoothstep(.63,.98,patine+net*(nu-.6)*.28);
        float reprise=smoothstep(.87,.99,nu)*net;
        vec3 brun=mix(vec3(.39,.55,.72),vec3(.69,.77,.81),patine);
        diffuseColor.rgb*=mix(brun,vec3(.92,.93,.97),reprise);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.056,.046,.017),mousse*.63);
        diffuseColor.rgb*=mix(1.,(.73+.45*nu)*(.48+.52*smoothstep(.0,.105,joint)),net);
        if(vMapUv.x>400.){
          vec2 uv=vec2(vMapUv.x-512.,vMapUv.y)*vec2(2.2,2.4);
          float maille=abs(fract(.5*(uv.x+uv.y))-.5)+abs(fract(.5*(uv.x-uv.y))-.5);
          vec3 email=maille<.17 ? vec3(.33,.145,.05) : maille<.36 ? vec3(.12,.18,.072) : maille<.49 ? vec3(.76,.54,.205) : vec3(.21,.105,.052);
          diffuseColor.rgb=mix(vec3(.29,.215,.105),email,1.-smoothstep(.12,.55,length(fwidth(uv))))*(.83+.24*nu*net);
        }
      #endif`)}}function r0(i,e,t,n,r){if(i.id!=="batiment.26221230"||i.p.length!==16)return!1;let s=n.filter(c=>c.arete===0&&c.egout);if(s.length!==2)return!1;let o=new Be(i.p[2],i.p[3],i.p[0],i.p[1],t),a=t-i.h;for(let c of s){let l=c.egout,u=14.1-l,h=c.debut===0?7.3:6.25,d=c.debut===0?11.6:10.1,f=o.p(c.debut*o.L,0),g=o.p(c.fin*o.L,0),b=new Be(f[0],f[2],g[0],g[2],a+l),p=b.L,m=u/h,x=c.debut===0?[172,149,136]:[200,180,161],v=b.p(-.02,-.12,.35),y=b.p(p+.02,-.12,.35),S=b.p(p+.02,u,-h),_=b.p(-.02,u,-h),w=b.p(-.02,i.h-l,-d),M=b.p(p+.02,i.h-l,-d),E=D=>{let P=1/Math.hypot(1,D);return[b.nx*D*P,P,b.nz*D*P]};e.tuile.quad(v,y,S,_,E(m),[0,0,p/2.6,Math.hypot(h,u)/2.6],x),e.tuile.quad(_,S,M,w,E((i.h-14.1)/(d-h)),[0,0,p/2.6,2.4],x),b.boite(e.uni,0,-.17,p,0,.14,.38,[76,63,52]);for(let D of[0,p]){let P=[b.p(D,-.1),b.p(D,u,-h),b.p(D,i.h-l,-d),b.p(D,-.1,-d)];D===p&&P.reverse(),e.crepi.polygone(P,[[0,0],[1,1],[1,.5],[1,0]],D===0?b.g:b.dr,[[0,1,2],[0,2,3]],[221,200,170])}for(let[D,P]of c.lucarnes.entries())r(b,m,u,P,.91+D*2.35/m)}return!0}function s0(i,e,t,n,r){function s(c){let[l,,u]=i.p(c,0,-t);for(let[h,d,f]of r){let[g,b,p]=[n[h],n[d],n[f]],m=b[0]-g[0],x=b[2]-g[2],v=p[0]-g[0],y=p[2]-g[2],S=m*y-x*v;if(Math.abs(S)<1e-5)continue;let _=((l-g[0])*y-(u-g[2])*v)/S,w=(m*(u-g[2])-x*(l-g[0]))/S;if(_>=0&&w>=0&&_+w<=1)return g[1]+_*(b[1]-g[1])+w*(p[1]-g[1])}}let o=s(e-.55),a=s(e+.55);if(!(o===void 0||a===void 0||Math.abs(o-a)>.45))return Math.min(o,a)}var vt=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],h0=Object.fromEntries(Object.entries(pr).map(([i,e])=>[i,{...e,enduits:e.enduits.map(vt),recents:e.recents.map(vt),volets:e.volets.map(vt),pierre:e.pierre.map(vt),tuiles:e.tuiles.map(vt),portes:e.portes.map(vt)}])),qh=i=>h0[i.lieu.palette],Gs=[126,132,136],o0=[98,66,44],_n=[54,59,61],gn=(i,e)=>i[Math.min(i.length-1,Math.floor(e*i.length))];function Fl(i,e){let t=(Math.imul(Math.round(i*100),73856093)^Math.imul(Math.round(e*100),19349663))>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function a0(i,e,t,n,r,s,o,a,c,l,u,h){e.plat(i.crepi,0,t,e.L,n,0,c,2,u,1,l);let d=0;for(let f of o)e.plat(i.crepi,d,n,f-a/2,r,0,c,2,1,1,l),d=f+a/2;e.plat(i.crepi,d,n,e.L,r,0,c,2,1,1,l),e.plat(i.crepi,0,r,e.L,s,0,c,2,1,h,l)}function Zh(i,e,t,n,r,s,o,a){let c=[0,0,.2,.8];i.quad(e.p(t,n,0),e.p(t,n,-o),e.p(t,s,-o),e.p(t,s,0),e.dr,c,a,.72),i.quad(e.p(r,n,-o),e.p(r,n,0),e.p(r,s,0),e.p(r,s,-o),e.g,c,a,.72),i.quad(e.p(t,n,0),e.p(r,n,0),e.p(r,n,-o),e.p(t,n,-o),[0,1,0],c,a,.95),i.quad(e.p(t,s,-o),e.p(r,s,-o),e.p(r,s,0),e.p(t,s,0),[0,-1,0],c,a,.45)}function R_(i,e,t,n,r,s){e.boite(i.uni,t,r,n,r+.17,.05,.25,[112,78,56]);let o=s()<.6?[[206,44,52],[226,74,88]]:[[228,120,160],[240,236,230]],a=Math.round((n-t)/.16);for(let c=0;c<a;c++){let l=t+.08+c*(n-t-.16)/Math.max(1,a-1),u=.1+s()*.05,h=r+.2+s()*.1,d=.15+(s()-.5)*.08;e.boite(i.uni,l-u,r+.12,l+u,h,d-u,d+u,[66,98,50],1,"fgdh"),e.boite(i.uni,l-u*.7,h-.02,l+u*.7,h+.1,d-u*.5,d+u*.85,gn(o,s()),1,"fgdh")}}function ca(i,e,t,n,r,s,o){let[a,,c]=e.p(n,r,s);return!((i.d.complement||i.remplaces.size||i.commerces.length)&&Un(i,a,c,4+(t.startsWith("vitrine-")?1.2:.5)*o))}function jr(i,e,t,n,r,s,o,a){let[c,l,u]=e.p(n,r,s);ca(i,e,t,n,r,s,o[0])&&i.poses.push({piece:t,x:c,y:l,z:u,cap:Math.atan2(e.nx,-e.nz),echelle:o,teinte:a,invente:!0})}function c0(i,e,t,n,r,s,o,a,c,l,u){let h=n-s/2,d=n+s/2,f=r+o,g=.13;Zh(e.pierre,t,h,r,d,f,.17,a.gr\u00E8s);let b=c()<.7?a.fenetre:Math.floor(c()*8);if(t.image(e.menuiserie,h,r,d,f,-.15,Ht[b]),a.colombage||(t.boite(e.pierre,h-g,r,h,f,0,.035,a.gr\u00E8s,1.5,"fg"),t.boite(e.pierre,d,r,d+g,f,0,.035,a.gr\u00E8s,1.5,"fd"),t.boite(e.pierre,h-g,f,d+g,f+.17,0,.05,a.gr\u00E8s,1.5)),t.boite(e.pierre,h-g,r-.1,d+g,r,0,.12,a.gr\u00E8s,1.5),a.avecVolets&&l>s*2+.24){let p=Xr[a.voletType],m=s/2;if(c()<.05)t.image(e.menuiserie,h,r,n,f,-.03,p,a.volet),t.image(e.menuiserie,n,r,d,f,-.03,[p[2],p[1],p[0],p[3]],a.volet);else for(let[x,v,y]of[[h-m-.02,h-.02,0],[d+.02,d+m+.02,1]]){t.image(e.menuiserie,x,r,v,f,.08,y?[p[2],p[1],p[0],p[3]]:p,a.volet);let S=[ut[0],ut[1],ut[2],ut[3]];e.menuiserie.quad(t.p(x,r,.036),t.p(x,r,.08),t.p(x,f,.08),t.p(x,f,.036),t.g,S,a.volet,.7),e.menuiserie.quad(t.p(v,r,.08),t.p(v,r,.036),t.p(v,f,.036),t.p(v,f,.08),t.dr,S,a.volet,.7),e.menuiserie.quad(t.p(x,f,.08),t.p(v,f,.08),t.p(v,f,.036),t.p(x,f,.036),[0,1,0],S,a.volet,.9)}}if(u&&i.garni){let p=c()<.6?0:c()<.5?1:2,m=Math.round((d-h)/.16)*4-(p?1:0);for(let x=0;x<m;x++)c();jr(i,t,"jardiniere-geraniums",n,r,.03,[s/.95,1,1],p)}else u&&R_(e,t,h,d,r,c)}function C_(i,e,t,n){if(i<n+.7)return[];let r=Math.max(1,Math.floor((i-t*2+e*.35)/e)),s=i/r;return Array.from({length:r},(o,a)=>s*(a+.5))}function P_(i,e,t,n,r,s,o,a=[]){let c=t.L,l=.32,u=c-.32,h=.2,d=.38,f=2.72,g=Al(r),b=g>=0?ia[g]:gn(ia,o());t.plat(e.pierre,0,-1.2,l,f,0,s.gr\u00E8s,3,.7,1),t.plat(e.pierre,u,-1.2,c,f,0,s.gr\u00E8s,3,.7,1),t.plat(e.pierre,l,-1.2,u,.02,0,s.gr\u00E8s,3,.7,.85),t.plat(e.crepi,0,f,c,n,0,s.mur,2),Zh(e.pierre,t,l,.02,u,f,h,s.gr\u00E8s);let p=u-l,m=p>2.2?1.05:0,x=o()<.5,v=l+(m&&x?m:0),y=u-(m&&!x?m:0);m&&t.image(e.menuiserie,x?l:u-m,0,x?l+m:u,f,-h+.01,Sl);let S=Math.max(1,Math.round((y-v)/2.5)),_=(y-v)/S,w={bakery:1,pastry:1,chocolate:1,confectionery:1,books:2,restaurant:3,cafe:3,bar:3,florist:4,gift:4,clothes:0,shoes:0}[r]??(o()<.5?5:Math.floor(o()*6)),M=i.garni&&w===1&&!Ws(r)?5:w,E=new Set(i.garni?a.filter(A=>Ws(A.genre)).map(A=>Math.min(S-1,Math.max(0,Math.floor((A.u-v)/_)))).filter(A=>ca(i,t,"vitrine-boulangerie",v+(A+.5)*_,d,-h+.02,_/2.4)):[]),D=l-.05,P=A=>{A>D&&t.boite(e.uni,D,-.3,A,f+.05,-h-.03,-h-.02,[58,50,44],1,"f")};for(let A of[...E].sort((R,C)=>R-C))P(v+A*_),D=v+(A+1)*_,jr(i,t,"vitrine-boulangerie",v+(A+.5)*_,d,-h+.02,[_/2.4,(f-d)/2.34,1]);P(u+.05),t.boite(e.pierre,v,0,y,d,-h-.01,-h+.06,s.gr\u00E8s,3,"fh");for(let A=0;A<S;A++)E.has(A)||t.image(e.menuiserie,v+A*_,d,v+(A+1)*_,f,-h+.02,Vs[S>2&&A%3===2?5:M]);t.boite(e.uni,.12,f+.06,c-.12,f+.62,0,.11,b),t.boite(e.pierre,.05,f+.62,c-.05,f+.72,0,.2,s.gr\u00E8s,1.5);let U=wl(r);if(U){let A=Math.min(c-.5,3.1),R=Math.min(.46,A*.15);A>1.4&&t.image(e.menuiserie,c/2-A/2,f+.34-R/2,c/2+A/2,f+.34+R/2,.115,U)}if(["bakery","pastry","cafe","restaurant","florist","books"].includes(r)?o()<.75:o()<.22){let A=gn(El,o()),R=t.p(l,f+.02,.12),C=t.p(u,f+.02,.12),L=t.p(u,f-.42,1.25),T=t.p(l,f-.42,1.25),N=Math.max(1,Math.round(p/2.2)),F=[t.nx*.4,.916,t.nz*.4],V=[-F[0],-F[1],-F[2]];for(let z=0;z<N;z++){let X=z/N,ee=(z+1)/N,G=(Z,W,j)=>[Z[0]+(W[0]-Z[0])*j,Z[1]+(W[1]-Z[1])*j,Z[2]+(W[2]-Z[2])*j];e.menuiserie.quad(G(T,L,X),G(T,L,ee),G(R,C,ee),G(R,C,X),F,A,kt),e.menuiserie.quad(G(R,C,X),G(R,C,ee),G(T,L,ee),G(T,L,X),V,A,kt,.55),t.image(e.menuiserie,l+X*p,f-.62,l+ee*p,f-.42,1.25,[A[0],A[1],A[2],A[1]+.02]),e.menuiserie.quad(t.p(l+ee*p,f-.62,1.24),t.p(l+X*p,f-.62,1.24),t.p(l+X*p,f-.42,1.24),t.p(l+ee*p,f-.42,1.24),[-t.nx,0,-t.nz],A,kt,.6)}}}function f0(i,e,t,n,r,s,o,a,c){let h=(g,b,p,m)=>e.boite(i.uni,g,b,p,m,0,.035,o0);h(0,t,e.L,t+.2),h(0,n-.16,e.L,n);let d=new Set([0,e.L-.17]);for(let g of r)d.add(g-s/2-.17),d.add(g+s/2);let f=[...d].sort((g,b)=>g-b);for(let g of f)h(Math.max(0,g),t+.2,Math.min(e.L,g+.17),n-.16);for(let g of r)h(g-s/2,o-.16,g+s/2,o),h(g-s/2,a,g+s/2,a+.14);for(let g=0;g+1<f.length;g++){let b=f[g]+.17,p=f[g+1],m=p-b;if(m<.35||r.some(P=>P>b&&P<p))continue;let x=c()<.5,v=t+.2,y=n-.16,S=Math.min(.2,m*.45),_=x?[[b,v],[b+S,v],[p,y],[p-S,y]]:[[p-S,v],[p,v],[b+S,y],[b,y]],[w,M,E,D]=_.map(([P,U])=>e.p(P,U,.035));i.uni.quad(w,M,E,D,e.n,ut,o0)}}function I_(i,e,t,n,r,s,o,a,c=0,l){if(i.lieu.id==="colmar"&&$h(t,e,n))return;let[u,h]=i.lieu.style?.jeu.lucarnes??[.62,2.9],d=t.tm==="ardoise"?e.ardoise:e.tuile,f=t.tm==="ardoise"?kt:gn(qh(i).tuiles,r()),g=t.p,b=g.length/2,p=t.tm==="ardoise"?3:2.6;if(l&&r0(t,e,n,l,(y,S,_,w,M)=>{o&&Yh(e,y,S,_,d,f,s,r,p,w,M)}))return;let m=null,x=new Map;for(let y of t.t??[]){let S=y[0],_=[];for(let G=1;G<y.length;G+=3)_.push([y[G],y[G+2],y[G+1]]);if(_.length<3)continue;if(l&&["batiment.26221782","batiment.26221783","batiment.26221786","batiment.26221788"].includes(t.id??""))for(let G of l)for(let Z of[G.arete,(G.arete+1)%b])for(let[W,j]of _.entries())j[1]<2.25&&Math.hypot(j[0]-g[2*Z],j[2]-g[2*Z+1])<.04&&(_[W]=[j[0],0,j[2]]);let w=0,M=0,E=0;for(let G=0;G<_.length;G++){let Z=_[G],W=_[(G+1)%_.length];w+=(Z[1]-W[1])*(Z[2]+W[2]),M+=(Z[2]-W[2])*(Z[0]+W[0]),E+=(Z[0]-W[0])*(Z[1]+W[1])}let D=Math.hypot(w,M,E)||1,P=M<0?-1:1,U=[w*P/D,M*P/D,E*P/D],A=Math.hypot(U[0],U[2])<.02,R=A?1:U[0]/Math.hypot(U[0],U[2]),C=A?0:U[2]/Math.hypot(U[0],U[2]),L=A?0:Math.hypot(U[0],U[2])/U[1],T=c||.34,N=T*(c?Math.min(L,.5):L),F=_.map(G=>{let Z=G[1]<.02&&!A,W=[G[0]+(Z?R*T:0),n+G[1]-(Z?N:0)+.06,G[2]+(Z?C*T:0)];return(!m||G[1]>m[1]-n)&&(m=[G[0],G[1]+n,G[2]]),W}),V=F.map(G=>{let Z=G[0]*C-G[2]*R,W=A?G[2]:(G[1]-n)/Math.max(.05,Math.hypot(U[0],U[2]));return[Z/p,W/p]}),z=_.map(G=>new ze(G[0],G[2])),X=_.length===3?[[0,1,2]]:ln.triangulateShape(z,[]),ee=G=>{let Z=z[G[0]],W=z[G[1]],j=z[G[2]];return(W.x-Z.x)*(j.y-Z.y)-(W.y-Z.y)*(j.x-Z.x)};if(X=X.map(G=>ee(G)>0?[G[0],G[2],G[1]]:G),d.polygone(F,V,U,X,f,F.map(G=>.82+Math.min(.2,(G[1]-n)*.05))),l&&!A){let G=F.map(([W,j,k])=>[W,j-.16,k]),Z=[98,70,53];e.uni.polygone(G,V,[-U[0],-U[1],-U[2]],X.map(([W,j,k])=>[W,k,j]),Z);for(let W=0;W<_.length;W++){let j=(W+1)%_.length;if(_[W][1]>.02&&_[j][1]>.02)continue;let[k,J]=M>0?[W,j]:[j,W],ie=F[J][0]-F[k][0],re=F[J][2]-F[k][2],de=Math.hypot(ie,re);de>.01&&e.uni.quad(G[k],G[J],F[J],F[k],[-re/de,0,ie/de],[0,0,1,1],Z)}}for(let G of _)if(!(G[1]<.05))for(let Z=0;Z<b;Z++){let W=g[Z*2],j=g[Z*2+1],k=(Z+1)%b,J=g[k*2],ie=g[k*2+1],re=Math.hypot(J-W,ie-j),de=((G[0]-W)*(J-W)+(G[2]-j)*(ie-j))/(re*re);if(de>-.01&&de<1.01&&Math.abs((G[0]-W)*(ie-j)-(G[2]-j)*(J-W))/re<.04){let ce=x.get(Z)??[];ce.some(be=>Math.hypot(be[0]-G[0],be[2]-G[2])<.05)||ce.push([G[0],G[1],G[2]]),x.set(Z,ce)}}if(o&&S>=0&&a?.get(S)!==!1&&t.m[S]?.[1]===1&&L>u){let G=(S+1)%b,Z=new Be(g[G*2],g[G*2+1],g[S*2],g[S*2+1],n),W=Math.max(..._.map(k=>k[1])),j=l?.filter(k=>k.arete===S);if(j?.length)for(let k of j)for(let[J,ie]of k.lucarnes.entries()){let re=Z.p(k.debut*Z.L,0),de=Z.p(k.fin*Z.L,0),ce=new Be(re[0],re[2],de[0],de[2],n),be=.82+J*2.17/L,xe=Math.min(ie,Math.floor(ce.L/1.53));for(let ye=0;ye<xe;ye++){let Ce=ce.L*(ye+.5)/xe,$=s0(ce,Ce,be,F,X);if($===void 0)continue;let se=$-be*L,oe=ce.p(Ce-.76,0),me=ce.p(Ce+.76,0);Yh(e,new Be(oe[0],oe[2],me[0],me[2],se),L,n+W-se,d,f,s,r,p,1,be)}}else Z.L>4.5&&W>h&&Yh(e,Z,L,W,d,f,s,r,p)}}for(let[y,S]of x){let _=(y+1)%b,w=[g[_*2],0,g[_*2+1]],M=[g[y*2],0,g[y*2+1]],E=new Be(w[0],w[2],M[0],M[2],n),D=T=>(T[0]-w[0])*E.ux+(T[2]-w[2])*E.uz,P=S.sort((T,N)=>D(T)-D(N)),U=[[0,0],...P.map(T=>[D(T),T[1]]),[E.L,0]],A=ln.triangulateShape(U.map(T=>new ze(T[0],T[1])),[]).map(T=>{let[N,F,V]=T.map(z=>U[z]);return(F[0]-N[0])*(V[1]-N[1])-(F[1]-N[1])*(V[0]-N[0])<0?[T[0],T[2],T[1]]:T});e.crepi.polygone(U.map(T=>E.p(T[0],T[1])),U.map(T=>[T[0]/2,T[1]/2]),E.n,A,s.mur);let R=Math.max(...U.map(T=>T[1]));if(i.lieu.id==="colmar"&&t.id==="batiment.26221238"&&y===1)for(let T=1;T<U.length;T++){let[N,F]=U[T-1],[V,z]=U[T],X=(ee,G,Z,W,j=1,k=1)=>e.uni.quad(E.p(N,F-ee,Z),E.p(V,z-ee,Z),E.p(V,z-G,Z),E.p(N,F-G,Z),E.n,[0,0,1,1],W,j,k);X(.56,.14,.012,s.mur,.95,.61),X(.19,.04,.063,[123,101,83]),X(.06,-.035,.081,Gs),e.uni.quad(E.p(N,F+.035,.081),E.p(V,z+.035,.081),E.p(V,z+.035,-.08),E.p(N,F+.035,-.08),[0,1,0],[0,0,1,1],Gs)}if(i.lieu.id==="colmar"&&t.id==="batiment.26221807"&&(y===2||y===3)){let T=y===2?[{u:2.86,v:2.83,w:.73,h:.98}]:[{u:4.08,v:2.83,w:.62,h:.98}];for(let N of T)E.image(e.menuiserie,N.u-N.w/2,N.v,N.u+N.w/2,N.v+N.h,.015,Ht[s.fenetre]);kh(e.uni,E,U,0,T,{bois:[81,57,50],e:.128,d:.092,etage:2.1,entraxe:1.26,m:1});continue}let C=l?.find(T=>T.arete===y&&T.toit==="pignon"),L=C?.bois?["croix","potelets","losanges","\xE9charpes"].indexOf(C.dessin):s.motif;if(L!==void 0&&R>1.4&&(t.m[y]?.[0]===0||C?.bois)){let T=U[0][1]<=.01&&U[1][0]<.02?U.slice(1):U,N=T.at(-1)[1]<=.01&&T.at(-2)[0]>E.L-.02?T.slice(0,-1):T,F=o?Gm(N,2.45,.17):[];for(let V of F)E.image(e.menuiserie,V.u-V.w/2,V.v,V.u+V.w/2,V.v+V.h,.015,Ht[s.fenetre]);kh(e.uni,E,N,0,F,{bois:C?.bois?vt(C.bois):s.bois,m:L});continue}if(o&&a?.get(y)!==!1&&t.m[y]?.[1]===1&&R>2.6&&E.L>4){let T=U.find(N=>N[1]===R);R>4?(L_(e,E,T[0],.9,.95,1.35,s),R>5.6&&E.image(e.menuiserie,T[0]-.35,R-1.9,T[0]+.35,R-1.2,.02,Fh)):E.image(e.menuiserie,T[0]-.4,.7,T[0]+.4,1.5,.02,Fh),s.colombage&&f0(e,E,-.1,.35,[],1,0,0,r)}}let v=m;if(v&&t.t&&r()<.8){let y=r()*6,S=new Be(v[0]-Math.cos(y)*.35,v[2]-Math.sin(y)*.35,v[0]+Math.cos(y)*.35,v[2]+Math.sin(y)*.35,v[1]-.9);S.boite(e.uni,0,0,.75,1.9,-.25,.25,[150,98,78]),i.lieu.id==="colmar"?e.uni.quad(S.p(.75,0,-.25),S.p(0,0,-.25),S.p(0,1.9,-.25),S.p(.75,1.9,-.25),[-S.nx,0,-S.nz],[0,0,1,1],[150,98,78]):S.boite(e.uni,0,0,.75,1.9,.25,-.25,[150,98,78],1,"f"),S.boite(e.uni,-.06,1.9,.81,2,-.31,.31,[120,112,104]),$r.get(i.d.batiments)?.push(S.p(.2,2.35));for(let _ of[.2,.55])S.boite(e.uni,_-.09,2,_+.09,2.35,-.09,.09,[168,92,66])}}function L_(i,e,t,n,r,s,o){e.image(i.menuiserie,t-r/2,n,t+r/2,n+s,.02,Ht[o.fenetre]),e.boite(i.pierre,t-r/2-.12,n-.1,t+r/2+.12,n,0,.1,o.gr\u00E8s,1.5),e.boite(i.pierre,t-r/2-.12,n,t-r/2,n+s,0,.05,o.gr\u00E8s,1.5),e.boite(i.pierre,t+r/2,n,t+r/2+.12,n+s,0,.05,o.gr\u00E8s,1.5),e.boite(i.pierre,t-r/2-.12,n+s,t+r/2+.12,n+s+.14,0,.07,o.gr\u00E8s,1.5)}function Yh(i,e,t,n,r,s,o,a,c,l,u=.75){let h=l??Math.max(1,Math.min(6,Math.floor(e.L/(3.1+a()*.9)))),d=1.12,f=1.35,g=u*t,b=-Math.min((g+f)/t,n/t),p=.55;for(let m=0;m<h;m++){let x=e.L*(m+.5)/h,v=x-d/2,y=x+d/2,S=-u,_=.14;if(g+f>n-.2)return;e.image(i.menuiserie,v+.1,g+.08,y-.1,g+f,S+.02,Fm),e.boite(i.uni,v,g-.1,v+.1,g+f,S-.02,S+.05,[226,218,200]),e.boite(i.uni,y-.1,g-.1,y,g+f,S-.02,S+.05,[226,218,200]),e.boite(i.uni,v,g-.05,y,g+.08,S-.02,S+.08,[226,218,200]);let w=[0,0,.4,.45];r.quadOuTriangle(e.p(v,g+f,b),e.p(v,g,S),e.p(v,g+f,S),e.p(v,g+f,b),e.g,w,s,.8),r.quadOuTriangle(e.p(y,g,S),e.p(y,g+f,b),e.p(y,g+f,b),e.p(y,g+f,S),e.dr,w,s,.8);let M=Math.max(-n/t,-(g+f+p)/t),E=e.p(v-_,g+f-.06,S+.16),D=e.p(y+_,g+f-.06,S+.16),P=e.p(x,g+f+p,S+.16),U=e.p(v-_,g+f-.06,b),A=e.p(y+_,g+f-.06,b),R=e.p(x,g+f+p,M),C=.72,L=[-e.ux*C,.69,-e.uz*C],T=[e.ux*C,.69,e.uz*C],N=Math.abs(b)/c;r.quad(U,E,P,R,L,[0,0,N,.35],s),r.quad(D,A,R,P,T,[0,0,N,.35],s),i.uni.polygone([e.p(v,g+f,S+.03),e.p(y,g+f,S+.03),e.p(x,g+f+p-.06,S+.03)],[[0,0],[0,0],[0,0]],e.n,[[0,1,2]],o.mur)}}function D_(i){let e=Fl(i.p[0],i.p[1]),t=i.f>=9||i.h>=28,n=i.usage==="R\xE9sidentiel",r=Math.floor(e()*4),s=n?[1.32,1.65,1.85,1.5][r]:1.95,o=n?[2.65,3.25,3.5,2.95][r]:2.7,a=vt(gn(["#738c91","#a96849","#56706b","#9d845f","#65748a","#b69274"],e()));return{w:s,pas:o,accent:a,famille:r,tour:t,logement:n,acro:(t?.6:.3)+e()*.38}}function l0(i,e,t,n,r,s){let o=t-r/2,a=t+r/2;e.boite(i.uni,o,n-.15,a,n,0,.9,s),e.boite(i.uni,o,n+.08,a,n+.64,.82,.87,s,1,"fh");for(let c of[o,a-.05])e.boite(i.uni,c,n,c+.05,n+.76,0,.91,_n,1,"fgd");e.boite(i.uni,o,n+.76,a,n+.8,.84,.91,_n,1,"fh")}function N_(i){let e=new Map;for(let t of i){let n=e.get(t.indice);(!n||(t.origine===n.origine?t.largeur.v>n.largeur.v:t.origine==="lue"))&&e.set(t.indice,t)}return e}function Nl(i){let[e,t,n]=vt(i.couleur_mur.v);return .2126*e+.7152*t+.0722*n}function Xs(i){let e=N_(i),t=new Map;for(let n of i)if(n.origine==="lue"){let r=t.get(n.indice);(!r||Nl(n)>Nl(r))&&t.set(n.indice,n)}for(let[n,r]of t){let s=e.get(n);Nl(r)-Nl(s)>=40&&e.set(n,{...s,couleur_mur:r.couleur_mur})}return e}function la(i,e,t){let n=Fl(i.p[0],i.p[1]),r=h0[e],s=t?.style.v?["bandes_xxe","recent_1980_2000","vitre_metal"].includes(t.style.v):i.s==="moderne",o=i.s==="annexe",a={mur:gn(s?r.recents:r.enduits,n()),gr\u00E8s:s?[206,202,194]:gn(r.pierre,n()),volet:gn(r.volets,n()),porte:gn(r.portes,n()),voletType:n()<.72?0:1,avecVolets:!s&&!o&&n()<r.partVolets,colombage:i.s==="ancien"&&i.h<13&&(i.dessin??i.y)>0&&(i.dessin??i.y)<1760&&n()<r.colombage,fenetre:Math.floor(n()*8),fleurs:n()<r.fleurs};a.colombage&&(a.mur=gn([vt("#f1e6cf"),vt("#e9cfa0"),vt("#e6b79a")],n()),a.voletType=1),t&&(a.mur=vt(t.couleur_mur.v),a.avecVolets=t.volets.v??a.avecVolets,t.couleur_volets&&(a.volet=vt(t.couleur_volets.v)));let c=t?.decor;c&&(a.gr\u00E8s=vt(c.g),a.colombage=!!c.b,a.fleurs=c.j!==0,c.b&&c.m!==void 0&&(a.bois=vt(c.b),a.motif=c.m),a.voletType=c.c??0);let l=s&&e==="ile-de-france"&&i.usage!=="mairie"?D_(i):null;l&&(a.gr\u00E8s=l.accent);let u=!i.t,h=u?o?.15:l?.acro??.55:0,d=Math.max(1,i.f),f=i.c!==void 0&&i.h>4,g=d===1?i.h:f?Math.min(4,Math.max(3.55,i.h/d*1.12)):Math.max(2.9,Math.min(3.6,i.h/d*1.05)),b=d>1?(i.h-g)/(d-1):0,p=t?.origine==="lue"?t:void 0,m=p?p.largeur.v/p.ouvertures.lignes[0].length:t?.pas??l?.pas,x=t?.balcon.v??(s&&i.usage==="R\xE9sidentiel"&&d>=3);return{st:a,decor:c,moderne:s,annexe:o,motif:l,plat:u,acro:h,r:n,hr:g,he:b,etages:d,commerce:f,pas:m,balcon:x,lecture:p}}var Ul=i=>Math.round(i*100)/100;function ua(i,e){let{motif:t,moderne:n,st:r,he:s,etages:o,pas:a,lecture:c}=e;if(t&&!c){let d=d0(i,n,r.avecVolets,t,o,s);return d.centres.length||d.centres.push(i/2),d.w=Math.min(d.w,i-.3),d}let l=Math.max(1,Math.round(i/Math.max(1.7,a??(n?2.9:2.55)))),u=i/l;return{w:u*(n?.56:.43),place:u,centres:Array.from({length:l},(d,f)=>(f+.5)*u),balconRecent:!1}}function Bl(i,{motif:e,hr:t}){let n=i.hauteur.v;for(let s of i.ouvertures.lignes)for(let o of s)n=Math.min(n,o[1]);let r=Math.min(i.hauteur.v-.2,e?t-.26:3.55,n-.22);return{bas:n,rdc:r,boutique:!!i.commerce.v&&i.largeur.v>2.6&&r>2.55}}function Kh(i,e,t){let{motif:n,balcon:r,lecture:s}=i;return r?s?t===Math.floor(e.centres.length/2):n?e.balconRecent&&t%(n.tour?3:2)===n.famille%2:t%3===1:!1}function U_(i,e){let{lecture:t,etages:n,hr:r,he:s,moderne:o}=i,a=n-1,c=[];if(t)for(let[l]of t.ouvertures.lignes){if(c.length===a)break;let[,u,,h]=l,d=c.at(-1);(!d||u>=d.v+d.h)&&c.push({v:u,h})}if(c.length){for(;c.length<a;){let l=1.9,u=0,h=0;for(let f=0;f<=c.length;f++){let g=f?c[f-1].v+c[f-1].h:1.9,b=(c[f]?.v??e)-g;b>u&&(l=g,u=b,h=f)}if(u<.1)break;let d=Ul(Math.min(1.7,u*.66));c.splice(h,0,{v:Ul(l+(u-d)/2),h:d})}if(c.length===a)return c}return Array.from({length:a},(l,u)=>({v:Ul(r+u*s+Math.min(o?.9:.85,s*.4)),h:Ul(Math.min(o?1.5:1.72,s*.52))}))}function d0(i,e,t,n,r,s){let o=n?.w??(e?1.45:1),a=n?.pas??(e?2.9:t?2.55:2.15),c=C_(i,a,.45,o),l=i/Math.max(1,c.length);n&&l>o+.9&&c.length>=4&&n.famille%2&&c.forEach((h,d)=>{c[d]=h+(d%2?-.22:.22)});let u=n?.logement&&r>=3&&l>2.3&&c.length>=2&&s>2.25;return{w:o,centres:c,place:l,balconRecent:u}}function F_(i,e,t,n,r,s,o,a=[]){let c=e.p,l=c.length/2,u=0,h=1/0;for(let A=0;A<l;A++){let R=i.terrain(c[A*2],c[A*2+1]);u+=R/l,h=Math.min(h,R)}u=e.z??u+i.d.trottoir;let d=la(e,i.lieu.palette,o),{st:f,moderne:g,annexe:b,motif:p,plat:m,acro:x,r:v,hr:y,he:S,etages:_,commerce:w}=d,M=m&&(n||o&&r?.size)?Ll(e,r):null,E=!1,D=-1,P=0;for(let A=0;A<l;A++){let R=(A+1)%l,C=Math.hypot(c[R*2]-c[A*2],c[R*2+1]-c[A*2+1]);e.m[A]?.[1]===1&&C>P&&(P=C,D=A)}for(let A=0;A<l;A++){let[R,C]=e.m[A];if(R<0||r?.has(A))continue;let L=(A+1)%l,T=new Be(c[L*2],c[L*2+1],c[A*2],c[A*2+1],u);if(T.L<.05)continue;let N=c[A*2]*.7,F=R>0||C===-1||T.L<1.5||b,V=n&&C===1&&!F,z=e.h+x,X=m&&!M?z-.08:z;if(m&&(M?Dl(t.pierre,T,z,M,A):T.plat(t.pierre,0,z-.08,T.L,z,0,[196,194,188],2)),F){if(T.plat(t.crepi,0,R>0?R-.4:-1.2,T.L,X,0,f.mur,2,o?1:R>0?.95:.72,o?1:.95,N),i.lieu.id==="colmar"&&(e.id==="batiment.26221627"||e.id==="batiment.26221238"&&A===1)){let de=b,ce=T.L,be=e.h,xe=de?[175,135,109]:[194,179,156];if(de){T.boite(t.pierre,0,-.55,ce,.48,0,.045,xe,2),T.boite(t.pierre,-.04,.47,ce+.04,.54,0,.082,[190,156,129],2);for(let ye=.39;ye<ce;ye+=.81)T.plat(t.uni,ye,.01,ye+.013,.46,.05,[115,95,84],1);for(let ye of[0,ce-.25])for(let Ce=0;Ce<7;Ce++)T.boite(t.pierre,ye,.54+Ce*.34,ye+.235+Ce%2*.103,.872+Ce*.34,0,.028,xe,2);T.plat(t.crepi,0,be-.84,ce,be-.34,.038,f.mur,2,.97,.56),T.boite(t.uni,-.04,be-.39,ce+.04,be-.315,0,.28,[94,64,46]),T.boite(t.uni,-.06,be-.34,ce+.06,be-.24,.27,.39,Gs)}else for(let ye of[be-2.74,be-.14])T.plat(t.crepi,0,ye-.32,ce,ye,.012,f.mur,2,.98,.69),T.boite(t.pierre,0,ye,ce,ye+.096,0,.085,xe,2);if(!de||A===2){let ye=ce-(de?.39:.29),Ce=de?.12:5.12;T.plat(t.crepi,ye-.127,Ce,ye+.067,be-.24,.051,f.mur,2,.66,.82),T.boite(t.uni,ye-.056,Ce,ye+.056,be-.18,.06,.17,Gs);for(let $=Ce+.42;$<be-.32;$+=1.38)T.boite(t.uni,ye-.078,$,ye+.078,$+.05,0,.19,_n);T.boite(t.uni,ye-.067,Ce,ye+.067,Ce+.47,.045,.18,_n)}}let J=b&&C===1&&T.L>2.6&&e.h>2.3,ie=T.L/2-1.1,re=T.L/2+1.1;n&&C===1&&!R&&(T.plat(t.pierre,0,-1.2,J?ie:T.L,.55,.03,f.gr\u00E8s,3,.65,.95),J&&(T.plat(t.pierre,ie,-1.2,re,0,.03,f.gr\u00E8s,3,.65,.85),T.plat(t.pierre,re,-1.2,T.L,.55,.03,f.gr\u00E8s,3,.65,.95))),J&&T.image(t.menuiserie,ie,0,re,2.1,.03,Xr[1],f.porte);continue}let ee=o?ua(T.L,d):d0(T.L,g,f.avecVolets,p,_,S),{w:G,centres:Z,place:W,balconRecent:j}=ee;if(p&&T.L>5&&(T.plat(t.uni,0,y-.24,T.L,y,.045,p.accent,1),m&&T.plat(t.uni,0,e.h+x-.22,T.L,e.h+x-.08,.04,p.accent,1),p.tour))for(let J=3;J<Z.length;J+=4){let ie=(Z[J-1]+Z[J])/2;T.plat(t.uni,ie-.18,y,ie+.18,e.h,.035,p.accent,1)}if(!V){T.plat(t.crepi,0,-1.2,T.L,X,0,f.mur,2,o?1:.72,o?1:.92,N);let J=U_(d,e.h),ie=Math.min(e.h-.2,p?y-.26:3.55,(J[0]?.v??e.h)-.22);ie>1.8&&J.unshift({v:ie*.28,h:ie*.54});let re=0;for(let{v:de,h:ce}of J){let be=Math.max(de-.95,re);Z.forEach((xe,ye)=>{if(de>ie&&be<=de-(p?.95:.2)&&Kh(d,ee,ye)){let Ce=Math.min(2.74,W-.25);if(p&&n)l0(t,T,xe,de-.8,Ce,p.accent);else{let $=p?Ce/2:G/2+.1;T.plat(t.uni,xe-$,be,xe+$,be+.15,.9,f.gr\u00E8s,1),T.plat(t.uni,xe-$,de-(p?.72:.05),xe+$,de,.91,p?.accent??_n,1)}}T.image(t.menuiserie,xe-G/2,de,xe+G/2,de+ce,.02,g?Mi[Math.floor(v()*4)]:Ht[v()<.75?f.fenetre:Math.floor(v()*8)])}),re=de+ce}continue}if(w&&T.L>2.6){let J=Math.max(1,Math.round(T.L/7.5));for(let ie=0;ie<J;ie++){let re=T.p(ie*T.L/J,0),de=T.p((ie+1)*T.L/J,0),ce=ie===0?e.c:gn(["clothes","books","jewelry","gift","shoes","tea","autre","autre","autre"],v()),be=a.filter(xe=>xe.arete===A&&xe.u>=ie*T.L/J&&xe.u<(ie+1)*T.L/J).map(xe=>({...xe,u:xe.u-ie*T.L/J}));P_(i,t,J===1?T:new Be(re[0],re[2],de[0],de[2],u),y,(be.find(xe=>Ws(xe.genre))??be[0])?.genre??ce,f,v,be)}}else{let J=A===D&&!E&&T.L>3?Math.floor(Z.length*v()*.999):-1,ie=.95,re=Math.min(1.65,y-1.4);J>=0&&(E=!0),T.plat(t.pierre,0,-1.2,T.L,.62,.03,f.gr\u00E8s,3,.62,.95,N),T.boite(t.pierre,0,.6,T.L,.66,0,.05,f.gr\u00E8s,2,"fh");let de=Z.filter((ce,be)=>be!==J);if(J<0)a0(t,T,.6,ie,ie+re,y,Z,G,f.mur,N,.86,1);else{let ce=Z[J],be=Math.min(1.35,W-.3),xe=Math.min(2.75,y-.35),ye=[[0,ce-be/2,de.filter(Ce=>Ce<ce)],[ce+be/2,T.L,de.filter(Ce=>Ce>ce)]];for(let[Ce,$,se]of ye){T.plat(t.crepi,Ce,.6,$,ie,0,f.mur,2,.86,1,N);let oe=Ce;for(let me of se)T.plat(t.crepi,oe,ie,me-G/2,ie+re,0,f.mur,2,1,1,N),oe=me+G/2;T.plat(t.crepi,oe,ie,$,ie+re,0,f.mur,2,1,1,N),T.plat(t.crepi,Ce,ie+re,$,xe,0,f.mur,2,1,1,N)}T.plat(t.crepi,0,xe,T.L,y,0,f.mur,2,1,1,N),p&&T.L>5&&T.boite(t.uni,ce-1.18,xe+.07,ce+1.18,xe+.23,0,.96,p.accent),T.image(t.menuiserie,ce-be/2,0,ce+be/2,xe,.035,gn(zs,v()),f.porte),T.boite(t.pierre,ce-be/2-.2,0,ce-be/2,xe,0,.1,f.gr\u00E8s,1.5),T.boite(t.pierre,ce+be/2,0,ce+be/2+.2,xe,0,.1,f.gr\u00E8s,1.5),T.boite(t.pierre,ce-be/2-.26,xe,ce+be/2+.26,xe+.26,0,.16,f.gr\u00E8s,1.5),T.boite(t.pierre,ce-be/2-.1,-.3,ce+be/2+.1,.06,0,.34,f.gr\u00E8s,1.5,"fgdh")}for(let ce of de)g?u0(t,T,ce,ie,G,re,v):c0(i,t,T,ce,ie,G,re,f,v,W,!1)}for(let J=1;J<_;J++){let ie=y+(J-1)*S,re=Math.min(g?1.5:1.72,S-1.1),de=ie+(g?.9:Math.min(.85,S-re-.25)),ce=ie+S+(J===_-1?x:0);if(re<.7||!Z.length){T.plat(t.crepi,0,ie,T.L,ce,0,f.mur,2,1,1,N);continue}a0(t,T,ie,de,de+re,ce,Z,G,f.mur,N,1,J===_-1&&!m?.8:1);let be=!g&&!f.colombage&&J===1&&f.fleurs===!1&&v()<.14&&Z.length>=2;if(Z.forEach(xe=>g?u0(t,T,xe,de,G,re,v):c0(i,t,T,xe,de,G,re,f,v,W,f.fleurs&&J<=2&&v()<.7)),p&&j)for(let xe=p.famille%2;xe<Z.length;xe+=p.tour?3:2)l0(t,T,Z[xe],ie+.08,Math.min(2.75,W-.25),p.accent);if(be){let ye=T.L-.6,Ce=de-.28;T.boite(t.pierre,.6,Ce-.16,ye,Ce,0,.85,f.gr\u00E8s,1.5),T.boite(t.uni,.6,Ce+.92,ye,Ce+.97,.78,.83,_n);for(let $=.6;$<=ye;$+=.16)T.boite(t.uni,$,Ce,$+.025,Ce+.94,.79,.815,_n,1,"fgd")}f.colombage?f0(t,T,ie,ie+S,Z,G,de,de+re,v):!g&&J===1&&T.boite(t.pierre,0,ie-.08,T.L,ie+.08,0,.07,f.gr\u00E8s,2)}if(!g&&!f.colombage&&v()<.5)for(let[J,ie]of[[0,.34],[T.L-.34,T.L]])T.plat(t.pierre,J,.62,ie,e.h,.02,f.gr\u00E8s,3,.95,.9);m||(T.boite(t.pierre,0,e.h-.26,T.L,e.h-.06,0,.2,f.gr\u00E8s,2,"fgdb"),T.boite(t.uni,-.02,e.h-.1,T.L+.02,e.h+.02,.2,.42,Gs),T.boite(t.uni,.12,.1,.21,e.h-.1,.02,.11,Gs,1,"fgd"))}c.some(A=>Math.abs(A)>i.d.demi)&&(h=Math.min(h,Ol(i)??1/0));let U=e.k??(e.z===void 0?u-h+.2:0);if(U>=1.2)for(let A=0;A<l;A++){if((e.m[A]?.[0]??0)<0)continue;let R=(A+1)%l,C=new Be(c[R*2],c[R*2+1],c[A*2],c[A*2+1],u);C.L>.05&&C.plat(t.pierre,0,-U,C.L,-1.19,.02,f.gr\u00E8s,3,.6,.7)}if(m){if(i.lieu.id==="colmar"&&$h(e,t,u+e.h))return;let A=Array.from({length:l},(T,N)=>new ze(c[N*2],c[N*2+1])),R=(e.i??[]).map(T=>Array.from({length:T.length/2},(N,F)=>new ze(T[F*2],T[F*2+1]))),C=[...A,...R.flat()],L=ln.triangulateShape(A,R).map(T=>[T[0],T[2],T[1]]);t.uni.polygone(C.map(T=>[T.x,u+e.h,T.y]),C.map(()=>[0,0]),[0,1,0],L,p?gn([[160,157,145],[124,134,137],[176,169,152]],v()):[150,148,142])}else I_(i,t,e,u+e.h,v,f,n,s,d.decor?.t?i.lieu.style?.jeu.debord:0,d.decor?.pans)}function u0(i,e,t,n,r,s,o){Zh(i.crepi,e,t-r/2,n,t+r/2,n+s,.14,[214,210,202]),e.image(i.menuiserie,t-r/2,n,t+r/2,n+s,-.12,Mi[Math.floor(o()*4)]),e.boite(i.uni,t-r/2-.05,n-.05,t+r/2+.05,n,0,.07,[180,182,182])}var Jh=64;async function p0(i,e,t){let n=i.lieu.id==="colmar"?96:Jh,r=new Map,s=performance.now(),o=i.d.batiments,a=o.flatMap(c=>c.v??[]);for(let c=0;c<o.length;c++){if(i.remplaces.has(c))continue;let l=o[c],u=l.p.length/2,h=0,d=0;for(let b=0;b<u;b++)h+=l.p[b*2]/u,d+=l.p[b*2+1]/u;let f=`${Math.floor(h/n)},${Math.floor(d/n)}`,g=r.get(f);g||r.set(f,g=Gi()),l.v?Jm(i,l,g,Math.hypot(h,d)<e.relief,a):F_(i,l,g,Math.hypot(h,d)<e.relief,i.repris.get(c),e.combles?.get(c),e.modeles?.get(c),i.garni?i.metiers.get(c):void 0),performance.now()-s>30&&(await t(c/o.length),s=performance.now())}return[...r.values()]}function B_(i,e,t,n){if(e<9||t>=1955||n<36)return null;let r=i.length/2,s=Array.from({length:r},(l,u)=>new ze(i[2*u],i[2*u+1])),o=s.map((l,u)=>{let h=l.clone().sub(s[(u+r-1)%r]),d=s[(u+1)%r].clone().sub(l),f=Math.min(1.33,.24*h.length(),.24*d.length());h.normalize(),d.normalize();let g=f/Math.max(.85,1+h.dot(d));return new ze(l.x-(h.y+d.y)*g,l.y+(h.x+d.x)*g)}),a=(l,u,h)=>(u.x-l.x)*(h.y-l.y)-(u.y-l.y)*(h.x-l.x),c=l=>{for(let u=0;u<r;u++){let h=l[u],d=l[(u+1)%r];if(h.distanceToSquared(d)<.09)return!0;for(let f=u+2;f<r;f++){let g=l[f],b=l[(f+1)%r];if(a(h,d,g)*a(h,d,b)<0&&a(g,b,h)*a(g,b,d)<0)return!0}}return!1};if(c(s))return null;for(let l=0;l<4;l++){if(!c(o)&&ln.area(o)>0)return{hauteur:Math.min(2.85,e*.15),points:o};o.forEach((u,h)=>u.lerp(s[h],.5))}return null}function m0(i,e){let t=i.lieu.architecture==="paris",n=[[217,207,189],[207,197,178],[226,218,201],[202,191,168]],r=[[126,131,136],[110,116,124],[143,148,153],[96,101,110]],s=Array.from({length:8},Gi),o=i.d.demi-1;for(let c of i.d.lointains){let l=c[0],u=c[1],h=c[2],d=c.slice(3),f=d.length/2,g=0,b=0,p=0;for(let L=0;L<f;L++){g+=d[L*2]/f,b+=d[L*2+1]/f;let T=(L+1)%f;p+=d[L*2]*d[T*2+1]-d[T*2]*d[L*2+1]}let m=s[Math.floor((Math.atan2(b,g)+Math.PI)/(2*Math.PI)*7.999)],x=Fl(g,b),v=e?e(g,b):i.terrain(Math.max(-o,Math.min(o,g)),Math.max(-o,Math.min(o,b))),y=gn(t?n:u>=1946||l>20?qh(i).recents:qh(i).enduits,x()),S=t?B_(d,l,u,p):null,_=l-(S?.hauteur??0),w=t?gn(r,x()):[0,0,0],M=t?Math.floor(x()*8)/8:0,E=t?Math.floor(x()*4)/4:0,D=t?2.45+.62*x():2.7;for(let L=0;L<f;L++){let T=(L+1)%f,N=new Be(d[T*2],d[T*2+1],d[L*2],d[L*2+1],v);if(!(N.L<.3)){if(t){let F=Math.max(1,Math.round(_/3.15)),V=Math.max(1,Math.round(N.L/D));if(m.crepi.quad(N.p(0,-2),N.p(N.L,-2),N.p(N.L,_),N.p(0,_),N.n,[M,E-.16,M+V/8,E+F/4],y,.67,.99),S){let z=S.points[T],X=S.points[L],ee=S.hauteur,G=Math.max(.01,(N.p(0,0)[0]-z.x)*N.nx+(N.p(0,0)[2]-z.y)*N.nz),Z=Math.hypot(G,ee);m.uni.quad(N.p(0,_),N.p(N.L,_),[X.x,v+l,X.y],[z.x,v+l,z.y],[N.nx*ee/Z,G/Z,N.nz*ee/Z],[0,0,0,0],w,.56,.93)}continue}m.crepi.quad(N.p(0,-2),N.p(N.L,-2),N.p(N.L,l),N.p(0,l),N.n,[0,-.6,Math.max(1,Math.round(N.L/2.7)),l/3.1],y,.8,.95)}}let P=h>.8||l<18&&u<1960,U=P?Math.min(5,Math.max(2,h||3)):0,A=t?w:null,R=P?m.tuile:m.uni,C=[g,v+l+U,b];if(!(p<0))if(t||!P||f>8){let L=S?.points??Array.from({length:f},(T,N)=>new ze(d[N*2],d[N*2+1]));R.polygone(L.map(T=>[T.x,v+l,T.y]),L.map(T=>[T.x/2.6,T.y/2.6]),[0,1,0],ln.triangulateShape(L,[]).map(T=>[T[0],T[2],T[1]]),A??(P?[225,205,195]:[150,148,142]))}else for(let L=0;L<f;L++){let T=(L+1)%f,N=[d[T*2],v+l,d[T*2+1]],F=[d[L*2],v+l,d[L*2+1]],V=new Be(N[0],N[2],F[0],F[2],0),z=Math.hypot(U,4);m.tuile.polygone([N,F,C],[[0,0],[V.L/2.6,0],[V.L/5.2,2]],[V.nx*U/z,4/z,V.nz*U/z],[[0,1,2]],A??[235,215,205])}}let a=c=>s.map(l=>l[c].geometrie()).filter(l=>l!==null);return{murs:a("crepi"),toits:[...a("tuile"),...a("uni")]}}function zl(i,e,t){if(!t.length)return[{a:0,b:i,metier:e}];let n=[...t].sort((o,a)=>o.u-a.u),r=[],s=0;if(n.forEach((o,a)=>{let c=n[a+1],l=c?(o.u+c.u)/2:i,u=Math.max(s,o.u-6),h=Math.min(l,o.u+6);u-s<3.4?u=s:r.push({a:s,b:u,metier:""}),!(h-u<2.7)&&(i-h<3.4&&(h=i),r.push({a:u,b:h,metier:o.genre,u:o.u}),s=h)}),i-s>.01){let o=r.at(-1);o&&i-s<3.4?o.b=i:r.push({a:s,b:i,metier:""})}return r}var nf=new Set(["bakery","pastry"]),g0=new Set(["convenience","greengrocer","supermarket","farm","deli"]),rf=new Set(["cafe","restaurant","bar","pub","ice_cream"]),b0=new Set(["books","newsagent","tobacco","stationery"]),O_=[nf,g0,rf,b0],Ws=i=>nf.has(i),x0=new Set(["trottoir","paves","dalles","cour"]),Yr=1.4,qr=(i,e)=>{let t=(Math.imul(Math.round(i*10),73856093)^Math.imul(Math.round(e*10),19349663))>>>0;return t=Math.imul(t^t>>>15,1|t),((t^t>>>14)>>>0)/4294967296},Fn=(i,e)=>Math.atan2(i,-e);function z_(i,e){let t=0,n=e.p.length/2;for(let r=0;r<n;r++)t+=i.terrain(e.p[r*2],e.p[r*2+1])/n;return t+i.d.trottoir}var Mn=class{x;z;nx;nz;constructor(e,t,n){this.x=e,this.z=t,this.nx=Math.sin(n),this.nz=-Math.cos(n)}p(e,t){return[this.x+this.nz*e+this.nx*t,this.z-this.nx*e+this.nz*t]}};function Si(i,e,t,n,r,s,o=.12,a=x0){let c=Math.max(1,Math.ceil((n-t)/.45)),l=Math.max(1,Math.ceil((s-r)/.45));for(let u=0;u<=c;u++)for(let h=0;h<=l;h++){let[d,f]=e.p(t+(n-t)*u/c,r+(s-r)*h/l);if(!a.has(i.sol(d,f))||i.dansBatiment(d,f)||i.degagement(d,f)<o)return!1}return!0}var Qh=1.7;function Xi(i,e,t,n,r,s){let o=i.boucle,a=(t+n)/2,c=(r+s)/2,[l,u]=e.p(a,c);for(let h=0;h+3<o.length;h+=2){let d=o.slice(h,h+4);if(ti(l,u,d)>Qh+Math.hypot(n-a,s-c))continue;let f=(y,S)=>[(y-l)*e.nz-(S-u)*e.nx,(y-l)*e.nx+(S-u)*e.nz],[g,b]=f(d[0],d[1]),[p,m]=f(d[2],d[3]),x=n-a,v=s-c;for(let[y,S]of[[g,b],[p,m]])if(Math.hypot(Math.max(0,Math.abs(y)-x),Math.max(0,Math.abs(S)-v))<Qh)return!1;if(_0(g,b,p,m,x,v))return!1;for(let y of[t,n])for(let S of[r,s])if(ti(...e.p(y,S),d)<Qh)return!1}return!0}function V_(i,e){for(let[t,n,r]of i.d.complement?.commerces??[]){let s=Pn(i,n,r,e),o=s.d<=17,a=null;if(i.d.batiments.forEach((h,d)=>{if(Math.abs(h.p[0]-n)+Math.abs(h.p[1]-r)>160)return;let f=h.p.length/2;for(let g=0;g<f;g++){if(h.m[g]?.[1]!==1)continue;let b=(g+1)%f,p=h.p[b*2],m=h.p[b*2+1],x=h.p[g*2],v=h.p[g*2+1],y=Math.hypot(x-p,v-m),S=ti(n,r,[p,m,x,v]);y<2.7||S>13||a&&S>=a.d||o&&(-(v-m)*(s.x-n)+(x-p)*(s.z-r))/y<.3*s.d||(a={b:d,i:g,u:Math.min(y-1.2,Math.max(1.2,((n-p)*(x-p)+(r-m)*(v-m))/y)),d:S})}}),!a)continue;let{b:c,i:l,u}=a;i.commerces.push({batiment:c,arete:l,u,genre:t,x:n,z:r,rue:o})}}function ef(i,e,t,n,r){let s=i.d.batiments[e].p,o=t*2,a=(o+2)%s.length,c=Math.hypot(s[o]-s[a],s[o+1]-s[a+1]),l=zl(c,"",i.commerces.filter(b=>b.batiment===e&&b.arete===t)).filter(b=>b.metier&&b.a<r&&b.b>n).map(b=>b.metier),u=(n+r)/2/c,h=s[a]+(s[o]-s[a])*u,d=s[a+1]+(s[o+1]-s[a+1])*u,f,g=9;for(let b of i.commerces)b.batiment===e&&Math.hypot(b.x-h,b.z-d)<g&&(g=Math.hypot(b.x-h,b.z-d),f=b);return f&&f.arete!==t?[...l,f.genre]:l}function v0(i,e,t,n){let r=Math.sin(n),s=-Math.cos(n),o=null,a=3;return i.d.batiments.forEach((c,l)=>{if(!(Math.abs(c.p[0]-e)+Math.abs(c.p[1]-t)>160))for(let u=0,h=c.p.length/2;u<h;u++){let d=(u+1)%h,f=c.p[d*2],g=c.p[d*2+1],b=c.p[u*2]-f,p=c.p[u*2+1]-g,m=Math.hypot(b,p)||1;if((-p*r+b*s)/m<.95)continue;let x=ti(e,t,[f,g,f+b,g+p]);x<a&&(a=x,o={batiment:l,arete:u,u:((e-f)*b+(t-g)*p)/m})}}),o}function Un(i,e,t,n){return i.lieu.monuments.some(r=>r.x!=null&&r.z!=null&&Math.hypot(r.x-e,r.z-t)<n+(r.rayon??0))?!0:i.monuments.some(r=>{let s=!1;for(let o=0,a=r.length-2;o<r.length;a=o,o+=2){let c=r[o],l=r[o+1],u=r[a],h=r[a+1];if(ti(e,t,[c,l,u,h])<n)return!0;l>t!=h>t&&e<c+(t-l)*(u-c)/(h-l)&&(s=!s)}return s})}function sf(i,e){let{o:t,u:n}=e.pose,r=i.d.batiments[e.indice].p;return i.commerces.filter(s=>s.batiment===e.indice&&e.aretes.includes(s.arete)).map(s=>{let o=s.arete*2,a=(o+2)%r.length,c=Math.hypot(r[o]-r[a],r[o+1]-r[a+1])||1;return{genre:s.genre,u:(r[a]+(r[o]-r[a])*s.u/c-t[0])*n[0]+(r[a+1]+(r[o+1]-r[a+1])*s.u/c-t[1])*n[1]}}).filter(s=>s.u>0&&s.u<e.largeur.v)}function y0(i,e,t,n,r){let s=i.d.batiments[e].p,o=(2*t+2)%s.length,a=s[2*t]-s[o],c=s[2*t+1]-s[o+1],l=Math.hypot(a,c);if(n<0||r>l)return!1;let u=i.facades?.find(f=>f.indice===e&&f.aretes.includes(t));if(u){let{o:f,u:g}=u.pose,b=y=>(s[o]-f[0]+y*a/l)*g[0]+(s[o+1]-f[1]+y*c/l)*g[1],p=Math.min(b(n),b(r)),m=Math.max(b(n),b(r)),x=la(i.d.batiments[e],i.lieu.palette,Xs(i.facades.filter(y=>y.indice===e)).get(e));if(Bl(u,x).boutique)return zl(u.largeur.v,"",sf(i,u)).every(y=>m<=y.a+.24||p>=y.a+1.3);let v=ua(u.largeur.v,x);return m<=v.centres[0]-v.w/2||p>=v.centres[0]+v.w/2}if(!i.d.batiments[e].c||i.d.batiments[e].h<=4)return!1;let h=l/Math.max(1,Math.round(l/7.5)),d=Math.floor(n/h)*h;return n>=d+1.37&&r<=d+h-1.37}function _0(i,e,t,n,r,s){return Math.min(i,t)<=r&&Math.max(i,t)>=-r&&Math.min(e,n)<=s&&Math.max(e,n)>=-s&&Math.abs(i*n-e*t)<=r*Math.abs(n-e)+s*Math.abs(t-i)}function H_(i,e,t,n,r,s){let o=(s-r)/2,[a,c]=e.p(t,(r+s)/2),l=(h,d)=>[(h-a)*e.nz-(d-c)*e.nx,(h-a)*e.nx+(d-c)*e.nz],u=new Set;for(let h of[-n,0,n])for(let d of[r,s]){let f=i.voisinage(...e.p(t+h,d));if(f){for(let g of f.r){let[b,p,m]=i.ronds[g],[x,v]=l(b,p);if(Math.hypot(Math.max(0,Math.abs(x)-n),Math.max(0,Math.abs(v)-o))<=m)return!1}for(let g of f.s){if(u.has(g))continue;u.add(g);let[b,p,m,x]=i.segments[g],[v,y]=l(b,p),[S,_]=l(m,x);if(_0(v,y,S,_,n,o))return!1}}}return Si(i,e,t-n,t+n,r,s,0)}var tf=14;function $s(i,e,t,n,r,s){let o=[e.p(t,r),e.p(n,r),e.p(n,s),e.p(t,s)];i.ajouterContour(o.flat())}var of={banc:"banc",corbeille:"corbeille",potelet:"potelet",arceaux:"arceau-velo",lampadaire:"lampadaire-ancien"};function k_(i){let e=i.d.rues.filter(s=>s.n),t=i.d.rues.filter(s=>["pedestrian","living_street"].includes(s.k)),n=i.lieu.architecture==="paris",r=i.d.rues.filter(s=>i.lieu.style?.jeu.modernes.includes(s.n));for(let[s,o,a,c]of i.d.mobilier){let l=(n?Cm[s]:void 0)??of[s];if(!l)continue;let u=c*Math.PI/180,h=i.hauteur(o,a),d=new Mn(o,a,u);if(n&&s==="lampadaire"){i.poses.push({piece:Im(Pn(i,o,a,e).n),x:o,y:h,z:a,cap:u});continue}if(s==="arceaux"){for(let g of[-.35,.35]){let[b,p]=d.p(0,g);i.poses.push({piece:l,x:b,y:h,z:p,cap:u})}continue}let f=s!=="lampadaire"||!(r.length&&Pn(i,o,a,r).d<14)&&(Pn(i,o,a,t).d<14||Un(i,o,a,40)||[0,1,2,3,4,5,6,7].some(g=>["paves","dalles"].includes(i.sol(o+6*Math.cos(g*.785),a+6*Math.sin(g*.785))))||["paves","dalles"].includes(i.sol(o,a)));i.poses.push({piece:f?l:"lampadaire-moderne",x:o,y:h,z:a,cap:u})}}function Pn(i,e,t,n=i.d.rues){let r={n:"",d:1/0,ux:1,uz:0,x:e,z:t};for(let s of n)for(let o=0;o+3<s.p.length;o+=2){let a=s.p.slice(o,o+4),c=ti(e,t,a);if(c>=r.d)continue;let l=Math.hypot(a[2]-a[0],a[3]-a[1])||1,u=(a[2]-a[0])/l,h=(a[3]-a[1])/l,d=Math.min(l,Math.max(0,(e-a[0])*u+(t-a[1])*h));r={n:s.n,d:c,ux:u,uz:h,x:a[0]+u*d,z:a[1]+h*d}}return r}function G_(i){let e=(r,s)=>i.lieu.architecture!=="paris"||[-1.95,-.85,.25].every(o=>Pn(i,...r.p(s,o)).d>1.3),t=[0,1,-1,2,-2,3,-3],n=i.d.rues.filter(r=>!["footway","path","steps","pedestrian","cycleway"].includes(r.k));for(let[r,s,o,a,c=1]of i.d.complement?.mobilier??[]){let l=Pn(i,s,o,r==="abribus"&&a<0?n:i.d.rues),u=a>=0?a*Math.PI/180:Fn(l.ux,l.uz),h=[u+Math.PI/2,u-Math.PI/2],d=Pn(i,s,o,i.d.rails.map(g=>({n:"",k:"",p:g}))),f=a>=0&&d.d<12?d:l;if(h.sort((g,b)=>(Math.sin(b)-Math.sin(g))*(f.x-s)-(Math.cos(b)-Math.cos(g))*(f.z-o)),r==="abribus"){let g=h[0];e:for(let b of a<0?t:[-1.2,-.8,-.4,0,.5,1,-1.8])for(let p of a<0?t:[0,2,-2,5,-5,9,-9,13,-13]){let m=new Mn(...new Mn(s,o,g).p(p,b),g);if(!(!Si(i,m,-1.9,1.9,-.55,.75,.3)||!Xi(i,m,-1.9,1.9,-.55,.75))){i.poses.push({piece:"abribus",x:m.x,y:i.hauteur(m.x,m.z),z:m.z,cap:g}),$s(i,m,-1.9,1.9,-.48,.6);break e}}}else if(r==="station-velos"){let g=null;for(let v of h)for(let y of t){let S=new Mn(...new Mn(s,o,v).p(0,y),v),_=[];for(let w=0;w<=c;w++)Si(i,S,(w-c/2)*.75-.37,(w-c/2)*.75+.37,-1.95,.25,.3)&&Xi(i,S,(w-c/2)*.75-.37,(w-c/2)*.75+.37,-1.95,.25)&&e(S,(w-c/2)*.75)&&_.push(w);(!g||_.length>g.n.length)&&(g={r:S,n:_})}if(!g||g.n.length<4)continue;let{r:b,n:p}=g,m=Fn(b.nx,b.nz);p.forEach((v,y)=>{let S=(v-c/2)*.75,[_,w]=b.p(S,0),M=i.hauteur(_,w);if(y===0){i.poses.push({piece:"borne-station",x:_,y:M,z:w,cap:m});return}if(i.poses.push({piece:"accroche-velo",x:_,y:M,z:w,cap:m}),qr(_,w)<.68){let[E,D]=b.p(S,-1.1);i.poses.push({piece:"velo-libre-service",x:E,y:i.hauteur(E,D),z:D,cap:m})}});let x=p[0];p.forEach((v,y)=>{p[y+1]!==v+1&&($s(i,b,(x-c/2)*.75-.36,(v-c/2)*.75+.36,-1.95,.2),x=p[y+1])})}else r==="kiosque"&&M0(i,s,o,!1)}}function M0(i,e,t,n){let r=Pn(i,e,t),s=Fn(r.x-e,r.z-t),o=new Mn(e,t,s);return n&&Un(i,e,t,25)||!Si(i,o,-1.8-Yr,1.8+Yr,-1.1-Yr,1.4+Yr,.1)||!Xi(i,o,-1.8,1.8,-1.1,1.4)?!1:(i.poses.push({piece:"kiosque-journaux",x:e,y:i.hauteur(e,t),z:t,cap:s,invente:n}),$s(i,o,-1.5,1.5,-.9,1.2),!0)}function W_(i,e){let t=i.d.rues.filter(a=>i.lieu.habillage.includes(a.n));if(!t.length)return;let n=()=>!0,r=(a,c,l,u,h,d,f,g)=>{for(let b of a==="table-terrasse"?[0]:[0,.15,.3])for(let p of f){let m=l+b;if(!n(p,u)||!Si(i,c,p-u,p+u,m+h[1]+.05,m+h[1]+Yr,.1)||!H_(i,c,p,u,m+h[0],m+h[1]))continue;let[x,v]=c.p(p,m);if(!(Un(i,x,v,4+Math.hypot(u,Math.max(-h[0],h[1])))||Pn(i,x,v).d<2.4||!Xi(i,c,p-u,p+u,m+h[0],m+h[1])))return i.poses.push({piece:a,x,y:g??i.hauteur(x,v),z:v,cap:Fn(c.nx,c.nz),teinte:d,invente:!0}),$s(i,c,p-u,p+u,m+h[0],m+h[1]),p}return null};for(let{batiment:a,arete:c,u:l,genre:u,x:h,z:d,rue:f}of i.commerces){if(!f)continue;let g=i.d.batiments[a],b=g.p.length/2,p=(c+1)%b,m=g.p[p*2],x=g.p[p*2+1],v=Math.hypot(g.p[c*2]-m,g.p[c*2+1]-x),y=(g.p[c*2]-m)/v,S=(g.p[c*2+1]-x)/v,_=Fn(-S,y);n=(D,P)=>y0(i,a,c,l+D-P,l+D+P)&&ef(i,a,c,l+D-P,l+D+P).every(U=>U===u||O_.some(A=>A.has(U)&&A.has(u)));let w=new Mn(m+y*l,x+S*l,_),M=Math.floor(qr(h,d)*4),E=[0,...Array.from({length:24},(D,P)=>(P+1)/4).flatMap(D=>[D,-D])].filter(D=>l+D>1&&l+D<v-1);if(g.h>5.5&&qr(d,h)<.8){let D=[1.7,-1.7,.9,-.9,0].find(A=>l+A>.4&&l+A<v-.4&&ef(i,a,c,l+A-.1,l+A+.1).every(R=>R===u))??NaN,[P,U]=w.p(D,0);D===D&&!Un(i,P,U,tf)&&!i.poses.some(A=>A.piece.startsWith("enseigne")&&Math.hypot(A.x-P,A.z-U)<3)&&i.poses.push({piece:nf.has(u)?"enseigne-boulanger":"enseigne-drapeau",batiment:a,...i.lieu.architecture==="paris"?{arete:c}:{},x:P,y:z_(i,g)+3.95,z:U,cap:_,teinte:M,invente:!0})}if(g0.has(u)){let D=Math.floor(qr(h+3,d)*3),P=["etal-legumes","etal-mixte","etal-fruits"],U=r(P[D],w,.42,.95,[-.4,.5],M,E);U!==null&&r(P[(D+1)%3],w,.42,.95,[-.4,.5],M,E.flatMap(A=>[U+2.05+Math.max(0,A),U-2.05+Math.min(0,A)]))}if(u==="florist"){let D=r("presentoir-fleuriste",w,.52,.82,[-.5,.5],M,E);D!==null&&r("bac-fleurs",w,.6,.5,[-.5,.5],M,[D+1.5,D-1.5])}if(b0.has(u)&&r("presentoir-presse",w,.3,.45,[-.25,.27],M,E),rf.has(u)){if(e.some(U=>{let A=v0(i,U.x,U.z,Fn(-U.uz,U.ux));return A?.batiment===a&&A.arete===c}))continue;let D=0,P=i.lieu.architecture==="paris";for(let U of P?[0,2.1,-2.1,4.2,-4.2,6.3,-6.3]:[0,2.5,-2.5,5,-5]){if(D>=(u==="ice_cream"?1:P?6:3)||l+U<1||l+U>v-1)continue;let A=r("table-terrasse",w,1.45,.95,[-.45,.45],M,[U,U+.5,U-.5]);if(A!==null&&(D++,D!==2&&!Un(i,...w.p(A,1.45),tf))){let[R,C]=w.p(A,1.45);i.poses.push({piece:"parasol",x:R,y:i.hauteur(R,C),z:C,cap:_,teinte:M,invente:!0})}}}}let s=t.flatMap(a=>{let c=[];for(let l=0;l+3<a.p.length;l+=2){let[u,h,d,f]=a.p.slice(l,l+4),g=Math.hypot(d-u,f-h);for(let b=1;b<g;b+=2)c.push({x:u+(d-u)*b/g,z:h+(f-h)*b/g,nx:-(f-h)/g,nz:(d-u)/g})}return c});if(!i.poses.some(a=>a.piece==="kiosque-journaux")){let a=s.flatMap(c=>[-1,1].flatMap(l=>[4.6,5.4,6.2,7].map(u=>[c.x+c.nx*l*u,c.z+c.nz*l*u]))).sort((c,l)=>Math.hypot(...c)-Math.hypot(...l));for(let[c,l]of a)if(Pn(i,c,l).d>3.4&&M0(i,c,l,!0))break}let o=[];for(let a of s)for(let c of[-1,1]){let l=3.4;for(;l<9&&!x0.has(i.sol(a.x+a.nx*c*(l-.6),a.z+a.nz*c*(l-.6)));)l+=.25;let u=a.x+a.nx*c*l,h=a.z+a.nz*c*l,d=new Mn(u,h,Fn(a.nx*c,a.nz*c));l>=9||i.sol(u,h)==="cour"||o.some(([f,g])=>Math.hypot(f-u,g-h)<15)||Pn(i,u,h).d<2.8||Un(i,u,h,4.71)||!Xi(i,d,-.5,.5,-.5,.5)||!Si(i,d,-1.3,1.3,-.45,.45,.6)||!Si(i,d,-.5,.5,.45,.45+Yr+.2,.12)||(o.push([u,h]),i.poses.push({piece:"bac-fleurs",x:u,y:i.hauteur(u,h),z:h,cap:Fn(a.nx,a.nz),teinte:Math.floor(qr(u,h)*3),invente:!0}),i.ajouterRond([u,h,.52]))}}function X_(i){if(!i.lieu.habillage.length)return;let e=new Set(["herbe"]),t=Math.min(i.d.jouable,280),n=[];for(let r=-t;r<=t&&n.length<8;r+=2)for(let s=-t;s<=t&&n.length<8;s+=2){if(i.sol(s,r)!=="herbe"||Math.hypot(s,r)>t||n.some(([f,g])=>Math.hypot(f-s,g-r)<32))continue;let o=Pn(i,s,r).d;if(o<2.6||o>9||Un(i,s,r,5.25))continue;let a=new Mn(s,r,0);if(!Si(i,a,-1.7,1.7,-1.7,1.7,.7,e)||!Xi(i,a,-1.2,1.2,-1.2,1.2))continue;n.push([s,r]);let c=Math.floor(qr(s,r)*3),l=i.hauteur(s,r);i.poses.push({piece:"massif-rond",x:s,y:l-.02,z:r,cap:0,teinte:c,invente:!0}),i.ajouterRond([s,r,1.25]);let u=Pn(i,s,r),h=Fn(u.x-s,u.z-r),d=new Mn(s,r,h);for(let f of[-1,1])if(!Un(i,...d.p(f*5.1,0),7.2)&&Si(i,d,f>0?2:-8.2,f>0?8.2:-2,-.4,.4,.5,e)&&Xi(i,d,f>0?2:-8.2,f>0?8.2:-2,-.3,.3)){for(let g=0;g<3;g++){let[b,p]=d.p(f*(3.1+2*g),0);i.poses.push({piece:"massif-bande",x:b,y:i.hauteur(b,p)-.02,z:p,cap:h,teinte:c,invente:!0})}$s(i,d,f>0?2.1:-8.1,f>0?8.1:-2.1,-.3,.3);break}}}function af(i,e){return i.commerces.length||V_(i,i.d.rues.filter(t=>i.lieu.habillage.includes(t.n))),!i.d.complement&&!i.commerces.length&&!i.remplaces.size?e:e.filter(t=>{let n=Fn(-t.uz,t.ux),r=v0(i,t.x,t.z,n);return!Un(i,t.x,t.z,5.35)&&Xi(i,new Mn(t.x,t.z,n),-.95,.95,-.95,.95)&&!!r&&y0(i,r.batiment,r.arete,r.u-.95,r.u+.95)&&ef(i,r.batiment,r.arete,r.u-.95,r.u+.95).every(s=>rf.has(s))})}function S0(i,e){k_(i);for(let t of e){let n=Fn(-t.uz,t.ux),r=i.hauteur(t.x,t.z);i.poses.push({piece:"table-terrasse",x:t.x,y:r,z:t.z,cap:n,teinte:t.teinte,invente:!0}),t.parasol&&!Un(i,t.x,t.z,tf)&&i.poses.push({piece:"parasol",x:t.x,y:r,z:t.z,cap:n,teinte:t.teinte,invente:!0})}G_(i);for(let{batiment:t,arete:n,u:r,genre:s}of i.commerces){let o=i.metiers.get(t)??[];o.push({arete:n,u:r,genre:s}),i.metiers.set(t,o)}W_(i,e),X_(i),i.lieu.architecture==="paris"&&Lm(i,{repere:(t,n,r)=>new Mn(t,n,r),libre:Si,horsBoucle:Xi,bloquer:$s,capDe:Fn,hasard:qr,passage:Yr})}var ni=.5,js=4,Ys=16;function $_(i,e){let t=new DataView(i);if(t.getUint32(0,!1)!==1397705814)throw new Error("sols.bin : en-t\xEAte inconnu");let n=t.getUint32(4,!0),r=8+4*n,s=[];for(let a=0;a<n;a++){let c=t.getUint32(8+4*a,!0),l=new Int16Array(i.slice(r,r+c*4)),u=new Float32Array(l.length);for(let h=0;h<u.length;h++)u[h]=l[h]/80;s.push(u),r+=c*4}let o=s.pop();if(s.length!==e.length)throw new Error("sols.bin : nombre de classes inattendu");return{classes:e,triangles:s,bordures:o}}var cf=class{d;garees;lieu;repris=new Map;remplaces=new Set;poses=[];metiers=new Map;commerces=[];garni=!1;boucle=[];monuments=[];facades=[];fin;parc;n;largeur;classe;marche;segments=[];ronds=[];grille=new Map;enclos=[];contours=new Map;constructor(e,t,n=i0,r=[]){this.garees=r,this.d=e,this.lieu=n,this.n=Math.round(2*e.demi/e.maille)+1,this.largeur=Math.round(2*e.demi/ni),this.classe=new Uint8Array(this.largeur*this.largeur),t.triangles.forEach((c,l)=>this.peindre(c,l+1));let s=e.classesSol.indexOf("route")+1,o=this.largeur;this.marche=new Float32Array(o*o);for(let c=1;c<o-1;c++)for(let l=1;l<o-1;l++){let u=0;for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++)u+=this.classe[(c+h)*o+l+d]===s?0:1;this.marche[c*o+l]=u/9*e.trottoir}let a=r.map(({x:c,z:l,cap:u})=>{let h=Math.cos(u),d=Math.sin(u);return[[-.92,-2.16],[.92,-2.16],[.92,2.16],[-.92,2.16]].flatMap(([f,g])=>[c+h*f+d*g,l+d*f-h*g])});for(let c of[...e.contour,...a])this.indexerContour(c,!1)}sansPieces=()=>{};marquer(){let e=this.segments.length,t=this.ronds.length,n=this.enclos.length;return()=>{let r=this.segments.length,s=this.ronds.length,o=new Set(this.enclos.slice(n));return()=>{for(let a of this.grille.values())a.s=a.s.filter(c=>c<e||c>=r),a.r=a.r.filter(c=>c<t||c>=s);for(let a of this.contours.values())for(let c=a.length-1;c>=0;c--)o.has(a[c].p)&&a.splice(c,1);for(let a=this.enclos.length-1;a>=0;a--)o.has(this.enclos[a])&&this.enclos.splice(a,1)}}}ajouterContour(e){this.enclos.push(e),this.indexerContour(e,!0)}indexerContour(e,t){let n=1/0,r=1/0,s=-1/0,o=-1/0;for(let c=0;c<e.length;c+=2){let l=(c+2)%e.length,u=e[c],h=e[c+1];this.ajouterSegment([u,h,e[l],e[l+1]]),n=Math.min(n,u),s=Math.max(s,u),r=Math.min(r,h),o=Math.max(o,h)}let a={plein:t,p:e,b:[n,r,s,o]};for(let c=Math.floor(r/Ys);c<=Math.floor(o/Ys);c++)for(let l=Math.floor(n/Ys);l<=Math.floor(s/Ys);l++){let u=c*1024+l,h=this.contours.get(u);h?h.push(a):this.contours.set(u,[a])}}peindre(e,t){let n=this.largeur,r=this.d.demi;for(let s=0;s<e.length;s+=6){let o=(e[s]+r)/ni-.5,a=(e[s+1]+r)/ni-.5,c=(e[s+2]+r)/ni-.5,l=(e[s+3]+r)/ni-.5,u=(e[s+4]+r)/ni-.5,h=(e[s+5]+r)/ni-.5,d=Math.max(0,Math.ceil(Math.min(a,l,h))),f=Math.min(n-1,Math.floor(Math.max(a,l,h)));for(let g=d;g<=f;g++){let b=1/0,p=-1/0,m=(x,v,y,S)=>{if(v<=g&&S>=g||S<=g&&v>=g){let _=S===v?x:x+(g-v)*(y-x)/(S-v);b=Math.min(b,_,S===v?y:_),p=Math.max(p,_,S===v?y:_)}};m(o,a,c,l),m(c,l,u,h),m(u,h,o,a);for(let x=Math.max(0,Math.ceil(b));x<=Math.min(n-1,Math.floor(p));x++)this.classe[g*n+x]=t}}}cellules(e,t,n,r,s){for(let o=Math.floor(t/js);o<=Math.floor(r/js);o++)for(let a=Math.floor(e/js);a<=Math.floor(n/js);a++){let c=(o+512)*1024+a+512,l=this.grille.get(c);l||this.grille.set(c,l={s:[],r:[]}),s(l)}}ajouterSegment(e){let t=this.segments.push(e)-1;this.cellules(Math.min(e[0],e[2])-1,Math.min(e[1],e[3])-1,Math.max(e[0],e[2])+1,Math.max(e[1],e[3])+1,n=>n.s.push(t))}ajouterRond(e){let t=this.ronds.push(e)-1;this.cellules(e[0]-e[2]-1,e[1]-e[2]-1,e[0]+e[2]+1,e[1]+e[2]+1,n=>n.r.push(t))}voisinage(e,t){return this.grille.get((Math.floor(t/js)+512)*1024+Math.floor(e/js)+512)}terrain(e,t,n){if(this.fin){let x=n??this.fin.region(e,t);if(x>=0)return this.fin.hauteur(e,t,x)}let{demi:r,maille:s,relief:o}=this.d,a=this.n,c=Math.min(a-1.000001,Math.max(0,(e+r)/s)),l=Math.min(a-1.000001,Math.max(0,(t+r)/s)),u=Math.floor(c),h=Math.floor(l),d=c-u,f=l-h,g=o[h*a+u],b=o[h*a+u+1],p=o[(h+1)*a+u],m=o[(h+1)*a+u+1];return(d>=f?g+(b-g)*d+(m-b)*f:g+(m-p)*d+(p-g)*f)/100}case_(e,t){let n=this.largeur,r=this.d.demi,s=Math.min(n-1,Math.max(0,Math.floor((e+r)/ni)));return Math.min(n-1,Math.max(0,Math.floor((t+r)/ni)))*n+s}sol(e,t){let n=this.classe[this.case_(e,t)];return n===0?"bati":this.d.classesSol[n-1]}hauteur(e,t){let n=this.largeur,r=this.d.demi,s=Math.min(n-2,Math.max(0,(e+r)/ni-.5)),o=Math.min(n-2,Math.max(0,(t+r)/ni-.5)),a=Math.floor(s),c=Math.floor(o),l=s-a,u=o-c,h=this.marche,d=(h[c*n+a]*(1-l)+h[c*n+a+1]*l)*(1-u)+(h[(c+1)*n+a]*(1-l)+h[(c+1)*n+a+1]*l)*u;return this.terrain(e,t)+d}dansBatiment(e,t){let n=!1,r=this.contours.get(Math.floor(t/Ys)*1024+Math.floor(e/Ys));if(!r)return!1;for(let{p:s,b:o,plein:a}of r){let c=!1;if(!(e<o[0]||e>o[2]||t<o[1]||t>o[3])){for(let l=0,u=s.length-2;l<s.length;u=l,l+=2){let h=s[l],d=s[l+1],f=s[u],g=s[u+1];d>t!=g>t&&e<(f-h)*(t-d)/(g-d)+h&&(c=!c)}if(c&&a)return!0;c&&(n=!n)}}return n}degagement(e,t){let n=this.voisinage(e,t),r=1;if(!n)return r;for(let s of n.s)r=Math.min(r,ti(e,t,this.segments[s]));for(let s of n.r){let o=this.ronds[s];r=Math.min(r,Math.hypot(e-o[0],t-o[1])-o[2])}return r}};function Ol(i){return i.lieu.paysage||i.d.eau.length||Math.max(...i.d.relief)-Math.min(...i.d.relief)>=800?null:i.terrain(0,0)-1.6}function ti(i,e,t){let n=t[2]-t[0],r=t[3]-t[1],s=Math.min(1,Math.max(0,((i-t[0])*n+(e-t[1])*r)/(n*n+r*r||1)));return Math.hypot(i-t[0]-n*s,e-t[1]-r*s)}var E0={banc:.55,corbeille:.28,arceaux:.4,fontaine:1.1,borne:.3,boite:.35,lampadaire:.16,potelet:.1,arbre:.32};function j_(i){let e=(r,s)=>{for(let o of i.d.rues)for(let a=0;a+3<o.p.length;a+=2)if(ti(r,s,[o.p[a],o.p[a+1],o.p[a+2],o.p[a+3]])<2.4)return!0;return!1},t=[],n=(r,s)=>["paves","dalles"].includes(i.sol(r,s));for(let r of i.d.batiments){if(!r.c||!["cafe","restaurant","bar"].includes(r.c)||t.length>40)continue;let s=r.p.length/2;for(let o=0;o<s;o++){if(r.m[o]?.[1]!==1)continue;let a=(o+1)%s,c=r.p[a*2],l=r.p[a*2+1],u=r.p[o*2]-c,h=r.p[o*2+1]-l,d=Math.hypot(u,h);if(d<4.5)continue;let f=u/d,g=h/d,b=(y,S)=>[c+f*y-g*S,l+g*y+f*S],p=b(d/2,2),m=b(d/2,9.5);if(Math.hypot(p[0],p[1])>200||!n(...p)||!n(...m))continue;let x=Math.abs(Math.round(c*7+l))%3,v=0;for(let y=1.4;y<d-1.2;y+=2.7,v++){let S=i.d.complement?[0,.3,-.3,.6,-.6,.9,-.9,1.2,-1.2,1.5,-1.5]:[0];for(let _ of S){if(y+_<1||y+_>d-1)continue;let[w,M]=b(y+_,1.95);if(i.degagement(w,M)<.95||i.dansBatiment(w,M)||e(w,M))continue;let E={x:w,z:M,ux:f,uz:g,teinte:x,parasol:(v+x)%3!==2};if(!(i.d.complement&&(!n(w,M)||t.some(D=>Math.hypot(D.x-w,D.z-M)<2)||!af(i,[E]).length))){t.push(E);break}}}break}}return t}function Y_(i){for(let[n,r,s]of i.d.mobilier)i.ajouterRond([r,s,E0[n]??.3]);for(let[n,r]of i.d.arbres)i.ajouterRond([n,r,E0.arbre]);for(let n of i.lieu.monuments)n.rayon&&i.ajouterRond([n.x,n.z,n.rayon]);for(let[n,r]of i.lieu.decor.bacs)i.ajouterRond([n,r,.45]);let e=af(i,j_(i));for(let n of e)i.ajouterRond([n.x,n.z,.95]);let t=i.marquer();return S0(i,e),i.sansPieces=t(),e}function q_(i){let e=i.classes.indexOf("herbe"),t=i.classes.indexOf("paves"),n=i.triangles[e],r=i.triangles[t];if(!n||!r)return;let s=[],o=0;for(let c=0;c<n.length;c+=6){let l=(n[c]+n[c+2]+n[c+4])/3-84.06,u=(n[c+1]+n[c+3]+n[c+5])/3+55.05,h=.616*l+.788*u,d=.788*l-.616*u;if(h>-38&&h<38&&d>-18&&d<(h>20?13:10))for(let f=c;f<c+6;f++)s.push(n[f]);else o!==c&&n.copyWithin(o,c,c+6),o+=6}let a=new Float32Array(r.length+s.length);a.set(r),a.set(s,r.length),i.triangles[t]=a,i.triangles[e]=n.subarray(0,o)}function T0(i,e,t,n,r=[],s=null,o,a=[],c=null){if(i.schema!=="zone3d.velo.v1")throw new Error("Quartier : format inconnu");let l=$_(e,i.classesSol),u=c?c.avant(i,l):l;t?.architecture==="paris"&&Nm(i),t?.architecture==="paris"&&n&&(n=Dm(n,r)),t?.id==="colmar"&&(q_(u),i={...i,arbres:[...i.arbres,[-120.7,69.3,9.3,"tilia"],[-121.7,79.8,5.1,"sophora"],[-130.4,78.2,5.7,"tilia"],[-132.6,90.6,6.6,"sophora"],[-134.5,102.2,4.7,"tilia"]]});let h=new cf(i,u,t,n);h.boucle=r,h.facades=a,h.monuments=[...i.speciaux.map(f=>f.p),...e0(s,i)],c?.apres(h);let d=o?.(h,s)??[];return i.batiments.forEach((f,g)=>{if(!h.remplaces.has(g))for(let b of f.v??[])h.ajouterContour(Km(b))}),{quartier:h,sols:u,speciaux:d,tables:Y_(h)}}xt();xt();var hf=[[1,44,31,43],[30,44,73,24],[88,17,142,-29],[69,3,107,-27],[-117,59,-128,118],[-128,56,-139,119],[45,-145,83,-78],[-81,29,-1,28]],w0=1024,Vl=192,ff=hf.length*Vl+256,A0=new WeakMap;function R0(i){let e=A0.get(i);if(e)return e;let t=document.createElement("canvas");t.width=w0,t.height=ff;let n=t.getContext("2d");for(let[s,[o,a,c,l]]of hf.entries()){let u=Math.hypot(c-o,l-a),h=(c-o)/u,d=(l-a)/u;n.save(),n.translate(0,t.height-s*Vl),n.scale(w0/u,-Vl/22),n.beginPath(),n.rect(0,0,u,22),n.clip();let f=(g,b,p,m,x)=>{n.fillStyle=g,n.fillRect(b,p,m,x)};f("#8194ad",0,0,u,22),f("#5e493a",0,0,u,1.42);for(let g of i.facades){let b=g.pose.o,p=g.pose.u,m=(b[0]-o)*h+(b[1]-a)*d,x=p[0]*h+p[1]*d,v=(b[0]-o)*d-(b[1]-a)*h,y=g.largeur.v*x,S=g.hauteur.v;if(Math.abs(v)>4.8||Math.abs(x)<.65||Math.max(m,m+y)<0||Math.min(m,m+y)>u)continue;let _=g.decor?.pans?.filter(w=>w.arete===g.aretes[0])??[];f(g.couleur_mur.v,m,1.42,y,S),f("#593c30",m,S+1.42,y,Math.min(5,S*.6));for(let w of _){let M=m+y*w.debut,E=y*(w.fin-w.debut);if(f(w.mur,M,1.42,E,S),w.genre==="halle")for(let D=0;D<w.travees;D++)f("#673f38",M+(D+.15)*E/w.travees,2.4,.7*E/w.travees,S-.9);if(w.bois){for(let D=w.premier;D<=w.etages;D++)f(w.bois,M,1.42+D*S/(w.etages+1),E,.26);for(let D=0;D<=w.travees*2;D++)f(w.bois,M+D*E/(w.travees*2),1.42+w.premier*S/(w.etages+1),.18,S*(1-w.premier/(w.etages+1)))}}for(let w of g.ouvertures.lignes)for(let[M,E,D,P]of w)f("#3b3532",m+(M-D/2)*x,1.42+E,D*x,P)}n.restore()}let r=new Ut(t);return r.colorSpace=ot,A0.set(i,r),r}function C0(i,e,t,n){let r=R0(i);n?.garder(r),e.color.set(1910828),e.roughness=.48,e.envMapIntensity=.21,e.customProgramCacheKey=()=>"lauch",e.onBeforeCompile=o=>{o.uniforms.uQuais={value:r},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vEau;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEau=position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vEau;
      uniform sampler2D uQuais;
      void rive(vec2 a,vec2 b,float i,vec3 r,inout vec3 hit) {
        vec2 n=vec2(r.z,-r.x), e=b-a;
        float den=dot(n,e);
        if(abs(den)<.0001) return;
        float u=dot(n,vEau.xz-a)/den;
        float t=dot(a+u*e-vEau.xz,r.xz)/max(.0001,dot(r.xz,r.xz));
        if(t>.0 && t<hit.z && u>=0. && u<=1. && t*r.y<21.95)
          hit=vec3(u,(i+t*r.y/22.)*${(Vl/ff).toFixed(8)},t);
      }`).replace("#include <opaque_fragment>",`
        vec3 r=normalize(vEau-cameraPosition); r.y=abs(r.y);
        vec2 p=vEau.xz;
        float souffle=sin(p.x*.8+p.y*.193)+sin(p.y*1.5-p.x*.35);
        p+=.164*vec2(souffle,sin(p.x*1.69+p.y*.85));
        float ride=sin(p.x*19.+p.y*32.+sin(p.x*7.14+souffle))*sin(p.x*2.7-p.y*8.);
        float vague=sin(p.x*9.1-p.y*15.7+ride+souffle);
        float loin=1.-smoothstep(.24,1.74,length(fwidth(p)));
        r.xz+=vec2(ride,vague)*.009*loin;
        r.y=max(.001,r.y+(.004*vague+.006*ride)*loin);
        vec3 hit=vec3(.5,.5,90.);
        ${hf.map(([a,c,l,u],h)=>`rive(vec2(${a}.,${c}.),vec2(${l}.,${u}.),${h}.,r,hit);`).join(`
`)}
        vec3 ciel=vec3(.19,.254,.32)*(.94+.028*souffle+.025*vague*loin);
        vec3 maison=texture2D(uQuais,hit.xy,-.9).rgb;
        vec3 reflet=mix(maison,ciel,smoothstep(55.,89.,hit.z));
        float fresnel=.26+.46*pow(1.-min(r.y,1.),2.);
        outgoingLight=mix(outgoingLight*.22+vec3(.008,.010,.009),reflet*vec3(.64,.63,.61),fresnel);
        outgoingLight+=.002*(vague+ride)*loin;
        #include <opaque_fragment>`)};let s=t.onBeforeCompile;t.customProgramCacheKey=()=>"paves-colmar",t.onBeforeCompile=(o,a)=>{s.call(t,o,a),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 pave=vec2(vMonde.x*.82-vMonde.z*.57,vMonde.x*.57+vMonde.z*.82)*vec2(4.,6.);
      float lire=1.-smoothstep(.15,.83,length(fwidth(pave)));
      pave.x+=.5*mod(floor(pave.y),2.);
      vec2 joint=abs(fract(pave)-.5);
      float usure=fract(52.982*fract(dot(floor(pave),vec2(.06711,.005837))));
      float creux=smoothstep(.425,.50,max(joint.x,joint.y));
      diffuseColor.rgb*=mix(vec3(1.),vec3(1.09,1.,.94)*(.85+.26*usure-.24*creux),lire);
      #include <roughnessmap_fragment>`)}}var lf=[51,53,48],$i=[110,70,43],df=[155,121,102],uf=class extends fn{bouquets=new fn;neige=!1;fleurir(e,t){let n=this.bouquets.geometrie();if(!n)return;let r=document.createElement("canvas");r.width=1024,r.height=256;let s=r.getContext("2d"),o=491,a=()=>(o=16807*o%2147483647)/2147483647;function c(h,d,f,g,b){s.fillStyle=b,s.beginPath(),s.ellipse(h,d,g,g*.65,f,0,Math.PI*2),s.fill()}for(let h=0;h<4;h++){if(s.save(),s.translate(h*256,0),this.neige){s.beginPath(),s.rect(1,1,254,254),s.clip();for(let d=0;d<26;d++){let f=d*2.4+a()*.32,g=Math.cos(f),b=Math.sin(f),p=95+a()*66,m=113+a()*32,x=51+a()*59;s.lineCap="round";for(let v=0;v<22;v++){let y=v/22,S=p+g*x*y,_=m+b*x*y+y*y*14;for(let w of[-1,1]){let M=f+w*(.44+a()*.8),E=8+19*(1-y)+6*a();s.lineWidth=2+a()*3,s.strokeStyle=["#123f33","#295843","#51734b","#337056"][Math.floor(a()*4)],s.beginPath(),s.moveTo(S,_),s.lineTo(S+Math.cos(M)*E,_+Math.sin(M)*E),s.stroke()}b<-.18&&d%3&&v>3&&v<20&&a()>.32&&c(S,_-5,f,4+10*a(),v%3?"#dce7ed":"#f5faff")}}for(let d=0;d<8;d++){let f=34+a()*188,g=74+a()*99;for(let b=0;b<5;b++){let p=f+23*a()-11,m=g+26*a()-13;c(p,m,.6,6+a()*2,b%2?"#c61c27":"#ed3520"),c(p-1,m-2,0,2,"#ffbe8e")}}s.restore();continue}for(let d=0;d<20;d++){let f=42+a()*172,g=57+99*a(),b=3*(a()-.5);s.strokeStyle="#4a662a",s.lineWidth=2,s.beginPath(),s.moveTo(128,197),s.lineTo(f,g),s.stroke();for(let m=0;m<14;m++){let x=a()*6.28,v=34*a(),y=42+a()*46+Math.max(0,144-g)*.26;c(f+v*Math.cos(x),g+18+v*Math.sin(x),x,6+a()*10,"rgb("+y*.68+","+y+","+y*.44+")")}if(d<5)continue;let p=h===2&&d%2===0?["#ffd7af","#fff9e9"]:(d+h)%4?["#ad0929","#e8243d","#ff4653"]:["#b82159","#ed5680","#ffa2b0"];for(let m=0;m<34;m++){let x=a()*6.28,v=19*Math.sqrt(a());c(f+Math.cos(x)*v,g-8+Math.sin(x)*v,x,3+a()*4,p[Math.floor(a()*p.length)])}for(let m=0;m<4;m++)c(f+b*4,g+29+m*14,m*2,8,"#638734")}s.restore()}let l=R0(t);l.image.getContext("2d").drawImage(r,0,0),l.needsUpdate=!0;let u=new Ze(n,new nt({map:l,alphaTest:.39,side:lt,roughness:.89}));u.receiveShadow=!0,e.add(u)}};function Hl(i,e,t,n,r){e.boite(i,-.02,.08,e.L+.02,.21,-.26,.04,df,1,"fghd");let s=(h,d)=>{e.boite(i,0,h,e.L,h+d,-.112,-.067,lf)};i.neige&&e.boite(i,0,1.135,e.L,1.175,-.128,-.052,[222,231,247]),s(1.09,.045),s(.5,.022),s(.82,.021);let o=Math.max(1,Math.round(e.L/(t?.34:1.75)));for(let h=0;h<o;h++){let d=h*e.L/o,f=t?.013:.021;e.boite(i,d-f,.18,d+f,1.13,-.09-f,-.09+f,lf)}if(!n||e.L<1.6)return;let a=e.L*.5,c=t?Math.min(1.47,a-.08):.59;i.neige?(e.boite(i,a-c,.91,a+c,1.045,-.06,.22,[75,54,46]),e.boite(i,a-c-.02,1.045,a+c+.02,1.105,-.076,.234,[229,235,247])):e.boite(i,a-c,.78,a+c,1.06,-.07,.27,$i);let l=Math.ceil(c*3.4),u=Math.round(e.L*71);for(let h=0;h<l;h++){let d=a-c+(h+.5)*c*2/l;for(let f of r?[-1,1]:[-1,0,1]){let g=(h+f+u+4)%4,b=1.325+.06*Math.sin(13*d+3*f),p=.11+f*.09,m=.11+f*.31,x=(i.neige?.32:.41)+.042*Math.cos(d*6);i.bouquets.quad(e.p(d-x,.69,p),e.p(d+x,.69,p),e.p(d+x,b,m),e.p(d-x,b,m),e.n,[g/4,1-256/ff,(g+1)/4,1],[255,255,255])}}}function P0(i,e){let t=new uf;t.neige=$r.has(i.d.batiments);let n=new Be(-135.25,99,-132.75,81,i.terrain(-134,89));for(let d=0;d<3;d++){let f=d*6,g=d===1?2.45:1.77;n.boite(t,f,-.25,f+6,g,-.44,.14,[164,120,92]),t.quad(n.p(f,g,.54),n.p(f+6,g,.54),n.p(f+6,g+1.23,-1.7),n.p(f,g+1.23,-1.7),[n.nx*.48,.875,n.nz*.48],[0,0,1,1],d===1?[142,68,43]:[121,59,39]);for(let b=0;b<4;b++)n.plat(t,f+.32+1.5*b,.24,f+1.23+1.5*b,g-.2,.16,[68,48,35],1)}let r=new Be(76.5,-1.2,89.9,-11.72,i.terrain(83,-6)-.96),s=[131,43,42];r.boite(t,0,-.31,r.L,.05,-.96,1.11,s);for(let d=0;d<6;d++){let f=d*r.L/6+.93;r.boite(t,f-.35,.05,f+.35,.54,.04,.68,$i),r.boite(t,f-.48,.54,f+.48,.61,-.1,.76,[218,180,118]);let g=r.p(f-1.03,0,1.05),b=r.p(f+1.03,0,1.05);Hl(t,new Be(g[0],g[2],b[0],b[2],g[1]),!1,!0,e)}let o=new Be(100.2,-21.6,104.1,-24.7,i.terrain(102,-23));for(let d=0;d<8;d++){let f=.12-d*.18;o.boite(t,0,-1.58,o.L,f,.28*d,.28*(d+1),df)}let a=new Be(25,30.96,15,29.88,i.terrain(20,30));a.boite(t,0,-.17,a.L,.1,-.22,3.8,$i);for(let d=0;d<4;d++){let f=1.2+2.55*d;a.boite(t,f-.1,-1.7,f+.1,.1,3.3,3.55,$i),a.boite(t,f-.07,.1,f+.07,.81,1.82,1.96,lf),a.boite(t,f-.51,.77,f+.51,.85,1.39,2.41,[216,176,128]);for(let g of[f-.85,f+.85]){a.boite(t,g-.21,.47,g+.21,.54,1.68,2.1,$i);for(let b of[g-.19,g+.15])a.boite(t,b,.1,b+.04,.93,2.02,2.08,$i);a.boite(t,g-.21,.75,g+.21,.95,2,2.07,$i)}}let c=new Be(25,30.96,15,29.88,i.terrain(20,30)+.07);for(let d of[.15,a.L-.15])a.boite(t,d-.055,0,d+.055,2.68,.1,.2,$i),a.boite(t,d-.055,0,d+.055,2.68,3.44,3.55,$i);let l=[238,213,162];for(let d=0;d<16;d++){let f=a.L*d/16;c.boite(t,f,2.54,f+a.L/16,2.63,-.15,3.89,d%2?l:[244,228,193]),c.boite(t,f,2.35,f+a.L/16,2.54,3.82,3.9,l)}let u=a.p(0,0,3.65),h=a.p(a.L,0,3.65);return Hl(t,new Be(u[0],u[2],h[0],h[2],u[1]),!1,!1,e),t}function pf(i,e,t){let n=[29,31,26],r=[193,151,121],s=e.L>=7?2:1,o=e.L/s,a=o*.46;for(let c=0;c<s;c++){let l=o*(c+.5),u=(h,d)=>e.p(l-(a+d)*Math.cos(h),-t-.12+(t-.14+d)*Math.sin(h),d>0?.43:.065);for(let h=0;h<18;h++){let d=Math.PI*h/18,f=Math.PI*(h+1)/18,g=u(d,0),b=u(f,0);i.quad([g[0],g[1]-1.7,g[2]],[b[0],b[1]-1.7,b[2]],b,g,e.n,[0,0,1,1],n,.55,1);let p=h%3===0?[171,126,99]:h%3===1?r:[204,162,130],m=E=>[E[0]+e.nx*.363,E[1],E[2]+e.nz*.363],x=m(g),v=m(b),y=(d+f)*.5,S=[Math.cos(y)*e.ux,-Math.sin(y),Math.cos(y)*e.uz];i.quad(g,b,v,x,S,[0,0,1,1],[108,82,72],.27,.83),i.quad(x,v,u(f-.008,.21),u(d,.21),e.n,[0,0,1,1],p,.74,1);let _=u(d,.21),w=u(f,.21),M=E=>[E[0]-e.nx*.42,E[1],E[2]-e.nz*.42];i.quad(_,w,M(w),M(_),[0,1,0],[0,0,1,1],p,.9,.57)}e.boite(i,l-.14,-.38,l+.14,.02,.1,.49,r)}s===2&&(e.boite(i,o-.18,-t-.16,o+.18,-.78,.09,.45,df),e.boite(i,o-.24,-.87,o+.24,-.72,.085,.49,r)),e.boite(i,0,-.045,e.L,.1,0,.12,r)}var kl=1,I0=2;function L0(i,e){let t=new DataView(e);if(i.schema!=="zone3d.paysage.v1"||t.getUint32(0,!1)!==1514950473)throw new Error("paysage : format inconnu");let n=t.getUint32(4,!0),r=t.getFloat32(8,!0);return{reperes:i.reperes,quai:i.quai,ponts:i.ponts,murs:i.murs,rangs:i.rangs,forts:i.forts,n,pas:r,demi:(n-1)*r/2,h:new Int16Array(e.slice(12,12+2*n*n)),nature:new Uint8Array(e.slice(12+2*n*n))}}function D0(i,e,t,n){if(Math.max(Math.abs(t),Math.abs(n))<i.d.demi)return i.terrain(t,n);let r=Math.min(e.n-1.001,Math.max(0,(t+e.demi)/e.pas)),s=Math.min(e.n-1.001,Math.max(0,(n+e.demi)/e.pas)),o=Math.floor(r),a=Math.floor(s),c=r-o,l=s-a,u=d=>e.h[d]/10,h=a*e.n+o;return(u(h)*(1-c)+u(h+1)*c)*(1-l)+(u(h+e.n)*(1-c)+u(h+e.n+1)*c)*l}var ji=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function Z_(i,e){let t=Math.floor(i),n=Math.floor(e),r=a=>a*a*(3-2*a),s=r(i-t),o=r(e-n);return(ji(t,n)*(1-s)+ji(t+1,n)*s)*(1-o)+(ji(t,n+1)*(1-s)+ji(t+1,n+1)*s)*o}function K_(i,e,t,n,r=!1){let{n:s,pas:o,demi:a}=e,c=i.d.demi,l=[],u=[],h=[],d=[[],[],[],[],[],[],[],[]],f=(R,C)=>d[Math.min(7,Math.floor((Math.atan2(C,R)/Math.PI+1)*4))],g=new Int32Array(s*s).fill(-1),b=[new De(4020778),new De(5205555),new De(3099178)],p=[new De(9082200),b[0],new De(7702090),new De(8622431)],m=new De;r&&(p[0].set(7043646),p[2].set(5599279),p[3].set(6715455));let x=(R,C)=>{let L=0;for(let T=-1;T<=1;T++)for(let N=-1;N<=1;N++)L+=e.nature[Math.min(s-1,Math.max(0,C+T))*s+Math.min(s-1,Math.max(0,R+N))]===kl?1:0;return L/9},v=(R,C)=>{let L=C*s+R;if(g[L]>=0)return g[L];let T=R*o-a,N=C*o-a,F=Math.max(Math.abs(T),Math.abs(N))<=c+.1,V=e.nature[L],z=ji(T,N),X=V===kl&&!F?(11+5*z)*(r?x(R,C)**1.5:1):0;l.push(T,F?i.terrain(T,N)-.15:e.h[L]/10+X,N);let ee=Z_(T/130,N/130)*1.6-.3;return V===kl?m.copy(b[2]).lerp(ee<.5?b[0]:b[1],Math.min(1,Math.max(0,ee<.5?ee*2:ee))):m.copy(p[V]),V===I0&&m.offsetHSL(.02*(ji(Math.round(T/50),Math.round(N/70))-.5),0,.06*(ji(Math.round(T/50),Math.round(N/70))-.5)),m.multiplyScalar(.92+.16*z),u.push(m.r,m.g,m.b),h.push(V===kl&&!F?1:V===I0?.35:.12),g[L]=l.length/3-1},y=n?1:0,S=n?2:1,_=s-1-y;for(let R=y;R+S<=_;R+=S)for(let C=y;C+S<=_;C+=S){let L=(C+S/2)*o-a,T=(R+S/2)*o-a;if(Math.max(Math.abs(L),Math.abs(T))<c)continue;let N=v(C,R),F=v(C+S,R),V=v(C,R+S),z=v(C+S,R+S),X=f(L,T);(C+R)/S%2>=1?X.push(N,V,F,F,V,z):X.push(N,V,z,N,z,F)}let w=(R,C)=>{let L=v(R,C),T=l[L*3],N=l[L*3+2],F=l.length/3;return l.push(T*1.4,l[L*3+1]+8,N*1.4),u.push(u[L*3],u[L*3+1],u[L*3+2]),h.push(.6),[L,F]},M=[],E=2*S;for(let R=y;R<_;R+=E)M.push([R,y]);for(let R=y;R<_;R+=E)M.push([_,R]);for(let R=_;R>y;R-=E)M.push([R,_]);for(let R=_;R>y;R-=E)M.push([y,R]);let D=M.map(([R,C])=>w(R,C));D.forEach(([R,C],L)=>{let[T,N]=D[(L+1)%D.length];f((l[R*3]+l[T*3])/2,(l[R*3+2]+l[T*3+2])/2).push(R,T,N,R,N,C)});let P=new tt;if(P.setAttribute("position",new Ke(l,3)),P.setAttribute("color",new Ke(u,3)),P.setAttribute("poids",new Ke(h,1)),P.setIndex(d.flat()),P.computeVertexNormals(),n){let R=P.getAttribute("normal"),C=P.getAttribute("color");for(let L=0;L<R.count;L++){let T=.7+.75*Math.max(0,R.getX(L)*t.x+R.getY(L)*t.y+R.getZ(L)*t.z),N=(C.getX(L)+C.getY(L)+C.getZ(L))/3,F=V=>(V*.72+N*.28)*T;C.setXYZ(L,F(C.getX(L)),F(C.getY(L)),F(C.getZ(L)))}}let U=n?new $t({vertexColors:!0,side:lt}):new nt({vertexColors:!0,roughness:1,side:lt,envMapIntensity:.7});n?U.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute float poids;
varying float vPoids;
varying vec2 vSol;`).replace("#include <project_vertex>",`#include <project_vertex>
vPoids = poids; vSol = transformed.xz / 6.0;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vPoids; varying vec2 vSol;
float pH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float pBruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(pH(i), pH(i + vec2(1.0, 0.0)), f.x), mix(pH(i + vec2(0.0, 1.0)), pH(i + vec2(1.0, 1.0)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= mix(1.0, 0.7 + 0.6 * pBruit(vSol), vPoids);`)}:U.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute float poids;
varying float vPoids;
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vPoids = poids; vMonde = transformed;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vPoids; varying vec3 vMonde;
vec2 pHasard(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec3 pHouppier(vec2 p){ vec2 i = floor(p), f = fract(p); vec3 m = vec3(9.0);
  for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { vec2 g = vec2(float(a), float(b)), r = g + pHasard(i + g) * 0.8 - f; float d = dot(r, r); if (d < m.x) m = vec3(d, r); }
  return m; }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pH = pHouppier(vMonde.xz / 9.0), pG = pHouppier(vMonde.xz / 5.3 + 3.7);
        float pB = pHasard(floor(vMonde.xz / 31.0)).x;
        diffuseColor.rgb *= mix(1.0, (1.12 - 0.42 * min(0.8, pH.x)) * (1.08 - 0.3 * min(0.8, pG.x)) * (0.92 + 0.16 * pB), vPoids);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = normalize(normal - (viewMatrix * vec4(pH.y * 0.4 + pG.y * 0.35, 0.0, pH.z * 0.4 + pG.z * 0.35, 0.0)).xyz * vPoids);`)};let A=new Tt;for(let R of d)if(R.length){let C=new tt,L=new Map,T=["position","normal","color","poids"],N=[[],[],[],[]];C.setIndex(R.map(V=>{let z=L.get(V);return z===void 0&&(L.set(V,z=L.size),T.forEach((X,ee)=>{let G=P.getAttribute(X);for(let Z=0;Z<G.itemSize;Z++)N[ee].push(G.array[V*G.itemSize+Z])})),z})),T.forEach((V,z)=>C.setAttribute(V,new Ke(N[z],V==="poids"?1:3)));let F=new Ze(C,U);F.matrixAutoUpdate=!1,F.renderOrder=1,A.add(F)}return P.dispose(),A}function J_(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=s=>ji(s*1.7,s*.31);e.clearRect(0,0,512,256);for(let s=0;s<4;s++){let o=64+s*128+(t(s)-.5)*20;e.strokeStyle="#4a3726",e.lineWidth=7,e.beginPath(),e.moveTo(o,256),e.quadraticCurveTo(o+(t(s+9)-.5)*34,210,o+(t(s+5)-.5)*22,140),e.stroke()}e.fillStyle="#8b7a62",e.fillRect(2,4,9,252),e.lineWidth=1;let n=["#3d5526","#4a662b","#587433","#66823b","#7c9449","#33491f"];for(let s=0;s<2600;s++){let o=t(s+20)*512,a=6+t(s+700)**1.15*160+Math.sin(o*.05)*6,c=4+t(s+1300)*5;e.fillStyle=n[Math.floor(t(s+2100)*6)],e.beginPath(),e.ellipse(o,a,c,c*.75,t(s+3)*3.1,0,6.3),e.fill(),o<14&&(e.beginPath(),e.ellipse(o+512,a,c,c*.75,0,0,6.3),e.fill()),o>498&&(e.beginPath(),e.ellipse(o-512,a,c,c*.75,0,0,6.3),e.fill())}let r=new Ut(i);return r.wrapS=on,r.colorSpace=ot,r.anisotropy=4,r}function Q_(i,e,t){let n=[],r=[],s=[],o=[],l=t?9:6;for(let[f,g,b,p]of e.rangs){let m=Math.hypot(b-f,p-g),x=Math.max(1,Math.round(m/l)),v=(b-f)/m,y=(p-g)/m,S=ji(f,g);for(let _ of[-1,1]){let w=n.length/3;for(let M=0;M<=x;M++){let E=f+v*(m*M)/x,D=g+y*(m*M)/x,P=i.terrain(E,D)+i.d.trottoir-.05,U=m*M/x/4+S;n.push(E-y*_*.2,P,D+v*_*.2,E-y*_*.2*.25,P+1.85,D+v*_*.2*.25),r.push(-y*_*.75,.66,v*_*.75,-y*_*.4,.92,v*_*.4),s.push(U,0,U,1),M<x&&o.push(w+2*M,w+2*M+2,w+2*M+3,w+2*M,w+2*M+3,w+2*M+1)}}}if(!o.length)return null;let u=new tt;u.setAttribute("position",new Ke(n,3)),u.setAttribute("normal",new Ke(r,3)),u.setAttribute("uv",new Ke(s,2)),u.setIndex(o);let h=new nt({map:J_(),alphaTest:.45,side:lt,roughness:.95,envMapIntensity:.8});h.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * vec3(0.12, 0.14, 0.05);`)};let d=new Ze(u,h);return d.castShadow=!t,d.receiveShadow=!0,d.matrixAutoUpdate=!1,d}function eM(i,e){let t=new fn,n=[196,176,150],r=[150,92,70];for(let{g:a,h:c,y:l,p:u}of i.forts){let h=u.length/2,d=0,f=0;for(let p=0;p<h;p++)d+=u[2*p]/h,f+=u[2*p+1]/h;let g=u.reduce((p,m,x)=>x%2?p:p+Math.hypot(u[x]-d,u[x+1]-f)/h,0);if(a==="tour"&&h>=8){sa(t,d,l-6,f,[[g,0],[g,c+4.7],[g*.8,c+4.7],[g*.8,c+4.2],[0,c+4.2]],20,n,3);for(let p=0;p<10;p++)sa(t,d,l+c-1.4,f,[[g,0],[g,1.6],[g*.82,1.6],[g*.82,0]],2,n,3,0,p*Math.PI/5,(p+.62)*Math.PI/5);continue}for(let p=0;p<h;p++){let m=(p+1)%h,x=new Be(u[2*m],u[2*m+1],u[2*p],u[2*p+1],l);x.L>.2&&x.plat(t,0,-6,x.L,c,0,n,3)}let b=[d,l+c+(a==="tour"?g*1.3:7),f];for(let p=0;p<h;p++){let m=(p+1)%h;oa(t,[[u[2*m],l+c,u[2*m+1]],[u[2*p],l+c,u[2*p+1]],b],r,3)}}let s=t.geometrie();if(!s)return null;let o=new Ze(s,e);return o.matrixAutoUpdate=!1,o}function tM(i,e,t,n,r=!1){let s=new fn,o=n?[165,125,109]:[176,158,140],a=[178,156,130],c=[26,28,28],l=(d,f)=>(e.ponts??[]).some(g=>{let b=!1;for(let p=0,m=g.length-2;p<g.length;m=p,p+=2)g[p+1]>f!=g[m+1]>f&&d<(g[m]-g[p])*(f-g[p+1])/(g[m+1]-g[p+1])+g[p]&&(b=!b);return b});if(e.quai)for(let d of i.d.eau)for(let f=0;f<d.length;f+=2){let g=(f+2)%d.length,b=[d[f],d[f+1]],p=[d[g],d[g+1]],m=Math.hypot(p[0]-b[0],p[1]-b[1]);if(m<.05||Math.max(Math.abs(b[0]),Math.abs(b[1]))>i.d.demi-1&&Math.max(Math.abs(p[0]),Math.abs(p[1]))>i.d.demi-1)continue;let x=new Be(b[0],b[1],p[0],p[1],0),[v,,y]=x.p(m/2,0,.8),S=i.sol(v,y)==="eau",[_,w]=S?[b,p]:[p,b],[M,,E]=x.p(m/2,0,S?-.8:.8),D=l(M,E),P=Math.max(1,Math.round(m/5));for(let U=0;U<P;U++){let A=_[0]+(w[0]-_[0])*U/P,R=_[1]+(w[1]-_[1])*U/P,C=_[0]+(w[0]-_[0])*(U+1)/P,L=_[1]+(w[1]-_[1])*(U+1)/P,T=new Be(A,R,C,L,(i.terrain(A,R)+i.terrain(C,L))/2),N=n?.16:D?1:.62;if(n){let[F,,V]=T.p(T.L/2,0,-.52),z=F>-3&&F<165&&V<48&&V>-36&&(F<71?V>26-.54*Math.max(0,F-39):V>72-.81*F),X=F>36&&F<83&&V<-72&&V>-158&&T.nx>0,ee=F>=83&&F<=117&&V<-24&&V>-73&&T.nx>0&&i.sol(F,V)==="paves",G=F<-92&&F>-137&&V>31&&V<63;if(!i.dansBatiment(F,V)&&(D||z||X||ee||G)&&Hl(n,T,D,(z||X||D&&(F>50||G))&&F<168,r),T.L>1){for(let Z=0;Z<4;Z++){let W=-.23-Z*.31;T.plat(n,0,W,T.L,W+.016,.013,[116,83,70],1);for(let j=Z%2?.24:.76;j<T.L-.02;j+=.93+.14*Math.sin(A+j))T.plat(n,j,W,j+.019,W+.31,.014,[128,94,83],1)}T.plat(n,0,-1.68,T.L,-1.08,.018,[99,100,67],1,.41,.83)}}T.boite(s,-.02,-e.quai-.6,T.L+.02,N,-.3,0,o,2,"fh"),s.quad(T.p(T.L,-.1,-.3),T.p(0,-.1,-.3),T.p(0,N,-.3),T.p(T.L,N,-.3),[-T.nx,0,-T.nz],[0,0,T.L/2,.4],o,.9)}if(D&&m>3.5){let U=new Be(_[0],_[1],w[0],w[1],(i.terrain(..._)+i.terrain(...w))/2),A=Math.min(m*.42,5),R=e.quai+.1,C=Array.from({length:11},(L,T)=>{let N=Math.PI*(1-T/10);return[m/2+Math.cos(N)*A,-e.quai-.4+Math.sin(N)*R*.82]});n&&Math.abs(M-111)<3&&Math.abs(E+24)<3?pf(n,new Be(108.92,-26.24,113.8,-20.27,(i.terrain(..._)+i.terrain(...w))/2),e.quai):n?pf(n,U,e.quai):s.polygone(C.map(([L,T])=>U.p(L,T,.03)),C.map(()=>[0,0]),U.n,C.slice(2).map((L,T)=>[0,T+2,T+1]),c)}}for(let{g:d,p:f}of e.murs??[])for(let g=0;g+1<f.length;g++){let[b,p,m,x]=f[g],[v,y,S,_]=f[g+1],w=Math.hypot(v-b,y-p);if(w<.1)continue;let M=d.includes("sout\xE8nement"),E=M?.3:.65,D=(v-b)/w,P=(y-p)/w,U=(R,C,L,T)=>[R-P*E*T,L,C+D*E*T],A=M?o:a;for(let R of[1,-1]){let[C,L]=R>0?[0,1]:[1,0],T=[b,v],N=[p,y],F=[m-1.5,S-1.5],V=[x,_];s.polygone([U(T[C],N[C],F[C],R),U(T[L],N[L],F[L],R),U(T[L],N[L],V[L],R),U(T[C],N[C],V[C],R)],[[0,F[C]/1.3],[w/1.3,F[L]/1.3],[w/1.3,V[L]/1.3],[0,V[C]/1.3]],[-P*R,0,D*R],[[0,1,2],[0,2,3]],A,[.8,.8,1,1])}s.quad(U(b,p,x,1),U(v,y,_,1),U(v,y,_,-1),U(b,p,x,-1),[0,1,0],[0,0,w/1.3,.5],A);for(let[R,C,L,T,N]of g===0||g+2===f.length?[g===0?[b,p,m,x,-1]:[v,y,S,_,1]]:[])s.quad(U(R,C,L-1.5,N),U(R,C,L-1.5,-N),U(R,C,T,-N),U(R,C,T,N),[D*N,0,P*N],[0,0,.5,2],A,.9)}for(let{x:d,z:f,cap:g}of e.reperes??[]){let b=g*Math.PI/180,p=-Math.cos(b),m=-Math.sin(b),x=1.7,v=1.1,y=i.terrain(d,f),S=new Be(d-p*x/2,f-m*x/2,d+p*x/2,f+m*x/2,y),_=2.7;S.boite(s,0,-.5,x,.95,-v,0,o,1.3,"fgdh");for(let M of[0,x-.28])S.boite(s,M,.95,M+.28,_,-v,0,o,1.3,"fgd");S.boite(s,.28,.95,x-.28,_,-v,-v+.2,o,1.3,"f"),S.boite(s,0,2.2,x,_,-v,0,o,1.3,"fgdb"),s.quad(S.p(x,-.5,-v),S.p(0,-.5,-v),S.p(0,_,-v),S.p(x,_,-v),[-S.nx,0,-S.nz],[0,0,1.3,2.4],o,.9);let w=[S.p(x/2,_+.85,.12),S.p(x/2,_+.85,-v-.12)];for(let M of[-1,1]){let E=M<0?-.12:x+.12;oa(s,[S.p(E,_-.08,.12),S.p(E,_-.08,-v-.12),w[1],w[0]],[150,132,116],1.3)}oa(s,[S.p(0,_,0),S.p(x,_,0),S.p(x/2,_+.78,0)],o,1.3,S.n),oa(s,[S.p(0,_,-v),S.p(x,_,-v),S.p(x/2,_+.78,-v)],o,1.3,[-S.nx,0,-S.nz])}let u=s.geometrie();if(!u)return null;let h=new Ze(u,t);return h.castShadow=!0,h.receiveShadow=!0,h.matrixAutoUpdate=!1,h}function N0(i,e,t,n,r){let s=new Tt;s.name="paysage";let o=K_(i,e,n,r);o.name="coteaux";let a=i.lieu.id==="colmar"?P0(i,r):void 0;for(let c of[o,Q_(i,e,r),eM(e,t),tM(i,e,t,a,r)])c&&s.add(c);if(a){let c=new Ze(a.geometrie(),new nt({vertexColors:!0,roughness:.8,side:lt}));c.receiveShadow=!0,s.add(c),a.fleurir(s,i)}return s}var Zr=i=>typeof i=="string"&&!!i.trim()&&i.length<=300&&!/[:/\\]\/|https?:|\.(jpg|webp|png)\b/i.test(i),mf=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite),U0=i=>typeof i=="string"&&/^#[\da-f]{6}$/i.test(i),Gl=i=>({v:typeof i?.v=="boolean"?i.v:null});function gf(i){let e=i;if(e?.schema!=="zone3d.facades.v1"||!Zr(e.attribution)||!Zr(e.licence)||!Array.isArray(e.facades))return null;let t=[],n=(Array.isArray(e.parures)?e.parures:[]).map(Wh),r=new Map;for(let o of e.facades){if(!o||!Number.isInteger(o.indice)||o.indice<0||!Zr(o.batiment)||!Array.isArray(o.aretes)||!o.aretes.length||!o.aretes.every(g=>Number.isInteger(g)&&g>=0))continue;let a=o.largeur?.v,c=o.hauteur?.v,l=o.pose,u=o.ouvertures?.lignes;if(!Number.isFinite(a)||!(a>.5&&a<500)||!Number.isFinite(c)||!(c>1&&c<500)||!mf(l?.o)||!mf(l.u)||!mf(l.n)||Math.abs(Math.hypot(...l.u)-1)>.02||Math.abs(Math.hypot(...l.n)-1)>.02||Math.abs(l.n[0]*l.u[0]+l.n[1]*l.u[1])>.02||!U0(o.couleur_mur?.v)||!Array.isArray(u)||!u.length&&o.origine!=="d\xE9duite"||!u.every(g=>Array.isArray(g)&&g.length&&g.every(b=>Array.isArray(b)&&b.length===4&&b.every(Number.isFinite)&&b[2]>0&&b[3]>0&&b[0]-b[2]/2>=0&&b[0]+b[2]/2<=a&&b[1]>=0&&b[1]+b[3]<=c))||o.origine!=="lue"&&o.origine!=="d\xE9duite")continue;let h=u.flat().sort((g,b)=>g[1]-b[1]);if(h.some(([g,b,p,m],x)=>{for(let v=x+1;v<h.length&&h[v][1]<b+m;v++)if(Math.abs(g-h[v][0])<(p+h[v][2])/2)return!0;return!1}))continue;let d=o.decor;typeof d=="object"&&d&&!r.has(d)&&r.set(d,Wh(d));let f=typeof d=="number"?n[d]:d&&r.get(d);t.push({...f?{decor:f}:{},...o.origine==="d\xE9duite"&&o.pas&&Number.isFinite(o.pas)&&o.pas>0?{pas:o.pas}:{},origine:o.origine,batiment:o.batiment,indice:o.indice,num:t.length,aretes:[...o.aretes],largeur:{v:a},hauteur:{v:c},style:{v:Zr(o.style?.v)&&/^[a-z0-9_é]+$/.test(o.style.v)?o.style.v:null},combles:Gl(o.combles),volets:Gl(o.volets),balcon:Gl(o.balcon),commerce:Gl(o.commerce),couleur_mur:{v:o.couleur_mur.v},couleur_volets:o.couleur_volets&&U0(o.couleur_volets.v)?{v:o.couleur_volets.v}:null,ouvertures:{lignes:u.map(g=>g.map(([b,p,m,x])=>[b,p,m,x]).sort((b,p)=>b[0]-p[0])).sort((g,b)=>g[0][1]-b[0][1])},pose:{o:[...l.o],u:[...l.u],n:[...l.n]}})}let s=e.photos&&Zr(e.photos.attribution)&&Zr(e.photos.licence)?{photos:{attribution:e.photos.attribution,licence:e.photos.licence}}:{};return t.length?{schema:e.schema,attribution:e.attribution,licence:e.licence,...s,...e.relus&&Number.isInteger(e.relus.nombre)&&e.relus.nombre>0&&Zr(e.relus.credit)?{relus:{nombre:e.relus.nombre,credit:e.relus.credit}}:{},facades:t}:null}xt();var F0=.34;function Wl(i,e,t="0."){if(e.legere)return nM(i,e.allumees,t);let n=" varying vec3 vFenMonde; flat varying vec3 vFenN;";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      flat varying vec4 vFen; flat varying vec2 vPiece;${n}`).replace("#include <project_vertex>",`#include <project_vertex>
      {
        // cases de l'atlas : grandes fen\xEAtres, fen\xEAtres r\xE9centes, baies orn\xE9es, lucarne ; les quatre coins tombent dans la m\xEAme
        vec2 c = vec2(uv.x, 1. - uv.y) * ${hn}.; vec2 k = floor(c / 256.) * 256.;
        vFen = c.y < 416. ? vec4(k.x, 0., 256., 416.) : c.y < 672. && c.x < 1280. ? vec4(k.x, 416., 256., 256.) : c.y > 800. && c.y < 1088. && c.x > 512. && c.x < 1280. ? vec4(k.x, 800., 256., 288.) : vec4(0.);
        // un rectangle = quatre sommets de suite : m\xEAme num\xE9ro aux quatre coins
        float n = float(gl_VertexID / 4);
        vPiece = fract(sin(vec2(n * 12.9898 + 1.7, n * 78.233 + 4.1)) * 43758.5453);
        vFenMonde = (modelMatrix * vec4(transformed, 1.)).xyz; vFenN = mat3(modelMatrix) * normal;
      }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec4 vFen; flat varying vec2 vPiece;${n}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      // au-dessus de la barre haute, l'atlas garde six points de vitre : allum\xE9s, ils faisaient un liser\xE9
      if (vFen.z > 0. && texelMetalness.b > .08 && (1. - vMapUv.y) * ${hn}. - vFen.y > 8.) {
        float fv = smoothstep(.36, .52, texelMetalness.b), fr = smoothstep(.10, .24, texelMetalness.b) * (1. - fv), garde = 1. - (${t});
        float lampe = step(vPiece.x, ${(e.allumees?F0:0).toFixed(2)}), ton = fract(vPiece.x * 57.31);
        vec3 chaud = mix(vec3(1., .56, .22), vec3(1., .74, .44), ton);
        vec3 loin = mix(vec3(.018, .020, .026), chaud * .70, lampe), dedans = loin;
        ${iM}
        // rideau : il garde sa teinte, la lampe passe au travers
        totalEmissiveRadiance += garde * (dedans * fv + diffuseColor.rgb * chaud * (.9 * lampe) * fr);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.085, .10, .125), vec3(.04), lampe), fv * garde);
        roughnessFactor = mix(roughnessFactor, .06, fv * garde);
      }`)}function nM(i,e,t){e&&(i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
flat varying vec2 vLampe;`).replace("#include <project_vertex>",`#include <project_vertex>
      {
        vec2 c = vec2(uv.x, 1. - uv.y) * ${hn}.;
        float haut = c.y < 416. ? 0. : c.y < 672. && c.x < 1280. ? 416. : c.y > 800. && c.y < 1088. && c.x > 512. && c.x < 1280. ? 800. : -1.;
        float h = fract(sin(float(gl_VertexID / 4) * 12.9898 + 1.7) * 43758.5453);
        vLampe = vec2(haut >= 0. && h <= ${F0} ? .01 + fract(h * 57.31) : 0., haut + 8.);
      }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
flat varying vec2 vLampe;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (vLampe.x > 0. && texelMetalness.b > .08 && (1. - vMapUv.y) * ${hn}. > vLampe.y) {
        float fv = smoothstep(.36, .52, texelMetalness.b), garde = 1. - (${t});
        vec3 chaud = mix(vec3(1., .56, .22), vec3(1., .74, .44), vLampe.x);
        totalEmissiveRadiance += garde * chaud * mix(diffuseColor.rgb * .9 * smoothstep(.10, .24, texelMetalness.b), vec3(.62), fv);
        diffuseColor.rgb *= 1. - .9 * fv * garde;
      }`))}var iM=`
        vec3 vers = vFenMonde - cameraPosition; float recul = length(vers), pres = 1. - smoothstep(38., 70., recul);
        if (pres > 0. && fv > .01) {
          vers /= recul;
          vec2 q = (vec2(vMapUv.x, 1. - vMapUv.y) * ${hn}. - vFen.xy) / vFen.zw;
          vec3 r = vec3(dot(vers, vec3(vFenN.z, 0., -vFenN.x)), vers.y, max(.08, -dot(vers, vFenN)));
          vec3 p0 = vec3((q.x - .5) * 1.15 + (vPiece.y - .5) * 1.7, .9 + (1. - q.y) * vFen.w * .0043, 0.);
          vec3 a = vec3(1.9, r.y > 0. ? 2.9 : 0., 3.4), t = vec3(((r.x > 0. ? a.x : -a.x) - p0.x) / (abs(r.x) < 1e-3 ? 1e-3 : r.x), (a.y - p0.y) / (abs(r.y) < 1e-3 ? 1e-3 : r.y), a.z / r.z);
          float d = min(abs(t.x), min(abs(t.y), t.z)); vec3 h = p0 + r * d;
          vec3 mur = ton < .3 ? vec3(.62, .50, .36) : ton < .55 ? vec3(.44, .50, .44) : ton < .8 ? vec3(.60, .40, .30) : vec3(.55, .54, .50), c = mur;
          if (d == t.z) { // mur du fond : soubassement, puis cadre ou biblioth\xE8que
            c *= h.y < .95 ? .72 : 1.;
            vec2 f = vec2(h.x + (ton - .5) * 1.6, h.y - 1.62);
            if (vPiece.y > .5) { vec2 g = abs(f) - vec2(.42, .30); float e = max(g.x, g.y); c = e < -.05 ? mix(vec3(.30, .38, .40), vec3(.62, .52, .34), smoothstep(-.2, .16, f.y + .1 * sin(f.x * 9.))) : e < 0. ? vec3(.24, .15, .08) : c; }
            else if (abs(f.x) < .8 && h.y < 2.25) { float l = fract(h.y / .37); vec3 dos = fract(sin(vec3(1.3, 2.1, 3.7) * (floor(f.x * 17.) + 31. * floor(h.y / .37))) * 437.5); c = l < .1 || abs(f.x) > .76 ? vec3(.26, .16, .09) : l < .62 + .24 * dos.x ? mix(vec3(.45, .24, .16), dos * .6, .55) : vec3(.10, .06, .04); }
          } else if (d == abs(t.y)) c = r.y > 0. ? vec3(.74, .70, .62) : vec3(.36, .22, .12) * (.82 + .18 * step(.06, fract(h.x * 6.)));
          else c *= .86;
          vec3 L = vec3((ton - .5) * .9, 2.12, 1.75), w = h - L; float jour = mix(.17, .035, smoothstep(0., 3.4, h.z));
          vec3 lum = c * mix(vec3(.80, .92, 1.12) * jour, chaud * 2.5 / (1. + dot(w, w) * .62), lampe);
          // abat-jour et son halo
          float s = length(cross(L - p0, r)); s = dot(L - p0, r) > 0. && dot(L - p0, r) < d ? s : 9.;
          lum += lampe * chaud * (1.7 * (1. - smoothstep(.15, .21, s)) + .42 * exp(-s * s * 5.));
          lum = lampe < .5 && s < .19 ? vec3(.05, .045, .04) : lum;
          // tableau de la fen\xEAtre : le bord assombrit la pi\xE8ce
          vec2 b = min(q, 1. - q); lum *= .55 + .45 * smoothstep(0., .16, min(b.x, b.y));
          dedans = mix(loin, lum, pres);
        }`;function rM(i,e,t){t=i.egout??t;let n=(i.fin-i.debut)*e/i.travees,r=t/(i.etages+1.12);return Array.from({length:i.etages},(s,o)=>Array.from({length:i.travees},(a,c)=>[e*i.debut+n*(c+.5),r*(o+1.41),Math.min(n*.54,i.travees===1?1.45:1.19),Math.min(1.71,r*.55)]))}var ha=[177,119,98],fa=[241,227,201],qs=[49,52,48],Bn=(i,e)=>i.map(t=>Math.min(255,Math.round(t*e)));function B0(i,e,t,n,r,s,o){r=n.egout??r;let a=t.L*n.debut,c=t.L*n.fin,l=c-a,u=l/n.travees,h=vt(n.mur),d=n.bois&&vt(n.bois),f=n.volets&&vt(n.volets),g=rM(n,t.L,r),b=r/(n.etages+1.12),p=1.12*b,m=(D,P,U,A,R,C,L,T,N="fgdhb")=>{A-P<.001||R-U<.001||(e.couche=D,e.boiteUnie=!0,t.boite(e,P,U,A,R,C,L,T,1,e.legere&&L-C<.1?"f":N),e.boiteUnie=!1)},x=(D,P,U,A,R,C,L,T=ut)=>{A-P<.001||R-U<.001||(e.couche=D,t.image(e,P,U,A,R,C,T,L))},v=(D,P,U,A,R,C,L,T)=>{e.couche=D,e.boiteUnie=!0,mn(e,t,[P,U],[A,R],C,L,T),e.boiteUnie=!1},y=e.sommets;if(x(0,a,-1.7,c,r,0,n.genre==="halle"?[156,116,100]:h),e.parois.push([y,e.sommets,s,r]),n.genre!=="maison"){let D=n.genre==="halle",P=n.genre==="galerie",U=D?r*.86:r*.46,A=D?[170,135,118]:[182,151,111],R=[69,44,32],C=(L,T,N,F,V,z)=>{e.couche=V;for(let X=0;X<16;X++){let ee=Math.PI*X/16,G=Math.PI*(X+1)/16,Z=L-N*Math.cos(ee),W=L-N*Math.cos(G);e.quad(t.p(Z,T,z),t.p(W,T,z),t.p(W,T+N*Math.sin(G),z),t.p(Z,T+N*Math.sin(ee),z),t.n,ut,F)}};if(m(2,a,-1.6,c,.94,0,.065,Bn(A,.86)),D)for(let L=0;L<5;L++){let T=-1.53+L*.42;for(let N=0;N<Math.ceil(l/1.26)+1;N++){let F=a+(N-L%2*.5)*1.26;x(3,Math.max(F+.009,a),T,Math.min(F+1.252,c),T+.402,.082,Bn(A,.88+.065*((N*7+L*3)%11)/10))}}m(3,a,r-.36,c,r,.03,.24,A);for(let L=0;L<n.travees;L++){let T=a+(L+.5)*u,N=Math.min(u*.35,U*.32),F=U-N,V=.05;if(D){let X=L%4===0,ee=X?1:2,G=u*(X?.324:.161),Z=X?.14:1.75,W=X?r-.23:r-1.1,j=W-G;X&&(m(3,T-u*.45,-.04,T+u*.45,r-.78,.02,.17,Bn(A,.86)),m(4,T-u*.455,r-.91,T+u*.455,r-.74,.12,.32,A),C(T,j,G+.35,Bn(A,1.04),5,.27));for(let k=0;k<ee;k++){let J=T+(k-(ee-1)/2)*u*.37;x(5,J-G-.17,Z-.19,J+G+.17,j,.25,A),C(J,j,G+.18,A,6,.28);let ie=X?[70,44,43]:[75,39,45];if(x(7,J-G,Z,J+G,j,.283,ie),C(J,j,G,X?[75,72,65]:ie,7,.283),X){x(8,J-G,Z,J+G,Z+1.35,.3,[97,49,56]),x(8,J-G,Z+1.36,J+G,j,.3,[81,78,73]);for(let de=-5;de<=5;de++){let ce=de*G/6;x(9,J+ce-.023,Z,J+ce+.023,j+Math.sqrt(G*G-ce*ce),.32,[103,53,55])}for(let de of[j,j-.5,j-1,Z+1.29])m(10,J-G,de,J+G,de+.061,.29,.34,[108,59,61])}else{for(let de=0;de<22;de++){let ce=Z+.09+de*(W-Z-.16)/22,be=ce<j?G:Math.sqrt(Math.max(0,G*G-(ce-j)**2));x(8,J-be,ce,J+be,ce+.123,.295,[108,58,66]),x(9,J-be,ce+.102,J+be,ce+.13,.301,[152,102,97])}x(5,J-G,.24,J+G,Z-.14,.13,[154,85,56]);for(let de=0;de<17;de++){let ce=.245+.079*de;x(6,J-G,ce,J+G,ce+.009,.142,[191,137,104]);let be=G*.81*(1-Math.abs(de-8)/8);for(let xe of[-1,1]){if(!be&&xe===1)continue;let ye=J+xe*be;x(7,ye-.062,ce+.009,ye+.062,ce+.076,.15,[209,166,126])}}m(10,J-G-.15,Z-.2,J+G+.15,Z-.08,.09,.38,A)}m(10,J-.035,Z,J+.035,j+G,.28,.35,[114,66,65]);let re=X?.2:.13;m(11,J-re,W-.06,J+re,W+.26,.25,.38,Bn(A,1.13))}for(let k of[.19,1.45,r-1.62,r-.55])m(11,T-u/2,k,T+u/2,k+.085,.02,X?.2:.13,A);continue}let z=[53,42,37];if(!P){x(3,T-N-.21,V-.1,T+N+.21,F,.08,A),C(T,F,N+.21,A,3,.08),x(4,T-N,V,T+N,F,.09,z),C(T,F,N,z,4,.09);for(let X=-3;X<=3;X++){let ee=X*N/4;m(5,T+ee-.035,V,T+ee+.035,F+Math.sqrt(N*N-ee*ee),.09,.135,R)}for(let X of[F,(V+F)/2])m(6,T-N,X-.05,T+N,X+.05,.11,.15,R)}{let X=P?r*.48:r*.61,ee=r-.54;m(7,T-u/2,X-.25,T+u/2,X,.04,.62,R),x(5,T-u/2,X,T+u/2,ee,.32,R);for(let G=0;G<3;G++){let Z=T+u*(G-1)/3;x(8,Z-u*.135,X+.24,Z+u*.135,ee-.2,.35,kt,Ht[3])}m(9,T-u/2,X,T-u/2+.18,ee,.32,.54,R),m(10,T-u/2,ee-.07,T+u/2,r-.29,.25,.59,R)}}for(let L=0;L<=n.travees;L++){let T=a+L*u;if(D){for(let N=-.62;N<r-.32;N+=.48)x(13,T-.24,N,T+.24,N+.019,.295,[139,104,89]);m(13,T-.36,1.34,T+.36,1.49,.22,.37,Bn(A,1.08)),m(13,T-.42,r-.52,T+.42,r-.27,.24,.46,Bn(A,1.1)),m(14,T-.078,r-.27,T+.078,r+.31,.22,.31,qs)}m(11,T-.24,-1.5,T+.24,D?r:U,.02,.28,A),m(12,T-.35,U-.35,T+.35,U,.04,.38,A),m(12,T-.33,-.4,T+.33,.8,.03,.36,Bn(A,.87))}return}m(2,a,-.56,c,.43,0,.046,Bn(ha,.87));let S=f||d||[130,81,62],_=n.devanture?2:n.travees,w=l/_,M=n.devanture?_-1:o%_;for(let D=0;D<_;D++){let P=D===M,U=!!n.devanture&&!P,A=U?a+l*.355:n.devanture?c-l*.165:a+(D+.5)*w,R=U?l*.255:Math.min(w*.53,P?1.27:1.55)/2,C=Math.min(2.64,p*.83),L=P?-.08:U?.23:p*.26,T=U&&n.devanture?vt(n.devanture):ha;if(m(3,A-R-.13,L-.1,A+R+.13,C+.16,0,.065,T),x(4,A-R,L,A+R,C,.072,P?Bn(S,1.32):kt,P?zs[o%3]:U?Vs[(o+1)%6]:Ht[o]),P){m(6,A-R-.16,.01,A+R+.16,.12,0,.23,fa),m(6,A+R*.53,.92,A+R*.73,.962,.08,.14,[185,146,69]);for(let N of[.52,C-.49])m(5,A-R+.06,N,A-R+.21,N+.038,.073,.11,qs)}else m(6,A-R-.12,L-.12,A+R+.12,L,.02,.19,fa),U&&(m(6,A-.025,L,A+.025,C,.076,.12,T),m(6,A-R,C-.28,A+R,C-.22,.076,.12,T));if(U&&n.banne){let N=vt(n.banne),F=A-R-.21,V=A+R+.21,z=C+.16;e.couche=13,e.quad(t.p(F,z-.39,1.02),t.p(V,z-.39,1.02),t.p(V,z,.08),t.p(F,z,.08),[t.nx*.38,.924,t.nz*.38],ut,N,.89,1),m(14,F,z-.53,V,z-.39,.98,1.04,Bn(N,.79)),m(15,F,z-.53,V,z-.5,1.04,1.07,[151,45,33]),m(13,F-.08,z,V+.08,z+.07,.04,.16,d||qs)}}if(l>3.5&&o%3!==0){let D=c-.066,P=n.avance+.121,U=[120,119,108];e.couche=2,t.image(e,D-.113,.43,c,1.34,.005,ut,h,.924,1),m(22,D-.041,0,D+.041,r,P-.07,P,U),x(23,D-.02,0,D-.005,r,P+.003,[181,174,157]);for(let A=.4;A<r;A+=2.1)m(24,D-.055,A,D+.055,A+.04,P-.05,P+.013,qs)}let E=p+(Math.max(1,n.premier)-1)*b;if(n.avance){m(1,a,E,c,r,0,n.avance,h),m(7,a,E-.11,c,E+.06,0,n.avance+.06,d||ha);let D=Math.ceil(l/.49);for(let P=0;P<D;P++){let U=a+(P+.5)*l/D;m(8,U-.075,E-.27,U+.075,E-.11,0,n.avance+.025,d||ha)}}for(let[D,P]of g.entries()){let U=p+D*b,A=U+b,R=d&&n.premier<=D+1?d:null,C=U+.001>=E?n.avance:0,L=(T,N,F,V)=>{R&&(x(2,T+.02,N-.035,Math.min(c,F+.033),V,C+.006,Bn(h,.72)),m(6,T,N,F,V,C,C+.061,R))};if(R){L(a,U,c,U+.17),L(a,A-.13,c,A);for(let T of[a,c-.155])L(T,U+.17,T+.155,A-.13)}for(let[T,[N,F,V,z]]of P.entries()){let X=N-V/2,ee=N+V/2,G=F+z,Z=.135,W=(u-V)/2;if(R){for(let xe of[X-Z,ee])L(xe,U+.17,xe+Z,A-.13);L(X,F-.125,ee,F),L(X,G,ee,G+.13);let k=U+.17,J=F-.125,ie=(k+J)/2,re=(xe,ye,Ce,$,se=4)=>{v(se,xe,ye,Ce,$,.107,C+(se===4?.045:.052),R)};if(n.dessin==="potelets")for(let xe of[N-V*.24,N+V*.24])L(xe,k,xe+.102,J);n.dessin==="croix"&&(re(X,k,ee,J),re(X,J,ee,k,5)),n.dessin==="\xE9charpes"&&(re(X,J,N,k),re(N,k,ee,J)),n.dessin==="losanges"&&(re(X,ie,N,J),re(N,J,ee,ie),re(ee,ie,N,k),re(N,k,X,ie)),W>.53&&T===0&&re(a+.15,U+.17,X-Z,A-.14),W>.53&&T===P.length-1&&re(ee+Z,A-.14,c-.15,U+.17);let de=T?ee-u+Z:a+.155,ce=X-Z,be=(xe,ye)=>{if(!(ye-xe<.19)&&(L(xe,F-.12,ye,F),L(xe,G,ye,G+.105),ye-xe>.72)){let Ce=(xe+ye)/2;L(Ce-.055,U+.17,Ce+.055,A-.13),ye-xe>1.16&&L(xe,F+.46*z,ye,F+.46*z+.096)}};be(de,ce),T===P.length-1&&be(ee+Z,c-.155)}else m(3,X-.115,F-.09,ee+.115,G+.12,C,C+.043,fa);x(7,X,F,ee,G,C+.066,kt,Ht[(o+D)%8]);let j=f?fa:[124,84,59];x(8,N-.026,F,N+.026,G,C+.078,j);for(let k of[1,2])x(9,X,F+z*k/3-.016,ee,F+z*k/3+.016,C+.081,j);if(f){let k=Math.min(V*.46,W-.085);for(let J of[X-k-.04,ee+.04])m(10,J,F,J+k,G,C+.05,C+.101,f),x(11,J,F,J+k,G,C+.107,f,Xr[o%2])}if(!R){e.couche=2;for(let k of[X,ee])t.image(e,k-.047,F-.35,k+.047,F-.105,C+.005,ut,h,1,.933)}m(12,X-.09,F-.105,ee+.09,F,C+.07,C+.175,fa),n.fleurs&&(D===0||n.toit==="pignon")&&jr(i,t,"jardiniere-geraniums",N,F,C+.08,[V/.95,1,1],(T+o)%3)}if(n.balcon&&!D){m(16,a+.12,U-.14,c-.12,U,.02,.76,ha),m(19,a+.12,U+.94,c-.12,U+1,0,.8,qs);for(let T=a+.16;T<c-.14;T+=.16)m(18,T,U,T+.029,U+.94,.713,.75,qs)}}m(21,a,r-.15,c,r,.02,n.avance+.26,d||[98,64,43])}var O0=`
  float grain=texture2D(uEnduit,vParoi.xy*.64).g;
  diffuseColor.rgb*=1.+vGrain*(grain-.79)*.56;
  if (vGrain>.9) {
    float pied=1.-smoothstep(.02,.63,vParoi.z);
    diffuseColor.rgb*=vec3(1.)-pied*vec3(.11,.12,.14);
    diffuseColor.rgb*=.87+.13*smoothstep(.04,.64,vParoi.w);
  }
`;xt();var sM=["mode","pain","livres","cafe","fleurs","agence","souliers","bijoux","flacons","epicerie","cadeaux","fond","mode2","lunettes","coiffure","salle"],oM={mode2:[],lunettes:["optician"],coiffure:["hairdresser"],salle:["restaurant"],mode:["clothes","fashion_accessories","second_hand","baby_goods","department_store","boutique","sports","erotic","craft"],pain:["bakery","pastry"],livres:["books","newsagent","stationery","music","games","tobacco"],cafe:["cafe","bar","pub","ice_cream","fast_food","coffee","tea"],fleurs:["florist","garden_centre"],agence:["bank","travel_agency","mobile_phone","computer","electronics","hearing_aids","gold_buyer","dry_cleaning","estate_agent","bicycle","doityourself","vacant"],souliers:["shoes","bag","leather"],bijoux:["jewelry","watches"],flacons:["pharmacy","chemist","cosmetics","beauty","perfumery","e-cigarette","cannabis"],epicerie:["supermarket","convenience","wine","alcohol","beverages","deli","cheese","butcher","seafood","confectionery","chocolate","greengrocer","farm"],cadeaux:["gift","interior_decoration","furniture","houseware","antiques","toys","candles","art"]},V0=new Map(Object.entries(oM).flatMap(([i,e])=>e.map(t=>[t,i]))),z0=["mode","agence","cadeaux","souliers","mode2","flacons","coiffure","bijoux","livres","agence"],H0=i=>V0.has(i),xf=(i,e)=>{let t=V0.get(i)??z0[e%z0.length];return t==="mode"&&e%2?"mode2":t},jl={pain:"vitrine-pain",mode:"vitrine-mode",livres:"vitrine-livres",fleurs:"vitrine-fleurs",cafe:"vitrine-cafe"},On=15,aM=1,k0=[51,53,58],G0=.005,cM=160,da=2048,pa=2752,W0=512,X0=448,Xl=1792,Ks=512,ma=80,bf=48;function $0(i,e,t){let n=[...new Set([...i].map(r=>e[r]??t(r)).filter(r=>!!r))].sort();return n.length>bf&&console.warn(`Enseignes : ${n.length} mots pour ${bf} places`),n.slice(0,bf)}function j0(i,e,t){let n=document.createElement("canvas"),r=t?.5:1;n.width=da*r,n.height=pa*r;let s=n.getContext("2d");s.scale(r,r),s.drawImage(i,0,0,4*W0,4*X0),s.fillStyle="#000",s.fillRect(0,Xl,da,pa-Xl),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",e.forEach((a,c)=>{s.font=c%3===0?"italic 600 52px Georgia, 'Times New Roman', serif":c%3===1?"600 50px Georgia, 'Times New Roman', serif":"500 48px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",s.fillText(a,c%4*Ks+Ks/2,Xl+Math.floor(c/4)*ma+ma/2+2,Ks-24)});let o=new Ut(n);return o.colorSpace=ot,o.flipY=!1,o.generateMipmaps=!0,o.minFilter=Qt,o.anisotropy=4,{texture:o,mots:new Map(e.map((a,c)=>[a,c]))}}var Zs=i=>Math.round(255*Math.pow(i/255,2.2)),$l=class{pos=[];nor=[];baie=[];lieu=[];pied=[];teinte=[];pourtour=[];mots;constructor(e){this.mots=e}get rectangles(){return this.pos.length/12}quad(e,t,n,r,s,o,a,c,l,u,h,d){let f=e.pan,g=r-t,b=s-n;for(let[p,m]of[[t,n],[r,n],[r,s],[t,s]])this.pos.push(...f.p(p,m,o)),this.nor.push(f.nx,f.nz),this.baie.push(p-t,m-n,g,b),this.lieu.push(...c(p),a),this.pied.push(e.centre[0],e.centre[1],e.demi[0],e.demi[1]),this.teinte.push(Zs(l[0]),Zs(l[1]),Zs(l[2]),u),this.pourtour.push(Zs(h[0]),Zs(h[1]),Zs(h[2]),d)}ouvrir(e,t,n,r,s,o,a,c,l,u,h,d,f={}){this.quad(e,t,n,r,s,o,sM.indexOf(l)+(f.porte?16:0)+(f.creuse?32:0),g=>[g-a,c-a,n],h,u&255,d,(f.arc?128:0)+Math.min(127,Math.round((f.bord??0)*200)))}ecrire(e,t,n,r,s,o,a,c){let l=this.mots.get(t);return l===void 0?!1:(this.quad(e,n,r,s,o,a,64+l,u=>[u-n,s-n,r],c,0,c,0),!0)}objets(e,t,n){if(!this.pos.length)return[];let r=new Map,s=lM(e,t);n?.garder(s);for(let o=0;o<this.rectangles;o++){let a=[0,2].map(c=>Math.floor(this.pos[12*o+c]/cM)).join();r.set(a,[...r.get(a)??[],o])}return[...r.values()].map(o=>{let a=new tt,c=o.length*4,l=(g,b,p)=>(o.forEach((m,x)=>{for(let v=0;v<4*b;v++)p[4*b*x+v]=g[4*b*m+v]}),p),u=new Int8Array(c*4),h=l(this.nor,2,new Float32Array(c*2)),d=new Uint16Array(o.length*6);for(let g=0;g<c;g++)u[g*4]=Math.round(h[2*g]*127),u[g*4+2]=Math.round(h[2*g+1]*127);o.forEach((g,b)=>d.set([0,1,2,0,2,3].map(p=>4*b+p),6*b)),a.setAttribute("position",new $e(l(this.pos,3,new Float32Array(c*3)),3)),a.setAttribute("normal",new $e(u,4,!0));for(let[g,b]of[["baie",this.baie],["lieu",this.lieu],["pied",this.pied]])a.setAttribute(g,new $e(l(b,4,new Float32Array(c*4)),4));for(let[g,b]of[["teinte",this.teinte],["pourtour",this.pourtour]])a.setAttribute(g,new $e(l(b,4,new Uint8Array(c*4)),4,!0));a.setIndex(new $e(d,1)),a.computeBoundingSphere();let f=new Ze(a,s);return f.name="vitrines",f.receiveShadow=!0,f.matrixAutoUpdate=!1,f})}};function lM(i,e){let t=new nt({color:16777215,roughness:.5,metalness:0,envMapIntensity:1.1}),n=(On*(e?.6:1)-1.6).toFixed(1);return t.customProgramCacheKey=()=>"vitrines-"+e+!!i.soir+(i.glace?.cle??""),t.onBeforeCompile=r=>{r.uniforms.uEtalages={value:i.texture},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 baie; attribute vec4 lieu; attribute vec4 pied; attribute vec4 teinte; attribute vec4 pourtour;
      varying vec4 vBaie; varying vec4 vLieu; varying vec4 vTeinte; varying vec4 vPourtour; varying vec3 vMonde; varying vec2 vDist; varying vec3 vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 vE = cameraPosition.xz - pied.xy;
        vE -= pied.zw * clamp(dot(vE, pied.zw) / max(1., dot(pied.zw, pied.zw)), -1., 1.);
        float vMetres = length(vE), vPlat = smoothstep(27., 55., vMetres);
        vBaie = baie; vLieu = lieu; vTeinte = teinte; vPourtour = pourtour; vN = normal; vMonde = transformed;
        // distance au milieu de la baie : c'est elle qui d\xE9cide de la vitrine en 3D
        vDist = vec2(vMetres, distance(cameraPosition.xz, position.xz + vec2(normal.z, -normal.x) * (baie.z * .5 - baie.x)));
        transformed -= normal * 0.08 * vPlat;`).replace("#include <project_vertex>",`#include <project_vertex>
        ${Rl("(lieu.w > 63.5 ? 9. : 8.) * vPlat")};
        if (vMetres > 185.) gl_Position = vec4(2., 2., 2., 1.);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uEtalages;
      varying vec4 vBaie; varying vec4 vLieu; varying vec4 vTeinte; varying vec4 vPourtour; varying vec3 vMonde; varying vec2 vDist; varying vec3 vN;
      vec3 vLum = vec3(0.); float vRug = .5;
      const vec2 CASE = vec2(${(W0/da).toFixed(5)}, ${(X0/pa).toFixed(5)});
      const vec3 NICHE_FOND = vec3(.60, .46, .29), NICHE_COTE = vec3(.55, .46, .32), NICHE_HAUT = vec3(.75, .66, .48), NICHE_BAS = vec3(.42, .28, .15);
      float vHas(float x) { return fract(sin(x * 91.17) * 4375.85); }
      // un \xE9talage de 2,4 m sur 2,1 m, r\xE9p\xE9t\xE9, retourn\xE9 une fois sur deux ; d\xE9riv\xE9es donn\xE9es : pas de couture entre deux modules
      vec4 vEtal(float genre, vec2 p, vec2 dx, vec2 dy, float graine) {
        float u = p.x / 2.4, k = floor(u), f = u - k;
        float r = mod(k + graine, 2.) < 1. ? 1. : -1.;
        if (r < 0.) f = 1. - f;
        vec2 o = vec2(mod(genre, 4.), floor(genre / 4.));
        // un fond plein ne laisse pas de fente entre deux modules
        vec2 q = vec2(genre < .5 ? f : mix(.018, .982, f), 1. - p.y / 2.1);
        vec2 e = clamp(q, vec2(.006), vec2(.994));
        return textureGrad(uEtalages, (o + e) * CASE, vec2(dx.x * r / 2.4, -dx.y / 2.1) * CASE, vec2(dy.x * r / 2.4, -dy.y / 2.1) * CASE);
      }`).replace("#include <color_fragment>",`
      {
        float genre = floor(vLieu.w + .5);
        if (genre > 63.5) { // mot d'enseigne
          float i = genre - 64.;
          vec2 q = vec2(vBaie.x / vBaie.z, 1. - vBaie.y / vBaie.w);
          vec2 o = vec2(mod(i, 4.) * ${Ks}., ${Xl}. + floor(i / 4.) * ${ma}.);
          float a = texture2D(uEtalages, (o + q * vec2(${Ks}., ${ma}.)) / vec2(${da}., ${pa}.)).r;
          float omb = texture2D(uEtalages, (o + (q - vec2(.006, .05)) * vec2(${Ks}., ${ma}.)) / vec2(${da}., ${pa}.)).r;
          // encre fonc\xE9e d\xE8s que le bandeau d\xE9passe un gris moyen : sinon le mot se perd
          float clair = step(.17, dot(vTeinte.rgb, vec3(.21, .72, .07)));
          diffuseColor.rgb = mix(vTeinte.rgb * (1. - .4 * omb), clair > .5 ? vec3(.03, .027, .027) : vec3(.88, .80, .62), smoothstep(.25, .75, a));
          if (max(a, omb) < .03) discard; // autour des lettres, c'est le bandeau lui-m\xEAme
          vRug = .784;
        } else {
          bool creuse = genre > 31.5; if (creuse) genre -= 32.;
          bool porte = genre > 15.5; if (porte) genre -= 16.;
          if (creuse && vDist.y < ${n} && (${n} - vDist.y) / ${aM.toFixed(1)} > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))) discard;
          float graine = floor(vTeinte.a * 255. + .5), plus = floor(vPourtour.a * 255. + .5);
          bool arc = plus > 127.5; float bord = (arc ? plus - 128. : plus) * .005;
          vec2 p = vBaie.xy, t = vBaie.zw;
          // distance au bord de l'ouverture, cintr\xE9e ou droite
          float demi = t.x * .5, fl = arc ? min(.45, demi * .42) : 0.;
          float dc = min(p.x, t.x - p.x), dh = t.y - p.y;
          if (arc) { float R = (demi * demi + fl * fl) / (2. * fl); float y0 = t.y - R; dh = min(dh, R - length(vec2(p.x - demi, max(0., p.y - y0)))); }
          float db = min(dc, dh);
          float aa = fwidth(p.x) + fwidth(p.y);
          if (arc && db < 0.) { diffuseColor.rgb = vPourtour.rgb; vRug = .85; }
          else if (bord > 0. && db < bord) { // tableau de pierre
            float j = bord < .1 ? 1. : smoothstep(0., .02 + aa, abs(fract((arc && p.y > t.y - fl - .1 ? atan(p.x - demi, p.y) * 4.2 : p.y / .34)) - .5) - .012);
            diffuseColor.rgb = vPourtour.rgb * (.74 + .26 * j) * (db > bord - .03 ? .62 : 1.); vRug = .85;
          } else {
            float ch = porte ? .1 : creuse ? .05 : .055, di = db - bord, bas = p.y;
            float mi = abs(p.x - demi), tr = abs(p.y - (t.y - (t.y > 2.1 ? .5 : .36)));
            // ch\xE2ssis : distance sign\xE9e \xE0 la barre la plus proche, liss\xE9e sur un point d'\xE9cran
            float barre = min(min(di, bas) - ch, porte ? bas - .42 : 1e3);
            if (!porte && !creuse && t.x > 1.9) barre = min(barre, mi - .028);
            if (!creuse && t.y > 1.7) barre = min(barre, tr - .028);
            float plein_ = 1. - smoothstep(-.5 * aa, .5 * aa, barre);
            vec3 bois_ = vec3(0.);
            if (plein_ > 0.) {
              float relief = smoothstep(0., .02, abs(di - ch * .5) - ch * .18);
              bois_ = vTeinte.rgb * (.72 + .4 * relief) + (porte && bas < .42 && bas > ch ? -.18 * vTeinte.rgb : vec3(0.));
            }
            if (plein_ > .999) { diffuseColor.rgb = bois_; vRug = .45; }
            else if (porte && abs(p.x - t.x + .2) < .017 && abs(p.y - 1.08) < .24) { diffuseColor.rgb = vec3(.72, .6, .36); vRug = .25; }
            else {
              // --- derri\xE8re la vitre
              vec3 V = normalize(vMonde - cameraPosition), T = vec3(vN.z, 0., -vN.x);
              vec3 r = vec3(dot(V, T), V.y, max(.06, -dot(V, vN)));
              float l = vLieu.y, g = vHas(graine + 3.); vec2 p0 = vec2(vLieu.x, vLieu.z + p.y); // m\xE8tres dans la boutique, depuis le sol
              const float F = 3.1, C = 2.95; bool sol = genre == 3. || genre > 13.5; float E = sol || porte ? .02 : .34; // fond, plafond, estrade
              vec2 dx = dFdx(p0), dy = dFdy(p0);
              vec3 mur = genre < .5 ? mix(vec3(.62, .60, .56), vec3(.50, .36, .27), g) : genre < 1.5 ? vec3(.66, .48, .29) : genre < 3.5 ? vec3(.55, .38, .22) : genre < 5.5 ? mix(vec3(.62, .64, .62), vec3(.36, .46, .50), g) : genre > 13.5 ? vec3(.46, .36, .26) : genre < 7.5 ? mix(vec3(.30, .30, .36), vec3(.58, .54, .48), g) : vec3(.62, .60, .52);
              // bo\xEEte : murs de c\xF4t\xE9, fond, sol, plafond
              float tx = (r.x > 0. ? l - p0.x : -p0.x) / (abs(r.x) < 1e-3 ? 1e-3 : r.x), ty = (r.y > 0. ? C - p0.y : -p0.y) / (abs(r.y) < 1e-3 ? 1e-3 : r.y), tz = F / r.z;
              float tt = min(tz, min(abs(tx), abs(ty)));
              vec3 h = vec3(p0, 0.) + r * tt; vec3 col;
              float loin = h.z / F;
              if (tt == tz) {
                vec4 f = vEtal(11., vec2(h.x + g, h.y - .1), dx * 2.4, dy * 2.4, graine + 1.);
                col = genre > 2.5 && genre < 3.5 || (genre > 4.5 && genre < 5.5) ? mur * (.72 + .28 * smoothstep(0., 1.2, h.y)) : mix(mur, f.rgb, f.a * step(h.y, 2.2));
              } else if (abs(ty) <= abs(tx)) {
                if (r.y > 0.) { vec2 s = fract(h.xz * vec2(.62, .8)) - .5; col = vec3(.42, .40, .36) + vec3(1.9, 1.55, 1.05) * (1. - smoothstep(.05, .10, length(s))); }
                else col = mix(vec3(.34, .23, .14), vec3(.42, .40, .37), step(.5, g)) * (.8 + .2 * step(.03, fract(h.x * 5.)));
              } else col = mur * .72;
              col *= mix(.62, .30, loin);
              // l'\xE9talage : deux plans, l'un derri\xE8re l'autre
              if (!porte) {
                float z2 = 1.35, z1 = .42; vec2 a2 = p0 + r.xy / r.z * z2, a1 = p0 + r.xy / r.z * z1;
                bool plein = genre > .5 && genre != 2. && genre != 4. && genre != 12.;
                if (!plein && z2 < h.z && a2.x > 0. && a2.x < l && a2.y > .02 && a2.y < 2.1) { vec4 e = vEtal(genre, vec2(a2.x + 1.1, a2.y - .02), dx * 1.35, dy * 1.35, graine + 1.); if (e.a > .5) col = e.rgb * .42; }
                if (r.y < 0.) { float te = (E - p0.y) / r.y, z = te * r.z; if (te > 0. && z < 1.05 && z < h.z) { col = vec3(.50, .38, .25) * (.75 + .25 * smoothstep(.0, .5, abs(z - .42))); } }
                if (a1.x > 0. && a1.x < l && a1.y > E && a1.y < E + 2.1 && (r.y >= 0. || (E - p0.y) / r.y * r.z > z1 - .02 || (E - p0.y) / r.y < 0.)) {
                  vec4 e = vEtal(genre, vec2(a1.x, a1.y - E), dx, dy, graine);
                  if (e.a > .5) { col = e.rgb * (genre == 5. ? .62 : genre == 8. || genre == 13. || genre == 14. ? .8 : 1.) * mix(.98, .80, 1. - smoothstep(0., .5, a1.y - E)); if (genre < .5 || genre == 12.) { float s = floor(a1.x / .8) + graine; float vif = vHas(s); col = mix(col, vif < .3 ? col.brg : vif < .6 ? vec3(dot(col, vec3(.33))) * vec3(1.08, 1., .9) : col, .6); } }
                }
              }
              if (creuse) { // la m\xEAme niche que la vitrine en 3D : 62 cm de fond, un seul \xE9talage par baie
                vec2 k = vec2(2.4, 2.34) / t; float fond = .6, z = .3;
                float bx = (r.x > 0. ? t.x - p.x : -p.x) / (abs(r.x) < 1e-3 ? 1e-3 : r.x), by = (r.y > 0. ? t.y - p.y : -p.y) / (abs(r.y) < 1e-3 ? 1e-3 : r.y), bz = fond / r.z, b = min(bz, min(abs(bx), abs(by)));
                vec3 c = vec3(p, 0.) + r * b;
                col = b == bz ? NICHE_FOND : abs(by) <= abs(bx) ? (r.y > 0. ? NICHE_HAUT : NICHE_BAS) : NICHE_COTE;
                bool plein = genre == 1. || genre == 3.; if (plein) z = .42;
                vec2 a = (p + r.xy / r.z * z) * k; a = vec2((a.x - 1.2) / .96 + 1.2, a.y - .1);
                if (z < c.z + .001 && a.x > 0. && a.x < 2.399 && a.y > 0. && a.y < 2.09) { vec4 e = vEtal(genre, a, dx * k.x, dy * k.y, 0.); // l'\xE9talage photographi\xE9 sous des spots, ramen\xE9 \xE0 la lumi\xE8re plus douce de la 3D : \xE9cart moyen mesur\xE9 de part et d'autre du relais
                  if (e.a > .5) col = genre == 1. ? mix(e.rgb, vec3(.50, .32, .15), .35) : e.rgb * (genre == 0. ? vec3(1., .95, .88) : genre == 2. ? vec3(.70, .68, .64) : genre == 3. ? vec3(.85, .70, .70) + .06 : vec3(.85, .8, .75)); }
              }
              // ombre du linteau et de l'encadrement sur le premier plan
              if (!creuse) col *= .72 + .28 * smoothstep(0., .4, db);
              vLum = col * ${e?"0.86":"0.92"}${i.soir?" * vec3(1.34, 1.16, .92)":""}; diffuseColor.rgb = vec3(.012); vRug = .045;
              ${i.glace?.verre??""}
              vLum *= 1. - plein_; diffuseColor.rgb = mix(diffuseColor.rgb, bois_, plein_); vRug = mix(vRug, .45, plein_);
            }
          }
        }
      }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRug;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vLum;"),i.glace?.poser(r)},t}function J0(i){let e=new Map;for(let t of i){if(t.origine!=="lue"||t.combles.v===null)continue;let n=e.get(t.indice)??new Map;for(let r of t.aretes)n.set(r,t.combles.v);e.set(t.indice,n)}return e}function yf(i){let e=new Map;for(let t of i){let n=e.get(t.indice)??new Set;t.aretes.forEach(r=>n.add(r)),e.set(t.indice,n)}return e}var _f=55,Q0=195,Js=i=>Math.round(255*Math.pow(i/255,2.2));function Y0(i,e=!1,t=0,n=!1,r=!1){let s=i.menuiserie.clone(),o=t>0?i.crepi?.map:null;return e&&(s.defines={...s.defines,PANS_LONGS:1}),s.shadowSide=lt,o&&(s.customProgramCacheKey=()=>"facade-grain-"+t+n+r),s.onBeforeCompile=a=>{o&&(a.uniforms.uEnduit={value:o},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
          // m\xEAme tampon que la normale : son quatri\xE8me octet porte la hauteur au-dessus du sol
          attribute vec4 paroi;
          varying vec4 vParoi;
          varying float vGrain;`).replace("#include <project_vertex>",`
          vParoi = vec4(dot(position.xz, vec2(paroi.z, -paroi.x)), position.y, paroi.w * 63.5, color.a * 64.);
          // le grain ne va que sur l'enduit et la pierre, jamais sur les images de l'atlas
          vGrain = enduit.a < .002 ? 1. : enduit.a * 255. < 11.5 && abs(uv.x - ${((ut[0]+ut[2])/2).toFixed(5)}) < .009 && abs(uv.y - ${((ut[1]+ut[3])/2).toFixed(5)}) < .009 ? .55 : 0.;
          vGrain *= 1. - smoothstep(60., 95., metres);
          #include <project_vertex>`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D uEnduit;
          varying vec4 vParoi;
          varying float vGrain;`).replace("#include <color_fragment>",`#include <color_fragment>
          if (vGrain > .01) {
            ${r?O0:`float vA = texture2D(uEnduit, vParoi.xy * .42).g, vB = ${n?".78":"texture2D(uEnduit, vParoi.xy * vec2(.047, .031)).g"};
            diffuseColor.rgb *= 1. + vGrain * ${t.toFixed(2)} * ((vA - .78) * 1.5 + (vB - .78) * 1.9);
            // pied du mur sali par la pluie, ombre douce sous le toit
            if (vGrain > .9) diffuseColor.rgb *= (.80 + .20 * smoothstep(-.1, 1.1, vParoi.z)) * (.74 + .26 * smoothstep(.1, 1.5, vParoi.w));`}
          }`)),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 retrait;
        attribute vec4 enduit;
        #ifdef PANS_LONGS
          attribute vec2 demiPan;
        #endif
        varying vec4 vMur;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec2 saillie = retrait.xy * 0.0001;
        // Un seul facteur pour tout le pan, m\xEAme pour une longue corniche.
        vec2 pied = retrait.zw * 0.05;
        vec2 ecart = cameraPosition.xz - pied;
        #ifdef PANS_LONGS
          vec2 demi = demiPan * 0.01;
          ecart -= demi * clamp(dot(ecart, demi) / max(1., dot(demi, demi)), -1., 1.);
        #endif
        float metres = length(ecart);
        float plat = smoothstep(27., ${_f}., metres);
        // Les deux pentes du store deviennent verticales avec leur projection.
        if (abs(normal.y) > 0.1 && abs(normal.y) < 0.99)
          objectNormal = normalize(vec3(normal.x, normal.y * (1. - plat), normal.z));`).replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed.xz -= saillie * plat;
        vMur = vec4(enduit.rgb, smoothstep(125., ${Q0}., metres));`).replace("#include <project_vertex>",`#include <project_vertex>
        ${Rl("enduit.a * 255. * plat")};`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMur;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vMur.rgb, vMur.a);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.784, vMur.a);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor *= 1. - vMur.a;`),i.vivantes&&Wl(a,i.vivantes,"vMur.a")},s}var vf=class extends fn{murs=0;faces=0;ordre=new Uint8Array(256);retraits=new Int16Array(4096);enduits=new Uint8Array(4096);longs=[];pan;centreX=0;centreZ=0;mur;couche=0;boiteUnie=!1;legere=!1;plat=!1;parois=[];quad(e,t,n,r,s,o,a,c=1,l=c){let u=this.pan,h=this.sommets,d=u.p(0,0),f=s[0]*u.nx+s[2]*u.nz>.01;if(this.plat&&!f&&this.couche!==Ft.couvertine[0])return;let g=h*4;if(g===this.retraits.length){let b=new Int16Array(2*g),p=new Uint8Array(2*g);b.set(this.retraits),p.set(this.enduits),this.retraits=b,this.enduits=p;let m=new Uint8Array(this.ordre.length*2);m.set(this.ordre),this.ordre=m}this.ordre[h/4]=this.couche?f?1:2:0,this.couche?f&&(this.faces+=6):this.murs+=6;for(let b of[e,t,n,r]){let p=(b[0]-d[0])*u.nx+(b[2]-d[2])*u.nz;this.retraits[g]=Math.round(1e4*p*u.nx),this.retraits[g+1]=Math.round(1e4*p*u.nz),this.retraits[g+2]=this.centreX,this.retraits[g+3]=this.centreZ,this.enduits[g]=this.mur[0],this.enduits[g+1]=this.mur[1],this.enduits[g+2]=this.mur[2],this.enduits[g+3]=this.couche,g+=4}super.quad(e,t,n,r,s,this.boiteUnie?ut:o,a,c,l)}objet(e){let t=this.geometrie(!0),n=t.index.array,r=this.murs,s=r+this.faces,o=[0,r,s];for(let u=0;u<this.sommets;u+=4){let h=this.ordre[u/4],d=o[h];n[d]=u,n[d+1]=u+1,n[d+2]=u+2,n[d+3]=u,n[d+4]=u+2,n[d+5]=u+3,o[h]+=6}if(t.setAttribute("retrait",new $e(this.retraits.slice(0,this.sommets*4),4)),t.setAttribute("enduit",new $e(this.enduits.slice(0,this.sommets*4),4,!0)),this.longs.length){let u=new Int16Array(2*this.sommets);for(let{debut:h,fin:d,x:f,z:g}of this.longs)for(let b=h;b<d;b++)u[2*b]=f,u[2*b+1]=g;t.setAttribute("demiPan",new $e(u,2))}if(this.parois.length){let u=t.attributes.normal,h=t.attributes.color,d=t.attributes.position;for(let[f,g,b,p]of this.parois)for(let m=f;m<g;m++){let x=d.getY(m)-b;u.setW(m,pn.clamp(x/63.5,-1,1)),h.setW(m,pn.clamp((p-x)/64,0,1))}t.setAttribute("paroi",u)}t.computeBoundingBox();let a=t.boundingBox,c=new Ze(t,e);c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1;let l=n.length;return t.setDrawRange(0,l),c.onBeforeShadow=()=>t.setDrawRange(0,r),c.onAfterShadow=()=>t.setDrawRange(0,l),c.onBeforeRender=(u,h,d)=>{let{x:f,z:g}=d.position,b=Math.hypot(Math.max(0,a.min.x-f,f-a.max.x),Math.max(0,a.min.z-g,g-a.max.z));l=b>Q0?r:b>_f?s:n.length,t.setDrawRange(0,l)},c}},Ft={mur:[0,0],fenetre:[1,.015],porte:[2,.03],pilastre:[3,.035],acrotere:[4,.04],accent:[5,.045],boutique:[6,.06],volet:[7,.072],vitrine:[8,.08],enseigne:[9,.09],couvertine:[10,.1],cadre:[11,.105],zinc:[12,.12],bandeau:[13,.13],appui:[14,.2],moulure:[15,.22],corniche:[16,.36],console:[17,.76],barreau:[18,.8],balcon:[19,.82],ecran:[20,.87],dalle:[21,.9],rampe:[22,.91],auvent:[23,.96],store:[24,1.15],soubassement:[3,.035],echarpe:[3,.035],chaine:[4,.04],poteau:[4,.04],croix:[5,.045],avantToit:[17,.55],oriel:[20,.85],orielBaie:[21,.9],orielMoulure:[22,.93]};function uM(i){let e=i.map(n=>({bas:Math.min(...n.map(r=>r[1])),haut:Math.max(...n.map(r=>r[1]+r[3]))})).sort((n,r)=>n.bas-r.bas),t=[];for(let n of e){let r=t.at(-1);r&&n.bas<=r.haut?r.haut=Math.max(r.haut,n.haut):t.push(n)}return t}function hM(i,e,t,n,r,s,o,a,c=!0){let{o:l,u}=t.pose,h=t.largeur.v,d=t.hauteur.v,f=e.pan=new Be(l[0],l[1],l[0]+u[0]*h,l[1]+u[1]*h,n);e.centreX=Math.round(20*(l[0]+u[0]*h/2)),e.centreZ=Math.round(20*(l[1]+u[1]*h/2));let{st:g,moderne:b,motif:p,acro:m,hr:x}=s,v=g.mur,y=g.gr\u00E8s,S=s.decor&&t.decor?s.decor:void 0,_=t.decor?.pans?.filter(se=>se.arete===t.aretes[0]);if(_?.length){e.mur=[Js(v[0]),Js(v[1]),Js(v[2])];for(let se of _)B0(i,e,f,se,d,n,g.fenetre);return}let w=S?Math.floor(aa(l[0],l[1],"variante")*9973):t.num,M=ua(h,s),E=d+m,D=s.lecture?s.lecture.style.v:t.style.v,P=D==="vitre_metal",U=D==="immeuble_moulur\xE9",A=g.volet,R=t.ouvertures.lignes,{rdc:C,boutique:L}=Bl(t,s),T=C>1.8?C+(L?.09:0):0;e.mur=[Js(v[0]),Js(v[1]),Js(v[2])],e.couche=Ft.mur[0];let N=i.garni&&L?sf(i,t):[],F=S&&a&&i.lieu.style?.jeu,V=!!(c&&F&&N.length)&&fM(i,l,u,h)<F.creuses,z=L?zl(h,r,N).map((se,oe)=>{let me=C-.68,ue=se.b-se.a,B=Math.max(1,Math.round((ue-1.6)/2.65)),I=(ue-1.6)/B,H=w+oe,q={restaurant:3,cafe:3,florist:4,books:2,bakery:1,pastry:i.garni?1:void 0,clothes:0}[se.metier]??(N.length?se.metier?[0,5][H%2]:5:i.garni&&H%6===1?5:H%6),Q=xf(se.metier,H),ne=V&&se.u!==void 0&&S.a!==1?jl[Q]:void 0,Ae=!!S?.a&&!ne,ve=ue>3&&me>2.24&&(F?!Ae&&H*37%100/100<F.stores*(Q==="cafe"||Q==="pain"?2:.6):H%3===0||q===3),_e=ve?me-.27:me,Pe=se.u!==void 0&&Ws(se.metier)&&ue>3&&I>1.5?Array.from({length:Math.min(B,4)},(ge,Ee)=>[se.a+1.38+Ee*I,.26,se.a+1.34+(Ee+1)*I,_e]):[],he=Pe.every(([ge,Ee,Se])=>ca(i,f,"vitrine-boulangerie",(ge+Se)/2,Ee,Ft.vitrine[1],(Se-ge)/2.4))?Pe:[];if(F){let ge=oe===0&&S.r?S.r:n0(F,aa(l[0]+oe*7.3,l[1],"devanture"),aa(l[0]+oe*7.3,l[1],"teinte")),Ee=vt(ge),Se=Ee[0]*.21+Ee[1]*.72+Ee[2]*.07>150,Re=I>2?Se?.42:.2:.12,Ve=Se?.42:.3,K=Array.from({length:B},(Te,Ie)=>[se.a+1.38+Ie*I+Re/2,Ve,se.a+1.34+(Ie+1)*I-Re/2,_e]),we=ne?K.filter(([Te,Ie,Me])=>Me-Te>1.5&&ca(i,f,ne,(Te+Me)/2,Ie,Ft.vitrine[1],(Me-Te)/2.4)).slice(0,3):[];return{...se,v:me,l:ue,n:B,pas:I,num:H,type:q,store:ve,vitrage:_e,creux:[],etalage:Q,teinte:Ee,clair:Se,baies:K,piece:ne,arcade:Ae,profondes:we,m:Re}}return{...se,v:me,l:ue,n:B,pas:I,num:H,type:q,store:ve,vitrage:_e,creux:he,etalage:Q,profondes:[]}}):[],X=z.flatMap(se=>[...se.creux,...se.profondes]),ee=e.sommets;if(!X.length)f.image(e,0,-1.2,h,E,0,ut,v);else{let se=0;for(let[oe,me,ue,B]of X)f.image(e,se,-1.2,oe,E,0,ut,v),f.image(e,oe,-1.2,ue,me,0,ut,v),f.image(e,oe,B,ue,E,0,ut,v),se=ue;f.image(e,se,-1.2,h,E,0,ut,v)}S&&e.parois.push([ee,e.sommets,n,E]);let G=0,Z=P?[]:R.flat();function W(se,oe,me,ue){for(let B=0;B<Z.length;B++){let I=Z[B];if(I[1]<ue&&I[1]+I[3]>oe&&I[0]-I[2]/2<me&&I[0]+I[2]/2>se)return!0}return!1}function j(se){let[oe,me]=Ft[se];return e.couche=oe,e.legere&&se!=="couvertine"&&me<.4?.012*oe:me}let k=(se,oe,me,ue,B,I,H=0,q="fgdhb")=>{if(se=Math.max(0,se),oe=Math.max(G,oe),me=Math.min(h,me),ue=Math.min(E,ue),me-se<.001||ue-oe<.001||W(se,oe,me,ue))return;let Q=j(B);e.boiteUnie=!0,e.legere&&B!=="couvertine"&&Q<.4?q.includes("f")&&f.image(e,se,oe,me,ue,Q,ut,I):f.boite(e,se,oe,me,ue,H,Q,I,1,q),e.boiteUnie=!1},J=(se,oe,me,ue,B,I="fenetre",H=kt)=>{se<0||me>h||oe<G||ue>E||me-se<.001||ue-oe<.001||I==="volet"&&W(se,oe,me,ue)||f.image(e,se,oe,me,ue,j(I),B,H)},ie=!m&&!W(0,d-(S?.t?.34:.19),h,d)?d-(S?.t?.34:.19):E,re=S?.b?vt(S.b):null,de=S?.o&&R.length>1&&R[0].length>1?R[0][Math.min(1,R[0].length-1)]:null,ce=de?{a:de[0]-de[2]/2-.42,c:de[0]+de[2]/2+.42,b:Math.min(...R[0].map(se=>se[1]))-.7,d:Math.max(...R[Math.max(0,R.length-2)].map(se=>se[1]+se[3]))+.42}:null,be=(se,oe,me,ue)=>!!ce&&se-me/2>=ce.a&&se+me/2<=ce.c&&oe>=ce.b&&oe+ue<=ce.d,xe=(se,oe,me,ue,B,I,H)=>{let q=se-me/2,Q=se+me/2,ne=oe+ue,Ae=b?Mi:Ht;if(be(se,oe,me,ue)){J(q,oe,Q,ne,Ae[(w+H)%Ae.length],"orielBaie");return}let ve=S&&i.lieu.style&&!b&&!P&&t.origine!=="lue"&&oe>C?S.e===2?S.f?1:0:S.f&&ue>1.3?2:-1:-1;if(J(q,oe,Q,ne,ve>=0?Um[ve]:Ae[(w+H)%Ae.length]),P)return;let _e=Math.min(S?.e?U?.22:.17:U?.18:.105,B*.42);if(re){let he=Math.min(.17,B*.42);if(oe>C)return;k(q-he,oe,q,ne,"cadre",y,0,"fgd"),k(Q,oe,Q+he,ne,"cadre",y,0,"fgd"),k(q-he,ne,Q+he,ne+he,"cadre",y,0,"fhb"),k(q-he,oe-.11,Q+he,oe,"appui",y);return}if(!p&&_e>.02&&(D!=="bandes_xxe"||S)){let he=D==="recent_1980_2000"&&!S?"appui":"cadre";k(q-_e,oe,q,ne,he,y,0,"fgd"),k(Q,oe,Q+_e,ne,he,y,0,"fgd"),k(q-_e,ne,Q+_e,Math.min(ie,ne+_e),he,y,0,"fhb"),U&&k(q-_e,ne+_e,Q+_e,Math.min(ie,ne+_e+.08),"moulure",y)}k(q-_e,oe-.11,Q+_e,oe,"appui",y),i.garni&&!b&&g.fleurs&&!(S&&t.origine==="lue"&&S.j!==1)&&!I&&oe>C&&H<4&&oe<(S?.j===1?14:9.5)&&me>.6&&me<1.7&&(w*31+Math.round(se*10)*17+Math.round(oe)*13>>>0)%10<(S?.j===1?9:5)&&jr(i,f,"jardiniere-geraniums",se,oe,.03,[me/.95,1,1],[0,0,0,1,2][(S?w:t.indice)*7%5]);let Pe=Math.min(me/2,B*.48-_e-.03);if(g.avecVolets&&Pe>.12){let he=Xr[S?S.c??0:t.indice%2];for(let ge of[q-_e-Pe,Q+_e])k(ge,oe,ge+Pe,ne,"volet",A,0,ge<q?"gb":"db"),J(ge,oe,ge+Pe,ne,he,"volet",A)}if(I&&p){let he=Math.min(1.37,(me+B-.25)/2),ge=se-he,Ee=se+he;k(ge,oe-.95,Ee,oe-.8,"dalle",y),k(ge,oe-.72,Ee,oe-.16,"ecran",p.accent,.82,"fh");for(let Se of[ge,Ee-.05])k(Se,oe-.8,Se+.05,oe-.04,"rampe",_n,0,"fgd");k(ge,oe-.04,Ee,oe,"rampe",_n,.84,"fh")}else if(I){let he=q-_e,ge=Q+_e;k(he,oe-.95,ge,oe-.8,"balcon",y),k(he,oe-.05,ge,oe,"balcon",_n,.76);for(let Ee=he;Ee<ge;Ee+=e.legere?.34:.16)k(Ee,oe-.8,Ee+.025,oe-.05,"barreau",_n,.77,e.legere?"f":"fgd");for(let Ee of[he,ge-.04])k(Ee,oe-.05,Ee+.04,oe,"console",_n,Ft.appui[1])}},ye={pan:f,centre:[l[0]+u[0]*h/2,l[1]+u[1]*h/2],demi:h>54?[u[0]*h/2,u[1]*h/2]:[0,0],mur:v};if(L){for(let se of z){let{a:oe,b:me,metier:ue,v:B,l:I,n:H,pas:q,num:Q,type:ne,store:Ae,vitrage:ve,creux:_e}=se,Pe=Al(ue),he=se.teinte??ia[Pe<0?Q%6:Pe],ge=se.teinte?0:.12,Ee=oe+ge;for(let[Se,Re,Ve,K]of[..._e,...se.profondes]){k(Ee,0,Se,C,"boutique",he),k(Se,0,Ve,Re,"boutique",he),k(Se,K,Ve,C,"boutique",he),Ee=Ve;let we=se.profondes.length?se.piece:"vitrine-boulangerie";jr(i,f,we,(Se+Ve)/2,Re,Ft.vitrine[1],[(Ve-Se)/2.4,(K-Re)/2.34,1])}if(k(Ee,0,me-ge,C,"boutique",he),a&&se.baies){let{clair:Se,baies:Re,etalage:Ve,m:K=.12}=se,we=!!se.arcade&&!Ae,Te=Se?q0[Q%q0.length]:Yl(he,1.35),Ie=se.arcade?y:Se?Yl(he,.9):he,Me=se.arcade?.16:Se?.07:0;if(a.ouvrir(ye,oe+.24,0,oe+1.3,B,Ft.vitrine[1],oe,me,Ve,Q,Te,Ie,{porte:!0,arc:we,bord:se.arcade?.1:0}),Re.forEach(([ht,rt,en,tn],Ri)=>{if(Ri<_e.length)return;let ri=se.profondes.some(su=>su[0]===ht);a.ouvrir(ye,ht,rt,en,ri?tn:we?Math.min(tn+.12,C-.52):tn,Ft.vitrine[1]-(ri?G0:0),oe,me,H0(ue)?Ve:xf("",Q+Math.floor(Ri/3)),Q+Ri,ri?k0:Te,Ie,{arc:we&&!ri,bord:ri?0:Me,creuse:ri})}),!Se)for(let ht=0;ht<=H;ht++){let rt=oe+1.36+ht*q;k(Math.min(rt-K/2+.03,me-.2),.3,Math.min(rt+K/2-.03,me-.13),B+.06,"cadre",Yl(he,1.22),Ft.boutique[1],"fgd")}Se&&k(oe+1.34,0,me,.34,"volet",S.s?vt(S.s):Yl(he,.8),0,"fh");let pe=i.lieu.style?.jeu.enseignes[ue]??Tl(ue),Fe=Math.min(3.1,I-.6),je=Fe*.156;pe&&Fe>1.2&&a.ecrire(ye,pe,oe+(I-Fe)/2,B+.36-je/2+(Ae?.05:0),oe+(I+Fe)/2,B+.36+je/2+(Ae?.05:0),Ft.enseigne[1],he)}else{J(oe+.24,0,oe+1.3,B,Sl,"vitrine");for(let Ve=0;Ve<H;Ve++)Ve>=_e.length&&J(oe+1.38+Ve*q,.26,oe+1.34+(Ve+1)*q,ve,Vs[ne],"vitrine");let Se=wl(ue),Re=Math.min(3,I-.6);Se&&J(oe+(I-Re)/2,B+.16,oe+(I+Re)/2,B+.58,Se,"enseigne")}if(Ae)for(let Se=0;Se<H;Se++){let Re=oe+1.35+Se*q,Ve=Re+q,K=El[Q%4],we=B-.13,Te=B+.14,Ie=ve+.01,Me=Ft.store[1],pe=f.p(Re,we,Me),Fe=f.p(Ve,we,Me),je=f.p(Ve,Te,.1),ht=f.p(Re,Te,.1),rt=(Te-we)/1.05,en=1/Math.hypot(1,rt),tn=f.nx*rt*en,Ri=f.nz*rt*en;e.couche=Ft.store[0],e.quad(pe,Fe,je,ht,[tn,en,Ri],K,kt),e.couche=Ft.store[0],e.quad(ht,je,Fe,pe,[-tn,-en,-Ri],K,kt,.65),e.quad(pe,Fe,f.p(Ve,Ie,Me),f.p(Re,Ie,Me),[-f.nx,0,-f.nz],K,kt,.65),J(Re,Ie,Ve,we,[K[0],K[1],K[2],K[1]+.02],"store")}}k(.08,C,h-.08,C+.09,"moulure",y)}else if(C>1.8){let{centres:se,place:oe,w:me}=M,ue=se.length,B=se[0]+me/2,I=Math.min(2.65,C);Z.push([se[0],0,me,I]);for(let H=1;H<ue;H++)Z.push([se[H],C*.28,me,C*.54]);J(se[0]-me/2,0,B,I,zs[w%3],"porte",S?Z0[w%Z0.length]:[100,74,55]);for(let H=1;H<ue;H++)xe(se[H],C*.28,me,C*.54,oe-me,!1,H);if(S&&!P){let H=Math.min(.17,(oe-me)*.42),q=se[0]-me/2;S.e&&(k(q-H,0,q,I,"cadre",y,0,"fgd"),k(B,0,B+H,I,"cadre",y,0,"fgd"),k(q-H,I,B+H,Math.min(C-.04,I+.2),"cadre",y,0,"fhb"));let Q=Math.min(.72,C*.28-.14);if(S.s&&Q>.2){let ne=vt(S.s);k(0,0,q-H,Q,"soubassement",ne,0,"fh"),k(B+H,0,h,Q,"soubassement",ne,0,"fh")}}}if(p&&h>5&&!L&&T){let se=M.centres[0];k(se-1.18,Math.min(2.65,C)+.04,se+1.18,Math.min(2.65,C)+.19,"auvent",p.accent)}if(G=T,!P&&p&&h>5&&(k(0,x-.24,h,x,"accent",p.accent,0,"f"),m&&k(0,E-.22,h,E-.08,"acrotere",p.accent,0,"f"),p.tour))for(let se=3;se<M.centres.length;se+=4){let oe=(M.centres[se-1]+M.centres[se])/2;k(oe-.18,x,oe+.18,d,"pilastre",p.accent,0,"f")}if(ce){let{a:se,b:oe,c:me,d:ue}=ce,B=[112,150,132];e.couche=Ft.oriel[0],e.boiteUnie=!0,f.boite(e,se,oe,me,ue,0,Ft.oriel[1],v,1,"fgd"),e.couche=Ft.orielMoulure[0];let I=R.slice(1).map(H=>Math.min(...H.map(q=>q[1]))).filter(H=>H-.4>oe+.2&&H<ue-.6&&!W(se,H-.4,me,H-.24)).map(H=>[H-.395,H-.235,y]);for(let[H,q,Q]of[[oe,oe+.14,y],...I,[ue-.12,ue+.02,y],[ue+.02,ue+.2,B]])f.boite(e,Math.max(0,se-.05),H,Math.min(h,me+.05),q,0,Ft.orielMoulure[1],Q,1,"fgdhb");e.couche=Ft.appui[0],f.boite(e,se+.25,oe-.34,me-.25,oe,0,Ft.appui[1],y,1,"fgdb"),e.boiteUnie=!1}let Ce=[];P?uM(R).forEach(({bas:se,haut:oe},me)=>{let ue=Math.max(1,Math.round(h/1.7)),B=(h-.16)/ue;for(let I=0;I<ue;I++){let H=.08+I*B;J(H,se,H+B-.04,oe,Mi[(I+me)%Mi.length]),k(H+B-.04,se,H+B,oe,"accent",_n,0,"fgd"),Z.push([H+(B-.04)/2,se,B-.04,oe-se])}}):R.forEach((se,oe)=>{se.forEach(([ue,B,I,H],q)=>{let Q=q?ue-se[q-1][0]-(I+se[q-1][2])/2:2*ue-I,ne=q+1<se.length?se[q+1][0]-ue-(I+se[q+1][2])/2:2*(h-ue)-I;if(t.origine==="lue")for(let[ve,_e,Pe,he]of Z){if(_e>=B+H||_e+he<=B||ve===ue)continue;let ge=Math.abs(ve-ue)-(I+Pe)/2;ve<ue?Q=Math.min(Q,ge):ne=Math.min(ne,ge)}let Ae=t.origine==="lue"?s.balcon&&q===Math.floor(se.length/2):Kh(s,M,q);xe(ue,B,I,H,Math.max(0,Math.min(Q,ne)),!!Ae,oe+q)});let me=Math.min(...se.map(ue=>ue[1]));!p&&!re&&me-.38>=T&&(U||D==="bandes_xxe"||S?.k)&&!Ce.some(ue=>Math.abs(ue-me)<.14)&&!W(0,me-.38,h,me-.24)&&(Ce.push(me),k(0,me-.38,h,me-.24,"bandeau",y))}),re&&!P&&$();function $(){let oe=Math.max(T,.02),me=ie,ue=[];R.forEach((I,H)=>{let q=Math.min(...I.map(ne=>ne[1])),Q=H?Math.max(...R[H-1].map(ne=>ne[1]+ne[3])):oe;ue.push(H?Math.max(Q+.14,q-Math.min(.95,(q-Q)*.62)):oe)});let B=(I,H,q,Q,ne,Ae)=>{if(q-I<.3||Q-H<.25||W(I,H,q,Q))return;let ve=j(Ae),_e=Math.min(.15,(q-I)*.35),Pe=ne?[[I,H],[I+_e,H],[q,Q],[q-_e,Q]]:[[q-_e,H],[q,H],[I+_e,Q],[I,Q]];e.boiteUnie=!0;let[he,ge,Ee,Se]=Pe.map(([Re,Ve])=>f.p(Re,Ve,ve));e.quad(he,ge,Ee,Se,f.n,ut,re),e.boiteUnie=!1};R.forEach((I,H)=>{let q=ue[H],Q=H+1<ue.length?ue[H+1]:me;k(0,q,h,q+.17,"poteau",re,0,"fhb");let ne=[[0,.17],[h-.17,h]];for(let[_e,Pe,he,ge]of I){let Ee=_e-he/2,Se=_e+he/2;for(let Re of[Ee-.17,Se])ne.push([Math.max(0,Re),Math.min(h,Re+.17)]);k(Ee,Pe+ge,Se,Math.min(Q,Pe+ge+.13),"poteau",re,0,"fb"),k(Ee,Math.max(q+.17,Pe-.12),Se,Pe,"poteau",re,0,"fh"),S?.m===void 0||S.m===0||Pe-.12-q-.17<.3||W(Ee,q+.17,Se,Pe-.12)?(B(Ee,q+.17,Se,Pe-.12,!0,"echarpe"),B(Ee,q+.17,Se,Pe-.12,!1,"croix")):(e.boiteUnie=!0,Hh(e,f,Ee,q+.17,Se,Pe-.12,{bois:re,m:S.m,d:j("echarpe")*1.25}),e.boiteUnie=!1)}ne.sort((_e,Pe)=>_e[0]-Pe[0]);let Ae=-1;for(let[_e,Pe]of ne){let he=Math.max(_e,Ae);Pe-he>.03&&k(he,q+.17,Pe,Q,"poteau",re,0,"fgd"),Ae=Math.max(Ae,Pe)}let ve=0;for(let[_e,Pe]of ne)_e-ve>.55&&!I.some(([he])=>he>ve&&he<_e)&&B(ve,q+.17,_e,Q,(ve+_e)/2<h/2,"echarpe"),ve=Math.max(ve,Pe)}),me<=d&&k(0,me-.14,h,me,"croix",re,0,"fhb")}if(S?.h&&!P&&h>4){let se=vt(S.h),oe=Math.max(T,.02),me=ie-.04,ue=.34,B=Math.min(...R.flat().map(([q,,Q])=>Math.min(q-Q/2,h-q-Q/2)),1),I=Math.min(.3,B-.24),H=Math.min(.48,B-.2);if(I>.12&&me-oe>2)for(let q of[!1,!0]){k(q?h-I:0,oe,q?h:I,me,"chaine",se,0,q?"fg":"fd");for(let Q=oe;Q+ue<=me;Q+=2*ue)k(q?h-H:I,Q,q?h-I:H,Q+ue-.02,"chaine",se,0,q?"fg":"fd")}}if(m&&o){e.couche=Ft.couvertine[0],e.boiteUnie=!0;let se=2*t.aretes[0],oe=(se+2)%o.P.length,me=o.P,ue=t.origine==="d\xE9duite"?new Be(me[oe],me[oe+1],me[se],me[se+1],n):f;Dl(e,ue,E,o,t.aretes[0],t.aretes.at(-1),!0),e.boiteUnie=!1}else S?.t&&!P?k(0,d-.34,h,d-.22,"avantToit",K0[Math.floor(aa(i.d.batiments[t.indice].p[0],i.d.batiments[t.indice].p[1],"avant-toit")*K0.length)],0,"fb"):P||(k(0,d-.19,h,d,U||S?.e&&!b?"corniche":"moulure",y,0,"fhb"),S?.e&&!b&&k(0,d-.335,h,d-.19,"bandeau",y,0,"fb"));!p&&!P&&(G=0,k(h-.11,0,h-.035,d-(S?.36:.19),"zinc",[126,132,136],0,"fgd"))}function fM(i,e,t,n){let r=e[0]+t[0]*n/2,s=e[1]+t[1]*n/2,o=i.boucle,a=1/0;for(let c=0;c+3<o.length;c+=2)a=Math.min(a,ti(r,s,[o[c],o[c+1],o[c+2],o[c+3]]));return Math.max(0,a-n/2)}var Yl=(i,e)=>[Math.min(255,i[0]*e),Math.min(255,i[1]*e),Math.min(255,i[2]*e)],q0=[[44,46,50],[62,58,54],[96,66,44],[52,62,70],[120,120,118]],Z0=[[112,78,52],[74,92,82],[126,54,48],[70,86,108],[138,102,68]],K0=[[124,96,72],[196,188,172],[104,82,66],[214,206,190]];async function eg(i,e,t,{legere:n=!1,relief:r=330,avance:s,page:o,creuses:a=!0}={}){let c=performance.now(),l=0,u=0,h=i.lieu.style?.jeu.grain??0,d=new Tt,f=Y0(t,!1,h,n,i.lieu.id==="colmar"),g=new Map;o?.groupe(d),o?.garder(f),d.name="fa\xE7ades";for(let w of e.facades){if(!i.d.batiments[w.indice]?.p.length)continue;let{o:M,u:E}=w.pose,D=U=>Math.floor((M[U]+E[U]*w.largeur.v/2)/Jh),P=D(0)+","+D(1);g.has(P)||g.set(P,[]),g.get(P).push(w),u++}let b=i.lieu.style?.jeu.vitrines&&t.vitrines?new $l(t.vitrines.mots):void 0,p=Xs(e.facades),m=new Map,x=i.repris.size?i.repris:yf(e.facades);u+=g.size;let v=0,y=()=>++l<u&&(l-v>=96||performance.now()-c>=8),S=async()=>{await s(l/u),v=l,c=performance.now()},_;for(let w of g.values()){let M=new vf;for(let E of w){let D=i.d.batiments[E.indice],{o:P,u:U}=E.pose,A=Math.max(0,Math.min(E.largeur.v,-P[0]*U[0]-P[1]*U[1])),R=Math.hypot(P[0]+A*U[0],P[1]+A*U[1]);M.plat=R>i.d.jouable+_f+1,M.legere=n||M.plat||R>r;let C=i.d.trottoir;for(let T=0;T<D.p.length;T+=2)C+=i.terrain(D.p[T],D.p[T+1])/(D.p.length/2);D.z!==void 0&&(C=D.z);let L=M.sommets;if(!D.t&&!m.has(E.indice)){let T=x.get(E.indice);m.set(E.indice,Ll(D,T))}if(hM(i,M,E,C,D.c??"",la(D,i.lieu.palette,p.get(E.indice)),m.get(E.indice),b,a),E.largeur.v>54){let T=50*E.largeur.v;M.longs.push({debut:L,fin:M.sommets,x:Math.round(U[0]*T),z:Math.round(U[1]*T)})}s&&y()&&await S()}M.longs.length&&!_&&(_=Y0(t,!0,h,n,i.lieu.id==="colmar"),o?.garder(_)),d.add(M.objet(M.longs.length?_:f)),s&&y()&&await S()}return b&&d.add(...b.objets(t.vitrines,n,o)),s&&await s(1),d}xt();xt();xt();function ng(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new tt,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in s){let h=tg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let b=0;b<o[u].length;++b)f.push(o[u][b][d]);let g=tg(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function tg(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new $e(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let b=u.getComponent(d,g);a.setComponent(d+h,g,b)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Mf(i,e){if(e===fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Us||e===Zo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Us)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ig(i){let e=new Map,t=new Map,n=i.clone();return rg(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function rg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)rg(i.children[n],e.children[n],t)}var ql=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Zl(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zl(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Hi.extractUrlBase(e);o=Hi.resolveURL(l,this.path)}else o=Hi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Cs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===lg){try{o[at.KHR_BINARY_GLTF]=new Gf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:o[h]=new Af;break;case at.KHR_DRACO_MESH_COMPRESSION:o[h]=new Wf(s,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[h]=new Xf;break;case at.KHR_MESH_QUANTIZATION:o[h]=new $f;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function dM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new De(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Zt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new gi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ko(u),l.distance=h;break;case"spot":l=new Ho(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Af=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let r=[];e.color=new De(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Zt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,ot))}return Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(s,s)}return Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ot)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(s[0],s[1],s[2],Zt),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(s[0],s[1],s[2],Zt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ot)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Vf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Hf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Zl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},kf=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let b=new qe,p=new Y,m=new an,x=new Y(1,1,1),v=new Jt(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,b.compose(p,m,x));for(let y in c)if(y==="_COLOR_0"){let S=c[y];v.instanceColor=new hi(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);wt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},lg="glTF",ga=12,sg={JSON:1313821514,BIN:5130562},Gf=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ga),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ga,s=new DataView(e,ga),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===sg.JSON){let l=new Uint8Array(e,ga+o,a);this.content=n.decode(l)}else if(c===sg.BIN){let l=ga+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Yf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Yf[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Qs[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let b=f.attributes[g],p=c[g];p!==void 0&&(b.normalized=p)}h(f)},a,l,Zt,d)})})}},Xf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},$f=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Kl=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,b=g-l,p=-2*f+3*d,m=f-d,x=1-p,v=m-d+h;for(let y=0;y!==a;y++){let S=o[b+y+a],_=o[b+y+c]*u,w=o[g+y+a],M=o[g+y]*u;s[y]=x*S+v*_+p*w+m*M}return s}},pM=new an,jf=class extends Kl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return pM.fromArray(s).normalize().toArray(s),s}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},og={9728:Dt,9729:dt,9984:Tc,9985:Is,9986:Or,9987:Qt},ag={33071:Dn,33648:gs,10497:on},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mM={CUBICSPLINE:void 0,LINEAR:Rr,STEP:Ar},Ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),i.DefaultMaterial}function Kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bM(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function xM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vM(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tf(t.attributes):e=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Tf(i.targets[n]);return e}function Tf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _M=new qe,Zf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new cr(this.options.manager):this.textureLoader=new Go(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Kr(s,a,r),Ei(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Hi.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Sf[r.type],a=Qs[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new $e(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Sf[r.type],l=Qs[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,b,p;if(f&&f!==h){let m=Math.floor(d/f),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(x);v||(b=new l(a,m*f,r.count*f/u),v=new sr(b,f/u),t.cache.add(x,v)),p=new ui(v,c,d%f/u,g)}else a===null?b=new l(r.count*c):b=new l(a,d,r.count*c),p=new $e(b,c,g);if(r.sparse!==void 0){let m=Sf.SCALAR,x=Qs[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,S=new x(o[1],v,r.sparse.count*m),_=new l(o[2],y,r.sparse.count*c);a!==null&&(p=new $e(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,M=S.length;w<M;w++){let E=S[w];if(p.setX(E,_[w*c]),c>=2&&p.setY(E,_[w*c+1]),c>=3&&p.setZ(E,_[w*c+2]),c>=4&&p.setW(E,_[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=og[d.magFilter]||dt,u.minFilter=og[d.minFilter]||Qt,u.wrapS=ag[d.wrapS]||on,u.wrapT=ag[d.wrapT]||on,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Dt&&u.minFilter!==dt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let p=new Mt(b);p.needsUpdate=!0,d(p)}),t.load(Hi.resolveURL(h,s.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ei(h,o),h.userData.mimeType=o.mimeType||yM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Es,Xt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ss,Xt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return nt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let h=r[at.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Zt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=lt);let u=s.alphaMode||Ef.OPAQUE;if(u===Ef.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ef.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==$t&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ze(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==$t&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==$t){let h=s.emissiveFactor;a.emissive=new De().setRGB(h[0],h[1],h[2],Zt)}return s.emissiveTexture!==void 0&&o!==$t&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ot)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Ei(h,s),t.associations.set(h,{materials:e}),s.extensions&&Kr(r,h,s),h})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return cg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=vM(l),h=r[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=cg(new tt,l,t),r[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?gM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let b=u[f],p=o[f],m,x=l[f];if(p.mode===zn.TRIANGLES||p.mode===zn.TRIANGLE_STRIP||p.mode===zn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new wo(b,x):new Ze(b,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===zn.TRIANGLE_STRIP?m.geometry=Mf(m.geometry,Zo):p.mode===zn.TRIANGLE_FAN&&(m.geometry=Mf(m.geometry,Us));else if(p.mode===zn.LINES)m=new Ro(b,x);else if(p.mode===zn.LINE_STRIP)m=new Oi(b,x);else if(p.mode===zn.LINE_LOOP)m=new Co(b,x);else if(p.mode===zn.POINTS)m=new cn(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&xM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ei(m,s),p.extensions&&Kr(r,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Kr(r,h[0],s),h[0];let d=new Tt;s.extensions&&Kr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(pn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new lr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new qe;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ao(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],g=r.samplers[f.sampler],b=f.target,p=b.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,x=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],b=h[3],p=h[4],m=[];for(let v=0,y=d.length;v<y;v++){let S=d[v],_=f[v],w=g[v],M=b[v],E=p[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let D=n._createAnimationTracks(S,_,w,M,E);if(D)for(let P=0;P<D.length;P++)m.push(D[P])}let x=new Oo(s,void 0,m);return Ei(x,r),x})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,_M)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new Y().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Ms:l.length>1?u=new Tt:l.length===1?u=l[0]:u=new wt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Ei(u,s),s.extensions&&Kr(n,u,s),s.matrix!==void 0){let h=new qe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Tt;n.name&&(s.name=r.createUniqueName(n.name)),Ei(s,n),n.extensions&&Kr(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?s.add(ig(d)):s.add(d)}let l=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof Xt||d instanceof Mt)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];mr[s.path]===mr.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(mr[s.path]){case mr.weights:l=di;break;case mr.rotation:l=pi;break;case mr.translation:case mr.scale:l=mi;break;default:n.itemSize===1?l=di:l=mi;break}let u=r.interpolation!==void 0?mM[r.interpolation]:Rr,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+mr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof pi?jf:Kl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MM(i,e,t){let n=e.attributes,r=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new Y(c[0],c[1],c[2]),new Y(l[0],l[1],l[2])),a.normalized){let u=qf(Qs[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new Y,c=new Y;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let b=qf(Qs[d.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Nt;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function cg(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Yf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return ct.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Ei(i,e),MM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?bM(i,e.targets,t):i})}xt();xt();var Jf=2048,Qf=2048,wi=(i,e,t,n)=>[(i+1)/Jf,1-(e+n-1)/Qf,(i+t-1)/Jf,1-(e+1)/Qf],ba=wi(0,800,256,1024),Kf=wi(256,800,256,1024),SM=wi(512,800,512,512),EM=wi(1024,800,512,640),hg=wi(1536,800,256,256),TM=wi(1536,1056,256,384),ug=wi(1792,800,256,320),wM=wi(512,1312,256,128),AM=wi(1792,1120,128,128),fg=29.8,ed=11.4,eo=64,RM=wi(0,0,Math.round(fg*eo),Math.round(ed*eo));function dg(i){let e=document.createElement("canvas");e.width=Jf,e.height=Qf;let t=e.getContext("2d"),n=(o,a,c,l)=>{t.beginPath(),t.moveTo(o,a+l),t.lineTo(o,a+c*.9),t.quadraticCurveTo(o+c*.02,a+c*.3,o+c/2,a),t.quadraticCurveTo(o+c*.98,a+c*.3,o+c,a+c*.9),t.lineTo(o+c,a+l),t.closePath()},r=(o,a,c,l,u,h=!1)=>{n(o+4,a+4,c-8,l-8),t.fillStyle="#a88a74",t.fill(),n(o+20,a+28,c-40,l-40),t.fillStyle="#6e5647",t.fill(),t.save(),n(o+30,a+44,c-60,l-64),t.clip(),t.fillStyle="#23272c",t.fillRect(o,a,c,l);let d=h?["#2c3138","#343b42","#26303a"]:["#33424f","#3f3a4a","#44503f","#54402f","#2f4250","#5a3134"];for(let f=0;f<l;f+=20)for(let g=0;g<c;g+=16)t.fillStyle=d[(g*7+f*3+g*f%11)%d.length],t.fillRect(o+g+1,a+f+1,14,18);t.strokeStyle="#b39680",t.lineWidth=11;for(let f=1;f<=u;f++){let g=o+30+f*(c-60)/(u+1);t.beginPath(),t.moveTo(g,a+l),t.lineTo(g,a+c*1),t.stroke()}t.lineWidth=9,t.beginPath(),t.arc(o+c/2,a+c*.72,c*.2,0,7),t.stroke();for(let f=0;f<6;f++)t.beginPath(),t.arc(o+c/2+Math.cos(f*Math.PI/3)*c*.105,a+c*.72+Math.sin(f*Math.PI/3)*c*.105,c*.055,0,7),t.stroke();for(let f=a+c*1.4;f<a+l;f+=130)t.lineWidth=3,t.strokeStyle="#1a1a1a",t.beginPath(),t.moveTo(o,f),t.lineTo(o+c,f),t.stroke();t.restore()};r(0,800,256,1024,2),r(256,800,256,1024,1,!0);{t.fillStyle="#a88a74",t.beginPath(),t.arc(768,1056,250,0,7),t.fill(),t.fillStyle="#6e5647",t.beginPath(),t.arc(768,1056,218,0,7),t.fill(),t.fillStyle="#252a31",t.beginPath(),t.arc(768,1056,200,0,7),t.fill();for(let c=0;c<12;c++){let l=c*Math.PI/6;t.fillStyle=["#3b5266","#6b3a3c","#5d5a35"][c%3],t.beginPath(),t.arc(768+Math.cos(l)*146,1056+Math.sin(l)*146,34,0,7),t.fill(),t.strokeStyle="#b39680",t.lineWidth=9,t.stroke(),t.beginPath(),t.moveTo(768+Math.cos(l)*46,1056+Math.sin(l)*46),t.lineTo(768+Math.cos(l)*112,1056+Math.sin(l)*112),t.stroke()}t.lineWidth=11,t.beginPath(),t.arc(768,1056,44,0,7),t.stroke(),t.fillStyle="#6b3a3c",t.fill()}{for(let u=0;u<7;u++)n(1024+u*20,800+u*26,512-u*40,640-u*26),t.fillStyle=["#b0917a","#7d6352","#a98a74","#6d5647","#9d7f6b","#57453a","#8a6f5d"][u],t.fill();t.save(),n(1164,982,232,458),t.clip(),t.fillStyle="#94705d",t.fillRect(1024,800,512,640),t.fillStyle="#5b2f26",t.fillRect(1024,1130,512,400),t.strokeStyle="#3a1d18",t.lineWidth=5;for(let u=0;u<9;u++)t.beginPath(),t.moveTo(1164+u*29,1130),t.lineTo(1164+u*29,1440),t.stroke();t.fillStyle="#2a1512",t.fillRect(1276,1130,8,320),t.fillStyle="#b8923f",t.fillRect(1260,1280,10,26),t.fillRect(1290,1280,10,26),t.fillStyle="#7d6352",t.fillRect(1154,1118,252,16),t.restore()}{t.fillStyle="#8c6f5c",t.beginPath(),t.arc(1664,928,126,0,7),t.fill(),t.fillStyle="#efe7d2",t.beginPath(),t.arc(1664,928,108,0,7),t.fill(),t.strokeStyle="#2b2622";for(let c=0;c<12;c++){let l=c*Math.PI/6;t.lineWidth=c%3?6:11,t.beginPath(),t.moveTo(1664+Math.cos(l)*80,928+Math.sin(l)*80),t.lineTo(1664+Math.cos(l)*100,928+Math.sin(l)*100),t.stroke()}t.lineWidth=9,t.beginPath(),t.moveTo(1664,928),t.lineTo(1704,900),t.moveTo(1664,928),t.lineTo(1638,850),t.stroke()}r(1536,1056,256,384,1,!0),t.fillStyle="#c98a63",t.fillRect(1792,1120,128,128),t.fillStyle="#5d2b26";for(let o=0;o<4;o++)t.fillRect(1792+o*32+4,1134,14,100);t.fillStyle="#e0b45a",t.fillRect(1792,1120,128,8),t.fillRect(1792,1240,128,8),t.fillStyle="#c08f7c",t.beginPath(),t.moveTo(1792,1120),t.lineTo(1792,910),t.arc(1920,928,128,Math.PI,0),t.lineTo(2048,1120),t.fill(),t.fillStyle="#2a1c18",t.beginPath(),t.moveTo(1814,1120),t.lineTo(1814,910),t.arc(1920,928,106,Math.PI,0),t.lineTo(2026,1120),t.fill(),t.fillStyle="#6b3327",t.fillRect(1830,900,180,220),t.strokeStyle="#8d5a3f",t.lineWidth=6;for(let o=0;o<3;o++)for(let a=0;a<3;a++)t.strokeRect(1840+o*58,912+a*70,46,56);t.fillStyle="#6b2422",t.fillRect(512,1312,256,128),t.fillStyle="#d9a93f";for(let o of[-1,1])t.beginPath(),t.ellipse(640+o*66,1376,38,24,o*.35,0,7),t.fill(),t.beginPath(),t.arc(640+o*40,1346,16,0,7),t.fill(),t.fillRect(640+o*92-5,1384,10,36),t.fillRect(640+o*50-5,1384,10,36);t.fillStyle="#f1ead8",t.beginPath(),t.arc(640,1376,26,0,7),t.fill(),t.strokeStyle="#b5322c",t.lineWidth=5;for(let o=0;o<8;o++)t.beginPath(),t.moveTo(640,1376),t.lineTo(640+Math.cos(o*Math.PI/4)*20,1376+Math.sin(o*Math.PI/4)*20),t.stroke();CM(t);let s=new Ut(e);return s.colorSpace=ot,s.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),s}function CM(i){let e=Math.round(fg*eo),t=Math.round(ed*eo),n=p=>t-p*eo,r=p=>p*eo,s="#b87468",o="#d6a294",a="#86463f",c="#d7a34a",l="#7a2f2b";i.fillStyle=s,i.fillRect(0,0,e,t);let u=.42;for(let p=0;p*u<4.2;p++)for(let m=-1;m<40;m++){let x=r(m*.78+p%2*.39),v=n((p+1)*u),y=(m*13+p*7)%9/9;i.fillStyle=`rgb(${184+y*16},${118+y*15},${107+y*14})`,i.fillRect(x,v,r(.78)-2,r(u)-2),i.fillStyle="rgba(244,206,190,.6)",i.fillRect(x+2,v+1,r(.78)-6,2.5),i.fillRect(x+1,v+1,2,r(u)-4),i.fillStyle="rgba(92,40,36,.55)",i.fillRect(x,v+r(u)-4,r(.78)-2,3),i.fillRect(x+r(.78)-4,v,2.5,r(u)-2)}let h=(p,m,x,v,y)=>{let S=x*v+(x-1)*.12;i.fillStyle="#d9b8a4",i.fillRect(r(p-S/2-.14),n(m+y+.14),r(S+.28),r(y+.28));for(let _=0;_<x;_++){let w=r(p-S/2+_*(v+.12)),M=i.createLinearGradient(0,n(m+y),0,n(m));M.addColorStop(0,"#5d7270"),M.addColorStop(1,"#2f3d3d"),i.fillStyle=M,i.fillRect(w,n(m+y),r(v),r(y)),i.strokeStyle="rgba(215,205,180,.55)",i.lineWidth=1.6;for(let E=1;E<4;E++)i.beginPath(),i.moveTo(w+r(v)*E/4,n(m+y)),i.lineTo(w+r(v)*E/4,n(m)),i.stroke();for(let E=1;E<8;E++)i.beginPath(),i.moveTo(w,n(m+y*E/8)),i.lineTo(w+r(v),n(m+y*E/8)),i.stroke();i.fillStyle="#d9b8a4",i.fillRect(w,n(m+y*.62),r(v),6)}i.fillStyle="rgba(60,24,22,.4)",i.fillRect(r(p-S/2-.14),n(m-.14),r(S+.28),5)},d=(p,m,x)=>{i.fillStyle=o,i.beginPath(),i.moveTo(r(p-x/2),n(m)),i.lineTo(r(p),n(m+x*.28)),i.lineTo(r(p+x/2),n(m)),i.fill(),i.fillStyle=l,i.beginPath(),i.moveTo(r(p-x*.36),n(m+.05)),i.lineTo(r(p),n(m+x*.21)),i.lineTo(r(p+x*.36),n(m+.05)),i.fill(),i.fillStyle=c,i.beginPath(),i.arc(r(p),n(m+x*.11),5,0,7),i.fill()},f=(p,m,x)=>{i.strokeStyle=c,i.lineWidth=4;for(let v of[-1,1])for(let y=0;y<3;y++)i.beginPath(),i.arc(r(p+v*(.24+y*x*.17)),n(m),8-y,0,5.2*v,v<0),i.stroke();i.fillStyle="#ecd9a8",i.beginPath(),i.arc(r(p),n(m+.05),9,0,7),i.fill()},g=(p,m,x,v)=>{i.fillStyle=a,i.beginPath(),i.moveTo(r(p-.5),n(m)),i.lineTo(r(p-.5),n(m+x)),i.arc(r(p),n(m+x),r(.5),Math.PI,0),i.lineTo(r(p+.5),n(m)),i.fill(),i.strokeStyle=o,i.lineWidth=5,i.stroke();let y=r(1)*(x/1.7),S=r(p),_=n(m),w=i.createLinearGradient(S-y*.3,0,S+y*.3,0);w.addColorStop(0,"#8c5a35"),w.addColorStop(.45,"#e2b777"),w.addColorStop(1,"#9c6a3c"),i.fillStyle=w,i.beginPath(),i.ellipse(S,_-y*1.62,y*.115,y*.14,0,0,7),i.fill(),i.beginPath(),i.moveTo(S-y*.2,_-y*1.42),i.quadraticCurveTo(S,_-y*1.52,S+y*.2,_-y*1.42),i.lineTo(S+y*.15,_-y*.92),i.quadraticCurveTo(S+y*.34,_-y*.4,S+y*.26,_-y*.06),i.lineTo(S-y*.28,_-y*.06),i.quadraticCurveTo(S-y*.26,_-y*.5,S-y*.15,_-y*.92),i.fill(),i.strokeStyle="#c99456",i.lineWidth=y*.075,i.lineCap="round",i.beginPath();let M=v%2?1:-1;i.moveTo(S+M*y*.18,_-y*1.36),i.lineTo(S+M*y*.36,_-y*1.12),i.lineTo(S+M*y*.3,_-y*(v%3?1.45:.85)),i.moveTo(S-M*y*.18,_-y*1.36),i.lineTo(S-M*y*.25,_-y*1.02),i.lineTo(S-M*y*.04,_-y*.98),i.stroke(),i.strokeStyle="rgba(90,48,26,.7)",i.lineWidth=2;for(let E=-2;E<3;E++)i.beginPath(),i.moveTo(S+E*y*.05,_-y*.85),i.lineTo(S+E*y*.1,_-y*.1),i.stroke();i.lineCap="butt"},b=p=>{i.fillStyle=o,i.fillRect(0,n(p+.36),e,r(.36)),i.fillStyle=l,i.fillRect(0,n(p+.31),e,r(.26)),i.strokeStyle="#e9c3a4",i.lineWidth=4;for(let m of[0,1]){i.beginPath();for(let x=0;x<=150;x++){let v=n(p+.18)+((x+m)%2?6:-6);x?i.lineTo(x*e/150,v):i.moveTo(0,v)}i.stroke()}};i.fillStyle="#6d3230",i.fillRect(0,n(8),e,r(3.45)),b(4.2),b(7.95);for(let p=0;p<13;p++){let m=1.5+p*2.23,x=r(m),v=n(7.62);i.fillStyle=["#e8e2d2","#3b5f8a","#c8a13b","#2f6b4c","#b2322e","#e8e2d2"][p%6],i.beginPath(),i.moveTo(x-14,v-14),i.lineTo(x+14,v-14),i.lineTo(x+13,v+6),i.quadraticCurveTo(x,v+22,x-13,v+6),i.closePath(),i.fill(),i.strokeStyle=c,i.lineWidth=3,i.stroke(),i.fillStyle=["#b2322e","#e8e2d2","#2a2320","#e8c55a","#e8e2d2","#22324a"][p%6],p%2?i.fillRect(x-12,v-3,24,7):i.fillRect(x-3,v-12,7,24)}for(let p of[3.9,7.2,10.6,21.3,24.6,27.4])i.fillStyle="#cbbcae",i.fillRect(r(p)-7,n(7.45),14,r(2.7)),i.fillStyle="rgba(90,60,50,.45)",i.fillRect(r(p)+2,n(7.45),5,r(2.7)),i.fillStyle=c,i.fillRect(r(p)-11,n(7.5),22,8),i.fillRect(r(p)-11,n(4.9),22,9);for(let p of[2.35,5.55,8.9,12,19.6,22.95,26])h(p,4.85,3,.62,1.75),f(p,7.05,1.2);g(.75,4.75,1.7,1),g(28.9,4.75,1.7,2);for(let p of[4.3,8.6,12.9,17.3,21.6,25.9])h(p,8.75,2,.56,1.55);[2.1,6.45,10.75,15.1,19.45,23.75,28].forEach((p,m)=>g(p,8.6,1.55,m)),i.fillStyle=o;for(let p of[1.1,3.1,5.45,7.45,9.75,11.75,14.1,16.1,18.45,20.45,22.75,24.75,27,29])i.fillRect(r(p)-6,n(10.95),12,r(2.5));i.fillStyle=l,i.fillRect(0,0,e,r(.3)),i.fillStyle="#e9c3a4";for(let p=0;p<100;p++)i.fillRect(p*(e/100),4,e/220,14);for(let p of[2.6,5.9,24.7])h(p,1.1,2,.6,1.9),d(p,3.25,1.7)}function pg(i){let e=Gi(),t=Gi().menuiserie,n={"temple-osm":()=>LM(i,e,t),"hotel-de-ville-mulhouse":()=>FM(i,e,t),"fontaine-hallebardier":r=>BM(i,e,r),colonne:r=>zM(i,e,r),tourelle:r=>OM(i,e,r)};for(let r of i.lieu.monuments)n[r.modele](r);return{ilot:e,peint:t}}var PM=[222,190,168],IM=[212,180,158];function LM(i,e,t){let n=i.terrain(0,20)+i.d.trottoir,r=[-.3,0,.954];for(let s of i.d.parties){let o=s.p.length/2,a=Array.from({length:o},(b,p)=>[s.p[p*2],s.p[p*2+1]]),c=Math.min(s.rh,s.h-s.b),l=s.h-c,u=s.h>30?IM:PM,h=s.rm==="slate"?e.ardoise:e.pierre,d=s.rm==="slate"?[178,182,188]:u,f=null;if(s.r==="gabled"&&(f=DM(a,s,l,c)),s.r==="skillion"&&s.d!==null){let b=s.d*Math.PI/180,p=Math.sin(b),m=-Math.cos(b),x=a.map(S=>S[0]*p+S[1]*m),v=Math.min(...x),y=Math.max(...x);f=(S,_)=>l+c*(1-(S*p+_*m-v)/(y-v||1))}let g=f??(()=>l);for(let b=0;b<o;b++){let p=a[(b+1)%o],m=a[b],x=new Be(p[0],p[1],m[0],m[1],n);if(x.L<.02)continue;let v=s.b<=0?-1:s.b,y=s.b<=0?.68:.88;if(e.pierre.quad(x.p(0,v),x.p(x.L,v),x.p(x.L,g(m[0],m[1])),x.p(0,g(p[0],p[1])),x.n,[0,v/3,x.L/3,l/3],u,y,1),s.b<=0&&x.L>.6&&(s.h===8||s.h===20||s.h===32&&s.r==="flat"||s.h===25)){for(let w of s.h===8?[1.1,7.8]:s.h===20?[1.1,11,19.6]:[1.1,10.5,20,31.6])w<s.h&&x.boite(e.pierre,-.08,w,x.L+.08,w+.26,0,.16,[232,204,184],3,"fhb");x.boite(e.pierre,-.1,-1,x.L+.1,.8,0,.14,u,3,"fh")}let S=x.nx*r[0]+x.nz*r[2],_=(w,M,E,D,P,U=.05)=>x.image(t,w-E/2,M,w+E/2,M+D,U,P);if(s.r==="gabled"&&s.h>=11&&s.h<=12&&s.b<3&&Math.abs(S)>.9&&x.L>2.5)_(x.L/2,.1,Math.min(3.6,x.L*.86),s.h>11.5?6.6:5.8,EM);else if(s.h===8&&s.b===0&&x.L>2.1&&x.L<6)_(x.L/2,2.6,Math.min(2.3,x.L*.74),5.2,Kf);else if(s.h===20&&s.b===13&&x.L>2.1&&x.L<6)_(x.L/2,9.2,Math.min(2.2,x.L*.72),9.4,ba,.08);else if(s.h===20&&s.b===0&&x.L>2.4&&x.L<7)_(x.L/2,4.2,Math.min(2.4,x.L*.66),12.5,ba,.16);else if(s.h===25&&s.b===0&&Math.abs(S)>.9&&x.L>3)_(x.L/2,11.6,2.7,10.6,ba,.5),_(x.L/2-2.4,11.6,1.7,7.6,ba,.5),_(x.L/2+2.4,11.6,1.7,7.6,ba,.5);else if(s.h===47&&x.L>.9)_(x.L/2,34,Math.min(2.2,x.L*.55),10.5,TM,.06);else if(s.h===32&&o>18&&x.L>4)_(x.L/2,27.2,2.6,2.6,hg,.1),_(x.L/2,14,2,10,Kf,.06);else if(s.h>27&&s.h<28&&s.b===0&&x.L>.9)for(let w of[5,13,21])_(x.L/2,w,x.L*.5,4.5,Kf,.05)}if(s.h===32&&s.r==="gabled"){let b=a.reduce((v,y)=>[v[0]+y[0]/o,v[1]+y[1]/o],[0,0]),p=Math.max(...a.map(v=>(v[0]-b[0])*r[0]+(v[1]-b[1])*r[2])),m=[b[0]+r[0]*(p+.07),b[1]+r[2]*(p+.07)],x=[r[2],-r[0]];b[1]>0&&new Be(m[0]-x[0]*2,m[1]-x[1]*2,m[0]+x[0]*2,m[1]+x[1]*2,n).image(t,.35,25.2,3.65,28.5,0,SM)}if(s.r==="pyramidal"){let b=a.reduce((m,x)=>[m[0]+x[0]/o,m[1]+x[1]/o],[0,0]),p=[b[0],n+s.h,b[1]];for(let m=0;m<o;m++){let x=a[(m+1)%o],v=a[m],y=new Be(x[0],x[1],v[0],v[1],n),S=Math.max(.05,(b[0]-x[0])*-y.nx+(b[1]-x[1])*-y.nz),_=Math.hypot(c,S),w=[y.nx*c/_,S/_,y.nz*c/_];if(h.polygone([y.p(0,l),y.p(y.L,l),p],[[0,0],[y.L/3,0],[y.L/6,_/3]],w,[[0,1,2]],d),c>8)for(let M=1;M<c/1.7;M++){let E=M/(c/1.7),D=Math.max(.09,.2*(1-E)+.06),P=x[0]+(b[0]-x[0])*E,U=x[1]+(b[1]-x[1])*E;Jl(e.pierre,P,n+l+c*E,U,D,u)}}if(s.h>90){let m=p;UM(e.uni,m[0],m[1],m[2],2.2)}else Jl(e.pierre,p[0],p[1],p[2],.16,u)}else if(s.r==="gabled")NM(a,g,s,n,h,d);else{let b=a.map(p=>new ze(p[0],p[1]));h.polygone(a.map(p=>[p[0],n+g(p[0],p[1]),p[1]]),a.map(p=>[p[0]/3,p[1]/3]),[0,1,0],ln.triangulateShape(b,[]).map(p=>[p[0],p[2],p[1]]),d)}}}function mg(i,e){let t=1/0,n={c:[0,0],n:[1,0],demi:1};for(let r=0;r<i.length;r++){let s=i[r],o=i[(r+1)%i.length],a=Math.hypot(o[0]-s[0],o[1]-s[1]);if(a<.3)continue;let c=[(o[0]-s[0])/a,(o[1]-s[1])/a],l=[-c[1],c[0]],u=i.map(m=>m[0]*c[0]+m[1]*c[1]),h=i.map(m=>m[0]*l[0]+m[1]*l[1]),d=Math.min(...u),f=Math.max(...u),g=Math.min(...h),b=Math.max(...h),p=(f-d)*(b-g);if(p<t){t=p;let m=f-d>=b-g,x=m!==e?l:c,v=(d+f)/2,y=(g+b)/2;n={c:[v*c[0]+y*l[0],v*c[1]+y*l[1]],n:x,demi:(x===l?b-g:f-d)/2}}}return n}function DM(i,e,t,n){let{c:r,n:s,demi:o}=mg(i,e.o==="across");return(a,c)=>t+n*Math.max(0,1-Math.abs((a-r[0])*s[0]+(c-r[1])*s[1])/o)}function NM(i,e,t,n,r,s){let{c:o,n:a}=mg(i,t.o==="across");for(let c of[-1,1]){let l=p=>((p[0]-o[0])*a[0]+(p[1]-o[1])*a[1])*c,u=[];if(i.forEach((p,m)=>{let x=i[(m+1)%i.length],v=l(p),y=l(x);if(v>=0&&u.push(p),v>0&&y<0||v<0&&y>0){let S=v/(v-y);u.push([p[0]+(x[0]-p[0])*S,p[1]+(x[1]-p[1])*S])}}),u.length<3)continue;let h=u.map(p=>new ze(p[0],p[1])),d=u.map(p=>[p[0],n+e(p[0],p[1]),p[1]]),f=Math.max(...d.map(p=>p[1]))-Math.min(...d.map(p=>p[1])),g=Math.max(...u.map(l))||1,b=Math.hypot(f,g);r.polygone(d,u.map(p=>[(p[0]*-a[1]+p[1]*a[0])/3,l(p)*b/g/3]),[a[0]*c*f/b,g/b,a[1]*c*f/b],ln.triangulateShape(h,[]).map(p=>[p[0],p[2],p[1]]),s),i.forEach((p,m)=>{let x=i[(m+1)%i.length],v=l(p),y=l(x);if(c<0||v*y>=0)return;let S=v/(v-y),_=p[0]+(x[0]-p[0])*S,w=p[1]+(x[1]-p[1])*S,M=new Be(x[0],x[1],p[0],p[1],n),E=M.L*(1-S);r.polygone([M.p(0,e(x[0],x[1])),M.p(M.L,e(p[0],p[1])),M.p(E,e(_,w))],[[0,0],[M.L/3,0],[E/3,f/3]],M.n,[[0,1,2]],s)})}}function Jl(i,e,t,n,r,s){let o=new Be(e-r,n+r,e+r,n+r,t-r);o.boite(i,0,0,2*r,2*r,-2*r,0,s,3),i.quad(o.p(2*r,0,-2*r),o.p(0,0,-2*r),o.p(0,2*r,-2*r),o.p(2*r,2*r,-2*r),[-o.nx,0,-o.nz],[0,0,.1,.1],s)}function UM(i,e,t,n,r){let s=new Be(e-1,n,e+1,n,t-.4),o=[90,78,66];for(let a of["f","gdh"])s.boite(i,.93,0,1.07,r,-.07,.07,o,1,a),s.boite(i,.4,r*.6,1.6,r*.6+.14,-.07,.07,o,1,a)}function FM(i,e,t){let n=[37.33,47.99],r=[28.66,76.51],s=i.terrain(33,62)+i.d.trottoir,o=new Be(n[0],n[1],r[0],r[1],s),a=o.L,c=10.7,l=ed,u=18.6,h=[196,126,114];o.image(t,0,-.4,a,l,0,RM,kt,.82,1);for(let T of[4.18,7.95])o.boite(e.pierre,-.05,T,a+.05,T+.12,0,.12,[222,178,160],2);let d=new Be(o.p(a,0,-c)[0],o.p(a,0,-c)[2],o.p(0,0,-c)[0],o.p(0,0,-c)[2],s);d.plat(e.crepi,0,-1,a,l,0,h,2,.8,1);for(let T=0;T<8;T++)for(let N of[1.2,5,8.6])d.image(e.menuiserie,1.2+T*3.6,N,2.3+T*3.6,N+1.7,.02,Ht[2]);let f=[150,160,142],g=c/2,b=(u-l)/g,p=Math.hypot(u-l,g),m=.5;e.tuile.quad(o.p(-.1,l-m*b+.1,m),o.p(a+.1,l-m*b+.1,m),o.p(a+.1,u,-g),o.p(-.1,u,-g),[o.nx*(u-l)/p,g/p,o.nz*(u-l)/p],[0,0,a/1.7,p/1.7],f,.85,1),e.tuile.quad(o.p(a+.1,l,-c),o.p(-.1,l,-c),o.p(-.1,u,-g),o.p(a+.1,u,-g),[-o.nx*(u-l)/p,g/p,-o.nz*(u-l)/p],[0,0,a/1.7,p/1.7],f,.85,1),o.boite(e.uni,0,l-.3,a,l-.12,0,.45,[214,184,160]);for(let[T,N]of[[0,-1],[a,1]]){let F=o.p(T,0,N<0?-c:0),V=o.p(T,0,N<0?0:-c),z=new Be(F[0],F[2],V[0],V[2],s);z.plat(e.crepi,0,-1,c,l,.02,h,2,.75,1);for(let k=0;k<3;k++)for(let J of[1.3,5,8.6])z.image(e.menuiserie,1.4+k*3.3,J,2.6+k*3.3,J+1.7,.05,Ht[2]);let X=5,ee=[[0,l]];for(let k=0;k<X;k++){let J=k*g/X,ie=(k+1)*g/X,re=l+.8+k*(u-l)/X,de=re+(u-l)/X;ee.push([J,re]);for(let ce=0;ce<=4;ce++){let be=ce/4*Math.PI*.5;ee.push([J+.12+(ie-J)*(1-Math.cos(be))*.85,re+(de-re)*Math.sin(be)*.92])}}let G=[...ee,[g-.3,u+1.5],[g+.3,u+1.5],...ee.map(([k,J])=>[c-k,J]).reverse()].reverse(),Z=ln.triangulateShape(G.map(k=>new ze(k[0],k[1])),[]),W=k=>{let[J,ie,re]=k.map(de=>G[de]);return(ie[0]-J[0])*(re[1]-J[1])-(ie[1]-J[1])*(re[0]-J[0])},j=Z.map(k=>W(k)<0?[k[0],k[2],k[1]]:k);for(let[k,J]of[[.02,1],[-.38,-1]])e.crepi.polygone(G.map(([ie,re])=>z.p(ie,re,k)),G.map(([ie,re])=>[ie/2,re/2]),J>0?z.n:[-z.nx,0,-z.nz],J>0?j:j.map(ie=>[ie[0],ie[2],ie[1]]),h);for(let k=0;k<G.length;k++){let[J,ie]=G[k],[re,de]=G[(k+1)%G.length],ce=Math.hypot(re-J,de-ie)||1,be=(de-ie)/ce,xe=-(re-J)/ce;e.pierre.quad(z.p(J,ie,.06),z.p(re,de,.06),z.p(re,de,-.42),z.p(J,ie,-.42),[z.ux*be,xe,z.uz*be],[0,0,.3,.2],[226,196,172]),e.pierre.quad(z.p(J,ie,-.42),z.p(re,de,-.42),z.p(re,de,.06),z.p(J,ie,.06),[-z.ux*be,-xe,-z.uz*be],[0,0,.3,.2],[226,196,172])}}let x=15.9,v=7.55,y=1.35,S=4.15,_=2.05,w=22,M=v-y,E=[198,134,121],D=[214,166,88],P=[122,46,42];o.boite(e.pierre,x-y,-.3,x+y,S,0,_,E,2,"fh"),o.image(t,x-1.05,0,x+1.05,2.9,_+.02,ug),o.boite(e.uni,x-y-.05,S,x+y+.05,S+1,_-.08,_+.04,P),o.image(t,x-.95,S+.05,x+.95,S+.95,_+.05,wM);for(let T of[-1,1]){let N=de=>x+T*de;for(let de=0;de<w;de++){let ce=y+de*M/w,be=y+(de+1)*M/w,xe=S*(1-(de+.5)/w),ye=Math.min(N(ce),N(be)),Ce=Math.max(N(ce),N(be));o.boite(e.pierre,ye,-.3,Ce,xe,0,_,E,2,T>0?"fhd":"fhg")}let F=(de,ce,be,xe,ye,Ce,$,se,oe,me=!0)=>{let[ue,B]=T>0?[[de,ce],[be,xe]]:[[be,xe],[de,ce]],I=(Q,ne,Ae)=>o.p(N(Q[0]),Q[1]+ne,Ae),H=ue,q=B;$.quad(I(H,0,Ce),I(q,0,Ce),I(q,ye,Ce),I(H,ye,Ce),o.n,se,oe),me&&$.quad(I(q,0,Ce-.1),I(H,0,Ce-.1),I(H,ye,Ce-.1),I(q,ye,Ce-.1),[-o.nx,0,-o.nz],se,oe,.7),$.quad(I(H,ye,Ce+.03),I(q,ye,Ce+.03),I(q,ye,Ce-.13),I(H,ye,Ce-.13),[0,1,0],se,[226,176,150])};for(let de=0;de<6;de++){let ce=y+de*M/6,be=y+(de+1)*M/6;F(ce,S*(1-de/6),be,S*(1-(de+1)/6),.95,_+.03,t,AM,kt)}let V=S+2.75,z=2.55,X=v+.35,ee=N(y-.2),G=N(X),[Z,W]=T>0?[ee,G]:[G,ee],[j,k]=T>0?[V,z]:[z,V],J=(V-z)/M,ie=Math.hypot(J,1),re=[o.ux*T*J/ie+o.nx*.25,.9/ie,o.uz*T*J/ie+o.nz*.25];e.tuile.quad(o.p(Z,j-.25,_+.5),o.p(W,k-.25,_+.5),o.p(W,k+.7,0),o.p(Z,j+.7,0),re,[0,0,M/1.7,1.6],[140,150,132]),e.uni.quad(o.p(W,k-.32,_+.5),o.p(Z,j-.32,_+.5),o.p(Z,j+.55,0),o.p(W,k+.55,0),[0,-1,0],ut,P,.8),e.uni.quad(o.p(Z,j-.42,_+.5),o.p(W,k-.42,_+.5),o.p(W,k-.22,_+.5),o.p(Z,j-.22,_+.5),o.n,ut,P);for(let de of[.02,.5,.98]){let ce=N(y+M*de),be=S*(1-de),xe=V+(z-V)*de-.3;o.boite(e.pierre,ce-.09,be,ce+.09,xe,_-.16,_+.02,[226,214,196],1),o.boite(e.uni,ce-.13,be+1,ce+.13,be+1.18,_-.2,_+.06,D),o.boite(e.uni,ce-.14,xe-.16,ce+.14,xe,_-.2,_+.07,D)}}let U=S+2.75,A=_+.12;for(let T of[x-1.2,x+1.02])o.boite(e.pierre,T,S,T+.18,U,A-.2,A,[226,214,196],1);o.boite(e.uni,x-1.45,U-.1,x+1.45,U+.12,0,A+.08,[196,130,112]);let R=[[-1.4,0],...Array.from({length:11},(T,N)=>[-Math.cos(N/10*Math.PI)*1.25,.25+Math.sin(N/10*Math.PI)*1.15]),[1.4,0]],C=R.slice().reverse();e.uni.polygone(C.map(([T,N])=>o.p(x+T,U+.1+N,A)),C.map(()=>[ut[0],ut[1]]),o.n,ln.triangulateShape(C.map(T=>new ze(T[0],T[1])),[]),[200,136,116]),o.image(t,x-.42,U+.42,x+.42,U+1.26,A+.02,hg);for(let T=0;T+1<R.length;T++){let[N,F]=R[T],[V,z]=R[T+1];e.tuile.quad(o.p(x+N,U+.1+F,A+.05),o.p(x+V,U+.1+z,A+.05),o.p(x+V,U+.1+z,0),o.p(x+N,U+.1+F,0),[-(o.ux*(z-F)),Math.abs(V-N)+.2,-(o.uz*(z-F))],[0,0,.3,1],[140,150,132])}o.boite(e.uni,x-.3,U+1.4,x+.3,U+2.3,A-1.1,A-.5,[214,184,160]);let L=o.p(x,U+3.5,A-.8);for(let[T,N]of[[[-.4,-.4],[.4,-.4]],[[.4,-.4],[.4,-1.2]],[[.4,-1.2],[-.4,-1.2]],[[-.4,-1.2],[-.4,-.4]]])e.ardoise.polygone([o.p(x+T[0],U+2.3,A+T[1]),o.p(x+N[0],U+2.3,A+N[1]),L],[[0,0],[.2,0],[.1,.4]],o.n,[[0,1,2]],kt);o.image(t,x-.85,S,x+.85,S+2.5,.04,ug),o.boite(e.uni,x+1.3,U-.3,x+1.35,U+1.9,A+.02,A+.07,[180,160,110]),[[38,62,128],[240,238,232],[186,44,48]].forEach((T,N)=>{let F=o.p(x+1.35+N*.42,U+.75-N*.12,A+.05+N*.05),V=o.p(x+1.77+N*.42,U+.63-N*.12,A+.1+N*.05),z=[V[0],V[1]+.95,V[2]],X=[F[0],F[1]+.95,F[2]];e.uni.quad(F,V,z,X,o.n,ut,T),e.uni.quad(V,F,X,z,[-o.nx,0,-o.nz],ut,T)})}function gg(i,e,t,n,r=[176,42,34]){let s=Array.from({length:9},(o,a)=>a*Math.PI/4);for(let o=0;o<8;o++){let a=s[o],c=s[o+1],l=(d,f,g)=>e.p(t+Math.cos(g)*d,f,n-Math.sin(g)*d),u=(a+c)/2,h=[e.ux*Math.cos(u)-e.nx*Math.sin(u),0,e.uz*Math.cos(u)-e.nz*Math.sin(u)];i.uni.quad(l(.3,0,c),l(.3,0,a),l(.42,.72,a),l(.42,.72,c),h,ut,r,.7,1)}for(let o=0;o<16;o++){let a=o*2.4,c=.08+o%5*.09,l=e.p(t+Math.cos(a)*c,.86+o*7%5*.09,n+Math.sin(a)*c);Jl(i.uni,l[0],l[1],l[2],.1,o%3===0?[214,52,60]:o%3===1?[82,116,58]:[104,136,70])}}function Ti(i,e,t,n,r,s,o,a=3,c=0){for(let l=0;l<s;l++){let u=c+l*2*Math.PI/s,h=c+(l+1)*2*Math.PI/s,d=(u+h)/2;for(let f=0;f+1<r.length;f++){let[g,b]=r[f],[p,m]=r[f+1],x=m-b,v=p-g,y=Math.hypot(x,v)||1,S=(_,w,M)=>[e+Math.cos(w)*_,t+M,n+Math.sin(w)*_];i.quadOuTriangle(S(g,h,b),S(g,u,b),S(p,u,m),S(p,h,m),[Math.cos(d)*x/y,-v/y,Math.sin(d)*x/y],[0,b/a,g*(h-u)/a,(b+y)/a],o)}}}function BM(i,e,{x:t=0,z:n=0}){let r=i.terrain(t,n)+i.d.trottoir,s=[170,158,146];Ti(e.pierre,t,r,n,[[3.05,-.3],[3.05,.12],[2.85,.2],[2.75,.85],[2.95,.92],[2.95,1.05],[2.6,1.05],[2.6,.6]],8,s,3,Math.PI/8),Ti(e.pierre,t,r,n,[[.75,.3],[.7,1.3],[.5,1.4],[.42,1.6],[.36,3.2],[.42,3.3],[.62,3.6],[.62,3.78],[0,3.78]],12,s);let o=[112,104,92];Ti(e.uni,t,r+3.78,n,[[.2,0],[.24,.1],[.17,.75],[.22,.95],[.27,1.3],[.12,1.52],[.08,1.56],[.13,1.66],[.12,1.82],[.2,1.84],[.06,1.98],[0,2]],10,o);let a=new Be(t-.5,n+.12,t+.5,n+.12,r+3.78);for(let c of["f","gdhb"])a.boite(e.uni,.82,0,.86,2.5,-.02,.02,[70,60,50],1,c),a.boite(e.uni,.72,2,.98,2.25,-.012,.012,[150,150,146],1,c),a.boite(e.uni,.7,1.15,.86,1.25,-.06,.06,o,1,c)}function OM(i,e,t){let n=i.d.speciaux.find(u=>u.id.endsWith(t.batiment??"?"));if(!n)return;let r=n.p.length/2,s=n.p.reduce((u,h,d)=>u+(d%2?0:h),0)/r,o=n.p.reduce((u,h,d)=>u+(d%2?h:0),0)/r,a=i.terrain(s,o)+i.d.trottoir,c=[226,184,134],l=[206,168,142];Ti(e.pierre,s,a,o,[[1.72,-.5],[1.72,.6],[1.6,.68]],8,l,3,Math.PI/8),Ti(e.crepi,s,a,o,[[1.58,.6],[1.58,13.2]],8,c,2,Math.PI/8);for(let u of[4.1,8.2,13.1])Ti(e.pierre,s,a,o,[[1.58,u],[1.74,u+.08],[1.74,u+.24],[1.58,u+.3]],8,l,3,Math.PI/8);Ti(e.tuile,s,a,o,[[2,13.2],[1.2,15.2],[.5,17.6],[0,19.4]],8,[214,190,176],2.6,Math.PI/8),Jl(e.uni,s,a+19.5,o,.12,[170,140,70]);for(let u=0;u<8;u++){let h=u*Math.PI/4,d=Math.cos(h),f=Math.sin(h),g=1.58*Math.cos(Math.PI/8)+.02;if(i.dansBatiment(s+d*2.4,o+f*2.4))continue;let b=new Be(s+d*g+f*.45,o+f*g-d*.45,s+d*g-f*.45,o+f*g+d*.45,a);for(let p of[1.4,5.2,9.4])b.image(e.menuiserie,.08,p,.82,p+1.5,0,Ht[2]),b.boite(e.pierre,-.02,p-.1,.92,p,0,.09,l,1.5),b.boite(e.pierre,-.02,p+1.5,.92,p+1.62,0,.07,l,1.5)}}function zM(i,e,{x:t=0,z:n=0}){let r=i.terrain(t,n)+i.d.trottoir,s=[208,186,164];Ti(e.pierre,t,r,n,[[1.3,-.3],[1.3,.25],[1.05,.25],[1.05,.5],[.8,.55],[.8,1.9],[.95,2.05],[.95,2.15],[.4,2.2]],4,s,3,Math.PI/4),Ti(e.pierre,t,r,n,[[.36,2.2],[.32,5.6],[.5,5.9],[.5,6.05],[0,6.05]],14,s),Ti(e.uni,t,r+6.05,n,[[0,0],[.12,.1],[.36,.35],[.42,.55],[.36,.78],[.2,.92],[0,.98]],14,[120,112,84])}var _g={route:4.04,paves:2.5,dalles:2.5,herbe:2,trottoir:1.8,cour:1.8,bordure:1.8,eau:3,prairie:2.6,sousbois:2.2,vigne:2.3,chemin:2.4,terrain:3},vg=`
float vHasard(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vBruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(vHasard(i), vHasard(i+vec2(1,0)), f.x), mix(vHasard(i+vec2(0,1)), vHasard(i+vec2(1,1)), f.x), f.y); }`;function kM(i){let e=i.largeur,t=new Float32Array(e*e),n=new Float32Array(e*e);for(let o=0;o<t.length;o++)t[o]=i.classe[o]===0?1:0;for(let o=0;o<2;o++)for(let a of[1,e]){n.fill(0,0,2*a),n.fill(0,-2*a);for(let c=2*a;c<t.length-2*a;c++)n[c]=(t[c-2*a]+t[c-a]+t[c]+t[c+a]+t[c+2*a])/5;[t,n]=[n,t]}let r=new Uint8Array(e*e);for(let o=0;o<r.length;o++)r[o]=Math.round(255*(1-Math.min(.62,t[o]*1.05)));let s=new Nn(r,e,e,Ns);return s.minFilter=s.magFilter=dt,s.needsUpdate=!0,s}var yg=["route","paves","dalles","herbe","trottoir"],GM=["crepi","pierre","tuile","ardoise"],WM=i=>i.lieu.architecture==="paris"&&!i.lieu.monuments.length&&!i.lieu.paysage&&!i.lieu.nid?yg:[...yg,...GM],XM=(i,e)=>i.lieu.id==="colmar"&&["crepi","route","trottoir"].includes(e);async function Mg(i,e,t,n,r,s=!1,o){let a=new cr,c=Math.min(s&&e.lieu.architecture==="paris"?2:8,i.capabilities.getMaxAnisotropy()),l=e.lieu.id==="colmar"?await Promise.resolve().then(()=>(xg(),bg)):null,u=async(F,V,z)=>{let X=z??await a.loadAsync(`${t}textures/${F}.webp`);return r?.garder(X),r?.signal.throwIfAborted(),X.wrapS=X.wrapT=on,X.anisotropy=c,V&&(X.colorSpace=ot),n(),X},h=async F=>{let V=l?.matiereColmar(F),[z,X,ee]=await Promise.all([u(`${F}_c`,!0,V?.c),u(`${F}_n`,!1,V?.n),XM(e,F)?null:u(`${F}_r`,!1,V?.r)]);return{c:z,n:X,r:ee}},[d,f,g,b,p,m,x,v,y]=await Promise.all(WM(e).map(h));r?.signal.throwIfAborted();let S=kM(e),_=e.d.demi;r?.garder(S);let w=(F,V)=>{let{relief:z=1,...X}=V;return new nt({map:F?.c??null,normalMap:F?.n??null,roughnessMap:F?.r??null,roughness:F?.r===null?.89:1,metalness:0,normalScale:new ze(z,z),...X})},M=(F,V)=>(F.onBeforeCompile=z=>{z.uniforms.vContact={value:S},z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vMonde = (modelMatrix * vec4(transformed, 1.0)).xyz;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;
uniform sampler2D vContact;
${vg}`).replace("#include <map_fragment>",`#include <map_fragment>
          float vN = vBruit(vMonde.xz * 0.13) * 0.6 + vBruit(vMonde.xz * 0.55 + 7.0) * 0.4;
          diffuseColor.rgb *= 1.0 + (vN - 0.5) * ${V.toFixed(2)};
          diffuseColor.rgb *= texture2D(vContact, (vMonde.xz + ${_.toFixed(1)}) / ${(2*_).toFixed(1)}).r;`)},F),E=F=>(F.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vMonde = (modelMatrix * vec4(transformed, 1.0)).xyz;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;
${vg}`).replace("#include <map_fragment>",`#include <map_fragment>
          vec2 vQ = vec2(vMonde.x + vMonde.z, vMonde.y);
          float vN = vBruit(vQ * vec2(0.5, 0.35)) * 0.65 + vBruit(vQ * vec2(5.0, 0.5)) * 0.35;
          diffuseColor.rgb *= 0.91 + vN * 0.17;`)},F),D=pr[e.lieu.palette];Oh(D.enseignes);let P=e.lieu.style?.jeu,{couleur:U,matiere:A}=Hm(i,D.coeur,!!P,e.d.batiments.some(F=>F.v?.some(V=>V.o)));r?.garder(U),r?.garder(A);let R;if(P?.vitrines)try{let F=await fetch(`${t}pieces/etalages.webp`,{signal:r?.signal});if(!F.ok)throw new Error("\xE9talages : "+F.status);let V=await createImageBitmap(await F.blob());try{r?.signal.throwIfAborted(),R=j0(V,$0([...e.commerces.map(z=>z.genre),...e.d.batiments.map(z=>z.c??"")],P.enseignes,Tl),s),r?.garder(R.texture)}finally{V.close()}}catch(F){r?.signal.throwIfAborted(),console.warn("Vitrines profondes absentes",F)}let C=e.lieu.monuments.length?dg(i):null,L={vertexColors:!0},T=F=>({polygonOffset:!0,polygonOffsetFactor:-F,polygonOffsetUnits:-F}),N={sols:{route:M(w(d,{relief:.7}),.32),paves:M(w(f,{relief:1.15}),.26),dalles:M(w(g,{relief:1.1}),.24),herbe:M(w(b,{relief:.8}),.5),trottoir:M(w(p,{relief:.8}),.24),cour:M(w(p,{relief:.6,color:13222580}),.4),bordure:M(w(p,{relief:.3,color:14867924}),.1),eau:new nt({color:3955292,roughness:.08,metalness:.3})},crepi:E(w(m,{...L,relief:.55})),pierre:E(w(x,{...L,relief:.8})),menuiserie:new nt({...L,map:U,roughnessMap:A,metalnessMap:A,roughness:1,metalness:1,envMapIntensity:1.25}),tuile:w(v,{...L,relief:1}),ardoise:w(y,{...L,relief:.9}),uni:new nt({...L,roughness:.78}),peint:new nt({...L,map:C,alphaTest:.5,roughness:.82,...T(1)}),lointain:new nt({...L,map:jM(e.lieu.architecture==="paris"),roughness:.9}),toitLointain:e.lieu.architecture==="paris"?new nt({...L,roughness:.65}):w(v,{...L,relief:.5}),bordure:new nt({color:11775136,roughness:.9,side:lt}),marquage:new nt({color:15329506,roughness:.8,...T(2)}),rail:new nt({color:10132120,roughness:.32,metalness:.85,...T(3)})};if(e.d.classesSol.includes("prairie")&&(N.sols.eau=new nt({color:3818550,roughness:.16,metalness:.1,envMapIntensity:.75})),e.d.classesSol.includes("prairie")&&Object.assign(N.sols,{prairie:M(w(b,{relief:1,color:15128474}),.7),sousbois:M(w(b,{relief:1.1,color:10721891}),.9),vigne:M(w(b,{relief:.9,color:14270604}),.8),chemin:M(w(d,{relief:.9,color:15781788}),.6),terrain:M(w(d,{relief:.3,color:13134159}),.2),cour:M(w(d,{relief:.5,color:16050900}),.4)}),e.lieu.id==="colmar"&&(jh(N.tuile),jh(N.toitLointain),C0(e,N.sols.eau,N.sols.paves,r)),o&&(N.menuiserie.onBeforeCompile=F=>Wl(F,o)),r){let{sols:F,...V}=N;for(let z of[...Object.values(F),...Object.values(V)])r.garder(z)}return{...N,...R&&{vitrines:R},...o&&{vivantes:o}}}function $M(i){let e=["#465668","#58636b","#d9cdb6","#686677","#ffe4b2","#2c3545","#9d9a95","#363f52"],t=(n,r,s,o,a)=>{i.fillStyle=n,i.fillRect(r,s,o,a)};for(let n=0;n<4;n++)for(let r=0;r<8;r++){let s=64*r,o=64*n,a=(11*r+5*n+r*n*3)%17,c=n===0||n===3&&r<4,l=s+(r%3===2?17:19),u=64-2*(l-s);if(t(r<3?"#fffdf9":r<6?"#eeeae4":"#fcf9f4",s,o,64,64),t("#c1b9ae",s,o+2,64,2),t("#d3cbc2",l-3,o+10,u+6,43),t("#746f6a",l,o+11,u,41),t(e[a%8],l+2,o+14,u-3,37),a%3===1&&t("#dcd7ca",l+2,o+14,u-3,7+a),t("#f1eada",s+31,o+13,2,38),t("#e7e2da",l,o+23,u,2),t("#ab9f93",l-3,o+53,u+6,3),c){t("#52515a",s,o+42,64,2);for(let h=0;h<64;h+=4)t("#78736e",s+h,o+44,1,9);t("#aaa096",s,o+54,64,5),t("#e4dcd1",s,o+53,64,2)}}}function jM(i){let e=document.createElement("canvas");e.width=i?512:256,e.height=256;let t=e.getContext("2d");i?$M(t):(t.fillStyle="#fff",t.fillRect(0,0,256,256),t.fillStyle="#d9d3ca",t.fillRect(76,48,104,158),t.fillStyle="#3a434b",t.fillRect(86,58,84,138),t.fillStyle="#efece4",t.fillRect(124,58,8,138),t.fillRect(86,100,84,5),t.fillRect(86,148,84,5),t.fillStyle="#b9b4a4",t.fillRect(32,56,42,142),t.fillRect(182,56,42,142),t.fillStyle="rgba(90,80,70,.35)",t.fillRect(70,206,116,6));let n=new Ut(e);return n.wrapS=n.wrapT=on,n.colorSpace=ot,n.anisotropy=4,n}var Sg=238*Math.PI/180,td=44*Math.PI/180,to=new Y(Math.sin(Sg)*Math.cos(td),Math.sin(td),-Math.cos(Sg)*Math.cos(td)),YM=(i,e,t)=>{let n=t-t%3;return i.region((e[n*2]+e[n*2+2]+e[n*2+4])/3,(e[n*2+1]+e[n*2+3]+e[n*2+5])/3)};function qM(i,e,t,n=.25){let r=e.length/2,s=t==="route"?0:t==="eau"?-n:i.d.trottoir,o=_g[t]??2,a=new Map,c=i.fin,l=[],u=[],h=new Uint32Array(r);for(let f=0;f<r;f++){let g=e[f*2],b=e[f*2+1],p=c?YM(c,e,f):-1,m=(Math.round(g*80+4e4)*1e5+Math.round(b*80+4e4))*8+p+1,x=a.get(m);x===void 0&&(x=l.length/3,a.set(m,x),l.push(g,i.terrain(g,b,c?p:void 0)+s,b),u.push(g/o,-b/o)),h[f]=x}let d=new tt;return d.setAttribute("position",new Ke(l,3)),d.setAttribute("uv",new Ke(u,2)),d.setIndex(new $e(h,1)),d.computeVertexNormals(),d}function nd(i,e,t,n,r,s){for(let o=0;o+3<e.length;o+=2){let a=e[o],c=e[o+1],l=e[o+2],u=e[o+3],h=Math.hypot(l-a,u-c);if(h<.01)continue;let d=-(u-c)/h,f=(l-a)/h,g=Math.max(1,Math.ceil(h/2));for(let b=0;b<g;b++){let p=(w,M)=>{let E=a+(l-a)*w+d*M,D=c+(u-c)*w+f*M;return[E,i.terrain(E,D)+r(E,D),D]},m=b/g,x=(b+1)/g,v=p(m,t-n/2),y=p(x,t-n/2),S=p(x,t+n/2),_=p(m,t+n/2);s.push(...v,..._,...S,...v,...S,...y)}}}var Ql=i=>{let e=new tt;return e.setAttribute("position",new Ke(i,3)),e.computeVertexNormals(),e};function ZM(i,e){let t=[42,58,50],n=[138,96,58],r=[122,126,128];for(let[s,o,a,c]of i.d.mobilier){if(i.garni&&of[s])continue;let l=i.hauteur(o,a),u=c*Math.PI/180,h=Math.sin(u),d=-Math.cos(u),f=(b,p=0)=>{let m=d,x=-h,v=o+h*p,y=a+d*p;return new Be(v-m*b/2,y-x*b/2,v+m*b/2,y+x*b/2,l)},g=(b,p,m,x,v,y,S,_)=>{b.boite(e.uni,p,m,x,v,y,S,_),id(e,b,p,m,x,v,y,_)};if(s==="banc"){let b=f(1.7);for(let p of[.12,1.5])g(b,p,0,p+.07,.42,-.2,.2,t),g(b,p,.42,p+.07,.86,-.26,-.2,t);for(let p=0;p<4;p++)g(b,0,.42,1.7,.46,-.2+p*.11,-.11+p*.11,n);for(let p=0;p<3;p++)g(b,0,.54+p*.12,1.7,.63+p*.12,-.2,-.17,n)}else if(s==="corbeille"){let b=f(.42);g(b,0,.12,.42,.88,-.21,.21,t),g(b,-.03,.88,.45,.93,-.24,.24,[70,84,76]),g(b,.18,0,.24,.12,-.03,.03,t)}else if(s==="arceaux")for(let b of[-.35,.35]){let p=f(.7,b);g(p,0,0,.05,.8,-.025,.025,r),g(p,.65,0,.7,.8,-.025,.025,r),g(p,0,.8,.7,.85,-.025,.025,r)}else if(s==="potelet"){let b=f(.1);g(b,0,0,.1,.95,-.05,.05,t),g(b,-.02,.95,.12,1.04,-.07,.07,[150,142,120])}else if(s==="boite"){let b=f(.5);g(b,0,.55,.5,1.35,-.17,.17,[214,172,48]),g(b,.2,0,.3,.55,-.05,.05,[90,90,86])}else if(s==="borne"){let b=f(.3);g(b,0,0,.3,1.05,-.15,.15,t),g(b,.1,.8,.2,.86,.15,.28,[170,150,90])}else if(s==="fontaine"&&!(i.garni&&i.lieu.architecture==="paris")){let b=f(1.8);g(b,0,0,1.8,.55,-.9,.9,[176,164,150]),b.boite(e.uni,.15,.55,1.65,.56,-.75,.75,[90,126,134],1,"h"),g(b,.75,.55,1.05,1.5,-.15,.15,[176,164,150])}else if(s==="lampadaire"){let b=f(.16);g(b,-.06,0,.22,.75,-.14,.14,t),g(b,.035,.75,.125,3.5,-.045,.045,t),g(b,-.26,3.32,.42,3.37,-.02,.02,t),g(b,-.1,3.5,.26,3.56,-.18,.18,t),g(b,-.06,3.56,.22,3.98,-.14,.14,[240,226,184]),g(b,-.14,3.98,.3,4.05,-.22,.22,t),g(b,0,4.05,.16,4.2,-.08,.08,t)}}}function id(i,e,t,n,r,s,o,a){i.uni.quad(e.p(r,n,o),e.p(t,n,o),e.p(t,s,o),e.p(r,s,o),[-e.nx,0,-e.nz],[0,0,0,0],a,.85)}var KM=[[232,222,200],[150,56,48],[58,92,78]];function JM(i,e,t){let{x:n,z:r,parasol:s}=t,o=KM[t.teinte],a=i.hauteur(n,r),c=new Be(n-t.ux*.35,r-t.uz*.35,n+t.ux*.35,r+t.uz*.35,a),l=[52,54,54],u=[170,126,78],h=(f,g,b,p,m,x,v)=>{c.boite(e.uni,f,g,b,p,m,x,v),id(e,c,f,g,b,p,m,v)};h(0,.7,.7,.74,-.35,.35,u),h(.32,0,.38,.7,-.03,.03,l),h(.12,0,.58,.03,-.23,.23,l);for(let f of[-1,1]){let g=.35+f*.72;h(g-.2,.43,g+.2,.47,-.2,.2,u);for(let[b,p]of[[-.18,-.18],[.15,-.18],[-.18,.15],[.15,.15]])h(g+b,0,g+b+.03,.43,p,p+.03,l);h(g+f*.18,.47,g+f*.2+.02,.88,-.2,.2,u)}if(!s)return;h(.33,.7,.37,2.5,-.02,.02,[150,120,84]);let d=[n,a+2.62,r];for(let f=0;f<8;f++){let g=f*Math.PI/4,b=(f+1)*Math.PI/4,p=(g+b)/2,m=1.25,x=[n+Math.cos(g)*m,a+2.18,r+Math.sin(g)*m],v=[n+Math.cos(b)*m,a+2.18,r+Math.sin(b)*m];e.uni.polygone([v,x,d],[[0,0],[0,0],[0,0]],[Math.cos(p)*.33,.94,Math.sin(p)*.33],[[0,1,2]],o),e.uni.polygone([x,v,d],[[0,0],[0,0],[0,0]],[0,-1,0],[[0,1,2]],o,[.6,.6,.5]),e.uni.quad([v[0],v[1]-.16,v[2]],[x[0],x[1]-.16,x[2]],x,v,[Math.cos(p),0,Math.sin(p)],[0,0,0,0],o,.92)}}var Eg={value:0};function QM(i){let e=i.d.demi,t=new As(e-30,1400,180,12).rotateX(-Math.PI/2),n=t.attributes.position,r=new Float32Array(n.count*3),s=new De(9407360),o=new De(5205876);for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getZ(a),u=Math.max(Math.abs(c),Math.abs(l)),h=Math.min(1,(e-2)/u);n.setY(a,i.terrain(c*h,l*h)-(u<e+6?1.6:.3)),(i.sol(c*h,l*h)==="eau"?o:s).toArray(r,a*3)}return t.setAttribute("color",new $e(r,3)),t.computeVertexNormals(),t}function eS(i,e,t){let n=1/0;for(let r=-8;r<=8;r+=2)for(let s=-8;s<=8;s+=2)n=Math.min(n,i.terrain(e+r,t+s));return n-.9}function tS(i,e){for(let t of i.d.eau)for(let n=0;n<t.length;n+=2){let r=(n+2)%t.length,s=t[n],o=t[n+1],a=t[r],c=t[r+1],l=Math.hypot(a-s,c-o),u=Math.max(1,Math.round(l/6));for(let h=0;h<u;h++){let d=m=>[s+(a-s)*m/u,o+(c-o)*m/u],f=d(h),g=d(h+1);if(Math.hypot((f[0]+g[0])/2,(f[1]+g[1])/2)>i.d.jouable+40||l<.05||i.parc&&!i.parc.quai((f[0]+g[0])/2,(f[1]+g[1])/2))continue;let p=new Be(f[0],f[1],g[0],g[1],(i.terrain(...f)+i.terrain(...g))/2);p.boite(e.pierre,0,-.5,l/u,.5,-.2,.2,[214,206,192],2),id(e,p,0,-.5,l/u,.5,-.2,[196,188,174])}}}function nS(i,e,t){let n=i.n,r=new Kn(2*i.d.demi,2*i.d.demi,n-1,n-1).rotateX(-Math.PI/2),s=r.attributes.position,o=(a,c)=>i.d.eau.length>0&&[-8,-4,0,4,8].some(l=>[-8,-4,0,4,8].some(u=>i.sol(a+l,c+u)==="eau"));for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a);s.setY(a,t?.(c,l)??(i.fin&&(i.fin.region(c,l)>=0||[-8,0,8].some(u=>o(c+u,l)||o(c,l+u)))?eS(i,c,l):i.terrain(c,l)-(o(c,l)?.65+(e?.quai??.25):e?.4:.1)))}return r.computeVertexNormals(),r}var iS=new Set(["route","paves","dalles","trottoir","cour","bordure"]);function rS(i){let e=i.d.demi,t=Math.round(e),n=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let s=0;s<t;s++){let o=!1;for(let a=0;a<5&&!o;a++)for(let c=0;c<5&&!o;c++)o=iS.has(i.sol(s*2-e+c*.5,e-r*2-a*.5));n.set(o?[95,90,86,255]:[111,117,72,255],4*(r*t+s))}return{n:t,donnees:n}}async function Tg(i,e,t,n,r,s,o,a,c=!1,l=null){let u=new Tt;o?.groupe(u);let h=(R,C,L,T=!0)=>{let N=new Ze(R,C);return N.castShadow=L,N.receiveShadow=T,N.matrixAutoUpdate=!1,u.add(N),N};e.triangles.forEach((R,C)=>{let L=e.classes[C];R.length&&!(l?.fleuve&&L==="eau")&&h(qM(i,R,L,a?.quai),t.sols[L],!1)}),await s(.05);let d=[],f=e.bordures;for(let R=0;R<f.length;R+=4){let C=f[R],L=f[R+1],T=f[R+2],N=f[R+3],F=i.terrain(C,L),V=i.terrain(T,N),z=i.d.trottoir;d.push(C,F-.02,L,T,V-.02,N,T,V+z,N,C,F-.02,L,T,V+z,N,C,F+z,L)}h(Ql(d),t.bordure,!1);let g=Ol(i);if(a)u.add(N0(i,a,t.pierre,to,c));else if(l?.fleuve)u.add(l.fleuve);else if(g!==null){let R=new As(i.d.demi-30,1400,48,1).rotateX(-Math.PI/2),C=h(R,new nt({color:9407360,roughness:1}),!1,!1);C.position.y=g,C.updateMatrix()}else h(QM(i),new nt({vertexColors:!0,roughness:.9}),!1,!1);let b=nS(i,l?.fleuve?{quai:12}:a,l?.lit),p=new nt({color:7827818,roughness:1});if(a){let{n:R,donnees:C}=rS(i),L=new Nn(C,R,R);L.colorSpace=ot,L.magFilter=L.minFilter=dt,L.needsUpdate=!0,o?.garder(L),p.map=L,p.color.set(16777215)}let m=h(b,p,!1);a&&(m.renderOrder=1);let x=(R,C)=>(i.sol(R,C)==="route"?0:i.d.trottoir)+.012,v=[],y=[];for(let R of i.d.rails)for(let C of[-.5,.5])nd(i,R,C,.075,x,v);v.length&&h(Ql(v),t.rail,!1);for(let[R,C,L,T]of i.d.zebres){let N=Math.hypot(L-R,T-C),F=(L-R)/N,V=(T-C)/N,z=Math.floor(N/.95);for(let X=0;X<z;X++){let ee=(N-z*.95)/2+X*.95+.475,G=R+F*ee,Z=C+V*ee;nd(i,[G-V*1.4,Z+F*1.4,G+V*1.4,Z-F*1.4],0,.5,()=>.01,y)}}y.length&&h(Ql(y),t.marquage,!1);let S=[];for(let[R,C,L,T]of i.lieu.decor.bandes){let N=Math.hypot(L-R,T-C),F=[],V=()=>{F.length>=4&&nd(i,F,0,.55,()=>i.d.trottoir+.008,S),F.length=0};for(let z=0;z<=N;z+=.5){let X=R+(L-R)*z/N,ee=C+(T-C)*z/N;i.sol(X,ee)==="paves"&&i.degagement(X,ee)>.5?F.push(X,ee):V()}V()}if(S.length){let R=Ql(S),C=R.attributes.position,L=new Float32Array(C.count*2);for(let N=0;N<C.count;N++)L[N*2]=C.getX(N)/1.8,L[N*2+1]=C.getZ(N)/1.8;R.setAttribute("uv",new $e(L,2));let T=t.sols.bordure.clone();T.polygonOffset=!0,T.polygonOffsetFactor=T.polygonOffsetUnits=-2,T.color.setRGB(1.12,1.14,1.2),h(R,T,!1)}await s(.12),l&&u.add(await l.maisons(R=>s(.12+R*.7)));let _=l?[]:await p0(i,r,R=>s(.12+R*.7)),w=Gi();if(ZM(i,w),!a?.quai&&!l?.fleuve&&tS(i,w),!i.garni)for(let R of n)JM(i,w,R);for(let[R,C]of i.lieu.decor.bacs)gg(w,new Be(R,C,R+1,C,i.hauteur(R,C)),0,0);let M=pg(i),E=[..._,w,M.ilot],D=performance.now(),P=0;for(let R of E){for(let C of Vh){let L=R[C].geometrie();L&&h(L,t[C],C!=="menuiserie")}P++,(performance.now()-D>=8||P===E.length)&&(await s(.82+.14*P/E.length),D=performance.now())}for(let R of[t.crepi,t.pierre,t.tuile,t.ardoise,t.uni])R.shadowSide=lt;let U=M.peint.geometrie();U&&h(U,t.peint,!1);let A=m0(i,a?(R,C)=>D0(i,a,R,C):void 0);return A.murs.forEach(R=>h(R,t.lointain,!1,!1)),A.toits.forEach(R=>h(R,t.toitLointain,!1,!1)),await s(1),u}xt();var wg={largeur:2048,hauteur:640,reglables:["metal","accent","toile","mobilier"],cases:{tomates:{x:0,y:0,l:.125,h:.4,m:.5},oranges:{x:.125,y:0,l:.125,h:.4,m:.5},pommes:{x:.25,y:0,l:.125,h:.4,m:.5},citrons:{x:.375,y:0,l:.125,h:.4,m:.5},aubergines:{x:.5,y:0,l:.125,h:.4,m:.5},salades:{x:.625,y:0,l:.125,h:.4,m:.5},carottes:{x:0,y:.4,l:.125,h:.4,m:.5},poireaux:{x:.125,y:.4,l:.125,h:.4,m:.5},croissants:{x:.25,y:.4,l:.125,h:.4,m:.5},"petits-pains":{x:.375,y:.4,l:.125,h:.4,m:.5},feuillage:{x:.5,y:.4,l:.125,h:.4,m:.5},prairie:{x:.625,y:.4,l:.125,h:.4,m:.5},revues:{x:.75,y:0,l:.125,h:.4,m:1},revues2:{x:.875,y:0,l:.125,h:.4,m:1},plan:{x:.75,y:.4,l:.125,h:.4,m:1},affiche:{x:.875,y:.4,l:.125,h:.4,m:1},uni:{x:0,y:.8,l:.0625,h:.2,m:1},metal:{x:.0625,y:.8,l:.0625,h:.2,m:.5},accent:{x:.125,y:.8,l:.0625,h:.2,m:.6},toile:{x:.1875,y:.8,l:.0625,h:.2,m:.5},mobilier:{x:.25,y:.8,l:.0625,h:.2,m:.5},bois:{x:.3125,y:.8,l:.0625,h:.2,m:.45},planches:{x:.375,y:.8,l:.0625,h:.2,m:.4},osier:{x:.4375,y:.8,l:.0625,h:.2,m:.16},peau:{x:.5,y:.8,l:.0625,h:.2,m:.2},croute:{x:.5625,y:.8,l:.0625,h:.2,m:.28},croissant:{x:.625,y:.8,l:.0625,h:.2,m:.12},feuille:{x:.6875,y:.8,l:.0625,h:.2,m:.2},petale:{x:.75,y:.8,l:.0625,h:.2,m:.1},zinc:{x:.8125,y:.8,l:.0625,h:.2,m:.8},terre:{x:.875,y:.8,l:.0625,h:.2,m:.5},pierre:{x:.9375,y:.8,l:.0625,h:.2,m:.6}}};var oS={"lampadaire-ancien":[32,320],"lampadaire-moderne":[30,320],abribus:[40,260],"kiosque-journaux":[45,260],"jardiniere-geraniums":[17,110],potelet:[16,90],"arceau-velo":[16,90],corbeille:[18,90],"vitrine-boulangerie":[20,1e4],"vitrine-pain":[On,On],"vitrine-mode":[On,On],"vitrine-livres":[On,On],"vitrine-fleurs":[On,On],"vitrine-cafe":[On,On],"enseigne-drapeau":[20,110],"enseigne-boulanger":[20,110],"velo-libre-service":[16,120],candelabre:[30,320],"lanterne-rue":[30,320],"banc-double":[20,120],"colonne-affiches":[34,280],"fontaine-verte":[28,160],"bouquiniste-ouvert":[26,240],"bouquiniste-ouvert-2":[26,240],"bouquiniste-ouvert-3":[26,240],"bouquiniste-ouvert-4":[26,240],"bouquiniste-ferme":[26,240],"bouche-metro":[42,220],"grille-arbre":[16,60],"potelet-paris":[16,80]},aS=new Set(["jardiniere-geraniums","massif-rond","massif-bande","bac-fleurs"]);function cS(i,e){let t=document.createElement("canvas"),{largeur:n,hauteur:r,reglables:s,cases:o}=wg;t.width=n,t.height=r;let a=t.getContext("2d");a.drawImage(i,0,0),a.globalCompositeOperation="multiply";for(let l of s){let u=o[l];a.fillStyle=e[l],a.fillRect(u.x*n,u.y*r,u.l*n,u.h*r)}let c=new Ut(t);return c.flipY=!1,c.colorSpace=ot,c.anisotropy=4,c}function rd(i,e=0,t=""){e&&(i.customProgramCacheKey=()=>"piece-eclairee-"+e),t&&(i.customProgramCacheKey=()=>"piece-lanternes"),i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(color.rgb, 1.0);
      #ifdef USE_INSTANCING_COLOR
        vColor.rgb *= mix(vec3(1.0), instanceColor.rgb, color.a);
      #endif`),t&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",t)),e&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`{ vec3 vDed = diffuseColor.rgb * vec3(1., .93, .82) * ${e.toFixed(2)}; totalEmissiveRadiance += vDed / (1. + .35 * vDed); }`))}}function lS(i){let e=i.geometry,t=e.attributes.position,n=i.scale.x,r=new Float32Array(t.count*3),s=new tt;for(let d=0;d<t.count;d++)r[d*3]=t.getX(d)*n,r[d*3+1]=t.getY(d)*n,r[d*3+2]=t.getZ(d)*n;s.setAttribute("position",new $e(r,3));let o=new Int8Array(t.count*3),a=new Uint16Array(t.count*2),c=new Uint8Array(t.count*4),l=e.attributes.normal,u=e.attributes.uv,h=e.attributes.color;for(let d=0;d<t.count;d++){for(let f=0;f<3;f++)o[d*3+f]=Math.round(l.getComponent(d,f)*127);for(let f=0;f<2;f++)a[d*2+f]=Math.round(u.getComponent(d,f)*65535);for(let f=0;f<4;f++)c[d*4+f]=Math.round(h.getComponent(d,f)*255)}return s.setAttribute("normal",new $e(o,3,!0)),s.setAttribute("uv",new $e(a,2,!0)),s.setAttribute("color",new $e(c,4,!0)),s.setIndex(e.index),s}var uS=200,hS=new Set(["abribus","kiosque-journaux","parasol","lampadaire-ancien","lampadaire-moderne","candelabre","lanterne-rue","colonne-affiches"]),fS=new Set(["table-terrasse","etal-legumes","etal-fruits","etal-mixte","bac-fleurs","velo-libre-service"]),eu=class i{groupe=Object.assign(new Tt,{name:"pieces"});modeles;texture;toiles;fleurs;sortes=[];vu=new ze(1/0,0);finesse;legere;eclairees;get creuses(){return Object.values(jl).every(e=>!!this.modeles.get(e)?.pres)}constructor(e,t,n,r,s=!1){this.eclairees=s,this.modeles=e,this.texture=t,this.legere=r,this.finesse=r?.6:1;let o=pr[n].pieces;this.toiles=o.toiles.map(a=>new De(a)),this.fleurs=o.fleurs.map(a=>new De(a))}static async charger(e,t,n,r,s=!1,o=!1){let a=async b=>{let p=await fetch(e+"pieces/"+b,{signal:r.signal});if(!p.ok)throw new Error(b+" : "+p.status);return p},c=new ql().register(b=>({name:"rueSansAtlas",beforeRoot:async()=>{for(let p of b.json.materials)p.name==="rue"&&delete p.pbrMetallicRoughness.baseColorTexture}})),l=b=>a(b).then(p=>p.arrayBuffer()).then(p=>c.parseAsync(p,"")),[u,h,d,f]=await Promise.allSettled([l("collection-rue.glb"),a("atlas-rue-neutre.webp").then(b=>b.blob()).then(b=>createImageBitmap(b)),s?l("vitrines-rue.glb"):Promise.reject(new Error("sans vitrines")),o?l("pieces-paris.glb"):Promise.reject(new Error("sans mobilier de Paris"))]),g=[];try{if(r.signal.throwIfAborted(),u.status==="rejected")throw u.reason;if(h.status==="rejected")throw h.reason;if(o&&f.status==="rejected")throw f.reason;s&&d.status==="rejected"&&console.warn("Vitrines en 3D absentes",d.reason);let b=[...u.value.scene.children,...d.status==="fulfilled"?d.value.scene.children:[],...f.status==="fulfilled"?f.value.scene.children:[]],p=cS(h.value,pr[t].pieces);g.push(p);let m=new Map;for(let v of b){let y=v.isMesh?[v]:v.children,S=v.userData.loin===!0||v.name.endsWith("loin"),_=v.name.replace(/\.?loin$/,""),w=m.get(_)??m.set(_,{}).get(_);for(let M of y){M!==v&&M.scale.copy(v.scale);let E=lS(M),D=M.material.name==="verre";g.push(E),D?w[S?"verreLoin":"verrePres"]=E:(w[S?"loin":"pres"]=E,S||(E.computeBoundingSphere(),w.rayon=E.boundingSphere?.radius??1))}}let x=new i(m,p,t,n,s);for(let v of g)r.garder(v);return x}catch(b){for(let p of g)r.liberations.liberer(p);throw b}finally{u.status==="fulfilled"&&r.liberations.original(u.value.scene,new Tt),d.status==="fulfilled"&&r.liberations.original(d.value.scene,new Tt),f.status==="fulfilled"&&r.liberations.original(f.value.scene,new Tt),h.status==="fulfilled"&&h.value.close()}}poser(e,t,n){let r=new nt({map:this.texture,vertexColors:!0,roughness:.75,side:lt}),s=new nt({color:12112347,roughness:.06,metalness:.1,transparent:!0,opacity:.2,side:lt,depthWrite:!1,envMapIntensity:1.6});rd(r);let o=this.eclairees?r.clone():r,a=this.eclairees?s.clone():s;this.eclairees&&(o.color.setScalar(.5),rd(o,2.1),a.opacity=.07,t.garder(o),t.garder(a));let c=n?r.clone():r;n&&(rd(c,0,n.lumiere),t.garder(c)),t.garder(r),t.garder(s),t.groupe(this.groupe);let l=new qe,u=new Y,h=new an,d=new Y,f=new Y(0,1,0);for(let g of new Set(e.map(b=>b.piece))){let b=this.modeles.get(g),p=e.filter(_=>_.piece===g),m=p.length;if(!b)continue;let[x,v]=oS[g]??[22,170],y=aS.has(g)?this.fleurs:this.toiles,S={n:m,x:new Float32Array(m),z:new Float32Array(m),etat:new Uint8Array(m).fill(2),matrices:new Float32Array(m*16),couleurs:new Float32Array(m*3).fill(1),pres:x*this.finesse,fin:this.legere&&v<200?Math.min(48,v*.6):v*(this.legere?.6:1),rayon:b.rayon*2.2+.3,dessins:[[],[]]};(b.pres.index?.count??0)<=3*uS&&(S.pres=S.fin),p.forEach((_,w)=>{S.x[w]=_.x,S.z[w]=_.z,l.compose(u.set(_.x,_.y,_.z),h.setFromAxisAngle(f,Math.PI-_.cap),_.echelle?d.fromArray(_.echelle):d.set(1,1,1)).toArray(S.matrices,w*16),_.teinte!==void 0&&y[_.teinte%y.length].toArray(S.couleurs,w*3)});for(let[_,w,M]of[[0,b.pres,r],[1,b.loin,r],[0,b.verrePres,s],[1,b.verreLoin,s]]){let E=g.startsWith("vitrine-");if(!w||this.legere&&w===b.verreLoin)continue;let D=new Jt(w,E?M===r?o:a:M===r&&n&&g in n.noms?c:M,m);D.instanceMatrix.setUsage(vi),M===r&&(D.instanceColor=new hi(new Float32Array(m*3),3),D.instanceColor.setUsage(vi)),D.castShadow=M===r&&(!this.legere||hS.has(g)||_===0&&fS.has(g)),D.receiveShadow=M===r,D.matrixAutoUpdate=!1,D.boundingSphere=new Nt,D.count=0,D.visible=!1,S.dessins[_].push(D),this.groupe.add(D)}this.sortes.push(S)}}maj(e,t,n=!1){if(!(!n&&Math.hypot(e-this.vu.x,t-this.vu.y)<1.5)){this.vu.set(e,t);for(let r of this.sortes){let s=!1;for(let o=0;o<r.n;o++){let a=Math.hypot(r.x[o]-e,r.z[o]-t),c=a<r.pres?0:a<r.fin?1:2;c!==r.etat[o]&&(r.etat[o]=c,s=!0)}if(s)for(let o of[0,1])for(let a of r.dessins[o]){let c=a.instanceMatrix.array,l=a.instanceColor?.array,u=0;for(let f=0;f<r.n;f++)if(r.etat[f]===o){for(let g=0;g<16;g++)c[u*16+g]=r.matrices[f*16+g];if(l)for(let g=0;g<3;g++)l[u*3+g]=r.couleurs[f*3+g];u++}if(a.count=u,a.visible=u>0,!u)continue;let h=a.boundingSphere,d=h.center.set(0,0,0);for(let f=0;f<u;f++)d.x+=c[f*16+12]/u,d.y+=c[f*16+13]/u,d.z+=c[f*16+14]/u;h.radius=0;for(let f=0;f<u;f++)h.radius=Math.max(h.radius,Math.hypot(c[f*16+12]-d.x,c[f*16+13]-d.y,c[f*16+14]-d.z)+r.rayon);for(let f of a.instanceColor?[a.instanceMatrix,a.instanceColor]:[a.instanceMatrix])f.clearUpdateRanges(),f.addUpdateRange(0,u*f.itemSize),f.needsUpdate=!0}}}}};xt();var HA=240*Math.PI/180,kA=19*Math.PI/180,sd=104/180,Ag={soleil:16767672,force:3.9,dessus:12175598,dessous:11574406,diffus:.55,ambiance:.7,exposition:1.1,brume:14270382,pres:150,loin:2100},dS={...Ag,soleil:16762259,force:2.7,dessus:11581146,diffus:.5,ambiance:.68,exposition:1.04,brume:12889522,ciel:[.83,.75,.87]},pS={...Ag,soleil:16770759,force:2.85,dessus:14477818,dessous:11970450,diffus:.68,ambiance:.48,exposition:1.04,brume:15197663,pres:48,loin:870,ciel:[1,1,1]},{fog_vertex:GA,fog_pars_vertex:WA,fog_fragment:XA,fog_pars_fragment:$A,lights_physical_fragment:jA}=et;var YA=to.clone();var mS=i=>`vec3 fond(vec3 d) {
  float mu = max(0., dot(d, ${i})), h = max(d.y, 0.);
  vec2 s = normalize(${i}.xz), e = normalize(d.xz + 1e-5);
  float cote = dot(s, e) * .5 + .5; // 1 du c\xF4t\xE9 du soleil
  vec3 zenith = vec3(.105, .215, .46), milieu = mix(vec3(.30, .39, .60), vec3(.50, .50, .56), cote), bord = mix(vec3(.72, .56, .56), vec3(1.05, .70, .40), cote * cote);
  vec3 c = mix(bord, milieu, smoothstep(0., .22, h)); c = mix(c, zenith, smoothstep(.12, .85, h));
  c += vec3(1., .60, .26) * (pow(mu, 6.) * .20 + pow(mu, 48.) * .34) + vec3(1., .86, .62) * pow(mu, 900.) * 2.6;
  return c;
}`,gS=`// Pente continue \xE0 .55, borne \xE0 1.05 avant la teinte de la vo\xFBte.
    vec3 exces = max(c - .55, vec3(0.));
    c = min(c, vec3(.55)) + exces / (1. + exces / .5);`,bS=i=>`vec3 fond(vec3 d) {
  float h = max(0., d.y), mu = max(0., dot(d, ${i}));
  vec3 horizon = vec3(.91,.892,.86), zenith = vec3(.39,.53,.74);
  vec3 clair = mix(horizon, zenith, smoothstep(.015,.92,h));
  return clair + vec3(1.,.86,.68) * (.13 * pow(mu,5.) + .42 * pow(mu,140.));
}`,xS=`vec3 hautes = max(c - .8, vec3(0.));
    c = min(c, vec3(.8)) + hautes / (1. + hautes / .24);`,vS=`
precision highp float;
uniform vec3 uSoleil; uniform vec2 uTaille;
out vec4 sortie;
float has(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float bruit(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(has(i), has(i + vec3(1, 0, 0)), f.x), mix(has(i + vec3(0, 1, 0)), has(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(has(i + vec3(0, 0, 1)), has(i + vec3(1, 0, 1)), f.x), mix(has(i + vec3(0, 1, 1)), has(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p, int n) { float s = 0., a = .5; for (int i = 0; i < n; i++) { s += a * bruit(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
const float BAS = 1.15, HAUT = 2.5; // kilom\xE8tres
/** Cumulus : base plate, sommet en chou-fleur. */
float dense(vec3 p, int n) {
  float h = (p.y - BAS) / (HAUT - BAS);
  if (h < 0. || h > 1.) return 0.;
  #ifdef CIEL_COLMAR
  p.xz = p.xz * 1.48 + vec2(3.4,1.9);
  #endif
  float amas = bruit(vec3(p.x * .22 + 3.1, 4., p.z * .22 + 8.4)) * .6 + bruit(vec3(p.x * .62, 9., p.z * .62)) * .4;
  #ifdef CIEL_COLMAR
  amas += .24*(fbm(p*1.27,3)-.47)-.036;
  #endif
  float place = smoothstep(.53, .76, amas - .22 * (1. - smoothstep(.8, 4.2, length(p.xz)))); // ciel ouvert, surtout au-dessus des rues
  if (place <= 0.) return 0.;
  float forme = smoothstep(0., .07, h) * (1. - smoothstep(place * .35, place * 1.05, h));
  #ifdef CIEL_COLMAR
  forme *= 1.-smoothstep(.42,.82,h);
  return clamp((fbm(p * 3.35, n) - .61 + .33 * forme * sqrt(place)) * 4.2, 0., 1.) * smoothstep(.0,.09,forme);
  #else
  return clamp((fbm(p * 1.9, n) - .62 + .46 * forme * sqrt(place)) * 5., 0., 1.) * step(.001, forme);
  #endif
}
#ifdef CIEL_COLMAR
  // Le soleil est aussi celui de la carte d'ombres. Le blanc reste sur
  // les bords \xE9clair\xE9s des cumulus, bien au-dessus de la brume de rive.
  vec3 fond(vec3 d) {
    float h=max(0.,d.y), mu=max(dot(d,uSoleil),0.);
    vec3 bleu=mix(vec3(.46,.61,.82),vec3(.033,.107,.342),1.-exp(-5.3*h));
    return bleu+vec3(1.,.92,.76)*(.115*pow(mu,5.)+.29*pow(mu,45.)+1.6*pow(mu,1700.));
  }
#elif defined(CIEL_MATIN)
  ${bS("uSoleil")}
#else
  ${mS("uSoleil")}
#endif
void main() {
  vec2 q = gl_FragCoord.xy / uTaille;
  float u = q.x * 6.2831853, t = (1. - q.y) * ${(sd*Math.PI).toFixed(6)};
  vec3 d = vec3(-cos(u) * sin(t), cos(t), sin(u) * sin(t));
  vec3 c = fond(d);
  float e = max(d.y, .0);
  // voiles d'altitude, \xE9tir\xE9s par le vent
  if (d.y > .03) {
    vec2 p = d.xz / (d.y + .12) * 1.5; p = mat2(.86, .5, -.5, .86) * p;
    float v = fbm(vec3(p.x * .55, p.y * 2.6, 2.), 6) * .62 + fbm(vec3(p * 1.1, 7.), 4) * .38;
    float a = smoothstep(.50, .74, v) * smoothstep(.03, .22, d.y) * .40;
    float mu = max(0., dot(d, uSoleil));
    #ifdef CIEL_COLMAR
    c = mix(c, vec3(.87,.91,.99), a*.19);
    #elif defined(CIEL_MATIN)
    c = mix(c, vec3(1.03,1.015,.99), smoothstep(.29,.72, v) * smoothstep(.03,.24,d.y) * .76);
    #else
    c = mix(c, vec3(1.08, .80, .66) + vec3(.5, .34, .12) * pow(mu, 5.), a);
    #endif
  }
  if (d.y > .012) {
    float t0 = BAS / (d.y + .035), t1 = HAUT / (d.y + .035); // la courbure de la Terre rapproche un peu l'horizon
    if (t0 < 34.) {
      t1 = min(t1, t0 + 9.);
      const int N = PAS;
      float dt = (t1 - t0) / float(N), T = 1., mu = dot(d, uSoleil), k = t0 + dt * (GRAIN * has(vec3(gl_FragCoord.xy, 3.)));
      float phase = .55 + .45 * pow(max(0., mu), 3.) + 1.5 * pow(max(0., mu), 24.);
      vec3 L = vec3(0.);
      for (int i = 0; i < N; i++, k += dt) {
        vec3 p = vec3(d.x * k, (d.y + .035) * k, d.z * k);
        float r = dense(p, 5);
        if (r > .01) {
          float o = 0.;
          for (int j = 1; j <= 4; j++) o += dense(p + uSoleil * .13 * float(j * j) * .55, 3) * float(j) * .16;
          float h = (p.y - BAS) / (HAUT - BAS);
          #ifdef CIEL_COLMAR
          vec3 lum = vec3(1.31,1.22,1.11)*exp(-o*3.1)*phase + mix(vec3(.28,.34,.45),vec3(.78,.85,.96),h);
          #elif defined(CIEL_MATIN)
          vec3 lum = vec3(.94,.88,.79) * exp(-o * 2.4) * phase + mix(vec3(.48,.53,.6),vec3(.86,.87,.91),h);
          #else
          vec3 lum = vec3(1.95, 1.10, .56) * exp(-o * 3.1) * phase * 1.25 + mix(vec3(.34, .33, .44), vec3(.52, .56, .74), h);
          #endif
          float a = 1. - exp(-r * dt * 7.5);
          L += T * a * lum; T *= 1. - a;
          if (T < .02) break;
        }
      }
      // au loin, le nuage se fond dans la brume
      float loin = exp(-max(0., t0 - 4.) * .085);
      c = mix(c, L + c * T, loin);
    }
  }
  // sous l'horizon : la brume des plaines
  c = mix(c, fond(vec3(d.x, 0., d.z)) * .92, 1. - smoothstep(-.02, .015, d.y));
  #if defined(CIEL_MATIN) || defined(CIEL_COLMAR)
    ${xS}
  #elif defined(CIEL_PARIS)
    ${gS}
  #endif
  // racine carr\xE9e : huit bits suffisent sans marche visible, avec un grain d'un demi-niveau
  sortie = vec4(sqrt(clamp(c / 2.2, 0., 1.)) + (has(vec3(gl_FragCoord.xy, 9.)) - .5) / 255., 1.);
}`,yS=`uniform sampler2D uCiel; uniform float uForce; uniform vec3 uTeinte; varying vec2 vUv;
void main() { vec3 c = texture2D(uCiel, vUv).rgb; gl_FragColor = vec4(c * c * 2.2 * uForce * uTeinte, 1.);
#include <colorspace_fragment>
}`;function Rg(i,e,t,n,r=[1,1,1],s=!1){let o=n?2048:4096,a=Math.round(o/2*sd),c=new Kt(o,a,{depthBuffer:!1,magFilter:dt,minFilter:dt,generateMipmaps:!1});c.texture.wrapS=on;let l=new Ze(new Kn(2,2),new Rs({glslVersion:Ko,depthTest:!1,depthWrite:!1,defines:{...s?{CIEL_COLMAR:1}:r===pS.ciel?{CIEL_MATIN:1}:r===dS.ciel?{CIEL_PARIS:1}:{},PAS:s?48:n?32:56,GRAIN:s?".52":n?"1.":".6"},uniforms:{uSoleil:{value:to},uTaille:{value:new ze(o,a)}},vertexShader:"in vec3 position; void main() { gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:vS}));l.frustumCulled=!1;let u=new qn;u.add(l);let h=y=>new Pt({uniforms:{uCiel:{value:c.texture},uForce:{value:y},uTeinte:{value:new Y().fromArray(r)}},side:jt,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:yS}),d=new ar(1,64,40,0,Math.PI*2,0,sd*Math.PI),f=new Ze(d,h(1));f.scale.setScalar(1500),f.renderOrder=-10,f.frustumCulled=!1;let g=new qn,b=new Ze(d,h(1.05));b.scale.setScalar(50);let p=new Ze(new Ts(49,40).rotateX(-Math.PI/2),new $t({color:8810591}));p.position.y=-1.5,g.add(b,p),t.groupe(u),t.groupe(g),t.groupe(f);let m=null;t.sortie(()=>{m?.dispose(),m=null,c.dispose(),e.environment=null});let x=new Nr;return{voute:f,ambiance:()=>{let y=i.getRenderTarget(),S=i.autoClear,_=8;i.autoClear=!1,c.scissorTest=!0;try{for(let E=0;E<_;E++){let D=Math.floor(a*E/_);c.scissor.set(0,D,o,Math.floor(a*(E+1)/_)-D),i.setRenderTarget(c),i.render(u,x),i.getContext().flush()}}finally{c.scissorTest=!1,i.autoClear=S,i.setRenderTarget(y)}let w=new Wr(i),M;try{M=w.fromScene(g,.02)}finally{w.dispose()}e.environment=M.texture,m?.dispose(),m=M}}}xt();xt();var Pg=[[49.18,-7.46,58,0],[50.32,-6.59,5,1],[54.48,-3.84,63,2],[50.88,-8.77,145,3],[55.83,-5.43,146,4],[46.83,10.96,337,5],[45.98,9.42,162,1],[90.45,12.85,132,0],[91.32,12.24,147,4],[55.65,29.95,156,2],[54.74,30.18,135,5],[84.64,6.76,318,3],[85.44,6.25,287,1],[68.05,9.85,65,4],[67.42,9.21,75,0]],Ig=[[38,38.5,50,32.56,4,0],[69.15,21.5,60.9,25.9,0,3],[85.86,14.23,95.02,6.7,6,5],[97,3.54,107,-4.71,2,2],[63.6,4.76,72.8,12.47,8,1],[55.4,6.5,45.2,-.54,4,4],[46.85,-7.46,56.21,-.97,10.8,3]];function _S(i){let e=Pg.map(([t,n,r,s])=>({x:t,z:n,cap:r*Math.PI/180,ton:s,phase:0,amp:0}));for(let[t,n,r,s,o,a]of Ig){let c=r-t,l=s-n,u=Math.hypot(c,l),h=u/(.91+.036*a)+.8,d=h+2.6,f=(i+o)%(2*d),g=f>=d,b=g?f-d:f,p=Math.max(0,Math.min(.8,b,h-b))/.8,x=(b<.8?.4*p**2:b>h-.8?h-.8-.4*p**2:b-.4)/(h-.8),v=g?1-x:x,y=Math.atan2(c,-l)+Math.PI*((g?1:0)+pn.smoothstep(b,h+.6,d-.35));e.push({x:t+v*c,z:n+v*l,cap:y,ton:a,phase:2*Math.PI*x*u/1.16,amp:p})}return e}var Cg=[12596521,2316649,14916153,3421265,4354136,8406371],MS=[15848358,13125678,3753561,15051077,14796706,14387551],SS=[14789254,11695957,13734771,10184266,15186324,13207401];function Lg(i,e,t){let n=Pg.length+Ig.length+56,r=t?7:12,s=new nt({vertexColors:!0,roughness:.93});s.onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = color.r<0. ? -color.rgb*instanceColor : color.rgb;`),P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
      float bord=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight+=diffuseColor.rgb*vec3(.13,.083,.05)+vec3(.19,.084,.024)*bord;
      #include <opaque_fragment>`)};function o(P,U){let A=P.attributes.position.count,R=U===void 0?new De(-1,-1,-1):new De(U),C=new Float32Array(A*3);for(let L=0;L<A;L++)R.toArray(C,3*L);return P.setAttribute("color",new $e(C,3)),P}let a=(P,U,A,R,C,L,T)=>o(new ar(1,r,t?4:7).scale(R,C,L).translate(P,U,A),T),c=(P,U,A,R,C=0,L)=>o(new Lo(U,A,P,r).translate(0,R,C),L),l=[];function u(...P){let U=new Jt(ng(P),s,n*2);return U.frustumCulled=!1,U.instanceMatrix.setUsage(vi),U.setColorAt(0,new De),U.count=0,l.push(U),e.add(U),U}let h=u(o(new Fo([[0,-.24],[.222,-.24],[.224,-.21],[.185,.14],[.212,.39],[.212,.48],[.168,.536],[.085,.56],[0,.56]].map(([P,U])=>new ze(P,U)),r).scale(1,1,.76)),...[.31,.16,.01,-.14].map(P=>a(.024,P,-.156,.014,.014,.011,5847851))),d=u(c(.315,.078,.064,-.136),a(0,0,0,.079,.084,.08),c(.246,.066,.054,-.13).rotateX(.39).translate(0,-.26,0),a(0,-.537,-.115,.048,.077,.055,4665653)),f=u(a(0,0,0,.092,.125,.104),a(0,-.021,-.1,.017,.024,.021),a(0,-.02,.049,.097,.124,.082,4861220),...[-1,1].map(P=>a(P*.036,.003,-.096,.011,.007,.006,3417634))),g=u(a(0,.075,.009,.112,.103,.119),c(.057,.115,.114,.05),c(.011,.116,.116,.042,0,15324581),a(0,.164,.035,.038,.038,.038),a(0,-.117,.01,.154,.081,.155),o(new Zn(.091,.3,.037).rotateZ(-.14).translate(-.081,-.301,-.14))),b=u(o(new Zn(.091,.24,.264).translate(.247,-.033,.025)),o(new Zn(.018,.087,.266).translate(.293,.04,.025),6961444),o(new Zn(.032,.705,.022).rotateZ(.69).translate(.007,.231,.151),6371104)),p=u(c(.418,.089,.065,-.208),a(0,-.406,0,.064,.069,.069)),m=u(c(.396,.063,.049,-.19),c(.152,.065,.057,-.327,0,4271400),a(0,-.399,-.044,.062,.055,.134,3220778)),x=new Jt(new Kn(1,1).rotateX(-Math.PI/2),new Pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.02,.012,.026,.64*(1.-smoothstep(.04,.5,length(p))));}"}),n);x.frustumCulled=!1,e.add(x);let v=new qe,y=v.clone(),S=v.clone(),_=v.clone(),w=new De;function M(P,U,A){P.setColorAt(P.count,w.setHex(A)),P.setMatrixAt(P.count++,U)}let E=new Bi,D=new Nt(new Y,1.42);return(P,U,A,R)=>{R&&(R.updateMatrixWorld(),E.setFromProjectionMatrix(y.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse))),x.count=0;for(let T of l)T.count=0;function C(T,N,F,V,z,X,ee,G,Z){let W=i.hauteur(N,F);if(D.center.set(N,W+.9,F),R&&!E.intersectsSphere(D))return;let j=.91+.047*(T%5),k=Math.sin(X)*ee,J=.853-.042*k*k;v.makeTranslation(N,W,F).multiply(_.makeRotationY(-V)).multiply(_.makeScale(G*j,G,G)),Z&&x.setMatrixAt(x.count++,y.copy(v).multiply(_.makeTranslation(0,.015,0)).multiply(_.makeScale(.85,1,1.12))),y.copy(v).multiply(_.makeTranslation(.019*k,J,0)).multiply(_.makeRotationX(-.035));let ie=T%3===0;M(h,S.copy(y).multiply(_.makeTranslation(0,ie?-.071:0,0)).multiply(_.makeScale(1,ie?1.14:1,1)),Cg[z]),!t&&T%3===1&&T!==4&&M(b,y,9848360),S.copy(y).multiply(_.makeTranslation(0,.689,-.018)).multiply(_.makeRotationY(.27*Math.sin(P*.86+T*2.7)*(1-.83*ee))),M(f,S,SS[T%6]),M(g,S.multiply(_.makeScale(1,T%3===0?.81:1,1)),MS[z]);for(let re of[-1,1]){let de=Z&&T<11&&re===(T%2?1:-1)?.65+.34*Math.sin(1.34*P+T*1.7):.03;S.copy(y).multiply(_.makeTranslation(re*.2,.465,0)).multiply(_.makeRotationZ(re*(.09+.023*(T%3)))).multiply(_.makeRotationX(-re*k*.32+de)),M(d,S,Cg[z]);let ce=re*(.27*k+(T%3-1)*.063*(1-ee)),be=J-.052-.114*Math.max(0,re*Math.cos(X))*ee,xe=Math.acos(Math.min(1,Math.hypot(ce,be)/.8));S.copy(v).multiply(_.makeTranslation(re*.093,J,0)).multiply(_.makeRotationX(Math.atan2(ce,be)+xe)),M(p,S,3159107),S.multiply(_.makeTranslation(0,-.4,0)).multiply(_.makeRotationX(-2*xe)),M(m,S,3159107)}}let L=_S(P);L.forEach(({x:T,z:N,cap:F,ton:V,phase:z,amp:X},ee)=>{if(A&&ee!==3&&ee!==4&&ee!==6){let G=T-A.x,Z=N-A.z,W=Math.hypot(G,Z);if(W<1.17){let j=Math.atan2(Z,G),k=1.17-W;for(let J of[j,j+1.2,j-1.2]){let ie=T+k*Math.cos(J),re=N+k*Math.sin(J);if(i.degagement(ie,re)>.32&&!i.dansBatiment(ie,re)){T=ie,N=re;break}}}}C(ee,T,N,F,V,z,X,.94+.025*(ee*3%5),!0)}),U.forEach((T,N)=>{T.actif&&T.present>.02&&!L.some(F=>Math.abs(F.x-T.x)<.6&&Math.abs(F.z-T.z)<.6)&&C(N+L.length,T.x,T.z,T.cap,N*5%6,T.phase,Math.min(1,T.marche/1.1),T.taille*T.present,!1)}),x.visible=x.count>0,x.instanceMatrix.needsUpdate=!0;for(let T of l)T.visible=T.count>0,T.instanceMatrix.needsUpdate=!0,T.instanceColor.needsUpdate=!0}}xt();function br(i){let e=(i>>>0)%2147483646+1;return()=>(e=e*16807%2147483647)/2147483647}var Dg=[227,238,249],no=[92,56,39],Jr=[34,42,45],io=[255,164,63],Ai=[255,218,156],od=[228,50,26],Ng=[0,1,0],gr=[0,0,1,1];function Ug(i,e,t){let n=new fn,r=[],s=[],o=[],a=[],c=br(t),l=new De;function u(v,y,S=io){r.push(...v),o.push(y),l.setRGB(S[0]/255,S[1]/255,S[2]/255,ot),s.push(l.r,l.g,l.b)}function h(v,y,S,_=2.7){let w=Math.max(1,Math.round(v.L/_)),M=w*(e?8:12),E=D=>y-.28*Math.abs(Math.sin(Math.PI*D*w/M));for(let D=0;D<M;D++){let P=D*v.L/M,U=(D+1)*v.L/M;n.quad(v.p(P,E(D),S),v.p(U,E(D+1),S),v.p(U,E(D+1)+.022,S),v.p(P,E(D)+.022,S),v.n,gr,Jr),u(v.p(P,E(D)-.03,S+.02),.39+c()*.16,D%3?io:Ai)}}function d([v,y,S],_){new Be(v-.09,S,v+.09,S,y).boite(n,0,0,.18,_*.89,-.09,.09,no);let M=e?13:23;for(let D=0;D<8;D++){let P=D/8,U=_*(.12+P*.84),A=_*(.237-.199*P),R=c()*6.28,C=(L,T,N)=>{let F=L*6.283185/M+R;return[v+T*Math.cos(F),y+N,S+T*Math.sin(F)]};for(let L=0;L<M;L++){let T=A*(.84+.24*c()),N=U+_*.044*c(),F=C(L+.5,T,N),V=C(L,T*.78,U+_*.072),z=C(L+1,T*.78,U+_*.072),X=C(L+.5,.01,Math.min(_,U+.24*_)),ee=[Math.cos(L*6.283/M+R)*.8,.6,Math.sin(L*6.283/M+R)*.8];n.quad(V,X,z,F,ee,gr,c()<.28?[43,75,60]:[22,57,51]),c()<.66&&n.quad(C(L+.2,T*.88,N+.037*_),C(L+.5,T*.39,N+.156*_),C(L+.81,T*.88,N+.037*_),C(L+.5,T*1.03,N+.018*_),ee,gr,Dg),L%2===0&&u(C(L+.5,T*1.04,N+.01*_),.27+.041*_,c()<.15?od:c()<.6?io:Ai)}}let E=[v,y+_+.09,S];u(E,1.14,Ai);for(let D=0;D<8;D++){let P=D*Math.PI/4;u([v+.124*Math.sin(P),y+_+.09+.124*Math.cos(P),S],.35)}a.push([v,S,2.2])}let f=[[50.7,-8.5,1.42,.98],[55.7,-5.1,1.42,.98],[46,9.42,1.57,-.66]];for(let[v,[y,S,_,w]]of f.entries()){let M=new Be(y-_,S-w,y+_,S+w,i.hauteur(y,S)),E=M.L;i.ajouterContour([[0,-1.07],[E,-1.07],[E,1.07],[0,1.07]].flatMap(([A,R])=>{let[C,,L]=M.p(A,0,R);return[C,L]}));for(let A=0;A<16;A++){let R=-.2+A*.153,C=[146+9*(A%3),79+6*(A%4),42+3*(A%3)];M.boite(n,0,R,E,R+.153,-1.07,-.95,C);for(let L of[0,E-.15])M.boite(n,L,R,L+.15,R+.153,-1.11,1.07,C);e||M.plat(n,.15,R,E-.15,R+.016,-.946,no,1)}let D=[36,84,53];M.boite(n,-.06,.08,E+.06,.16,.96,1.1,no),M.boite(n,-.05,1.99,E+.05,2.16,.94,1.12,[128,62,35]),M.boite(n,0,-.16,E,1,.77,1.047,[74,40,25]);for(let A=0;A<7;A++)M.boite(n,0,A*.155-.1,E,A*.155+.046,1.04,1.064,[126+A%3*10,74+A%3*6,42]);for(let A of[.36,E-.36])M.boite(n,A-.035,.13,A+.035,1,1.065,1.092,[102,51,30]);for(let A of[0,E-.15]){let R=A===0?-1:1,C=A===0?-.014:E+.014;for(let L=-7;L<7;L++){let T=L*1.07/7,N=(L+1)*1.07/7,F=R>0?N:T,V=R>0?T:N;n.quad(M.p(C,2.2,F),M.p(C,2.2,V),M.p(C,3.04-.609*Math.abs(V),V),M.p(C,3.04-.609*Math.abs(F),F),R>0?M.dr:M.g,gr,L%2?no:[109,62,35])}M.boite(n,A-.017,0,A+.167,2.22,1.02,1.115,[96,50,24]),M.boite(n,A-.024,.04,A+.174,.21,1.02,1.129,Jr)}for(let A of[1.32,1.74]){M.boite(n,.15,A-.06,E-.15,A,-.92,-.49,[181,98,51]);for(let R=0;R<13;R++){let C=.21+.23*R;M.boite(n,C,A,C+.15,A+.18+.04*(R%3),-.83,-.55,R%4?[211,145,67]:[191,70,43])}}M.boite(n,-.12,.99,E+.12,1.08,.67,1.23,[196,129,73]);for(let A=0;A<12;A++){let R=.22+.26*A,C=1.19+c()*.22;if(v===1){let L=1.2+.034*(A%3);M.boite(n,R,1.08,R+.2,L,.8,1.04,[188,95,34]);for(let T of[-1,1]){let N=R+.1,F=N+T*.117,V=T>0?.78:1.06,z=T>0?1.06:.78;n.quad(M.p(N,L+.108,V),M.p(N,L+.108,z),M.p(F,L,z),M.p(F,L,V),Ng,gr,Ai)}M.plat(n,R+.077,1.08,R+.123,1.167,1.05,no,1)}else M.boite(n,R,1.08,R+.18,C,.8,1.04,A%3?[171,41,33]:D),M.boite(n,R+.065,1.08,R+.1,C+.004,.79,1.045,Ai),M.plat(n,R,C-.072,R+.18,C-.047,1.049,Ai,1)}for(let A of[-1,1]){let R=1.38*A,C=A>0?-.28:E+.28,L=E-C;n.quad(M.p(C,2.2,R),M.p(L,2.2,R),M.p(L,3.04),M.p(C,3.04),Ng,gr,Dg),M.boite(n,-.28,2.07,E+.28,2.21,R-.07,R+.07,no)}for(let A=0;A<5;A++){let R=E*(.12+A*.19),C=1.82-.14*(A%2);M.plat(n,R-.007,C,R+.007,2.19,1.23,io,1);for(let L=0;L<10;L++){let T=N=>{let F=N%2?.052:.119;return M.p(R+F*Math.sin(N*Math.PI/5),C+F*Math.cos(N*Math.PI/5),1.24)};n.quadOuTriangle(M.p(R,C,1.24),T(L+1),T(L),T(L),M.n,gr,A%2?od:Ai)}u(M.p(R,C,1.255),.36,io)}for(let A=0;A<34;A++){let R=E*A/34,C=2.19-.11*Math.abs(Math.sin(R*2*Math.PI/E));n.quad(M.p(R-.14,C,1.47),M.p(R+.09,C-.129,1.47),M.p(R+.19,C+.05,1.47),M.p(R,C+.103,1.47),M.n,gr,A%3?D:[59,106,65]),A%3===0&&u(M.p(R,C,1.49),.43,A%2?od:io)}h(M,2.23,1.51);for(let A of[.43,E-.43])M.boite(n,A-.018,1.8,A+.018,2.24,.81,.85,Jr),M.boite(n,A-.127,1.78,A+.127,1.82,.7,.96,[172,85,42]),u(M.p(A,1.706,.96),1.47,Ai);let[P,,U]=M.p(E/2,1.55,1.13);a.push([y,S,3.8],[P,U,3.75])}let g=new Be(76.5,-1.2,89.9,-11.72,i.terrain(83,-6)-.96);for(let[v,y]of[[.27,2.72],[5.3,1.65],[10.9,1.92],[16.58,2.48]])d(g.p(v,.04,.45),y);h(g,1.19,1.18,2.85);for(let[v,y,S]of[[60.6,-2.4,5.6],[48.1,-11,3.7],[64,-42,5.2],[32,32,3.4]])d([v,i.hauteur(v,y),y],S),i.ajouterRond([v,y,.16*S]);for(let v of i.facades){let{o:y,u:S}=v.pose,_=v.largeur.v,w=i.d.batiments[v.indice];if(!w)continue;let M=new Be(y[0],y[1],y[0]+S[0]*_,y[1]+S[1]*_,w.z??i.hauteur(...y));for(let E of v.decor?.pans??[]){if(E.arete!==v.aretes[0])continue;let D=M.p(E.debut*_,0),P=M.p(E.fin*_,0),U=E.egout??v.hauteur.v,A=new Be(D[0],D[2],P[0],P[2],D[1]);if(h(A,U-.35,E.avance+.36,E.genre==="halle"?4.8:2.65),E.devanture){let[R,,C]=A.p(A.L*.355,1,.59);a.push([R,C,Math.min(3.35,A.L*.44)])}if(E.genre==="halle")for(let R=0;R<=E.travees;R++){let C=R*A.L/E.travees;A.boite(n,C-.035,3.03,C+.035,3.16,.23,.68,Jr);for(let F of[-.118,.103])A.boite(n,C+F,2.64,C+F+.017,3.02,.658,.678,Jr);A.boite(n,C-.14,2.58,C+.14,2.66,.47,.77,Jr),A.boite(n,C-.18,3,C+.18,3.09,.43,.81,Jr),u(A.p(C,2.83,.72),1.98,Ai);let[L,T,N]=A.p(C,2.83,.72);a.push([L,N,2.62,T])}}}for(let v of i.poses)v.piece==="lampadaire-ancien"&&(u([v.x,v.y+3.75,v.z],2.08,Ai),a.push([v.x,v.z,5.2]));let b=new Tt,p=new Ze(n.geometrie(),new nt({vertexColors:!0,side:lt}));p.name="fete",p.receiveShadow=!0;let m=new tt;for(let[v,y,S]of[["position",r,3],["teinte",s,3],["rayon",o,1]])m.setAttribute(v,new Ke(y,S));let x=new cn(m,new Pt({transparent:!0,blending:Fr,depthWrite:!1,vertexShader:`attribute vec3 teinte; attribute float rayon; varying vec3 ton;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        float px=rayon*418.*projectionMatrix[1][1]/max(.1,-v.z);
        gl_PointSize=clamp(px,3.,234.);
        ton=teinte*min(1.,px*.26)*(1.-smoothstep(68.,155.,-v.z));
      }`,fragmentShader:`varying vec3 ton;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float d=length(p);
        float a=1.-smoothstep(.085,.18,d);
        vec3 c=ton*(.68*exp(-5.*d)+1.55*a)+vec3(.39)*a;
        gl_FragColor=vec4(c,1.-smoothstep(.65,1.,d));
      }`}));return x.name="lueurs",b.add(p,x),{groupe:b,foyers:a}}xt();function Fg(i,e,t){let n=new fn,r=br(t),s=[0,1,0],o=[0,0,1,1];function a(c,l,u,h){let d=l[0]-c[0],f=l[2]-c[2],g=Math.hypot(d,f)||1,b=f/g,p=-d/g,m=(S,_,w)=>[S[0]+b*_,S[1]+w,S[2]+p*_],x=[64,53,52];n.quad(m(c,-u,0),m(c,u,0),m(l,h,0),m(l,-h,0),s,o,x);let v=g<.33*(l[1]-c[1])?[f/g,0,-d/g]:[0,1,0],y=(S,_)=>[S[0]-v[2]*_,S[1]+v[1]*_,S[2]+v[0]*_];if(n.quad(y(c,-u),y(l,-h),y(l,h),y(c,u),[b,0,p],o,x),g>.83*(l[1]-c[1])&&u>.022){let S=y(c,u*.84),_=y(l,h*.9);n.quad(m(S,-u,0),m(S,u,.03),m(_,h,.026),m(_,-h,0),s,o,[215,226,239])}}for(let[c,l,u]of i.d.arbres){if(i.dansBatiment(c,l))continue;let h=i.hauteur(c,l)-.06,d=Math.hypot(c-22,l)<(e?125:208),f=d?e?8:13:5,g=b=>[c+u*b*.021,h+u*b,l-u*b*.012];a(g(0),g(.48),u*.021,u*.012),a(g(.48),g(.96),u*.012,.025);for(let b=0;b<f;b++){let p=b*2.4+r()*.71,m=.29+b*.48/f,x=u*(.24+r()*.13)*(1-.55*m),v=g(m),y=(w,M,E,D)=>[w[0]+E*Math.cos(M),w[1]+D,w[2]+E*Math.sin(M)],S=y(v,p,x*.61,u*(.05+r()*.093)),_=y(S,p+.5-r(),x*.51,u*(.067+r()*.137));if(a(v,S,u*.009,u*.005),a(S,_,u*.005,.017),!!d)for(let w of[-1,1]){let M=p+w*(.53+r()*.91),E=y(S,M,x*.49,u*(.08+r()*.12));a(S,E,.044,.014),e||(a(E,y(E,M+.56,x*.28,u*.1),.019,.005),a(E,y(E,M-.62,x*.23,u*.079),.016,.005),a(_,y(_,M,x*.34,u*(.03+r()*.11)),.021,.006))}}}return new Ze(n.geometrie(),new nt({vertexColors:!0,side:lt}))}function Bg(i,e,t,n){let r=br(e),s=[],o=[];for(let l=0;l<(i?1500:5100);l++)s.push(r()*44,r()*24,r()*44),o.push(r(),r(),0);for(let l of n){if(r()>.49||Math.hypot(l[0],l[2])>184)continue;let u=i?6:14;for(let h=0;h<u;h++)s.push(...l),o.push((h+r()*.5)/u,r(),1)}let a=new tt;a.setAttribute("position",new Ke(s,3)),a.setAttribute("etat",new Ke(o,3));let c=new cn(a,new Pt({uniforms:{temps:t},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 etat; uniform float temps; varying float alpha; varying float fumee;
      void main(){
        fumee=etat.z;
        vec3 p=position;
        float diametre;
        if(fumee>.5){
          float t=fract(etat.x+temps*.127);
          p+=vec3(.29*sin(t*12.+etat.y)+t*t*3.2,t*4.4,t*.54+sin(t*16.)*.14);
          alpha=.195*(1.-t)*smoothstep(.0,.115,t);
          diametre=.32+2.18*t;
        }else{
          float age=temps*(.58+etat.y*.51);
          p+=vec3(.24*age+.29*sin(age*1.72+position.z),-age,.13*age+.23*cos(age+position.x));
          vec3 boite=vec3(44.,24.,44.);
          p=cameraPosition+mod(p-cameraPosition+.5*boite,boite)-.5*boite;
          vec3 d=abs(p-cameraPosition)/boite;
          alpha=(.52+.46*etat.x)*(1.-smoothstep(.39,.5,max(max(d.x,d.z),d.y)));
          diametre=.018+.035*etat.x;
        }
        vec4 oeil=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*oeil;
        float taille=diametre*405.*projectionMatrix[1][1]/max(.1,-oeil.z);
        gl_PointSize=clamp(taille,1.3,fumee>.5?170.:13.);
        alpha*=min(1.,taille*.94)*smoothstep(.37,1.8,-oeil.z);
      }`,fragmentShader:`
      varying float alpha; varying float fumee;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float coeur=mix(.29,.04,fumee);
        float densite=1.-smoothstep(coeur,1.,d);
        gl_FragColor=vec4(mix(vec3(.92,.96,1.),vec3(.76,.78,.87),fumee),alpha*densite);
      }`}));return c.frustumCulled=!1,c}function Og(i,e){let n=new Float32Array(576),r=[];for(let h=0;h<95;h++){let d=2*h;r.push(d,d+1,d+2,d+1,d+2,d+3)}let s=new tt,o=new $e(n,3).setUsage(vi);s.setAttribute("position",o),s.setIndex(r),s.setDrawRange(0,0);let a=new Ze(s,new $t({color:1582137,transparent:!0,opacity:.43,side:lt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));a.material.forceSinglePass=!0,a.frustumCulled=!1,a.visible=!1,i.add(a);let c=0,l=1/0,u=1/0;return(h,d,f)=>{let g=Math.cos(f),b=Math.sin(f),p=h-.45*b,m=d+.45*g,x=Math.hypot(p-l,m-u);if(x<.16)return;x>2&&(c=0),n.copyWithin(6,0,n.length-6);let v=e.hauteur(p,m)+.009;o.setXYZ(0,p-.036*g,v,m-.036*b),o.setXYZ(1,p+.036*g,v,m+.036*b),c=Math.min(96,c+1),o.needsUpdate=!0,s.setDrawRange(0,6*(c-1)),a.visible=c>=2,l=p,u=m}}var bn={soleil:11980287,force:.74,dessus:11848447,dessous:9668515,diffus:.62,ambiance:.37,exposition:1.04,brume:6782115,pres:21,loin:242,ciel:[.071,.153,.391]},Vg={noms:{"lampadaire-ancien":!0},lumiere:`if (vColor.r>.22 && vColor.g>.11 && vColor.b<vColor.r*.76)
    totalEmissiveRadiance+=vec3(2.1,1.15,.42);`};function ES(i,e,t){let n=t?512:1024,r=i.d.demi,s=document.createElement("canvas");s.width=s.height=n;let o=s.getContext("2d");o.fillStyle="black",o.fillRect(0,0,n,n),o.translate(n/2,n/2),o.scale(n/(2*r),n/(2*r)),o.lineJoin="round";function a(u,h){o.beginPath(),o.moveTo(u[0],u[1]);for(let d=2;d<u.length;d+=2)o.lineTo(u[d],u[d+1]);o.closePath();for(let[d,f]of[[.33,1.9],[.62,1.15],[1,.59]])o.lineWidth=h*f,o.strokeStyle="rgba(255,0,0,"+d+")",o.stroke()}for(let u of i.d.eau)a(u,2.52);for(let u of i.d.batiments)a(u.p,2.2);o.globalCompositeOperation="lighter";let c=i.d.batiments.find(u=>u.id==="batiment.15896632")?.p;if(c){o.beginPath(),o.moveTo(c[0],c[1]);for(let u=2;u<c.length;u+=2)o.lineTo(c[u],c[u+1]);o.closePath(),o.strokeStyle="#000040",o.lineWidth=5,o.stroke()}for(let[u,h,d,f]of e){let g=o.createRadialGradient(u,h,0,u,h,d),b=f!==void 0;g.addColorStop(0,b?"#0000bf":"#00ff00"),g.addColorStop(.47,b?"#000040":"#005900"),g.addColorStop(1,"#000000"),o.fillStyle=g,o.fillRect(u-d,h-d,d*2,d*2)}let l=new Ut(s);return l.flipY=!1,l.generateMipmaps=!1,l.minFilter=dt,l}function TS(i,e){let t=document.createElement("canvas"),n=e?5:11;t.width=116*n,t.height=76*n;let r=t.getContext("2d");r.scale(n,n),r.translate(-10,22),r.lineJoin=r.lineCap="round",r.fillStyle="black",r.fillRect(10,-22,116,76);let s=(c,l,u,h=!1)=>{r.beginPath(),r.moveTo(c[0],c[1]);for(let d=2;d<c.length;d+=2)r.lineTo(c[d],c[d+1]);h&&r.closePath(),r.lineWidth=l,r.strokeStyle=u,r.stroke()},o=(c,l)=>{for(let u=10;u>0;u--)s(c,l*(.43+.146*u),"rgba(255,0,0,.19)",!0)};for(let c of i.d.eau)o(c,2.52);for(let c of i.d.batiments)c.p[0]<-30||c.p[0]>165||c.p[1]<-62||c.p[1]>94||o(c.p,2.2);r.globalCompositeOperation="lighter";for(let[c,l,u,h]of[[37,38.7,51,31.9],[53,31.1,61,27.2],[76,12.3,96,-1.5],[88,15.8,94.7,9.3],[90.6,18.3,97.3,23],[48,10.9,54,7.3],[38,6,46.6,11],[50,-6.8,54.4,-3.7],[54.4,-3.7,57,-1.6],[45,1.5,49.5,-6.4],[55,-4,52,4.2]]){let d=u-c,f=h-l,g=Math.hypot(d,f),b=Math.atan2(f,d);for(let p=0;p<g/.61;p++){let m=p*.61,x=(p%2?.1:-.1)+.14*Math.sin(m*1.12);r.beginPath(),r.ellipse(c+(m*d-x*f)/g,l+(m*f+x*d)/g,.147,.061,b+(p%2?.13:-.13),0,2*Math.PI),r.fillStyle="#00c600",r.fill()}}for(let c of[-.74,.74])s([23,36+c,31,34+c,42,29.9+c,55,23.72+c,65,18.8+c,74,14+c,83,8+c,94,.22+c,106,-9.6+c],.157,"#006f00"),s([80+c,15,85+c,19,91+c,23,99+c,28],.14,"#005900");let a=new Ut(t);return a.flipY=!1,a}function zg(i,e,t){let n=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-noel-"+e,i.onBeforeCompile=(s,o)=>{n.call(i,s,o),t(s)}}function Hg(i,e,t,n,r,s,o){let a={value:0},{groupe:c,foyers:l}=Ug(i,r,s),u=new De(0),h=ES(i,l,r),d=(l.find(m=>m[3]!==void 0)?.[3]??0).toFixed(3);n.garder(h);let f=TS(i,r);n.garder(f);let g=(2*i.d.demi).toFixed(2);e.add(c,Fg(i,r,s),Bg(r,s,a,o));let b=new Set,p=(m,x)=>{b.has(m)||(b.add(m),zg(m,x,v=>{let y=x==="sol"||x==="jardin";r||(v.uniforms.eclatNoel={value:u},v.fragmentShader=`uniform vec3 eclatNoel;
`+v.fragmentShader),v.uniforms.depot={value:h},y&&(v.uniforms.neigeQuai={value:f}),v.vertexShader=`varying vec4 vHiver;
`+v.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vHiver=vec4(transformed,normal.y);`),v.fragmentShader=(y?"uniform sampler2D neigeQuai; ":"")+`varying vec4 vHiver; uniform sampler2D depot;
`+v.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec3 champs=texture2D(depot,vHiver.xz/${g}+.5).rgb;
          // Sur les parois verticales la charge vaut toujours z\xE9ro.
          float plaque=${r&&x==="appui"?"vHiver.w<=.81 ? 0. :":""}sin(vHiver.x*1.52+sin(vHiver.z*2.7))*.1+sin(dot(vHiver.xz,vec2(4.1,3.8)))*.07;
          ${y?`
            vec2 uvQuai=(vHiver.xz-vec2(10.,-22.))/vec2(116.,76.);
            vec2 presBord=abs(uvQuai-.5);
            float ici=1.-smoothstep(.44,.499,max(presBord.x,presBord.y));
            vec2 dessin=texture2D(neigeQuai,uvQuai).rg;
            champs.r=mix(champs.r,dessin.r,ici);
            float pas=dessin.g*ici;`:""}
          float charge=${x==="sol"?"smoothstep(.25,.68,champs.r+plaque*.46+.31*(vN-.44))":x==="fete"?"0.":x==="jardin"?".96+.036*(vN-.5)":x==="toit"?"smoothstep(.28,.57,vHiver.w+plaque*.21)":"smoothstep(.81,.98,vHiver.w)"};
          ${x==="sol"?"diffuseColor.rgb*=.57; roughnessFactor=.22+vN*.24;":""}
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.96)*(.985+plaque*.07),.96*charge);
          roughnessFactor=mix(roughnessFactor,.88,charge);
          ${y?"diffuseColor.rgb*=1.-pas*(.28+.37*charge); roughnessFactor*=1.-pas*.31;":""}`).replace("#include <opaque_fragment>",`
          ${x==="appui"?`
            // Rectangle des six devantures dans l\u2019atlas de menuiserie.
            if(vMapUv.x<.75 && vMapUv.y>.15625 && vMapUv.y<.46875){
              vec2 baie=fract(vec2(vMapUv.x*4.,vMapUv.y*6.4));
              float vitrine=smoothstep(.03,.13,min(min(baie.x,1.-baie.x),min(baie.y,1.-baie.y)));
              outgoingLight+=vec3(1.33,.68,.26)*diffuseColor.rgb*vitrine*(.71+.27*sin(floor(vMapUv.x*4.)*12.7+vHiver.y*.48))*(1.-vMur.a);
            }`:""}
          ${x==="toit"?`
            // Le ciel \xE9claire les pentes \xE0 l\u2019ombre. Le d\xE9p\xF4t laisse appara\xEEtre
            // une partie de la surface au vent, pr\xE8s des fa\xEEtages.
            float souffle=sin(.59*vHiver.x+.9*sin(vHiver.z*.75))+sin(.43*vHiver.z+.27*vHiver.x);
            outgoingLight+=vec3(.092,.119,.155)*charge*(.91+.113*souffle);`:""}
          ${x==="fete"?`
            // Fibres et joints sur les planches des chalets, dans le sens du fil.
            if(vHiver.z<12. && vHiver.x<59. && vColor.r>vColor.g*2.5 && vColor.g>vColor.b*2.){
              float u=vHiver.x+.53*vHiver.z, y=vHiver.y;
              float bois=sin(187.*y+1.6*sin(3.*u+7.*y)+sin(9.*u));
              outgoingLight*=.86+.13*bois*(1.-smoothstep(.004,.023,fwidth(y)));
            }`:""}
          float diffusion=1.-smoothstep(3.3,8.2,vHiver.y);
          // En l\xE9g\xE8re, ignorer le calcul des appliques hors du march\xE9.
          float lampe=0.;
          ${r?"if (champs.b>0.) {":""}
            // Les lampes de la halle sont \xE0 la m\xEAme cote. Leur lumi\xE8re
            // d\xE9cro\xEEt aussi en hauteur, sans voile orange sur les volets.
            float dy=vHiver.y-${d};
            float halo=max(0.,(champs.b-.251)*1.336);
            lampe=halo*(.48+.52*halo)/(1.+dy*dy*(dy>0. ? 1.24 : .39));
            ${x==="appui"?`
              float marche=smoothstep(.04,.24,champs.b);
              diffusion*=1.-.91*marche;
              vec3 cielFroid=vec3(.029,.083,.204)*diffuseColor.rgb+vec3(.001,.003,.010);
              outgoingLight+=marche*cielFroid*(1.-lampe);
              // Sur les lames bordeaux, att\xE9nuer la r\xE9flexion bleue du ciel.
              // La brique, plus riche en ocre, reste hors du masque.
              if(vColor.r>vColor.g*2.15 && vColor.b>vColor.g*.85 && vColor.r>vColor.b*1.95){
                outgoingLight.b*=1.-.49*marche;
                outgoingLight.r+=marche*.036*vColor.r;
              }`:""}
          ${r?"}":""}
          ${x==="fete"?"if(vHiver.x<59. && vHiver.z<12.) diffusion*=.47+.36*smoothstep(3.55,3.8,vHiver.y);":""}
          outgoingLight+=(diffuseColor.rgb+.048)*vec3(1.17,.49,.136)*champs.g*diffusion;
          outgoingLight+=(diffuseColor.rgb+.012)*vec3(2.35,1.27,.52)*lampe;
          ${r?"":`if(eclatNoel.r>0.){
            vec3 haut=(viewMatrix*vec4(.35,.91,-.22,0.)).xyz;
            outgoingLight+=eclatNoel*(diffuseColor.rgb+.043)*(.18+.82*max(0.,dot(normal,haut)));
          }`}
          #include <opaque_fragment>`)}))};for(let m of[t.tuile,t.ardoise,t.toitLointain])p(m,"toit");for(let[m,x]of Object.entries(t.sols))m!=="eau"&&p(x,["herbe","prairie","sousbois"].includes(m)?"jardin":"sol");return e.traverse(m=>{!(m instanceof Ze)||m instanceof Jt||(m.name==="fete"&&p(m.material,"fete"),m.geometry.attributes.retrait&&p(m.material,"appui"),m.parent?.name==="paysage"&&m.material.side===lt&&m.material.vertexColors&&p(m.material,"quai"))}),p(t.pierre,"pierre"),p(t.uni,"ferrure"),zg(t.sols.eau,"eau",m=>{m.uniforms.hiverTemps=a,m.fragmentShader=`uniform float hiverTemps;
`+m.fragmentShader.replace("vec2 p=vEau.xz;","vec2 p=vEau.xz+vec2(.055,-.032)*hiverTemps;").replace("vec3(.19,.254,.32)","vec3(.043,.079,.165)").replace("vec3 maison=texture2D(uQuais,hit.xy,-.9).rgb;",`
        vec3 maison=texture2D(uQuais,hit.xy,-.9).rgb*vec3(.22,.29,.45);
        float halo=pow(max(0.,cos(hit.x*59.+.4*ride)),14.);
        maison+=vec3(1.2,.49,.114)*halo*(1.-smoothstep(14.,55.,hit.z));`)}),{temps:a,eclat:u,trace:Og(e,i),promeneurs:Lg(i,e,r)}}xt();function kg(i,e,t,n){let r=e.sols.eau,s=new qn,o=new Rt,a=new Kt(1024,576,{depthBuffer:!0});t.garder(a);let c=new qe,l=new Y,u=new Y,h={value:0},d=r.onBeforeCompile;r.customProgramCacheKey=()=>"lauch-miroir",r.onBeforeCompile=(b,p)=>{d.call(r,b,p),b.uniforms.uMiroir={value:a.texture},b.uniforms.uProjection={value:c},b.uniforms.uProche=h,b.fragmentShader=`uniform sampler2D uMiroir;
      uniform mat4 uProjection;
      uniform float uProche;
    `+b.fragmentShader.replace("#include <opaque_fragment>",`
      if(uProche>0.){
        vec4 clip=uProjection*vec4(vEau,1.);
        vec2 uv=clip.xy/clip.w*.5+.5;
        float dedans=smoothstep(.0,.04,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
        uv+=vec2(.0023*ride,(.004*ride+.0065*vague+.002*souffle))*loin;
        vec3 vitre=texture2D(uMiroir,clamp(uv,.001,.999)).rgb;
        outgoingLight=mix(outgoingLight,vec3(.007,.012,.014)+vitre*fresnel,uProche*dedans);
      }
      #include <opaque_fragment>`)};let f=n?.clone(!1);f&&s.add(f),s.fog=i.fog,s.background=i.fog?.color??new De(10268360),s.environment=i.environment,s.environmentIntensity=i.environmentIntensity;let g=new Y;return i.traverse(b=>{if(b instanceof Dr||b instanceof gi){let y=b.clone();y.castShadow=!1,s.add(y),y instanceof gi&&y.position.set(-.3,.8,.42)}if(b instanceof cn&&b.name==="lueurs"&&s.add(new cn(b.geometry,b.material)),!(b instanceof Ze)||b instanceof Jt)return;if(b.material===r){b.onBeforeRender=(y,S,_)=>{if(!(_ instanceof Rt))return;let{x:w,y:M,z:E}=_.position,D=Math.min(Math.hypot(w-86,E+3),Math.hypot(w-23,E-27),Math.hypot(w+123,E-74));if(h.value=1-pn.smoothstep(D,48,70),!h.value)return;let P=w<0?.78:.58+.19*Math.min(1,Math.max(0,(67-w)/25));o.position.set(w,2*P-M,E),f?.position.copy(o.position),_.getWorldDirection(l),l.y*=-1,u.set(0,1,0).applyQuaternion(_.quaternion),o.up.set(-u.x,u.y,-u.z),o.lookAt(l.add(o.position)),o.projectionMatrix.copy(_.projectionMatrix),o.updateMatrixWorld(),c.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),s.environment=i.environment;let U=y.getRenderTarget(),A=y.info.autoReset;try{y.info.autoReset=!1,y.setRenderTarget(a),y.render(s,o)}finally{y.setRenderTarget(U),y.info.autoReset=A}};return}let p=b.parent?.name==="paysage"&&(b.material===e.pierre||b.material.side===lt),m=b.name==="fete";if(!p&&!m&&!b.geometry.attributes.retrait&&b.material!==e.tuile&&b.material!==e.crepi)return;b.geometry.boundingBox||b.geometry.computeBoundingBox();let x=b.geometry.boundingBox;if(!p&&!m&&[[86,-3],[23,27],[-123,74]].every(([y,S])=>x.distanceToPoint(g.set(y,6,S))>49))return;let v=new Ze(b.geometry,b.material);v.onBeforeRender=b.onBeforeRender,s.add(v)}),s}var ad=[[13,[107.8,3.87,-18.8,230,3,42],[102.8,3.32,-15,234,3.6,43],[99.3,2.38,-12.7,237,5.6,47],[96.6,2.07,-10.9,239,6.2,49]],[18,[96,1.26,-9.6,238,5.6,51],[93,1.04,-7,235,5,51],[90,2.23,-4,227,4,50],[86.6,3.8,-1.7,224,2,47]],[27,[44.8,4.52,.62,49,2.7,48],[47.2,4.24,.86,37,2,45],[51.6,4.12,1.81,10,1.8,43],[54.5,4.18,2.42,-4,2,44]],[39,[68.4,4.1,8.8,87,3.5,47],[69.8,4.22,9.3,90,4.1,46],[72.8,5.9,11.3,103,4.9,46],[74.6,6.25,11.92,111,2.8,44]],[49,[54.1,6.3,17.2,165,5,50],[51,10.6,14,160,-8,54],[42,15.2,13,116,-16,56],[39,15,16,101,-14,57]],[54,[43,4.14,19,80,4,58],[42.2,4.52,18.3,78,4.4,58],[41.45,4.91,17.85,75.2,5,59],[41.4,5,17.8,75,5,59]]],wS=[...ad.slice(0,4),[49,[54.1,6.3,17.2,91,9,59],[51,10.6,14,77,11,57],[42,15.2,13,66,8,55],[39,15,16,63,7,54]],[54,[43,4.14,19,73,3,57],[42.2,4.34,18.3,71,3.8,56],[41.45,4.52,17.85,69,4,56],[41.4,4.6,17.8,68,4,56]]];function cd(i,e=!1){let t=Number.isFinite(i)?Math.max(0,Math.min(54,i)):0,n=0;for(let[r,s,o,a,c]of e?wS:ad){if(t<r||r===54){let l=(t-n)/(r-n),u=1-l;return s.map((h,d)=>u*u*u*h+3*l*u*u*o[d]+3*l*l*u*a[d]+l*l*l*c[d])}n=r}return ad[0][1]}var ro=42,uR=ro-12,hR=ro-4;var xa=(i,e,t)=>Math.min(t,Math.max(e,i)),tu=i=>i*i*(3-2*i);function nu(i,e){let t=e<.88,n;if(i<8)n=cd(1+i*1.35),t&&(n[3]-=3,n[4]+=2,n[5]+=29);else if(i<14)n=cd(18.6+(i-8)*1.22),t&&(n[3]-=14,n[4]-=.8,n[5]+=16);else if(i<23){let s=tu((i-14)/9);n=[54-10*s,9.5-(t?4.85:5.35)*s,16+(t?2.5:3)*s,(t?80:87)-(t?15:18)*s,-9+(t?19:21)*s,t?79:55+6*s]}else{let s=tu(xa((i-23)/14.5,0,1)),o=Math.sin(Math.PI*s);n=t?[44+7*s,4.65+15*s,18.5-2*s+o,65-3*s,10-4*s+2*o,79-5*s]:[44+7*s,4.15+15*s,19-2*s+o,69-6*s,12-5*s+o,61-3*s]}let r=tu(xa((i-20)/5,0,1))*(1-tu(xa((i-26.7)/3.4,0,1)));return n[4]+=(t?2:8)*r,n}function Gg(i){let e=Math.max(0,i-36.5);return i-.34*(e-1+Math.exp(-e))}function Wg(i,e,t,n){return{x:e,z:t,y:i.hauteur(e,t),cap:n,v:0,braquage:0,penche:0,tangage:0,distance:0,pedalier:0,contact:0,bord:!1,issue:0,attente:0,ax:e,az:t,repos:0,arret:0,sortie:null}}var ii=(i,e,t)=>Math.min(t,Math.max(e,i));var AS=[[.6,.3],[0,.36],[-.52,.28]],RS=[[0,.3]];function CS(i,e,t,n,r){let s=(o,a,c,l,u,h)=>(c-o)*(h-a)-(l-a)*(u-o);return s(i,e,t,n,r[0],r[1])*s(i,e,t,n,r[2],r[3])<0&&s(r[0],r[1],r[2],r[3],i,e)*s(r[0],r[1],r[2],r[3],t,n)<0}function ld(i,e,t,n,r){for(let[s,o]of[[e,t],[n,r]])if(i.voisinage(s,o)?.s.some(c=>CS(e,t,n,r,i.segments[c])))return!0;return!1}function Xg(i,e,t,n=e.sortie===null?AS:RS){let r=0,s=e.cap,o=e.x,a=e.z;for(let u=0;u<4;u++){let h=!1;for(let[g,b]of n){let p=e.x+Math.sin(e.cap)*g,m=e.z-Math.cos(e.cap)*g,x=i.voisinage(p,m);if(!x)continue;let v=0,y=0,S=0,_=(w,M,E,D)=>{let P=D-E;P>S&&E>1e-6&&(S=P,v=w/E,y=M/E)};for(let w of x.s){let M=i.segments[w],E=M[2]-M[0],D=M[3]-M[1],P=ii(((p-M[0])*E+(m-M[1])*D)/(E*E+D*D||1),0,1),U=p-M[0]-E*P,A=m-M[1]-D*P;_(U,A,Math.hypot(U,A),b)}for(let w of x.r){let M=i.ronds[w];_(p-M[0],m-M[1],Math.hypot(p-M[0],m-M[1]),M[2]+b)}if(S>0){h=!0;let w=Math.min(S,.12)+1e-4;e.x+=v*w,e.z+=y*w;let M=v*Math.sin(e.cap)-y*Math.cos(e.cap),E=v*Math.cos(e.cap)+y*Math.sin(e.cap);g!==0&&(e.cap+=ii(E*w*Math.sign(g)/.9,-.06,.06)),g>0?r=Math.max(r,Math.max(0,-M)):r=Math.max(r,.05)}}let d=i.d.jouable,f=Math.hypot(e.x,e.z);if(f>d){e.x*=d/f,e.z*=d/f,e.bord=!0;let g=(e.x*Math.sin(e.cap)-e.z*Math.cos(e.cap))/d;r=Math.max(r,Math.max(0,g)),h=!0}if(!h)break}e.sortie!==null&&(e.cap=s);let c=Math.hypot(e.x-o,e.z-a),l=9.6*t;return c>l&&(e.x=o+(e.x-o)*l/c,e.z=a+(e.z-a)*l/c),r}var jg=.25;function PS(i){let e=i.length,t=[[i[0][0],i[0][1],0,0]],n=0;for(let o=0;o<e;o++){let[a,c,l,u]=[-1,0,1,2].map(g=>i[(o+g+e)%e]),h=Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])*20),d=c[0],f=c[1];for(let g=1;g<=h;g++){let b=g/h,p=v=>.5*(2*c[v]+(l[v]-a[v])*b+(2*a[v]-5*c[v]+4*l[v]-u[v])*b*b+(3*c[v]-a[v]-3*l[v]+u[v])*b*b*b),m=p(0),x=p(1);n+=Math.hypot(m-d,x-f),d=m,f=x,t.push([m,x,(o+(b>.5?1:0))%e,n])}}let r=Math.round(n/jg),s=[];for(let o=0,a=0;o<r;o++){for(;t[a][3]<o*n/r;)a++;let[c,l,u]=t[a];s.push([c,l,u])}return s}var $g=2*Math.PI,IS=i=>i-$g*Math.round(i/$g);function Yg(i,e,t){let n=PS(i),r=f=>n[(Math.floor(f)%n.length+n.length)%n.length],s=0,o=0,a=0,c=f=>Math.hypot(n[f][0]-e.x,n[f][1]-e.z),l=n.map((f,g)=>g).filter(f=>f%4===0).sort((f,g)=>c(f)-c(g)).find(f=>t(n[f][0],n[f][1])),u=l===void 0;s=l??0;let h=(f,g)=>Math.atan2(f-e.x,e.z-g);if(u){[e.x,e.z]=n[0];let[f,g]=i[0][2]??r(20);e.cap=h(f,g)}let d=u;return{saut:u,avancer(f,g){let b=ii(f,0,.1);o=Math.min(1.7,o+1.1*b);let p=r(s);if(d){s=(s+o*b/jg)%n.length;let _=r(s),w=r(s+1),M=s%1;e.x=_[0]+(w[0]-_[0])*M,e.z=_[1]+(w[1]-_[1])*M,p=_}else{let _=p[0]-e.x,w=p[1]-e.z,M=Math.hypot(_,w),E=M<=o*b?1:o*b/M;e.x+=_*E,e.z+=w*E,d=E===1}let m=i[p[2]][2],x=r(s+20),[v,y]=m??x,S=IS(h(v,y)-e.cap);return a+=ii(ii(S*.9,-.55,.55)-a,-.7*b,.7*b),e.cap+=a*b,g+((m?.[2]??.07)-g)*(1-Math.exp(-b/1.4))}}}var LS=[[0,.4]],DS={x:36,z:-14,cap:120*Math.PI/180,pente:.09,cx:70,cz:0,rayon:68,etapes:[[36,-14],[43,-9.5,[56,-10,.06]],[50,-4.5,[60,-6,.12]],[57,1],[64,6.5],[70,8.6,[92,-20,.1]],[78,12,[96,-14,.08]],[86,7.5],[92.5,2,[78,-14,.1]],[100.5,-4],[108,-9.5,[104,-30,.08]],[114.5,-14,[96,2,.06]],[113.5,-10],[107,-5],[99.8,.3],[94.5,6],[87,13],[78,15.5,[50,24,.1]],[68,9,[46,24,.12]],[57,5,[40,26,.1]],[46,7,[50,-10,.1]],[36,6,[52,-10,.12]],[27,-2,[48,-12,.1]],[26,-14,[44,-12,.1]],[30,-18]]};function ud(i,e=DS){let{cx:t,cz:n,rayon:r}=e,s=Wg(i,e.x,e.z,e.cap),o=e.pente,a=0,c;function l(h,d){let f=Math.hypot(h-s.x,d-s.z),g=Math.ceil(f*20);if(f>25)return!1;for(let b=1;b<=g;b++){let p=s.x+(h-s.x)*b/g,m=s.z+(d-s.z)*b/g,x=i.sol(p,m);if(i.degagement(p,m)<.3999||i.dansBatiment(p,m)||x==="bati"||x==="eau")return!1}return!ld(i,s.x,s.z,h,d)}function u(h,d,f){let g=Math.hypot(h,d);if(!g){a=0;return}let b=ii(f,0,.1),p=Math.ceil(b*120),m=Math.sin(s.cap),x=Math.cos(s.cap);for(let v=0;v<p;v++){a=g>=.95?a+b/p:0;let y=(2.2+ii((a-2)/2,0,1))*b/p/Math.max(1,g),S=(m*h+x*d)*y,_=(m*d-x*h)*y,{x:w,z:M}=s,E=w-t,D=M-n,P=Math.hypot(E,D);if(P>r-5){let A=Math.max(0,S*E+_*D)/(P*P)*ii(1-(r-P)/5,0,1);S-=A*E,_-=A*D}s.x+=S,s.z+=_,Xg(i,s,b/p,LS);let U=i.sol(s.x,s.z);(Math.hypot(s.x-t,s.z-n)>r||i.degagement(s.x,s.z)<.3999||i.dansBatiment(s.x,s.z)||U==="bati"||U==="eau"||ld(i,w,M,s.x,s.z))&&(s.x=w,s.z=M)}s.y=i.hauteur(s.x,s.z)}return{avancer:u,guider(){return a=0,c=Yg(e.etapes,s,l),s.y=i.hauteur(s.x,s.z),c.saut},suivre(h){o=c.avancer(h,o),s.y=i.hauteur(s.x,s.z)},regarder(h,d){s.cap+=h,o=ii(o-d,-.85,.82)},vue(h){return[s.x,s.y+1.65,s.z,s.cap*180/Math.PI,o*180/Math.PI,h<.88?78:63]}}}xt();xt();var Yt=[1,.54,.12],In=[1,.88,.64],so=[1,.1,.23],va=[.13,.53,1],hd=[.1,.98,.61],fd=[Yt,so,hd,va,In],dd=[[23,0,63,38,Yt,"ann\xE9e"],[28.25,-35,57,29,so,"astre"],[28.84,34,54,30,hd,"cercle"],[29.47,0,58,33,In,"\xE9ventail"],[30.18,0,66,54,Yt,"saule"],[30.94,-47,53,28,va,"palmier"],[31.36,46,54,30,so,"palmier"],[31.86,-22,67,32,hd,"cr\xE9pitement"],[32.28,24,65,33,Yt,"cercle"],[32.67,0,61,31,va,"\xE9ventail"],[33.09,-42,54,33,so,"astre"],[33.45,43,58,33,In,"cr\xE9pitement"],[33.83,0,71,40,Yt,"astre"],[36.5,0,64,48,In,"salve"]],pd=.55,Yi=1.36;var iu=pn.smoothstep,qg=[[0,23],[4,12],[13,4],[25,0],[39,0],[51,5],[59,14],[61,25],[57,36],[48,47],[15,77],[5,89],[1,100],[63,100]],NS=[[31,0],[43,2],[53,10],[59,23],[62,40],[62,60],[59,77],[53,90],[43,98],[31,100],[19,98],[9,90],[3,77],[0,60],[0,40],[3,23],[9,10],[19,2],[31,0]],US=[[0,12],[1,0],[63,0],[39,40],[27,66],[21,84],[18,100]],oo=br(2027),FS=[qg,NS,qg,US].map(i=>{let e=[],t=0;for(let n=1;n<i.length;n++){let[r,s]=i[n-1],o=i[n][0]-r,a=i[n][1]-s,c=Math.hypot(o,a);for(;t<c;t+=1.55){let l=oo()*Math.PI*2,u=.14+.46*oo(),h=e.length%4===0?.083:.026;e.push({x:(r+o*t/c-31)/100+h*(oo()-.5),y:.5-(s+a*t/c)/100+h*(oo()-.5),dx:u*Math.cos(l),dy:u*Math.sin(l),phase:oo()*6.28,k:oo()})}t-=c}return e});function Zg(i,e,t,n){if(t<-Yi||t>6.5)return;let[r,s,o,a,c,l]=nu(e,n),u=new wn(c*Math.PI/180,-a*Math.PI/180,0,"YXZ"),h=119,d=2*h*Math.tan(l*Math.PI/360),f=d*Math.min(.278,.238*n),g=.187*d,b=new Y;function p(x,v,y,S,_){b.set(x*f,g+v*f,-h).applyEuler(u),i(b.x+r,b.y+s,b.z+o,y,S*f,_)}let m=((3-s-h*Math.sin(u.x))/Math.cos(u.x)-g)/f;for(let[x,v]of FS.entries()){let y=(x-1.5)*.86;if(t<.46)for(let S=0;S<52;S++){let _=1+(t-S*.008)/Yi;_<0||_>1||p(y*(.12+.88*_),m*(1-_)*(1-.45*_),S?Yt:In,S?.036:.105,1.3*(1-S/52))}if(!(t<0)){p(y,0,Yt,.84,.42*(1-iu(t,0,.65)));for(let[S,_]of v.entries()){let w=t-3.68-.68*_.k,E=(.73+.26*Math.sin(t*(4+_.k*5)+_.phase))*(1-iu(w,.61,1.68+.34*_.k))*iu(t,0,.17);if(E<.004)continue;let D=t<2||w>0?7:1;for(let P=0;P<D;P++){let U=P*(w>0?.012:.036),A=t-U;if(A<0)break;let R=iu(A,.11,1.45+.54*_.k),C=4.4*A*Math.exp(-2*A)*(1-R),L=Math.max(0,w-U),T=y+_.dx*C+_.x*R+L*(.063+_.dx*.19),N=_.dy*C+_.y*R+.14*C-L*L*(.16+.048*_.k)*d/f,F=S%4||L>0?Yt:In;P?(C>.015||L>.04)&&p(T,N,Yt,.038,.42*E*(1-P/D)):(p(T,N,F,.056+.031*_.k,1.6*E),S%3===0&&p(T,N,Yt,.173,.25*E))}}}}}var ru=2*Math.PI,Vn=pn.smoothstep;function Kg(i,e,t){let n=new tt,r=4e4,s=new sr(new Float32Array(r*7),7).setUsage(vi);n.setAttribute("position",new ui(s,3,0)),n.setAttribute("teinte",new ui(s,3,3)),n.setAttribute("taille",new ui(s,1,6));let o={value:1},a=new Pt({uniforms:{echelle:o},transparent:!0,depthWrite:!1,blending:Fr,toneMapped:!1,vertexShader:`
      attribute vec3 teinte;
      attribute float taille;
      uniform float echelle;
      varying vec3 ton;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        float d=taille*echelle*projectionMatrix[1][1]/max(1.,-p.z);
        gl_PointSize=clamp(d,2.,220.);
        ton=teinte*min(1.,d*.57);
      }`,fragmentShader:`
      varying vec3 ton;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        gl_FragColor=vec4(ton*(exp(-14.*r)+.18*exp(-4.*r))*(1.-smoothstep(.75,1.,r)),1.);
      }`}),c=new cn(n,a);c.frustumCulled=!1,i.add(c),e.add(c.clone());let l=0,u=0;function h(p,m,x,v,y,S){if(S<.003||m<2)return;if(l>=r)throw Error("Trop d\u2019\xE9toiles");let _=7*l++,w=s.array;w[_]=p,w[_+1]=m,w[_+2]=x,w[_+3]=v[0]*S,w[_+4]=v[1]*S,w[_+5]=v[2]*S,w[_+6]=y}function d(p,m,x){if(p<=0||p>=1.38)return;let v=x*Vn(p,0,.32)*(1-Vn(p,.32,1.38));t.r+=v*m[0],t.g+=v*m[1],t.b+=v*m[2]}function f(p,m,x,v,y,S,_,w,M=!1,E=0){if(p<-Yi||p>4.5)return;let D=E>0,P=br(w),U=_==="saule",A=_==="cercle",R=_==="palmier",C=_==="cr\xE9pitement";if(p<.55)for(let z=0;z<68;z++){let X=(p+Yi-z*.008)/Yi;if(X<0||X>1)continue;let ee=2+(x-2)*X*(1.4-.4*X),G=(M?70+(m-70)*X:m)+Math.sin(z)*z*.005,Z=M?9+(v-9)*X:v;h(G,ee,Z,M?S:Yt,z?1.18:3.3,(1-z/68)*.83),z||h(G,ee,Z,In,7,.42)}if(p<0)return;let L=D?Math.min(.31,E*.39):1;if(h(m,x,v,S,(22+p*38)*(D?Math.min(.8,E*.86):1),.4*Vn(p,0,.1)*(1-Vn(p,.1,.85))),!M&&p<3.6)for(let z=0;z<4;z++){let X=w+2.4*z,ee=(3+z)*p*L;h(m+4*p*L+Math.cos(X)*ee,x+p*2*L+Math.sin(X)*ee,v+4,S,(26+p*24)*L,.032*Vn(p,0,.51)*(1-Vn(p,.51,3.6)))}let T=D?Math.min(A?1:1.45,E*(E<.88?1.51:.78)):1,N=D?U?1.16:A?1.92:1.64:U?.76:1.04,F=(U?16:9.81)/N,V=A?100:U?138:R?45:C?64:164;for(let z=0;z<V;z++){let X=R?Math.floor(z/5)*ru/9+.06*P():z*(A?ru/V:2.399963)+.05*P(),ee=R?.44+.4*Math.sin(1.7*Math.floor(z/5))+.06*P():U?.94*P()-.28:1-2*(z+.5)/V,G=Math.sqrt(1-ee*ee),Z=y*(A?.985+.03*P():R?.93+.15*P():.73+.39*P()),W=Z*Math.cos(X)*(A?1:G)*T,j=A?0:Z*G*Math.sin(X)*(D?.46:1),k=.45*W+.893*j,J=.893*W-.45*j,ie=Z*(A?Math.sin(X)*T:ee),re=(U?4.5:R?3.1:2.54)*(.71+.29*P()),de=.65+.62*P(),ce=P()<.12,be=z%3===1?1-u:1+.16*u;if(p>=re||be===0)continue;let xe=ce?In:S,ye=be*de*(U?.84+.16*Math.cos(z*31+p*9):1)*(1-Vn(p,re*(U?.68:.54),re)),Ce=U?1.46:R?.92:A?.2:.48,$=U?38:R?26:14;for(let se=0;se<$;se++){let oe=se%2?1-u:1+.28*u;if(!oe)continue;let me=p-Ce*se/$;if(me<0)break;let ue=(1-Math.exp(-N*me))/N,B=m+k*ue+1.55*(me-ue),I=x+(ie+F)*ue-F*me,H=v+J*ue,q=D?ye*Vn(I,U?31:26,36):ye;if(se===0){if(h(B,I,H,xe,2.1,1.95*q),h(B,I,H,xe,6.8,.18*q),D&&U&&z%4===0){let Q=p-.63-.18*(z%7)/6;if(Q>0&&Q<.5)for(let ne=0;ne<8;ne++){let Ae=X+ne*ru/8,ve=17*Q,_e=q*Vn(Q,0,.09)*(1-Vn(Q,.09,.5));h(B+.45*ve*Math.cos(Ae),I+ve*Math.sin(Ae)-5*Q*Q,H+.893*ve*Math.cos(Ae),ne%2?In:Yt,2.4,1.7*_e)}}if(C){let Q=p-.59-.54*(z%11)/10;if(Q>0&&Q<.64)for(let ne=0;ne<6;ne++){let Ae=X+ne*ru/6,ve=9*Q,_e=ye*Vn(Q,0,.07)*(1-Vn(Q,.07,.64));h(B+.45*ve*Math.cos(Ae),I+ve*Math.sin(Ae)-5*Q*Q,H+.893*ve*Math.cos(Ae),In,1.9,1.6*_e)}}}else h(B,I,H,U?Yt:xe,1.58-.6*se/$,oe*q*(1-se/$)*.6)}}}let g=[],b=0;return{vider(){g.length=0,b=0},lancer(p,m,x,v){if(g.length&&p<g.at(-1).t+pd)return!1;let y=new Y(m*2-1,1-2*x,.5).unproject(v).sub(v.position).normalize();return y.multiplyScalar(117/Math.hypot(y.x,y.z)).add(v.position),g.push({t:p,x:y.x,y:xa(y.y,40,125),z:y.z,k:b++}),g.length>10&&g.shift(),!0},dessiner(p,m,x,v,y=0){u=y,l=0,t.setRGB(0,0,0),o.value=x*.5;let S=m<.88,_=Math.min(1.52,m*(S?.92:.76));for(let[w,[M,E,D,P,U,A]]of dd.entries()){let R=p-M;if(R<-Yi||R>6.5)continue;if(d(R,U,A==="salve"?.123:A==="ann\xE9e"?.115:.079),A==="ann\xE9e"){Zg(h,p,R,m);continue}let C=(L,T,N,F,V,z=0)=>{let X=L*_;f(R,160+.45*X,T*(S?1.22:1),-42+.893*X,N*(S&&A!=="salve"?Math.min(.9,m*1.52):1),F,V,2027+w*107+z*331,A==="\xE9ventail",A==="salve"?m:0)};if(A==="\xE9ventail")for(let L=-3;L<=3;L++)C(L*16,D-2*L*L,13,L%2?U:Yt,"palmier",L+3);else if(A==="salve"){C(0,S?75:D+4,S?55:P+8,Yt,"saule");for(let L of[-1,1])C((S?42:48)*L,58,46,L<0?so:va,"astre",L+3),C(29*L,S?83:82,S?43:46,In,"cr\xE9pitement",L+6),C((S?63:66)*L,S?41:46,34,Yt,"cercle",L+9)}else C(E,D,P,U,A)}if(v!==void 0)for(let{t:w,x:M,y:E,z:D,k:P}of g){let U=v-w-Yi,A=fd[P%fd.length];d(U,A,.065),f(U,M,E,D,32,A,P%3===0?"saule":P%3===1?"astre":"cercle",731+P)}return t.multiplyScalar(1/(1+2*t.r+t.g+t.b)),n.setDrawRange(0,l),l&&(s.clearUpdateRanges(),s.addUpdateRange(0,l*7),s.needsUpdate=!0),l}}}xt();async function Jg(i,e,t,n,r){let s=async(h=0)=>{await new Promise(d=>setTimeout(d,h)),n.signal.throwIfAborted()},o=i.getContext();i.compile(e,t);let a=o.getExtension("KHR_parallel_shader_compile"),c=performance.now()+8e3;for(;a&&!o.isContextLost()&&performance.now()<c&&i.info.programs?.some(h=>o.getProgramParameter(h.program,a.COMPLETION_STATUS_KHR)===!1);)await s(10);let l=new Set;e.traverse(h=>{let d=h.material;for(let f of Array.isArray(d)?d:d?[d]:[])for(let g of Object.values(f))g instanceof Mt&&g.image&&!g.isRenderTargetTexture&&l.add(g)});let u=performance.now();for(let h of l){if(o.isContextLost())return;i.initTexture(h),performance.now()-u>12&&(await s(),u=performance.now())}for(let h of r){if(await s(),o.isContextLost())return;h()}}async function qR(i,e,t,n){n.throwIfAborted();let r=new yl(window);n.addEventListener("abort",()=>r.fermer(),{once:!0,signal:r.signal});try{let ee=function(G,Z,W=X,j){X=W;let k=innerWidth,J=innerHeight,ie=W>=.5,re=t?1:Math.min(devicePixelRatio,ie?1.12:1.65,Math.sqrt((ie?11e5:22e5)/(k*J))),de=Math.round(k*re),ce=Math.round(J*re);(i.width!==de||i.height!==ce)&&v.setSize(de,ce,!1),S.aspect=k/J;let[be,xe,ye,Ce,$,se]=j?.vue(S.aspect)??nu(G,S.aspect);S.position.set(be,xe,ye),S.rotation.set($*Math.PI/180,-Ce*Math.PI/180,0,"YXZ"),S.fov=se,S.updateProjectionMatrix(),_.position.copy(S.position);let oe=G+(Z??0);Eg.value=C.temps.value=oe,C.promeneurs(oe,[],j?S.position:void 0),E.maj(be,ye,!j),z=V.dessiner(Gg(G)+(Z??0),S.aspect,ce,Z,W);let{r:me,g:ue,b:B}=C.eclat;T.set(bn.ciel[0]+me*.52,bn.ciel[1]+ue*.52,bn.ciel[2]+B*.52),v.shadowMap.needsUpdate=!0,v.render(y,S)};var s=ee;let o=async G=>{let Z=await fetch("./"+G+".bin",{signal:r.signal});if(!Z.ok||!Z.body)throw Error(G);return new Response(Z.body.pipeThrough(new DecompressionStream("gzip"),{signal:r.signal}))},[a,c,l]=await Promise.all([o("colmar").then(G=>G.json()),o("sol").then(G=>G.arrayBuffer()),o("loin").then(G=>G.arrayBuffer())]);r.signal.throwIfAborted();let{quartier:u,lieu:h,boucle:d,garees:f}=a,g=gf(a.facades);if(!g)throw Error("Fa\xE7ades manquantes");let{quartier:b,sols:p,tables:m}=T0(u,c,h,f,d,null,void 0,g.facades);b.repris=yf(g.facades),$r.set(b.d.batiments,[]);let x=L0(a.paysage,l),v=new ml({canvas:i,context:e,antialias:!0,stencil:!0});r.sortie(()=>v.dispose()),v.toneMapping=Wo,v.toneMappingExposure=bn.exposition,v.shadowMap.enabled=!0,v.shadowMap.type=Ur,v.shadowMap.autoUpdate=!1;let y=new qn,S=new Rt(60,1,.12,1600);r.groupe(y),y.fog=new So(bn.brume,bn.pres,bn.loin),y.environmentIntensity=bn.ambiance;let{voute:_,ambiance:w}=Rg(v,y,r,!0,bn.ciel),[M,E]=await Promise.all([Mg(v,b,"./",()=>{},r,!1,{legere:!1,allumees:!0}),eu.charger("./",h.palette,!1,r,!0)]);r.signal.throwIfAborted(),b.garni=!0,M.vitrines&&(M.vitrines.soir=!0);let D=260,P=performance.now(),U=async()=>{performance.now()-P>22&&(await new Promise(G=>setTimeout(G,0)),r.signal.throwIfAborted(),P=performance.now())};y.add(_,await Tg(b,p,M,m,{relief:D,modeles:Xs(g.facades),combles:J0(g.facades)},U,r,x)),y.add(await eg(b,g,M,{page:r,relief:D,legere:!1,creuses:E.creuses,avance:U})),E.poser(b.poses.filter(G=>!["jardiniere-geraniums","bac-fleurs","parasol"].includes(G.piece)),r,Vg),y.add(E.groupe);let A=new gi(bn.soleil,bn.force);r.garder(A.shadow),A.castShadow=!0;let R=t?4096:2048;A.shadow.mapSize.set(R,R),Object.assign(A.shadow.camera,{left:-105,right:105,top:105,bottom:-105,near:1,far:480}),A.shadow.bias=-35e-5,A.shadow.normalBias=.045,A.target.position.set(70,4,0),A.position.copy(A.target.position).addScaledVector(to,240),y.add(A,A.target,new Dr(bn.dessus,bn.dessous,bn.diffus));let C=Hg(b,y,M,r,!1,2412,$r.get(b.d.batiments));w();let L=kg(y,M,r,_),T=_.material.uniforms.uTeinte.value,N=M.sols.eau,F=N.onBeforeCompile;N.onBeforeCompile=(G,Z)=>{F.call(N,G,Z),G.uniforms.refletFeu={value:C.eclat},G.fragmentShader=`uniform vec3 refletFeu;
`+G.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight+=refletFeu*(.16+.38*abs(ride))*(.65+.35*cos(vEau.x*3.+vague));
        #include <opaque_fragment>`)};let V=Kg(y,L,C.eclat),z=0,X=0;return await Jg(v,y,S,r,[...[10,18,24.5,29,37.2,ro].map(G=>()=>ee(G)),()=>ee(ro,0,0,ud(b)),()=>ee(0)]),{marcher:()=>ud(b),afficher:ee,vider:V.vider,fermer:()=>r.fermer(),tirer:(G,Z,W,j=!1)=>{let k=V.lancer(G,Z,W,S);return j||ee(ro,G),k},mesures:()=>({etoiles:z,leger:X,appels:v.info.render.calls,largeur:i.width,hauteur:i.height})}}catch(o){throw r.fermer(),o}}export{qR as colmar};
