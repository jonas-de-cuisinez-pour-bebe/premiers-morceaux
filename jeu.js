var Fm=Object.defineProperty;var Zu=(i,e)=>{for(var t in e)Fm(i,t,{get:e[t],enumerable:!0})};var Ko={};Zu(Ko,{DUREE_DES:()=>vm,PORTE:()=>Xo,T:()=>An,auFeu:()=>Zo,avance:()=>Mm,bebe:()=>Ut,bras:()=>xv,c01:()=>Bn,clemence:()=>Ri,coupeRaisin:()=>au,cuitCarotte:()=>Zs,decor:()=>Yo,demarre:()=>uu,ecartDoigts:()=>uv,etat:()=>qs,feu:()=>Qn,infos:()=>Mv,jonas:()=>Wt,lance:()=>du,lieuPied:()=>_v,lisse:()=>Ti,margeMain:()=>hv,mix:()=>Dt,plan:()=>je,planche:()=>at,pose:()=>Ks,pret:()=>su,secoue:()=>ou,surImage:()=>Rn,tailles:()=>yv,tenu:()=>es,versEcran:()=>vv,versScene:()=>cu,vignettes:()=>hu});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var cp=1;var Bm=0,zm=1,Hm=2;var hp=5,Gi=100,km=101,Vm=102;var Gm=200,_o=201,Wm=202,jm=203,Kl=204,$l=205,Xm=206,qm=207,Ym=208,Zm=209,Jm=210,Km=211,$m=212,Qm=213,ef=214,tf=0,nf=1,rf=2,sf=3,af=4,of=5,lf=6,cf=7;var up=7,Ju="attached",hf="detached",dp=300,Nr=301,Or=302,Ql=303,ec=304,xo=306,yn=1e3,Ms=1001,tc=1002,_n=1003,uf=1004;var pa=1005;var nn=1006,pl=1007;var Zn=1008;var pi=1009,pp=1010,mp=1011,bs=1012,Ch=1013,Kn=1014,Dn=1015,$i=1016,Ph=1017,Lh=1018,Fr=1020,fp=35902,gp=1021,vp=1022,Kt=1023,_p=1024,xp=1025,Ss=1026,Br=1027,yp=1028,Ih=1029,Mp=1030,Uh=1031;var Dh=1033,ja=33776,Xa=33777,qa=33778,Ya=33779,nc=35840,ic=35841,rc=35842,sc=35843,ac=36196,oc=37492,lc=37496,cc=37808,hc=37809,uc=37810,dc=37811,pc=37812,mc=37813,fc=37814,gc=37815,vc=37816,_c=37817,xc=37818,yc=37819,Mc=37820,bc=37821,Za=36492,Sc=36494,wc=36495,bp=36283,Ec=36284,Tc=36285,Ac=36286;var Ka=2300,Rc=2301,ml=2302,Ku=2400,$u=2401,Qu=2402;var qn="",Pt="srgb",Yr="srgb-linear",yo="linear",Ke="srgb";var fr=7680;var df=512,pf=513,mf=514,ff=515,gf=516,vf=517,_f=518,xf=519,Cc=35044,Sp=35048;var Pc="300 es",zr=2e3,$a=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ja=Math.PI/180,Lc=180/Math.PI;function Nn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Nt[255&i]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[255&e]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[63&t|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[255&n]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function yf(i,e){return(i%e+e)%e}function fl(i,e,t){return(1-t)*i+t*e}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=r[0],p=r[3],_=r[6],v=r[1],f=r[4],y=r[7],b=r[2],M=r[5],w=r[8];return s[0]=a*x+o*v+l*b,s[3]=a*p+o*f+l*M,s[6]=a*_+o*y+l*w,s[1]=c*x+h*v+u*b,s[4]=c*p+h*f+u*M,s[7]=c*_+h*y+u*w,s[2]=d*x+m*v+g*b,s[5]=d*p+m*f+g*M,s[8]=d*_+m*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,m=c*s-a*l,g=t*u+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Ce;function wp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=ws("canvas");return i.style.display="block",i}var ed={};function vs(i){i in ed||(ed[i]=!0,console.warn(i))}var ke={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ke&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ke&&(i.r=Ur(i.r),i.g=Ur(i.g),i.b=Ur(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?yo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ur(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var td=[.64,.33,.3,.6,.15,.06],nd=[.2126,.7152,.0722],id=[.3127,.329],rd=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gr;ke.define({[Yr]:{primaries:td,whitePoint:id,transfer:yo,toXYZ:rd,fromXYZ:sd,luminanceCoefficients:nd,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:td,whitePoint:id,transfer:Ke,toXYZ:rd,fromXYZ:sd,luminanceCoefficients:nd,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var Ic=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gr===void 0&&(gr=ws("canvas")),gr.width=e.width,gr.height=e.height;let n=gr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Jn(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Jn(t[n]/255)):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bf=0,Qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vl(r[a].image)):s.push(vl(r[a]))}else s=vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sf=0,Gt=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Nn(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=dp,Gt.DEFAULT_ANISOTROPY=1;var We=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(c+1)/2,y=(m+1)/2,b=(_+1)/2,M=(h+d)/4,w=(u+x)/4,C=(g+p)/4;return f>y&&f>b?f<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(f),r=M/n,s=w/n):y>b?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=M/r,s=C/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=w/s,r=C/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+m+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Gt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xi=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Es=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=m,e[t+2]=g,void(e[t+3]=x);if(u!==x||l!==d||c!==m||h!==g){let p=1-o,_=l*d+c*m+h*g+u*x,v=_>=0?1:-1,f=1-_*_;if(f>Number.EPSILON){let b=Math.sqrt(f),M=Math.atan2(b,_*v);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b}let y=o*v;if(l=l*p+d*y,c=c*p+m*y,h=h*p+g*y,u=u*p+x*y,p===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-o*m,e[t+2]=c*g+h*m+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new R,ad=new On,Xt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(s,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),fa.subVectors(this.max,ls),vr.subVectors(e.a,ls),_r.subVectors(e.b,ls),xr.subVectors(e.c,ls),ai.subVectors(_r,vr),oi.subVectors(xr,_r),Oi.subVectors(vr,xr);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Oi.z,Oi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Oi.z,0,-Oi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Oi.y,Oi.x,0];return!!xl(t,vr,_r,xr,fa)&&(t=[1,0,0,0,1,0,0,0,1],!!xl(t,vr,_r,xr,fa)&&(ga.crossVectors(ai,oi),t=[ga.x,ga.y,ga.z],xl(t,vr,_r,xr,fa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(mn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new R,new R,new R,new R,new R,new R,new R,new R],mn=new R,ma=new Xt,vr=new R,_r=new R,xr=new R,ai=new R,oi=new R,Oi=new R,ls=new R,fa=new R,ga=new R,Fi=new R;function xl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Fi.fromArray(i,s);let o=r.x*Math.abs(Fi.x)+r.y*Math.abs(Fi.y)+r.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var wf=new Xt,cs=new R,yl=new R,$t=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(cs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(yl)),this.expandByPoint(cs.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new R,Ml=new R,va=new R,li=new R,bl=new R,_a=new R,Sl=new R,qi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ml.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Ml);let s=.5*e.distanceTo(t),a=-this.direction.dot(va),o=li.dot(this.direction),l=-li.dot(va),c=li.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ml).addScaledVector(va,d),m}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),r=Gn.dot(Gn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,r,s){bl.subVectors(t,e),_a.subVectors(n,e),Sl.crossVectors(bl,_a);let a,o=this.direction.dot(Sl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}li.subVectors(this.origin,e);let l=a*this.direction.dot(_a.crossVectors(li,_a));if(l<0)return null;let c=a*this.direction.dot(bl.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(Sl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,m,g,x,p)}set(e,t,n,r,s,a,o,l,c,h,u,d,m,g,x,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=m,_[7]=g,_[11]=x,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),s=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Tf)}lookAt(e,t,n){let r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),ci.crossVectors(n,Zt),ci.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),ci.crossVectors(n,Zt)),ci.normalize(),xa.crossVectors(Zt,ci),r[0]=ci.x,r[4]=xa.x,r[8]=Zt.x,r[1]=ci.y,r[5]=xa.y,r[9]=Zt.y,r[2]=ci.z,r[6]=xa.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],_=n[14],v=n[3],f=n[7],y=n[11],b=n[15],M=r[0],w=r[4],C=r[8],L=r[12],F=r[1],H=r[5],O=r[9],G=r[13],V=r[2],q=r[6],Y=r[10],ne=r[14],ie=r[3],fe=r[7],ae=r[11],K=r[15];return s[0]=a*M+o*F+l*V+c*ie,s[4]=a*w+o*H+l*q+c*fe,s[8]=a*C+o*O+l*Y+c*ae,s[12]=a*L+o*G+l*ne+c*K,s[1]=h*M+u*F+d*V+m*ie,s[5]=h*w+u*H+d*q+m*fe,s[9]=h*C+u*O+d*Y+m*ae,s[13]=h*L+u*G+d*ne+m*K,s[2]=g*M+x*F+p*V+_*ie,s[6]=g*w+x*H+p*q+_*fe,s[10]=g*C+x*O+p*Y+_*ae,s[14]=g*L+x*G+p*ne+_*K,s[3]=v*M+f*F+y*V+b*ie,s[7]=v*w+f*H+y*q+b*fe,s[11]=v*C+f*O+y*Y+b*ae,s[15]=v*L+f*G+y*ne+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*m-n*l*m)+e[7]*(+t*l*m-t*c*d+s*a*d-r*a*m+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*m-s*a*u+n*a*m+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],_=e[15],v=u*p*c-x*d*c+x*l*m-o*p*m-u*l*_+o*d*_,f=g*d*c-h*p*c-g*l*m+a*p*m+h*l*_-a*d*_,y=h*x*c-g*u*c+g*o*m-a*x*m-h*o*_+a*u*_,b=g*u*l-h*x*l-g*o*d+a*x*d+h*o*p-a*u*p,M=t*v+n*f+r*y+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=v*w,e[1]=(x*d*s-u*p*s-x*r*m+n*p*m+u*r*_-n*d*_)*w,e[2]=(o*p*s-x*l*s+x*r*c-n*p*c-o*r*_+n*l*_)*w,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*m-n*l*m)*w,e[4]=f*w,e[5]=(h*p*s-g*d*s+g*r*m-t*p*m-h*r*_+t*d*_)*w,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*_-t*l*_)*w,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*m+t*l*m)*w,e[8]=y*w,e[9]=(g*u*s-h*x*s-g*n*m+t*x*m+h*n*_-t*u*_)*w,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*_+t*o*_)*w,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*m-t*o*m)*w,e[12]=b*w,e[13]=(h*x*r-g*u*r+g*n*d-t*x*d-h*n*p+t*u*p)*w,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*p-t*o*p)*w,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,m=s*h,g=s*u,x=a*h,p=a*u,_=o*u,v=l*c,f=l*h,y=l*u,b=n.x,M=n.y,w=n.z;return r[0]=(1-(x+_))*b,r[1]=(m+y)*b,r[2]=(g-f)*b,r[3]=0,r[4]=(m-y)*M,r[5]=(1-(d+_))*M,r[6]=(p+v)*M,r[7]=0,r[8]=(g+f)*w,r[9]=(p-v)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=yr.set(r[0],r[1],r[2]).length(),a=yr.set(r[4],r[5],r[6]).length(),o=yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fn.copy(this);let l=1/s,c=1/a,h=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=c,fn.elements[5]*=c,fn.elements[6]*=c,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,t.setFromRotationMatrix(fn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),m,g;if(o===zr)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==$a)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),g=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,m=(n+r)*h,g,x;if(o===zr)g=(a+s)*u,x=-2*u;else{if(o!==$a)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=s*u,x=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new R,fn=new Me,Ef=new R(0,0,0),Tf=new R(1,1,1),ci=new R,xa=new R,Zt=new R,od=new Me,ld=new On,Fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Af=0,cd=new R,Mr=new On,Wn=new Me,ya=new R,hs=new R,Rf=new R,Cf=new On,hd=new R(1,0,0),ud=new R(0,1,0),dd=new R(0,0,1),pd={type:"added"},Pf={type:"removed"},br={type:"childadded",child:null},wl={type:"childremoved",child:null},Lt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Fn,n=new On,r=new R(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ce}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(hs,ya,this.up):Wn.lookAt(ya,hs,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(Wn),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pf),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new R(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new R,jn=new R,El=new R,Xn=new R,Sr=new R,wr=new R,md=new R,Tl=new R,Al=new R,Rl=new R,Cl=new We,Pl=new We,Ll=new We,Yn=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gn.subVectors(r,t),jn.subVectors(n,t),El.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(jn),l=gn.dot(El),c=jn.dot(jn),h=jn.dot(El),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Cl.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Cl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cl,s.x),a.addScaledVector(Pl,s.y),a.addScaledVector(Ll,s.z),a}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),jn.subVectors(e,t),gn.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),.5*gn.cross(jn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Sr.subVectors(r,n),wr.subVectors(s,n),Tl.subVectors(e,n);let l=Sr.dot(Tl),c=wr.dot(Tl);if(l<=0&&c<=0)return t.copy(n);Al.subVectors(e,r);let h=Sr.dot(Al),u=wr.dot(Al);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Sr,a);Rl.subVectors(e,s);let m=Sr.dot(Rl),g=wr.dot(Rl);if(g>=0&&m<=g)return t.copy(s);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(wr,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return md.subVectors(s,r),o=(u-h)/(u-h+(m-g)),t.copy(r).addScaledVector(md,o);let _=1/(p+x+d);return a=x*_,o=d*_,t.copy(n).addScaledVector(Sr,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ke.workingColorSpace){if(e=yf(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Il(a,s,e+1/3),this.g=Il(a,s,e),this.b=Il(a,s,e-1/3)}return ke.toWorkingColorSpace(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ke.fromWorkingColorSpace(Ot.copy(this),e),65536*Math.round(Tt(255*Ot.r,0,255))+256*Math.round(Tt(255*Ot.g,0,255))+Math.round(Tt(255*Ot.b,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,r=Ot.g,s=Ot.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ke.workingColorSpace){return ke.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Pt){ke.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,r=Ot.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ma);let n=fl(hi.h,Ma.h,t),r=fl(hi.s,Ma.s,t),s=fl(hi.l,Ma.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new ye;ye.NAMES=Ep;var Lf=0,fi=class extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Nn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=$l,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kl&&(n.blendSrc=this.blendSrc),this.blendDst!==$l&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uv=If();function If(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var xt=new R,ba=new ee,Ge=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cc&&(e.usage=this.usage),e}};var Hr=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends Ge{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var we=class extends Ge{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uf=0,tn=new Me,Ul=new Lt,Er=new R,Jt=new Xt,us=new Xt,Et=new R,Ye=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?eo:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ce().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Jt.min,us.min),Jt.expandByPoint(Et),Et.addVectors(Jt.max,us.max),Jt.expandByPoint(Et)):(Jt.expandByPoint(us.min),Jt.expandByPoint(us.max))}Jt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Et));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(e,c),Et.add(Er)),r=Math.max(r,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;let c=new R,h=new R,u=new R,d=new ee,m=new ee,g=new ee,x=new R,p=new R;function _(C,L,F){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,F),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,L),g.fromBufferAttribute(s,F),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let H=1/(m.x*g.y-g.x*m.y);isFinite(H)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(H),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(H),o[C].add(x),o[L].add(x),o[F].add(x),l[C].add(p),l[L].add(p),l[F].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,L=v.length;C<L;++C){let F=v[C],H=F.start;for(let O=H,G=H+F.count;O<G;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let f=new R,y=new R,b=new R,M=new R;function w(C){b.fromBufferAttribute(r,C),M.copy(b);let L=o[C];f.copy(L),f.sub(b.multiplyScalar(b.dot(L))).normalize(),y.crossVectors(M,L);let F=y.dot(l[C])<0?-1:1;a.setXYZW(C,f.x,f.y,f.z,F)}for(let C=0,L=v.length;C<L;++C){let F=v[C],H=F.start;for(let O=H,G=H+F.count;O<G;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){m=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let _=0;_<h;_++)d[g++]=c[m++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=new Me,Bi=new qi,Sa=new $t,gd=new R,wa=new R,Ea=new R,Ta=new R,Dl=new R,Aa=new R,vd=new R,Ra=new R,Ve=class extends Lt{constructor(e=new Ye,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Dl.fromBufferAttribute(u,e),a?Aa.addScaledVector(Dl,h):Aa.addScaledVector(Dl.sub(t),h))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),Sa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Sa,gd)===null||Bi.origin.distanceToSquared(gd)>(e.far-e.near)**2))return;fd.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(fd),n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Bi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],_=a[p.materialIndex];for(let v=Math.max(p.start,m.start),f=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));v<f;v+=3)r=Ca(this,_,e,n,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);g<x;g+=3)r=Ca(this,a,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],_=a[p.materialIndex];for(let v=Math.max(p.start,m.start),f=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));v<f;v+=3)r=Ca(this,_,e,n,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);g<x;g+=3)r=Ca(this,a,e,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}};function Ca(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,wa),i.getVertexPosition(l,Ea),i.getVertexPosition(c,Ta);let h=(function(u,d,m,g,x,p,_,v){let f;if(f=d.side===1?g.intersectTriangle(_,p,x,!0,v):g.intersectTriangle(x,p,_,d.side===0,v),f===null)return null;Ra.copy(v),Ra.applyMatrix4(u.matrixWorld);let y=m.ray.origin.distanceTo(Ra);return y<m.near||y>m.far?null:{distance:y,point:Ra.clone(),object:u}})(i,e,t,n,wa,Ea,Ta,vd);if(h){let u=new R;Yn.getBarycoord(vd,wa,Ea,Ta,u),r&&(h.uv=Yn.getInterpolatedAttribute(r,o,l,c,u,new ee)),s&&(h.uv1=Yn.getInterpolatedAttribute(s,o,l,c,u,new ee)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Yn.getNormal(wa,Ea,Ta,d.normal),h.face=d,h.barycoord=u}return h}var gi=class i extends Ye{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;function g(x,p,_,v,f,y,b,M,w,C,L){let F=y/w,H=b/C,O=y/2,G=b/2,V=M/2,q=w+1,Y=C+1,ne=0,ie=0,fe=new R;for(let ae=0;ae<Y;ae++){let K=ae*H-G;for(let re=0;re<q;re++){let de=re*F-O;fe[x]=de*v,fe[p]=K*f,fe[_]=V,c.push(fe.x,fe.y,fe.z),fe[x]=0,fe[p]=0,fe[_]=M>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(re/w),u.push(1-ae/C),ne+=1}}for(let ae=0;ae<C;ae++)for(let K=0;K<w;K++){let re=d+K+q*ae,de=d+K+q*(ae+1),me=d+(K+1)+q*(ae+1),le=d+(K+1)+q*ae;l.push(re,de,le),l.push(de,me,le),ie+=6}o.addGroup(m,ie,L),m+=ie,d+=ne}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=kr(i[t]);for(let r in n)e[r]=n[r]}return e}function Tp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var Df={clone:kr,merge:Vt},rn=class extends fi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vi=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=zr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new R,_d=new ee,xd=new ee,Ft=class extends vi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Lc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ja*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Lc*Math.atan(Math.tan(.5*Ja*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,_d,xd),t.subVectors(xd,_d)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ja*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Dc=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(Tr,1,e,t);r.layers=this.layers,this.add(r);let s=new Ft(Tr,1,e,t);s.layers=this.layers,this.add(s);let a=new Ft(Tr,1,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Tr,1,e,t);o.layers=this.layers,this.add(o);let l=new Ft(Tr,1,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Tr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===zr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==$a)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},to=class extends Gt{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Nr,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new to(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gi(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ve(r,s),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=nn),new Dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Nl=new R,Nf=new R,Of=new Ce,vn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nl.subVectors(n,t).cross(Nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Of.getNormalMatrix(e),r=this.coplanarPoint(Nl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new $t,Pa=new R,Vr=class{constructor(e=new vn,t=new vn,n=new vn,r=new vn,s=new vn,a=new vn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],_=r[12],v=r[13],f=r[14],y=r[15];if(n[0].setComponents(l-s,d-c,p-m,y-_).normalize(),n[1].setComponents(l+s,d+c,p+m,y+_).normalize(),n[2].setComponents(l+a,d+h,p+g,y+v).normalize(),n[3].setComponents(l-a,d-h,p-g,y-v).normalize(),n[4].setComponents(l-o,d-u,p-x,y-f).normalize(),t===zr)n[5].setComponents(l+o,d+u,p+x,y+f).normalize();else{if(t!==$a)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,x,f).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pa.x=r.normal.x>0?e.max.x:e.min.x,Pa.y=r.normal.y>0?e.max.y:e.min.y,Pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ap(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ff(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],m=c[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++h,c[h]=m)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let m=c[u];i.bufferSubData(o,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Sn=class i extends Ye{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,m=[],g=[],x=[],p=[];for(let _=0;_<h;_++){let v=_*d-a;for(let f=0;f<c;f++){let y=f*u-s;g.push(y,-v,0),x.push(0,0,1),p.push(f/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let f=v+c*_,y=v+c*(_+1),b=v+1+c*(_+1),M=v+1+c*_;m.push(f,y,M),m.push(y,b,M)}this.setIndex(m),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ae={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},oe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},In={basic:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Vt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Vt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Vt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Vt([oe.points,oe.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Vt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Vt([oe.common,oe.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Vt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Vt([oe.sprite,oe.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Vt([oe.common,oe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Vt([oe.lights,oe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};In.physical={uniforms:Vt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var La={r:0,b:0,g:0},Hi=new Fn,Bf=new Me;function zf(i,e,t,n,r,s,a){let o=new ye(0),l,c,h=s===!0?0:1,u=null,d=0,m=null;function g(p){let _=p.isScene===!0?p.background:null;return _&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_}function x(p,_){p.getRGB(La,Tp(i)),n.buffers.color.setClear(La.r,La.g,La.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(p,_=1){o.set(p),h=_,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,x(o,h)},render:function(p){let _=!1,v=g(p);v===null?x(o,h):v&&v.isColor&&(x(v,1),_=!0);let f=i.xr.getEnvironmentBlendMode();f==="additive"?n.buffers.color.setClear(0,0,0,1,a):f==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(p,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===xo)?(c===void 0&&(c=new Ve(new gi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:kr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(f,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Hi.copy(_.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bf.makeRotationFromEuler(Hi)),c.material.toneMapped=ke.getTransfer(v.colorSpace)!==Ke,u===v&&d===v.version&&m===i.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ve(new Sn(2,2),new rn({name:"BackgroundMaterial",uniforms:kr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ke.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&m===i.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}}}function Hf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function c(_){let v=[],f=[],y=[];for(let b=0;b<t;b++)v[b]=0,f[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:f,attributeDivisors:y,object:_,attributes:{},index:null}}function h(){let _=s.newAttributes;for(let v=0,f=_.length;v<f;v++)_[v]=0}function u(_){d(_,0)}function d(_,v){let f=s.newAttributes,y=s.enabledAttributes,b=s.attributeDivisors;f[_]=1,y[_]===0&&(i.enableVertexAttribArray(_),y[_]=1),b[_]!==v&&(i.vertexAttribDivisor(_,v),b[_]=v)}function m(){let _=s.newAttributes,v=s.enabledAttributes;for(let f=0,y=v.length;f<y;f++)v[f]!==_[f]&&(i.disableVertexAttribArray(f),v[f]=0)}function g(_,v,f,y,b,M,w){w===!0?i.vertexAttribIPointer(_,v,f,b,M):i.vertexAttribPointer(_,v,f,y,b,M)}function x(){p(),a=!0,s!==r&&(s=r,o(s.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(_,v,f,y,b){let M=!1,w=(function(C,L,F){let H=F.wireframe===!0,O=n[C.id];O===void 0&&(O={},n[C.id]=O);let G=O[L.id];G===void 0&&(G={},O[L.id]=G);let V=G[H];return V===void 0&&(V=c(i.createVertexArray()),G[H]=V),V})(y,f,v);s!==w&&(s=w,o(s.object)),M=(function(C,L,F,H){let O=s.attributes,G=L.attributes,V=0,q=F.getAttributes();for(let Y in q)if(q[Y].location>=0){let ne=O[Y],ie=G[Y];if(ie===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),ne===void 0||ne.attribute!==ie||ie&&ne.data!==ie.data)return!0;V++}return s.attributesNum!==V||s.index!==H})(_,y,f,b),M&&(function(C,L,F,H){let O={},G=L.attributes,V=0,q=F.getAttributes();for(let Y in q)if(q[Y].location>=0){let ne=G[Y];ne===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor));let ie={};ie.attribute=ne,ne&&ne.data&&(ie.data=ne.data),O[Y]=ie,V++}s.attributes=O,s.attributesNum=V,s.index=H})(_,y,f,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(C,L,F,H){h();let O=H.attributes,G=F.getAttributes(),V=L.defaultAttributeValues;for(let q in G){let Y=G[q];if(Y.location>=0){let ne=O[q];if(ne===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),ne!==void 0){let ie=ne.normalized,fe=ne.itemSize,ae=e.get(ne);if(ae===void 0)continue;let K=ae.buffer,re=ae.type,de=ae.bytesPerElement,me=re===i.INT||re===i.UNSIGNED_INT||ne.gpuType===Ch;if(ne.isInterleavedBufferAttribute){let le=ne.data,A=le.stride,T=ne.offset;if(le.isInstancedInterleavedBuffer){for(let N=0;N<Y.locationSize;N++)d(Y.location+N,le.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let N=0;N<Y.locationSize;N++)u(Y.location+N);i.bindBuffer(i.ARRAY_BUFFER,K);for(let N=0;N<Y.locationSize;N++)g(Y.location+N,fe/Y.locationSize,re,ie,A*de,(T+fe/Y.locationSize*N)*de,me)}else{if(ne.isInstancedBufferAttribute){for(let le=0;le<Y.locationSize;le++)d(Y.location+le,ne.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<Y.locationSize;le++)u(Y.location+le);i.bindBuffer(i.ARRAY_BUFFER,K);for(let le=0;le<Y.locationSize;le++)g(Y.location+le,fe/Y.locationSize,re,ie,fe*de,fe/Y.locationSize*le*de,me)}}else if(V!==void 0){let ie=V[q];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}m()})(_,v,f,y),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:x,resetDefaultState:p,dispose:function(){x();for(let _ in n){let v=n[_];for(let f in v){let y=v[f];for(let b in y)l(y[b].object),delete y[b];delete v[f]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let v=n[_.id];for(let f in v){let y=v[f];for(let b in y)l(y[b].object),delete y[b];delete v[f]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let v in n){let f=n[v];if(f[_.id]===void 0)continue;let y=f[_.id];for(let b in y)l(y[b].object),delete y[b];delete f[_.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:m}}function kf(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function Vf(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===Kt||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let m=d===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==pi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Dn&&!m)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Gf(i){let e=this,t=null,n=0,r=!1,s=!1,a=new vn,o=new Ce,l={value:null,needsUpdate:!1};function c(h,u,d,m){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+4*g,_=u.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,f=d;v!==g;++v,f+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(x,f),x[f+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,v=4*_,f=p.clippingState||null;l.value=f,f=c(m,u,v,d);for(let y=0;y!==v;++y)f[y]=t[y];p.clippingState=f,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}}}function Wf(i){let e=new WeakMap;function t(r,s){return s===Ql?r.mapping=Nr:s===ec&&(r.mapping=Or),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Ql||s===ec){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Nc(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var no=class extends vi{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yd=[.125,.215,.35,.446,.526,.582],ds=20,Ol=new no,Md=new ye,Fl=null,Bl=0,zl=0,Hl=!1,Vi=(1+Math.sqrt(5))/2,Ar=1/Vi,bd=[new R(-Vi,Ar,0),new R(Vi,Ar,0),new R(-Ar,0,Vi),new R(Ar,0,Vi),new R(0,Vi,-Ar),new R(0,Vi,Ar),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Bl,zl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:$i,format:Kt,colorSpace:Yr,depthBuffer:!1},r=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+yd.length;for(let d=0;d<u;d++){let m=Math.pow(2,h);l.push(m);let g=1/m;d>a-4?g=yd[d-a+4-1]:d===0&&(g=0),c.push(g);let x=1/(m-2),p=-x,_=1+x,v=[p,p,_,p,_,_,p,p,_,_,p,_],f=6,y=6,b=3,M=2,w=1,C=new Float32Array(b*y*f),L=new Float32Array(M*y*f),F=new Float32Array(w*y*f);for(let O=0;O<f;O++){let G=O%3*2/3-1,V=O>2?0:-1,q=[G,V,0,G+2/3,V,0,G+2/3,V+1,0,G,V,0,G+2/3,V+1,0,G,V+1,0];C.set(q,b*y*O),L.set(v,M*y*O);let Y=[O,O,O,O,O,O];F.set(Y,w*y*O)}let H=new Ye;H.setAttribute("position",new Ge(C,b)),H.setAttribute("uv",new Ge(L,M)),H.setAttribute("faceIndex",new Ge(F,w)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ds),h=new R(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,r){let s=new Ft(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Md),l.toneMapping=0,l.autoClear=!1;let u=new bn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ve(new gi,u),m=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,m=!0):(u.color.copy(Md),m=!0);for(let x=0;x<6;x++){let p=x%3;p===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):p===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let _=this._cubeSize;Ia(r,p*_,x>2?_:0,_,_),l.setRenderTarget(r),m&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Nr||e.mapping===Or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ia(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bd[(r-s-1)%bd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ve(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/m,x=isFinite(s)?1+Math.floor(3*g):ds;x>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let p=[],_=0;for(let y=0;y<ds;++y){let b=y/g,M=Math.exp(-b*b/2);p.push(M),y===0?_+=M:y<x&&(_+=2*M)}for(let y=0;y<p.length;y++)p[y]=p[y]/_;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let f=this._sizeLods[r];Ia(t,3*f*(r>v-4?r-v+4:0),4*(this._cubeSize-f),3*f,2*f),l.setRenderTarget(t),l.render(h,Ol)}};function Sd(i,e,t){let n=new Mn(i,e,t);return n.texture.mapping=xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function wd(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ed(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function jf(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Ql||s===ec,o=s===Nr||s===Or;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Gr(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,m=6;for(let g=0;g<m;g++)u[g]!==void 0&&d++;return d===m})(h)?(t===null&&(t=new Gr(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Xf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function qf(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let m=0,g=d.length;m<g;m++)e.remove(d[m])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let x=h.array;d=h.version;for(let p=0,_=x.length;p<_;p+=3){let v=x[p+0],f=x[p+1],y=x[p+2];c.push(v,f,f,y,y,v)}}else{if(u===void 0)return;{let x=u.array;d=u.version;for(let p=0,_=x.length/3-1;p<_;p+=3){let v=p+0,f=p+1,y=p+2;c.push(v,f,f,y,y,v)}}}let m=new(wp(c)?eo:Hr)(c,1);m.version=d;let g=s.get(l);g&&e.remove(g),s.set(l,m)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let m=0,g=d.length;m<g;m++)e.update(d[m],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Yf(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let m=0;m<c;m++)d+=l[m]*h[m];t.update(d,n,1)}}}function Zf(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Jf(i,e,t){let n=new WeakMap,r=new We;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let C=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let f=a.attributes.position.count*v,y=1;f>e.maxTextureSize&&(y=Math.ceil(f/e.maxTextureSize),f=e.maxTextureSize);let b=new Float32Array(f*y*4*h),M=new Xi(b,f,y,h);M.type=Dn,M.needsUpdate=!0;let w=4*v;for(let L=0;L<h;L++){let F=x[L],H=p[L],O=_[L],G=f*y*4*L;for(let V=0;V<F.count;V++){let q=V*w;d===!0&&(r.fromBufferAttribute(F,V),b[G+q+0]=r.x,b[G+q+1]=r.y,b[G+q+2]=r.z,b[G+q+3]=0),m===!0&&(r.fromBufferAttribute(H,V),b[G+q+4]=r.x,b[G+q+5]=r.y,b[G+q+6]=r.z,b[G+q+7]=0),g===!0&&(r.fromBufferAttribute(O,V),b[G+q+8]=r.x,b[G+q+9]=r.y,b[G+q+10]=r.z,b[G+q+11]=O.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new ee(f,y)},n.set(a,u),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Kf(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Wr=class extends Gt{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==Ss&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Kn),n===void 0&&h===Br&&(n=Fr),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rp=new Gt,Td=new Wr(1,1),Cp=new Xi,Pp=new Es,Lp=new to,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ad[r];if(s===void 0&&(s=new Float32Array(r),Ad[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mo(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $f(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function n0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(bt(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),St(t,n)}}function i0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(bt(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),St(t,n)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(bt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),St(t,n)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function c0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function d0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function p0(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=515,s=Td):s=Rp,t.setTexture2D(e||s,r)}function m0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Pp,r)}function f0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Lp,r)}function g0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Cp,r)}function v0(i,e){i.uniform1fv(this.addr,e)}function _0(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function x0(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function y0(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function M0(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b0(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S0(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w0(i,e){i.uniform1iv(this.addr,e)}function E0(i,e){i.uniform2iv(this.addr,e)}function T0(i,e){i.uniform3iv(this.addr,e)}function A0(i,e){i.uniform4iv(this.addr,e)}function R0(i,e){i.uniform1uiv(this.addr,e)}function C0(i,e){i.uniform2uiv(this.addr,e)}function P0(i,e){i.uniform3uiv(this.addr,e)}function L0(i,e){i.uniform4uiv(this.addr,e)}function I0(i,e,t){let n=this.cache,r=e.length,s=Mo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Rp,s[a])}function U0(i,e,t){let n=this.cache,r=e.length,s=Mo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Pp,s[a])}function D0(i,e,t){let n=this.cache,r=e.length,s=Mo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Lp,s[a])}function N0(i,e,t){let n=this.cache,r=e.length,s=Mo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Cp,s[a])}var Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return $f;case 35664:return Qf;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return i0;case 35676:return r0;case 5124:case 35670:return s0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return g0}})(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return v0;case 35664:return _0;case 35665:return x0;case 35666:return y0;case 35674:return M0;case 35675:return b0;case 35676:return S0;case 5124:case 35670:return w0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}})(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Id(i,e){i.seq.push(e),i.map[e.id]=e}function O0(i,e,t){let n=i.name,r=n.length;for(kl.lastIndex=0;;){let s=kl.exec(n),a=kl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Id(t,c===void 0?new Oc(o,i,e):new Fc(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Bc(o),Id(t,h)),t=h}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);O0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F0=0,Dd=new Ce;function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let m=u;m<d;m++){let g=m+1;h.push(`${g===l?">":" "} ${g}: ${c[m]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function B0(i,e){let t=(function(n){ke._getMatrix(Dd,ke.workingColorSpace,n);let r=`mat3( ${Dd.elements.map((s=>s.toFixed(4)))} )`;switch(ke.getTransfer(n)){case yo:return[r,"LinearTransferOETF"];case Ke:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z0(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ua=new R;function H0(){return ke.getLuminanceCoefficients(Ua),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ua.x.toFixed(4)}, ${Ua.y.toFixed(4)}, ${Ua.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ps(i){return i!==""}function Od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(k0,G0)}var V0=new Map;function G0(i,e){let t=Ae[e];if(t===void 0){let n=V0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return zc(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(W0,j0)}function j0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function X0(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(H){let O="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===1?O="SHADOWMAP_TYPE_PCF":H.shadowMapType===2?O="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===3&&(O="SHADOWMAP_TYPE_VSM"),O})(t),c=(function(H){let O="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Nr:case Or:O="ENVMAP_TYPE_CUBE";break;case xo:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(H){let O="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===Or&&(O="ENVMAP_MODE_REFRACTION"),O})(t),u=(function(H){let O="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case 0:O="ENVMAP_BLENDING_MULTIPLY";break;case 1:O="ENVMAP_BLENDING_MIX";break;case 2:O="ENVMAP_BLENDING_ADD"}return O})(t),d=(function(H){let O=H.envMapCubeUVHeight;if(O===null)return null;let G=Math.log2(O)-2,V=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:V,maxMip:G}})(t),m=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)})(t),g=(function(H){let O=[];for(let G in H){let V=H[G];V!==!1&&O.push("#define "+G+" "+V)}return O.join(`
`)})(s),x=r.createProgram(),p,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ps).join(`
`),p.length>0&&(p+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ps).join(`
`),_.length>0&&(_+=`
`)):(p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),_=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ae.tonemapping_pars_fragment:"",t.toneMapping!==0?z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,B0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ps).join(`
`)),a=zc(a),a=Od(a,t),a=Fd(a,t),o=zc(o),o=Od(o,t),o=Fd(o,t),a=Bd(a),o=Bd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let f=v+p+a,y=v+_+o,b=Ud(r,r.VERTEX_SHADER,f),M=Ud(r,r.FRAGMENT_SHADER,y);function w(H){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(x).trim(),G=r.getShaderInfoLog(b).trim(),V=r.getShaderInfoLog(M).trim(),q=!0,Y=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,b,M);else{let ne=Nd(r,b,"vertex"),ie=Nd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+O+`
`+ne+`
`+ie)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):G!==""&&V!==""||(Y=!1);Y&&(H.diagnostics={runnable:q,programLog:O,vertexShader:{log:G,prefix:p},fragmentShader:{log:V,prefix:_}})}r.deleteShader(b),r.deleteShader(M),C=new Dr(r,x),L=(function(O,G){let V={},q=O.getProgramParameter(G,O.ACTIVE_ATTRIBUTES);for(let Y=0;Y<q;Y++){let ne=O.getActiveAttrib(G,Y),ie=ne.name,fe=1;ne.type===O.FLOAT_MAT2&&(fe=2),ne.type===O.FLOAT_MAT3&&(fe=3),ne.type===O.FLOAT_MAT4&&(fe=4),V[ie]={type:ne.type,location:O.getAttribLocation(G,ie),locationSize:fe}}return V})(r,x)}let C,L;r.attachShader(x,b),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x),this.getUniforms=function(){return C===void 0&&w(this),C},this.getAttributes=function(){return L===void 0&&w(this),L};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(x,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var q0=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function Y0(i,e,t,n,r,s,a){let o=new Ts,l=new Hc,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,_,v,f,y){let b=f.fog,M=y.geometry,w=p.isMeshStandardMaterial?f.environment:null,C=(p.isMeshStandardMaterial?t:e).get(p.envMap||w),L=C&&C.mapping===xo?C.image.height:null,F=g[p.type];p.precision!==null&&(m=r.getMaxPrecision(p.precision),m!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",m,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,O=H!==void 0?H.length:0,G,V,q,Y,ne=0;if(M.morphAttributes.position!==void 0&&(ne=1),M.morphAttributes.normal!==void 0&&(ne=2),M.morphAttributes.color!==void 0&&(ne=3),F){let ss=In[F];G=ss.vertexShader,V=ss.fragmentShader}else G=p.vertexShader,V=p.fragmentShader,l.update(p),q=l.getVertexShaderID(p),Y=l.getFragmentShaderID(p);let ie=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ae=y.isInstancedMesh===!0,K=y.isBatchedMesh===!0,re=!!p.map,de=!!p.matcap,me=!!C,le=!!p.aoMap,A=!!p.lightMap,T=!!p.bumpMap,N=!!p.normalMap,D=!!p.displacementMap,P=!!p.emissiveMap,U=!!p.metalnessMap,S=!!p.roughnessMap,I=p.anisotropy>0,z=p.clearcoat>0,Q=p.dispersion>0,B=p.iridescence>0,J=p.sheen>0,Z=p.transmission>0,te=I&&!!p.anisotropyMap,ue=z&&!!p.clearcoatMap,ce=z&&!!p.clearcoatNormalMap,_e=z&&!!p.clearcoatRoughnessMap,Ee=B&&!!p.iridescenceMap,He=B&&!!p.iridescenceThicknessMap,Ie=J&&!!p.sheenColorMap,xe=J&&!!p.sheenRoughnessMap,qe=!!p.specularMap,et=!!p.specularColorMap,ct=!!p.specularIntensityMap,ge=Z&&!!p.transmissionMap,Ne=Z&&!!p.thicknessMap,Qe=!!p.gradientMap,pr=!!p.alphaMap,ha=p.alphaTest>0,hn=!!p.alphaHash,Pn=!!p.extensions,Ii=0;p.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(Ii=i.toneMapping));let k={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:G,fragmentShader:V,defines:p.defines,customVertexShaderID:q,customFragmentShaderID:Y,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:m,batching:K,batchingColor:K&&y._colorsTexture!==null,instancing:ae,instancingColor:ae&&y.instanceColor!==null,instancingMorph:ae&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Yr,alphaToCoverage:!!p.alphaToCoverage,map:re,matcap:de,envMap:me,envMapMode:me&&C.mapping,envMapCubeUVHeight:L,aoMap:le,lightMap:A,bumpMap:T,normalMap:N,displacementMap:d&&D,emissiveMap:P,normalMapObjectSpace:N&&p.normalMapType===1,normalMapTangentSpace:N&&p.normalMapType===0,metalnessMap:U,roughnessMap:S,anisotropy:I,anisotropyMap:te,clearcoat:z,clearcoatMap:ue,clearcoatNormalMap:ce,clearcoatRoughnessMap:_e,dispersion:Q,iridescence:B,iridescenceMap:Ee,iridescenceThicknessMap:He,sheen:J,sheenColorMap:Ie,sheenRoughnessMap:xe,specularMap:qe,specularColorMap:et,specularIntensityMap:ct,transmission:Z,transmissionMap:ge,thicknessMap:Ne,gradientMap:Qe,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:pr,alphaTest:ha,alphaHash:hn,combine:p.combine,mapUv:re&&x(p.map.channel),aoMapUv:le&&x(p.aoMap.channel),lightMapUv:A&&x(p.lightMap.channel),bumpMapUv:T&&x(p.bumpMap.channel),normalMapUv:N&&x(p.normalMap.channel),displacementMapUv:D&&x(p.displacementMap.channel),emissiveMapUv:P&&x(p.emissiveMap.channel),metalnessMapUv:U&&x(p.metalnessMap.channel),roughnessMapUv:S&&x(p.roughnessMap.channel),anisotropyMapUv:te&&x(p.anisotropyMap.channel),clearcoatMapUv:ue&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(p.sheenRoughnessMap.channel),specularMapUv:qe&&x(p.specularMap.channel),specularColorMapUv:et&&x(p.specularColorMap.channel),specularIntensityMapUv:ct&&x(p.specularIntensityMap.channel),transmissionMapUv:ge&&x(p.transmissionMap.channel),thicknessMapUv:Ne&&x(p.thicknessMap.channel),alphaMapUv:pr&&x(p.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(N||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(re||pr),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ii,decodeVideoTexture:re&&p.map.isVideoTexture===!0&&ke.getTransfer(p.map.colorSpace)===Ke,decodeVideoTextureEmissive:P&&p.emissiveMap.isVideoTexture===!0&&ke.getTransfer(p.emissiveMap.colorSpace)===Ke,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Pn&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pn&&p.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return k.vertexUv1s=c.has(1),k.vertexUv2s=c.has(2),k.vertexUv3s=c.has(3),c.clear(),k},getProgramCacheKey:function(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let v in p.defines)_.push(v),_.push(p.defines[v]);return p.isRawShaderMaterial===!1&&((function(v,f){v.push(f.precision),v.push(f.outputColorSpace),v.push(f.envMapMode),v.push(f.envMapCubeUVHeight),v.push(f.mapUv),v.push(f.alphaMapUv),v.push(f.lightMapUv),v.push(f.aoMapUv),v.push(f.bumpMapUv),v.push(f.normalMapUv),v.push(f.displacementMapUv),v.push(f.emissiveMapUv),v.push(f.metalnessMapUv),v.push(f.roughnessMapUv),v.push(f.anisotropyMapUv),v.push(f.clearcoatMapUv),v.push(f.clearcoatNormalMapUv),v.push(f.clearcoatRoughnessMapUv),v.push(f.iridescenceMapUv),v.push(f.iridescenceThicknessMapUv),v.push(f.sheenColorMapUv),v.push(f.sheenRoughnessMapUv),v.push(f.specularMapUv),v.push(f.specularColorMapUv),v.push(f.specularIntensityMapUv),v.push(f.transmissionMapUv),v.push(f.thicknessMapUv),v.push(f.combine),v.push(f.fogExp2),v.push(f.sizeAttenuation),v.push(f.morphTargetsCount),v.push(f.morphAttributeCount),v.push(f.numDirLights),v.push(f.numPointLights),v.push(f.numSpotLights),v.push(f.numSpotLightMaps),v.push(f.numHemiLights),v.push(f.numRectAreaLights),v.push(f.numDirLightShadows),v.push(f.numPointLightShadows),v.push(f.numSpotLightShadows),v.push(f.numSpotLightShadowsWithMaps),v.push(f.numLightProbes),v.push(f.shadowMapType),v.push(f.toneMapping),v.push(f.numClippingPlanes),v.push(f.numClipIntersection),v.push(f.depthPacking)})(_,p),(function(v,f){o.disableAll(),f.supportsVertexTextures&&o.enable(0),f.instancing&&o.enable(1),f.instancingColor&&o.enable(2),f.instancingMorph&&o.enable(3),f.matcap&&o.enable(4),f.envMap&&o.enable(5),f.normalMapObjectSpace&&o.enable(6),f.normalMapTangentSpace&&o.enable(7),f.clearcoat&&o.enable(8),f.iridescence&&o.enable(9),f.alphaTest&&o.enable(10),f.vertexColors&&o.enable(11),f.vertexAlphas&&o.enable(12),f.vertexUv1s&&o.enable(13),f.vertexUv2s&&o.enable(14),f.vertexUv3s&&o.enable(15),f.vertexTangents&&o.enable(16),f.anisotropy&&o.enable(17),f.alphaHash&&o.enable(18),f.batching&&o.enable(19),f.dispersion&&o.enable(20),f.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),f.fog&&o.enable(0),f.useFog&&o.enable(1),f.flatShading&&o.enable(2),f.logarithmicDepthBuffer&&o.enable(3),f.reverseDepthBuffer&&o.enable(4),f.skinning&&o.enable(5),f.morphTargets&&o.enable(6),f.morphNormals&&o.enable(7),f.morphColors&&o.enable(8),f.premultipliedAlpha&&o.enable(9),f.shadowMapEnabled&&o.enable(10),f.doubleSided&&o.enable(11),f.flipSided&&o.enable(12),f.useDepthPacking&&o.enable(13),f.dithering&&o.enable(14),f.transmission&&o.enable(15),f.sheen&&o.enable(16),f.opaque&&o.enable(17),f.pointsUvs&&o.enable(18),f.decodeVideoTexture&&o.enable(19),f.decodeVideoTextureEmissive&&o.enable(20),f.alphaToCoverage&&o.enable(21),v.push(o.mask)})(_,p),_.push(i.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()},getUniforms:function(p){let _=g[p.type],v;if(_){let f=In[_];v=Df.clone(f.uniforms)}else v=p.uniforms;return v},acquireProgram:function(p,_){let v;for(let f=0,y=h.length;f<y;f++){let b=h[f];if(b.cacheKey===_){v=b,++v.usedTimes;break}}return v===void 0&&(v=new X0(i,_,p,s),h.push(v)),v},releaseProgram:function(p){if(--p.usedTimes==0){let _=h.indexOf(p);h[_]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function Z0(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function J0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||J0),n.length>1&&n.sort(o||Hd),r.length>1&&r.sort(o||Hd)}}}function K0(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new kd,i.set(e,[r])):t>=n.length?(r=new kd,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function $0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ye};break;case"SpotLight":t={position:new R,direction:new R,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}var Q0=0;function eg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tg(i){let e=new $0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let r=new R,s=new Me,a=new Me;return{setup:function(o){let l=0,c=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,d=0,m=0,g=0,x=0,p=0,_=0,v=0,f=0,y=0,b=0;o.sort(eg);for(let w=0,C=o.length;w<C;w++){let L=o[w],F=L.color,H=L.intensity,O=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=F.r*H,c+=F.g*H,h+=F.b*H;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],H);b++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Y=t.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=G,n.directionalShadowMatrix[u]=L.shadow.matrix,p++}n.directional[u]=V,u++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=O,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[m]=V;let q=L.shadow;if(L.map&&(n.spotLightMap[f]=L.map,f++,q.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[m]=q.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[m]=Y,n.spotShadowMap[m]=G,v++}m++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(.5*L.width,0,0),V.halfHeight.set(0,.5*L.height,0),n.rectArea[g]=V,g++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let q=L.shadow,Y=t.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[d]=Y,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=L.shadow.matrix,_++}n.point[d]=V,d++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(H),V.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[x]=V,x++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===m&&M.rectAreaLength===g&&M.hemiLength===x&&M.numDirectionalShadows===p&&M.numPointShadows===_&&M.numSpotShadows===v&&M.numSpotMaps===f&&M.numLightProbes===b||(n.directional.length=u,n.spot.length=m,n.rectArea.length=g,n.point.length=d,n.hemi.length=x,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+f-y,n.spotLightMap.length=f,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=b,M.directionalLength=u,M.pointLength=d,M.spotLength=m,M.rectAreaLength=g,M.hemiLength=x,M.numDirectionalShadows=p,M.numPointShadows=_,M.numSpotShadows=v,M.numSpotMaps=f,M.numLightProbes=b,n.version=Q0++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,m=0,g=l.matrixWorldInverse;for(let x=0,p=o.length;x<p;x++){let _=o[x];if(_.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),c++}else if(_.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),m++}}},state:n}}function Vd(i){let e=new tg(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function ng(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Vd(i),e.set(t,[s])):n>=r.length?(s=new Vd(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var Vc=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ig(i,e,t){let n=new Vr,r=new ee,s=new ee,a=new We,o=new Vc({depthPacking:3201}),l=new Gc,c={},h=t.maxTextureSize,u={[Bm]:1,[zm]:0,[Hm]:2},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function v(M,w){let C=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,C,d,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,C,m,x,null)}function f(M,w,C,L){let F=null,H=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)F=H;else if(F=C.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let O=F.uuid,G=w.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let q=V[G];q===void 0&&(q=F.clone(),V[G]=q,w.addEventListener("dispose",b)),F=q}return F.visible=w.visible,F.wireframe=w.wireframe,F.side=L===3?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],F.alphaMap=w.alphaMap,F.alphaTest=w.alphaTest,F.map=w.map,F.clipShadows=w.clipShadows,F.clippingPlanes=w.clippingPlanes,F.clipIntersection=w.clipIntersection,F.displacementMap=w.displacementMap,F.displacementScale=w.displacementScale,F.displacementBias=w.displacementBias,F.wireframeLinewidth=w.wireframeLinewidth,F.linewidth=w.linewidth,C.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(i.properties.get(F).light=C),F}function y(M,w,C,L,F){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let O=e.update(M),G=M.material;if(Array.isArray(G)){let V=O.groups;for(let q=0,Y=V.length;q<Y;q++){let ne=V[q],ie=G[ne.materialIndex];if(ie&&ie.visible){let fe=f(M,ie,L,F);M.onBeforeShadow(i,M,w,C,O,fe,ne),i.renderBufferDirect(C,null,O,fe,M,ne),M.onAfterShadow(i,M,w,C,O,fe,ne)}}}else if(G.visible){let V=f(M,G,L,F);M.onBeforeShadow(i,M,w,C,O,V,null),i.renderBufferDirect(C,null,O,V,M,null),M.onAfterShadow(i,M,w,C,O,V,null)}}let H=M.children;for(let O=0,G=H.length;O<G;O++)y(H[O],w,C,L,F)}function b(M){M.target.removeEventListener("dispose",b);for(let w in c){let C=c[w],L=M.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}this.render=function(M,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let L=i.getRenderTarget(),F=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),O=i.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=_!==3&&this.type===3,V=_===3&&this.type!==3;for(let q=0,Y=M.length;q<Y;q++){let ne=M[q],ie=ne.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let fe=ie.getFrameExtents();if(r.multiply(fe),s.copy(ie.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,ie.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,ie.mapSize.y=s.y)),ie.map===null||G===!0||V===!0){let K=this.type!==3?{minFilter:_n,magFilter:_n}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Mn(r.x,r.y,K),ie.map.texture.name=ne.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let ae=ie.getViewportCount();for(let K=0;K<ae;K++){let re=ie.getViewport(K);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),O.viewport(a),ie.updateMatrices(ne,K),n=ie.getFrustum(),y(w,C,ie.camera,ne,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&v(ie,C),ie.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(L,F,H)}}var rg={[tf]:1,[rf]:6,[af]:7,[sf]:5,[nf]:0,[lf]:2,[cf]:4,[of]:3};function sg(i,e){let t=new function(){let S=!1,I=new We,z=null,Q=new We(0,0,0,0);return{setMask:function(B){z===B||S||(i.colorMask(B,B,B,B),z=B)},setLocked:function(B){S=B},setClear:function(B,J,Z,te,ue){ue===!0&&(B*=te,J*=te,Z*=te),I.set(B,J,Z,te),Q.equals(I)===!1&&(i.clearColor(B,J,Z,te),Q.copy(I))},reset:function(){S=!1,z=null,Q.set(-1,0,0,0)}}},n=new function(){let S=!1,I=!1,z=null,Q=null,B=null;return{setReversed:function(J){if(I!==J){let Z=e.get("EXT_clip_control");I?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let te=B;B=null,this.setClear(te)}I=J},getReversed:function(){return I},setTest:function(J){J?me(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(J){z===J||S||(i.depthMask(J),z=J)},setFunc:function(J){if(I&&(J=rg[J]),Q!==J){switch(J){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}Q=J}},setLocked:function(J){S=J},setClear:function(J){B!==J&&(I&&(J=1-J),i.clearDepth(J),B=J)},reset:function(){S=!1,z=null,Q=null,B=null,I=!1}}},r=new function(){let S=!1,I=null,z=null,Q=null,B=null,J=null,Z=null,te=null,ue=null;return{setTest:function(ce){S||(ce?me(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ce){I===ce||S||(i.stencilMask(ce),I=ce)},setFunc:function(ce,_e,Ee){z===ce&&Q===_e&&B===Ee||(i.stencilFunc(ce,_e,Ee),z=ce,Q=_e,B=Ee)},setOp:function(ce,_e,Ee){J===ce&&Z===_e&&te===Ee||(i.stencilOp(ce,_e,Ee),J=ce,Z=_e,te=Ee)},setLocked:function(ce){S=ce},setClear:function(ce){ue!==ce&&(i.clearStencil(ce),ue=ce)},reset:function(){S=!1,I=null,z=null,Q=null,B=null,J=null,Z=null,te=null,ue=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,g=null,x=null,p=null,_=null,v=null,f=null,y=new ye(0,0,0),b=0,M=!1,w=null,C=null,L=null,F=null,H=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=V>=1):q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=V>=2);let Y=null,ne={},ie=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),ae=new We().fromArray(ie),K=new We().fromArray(fe);function re(S,I,z,Q){let B=new Uint8Array(4),J=i.createTexture();i.bindTexture(S,J),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<z;Z++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(I+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return J}let de={};function me(S){o[S]!==!0&&(i.enable(S),o[S]=!0)}function le(S){o[S]!==!1&&(i.disable(S),o[S]=!1)}de[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),me(i.DEPTH_TEST),n.setFunc(3),D(!1),P(1),me(i.CULL_FACE),N(0);let A={[Gi]:i.FUNC_ADD,[km]:i.FUNC_SUBTRACT,[Vm]:i.FUNC_REVERSE_SUBTRACT};A[103]=i.MIN,A[104]=i.MAX;let T={[Gm]:i.ZERO,[_o]:i.ONE,[Wm]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[Jm]:i.SRC_ALPHA_SATURATE,[Ym]:i.DST_COLOR,[Xm]:i.DST_ALPHA,[jm]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[Zm]:i.ONE_MINUS_DST_COLOR,[qm]:i.ONE_MINUS_DST_ALPHA,[Km]:i.CONSTANT_COLOR,[$m]:i.ONE_MINUS_CONSTANT_COLOR,[Qm]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function N(S,I,z,Q,B,J,Z,te,ue,ce){if(S!==0){if(d===!1&&(me(i.BLEND),d=!0),S===5)B=B||I,J=J||z,Z=Z||Q,I===g&&B===_||(i.blendEquationSeparate(A[I],A[B]),g=I,_=B),z===x&&Q===p&&J===v&&Z===f||(i.blendFuncSeparate(T[z],T[Q],T[J],T[Z]),x=z,p=Q,v=J,f=Z),te.equals(y)!==!1&&ue===b||(i.blendColor(te.r,te.g,te.b,ue),y.copy(te),b=ue),m=S,M=!1;else if(S!==m||ce!==M){if(g===Gi&&_===Gi||(i.blendEquation(i.FUNC_ADD),g=Gi,_=Gi),ce)switch(S){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}x=null,p=null,v=null,f=null,y.set(0,0,0),b=0,m=S,M=ce}}else d===!0&&(le(i.BLEND),d=!1)}function D(S){w!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),w=S)}function P(S){S!==0?(me(i.CULL_FACE),S!==C&&(S===1?i.cullFace(i.BACK):S===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),C=S}function U(S,I,z){S?(me(i.POLYGON_OFFSET_FILL),F===I&&H===z||(i.polygonOffset(I,z),F=I,H=z)):le(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:me,disable:le,bindFramebuffer:function(S,I){return l[S]!==I&&(i.bindFramebuffer(S,I),l[S]=I,S===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=I),S===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(S,I){let z=h,Q=!1;if(S){z=c.get(I),z===void 0&&(z=[],c.set(I,z));let B=S.textures;if(z.length!==B.length||z[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Z=B.length;J<Z;J++)z[J]=i.COLOR_ATTACHMENT0+J;z.length=B.length,Q=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,Q=!0);Q&&i.drawBuffers(z)},useProgram:function(S){return u!==S&&(i.useProgram(S),u=S,!0)},setBlending:N,setMaterial:function(S,I){S.side===2?le(i.CULL_FACE):me(i.CULL_FACE);let z=S.side===1;I&&(z=!z),D(z),S.blending===1&&S.transparent===!1?N(0):N(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let Q=S.stencilWrite;r.setTest(Q),Q&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),U(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:D,setCullFace:P,setLineWidth:function(S){S!==L&&(G&&i.lineWidth(S),L=S)},setPolygonOffset:U,setScissorTest:function(S){S?me(i.SCISSOR_TEST):le(i.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=i.TEXTURE0+O-1),Y!==S&&(i.activeTexture(S),Y=S)},bindTexture:function(S,I,z){z===void 0&&(z=Y===null?i.TEXTURE0+O-1:Y);let Q=ne[z];Q===void 0&&(Q={type:void 0,texture:void 0},ne[z]=Q),Q.type===S&&Q.texture===I||(Y!==z&&(i.activeTexture(z),Y=z),i.bindTexture(S,I||de[S]),Q.type=S,Q.texture=I)},unbindTexture:function(){let S=ne[Y];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,I){let z=a.get(I);z===void 0&&(z=new WeakMap,a.set(I,z));let Q=z.get(S);Q===void 0&&(Q=i.getUniformBlockIndex(I,S.name),z.set(S,Q))},uniformBlockBinding:function(S,I){let z=a.get(I).get(S);s.get(I)!==z&&(i.uniformBlockBinding(I,z,S.__bindingPointIndex),s.set(I,z))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ae.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),ae.copy(S))},viewport:function(S){K.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),K.copy(S))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},Y=null,ne={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,g=null,x=null,p=null,_=null,v=null,f=null,y=new ye(0,0,0),b=0,M=!1,w=null,C=null,L=null,F=null,H=null,ae.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Gd(i,e,t,n){let r=(function(s){switch(s){case pi:case pp:return{byteLength:1,components:1};case bs:case mp:case $i:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case Kn:case Ch:case Dn:return{byteLength:4,components:1};case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case gp:case _p:return i*e;case xp:return i*e*2;case yp:case Ih:return i*e/r.components*r.byteLength;case Mp:case Uh:return i*e*2/r.components*r.byteLength;case vp:return i*e*3/r.components*r.byteLength;case Kt:case Dh:return i*e*4/r.components*r.byteLength;case ja:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case sc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Za:case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bp:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):ws("canvas")}function x(A,T,N){let D=1,P=le(A);if((P.width>N||P.height>N)&&(D=N/Math.max(P.width,P.height)),D<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let U=Math.floor(D*P.width),S=Math.floor(D*P.height);u===void 0&&(u=g(U,S));let I=T?g(U,S):u;return I.width=U,I.height=S,I.getContext("2d").drawImage(A,0,0,U,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+U+"x"+S+")."),I}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),A}return A}function p(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(A,T,N,D,P=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=T;if(T===i.RED&&(N===i.FLOAT&&(U=i.R32F),N===i.HALF_FLOAT&&(U=i.R16F),N===i.UNSIGNED_BYTE&&(U=i.R8)),T===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.R8UI),N===i.UNSIGNED_SHORT&&(U=i.R16UI),N===i.UNSIGNED_INT&&(U=i.R32UI),N===i.BYTE&&(U=i.R8I),N===i.SHORT&&(U=i.R16I),N===i.INT&&(U=i.R32I)),T===i.RG&&(N===i.FLOAT&&(U=i.RG32F),N===i.HALF_FLOAT&&(U=i.RG16F),N===i.UNSIGNED_BYTE&&(U=i.RG8)),T===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.RG8UI),N===i.UNSIGNED_SHORT&&(U=i.RG16UI),N===i.UNSIGNED_INT&&(U=i.RG32UI),N===i.BYTE&&(U=i.RG8I),N===i.SHORT&&(U=i.RG16I),N===i.INT&&(U=i.RG32I)),T===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.RGB8UI),N===i.UNSIGNED_SHORT&&(U=i.RGB16UI),N===i.UNSIGNED_INT&&(U=i.RGB32UI),N===i.BYTE&&(U=i.RGB8I),N===i.SHORT&&(U=i.RGB16I),N===i.INT&&(U=i.RGB32I)),T===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),N===i.UNSIGNED_INT&&(U=i.RGBA32UI),N===i.BYTE&&(U=i.RGBA8I),N===i.SHORT&&(U=i.RGBA16I),N===i.INT&&(U=i.RGBA32I)),T===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),T===i.RGBA){let S=P?yo:ke.getTransfer(D);N===i.FLOAT&&(U=i.RGBA32F),N===i.HALF_FLOAT&&(U=i.RGBA16F),N===i.UNSIGNED_BYTE&&(U=S===Ke?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return U!==i.R16F&&U!==i.R32F&&U!==i.RG16F&&U!==i.RG32F&&U!==i.RGBA16F&&U!==i.RGBA32F||e.get("EXT_color_buffer_float"),U}function y(A,T){let N;return A?T===null||T===Kn||T===Fr?N=i.DEPTH24_STENCIL8:T===Dn?N=i.DEPTH32F_STENCIL8:T===bs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Fr?N=i.DEPTH_COMPONENT24:T===Dn?N=i.DEPTH_COMPONENT32F:T===bs&&(N=i.DEPTH_COMPONENT16),N}function b(A,T){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function M(A){let T=A.target;T.removeEventListener("dispose",M),(function(N){let D=n.get(N);if(D.__webglInit===void 0)return;let P=N.source,U=d.get(P);if(U){let S=U[D.__cacheKey];S.usedTimes--,S.usedTimes===0&&C(N),Object.keys(U).length===0&&d.delete(P)}n.remove(N)})(T),T.isVideoTexture&&h.delete(T)}function w(A){let T=A.target;T.removeEventListener("dispose",w),(function(N){let D=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(D.__webglFramebuffer[U]))for(let S=0;S<D.__webglFramebuffer[U].length;S++)i.deleteFramebuffer(D.__webglFramebuffer[U][S]);else i.deleteFramebuffer(D.__webglFramebuffer[U]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[U])}else{if(Array.isArray(D.__webglFramebuffer))for(let U=0;U<D.__webglFramebuffer.length;U++)i.deleteFramebuffer(D.__webglFramebuffer[U]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let U=0;U<D.__webglColorRenderbuffer.length;U++)D.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[U]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let P=N.textures;for(let U=0,S=P.length;U<S;U++){let I=n.get(P[U]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(P[U])}n.remove(N)})(T)}function C(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let N=A.source;delete d.get(N)[T.__cacheKey],a.memory.textures--}let L=0;function F(A,T){let N=n.get(A);if(A.isVideoTexture&&(function(D){let P=a.render.frame;h.get(D)!==P&&(h.set(D,P),D.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){let D=A.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(D.complete!==!1)return void Y(N,A,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+T)}let H={[yn]:i.REPEAT,[Ms]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},O={[_n]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},G={[df]:i.NEVER,[xf]:i.ALWAYS,[pf]:i.LESS,[ff]:i.LEQUAL,[mf]:i.EQUAL,[_f]:i.GEQUAL,[gf]:i.GREATER,[vf]:i.NOTEQUAL};function V(A,T){if(T.type!==Dn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==nn&&T.magFilter!==pl&&T.magFilter!==pa&&T.magFilter!==Zn&&T.minFilter!==nn&&T.minFilter!==pl&&T.minFilter!==pa&&T.minFilter!==Zn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,H[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,H[T.wrapT]),A!==i.TEXTURE_3D&&A!==i.TEXTURE_2D_ARRAY||i.texParameteri(A,i.TEXTURE_WRAP_R,H[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,O[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==pa&&T.minFilter!==Zn||T.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function q(A,T){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",M));let D=T.source,P=d.get(D);P===void 0&&(P={},d.set(D,P));let U=(function(S){let I=[];return I.push(S.wrapS),I.push(S.wrapT),I.push(S.wrapR||0),I.push(S.magFilter),I.push(S.minFilter),I.push(S.anisotropy),I.push(S.internalFormat),I.push(S.format),I.push(S.type),I.push(S.generateMipmaps),I.push(S.premultiplyAlpha),I.push(S.flipY),I.push(S.unpackAlignment),I.push(S.colorSpace),I.join()})(T);if(U!==A.__cacheKey){P[U]===void 0&&(P[U]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),P[U].usedTimes++;let S=P[A.__cacheKey];S!==void 0&&(P[A.__cacheKey].usedTimes--,S.usedTimes===0&&C(T)),A.__cacheKey=U,A.__webglTexture=P[U].texture}return N}function Y(A,T,N){let D=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(D=i.TEXTURE_3D);let P=q(A,T),U=T.source;t.bindTexture(D,A.__webglTexture,i.TEXTURE0+N);let S=n.get(U);if(U.version!==S.__version||P===!0){t.activeTexture(i.TEXTURE0+N);let I=ke.getPrimaries(ke.workingColorSpace),z=T.colorSpace===qn?null:ke.getPrimaries(T.colorSpace),Q=T.colorSpace===qn||I===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let B=x(T.image,!1,r.maxTextureSize);B=me(T,B);let J=s.convert(T.format,T.colorSpace),Z=s.convert(T.type),te,ue=f(T.internalFormat,J,Z,T.colorSpace,T.isVideoTexture);V(D,T);let ce=T.mipmaps,_e=T.isVideoTexture!==!0,Ee=S.__version===void 0||P===!0,He=U.dataReady,Ie=b(T,B);if(T.isDepthTexture)ue=y(T.format===Br,T.type),Ee&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ue,B.width,B.height):t.texImage2D(i.TEXTURE_2D,0,ue,B.width,B.height,0,J,Z,null));else if(T.isDataTexture)if(ce.length>0){_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ie,ue,ce[0].width,ce[0].height);for(let xe=0,qe=ce.length;xe<qe;xe++)te=ce[xe],_e?He&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,te.width,te.height,J,Z,te.data):t.texImage2D(i.TEXTURE_2D,xe,ue,te.width,te.height,0,J,Z,te.data);T.generateMipmaps=!1}else _e?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ie,ue,B.width,B.height),He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,J,Z,B.data)):t.texImage2D(i.TEXTURE_2D,0,ue,B.width,B.height,0,J,Z,B.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ue,ce[0].width,ce[0].height,B.depth);for(let xe=0,qe=ce.length;xe<qe;xe++)if(te=ce[xe],T.format!==Kt)if(J!==null)if(_e){if(He)if(T.layerUpdates.size>0){let et=Gd(te.width,te.height,T.format,T.type);for(let ct of T.layerUpdates){let ge=te.data.subarray(ct*et/te.data.BYTES_PER_ELEMENT,(ct+1)*et/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,ct,te.width,te.height,1,J,ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,te.width,te.height,B.depth,J,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ue,te.width,te.height,B.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,te.width,te.height,B.depth,J,Z,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ue,te.width,te.height,B.depth,0,J,Z,te.data)}else{_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ie,ue,ce[0].width,ce[0].height);for(let xe=0,qe=ce.length;xe<qe;xe++)te=ce[xe],T.format!==Kt?J!==null?_e?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,te.width,te.height,J,te.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ue,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?He&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,te.width,te.height,J,Z,te.data):t.texImage2D(i.TEXTURE_2D,xe,ue,te.width,te.height,0,J,Z,te.data)}else if(T.isDataArrayTexture)if(_e){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ue,B.width,B.height,B.depth),He)if(T.layerUpdates.size>0){let xe=Gd(B.width,B.height,T.format,T.type);for(let qe of T.layerUpdates){let et=B.data.subarray(qe*xe/B.data.BYTES_PER_ELEMENT,(qe+1)*xe/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,B.width,B.height,1,J,Z,et)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,J,Z,B.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,B.width,B.height,B.depth,0,J,Z,B.data);else if(T.isData3DTexture)_e?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ie,ue,B.width,B.height,B.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,J,Z,B.data)):t.texImage3D(i.TEXTURE_3D,0,ue,B.width,B.height,B.depth,0,J,Z,B.data);else if(T.isFramebufferTexture){if(Ee)if(_e)t.texStorage2D(i.TEXTURE_2D,Ie,ue,B.width,B.height);else{let xe=B.width,qe=B.height;for(let et=0;et<Ie;et++)t.texImage2D(i.TEXTURE_2D,et,ue,xe,qe,0,J,Z,null),xe>>=1,qe>>=1}}else if(ce.length>0){if(_e&&Ee){let xe=le(ce[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ue,xe.width,xe.height)}for(let xe=0,qe=ce.length;xe<qe;xe++)te=ce[xe],_e?He&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,J,Z,te):t.texImage2D(i.TEXTURE_2D,xe,ue,J,Z,te);T.generateMipmaps=!1}else if(_e){if(Ee){let xe=le(B);t.texStorage2D(i.TEXTURE_2D,Ie,ue,xe.width,xe.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,Z,B)}else t.texImage2D(i.TEXTURE_2D,0,ue,J,Z,B);p(T)&&_(D),S.__version=U.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ne(A,T,N,D,P,U){let S=s.convert(N.format,N.colorSpace),I=s.convert(N.type),z=f(N.internalFormat,S,I,N.colorSpace),Q=n.get(T),B=n.get(N);if(B.__renderTarget=T,!Q.__hasExternalTextures){let J=Math.max(1,T.width>>U),Z=Math.max(1,T.height>>U);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,U,z,J,Z,T.depth,0,S,I,null):t.texImage2D(P,U,z,J,Z,0,S,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),de(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,P,B.__webglTexture,0,re(T)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,P,B.__webglTexture,U),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(A,T,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let D=T.depthTexture,P=D&&D.isDepthTexture?D.type:null,U=y(T.stencilBuffer,P),S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=re(T);de(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,U,T.width,T.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,U,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,U,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,A)}else{let D=T.textures;for(let P=0;P<D.length;P++){let U=D[P],S=s.convert(U.format,U.colorSpace),I=s.convert(U.type),z=f(U.internalFormat,S,I,U.colorSpace),Q=re(T);N&&de(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,z,T.width,T.height):de(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,z,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(A){let T=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let D=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),D){let P=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,D.removeEventListener("dispose",P)};D.addEventListener("dispose",P),T.__depthDisposeCallback=P}T.__boundDepthTexture=D}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(P.depthTexture);U.__renderTarget=P,U.__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),F(P.depthTexture,0);let S=U.__webglTexture,I=re(P);if(P.depthTexture.format===Ss)de(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else{if(P.depthTexture.format!==Br)throw new Error("Unknown depthTexture format");de(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0)}})(T.__webglFramebuffer,A)}else if(N){T.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[D]),T.__webglDepthbuffer[D]===void 0)T.__webglDepthbuffer[D]=i.createRenderbuffer(),ie(T.__webglDepthbuffer[D],A,!1);else{let P=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=T.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,U)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ie(T.__webglDepthbuffer,A,!1);else{let D=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,P)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ae=[],K=[];function re(A){return Math.min(r.maxSamples,A.samples)}function de(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(A,T){let N=A.colorSpace,D=A.format,P=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Yr&&N!==qn&&(ke.getTransfer(N)===Ke?D===Kt&&P===pi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),T}function le(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=L;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),L+=1,A},this.resetTextureUnits=function(){L=0},this.setTexture2D=F,this.setTexture2DArray=function(A,T){let N=n.get(A);A.version>0&&N.__version!==A.version?Y(N,A,T):t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+T)},this.setTexture3D=function(A,T){let N=n.get(A);A.version>0&&N.__version!==A.version?Y(N,A,T):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+T)},this.setTextureCube=function(A,T){let N=n.get(A);A.version>0&&N.__version!==A.version?(function(D,P,U){if(P.image.length!==6)return;let S=q(D,P),I=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+U);let z=n.get(I);if(I.version!==z.__version||S===!0){t.activeTexture(i.TEXTURE0+U);let Q=ke.getPrimaries(ke.workingColorSpace),B=P.colorSpace===qn?null:ke.getPrimaries(P.colorSpace),J=P.colorSpace===qn||Q===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Z=P.isCompressedTexture||P.image[0].isCompressedTexture,te=P.image[0]&&P.image[0].isDataTexture,ue=[];for(let ge=0;ge<6;ge++)ue[ge]=Z||te?te?P.image[ge].image:P.image[ge]:x(P.image[ge],!0,r.maxCubemapSize),ue[ge]=me(P,ue[ge]);let ce=ue[0],_e=s.convert(P.format,P.colorSpace),Ee=s.convert(P.type),He=f(P.internalFormat,_e,Ee,P.colorSpace),Ie=P.isVideoTexture!==!0,xe=z.__version===void 0||S===!0,qe=I.dataReady,et,ct=b(P,ce);if(V(i.TEXTURE_CUBE_MAP,P),Z){Ie&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,He,ce.width,ce.height);for(let ge=0;ge<6;ge++){et=ue[ge].mipmaps;for(let Ne=0;Ne<et.length;Ne++){let Qe=et[Ne];P.format!==Kt?_e!==null?Ie?qe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,Qe.width,Qe.height,_e,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,He,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,Qe.width,Qe.height,_e,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,He,Qe.width,Qe.height,0,_e,Ee,Qe.data)}}}else{if(et=P.mipmaps,Ie&&xe){et.length>0&&ct++;let ge=le(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,He,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(te){Ie?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue[ge].width,ue[ge].height,_e,Ee,ue[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,He,ue[ge].width,ue[ge].height,0,_e,Ee,ue[ge].data);for(let Ne=0;Ne<et.length;Ne++){let Qe=et[Ne].image[ge].image;Ie?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,Qe.width,Qe.height,_e,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,He,Qe.width,Qe.height,0,_e,Ee,Qe.data)}}else{Ie?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,_e,Ee,ue[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,He,_e,Ee,ue[ge]);for(let Ne=0;Ne<et.length;Ne++){let Qe=et[Ne];Ie?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,_e,Ee,Qe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,He,_e,Ee,Qe.image[ge])}}}p(P)&&_(i.TEXTURE_CUBE_MAP),z.__version=I.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version})(N,A,T):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+T)},this.rebindTextures=function(A,T,N){let D=n.get(A);T!==void 0&&ne(D.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&fe(A)},this.setupRenderTarget=function(A){let T=A.texture,N=n.get(A),D=n.get(T);A.addEventListener("dispose",w);let P=A.textures,U=A.isWebGLCubeRenderTarget===!0,S=P.length>1;if(S||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=T.version,a.memory.textures++),U){N.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){N.__webglFramebuffer[I]=[];for(let z=0;z<T.mipmaps.length;z++)N.__webglFramebuffer[I][z]=i.createFramebuffer()}else N.__webglFramebuffer[I]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){N.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)N.__webglFramebuffer[I]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(S)for(let I=0,z=P.length;I<z;I++){let Q=n.get(P[I]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let I=0;I<P.length;I++){let z=P[I];N.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[I]);let Q=s.convert(z.format,z.colorSpace),B=s.convert(z.type),J=f(z.internalFormat,Q,B,z.colorSpace,A.isXRRenderTarget===!0),Z=re(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,N.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),V(i.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let z=0;z<T.mipmaps.length;z++)ne(N.__webglFramebuffer[I][z],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,z);else ne(N.__webglFramebuffer[I],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);p(T)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let I=0,z=P.length;I<z;I++){let Q=P[I],B=n.get(Q);t.bindTexture(i.TEXTURE_2D,B.__webglTexture),V(i.TEXTURE_2D,Q),ne(N.__webglFramebuffer,A,Q,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,0),p(Q)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,D.__webglTexture),V(I,T),T.mipmaps&&T.mipmaps.length>0)for(let z=0;z<T.mipmaps.length;z++)ne(N.__webglFramebuffer[z],A,T,i.COLOR_ATTACHMENT0,I,z);else ne(N.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,I,0);p(T)&&_(I),t.unbindTexture()}A.depthBuffer&&fe(A)},this.updateRenderTargetMipmap=function(A){let T=A.textures;for(let N=0,D=T.length;N<D;N++){let P=T[N];if(p(P)){let U=v(A),S=n.get(P).__webglTexture;t.bindTexture(U,S),_(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(de(A)===!1){let T=A.textures,N=A.width,D=A.height,P=i.COLOR_BUFFER_BIT,U=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=n.get(A),I=T.length>1;if(I)for(let z=0;z<T.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let z=0;z<T.length;z++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S.__webglColorRenderbuffer[z]);let Q=n.get(T[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,N,D,0,0,N,D,P,i.NEAREST),l===!0&&(ae.length=0,K.length=0,ae.push(i.COLOR_ATTACHMENT0+z),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ae.push(U),K.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let z=0;z<T.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,S.__webglColorRenderbuffer[z]);let Q=n.get(T[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=de}function og(i,e){return{convert:function(t,n=""){let r,s=ke.getTransfer(n);if(t===pi)return i.UNSIGNED_BYTE;if(t===Ph)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===fp)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===pp)return i.BYTE;if(t===mp)return i.SHORT;if(t===bs)return i.UNSIGNED_SHORT;if(t===Ch)return i.INT;if(t===Kn)return i.UNSIGNED_INT;if(t===Dn)return i.FLOAT;if(t===$i)return i.HALF_FLOAT;if(t===gp)return i.ALPHA;if(t===vp)return i.RGB;if(t===Kt)return i.RGBA;if(t===_p)return i.LUMINANCE;if(t===xp)return i.LUMINANCE_ALPHA;if(t===Ss)return i.DEPTH_COMPONENT;if(t===Br)return i.DEPTH_STENCIL;if(t===yp)return i.RED;if(t===Ih)return i.RED_INTEGER;if(t===Mp)return i.RG;if(t===Uh)return i.RG_INTEGER;if(t===Dh)return i.RGBA_INTEGER;if(t===ja||t===Xa||t===qa||t===Ya)if(s===Ke){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===nc||t===ic||t===rc||t===sc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ac||t===oc||t===lc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===ac||t===oc)return s===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===lc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===cc||t===hc||t===uc||t===dc||t===pc||t===mc||t===fc||t===gc||t===vc||t===_c||t===xc||t===yc||t===Mc||t===bc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===cc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===uc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===dc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===pc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===mc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===fc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===gc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===vc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_c)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===xc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Mc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===bc)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Za||t===Sc||t===wc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Za)return s===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===bp||t===Ec||t===Tc||t===Ac){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Fr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Wc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),_=this._getHandJoint(c,x);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Gt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends mi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,x=new jc,p=t.getContextAttributes(),_=null,v=null,f=[],y=[],b=new ee,M=null,w=new Ft;w.viewport=new We;let C=new Ft;C.viewport=new We;let L=[w,C],F=new Wc,H=null,O=null;function G(K){let re=y.indexOf(K.inputSource);if(re===-1)return;let de=f[re];de!==void 0&&(de.update(K.inputSource,K.frame,c||a),de.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",q);for(let K=0;K<f.length;K++){let re=y[K];re!==null&&(y[K]=null,f[K].disconnect(re))}H=null,O=null,x.reset(),e.setRenderTarget(_),m=null,d=null,u=null,r=null,v=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function q(K){for(let re=0;re<K.removed.length;re++){let de=K.removed[re],me=y.indexOf(de);me>=0&&(y[me]=null,f[me].disconnect(de))}for(let re=0;re<K.added.length;re++){let de=K.added[re],me=y.indexOf(de);if(me===-1){for(let A=0;A<f.length;A++){if(A>=y.length){y.push(de),me=A;break}if(y[A]===null){y[A]=de,me=A;break}}if(me===-1)break}let le=f[me];le&&le.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=f[K];return re===void 0&&(re=new _s,f[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=f[K];return re===void 0&&(re=new _s,f[K]=re),re.getGripSpace()},this.getHand=function(K){let re=f[K];return re===void 0&&(re=new _s,f[K]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",V),r.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Mn(m.framebufferWidth,m.framebufferHeight,{format:Kt,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,de=null,me=null;p.depth&&(me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Br:Ss,de=p.stencil?Fr:Kn);let le={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Mn(d.textureWidth,d.textureHeight,{format:Kt,type:pi,depthTexture:new Wr(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let Y=new R,ne=new R;function ie(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let re=K.near,de=K.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(de=x.depthFar)),F.near=C.near=w.near=re,F.far=C.far=w.far=de,H===F.near&&O===F.far||(r.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,O=F.far),w.layers.mask=2|K.layers.mask,C.layers.mask=4|K.layers.mask,F.layers.mask=w.layers.mask|C.layers.mask;let me=K.parent,le=F.cameras;ie(F,me);for(let A=0;A<le.length;A++)ie(le[A],me);le.length===2?(function(A,T,N){Y.setFromMatrixPosition(T.matrixWorld),ne.setFromMatrixPosition(N.matrixWorld);let D=Y.distanceTo(ne),P=T.projectionMatrix.elements,U=N.projectionMatrix.elements,S=P[14]/(P[10]-1),I=P[14]/(P[10]+1),z=(P[9]+1)/P[5],Q=(P[9]-1)/P[5],B=(P[8]-1)/P[0],J=(U[8]+1)/U[0],Z=S*B,te=S*J,ue=D/(-B+J),ce=ue*-B;if(T.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(ce),A.translateZ(ue),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),P[10]===-1)A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let _e=S+ue,Ee=I+ue,He=Z-ce,Ie=te+(D-ce),xe=z*I/Ee*_e,qe=Q*I/Ee*_e;A.projectionMatrix.makePerspective(He,Ie,xe,qe,_e,Ee),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(F,w,C):F.projectionMatrix.copy(w.projectionMatrix),(function(A,T,N){N===null?A.matrix.copy(T.matrixWorld):(A.matrix.copy(N.matrixWorld),A.matrix.invert(),A.matrix.multiply(T.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Lc*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(K,F,me)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||m!==null)return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)};let fe=null,ae=new Ap;ae.setAnimationLoop((function(K,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let de=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let me=!1;de.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let A=0;A<de.length;A++){let T=de[A],N=null;if(m!==null)N=m.getViewport(T);else{let P=u.getViewSubImage(d,T);N=P.viewport,A===0&&(e.setRenderTargetTextures(v,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(v))}let D=L[A];D===void 0&&(D=new Ft,D.layers.enable(A),D.viewport=new We,L[A]=D),D.matrix.fromArray(T.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(T.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(N.x,N.y,N.width,N.height),A===0&&(F.matrix.copy(D.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(D)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){let A=u.getDepthInformation(de[0]);A&&A.isValid&&A.texture&&x.init(e,A,r.renderState)}}for(let de=0;de<f.length;de++){let me=y[de],le=f[de];me!==null&&le!==void 0&&le.update(me,re,c||a)}fe&&fe(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null})),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},ki=new Fn,cg=new Me;function hg(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,ki.copy(l),ki.x*=-1,ki.y*=-1,ki.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),r.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(ki)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Tp(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ug(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,m,g){let x=u.value,p=d+"_"+m;if(g[p]===void 0)return g[p]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let _=g[p];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return g[p]=x,!0}else if(_.equals(x)===!1)return _.copy(x),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=a.indexOf(d.__bindingPointIndex);a.splice(m,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let m=d.program;n.uniformBlockBinding(u,m)},update:function(u,d){let m=r[u.id];m===void 0&&((function(p){let _=p.uniforms,v=0,f=16;for(let b=0,M=_.length;b<M;b++){let w=Array.isArray(_[b])?_[b]:[_[b]];for(let C=0,L=w.length;C<L;C++){let F=w[C],H=Array.isArray(F.value)?F.value:[F.value];for(let O=0,G=H.length;O<G;O++){let V=c(H[O]),q=v%f,Y=q%V.boundary,ne=q+Y;v+=Y,ne!==0&&f-ne<V.storage&&(v+=f-ne),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=V.storage}}}let y=v%f;y>0&&(v+=f-y),p.__size=v,p.__cache={}})(u),m=(function(p){let _=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=_;let v=i.createBuffer(),f=p.__size,y=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,f,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v})(u),r[u.id]=m,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let x=e.render.frame;s[u.id]!==x&&((function(p){let _=r[p.id],v=p.uniforms,f=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,b=v.length;y<b;y++){let M=Array.isArray(v[y])?v[y]:[v[y]];for(let w=0,C=M.length;w<C;w++){let L=M[w];if(l(L,y,w,f)===!0){let F=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],O=0;for(let G=0;G<H.length;G++){let V=H[G],q=c(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+O,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=x)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var As=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,m;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),p=null,_=null,v=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,M=0,w=0,C=null,L=-1,F=null,H=new We,O=new We,G=null,V=new ye(0),q=0,Y=t.width,ne=t.height,ie=1,fe=null,ae=null,K=new We(0,0,Y,ne),re=new We(0,0,Y,ne),de=!1,me=new Vr,le=!1,A=!1,T=new Me,N=new Me,D=new R,P=new We,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function I(){return C===null?ie:1}let z,Q,B,J,Z,te,ue,ce,_e,Ee,He,Ie,xe,qe,et,ct,ge,Ne,Qe,pr,ha,hn,Pn,Ii,k=n;function ss(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Uu,!1),t.addEventListener("webglcontextrestored",Du,!1),t.addEventListener("webglcontextcreationerror",Nu,!1),k===null){let W="webgl2";if(k=ss(W,E),k===null)throw ss(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Iu(){z=new Xf(k),z.init(),hn=new og(k,z),Q=new Vf(k,z,e,hn),B=new sg(k,z),Q.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),J=new Zf(k),Z=new Z0,te=new ag(k,z,B,Z,Q,hn,J),ue=new Wf(y),ce=new jf(y),_e=new Ff(k),Pn=new Hf(k,_e),Ee=new qf(k,_e,J,Pn),He=new Kf(k,Ee,_e,J),Qe=new Jf(k,Q,te),ct=new Gf(Z),Ie=new Y0(y,ue,ce,z,Q,Pn,ct),xe=new hg(y,Z),qe=new K0,et=new ng(z),Ne=new zf(y,ue,ce,B,He,m,l),ge=new ig(y,He,Q),Ii=new ug(k,J,Q,B),pr=new kf(k,z,J),ha=new Yf(k,z,J),J.programs=Ie.programs,y.capabilities=Q,y.extensions=z,y.properties=Z,y.renderLists=qe,y.shadowMap=ge,y.state=B,y.info=J}Iu();let wt=new Xc(y,k);function Uu(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Du(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=J.autoReset,W=ge.enabled,X=ge.autoUpdate,$=ge.needsUpdate,j=ge.type;Iu(),J.autoReset=E,ge.enabled=W,ge.autoUpdate=X,ge.needsUpdate=$,ge.type=j}function Nu(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ou(E){let W=E.target;W.removeEventListener("dispose",Ou),(function(X){(function($){let j=Z.get($).programs;j!==void 0&&(j.forEach((function(se){Ie.releaseProgram(se)})),$.isShaderMaterial&&Ie.releaseShaderCache($))})(X),Z.remove(X)})(W)}function Fu(E,W,X){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,da(E,W,X),E.side=0,E.needsUpdate=!0,da(E,W,X),E.side=2):da(E,W,X)}this.xr=wt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=z.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=z.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(E){E!==void 0&&(ie=E,this.setSize(Y,ne,!1))},this.getSize=function(E){return E.set(Y,ne)},this.setSize=function(E,W,X=!0){wt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=E,ne=W,t.width=Math.floor(E*ie),t.height=Math.floor(W*ie),X===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W))},this.getDrawingBufferSize=function(E){return E.set(Y*ie,ne*ie).floor()},this.setDrawingBufferSize=function(E,W,X){Y=E,ne=W,ie=X,t.width=Math.floor(E*X),t.height=Math.floor(W*X),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(K)},this.setViewport=function(E,W,X,$){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,W,X,$),B.viewport(H.copy(K).multiplyScalar(ie).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,W,X,$){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,W,X,$),B.scissor(O.copy(re).multiplyScalar(ie).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){B.setScissorTest(de=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(E=!0,W=!0,X=!0){let $=0;if(E){let j=!1;if(C!==null){let se=C.texture.format;j=se===Dh||se===Uh||se===Ih}if(j){let se=C.texture.type,pe=se===pi||se===Kn||se===bs||se===Fr||se===Ph||se===Lh,ve=Ne.getClearColor(),be=Ne.getClearAlpha(),Re=ve.r,Pe=ve.g,Se=ve.b;pe?(g[0]=Re,g[1]=Pe,g[2]=Se,g[3]=be,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Re,x[1]=Pe,x[2]=Se,x[3]=be,k.clearBufferiv(k.COLOR,0,x))}else $|=k.COLOR_BUFFER_BIT}W&&($|=k.DEPTH_BUFFER_BIT),X&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Uu,!1),t.removeEventListener("webglcontextrestored",Du,!1),t.removeEventListener("webglcontextcreationerror",Nu,!1),qe.dispose(),et.dispose(),Z.dispose(),ue.dispose(),ce.dispose(),He.dispose(),Pn.dispose(),Ii.dispose(),Ie.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Bu),wt.removeEventListener("sessionend",zu),Ui.stop()},this.renderBufferDirect=function(E,W,X,$,j,se){W===null&&(W=U);let pe=j.isMesh&&j.matrixWorld.determinant()<0,ve=(function(ze,Ht,Ct,Le,Te){Ht.isScene!==!0&&(Ht=U),te.resetTextureUnits();let un=Ht.fog,ol=Le.isMeshStandardMaterial?Ht.environment:null,as=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yr,mr=(Le.isMeshStandardMaterial?ce:ue).get(Le.envMap||ol),ll=Le.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,cl=!!Ct.attributes.tangent&&(!!Le.normalMap||Le.anisotropy>0),hl=!!Ct.morphAttributes.position,ri=!!Ct.morphAttributes.normal,Dm=!!Ct.morphAttributes.color,ju=0;Le.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(ju=y.toneMapping));let Xu=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,Nm=Xu!==void 0?Xu.length:0,Oe=Z.get(Le),Om=_.state.lights;if(le===!0&&(A===!0||ze!==F)){let en=ze===F&&Le.id===L;ct.setState(Le,ze,en)}let dn=!1;Le.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Om.state.version||Oe.outputColorSpace!==as||Te.isBatchedMesh&&Oe.batching===!1?dn=!0:Te.isBatchedMesh||Oe.batching!==!0?Te.isBatchedMesh&&Oe.batchingColor===!0&&Te.colorTexture===null||Te.isBatchedMesh&&Oe.batchingColor===!1&&Te.colorTexture!==null||Te.isInstancedMesh&&Oe.instancing===!1?dn=!0:Te.isInstancedMesh||Oe.instancing!==!0?Te.isSkinnedMesh&&Oe.skinning===!1?dn=!0:Te.isSkinnedMesh||Oe.skinning!==!0?Te.isInstancedMesh&&Oe.instancingColor===!0&&Te.instanceColor===null||Te.isInstancedMesh&&Oe.instancingColor===!1&&Te.instanceColor!==null||Te.isInstancedMesh&&Oe.instancingMorph===!0&&Te.morphTexture===null||Te.isInstancedMesh&&Oe.instancingMorph===!1&&Te.morphTexture!==null||Oe.envMap!==mr||Le.fog===!0&&Oe.fog!==un?dn=!0:Oe.numClippingPlanes===void 0||Oe.numClippingPlanes===ct.numPlanes&&Oe.numIntersection===ct.numIntersection?(Oe.vertexAlphas!==ll||Oe.vertexTangents!==cl||Oe.morphTargets!==hl||Oe.morphNormals!==ri||Oe.morphColors!==Dm||Oe.toneMapping!==ju||Oe.morphTargetsCount!==Nm)&&(dn=!0):dn=!0:dn=!0:dn=!0:dn=!0:(dn=!0,Oe.__version=Le.version);let Di=Oe.currentProgram;dn===!0&&(Di=da(Le,Ht,Te));let qu=!1,os=!1,ul=!1,_t=Di.getUniforms(),si=Oe.uniforms;if(B.useProgram(Di.program)&&(qu=!0,os=!0,ul=!0),Le.id!==L&&(L=Le.id,os=!0),qu||F!==ze){B.buffers.depth.getReversed()?(T.copy(ze.projectionMatrix),(function(Ni){let rt=Ni.elements;rt[2]=.5*rt[2]+.5*rt[3],rt[6]=.5*rt[6]+.5*rt[7],rt[10]=.5*rt[10]+.5*rt[11],rt[14]=.5*rt[14]+.5*rt[15]})(T),(function(Ni){let rt=Ni.elements;rt[11]===-1?(rt[10]=-rt[10]-1,rt[14]=-rt[14]):(rt[10]=-rt[10],rt[14]=1-rt[14])})(T),_t.setValue(k,"projectionMatrix",T)):_t.setValue(k,"projectionMatrix",ze.projectionMatrix),_t.setValue(k,"viewMatrix",ze.matrixWorldInverse);let en=_t.map.cameraPosition;en!==void 0&&en.setValue(k,D.setFromMatrixPosition(ze.matrixWorld)),Q.logarithmicDepthBuffer&&_t.setValue(k,"logDepthBufFC",2/(Math.log(ze.far+1)/Math.LN2)),(Le.isMeshPhongMaterial||Le.isMeshToonMaterial||Le.isMeshLambertMaterial||Le.isMeshBasicMaterial||Le.isMeshStandardMaterial||Le.isShaderMaterial)&&_t.setValue(k,"isOrthographic",ze.isOrthographicCamera===!0),F!==ze&&(F=ze,os=!0,ul=!0)}if(Te.isSkinnedMesh){_t.setOptional(k,Te,"bindMatrix"),_t.setOptional(k,Te,"bindMatrixInverse");let en=Te.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),_t.setValue(k,"boneTexture",en.boneTexture,te))}Te.isBatchedMesh&&(_t.setOptional(k,Te,"batchingTexture"),_t.setValue(k,"batchingTexture",Te._matricesTexture,te),_t.setOptional(k,Te,"batchingIdTexture"),_t.setValue(k,"batchingIdTexture",Te._indirectTexture,te),_t.setOptional(k,Te,"batchingColorTexture"),Te._colorsTexture!==null&&_t.setValue(k,"batchingColorTexture",Te._colorsTexture,te));let dl=Ct.morphAttributes;dl.position===void 0&&dl.normal===void 0&&dl.color===void 0||Qe.update(Te,Ct,Di),(os||Oe.receiveShadow!==Te.receiveShadow)&&(Oe.receiveShadow=Te.receiveShadow,_t.setValue(k,"receiveShadow",Te.receiveShadow)),Le.isMeshGouraudMaterial&&Le.envMap!==null&&(si.envMap.value=mr,si.flipEnvMap.value=mr.isCubeTexture&&mr.isRenderTargetTexture===!1?-1:1),Le.isMeshStandardMaterial&&Le.envMap===null&&Ht.environment!==null&&(si.envMapIntensity.value=Ht.environmentIntensity),os&&(_t.setValue(k,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&(pn=ul,(Ln=si).ambientLightColor.needsUpdate=pn,Ln.lightProbe.needsUpdate=pn,Ln.directionalLights.needsUpdate=pn,Ln.directionalLightShadows.needsUpdate=pn,Ln.pointLights.needsUpdate=pn,Ln.pointLightShadows.needsUpdate=pn,Ln.spotLights.needsUpdate=pn,Ln.spotLightShadows.needsUpdate=pn,Ln.rectAreaLights.needsUpdate=pn,Ln.hemisphereLights.needsUpdate=pn),un&&Le.fog===!0&&xe.refreshFogUniforms(si,un),xe.refreshMaterialUniforms(si,Le,ie,ne,_.state.transmissionRenderTarget[ze.id]),Dr.upload(k,Gu(Oe),si,te));var Ln,pn;if(Le.isShaderMaterial&&Le.uniformsNeedUpdate===!0&&(Dr.upload(k,Gu(Oe),si,te),Le.uniformsNeedUpdate=!1),Le.isSpriteMaterial&&_t.setValue(k,"center",Te.center),_t.setValue(k,"modelViewMatrix",Te.modelViewMatrix),_t.setValue(k,"normalMatrix",Te.normalMatrix),_t.setValue(k,"modelMatrix",Te.matrixWorld),Le.isShaderMaterial||Le.isRawShaderMaterial){let en=Le.uniformsGroups;for(let Ni=0,rt=en.length;Ni<rt;Ni++){let Yu=en[Ni];Ii.update(Yu,Di),Ii.bind(Yu,Di)}}return Di})(E,W,X,$,j);B.setMaterial($,pe);let be=X.index,Re=1;if($.wireframe===!0){if(be=Ee.getWireframeAttribute(X),be===void 0)return;Re=2}let Pe=X.drawRange,Se=X.attributes.position,Ue=Pe.start*Re,dt=(Pe.start+Pe.count)*Re;se!==null&&(Ue=Math.max(Ue,se.start*Re),dt=Math.min(dt,(se.start+se.count)*Re)),be!==null?(Ue=Math.max(Ue,0),dt=Math.min(dt,be.count)):Se!=null&&(Ue=Math.max(Ue,0),dt=Math.min(dt,Se.count));let tt=dt-Ue;if(tt<0||tt===1/0)return;let Mt;Pn.setup(j,$,ve,X,be);let it=pr;if(be!==null&&(Mt=_e.get(be),it=ha,it.setIndex(Mt)),j.isMesh)$.wireframe===!0?(B.setLineWidth($.wireframeLinewidth*I()),it.setMode(k.LINES)):it.setMode(k.TRIANGLES);else if(j.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),B.setLineWidth(ze*I()),j.isLineSegments?it.setMode(k.LINES):j.isLineLoop?it.setMode(k.LINE_LOOP):it.setMode(k.LINE_STRIP)}else j.isPoints?it.setMode(k.POINTS):j.isSprite&&it.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)it.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))it.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ze=j._multiDrawStarts,Ht=j._multiDrawCounts,Ct=j._multiDrawCount,Le=be?_e.get(be).bytesPerElement:1,Te=Z.get($).currentProgram.getUniforms();for(let un=0;un<Ct;un++)Te.setValue(k,"_gl_DrawID",un),it.render(ze[un]/Le,Ht[un])}else if(j.isInstancedMesh)it.renderInstances(Ue,tt,j.count);else if(X.isInstancedBufferGeometry){let ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ht=Math.min(X.instanceCount,ze);it.renderInstances(Ue,tt,Ht)}else it.render(Ue,tt)},this.compile=function(E,W,X=null){X===null&&(X=E),_=et.get(X),_.init(W),f.push(_),X.traverseVisible((function(j){j.isLight&&j.layers.test(W.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))})),E!==X&&E.traverseVisible((function(j){j.isLight&&j.layers.test(W.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))})),_.setupLights();let $=new Set;return E.traverse((function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let se=j.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let ve=se[pe];Fu(ve,X,j),$.add(ve)}else Fu(se,X,j),$.add(se)})),f.pop(),_=null,$},this.compileAsync=function(E,W,X=null){let $=this.compile(E,W,X);return new Promise((j=>{function se(){$.forEach((function(pe){Z.get(pe).currentProgram.isReady()&&$.delete(pe)})),$.size!==0?setTimeout(se,10):j(E)}z.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)}))};let sl=null;function Bu(){Ui.stop()}function zu(){Ui.start()}let Ui=new Ap;function al(E,W,X,$){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||me.intersectsSprite(E)){$&&P.setFromMatrixPosition(E.matrixWorld).applyMatrix4(N);let se=He.update(E),pe=E.material;pe.visible&&p.push(E,se,pe,X,P.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||me.intersectsObject(E))){let se=He.update(E),pe=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),P.copy(E.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),P.copy(se.boundingSphere.center)),P.applyMatrix4(E.matrixWorld).applyMatrix4(N)),Array.isArray(pe)){let ve=se.groups;for(let be=0,Re=ve.length;be<Re;be++){let Pe=ve[be],Se=pe[Pe.materialIndex];Se&&Se.visible&&p.push(E,se,Se,X,P.z,Pe)}}else pe.visible&&p.push(E,se,pe,X,P.z,null)}}let j=E.children;for(let se=0,pe=j.length;se<pe;se++)al(j[se],W,X,$)}function Hu(E,W,X,$){let j=E.opaque,se=E.transmissive,pe=E.transparent;_.setupLightsView(X),le===!0&&ct.setGlobalState(y.clippingPlanes,X),$&&B.viewport(H.copy($)),j.length>0&&ua(j,W,X),se.length>0&&ua(se,W,X),pe.length>0&&ua(pe,W,X),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ku(E,W,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[$.id]===void 0&&(_.state.transmissionRenderTarget[$.id]=new Mn(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?$i:pi,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let j=_.state.transmissionRenderTarget[$.id],se=$.viewport||H;j.setSize(se.z,se.w);let pe=y.getRenderTarget();y.setRenderTarget(j),y.getClearColor(V),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),S&&Ne.render(X);let ve=y.toneMapping;y.toneMapping=0;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),_.setupLightsView($),le===!0&&ct.setGlobalState(y.clippingPlanes,$),ua(E,X,$),te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j),z.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Pe=0,Se=W.length;Pe<Se;Pe++){let Ue=W[Pe],dt=Ue.object,tt=Ue.geometry,Mt=Ue.material,it=Ue.group;if(Mt.side===2&&dt.layers.test($.layers)){let ze=Mt.side;Mt.side=1,Mt.needsUpdate=!0,Vu(dt,X,$,tt,Mt,it),Mt.side=ze,Mt.needsUpdate=!0,Re=!0}}Re===!0&&(te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j))}y.setRenderTarget(pe),y.setClearColor(V,q),be!==void 0&&($.viewport=be),y.toneMapping=ve}function ua(E,W,X){let $=W.isScene===!0?W.overrideMaterial:null;for(let j=0,se=E.length;j<se;j++){let pe=E[j],ve=pe.object,be=pe.geometry,Re=$===null?pe.material:$,Pe=pe.group;ve.layers.test(X.layers)&&Vu(ve,W,X,be,Re,Pe)}}function Vu(E,W,X,$,j,se){E.onBeforeRender(y,W,X,$,j,se),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(y,W,X,$,E,se),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=1,j.needsUpdate=!0,y.renderBufferDirect(X,W,$,j,E,se),j.side=0,j.needsUpdate=!0,y.renderBufferDirect(X,W,$,j,E,se),j.side=2):y.renderBufferDirect(X,W,$,j,E,se),E.onAfterRender(y,W,X,$,j,se)}function da(E,W,X){W.isScene!==!0&&(W=U);let $=Z.get(E),j=_.state.lights,se=_.state.shadowsArray,pe=j.state.version,ve=Ie.getParameters(E,j.state,se,W,X),be=Ie.getProgramCacheKey(ve),Re=$.programs;$.environment=E.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(E.isMeshStandardMaterial?ce:ue).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Re===void 0&&(E.addEventListener("dispose",Ou),Re=new Map,$.programs=Re);let Pe=Re.get(be);if(Pe!==void 0){if($.currentProgram===Pe&&$.lightsStateVersion===pe)return Wu(E,ve),Pe}else ve.uniforms=Ie.getUniforms(E),E.onBeforeCompile(ve,y),Pe=Ie.acquireProgram(ve,be),Re.set(be,Pe),$.uniforms=ve.uniforms;let Se=$.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Se.clippingPlanes=ct.uniform),Wu(E,ve),$.needsLights=(function(Ue){return Ue.isMeshLambertMaterial||Ue.isMeshToonMaterial||Ue.isMeshPhongMaterial||Ue.isMeshStandardMaterial||Ue.isShadowMaterial||Ue.isShaderMaterial&&Ue.lights===!0})(E),$.lightsStateVersion=pe,$.needsLights&&(Se.ambientLightColor.value=j.state.ambient,Se.lightProbe.value=j.state.probe,Se.directionalLights.value=j.state.directional,Se.directionalLightShadows.value=j.state.directionalShadow,Se.spotLights.value=j.state.spot,Se.spotLightShadows.value=j.state.spotShadow,Se.rectAreaLights.value=j.state.rectArea,Se.ltc_1.value=j.state.rectAreaLTC1,Se.ltc_2.value=j.state.rectAreaLTC2,Se.pointLights.value=j.state.point,Se.pointLightShadows.value=j.state.pointShadow,Se.hemisphereLights.value=j.state.hemi,Se.directionalShadowMap.value=j.state.directionalShadowMap,Se.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Se.spotShadowMap.value=j.state.spotShadowMap,Se.spotLightMatrix.value=j.state.spotLightMatrix,Se.spotLightMap.value=j.state.spotLightMap,Se.pointShadowMap.value=j.state.pointShadowMap,Se.pointShadowMatrix.value=j.state.pointShadowMatrix),$.currentProgram=Pe,$.uniformsList=null,Pe}function Gu(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Wu(E,W){let X=Z.get(E);X.outputColorSpace=W.outputColorSpace,X.batching=W.batching,X.batchingColor=W.batchingColor,X.instancing=W.instancing,X.instancingColor=W.instancingColor,X.instancingMorph=W.instancingMorph,X.skinning=W.skinning,X.morphTargets=W.morphTargets,X.morphNormals=W.morphNormals,X.morphColors=W.morphColors,X.morphTargetsCount=W.morphTargetsCount,X.numClippingPlanes=W.numClippingPlanes,X.numIntersection=W.numClipIntersection,X.vertexAlphas=W.vertexAlphas,X.vertexTangents=W.vertexTangents,X.toneMapping=W.toneMapping}Ui.setAnimationLoop((function(E){sl&&sl(E)})),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){sl=E,wt.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},wt.addEventListener("sessionstart",Bu),wt.addEventListener("sessionend",zu),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(W),W=wt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,W,C),_=et.get(E,f.length),_.init(W),f.push(_),N.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),me.setFromProjectionMatrix(N),A=this.localClippingEnabled,le=ct.init(this.clippingPlanes,A),p=qe.get(E,v.length),p.init(),v.push(p),wt.enabled===!0&&wt.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&al(se,W,-1/0,y.sortObjects)}al(E,W,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(fe,ae),S=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,S&&Ne.addToRenderList(p,E),this.info.render.frame++,le===!0&&ct.beginShadows();let X=_.state.shadowsArray;ge.render(X,E,W),le===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,j=p.transmissive;if(_.setupLights(),W.isArrayCamera){let se=W.cameras;if(j.length>0)for(let pe=0,ve=se.length;pe<ve;pe++)ku($,j,E,se[pe]);S&&Ne.render(E);for(let pe=0,ve=se.length;pe<ve;pe++){let be=se[pe];Hu(p,E,be,be.viewport)}}else j.length>0&&ku($,j,E,W),S&&Ne.render(E),Hu(p,E,W);C!==null&&(te.updateMultisampleRenderTarget(C),te.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,W),Pn.resetDefaultState(),L=-1,F=null,f.pop(),f.length>0?(_=f[f.length-1],le===!0&&ct.setGlobalState(y.clippingPlanes,_.state.camera)):_=null,v.pop(),p=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,W,X){Z.get(E.texture).__webglTexture=W,Z.get(E.depthTexture).__webglTexture=X;let $=Z.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let X=Z.get(E);X.__webglFramebuffer=W,X.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,X=0){C=E,M=W,w=X;let $=!0,j=null,se=!1,pe=!1;if(E){let ve=Z.get(E);if(ve.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(k.FRAMEBUFFER,null),$=!1;else if(ve.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(ve.__hasExternalTextures)te.rebindTextures(E,Z.get(E.texture).__webglTexture,Z.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&Z.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let Re=Z.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(j=Array.isArray(Re[W])?Re[W][X]:Re[W],se=!0):j=E.samples>0&&te.useMultisampledRTT(E)===!1?Z.get(E).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[X]:Re,H.copy(E.viewport),O.copy(E.scissor),G=E.scissorTest}else H.copy(K).multiplyScalar(ie).floor(),O.copy(re).multiplyScalar(ie).floor(),G=de;if(B.bindFramebuffer(k.FRAMEBUFFER,j)&&$&&B.drawBuffers(E,j),B.viewport(H),B.scissor(O),B.setScissorTest(G),se){let ve=Z.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,ve.__webglTexture,X)}else if(pe){let ve=Z.get(E.texture),be=W||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,X||0,be)}L=-1},this.readRenderTargetPixels=function(E,W,X,$,j,se,pe){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){B.bindFramebuffer(k.FRAMEBUFFER,ve);try{let be=E.texture,Re=be.format,Pe=be.type;if(!Q.textureFormatReadable(Re))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=E.width-$&&X>=0&&X<=E.height-j&&k.readPixels(W,X,$,j,hn.convert(Re),hn.convert(Pe),se)}finally{let be=C!==null?Z.get(C).__webglFramebuffer:null;B.bindFramebuffer(k.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,W,X,$,j,se,pe){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){let be=E.texture,Re=be.format,Pe=be.type;if(!Q.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-$&&X>=0&&X<=E.height-j){B.bindFramebuffer(k.FRAMEBUFFER,ve);let Se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.bufferData(k.PIXEL_PACK_BUFFER,se.byteLength,k.STREAM_READ),k.readPixels(W,X,$,j,hn.convert(Re),hn.convert(Pe),0);let Ue=C!==null?Z.get(C).__webglFramebuffer:null;B.bindFramebuffer(k.FRAMEBUFFER,Ue);let dt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await(function(tt,Mt,it){return new Promise((function(ze,Ht){setTimeout((function Ct(){switch(tt.clientWaitSync(Mt,tt.SYNC_FLUSH_COMMANDS_BIT,0)){case tt.WAIT_FAILED:Ht();break;case tt.TIMEOUT_EXPIRED:setTimeout(Ct,it);break;default:ze()}}),it)}))})(k,dt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,se),k.deleteBuffer(Se),k.deleteSync(dt),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,X=0){E.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-X),j=Math.floor(E.image.width*$),se=Math.floor(E.image.height*$),pe=W!==null?W.x:0,ve=W!==null?W.y:0;te.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,pe,ve,j,se),B.unbindTexture()},this.copyTextureToTexture=function(E,W,X=null,$=null,j=0){let se,pe,ve,be,Re,Pe,Se,Ue,dt;E.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],W=arguments[2],j=arguments[3]||0,X=null);let tt=E.isCompressedTexture?E.mipmaps[j]:E.image;X!==null?(se=X.max.x-X.min.x,pe=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,be=X.min.x,Re=X.min.y,Pe=X.isBox3?X.min.z:0):(se=tt.width,pe=tt.height,ve=tt.depth||1,be=0,Re=0,Pe=0),$!==null?(Se=$.x,Ue=$.y,dt=$.z):(Se=0,Ue=0,dt=0);let Mt=hn.convert(W.format),it=hn.convert(W.type),ze;W.isData3DTexture?(te.setTexture3D(W,0),ze=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(te.setTexture2DArray(W,0),ze=k.TEXTURE_2D_ARRAY):(te.setTexture2D(W,0),ze=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let Ht=k.getParameter(k.UNPACK_ROW_LENGTH),Ct=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Le=k.getParameter(k.UNPACK_SKIP_PIXELS),Te=k.getParameter(k.UNPACK_SKIP_ROWS),un=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,tt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,be),k.pixelStorei(k.UNPACK_SKIP_ROWS,Re),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Pe);let ol=E.isDataArrayTexture||E.isData3DTexture,as=W.isDataArrayTexture||W.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let mr=Z.get(E),ll=Z.get(W),cl=Z.get(mr.__renderTarget),hl=Z.get(ll.__renderTarget);B.bindFramebuffer(k.READ_FRAMEBUFFER,cl.__webglFramebuffer),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,hl.__webglFramebuffer);for(let ri=0;ri<ve;ri++)ol&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Z.get(E).__webglTexture,j,Pe+ri),E.isDepthTexture?(as&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Z.get(W).__webglTexture,j,dt+ri),k.blitFramebuffer(be,Re,se,pe,Se,Ue,se,pe,k.DEPTH_BUFFER_BIT,k.NEAREST)):as?k.copyTexSubImage3D(ze,j,Se,Ue,dt+ri,be,Re,se,pe):k.copyTexSubImage2D(ze,j,Se,Ue,dt+ri,be,Re,se,pe);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else as?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(ze,j,Se,Ue,dt,se,pe,ve,Mt,it,tt.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,j,Se,Ue,dt,se,pe,ve,Mt,tt.data):k.texSubImage3D(ze,j,Se,Ue,dt,se,pe,ve,Mt,it,tt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,j,Se,Ue,se,pe,Mt,it,tt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,j,Se,Ue,tt.width,tt.height,Mt,tt.data):k.texSubImage2D(k.TEXTURE_2D,j,Se,Ue,se,pe,Mt,it,tt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ht),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Le),k.pixelStorei(k.UNPACK_SKIP_ROWS,Te),k.pixelStorei(k.UNPACK_SKIP_IMAGES,un),j===0&&W.generateMipmaps&&k.generateMipmap(ze),B.unbindTexture()},this.copyTextureToTexture3D=function(E,W,X=null,$=null,j=0){return E.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,E=arguments[2],W=arguments[3],j=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,X,$,j)},this.initRenderTarget=function(E){Z.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),B.unbindTexture()},this.resetState=function(){M=0,w=0,C=null,B.reset(),Pn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var _i=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kt=new R,io=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ge(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rs=class extends fi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rr,ms=new R,Cr=new R,Pr=new R,Lr=new ee,fs=new ee,Ip=new Me,Da=new R,gs=new R,Na=new R,Wd=new ee,Vl=new ee,jd=new ee,ro=class extends Lt{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Ye;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qc(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new io(n,3,0,!1)),Rr.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Oa(Da.set(-.5,-.5,0),Pr,a,Cr,r,s),Oa(gs.set(.5,-.5,0),Pr,a,Cr,r,s),Oa(Na.set(.5,.5,0),Pr,a,Cr,r,s),Wd.set(0,0),Vl.set(1,0),jd.set(1,1);let o=e.ray.intersectTriangle(Da,gs,Na,!1,ms);if(o===null&&(Oa(gs.set(-.5,.5,0),Pr,a,Cr,r,s),Vl.set(0,1),o=e.ray.intersectTriangle(Da,Na,gs,!1,ms),o===null))return;let l=e.ray.origin.distanceTo(ms);l<e.near||l>e.far||t.push({distance:l,point:ms.clone(),uv:Yn.getInterpolation(ms,Da,gs,Na,Wd,Vl,jd,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oa(i,e,t,n,r,s){Lr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(fs.x=s*Lr.x-r*Lr.y,fs.y=r*Lr.x+s*Lr.y):fs.copy(Lr),i.copy(e),i.x+=fs.x,i.y+=fs.y,i.applyMatrix4(Ip)}var Dv=new R,Nv=new R;var Xd=new R,qd=new We,Yd=new We,dg=new R,Zd=new Me,Fa=new R,Gl=new $t,Jd=new Me,Wl=new qi,Cs=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ju,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gl.copy(this.boundingSphere),Gl.applyMatrix4(r),e.ray.intersectsSphere(Gl)!==!1&&(Jd.copy(r).invert(),Wl.copy(e.ray).applyMatrix4(Jd),this.boundingBox!==null&&Wl.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;qd.fromBufferAttribute(r.attributes.skinIndex,e),Yd.fromBufferAttribute(r.attributes.skinWeight,e),Xd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Yd.getComponent(s);if(a!==0){let o=qd.getComponent(s);Zd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(dg.copy(Xd).applyMatrix4(Zd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yc=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zc=class extends Gt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kd=new Me,pg=new Me,so=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:pg;Kd.multiplyMatrices(o,t[s]),Kd.toArray(n,16*s)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zc(t,e,e,Kt,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Yc),this.bones.push(a),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}};var Ov=new Me,Fv=new Me;var Bv=new Xt,zv=new Me,Hv=new Ve,kv=new $t;var Jc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Vv=new Me,Gv=new ye(1,1,1),Wv=new Vr,jv=new Xt,Xv=new $t,qv=new R,Yv=new R,Zv=new R,Jv=new Jc,Kv=new Ve;var $v=new R,Qv=new R,e_=new Me,t_=new qi,n_=new $t,i_=new R,r_=new R;var s_=new R,a_=new R;var o_=new Me,l_=new qi,c_=new $t,h_=new R;var $n=class extends Gt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ee:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,r=[],s=[],a=[],o=new R,l=new Me;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Tt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Tt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ps=class extends sn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kc=class extends Ps{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,r(a,o,d,m)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Ba=new R,jl=new Oh,Xl=new Oh,ql=new Oh,$c=class extends sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ba.subVectors(r[0],r[1]).add(r[0]),o=Ba);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ba.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(l),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),jl.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,x,p),Xl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,x,p),ql.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,x,p)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Xl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),ql.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(jl.calc(h),Xl.calc(h),ql.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function xs(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function ys(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ao=class extends sn{constructor(e=new ee,t=new ee,n=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ee){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,r.x,s.x,a.x,o.x),ys(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qc=class extends sn{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,r.x,s.x,a.x,o.x),ys(e,r.y,s.y,a.y,o.y),ys(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends sn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends sn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends sn{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(xs(e,r.x,s.x,a.x),xs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends sn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(xs(e,r.x,s.x,a.x),xs(e,r.y,s.y,a.y),xs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set($d(o,l.x,c.x,h.x,u.x),$d(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ee().fromArray(r))}return this}},ho=Object.freeze({__proto__:null,ArcCurve:Kc,CatmullRomCurve3:$c,CubicBezierCurve:ao,CubicBezierCurve3:Qc,EllipseCurve:Ps,LineCurve:oo,LineCurve3:eh,QuadraticBezierCurve:lo,QuadraticBezierCurve3:co,SplineCurve:jr}),th=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ho[r.type]().fromJSON(r))}return this}},Ls=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new lo(this.currentPoint.clone(),new ee(e,t),new ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ao(this.currentPoint.clone(),new ee(e,t),new ee(n,r),new ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Ps(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class i extends Ye{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Tt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new ee,m=new R,g=new R,x=new R,p=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,m.x=1*_,m.y=-p,m.z=0*_,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,m.x=1*_,m.y=-p,m.z=0*_,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=t;v++){let f=n+v*h*r,y=Math.sin(f),b=Math.cos(f);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*b,a.push(u.x,u.y,u.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let w=l[3*M+0]*y,C=l[3*M+1],L=l[3*M+0]*b;c.push(w,C,L)}}for(let v=0;v<t;v++)for(let f=0;f<e.length-1;f++){let y=f+v*e.length,b=y,M=y+e.length,w=y+e.length+1,C=y+1;s.push(b,M,C),s.push(w,C,M)}this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},nh=class i extends Xr{constructor(e=1,t=1,n=4,r=8){let s=new Ls;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Is=class i extends Ye{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new R,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},uo=class i extends Ye{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],m=[],g=0,x=[],p=n/2,_=0;function v(f){let y=g,b=new ee,M=new R,w=0,C=f===!0?e:t,L=f===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,p*L,0),d.push(0,L,0),m.push(.5,.5),g++;let F=g;for(let H=0;H<=r;H++){let O=H/r*l+o,G=Math.cos(O),V=Math.sin(O);M.x=C*V,M.y=p*L,M.z=C*G,u.push(M.x,M.y,M.z),d.push(0,L,0),b.x=.5*G+.5,b.y=.5*V*L+.5,m.push(b.x,b.y),g++}for(let H=0;H<r;H++){let O=y+H,G=F+H;f===!0?h.push(G,G+1,O):h.push(G+1,G,O),w+=3}c.addGroup(_,w,f===!0?1:2),_+=w}(function(){let f=new R,y=new R,b=0,M=(t-e)/n;for(let w=0;w<=s;w++){let C=[],L=w/s,F=L*(t-e)+e;for(let H=0;H<=r;H++){let O=H/r,G=O*l+o,V=Math.sin(G),q=Math.cos(G);y.x=F*V,y.y=-L*n+p,y.z=F*q,u.push(y.x,y.y,y.z),f.set(V,M,q).normalize(),d.push(f.x,f.y,f.z),m.push(O,1-L),C.push(g++)}x.push(C)}for(let w=0;w<r;w++)for(let C=0;C<s;C++){let L=x[C][w],F=x[C+1][w],H=x[C+1][w+1],O=x[C][w+1];(e>0||C!==0)&&(h.push(L,F,O),b+=3),(t>0||C!==s-1)&&(h.push(F,H,O),b+=3)}c.addGroup(_,b,0),_+=b})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ih=class i extends uo{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yi=class i extends Ye{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,m,g,x){let p=x+1,_=[];for(let v=0;v<=p;v++){_[v]=[];let f=d.clone().lerp(g,v/p),y=m.clone().lerp(g,v/p),b=p-v;for(let M=0;M<=b;M++)_[v][M]=M===0&&v===p?f:f.clone().lerp(y,M/b)}for(let v=0;v<p;v++)for(let f=0;f<2*(p-v)-1;f++){let y=Math.floor(f/2);f%2==0?(l(_[v][y+1]),l(_[v+1][y]),l(_[v][y])):(l(_[v][y+1]),l(_[v+1][y+1]),l(_[v+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,m){let g=3*d;m.x=e[g+0],m.y=e[g+1],m.z=e[g+2]}function h(d,m,g,x){x<0&&d.x===1&&(a[m]=d.x-1),g.x===0&&g.z===0&&(a[m]=x/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let m=new R,g=new R,x=new R;for(let p=0;p<t.length;p+=3)c(t[p+0],m),c(t[p+1],g),c(t[p+2],x),o(m,g,x,d)})(r),(function(d){let m=new R;for(let g=0;g<s.length;g+=3)m.x=s[g+0],m.y=s[g+1],m.z=s[g+2],m.normalize().multiplyScalar(d),s[g+0]=m.x,s[g+1]=m.y,s[g+2]=m.z})(n),(function(){let d=new R;for(let g=0;g<s.length;g+=3){d.x=s[g+0],d.y=s[g+1],d.z=s[g+2];let x=u(d)/2/Math.PI+.5,p=(m=d,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);a.push(x,1-p)}var m;(function(){let g=new R,x=new R,p=new R,_=new R,v=new ee,f=new ee,y=new ee;for(let b=0,M=0;b<s.length;b+=9,M+=6){g.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),p.set(s[b+6],s[b+7],s[b+8]),v.set(a[M+0],a[M+1]),f.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),_.copy(g).add(x).add(p).divideScalar(3);let w=u(_);h(v,M+0,g,w),h(f,M+2,x,w),h(y,M+4,p,w)}})(),(function(){for(let g=0;g<a.length;g+=6){let x=a[g+0],p=a[g+2],_=a[g+4],v=Math.max(x,p,_),f=Math.min(x,p,_);v>.9&&f<.1&&(x<.2&&(a[g+0]+=1),p<.2&&(a[g+2]+=1),_<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},rh=class i extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},za=new R,Ha=new R,Yl=new R,ka=new Yn,sh=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ja*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:p,c:_}=ka;if(x.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),ka.getNormal(Yl),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let f=(v+1)%3,y=u[v],b=u[f],M=ka[h[v]],w=ka[h[f]],C=`${y}_${b}`,L=`${b}_${y}`;L in d&&d[L]?(Yl.dot(d[L].normal)<=s&&(m.push(M.x,M.y,M.z),m.push(w.x,w.y,w.z)),d[L]=null):C in d||(d[C]={index0:c[v],index1:c[f],normal:Yl.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:p}=d[g];za.fromBufferAttribute(o,x),Ha.fromBufferAttribute(o,p),m.push(za.x,za.y,za.z),m.push(Ha.x,Ha.y,Ha.z)}this.setAttribute("position",new we(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},po=class extends Ls{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ls().fromJSON(r))}return this}},mg=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Qd(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,m;if(n&&(s=(function(g,x,p,_){let v=[],f,y,b,M,w;for(f=0,y=x.length;f<y;f++)b=x[f]*_,M=f<y-1?x[f+1]*_:g.length,w=Qd(g,b,M,_,!1),w===w.next&&(w.steiner=!0),v.push(bg(w));for(v.sort(xg),f=0;f<v.length;f++)p=yg(v[f],p);return p})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return Us(s,a,t,o,l,m,0),a};function Qd(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,m=c-h;d<c;d+=h)u+=(o[m]-o[d])*(o[d+1]+o[m+1]),m=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=ep(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=ep(s,i[s],i[s+1],a);return a&&bo(a,a.next)&&(Ns(a),a=a.next),a}function Zi(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!bo(n,n.next)&&ht(n.prev,n,n.next)!==0)n=n.next;else{if(Ns(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Us(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,m){let g=h;do g.z===0&&(g.z=ah(g.x,g.y,u,d,m)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(x){let p,_,v,f,y,b,M,w,C=1;do{for(_=x,x=null,y=null,b=0;_;){for(b++,v=_,M=0,p=0;p<C&&(M++,v=v.nextZ,v);p++);for(w=C;M>0||w>0&&v;)M!==0&&(w===0||!v||_.z<=v.z)?(f=_,_=_.nextZ,M--):(f=v,v=v.nextZ,w--),y?y.nextZ=f:x=f,f.prevZ=y,y=f;_=v}y.nextZ=null,C*=2}while(b>1)})(g)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?gg(i,n,r,s):fg(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ns(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?Us(i=vg(Zi(i),e,t),e,t,n,r,s,2):a===2&&_g(i,e,t,n,r,s):Us(Zi(i),e,t,n,r,s,1);break}}function fg(i){let e=i.prev,t=i,n=i.next;if(ht(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Ir(r,o,s,l,a,c,g.x,g.y)&&ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gg(i,e,t,n){let r=i.prev,s=i,a=i.next;if(ht(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,m=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,_=ah(m,g,e,t,n),v=ah(x,p,e,t,n),f=i.prevZ,y=i.nextZ;for(;f&&f.z>=_&&y&&y.z<=v;){if(f.x>=m&&f.x<=x&&f.y>=g&&f.y<=p&&f!==r&&f!==a&&Ir(o,h,l,u,c,d,f.x,f.y)&&ht(f.prev,f,f.next)>=0||(f=f.prevZ,y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==a&&Ir(o,h,l,u,c,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;f&&f.z>=_;){if(f.x>=m&&f.x<=x&&f.y>=g&&f.y<=p&&f!==r&&f!==a&&Ir(o,h,l,u,c,d,f.x,f.y)&&ht(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==a&&Ir(o,h,l,u,c,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vg(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!bo(r,s)&&Up(r,n,n.next,s)&&Ds(r,s)&&Ds(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ns(n),Ns(n.next),n=i=s),n=n.next}while(n!==i);return Zi(n)}function _g(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sg(a,o)){let l=Dp(a,o);return a=Zi(a,a.next),l=Zi(l,l.next),Us(a,e,t,n,r,s,0),void Us(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function xg(i,e){return i.x-e.x}function yg(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,a=o.x<o.next.x?o:o.next,p===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,m=a.y,g,x=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Ir(h<m?c:l,h,d,m,h<m?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),Ds(o,r)&&(g<x||g===x&&(o.x>a.x||o.x===a.x&&Mg(a,o)))&&(a=o,x=g)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=Dp(t,i);return Zi(n,n.next),Zi(t,t.next)}function Mg(i,e){return ht(i.prev,i,e.prev)<0&&ht(e.next,i,i.next)<0}function ah(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function bg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ir(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Sg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Up(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Ds(i,e)&&Ds(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(ht(i.prev,i,e.prev)||ht(i,e.prev,e))||bo(i,e)&&ht(i.prev,i,i.next)>0&&ht(e.prev,e,e.next)>0)}function ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bo(i,e){return i.x===e.x&&i.y===e.y}function Up(i,e,t,n){let r=Ga(ht(i,e,t)),s=Ga(ht(i,e,n)),a=Ga(ht(t,n,i)),o=Ga(ht(t,n,e));return r!==s&&a!==o||!(r!==0||!Va(i,t,e))||!(s!==0||!Va(i,n,e))||!(a!==0||!Va(t,i,n))||!(o!==0||!Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function Ds(i,e){return ht(i.prev,i,i.next)<0?ht(i,e,i.next)>=0&&ht(i,i.prev,e)>=0:ht(i,e,i.prev)<0||ht(i,i.next,e)<0}function Dp(i,e){let t=new oh(i.i,i.x,i.y),n=new oh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ep(i,e,t,n){let r=new oh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var di=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];tp(e),np(n,e);let a=e.length;t.forEach(tp);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,np(n,t[l]);let o=mg(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function tp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function np(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var lh=class i extends Ye{constructor(e=new po([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:wg,f,y,b,M,w,C=!1;_&&(f=_.getSpacedPoints(h),C=!0,d=!1,y=_.computeFrenetFrames(h,!1),b=new R,M=new R,w=new R),d||(p=0,m=0,g=0,x=0);let L=o.extractPoints(c),F=L.shape,H=L.holes;if(!di.isClockWise(F)){F=F.reverse();for(let D=0,P=H.length;D<P;D++){let U=H[D];di.isClockWise(U)&&(H[D]=U.reverse())}}let O=di.triangulateShape(F,H),G=F;for(let D=0,P=H.length;D<P;D++){let U=H[D];F=F.concat(U)}function V(D,P,U){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(P,U)}let q=F.length,Y=O.length;function ne(D,P,U){let S,I,z,Q=D.x-P.x,B=D.y-P.y,J=U.x-D.x,Z=U.y-D.y,te=Q*Q+B*B,ue=Q*Z-B*J;if(Math.abs(ue)>Number.EPSILON){let ce=Math.sqrt(te),_e=Math.sqrt(J*J+Z*Z),Ee=P.x-B/ce,He=P.y+Q/ce,Ie=((U.x-Z/_e-Ee)*Z-(U.y+J/_e-He)*J)/(Q*Z-B*J);S=Ee+Q*Ie-D.x,I=He+B*Ie-D.y;let xe=S*S+I*I;if(xe<=2)return new ee(S,I);z=Math.sqrt(xe/2)}else{let ce=!1;Q>Number.EPSILON?J>Number.EPSILON&&(ce=!0):Q<-Number.EPSILON?J<-Number.EPSILON&&(ce=!0):Math.sign(B)===Math.sign(Z)&&(ce=!0),ce?(S=-B,I=Q,z=Math.sqrt(te)):(S=Q,I=B,z=Math.sqrt(te/2))}return new ee(S/z,I/z)}let ie=[];for(let D=0,P=G.length,U=P-1,S=D+1;D<P;D++,U++,S++)U===P&&(U=0),S===P&&(S=0),ie[D]=ne(G[D],G[U],G[S]);let fe=[],ae,K=ie.concat();for(let D=0,P=H.length;D<P;D++){let U=H[D];ae=[];for(let S=0,I=U.length,z=I-1,Q=S+1;S<I;S++,z++,Q++)z===I&&(z=0),Q===I&&(Q=0),ae[S]=ne(U[S],U[z],U[Q]);fe.push(ae),K=K.concat(ae)}for(let D=0;D<p;D++){let P=D/p,U=m*Math.cos(P*Math.PI/2),S=g*Math.sin(P*Math.PI/2)+x;for(let I=0,z=G.length;I<z;I++){let Q=V(G[I],ie[I],S);me(Q.x,Q.y,-U)}for(let I=0,z=H.length;I<z;I++){let Q=H[I];ae=fe[I];for(let B=0,J=Q.length;B<J;B++){let Z=V(Q[B],ae[B],S);me(Z.x,Z.y,-U)}}}let re=g+x;for(let D=0;D<q;D++){let P=d?V(F[D],K[D],re):F[D];C?(M.copy(y.normals[0]).multiplyScalar(P.x),b.copy(y.binormals[0]).multiplyScalar(P.y),w.copy(f[0]).add(M).add(b),me(w.x,w.y,w.z)):me(P.x,P.y,0)}for(let D=1;D<=h;D++)for(let P=0;P<q;P++){let U=d?V(F[P],K[P],re):F[P];C?(M.copy(y.normals[D]).multiplyScalar(U.x),b.copy(y.binormals[D]).multiplyScalar(U.y),w.copy(f[D]).add(M).add(b),me(w.x,w.y,w.z)):me(U.x,U.y,u/h*D)}for(let D=p-1;D>=0;D--){let P=D/p,U=m*Math.cos(P*Math.PI/2),S=g*Math.sin(P*Math.PI/2)+x;for(let I=0,z=G.length;I<z;I++){let Q=V(G[I],ie[I],S);me(Q.x,Q.y,u+U)}for(let I=0,z=H.length;I<z;I++){let Q=H[I];ae=fe[I];for(let B=0,J=Q.length;B<J;B++){let Z=V(Q[B],ae[B],S);C?me(Z.x,Z.y+f[h-1].y,f[h-1].x+U):me(Z.x,Z.y,u+U)}}}function de(D,P){let U=D.length;for(;--U>=0;){let S=U,I=U-1;I<0&&(I=D.length-1);for(let z=0,Q=h+2*p;z<Q;z++){let B=q*z,J=q*(z+1);A(P+S+B,P+I+B,P+I+J,P+S+J)}}}function me(D,P,U){l.push(D),l.push(P),l.push(U)}function le(D,P,U){T(D),T(P),T(U);let S=r.length/3,I=v.generateTopUV(n,r,S-3,S-2,S-1);N(I[0]),N(I[1]),N(I[2])}function A(D,P,U,S){T(D),T(P),T(S),T(P),T(U),T(S);let I=r.length/3,z=v.generateSideWallUV(n,r,I-6,I-3,I-2,I-1);N(z[0]),N(z[1]),N(z[3]),N(z[1]),N(z[2]),N(z[3])}function T(D){r.push(l[3*D+0]),r.push(l[3*D+1]),r.push(l[3*D+2])}function N(D){s.push(D.x),s.push(D.y)}(function(){let D=r.length/3;if(d){let P=0,U=q*P;for(let S=0;S<Y;S++){let I=O[S];le(I[2]+U,I[1]+U,I[0]+U)}P=h+2*p,U=q*P;for(let S=0;S<Y;S++){let I=O[S];le(I[0]+U,I[1]+U,I[2]+U)}}else{for(let P=0;P<Y;P++){let U=O[P];le(U[2],U[1],U[0])}for(let P=0;P<Y;P++){let U=O[P];le(U[0]+q*h,U[1]+q*h,U[2]+q*h)}}n.addGroup(D,r.length/3-D,0)})(),(function(){let D=r.length/3,P=0;de(G,P),P+=G.length;for(let U=0,S=H.length;U<S;U++){let I=H[U];de(I,P),P+=I.length}n.addGroup(D,r.length/3-D,1)})()}this.setAttribute("position",new we(r,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ho[r.type]().fromJSON(r)),new i(n,e.options)}},wg={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ee(s,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],m=e[3*r+1],g=e[3*r+2],x=e[3*s],p=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(d,1-g),new ee(x,1-_)]:[new ee(o,1-l),new ee(h,1-u),new ee(m,1-g),new ee(p,1-_)]}},ch=class i extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hh=class i extends Yi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},uh=class i extends Ye{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),m=new R,g=new ee;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let _=s+p/n*a;m.x=u*Math.cos(_),m.y=u*Math.sin(_),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let p=x*(n+1);for(let _=0;_<n;_++){let v=_+p,f=v,y=v+n+1,b=v+n+2,M=v+1;o.push(f,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},dh=class i extends Ye{constructor(e=new po([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),m=d.shape,g=d.holes;di.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,_=g.length;p<_;p++){let v=g[p];di.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=di.triangulateShape(m,g);for(let p=0,_=g.length;p<_;p++){let v=g[p];m=m.concat(v)}for(let p=0,_=m.length;p<_;p++){let v=m[p];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let p=0,_=x.length;p<_;p++){let v=x[p],f=v[0]+u,y=v[1]+u,b=v[2]+u;n.push(f,y,b),l+=3}}this.setIndex(n),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(s,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},Os=class i extends Ye{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,m=[],g=[],x=[],p=[];for(let _=0;_<=n;_++){let v=[],f=_/n,y=0;_===0&&a===0?y=.5/t:_===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+f*o),u.y=e*Math.cos(a+f*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+f*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(M+y,1-f),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let f=h[_][v+1],y=h[_][v],b=h[_+1][v],M=h[_+1][v+1];(_!==0||a>0)&&m.push(f,y,M),(_!==n-1||l<Math.PI)&&m.push(y,b,M)}this.setIndex(m),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ph=class i extends Yi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fs=class i extends Ye{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let m=0;m<=n;m++)for(let g=0;g<=r;g++){let x=g/r*s,p=m/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=r;g++){let x=(r+1)*m+g-1,p=(r+1)*(m-1)+g-1,_=(r+1)*(m-1)+g,v=(r+1)*m+g;a.push(x,p,v),a.push(p,_,v)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},mh=class i extends Ye{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new R,d=new R,m=new R,g=new R,x=new R,p=new R,_=new R;for(let f=0;f<=n;++f){let y=f/n*s*Math.PI*2;v(y,s,a,e,m),v(y+.01,s,a,e,g),p.subVectors(g,m),_.addVectors(g,m),x.crossVectors(p,_),_.crossVectors(x,p),x.normalize(),_.normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,w=-t*Math.cos(M),C=t*Math.sin(M);u.x=m.x+(w*_.x+C*x.x),u.y=m.y+(w*_.y+C*x.y),u.z=m.z+(w*_.z+C*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,m).normalize(),c.push(d.x,d.y,d.z),h.push(f/n),h.push(b/r)}}for(let f=1;f<=n;f++)for(let y=1;y<=r;y++){let b=(r+1)*(f-1)+(y-1),M=(r+1)*f+(y-1),w=(r+1)*f+y,C=(r+1)*(f-1)+y;o.push(b,M,C),o.push(M,w,C)}function v(f,y,b,M,w){let C=Math.cos(f),L=Math.sin(f),F=b/y*f,H=Math.cos(F);w.x=M*(2+H)*.5*C,w.y=M*(2+H)*L*.5,w.z=M*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fh=class i extends Ye{constructor(e=new co(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new ee,h=new R,u=[],d=[],m=[],g=[];function x(p){h=e.getPointAt(p/t,h);let _=a.normals[p],v=a.binormals[p];for(let f=0;f<=r;f++){let y=f/r*Math.PI*2,b=Math.sin(y),M=-Math.cos(y);l.x=M*_.x+b*v.x,l.y=M*_.y+b*v.y,l.z=M*_.z+b*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)x(p);x(s===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let _=0;_<=r;_++)c.x=p/t,c.y=_/r,m.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let _=1;_<=r;_++){let v=(r+1)*(p-1)+(_-1),f=(r+1)*p+(_-1),y=(r+1)*p+_,b=(r+1)*(p-1)+_;g.push(v,f,b),g.push(f,y,b)}})()})(),this.setIndex(g),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},gh=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let m=d,g=d+u.count;m<g;m+=3)for(let x=0;x<3;x++){let p=o.getX(m+x),_=o.getX(m+(x+1)%3);r.fromBufferAttribute(a,p),s.fromBufferAttribute(a,_),ip(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),ip(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ip(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var u_=Object.freeze({__proto__:null,BoxGeometry:gi,CapsuleGeometry:nh,CircleGeometry:Is,ConeGeometry:ih,CylinderGeometry:uo,DodecahedronGeometry:rh,EdgesGeometry:sh,ExtrudeGeometry:lh,IcosahedronGeometry:ch,LatheGeometry:Xr,OctahedronGeometry:hh,PlaneGeometry:Sn,PolyhedronGeometry:Yi,RingGeometry:uh,ShapeGeometry:dh,SphereGeometry:Os,TetrahedronGeometry:ph,TorusGeometry:Fs,TorusKnotGeometry:mh,TubeGeometry:fh,WireframeGeometry:gh});var Ji=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends Ji{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Wa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends qr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case $u:s=e,o=2*t-n;break;case Qu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $u:a=e,l=2*n-t;break;case Qu:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,_=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,f=(-1-m)*p+(1.5+m)*x+.5*g,y=m*p-m*x;for(let b=0;b!==o;++b)s[b]=_*a[h+b]+v*a[c+b]+f*a[l+b]+y*a[u+b];return s}},_h=class extends qr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},xh=class extends qr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case Rc:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Eg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ml,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};xn.prototype.TimeBufferType=Float32Array,xn.prototype.ValueBufferType=Float32Array,xn.prototype.DefaultInterpolation=Rc;var Wi=class extends xn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=Ka,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends xn{};yh.prototype.ValueTypeName="color";var Mh=class extends xn{};Mh.prototype.ValueTypeName="number";var bh=class extends qr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(s,0,a,c-o,a,c,l);return s}},mo=class extends xn{InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion",mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends xn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string",ji.prototype.ValueBufferType=Array,ji.prototype.DefaultInterpolation=Ka,ji.prototype.InterpolantFactoryMethodLinear=void 0,ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends xn{};Sh.prototype.ValueTypeName="vector";var rp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wh=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Tg=new wh,Bs=class{constructor(e){this.manager=e!==void 0?e:Tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eh=class extends Bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=rp.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=ws("img");function l(){h(),rp.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var fo=class extends Bs{constructor(e){super(e)}load(e,t,n,r){let s=new Gt,a=new Eh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,r),s}},go=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new Me,sp=new R,ap=new R,Th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var d_=new Me,p_=new R,m_=new R;var Ah=class extends Th{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var f_=new Me,g_=new Me,v_=new Me;var __=new R,x_=new On,y_=new R,M_=new R;var b_=new R,S_=new On,w_=new R,E_=new R;var Fh="\\[\\]\\.:\\/",Ag=new RegExp("["+Fh+"]","g"),Jl="[^"+Fh+"]",Rg="[^"+Fh.replace("\\.","")+"]",Cg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Jl)+/(WCOD+)?/.source.replace("WCOD",Rg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl)+"$"),Pg=["material","materials","bones","map"],st=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Pg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=class{constructor(i,e,t){let n=t||st.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray],st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var op=new Me,vo=class{constructor(e,t,n=0,r=1/0){this.ray=new qi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(op),this}intersectObject(e,t=!0,n=[]){return Rh(e,this,n,t),n.sort(lp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Rh(e[r],this,n,t);return n.sort(lp),n}};function lp(i,e){return i.distance-e.distance}function Rh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Rh(s[a],e,t,!0)}}var A_=new ee;var R_=new R,C_=new R;var P_=new R;var L_=new R,I_=new Me,U_=new Me;var D_=new R,N_=new ye,O_=new ye;var F_=new R,B_=new R,z_=new R;var H_=new R,k_=new vi;var V_=new Xt;var G_=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var It=i=>({value:i}),Lg="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",So=(i,e,t={})=>new rn({vertexShader:Lg,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t}),Np=4,Op="uniform highp sampler2D d;uniform vec4 cam;float loin(vec2 p){float z=texture2D(d,p).r;return cam.x*cam.y/(cam.y-z*(cam.y-cam.x));}float coc(vec2 p){float z=loin(p);return clamp((1.-cam.z/z)*cam.w-.12,0.,1.);}",wo=class{constructor(e){this.r=e,this.q=.7;let t=new Ye;t.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Ve(t),this.quad.frustumCulled=!1,this.sc=new _i,this.sc.add(this.quad),this.sc.matrixWorldAutoUpdate=!1,this.cam=new vi;let n=(r={})=>new Mn(4,4,{type:$i,depthBuffer:!1,...r});this.image=n({depthBuffer:!0,samples:4,depthTexture:new Wr(4,4,Kn)}),this.fond=n(),this.halo=Array.from({length:Np},()=>n()),this.C=It(new We(.1,200,10,0)),this.flou=So(`varying vec2 u;uniform sampler2D t;uniform vec2 px;${Op}
      void main(){float c=coc(u);vec3 s=min(texture2D(t,u).rgb,vec3(6.));float n=1.;if(c>.01){float R=c*26.;for(int i=1;i<30;i++){float f=float(i),a=f*2.39996,q=sqrt(f/30.);vec2 p=u+vec2(cos(a),sin(a))*q*R*px;float k=coc(p),w=smoothstep(0.,.35,k)*(k<c?clamp(k/c,0.,1.):1.)*clamp((k*26.-q*R)*.5+1.,0.,1.);s+=min(texture2D(t,p).rgb,vec3(6.))*w;n+=w;}}gl_FragColor=vec4(s/n,c);}`,{t:It(null),px:It(new ee),d:It(this.image.depthTexture),cam:this.C}),this.bas=So("varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float seuil;vec3 s(float x,float y){return min(texture2D(t,u+px*vec2(x,y)).rgb,vec3(8.));}void main(){vec3 c=(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.25;if(seuil>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(seuil*.7,seuil*1.8,l);}gl_FragColor=vec4(c,1.);}",{t:It(null),px:It(new ee),seuil:It(0)}),this.haut=So("varying vec2 u;uniform sampler2D t;uniform vec2 px;vec3 s(float x,float y){return texture2D(t,u+px*vec2(x,y)).rgb;}void main(){gl_FragColor=vec4((s(-1.,0.)+s(1.,0.)+s(0.,1.)+s(0.,-1.)+(s(-.5,.5)+s(.5,.5)+s(-.5,-.5)+s(.5,-.5))*2.)/12.,1.);}",{t:It(null),px:It(new ee)},{blending:hp,blendSrc:_o,blendDst:_o,transparent:!0}),this.U={t:It(this.image.texture),h:It(this.halo[0].texture),f:It(this.fond.texture),px:It(new ee),halo:It(.1),expo:It(1),satur:It(1.05),d:It(this.image.depthTexture),cam:this.C},this.fin=So(`varying vec2 u;uniform sampler2D t,h,f;uniform vec2 px;uniform float halo,expo,satur;${Op}
      vec3 neutre(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,n=1.-d*d/(p+d-.76);c*=n/p;return mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}
      vec3 m(vec2 p){vec3 c=texture2D(t,p).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
      void main(){vec3 c=m(u),a=m(u+vec2(px.x,0.)),b=m(u-vec2(px.x,0.)),e=m(u+vec2(0.,px.y)),g=m(u-vec2(0.,px.y)),lo=min(c,min(min(a,b),min(e,g))),hi=max(c,max(max(a,b),max(e,g)));c=clamp(c+(c*4.-a-b-e-g)*.14,lo,hi);c/=max(1.-max(c.r,max(c.g,c.b)),.02);
      float k=coc(u);if(k>.01)c=mix(c,texture2D(f,u).rgb,smoothstep(.02,.16,k));c+=texture2D(h,u).rgb*halo;c=neutre(c*expo);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,satur),0.,1.);vec2 w=u-.5;c*=1.-.10*smoothstep(.15,.62,dot(w,w));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`,this.U)}regle(e){for(let t in e)this.U[t].value=e[t]}net(e,t){this.C.value.z=e,this.C.value.w=t}taille(e,t){let n=this.r.getPixelRatio()*this.q,r=Math.max(2,Math.round(e*n)),s=Math.max(2,Math.round(t*n));this.W===r&&this.H===s||(this.W=r,this.H=s,this.image.setSize(r,s),this.fond.setSize(r>>1,s>>1),this.halo.forEach((a,o)=>a.setSize(Math.max(2,r>>o+2),Math.max(2,s>>o+2))),this.U.px.value.set(1/r,1/s),this.flou.uniforms.px.value.set(s/900/r,1/900))}passe(e,t,n){this.quad.material=e,this.r.setRenderTarget(t),this.r.autoClear=!n,this.r.render(this.sc,this.cam),this.r.autoClear=!0}rend(e,t){let{r:n}=this;this.C.value.x=t.near,this.C.value.y=t.far,n.setRenderTarget(this.image),n.render(e,t),this.infos={calls:n.info.render.calls,triangles:n.info.render.triangles};let r=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,this.flou.uniforms.t.value=this.image.texture,this.passe(this.flou,this.fond);let s=this.fond;this.halo.forEach((a,o)=>{this.bas.uniforms.t.value=s.texture,this.bas.uniforms.px.value.set(.5/s.width,.5/s.height),this.bas.uniforms.seuil.value=o?0:.9,this.passe(this.bas,a),s=a});for(let a=Np-1;a>0;a--)this.haut.uniforms.t.value=this.halo[a].texture,this.haut.uniforms.px.value.set(1/this.halo[a].width,1/this.halo[a].height),this.passe(this.haut,this.halo[a-1],!0);this.passe(this.fin,null),n.shadowMap.autoUpdate=r}};var Fe=512,Jr=9,Fp=(i,e=Kt)=>{let t=new Xi(i,Fe,Fe,Jr);return Object.assign(t,{format:e,wrapS:yn,wrapT:yn,minFilter:Zn,magFilter:nn,generateMipmaps:!0,anisotropy:8,colorSpace:qn}),t},Bh={value:null},zh={value:null};{let i=new Uint8Array(4*Jr).fill(128),e=new Xi(i,1,1,Jr);e.needsUpdate=!0,Bh.value=zh.value=e}async function Ig(){let i=new Image;i.src="mat/grain.jpg",await i.decode();let e=document.createElement("canvas");e.width=e.height=Fe;let t=e.getContext("2d",{willReadFrequently:!0}),n=new Uint8Array(Fe*Fe*4*Jr),r=new Uint8Array(Fe*Fe*4*Jr),s=new Float32Array(Fe*Fe);for(let l=0;l<Jr;l++){t.drawImage(i,l%3*Fe,Math.floor(l/3)*Fe,Fe,Fe,0,0,Fe,Fe);let c=t.getImageData(0,0,Fe,Fe).data;n.set(c,l*Fe*Fe*4);for(let h=0;h<Fe*Fe;h++)s[h]=(c[h*4]+c[h*4+1]*2+c[h*4+2])/4;for(let h=0;h<Fe;h++)for(let u=0;u<Fe;u++){let d=h*Fe+u,m=(l*Fe*Fe+d)*4,g=s[h*Fe+(u+Fe-1)%Fe],x=s[h*Fe+(u+1)%Fe],p=s[(h+Fe-1)%Fe*Fe+u],_=s[(h+1)%Fe*Fe+u];r[m]=128+(g-x)*.9,r[m+1]=128+(p-_)*.9,r[m+2]=s[d],r[m+3]=255}}let a=Fp(n),o=Fp(r);a.needsUpdate=o.needsUpdate=!0,Bh.value=a,zh.value=o}function er(i){let e=new xi({vertexColors:!0,roughness:.5,clearcoat:1,clearcoatRoughness:.28}),t={uG:Bh,uN:zh,uC:{value:new R(i.chair,i.pulpe,i.peau??i.chair)},uE:{value:new We(i.ech??1,i.relief??1,i.humide??.5,i.lueur??.3)},uPeau:{value:new We(i.lustre??.8,i.rugPeau??.35,i.reliefPeau??.35,i.echPeau??1)},uTon:{value:new ye(...i.ton||[1,1,1])}};return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aR,aN0; attribute vec2 aX; attribute float aD; varying vec3 vR,vN0,vP,vQ; varying vec2 vX; varying float vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position; vQ=normal; vR=aR; vN0=aN0; vX=aX; vD=aD;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray uG,uN; uniform vec3 uC,uTon; uniform vec4 uE,uPeau; varying vec3 vR,vN0,vP,vQ; varying vec2 vX; varying float vD;
void trois(vec3 p,vec3 w,float c,out vec3 col,out vec3 re,out float ha){
  vec3 a=texture(uG,vec3(p.zy,c)).rgb,b=texture(uG,vec3(p.xz,c)).rgb,d=texture(uG,vec3(p.xy,c)).rgb; vec3 x=texture(uN,vec3(p.zy,c)).rgb-.5,y=texture(uN,vec3(p.xz,c)).rgb-.5,z=texture(uN,vec3(p.xy,c)).rgb-.5;
  col=a*w.x+b*w.y+d*w.z; re=vec3(0.,x.y,x.x)*w.x+vec3(y.x,0.,y.y)*w.y+vec3(z.xy,0.)*w.z; ha=x.z*w.x+y.z*w.y+z.z*w.z; }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 poi=pow(abs(normalize(vN0)),vec3(5.)); poi/=poi.x+poi.y+poi.z; vec3 dC,dP,rC,rP; float hC,hP; float sk=step(.5,vX.y)*step(vX.y,1.5), pep=step(1.5,vX.y);
trois(vR*uE.x*mix(1.,uPeau.w,sk),poi,sk>.5?uC.z:uC.x,dC,rC,hC); vec3 poq=pow(abs(normalize(vQ)),vec3(5.)); poq/=poq.x+poq.y+poq.z; trois(vP*uE.x*1.5+.37,poq,uC.y,dP,rP,hP);
float casse=(1.-sk)*(1.-pep)*clamp(max(1.-vX.x,smoothstep(.12,.75,vD+hP*.5)),0.,1.);
vec3 det=mix(mix(dC,vec3(.5),pep*.6),dP,casse)*2.; float ha=mix(hC,hP,casse);
diffuseColor.rgb*=uTon*pow(max(det,.02),vec3(mix(1.35,1.8,casse)))*mix(1.,.8,casse); vec3 creux=mix(rC*mix(uE.y,uPeau.z,sk),rP*uE.y*1.5,casse);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.62,uPeau.y,sk),.5,casse);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+mat3(viewMatrix)*(creux*3.2));`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.75));").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat=mix(mix(uE.z*.45,uPeau.x,sk),uE.z*(.55+hP),casse); material.clearcoatRoughness=mix(mix(.34,.16,sk),.24,casse);`).replace("#include <aomap_fragment>","{ float cr=clamp(1.+ha*mix(.9,2.4,casse),.3,1.15); reflectedLight.indirectDiffuse*=cr; reflectedLight.directDiffuse*=mix(1.,cr,.6); reflectedLight.directSpecular*=cr; float bo=1.-saturate(dot(normal,normalize(vViewPosition))); reflectedLight.indirectDiffuse+=diffuseColor.rgb*sqrt(max(diffuseColor.rgb,0.))*uE.w*(1.-sk*.7)*(.55+.9*bo*bo); }")},e.customProgramCacheKey=()=>"aliment5",e}function Eo(i,e,t,n=0){let r=i.geometry,s=r.attributes.position.count,a=new ye(t),o=new Float32Array(s*3);for(let l=0;l<s;l++)o.set([a.r,a.g,a.b],l*3);return r.setAttribute("color",new Ge(o,3)),r.setAttribute("aR",r.attributes.position.clone()),r.setAttribute("aN0",r.attributes.normal.clone()),r.setAttribute("aX",new Ge(new Float32Array(s*2).map((l,c)=>c%2?0:1-n),2)),r.setAttribute("aD",new Ge(new Float32Array(s),1)),i.material=e,i}async function Hs(i){let e=await fetch(`mat/${i}.json`);if(!e.ok)throw new Error("mat/"+i);let t=atob(await e.json()),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let r=n.buffer,s=new Uint8Array(r,0,2);return s[0]===31&&s[1]===139&&(r=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r}var yi=class{constructor(e,{h:t,durete:n,fin:r=.055,e:s=[1,1,1]},a){Object.assign(this,{nom:e,h:t,durete:n,fin:r,e:s,k:-1,kmax:1,o:new ut}),this.g=new Ye,this.g.boundingSphere=new $t(new R,3),this.mt=a}async charge(){let e=await Hs(this.nom),[t,n,r,s]=new Uint32Array(e,0,4),a=new Uint8Array(e),o=16;this.kmax=s/1e3,this.F=[];let l=new Int32Array(t*3);for(let p=0;p<r;p++){let _=new Float32Array(t*3);for(let v=0;v<3;v++)for(let f=0;f<t;f++){let y=v*t+f,b=a[o+y]|a[o+t*3+y]<<8;l[y]+=b>>1^-(b&1),_[f*3+v]=l[y]/2e3}o+=t*6,this.F.push({p:_})}for(let p=0;p<r;p++){let _=new Float32Array(t*3),v=new Float32Array(t);for(let f=0;f<3;f++)for(let y=0;y<t;y++)_[y*3+f]=(a[o+f*t+y]<<24>>24)/31;o+=t*3;for(let f=0;f<t;f++)v[f]=a[o+f]/248;o+=t,Object.assign(this.F[p],{n:_,d:v})}this.o.scale.set(...this.e);for(let p of this.F){let _=-9,v=9;for(let f of[1,3])if(_<-8)for(let y=0;y<t;y++){let b=p.p[y*3]*this.e[0],M=p.p[y*3+1]*this.e[1],w=p.p[y*3+2]*this.e[2];b<.05-.07*f||b>.05+.07*f||Math.abs(w)>.07*f||(M>_&&(_=M),M<v&&(v=M))}p.c=[_,v]}let c=new Float32Array(t*3),h=new Float32Array(t*2),u=p=>Math.pow(p/255,2.2);for(let p=0;p<t;p++){for(let _=0;_<3;_++)c[p*3+_]=u(a[o+_*t+p]);h[p*2]=a[o+3*t+p]/255,h[p*2+1]=a[o+4*t+p]}o+=t*5;let d=new Uint32Array(n),m=0;for(let p=0;p<n;p++){let _=(a[o+p]|a[o+n+p]<<8|a[o+2*n+p]<<16|a[o+3*n+p]<<24)>>>0;m+=_>>>1^-(_&1),d[p]=m}let g=this.g,x=(p,_,v)=>g.setAttribute(p,new Ge(_,v));x("position",this.F[0].p.slice(),3),x("normal",this.F[0].n.slice(),3),x("aD",this.F[0].d.slice(),1),x("aR",this.F[0].p,3),x("aN0",this.F[0].n,3),x("color",c,3),x("aX",h,2),g.setIndex(new Ge(d,1));for(let p of["position","normal","aD"])g.attributes[p].setUsage(Sp);this.m=new Ve(g,this.mt),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.o.add(this.m),this.k=0}contact(e){let t=this.F,n=t.length;if(!n)return[this.h,-this.h];let r=Math.min(n-1.0001,Math.max(0,e/this.kmax)*(n-1)),s=Math.max(0,Math.floor(r)),a=r-s,o=t[s].c,l=(t[s+1]||t[s]).c;return[o[0]+(l[0]-o[0])*a,o[1]+(l[1]-o[1])*a]}ecrase(e){if(this.k<0||Math.abs(e-this.k)<.0015)return;this.k=e;let t=this.F,n=t.length;if(n<2)return;let r=Math.min(n-1.0001,Math.max(0,e/this.kmax)*(n-1)),s=Math.floor(r),a=r-s,o=t[s],l=t[s+1],c=this.g.attributes;for(let[h,u]of[["position","p"],["normal","n"],["aD","d"]]){let d=c[h].array,m=o[u],g=l[u];for(let x=0,p=d.length;x<p;x++)d[x]=m[x]+(g[x]-m[x])*a;c[h].needsUpdate=!0}}},Bp=i=>Promise.all([Ig(),...i.map(e=>e.charge())]);var{abs:wn,min:tr,max:En,exp:an,pow:Hh}=Math,ks=i=>tr(1,En(0,i)),To=(i,e,t)=>(t=ks((t-i)/(e-i)),t*t*(3-2*t));var Ug="vec3 irradiance = dotNL * directLight.color;",kp=Ae.lights_physical_pars_fragment.replace(Ug,"vec3 irradiance = dotNL * directLight.color; vec3 irrD = saturate((dot(geometryNormal, directLight.direction) + uDif.rgb) / (1. + uDif.rgb)) * directLight.color;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += irrD * BRDF_Lambert( material.diffuseColor );");if(!kp.includes("irrD * BRDF"))throw new Error("\xE9clairage : three.js a chang\xE9");var Dg=(()=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createImageData(128,128),r=(a,o)=>{let l=a/128*8%1,c=(o/128*8+(l<.5?l:1-l)*1.1)%1,h=l%.5*4-1,u=c*2-1;return Math.sqrt(En(0,1-h*h*.9))*(1-.55*u*u)};for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=(a*128+o)*4;n.data[l]=128+(r(o-1+128,a)-r(o+1,a))*110,n.data[l+1]=128+(r(o,a-1+128)-r(o,a+1))*110,n.data[l+2]=r(o,a)*255,n.data[l+3]=255}t.putImageData(n,0,0);let s=new $n(e);return s.wrapS=s.wrapT=yn,s.anisotropy=4,s})();function At(i={}){let{dif:e=[0,0,0],duvet:t=0,tricot:n=0,relief:r=1,lum:s=!0,...a}=i,o=a.clearcoat?xi:Ji,l=new o({roughness:.6,vertexColors:!0,...a}),c={uDif:{value:new ye(...e)},uDuvet:{value:t},uMaille:{value:Dg},uTri:{value:new ee(n,r)}};return l.userData.u=c,l.onBeforeCompile=h=>{Object.assign(h.uniforms,c),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+(s?"attribute vec3 aE; ":"")+"varying vec3 vE,vRe,vRn;").replace("#include <begin_vertex>",`#include <begin_vertex>
vE=`+(s?"aE":"vec3(1.)")+"; vRe=position; vRn=normal;"),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE,vRe,vRn; uniform vec3 uDif; uniform float uDuvet; uniform vec2 uTri; uniform sampler2D uMaille;`).replace("#include <lights_physical_pars_fragment>",kp).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(n?"float tk; { vec3 w=pow(abs(vRn),vec3(4.)); w/=w.x+w.y+w.z; vec3 a=texture2D(uMaille,vRe.zy*uTri.x).rgb,b=texture2D(uMaille,vRe.xy*uTri.x).rgb,d=texture2D(uMaille,vRe.xz*uTri.x).rgb; a.xy-=.5; b.xy-=.5; d.xy-=.5; vec3 r=vec3(0.,a.y,a.x)*w.x+vec3(b.xy,0.)*w.z+vec3(d.x,0.,d.y)*w.y; tk=a.z*w.x+b.z*w.z+d.z*w.y; normal=normalize(normal+normalize(normalMatrixF*(vRn+r*2.2*uTri.y))-normalize(normalMatrixF*vRn)); }":"")).replace("#include <aomap_fragment>",`{ vec3 e=vE; reflectedLight.indirectDiffuse*=e; reflectedLight.indirectSpecular*=dot(e,vec3(.33))*e; ${n?"float ct=mix(1.,.62+.5*tk,uTri.y); reflectedLight.indirectDiffuse*=ct; reflectedLight.directDiffuse*=ct;":""}
float nv=saturate(dot(normal,normalize(vViewPosition))); reflectedLight.indirectDiffuse+=diffuseColor.rgb*(uDuvet*pow(1.-nv,2.5)+uDif*uDif*1.6*pow(1.-nv,3.))*e; }`),n&&(h.fragmentShader=h.fragmentShader.replace("uniform sampler2D uMaille;",`uniform sampler2D uMaille; uniform mat3 normalMatrix; 
#define normalMatrixF normalMatrix`))},l.customProgramCacheKey=()=>"bande"+(n?"t":"")+(s?"l":""),l}var Ng={roughness:.5,dif:[.42,.17,.11]},zp={peau:()=>At(Ng),haut:()=>At({roughness:.9,duvet:.55,tricot:3.2,relief:.55}),haut2:()=>At({roughness:.92,duvet:.55,tricot:6,relief:.45}),jean:()=>At({roughness:.88,duvet:.3,tricot:7,relief:.25}),jean2:()=>At({roughness:.88,duvet:.3}),bavoir:()=>At({roughness:.9,duvet:.45,tricot:6,relief:.35}),blanc:()=>At({roughness:.7,duvet:.2}),cheveux:()=>At({roughness:.46,duvet:.35,dif:[.12,.08,.05]}),sourcil:()=>At({roughness:.6,duvet:.2}),oeil:()=>At({roughness:.16,clearcoat:1,clearcoatRoughness:.03,dif:[.2,.2,.2]}),reflet:()=>new bn({color:"#ffffff",toneMapped:!1}),dent:()=>At({roughness:.25,dif:[.2,.18,.15]}),langue:()=>At({roughness:.38,dif:[.5,.15,.12]}),levre:()=>At({roughness:.4,dif:[.45,.16,.12]})};async function Ao(i){let e=await Hs(i),t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=new Uint8Array(e),s=4+t;for(let a of n.pieces){let{n:o,f:l,lo:c,e:h}=a,u=new Ye,d=new Float32Array(o*3),m=new Float32Array(o*3),g=f=>{let y=new Float32Array(o*3);for(let b=0;b<3;b++)for(let M=0;M<o;M++)y[M*3+b]=Hh(r[s+b*o+M]/255,2.2);s+=o*3,u.setAttribute(f,new Ge(y,3))},x=o*3;for(let f=0;f<3;f++){let y=0;for(let b=0;b<o;b++){let M=f*o+b;y=y+(r[s+M]|r[s+x+M]<<8)&65535,d[b*3+f]=c[f]+y*h}}s+=x*2;for(let f=0;f<3;f++)for(let y=0;y<o;y++)m[y*3+f]=(r[s+f*o+y]<<24>>24)/127;if(s+=x,u.setAttribute("position",new Ge(d,3)),u.setAttribute("normal",new Ge(m,3)),g("color"),g("aE"),a.os){let f=new Uint16Array(o*4),y=new Float32Array(o*4);for(let b=0;b<4;b++)for(let M=0;M<o;M++)f[M*4+b]=r[s+b*o+M],y[M*4+b]=r[s+4*o+b*o+M]/255;s+=o*8;for(let b=0;b<o;b++){let M=y[b*4]+y[b*4+1]+y[b*4+2]+y[b*4+3]||1;for(let w=0;w<4;w++)y[b*4+w]/=M}u.setAttribute("skinIndex",new Ge(f,4)),u.setAttribute("skinWeight",new Ge(y,4))}if(a.uv){let f=new Float32Array(o*2);for(let y=0;y<2;y++)for(let b=0;b<o;b++)f[b*2+y]=(r[s+y*o+b]|r[s+2*o+y*o+b]<<8)/65535*a.uv;s+=o*4,u.setAttribute("uv",new Ge(f,2))}let p=l*3,_=new Uint32Array(p),v=0;for(let f=0;f<p;f++){let y=(r[s+f]|r[s+p+f]<<8|r[s+2*p+f]<<16|r[s+3*p+f]<<24)>>>0;v+=y>>>1^-(y&1),_[f]=v}s+=p*4,u.setIndex(new Ge(_,1)),a.g=u}return n}var kh=["ferme","rond","triste","grand","souci","colere","leve","joues"];function Og(i){let{w:e,y:t,cr:n,hb:r,profil:s,px:a,py:o}=i,[l,c]=i.c,h=s[0].length-1,u=s.length-1,d=(v,f)=>{let y=ks(wn(v)/a)*h,b=ks((f-o[0])/(o[1]-o[0]))*u,M=tr(h-1,y|0),w=tr(u-1,b|0),C=y-M,L=b-w;return(s[w][M]*(1-C)+s[w][M+1]*C)*(1-L)+(s[w+1][M]*(1-C)+s[w+1][M+1]*C)*L},m=v=>t+n*(v-.45),g=v=>t+n*.55-(n+r)*Hh(En(0,1-v),.62),x=(v,f,y)=>d(v,f+y)-d(v,f),p={ferme(v,f,y,b){if(y<.05&&b!=="dent"&&b!=="langue")return null;let M=tr(1,(v/e)**2),w=m(M),C=g(M),L=En(0,w-C),F=w-L*.34;if(b==="barbe"){let G=1-To(1,1.15,wn(v)/e),V=(f>w?(F-w)*an(-(((f-w)/.04)**2)):f>=C?F-f:(F-C)*an(-(((C-f)/.085)**2)))*G,q=an(-(((wn(v)-e*.95)/.06)**2)-((f-(t+n*.55-.05))/.06)**2),Y=-Math.sign(v)*.022*q,ne=V+.04*q;return[Y,ne,d(v+Y,f+ne)-d(v,f)+.008*G*an(-((En(0,C-.03-f)/.05)**2))*To(C+.005,C-.03,f)+.01*q]}if(wn(v)>e*1.15||f>w+.09)return null;let H=1-To(1,1.15,wn(v)/e);if(b==="dent"||b==="langue")return[0,(F-f)*.92,-.03];let O;return b==="levre"?O=wn(f-w)<wn(f-C)?F-w+.0015:F-C-.0015:f>w?O=(F-w)*an(-(((f-w)/.04)**2)):f>=C?O=F-f:O=(F-C)*an(-(((C-f)/.085)**2)),O*=H,[0,O,x(v,f,O)+(b==="barbe"&&f<w?.012*H*an(-((En(0,C-f)/.05)**2)):0)]},rond(v,f,y,b){if(y<.05)return null;let M=Math.hypot(v/(e*1.5),(f-t+.03)/.14),w=an(-M*M*1.3);if(w<.004)return null;let C=-v*.42*w,L=-((v/e)**2)*n*.75*w;return[C,L,x(v,f,L)+(d(v+C,f)-d(v,f))+.012*w]},triste(v,f,y,b){if(y<.05)return null;let M=(v/e)**2,w=an(-(((f-t)/.07)**2))*an(-((En(0,wn(v)-e)/.035)**2));if(w<.004)return null;let C=-(tr(M,1.7)*n*1.75-n*.55)*w;return[0,C,x(v,f,C)]},grand(v,f,y,b){if(y<.05)return null;let M=tr(1,(v/e)**2),w=m(M),C=g(M),L=f>=w?0:f>C?(w-f)/En(1e-4,w-C):an(-(((C-f)/.1)**2)),F=1-To(.8,1.7,wn(v)/e);if(L*F<.004||b==="dent"&&f>t)return null;let H=-.034*L*F*Hh(En(0,1-M*.6),.6);return[0,H,x(v,f,H)]},joues(v,f,y,b){if(y<.05)return null;let M=an(-(((wn(v)-.165)/.06)**2)-((f+.075)/.05)**2);return M<.01?null:[0,.016*M,.016*M]}},_=v=>(f,y,b,M)=>{if(M!=="sourcil")return null;let w=ks((wn(f)-.03)/.16),C=v(w);return[0,C,(C>0?x(f,tr(.15,y),0):0)-En(0,C)*.25]};return p.souci=_(v=>.04*(1-v)**1.3-.014*v),p.colere=_(v=>-.026*(1-v)+.008*v),p.leve=_(()=>.03),(v,f)=>{let y=f.length/3,b={};for(let M of kh){let w=null;for(let C=0;C<y;C++){let L=p[M](f[C*3]-l,f[C*3+1]-c,f[C*3+2],v);L&&(w||=new Float32Array(y*3),w.set(L,C*3))}w&&(b[M]=w)}return b}}var Hp=(i,e)=>{let t=new Ye;return t.setAttribute("position",new Ge(e,3)),t.setIndex(i.index),t.computeVertexNormals(),t.attributes.normal.array};function Fg(i,e){let t=kh.filter(s=>e[s]);if(!t.length)return null;let n=i.attributes.position.array,r=Hp(i,n);i.morphTargetsRelative=!0,i.morphAttributes.position=[],i.morphAttributes.normal=[];for(let s of t){let a=n.slice();for(let l=0;l<a.length;l++)a[l]+=e[s][l];let o=Hp(i,a);for(let l=0;l<o.length;l++)o[l]-=r[l];i.morphAttributes.position.push(new Ge(e[s],3)),i.morphAttributes.normal.push(new Ge(o,3))}return t}var Bt=(i,e=0,t=0,n=0)=>{let r=new ut;return r.position.set(e,t,n),i?.add(r),r};async function Vh(i,e){let[t,n]=await Promise.all([Ao("p_"+i),e&&Ao("p_"+e)]),r=Object.fromEntries(t.os.map(M=>[M.n,M.t])),[s,a,o,l]=t.repos,c={nom:i,h:t,root:new ut,J:{},lids:[],morphs:null};c.face=Bt(c.root),c.sol=Bt(c.face),c.body=Bt(c.face),c.hips=Bt(c.body,0,r.bassin[1],0),c.upper=Bt(c.hips,0,r.buste[1]-r.bassin[1],0),c.chest=c.upper;let h=r.buste,u=r.tete;c.head=Bt(c.upper,u[0],u[1]-h[1],u[2]);let d={bassin:c.hips,buste:c.upper,tete:c.head,pieds:c.sol};for(let[M,w]of[["L",1],["R",-1]]){let C=r["bras_"+M],L=c["arm"+M]=Bt(c.upper,C[0],C[1]-h[1],C[2]),F=c.J["fore"+M]=Bt(L,0,-o,0),H=c.J["hand"+M]=Bt(F,0,-l,0);if(c.J["paume"+M]=Bt(H,0,-.1*t.main,0),L.rotation.z=w*s,F.rotation.x=-a,Object.assign(d,{["bras_"+M]:L,["avant_bras_"+M]:F,["main_"+M]:H}),c.J["foot"+M]=Bt(c.sol,w*.11,0,0),r["tibia_"+M]){let O=r["tibia_"+M];d["tibia_"+M]=c.J["shin"+M]=Bt(c.hips,O[0],O[1]-r.bassin[1],O[2])}}c.root.updateMatrixWorld(!0);let m=t.os.map(M=>d[M.n]),g=new so(m,m.map(M=>M.matrixWorld.clone().invert())),x={},p=M=>x[M]||=(zp[M]||zp.blanc)();c.mats=x;let _=Og(t.bouche),v=[];c.yeux=[];let f=(M,w)=>{let C=new Cs(M.g,w);return C.bind(g,new Me),C.frustumCulled=!1,c.root.add(C),C},y={};for(let M of"GD"){let w=new ut;w.matrixAutoUpdate=!1,w.matrix.fromArray(t.yeux[M]).premultiply(new Me().makeTranslation(-u[0],-u[1],-u[2])),c.head.add(w),y[M]={e:w,globe:Bt(w),pau:Bt(w)},c.yeux.push(y[M].globe),c.lids.push(y[M].pau)}for(let M of t.pieces){let w,C=p(M.mat);if(M.nom==="corps")w=f(M,C),M.mat==="peau"&&(c.mains=w);else if(M.nom[0]==="g")w=new Ve(M.g,C),y[M.nom[6]].globe.add(w);else if(M.nom[0]==="p"){let L=M.g.attributes.aE;for(let F=0;L&&F<L.array.length;F++)L.array[F]=Math.max(L.array[F],L.normalized?205:.8);w=new Ve(M.g,C),y[M.nom[9]].pau.add(w)}else{let L=M.mat==="reflet"?null:Fg(M.g,_(M.mat==="cheveux"?"barbe":M.mat,M.g.attributes.position.array));w=new Ve(M.g,C),w.position.set(-u[0],-u[1],-u[2]),c.head.add(w),L&&v.push([w,L.map(F=>kh.indexOf(F))])}w.castShadow=M.mat!=="reflet",w.receiveShadow=M.nom[0]!=="g"&&M.mat!=="reflet"}n&&(c.poing=f(n.pieces[0],p("peau")),c.poing.visible=!1,c.poing.castShadow=c.poing.receiveShadow=!0);let b=t.bouche;return c.bouche=Bt(c.head,0,b.c[1]+b.y-u[1],b.profil[Math.round((b.y-b.py[0])/(b.py[1]-b.py[0])*(b.profil.length-1))][0]-u[2]),c.regard=Bt(c.head,0,t.yeux.G[13]-u[1],t.yeux.G[14]-u[2]),c.visage=M=>{let w=ks(M.ouv||0),C=[1-w,M.rond||0,M.triste||0,En(0,(M.ouv||0)-1),M.souci||0,M.colere||0,M.leve||0,M.joues||0];for(let[L,F]of v)F.forEach((H,O)=>{L.morphTargetInfluences[O]=C[H]})},c.regarde=(M,w)=>{for(let C of c.yeux)C.rotation.set(w,M,0,"YXZ")},c.ferme=M=>{for(let w of c.lids)w.rotation.x=M*t.ferme},c.visage({}),c}var{sin:Gs,cos:Bg,PI:Wp,abs:jp,max:bi,min:Xp,hypot:zg,atan2:Vp,acos:Hg,exp:Ro,sqrt:kg}=Math,rr=(i=0,e=0,t=0)=>new R(i,e,t),Be=(i,e,t)=>Xp(t,bi(e,i)),Po=i=>(i=Be(i,0,1),i*i*(3-2*i)),Gh=matchMedia("(prefers-reduced-motion: reduce)").matches?.35:1,Uo=i=>{let e=(i*7919+11)%2147483647;for(let n=0;n<4;n++)e=e*16807%2147483647;let t=()=>(e=e*16807%2147483647)/2147483647;return Object.assign(t,{entre:(n,r)=>n+(r-n)*t()})},Wh=(i,e)=>{let t=Gs(i*127.1+e*311.7)*43758.5453;return(t-Math.floor(t))*2-1},on=(i,e=0)=>{let t=Math.floor(i),n=i-t,r=n*n*n*(n*(n*6-15)+10);return Wh(t,e)+(Wh(t+1,e)-Wh(t,e))*r},he=(i,e=0)=>on(i,e)*.7+on(i*2.3+9,e+5)*.3,mt=class{constructor(e,t,n){this.x=[...e],this.v=e.map(()=>0),this.c=[...e],this.f=t,this.z=n}va(e,t,n=this.f){let r=2*Wp*n,s=bi(1,Math.ceil(t*r/.35)),a=t/s;for(let o=0;o<s;o++)for(let l=0;l<this.x.length;l++)this.v[l]+=(r*r*(e[l]-this.x[l])-2*this.z*r*this.v[l])*a,this.x[l]+=this.v[l]*a;return this.c=e,this.x}pousse(e){for(let t=0;t<e.length;t++)this.v[t]+=e[t]}},Ws=class{constructor(e){this.r=Uo(e),this.n=1+this.r()*2,this.u=9}maj(e,t){this.n-=e,this.u+=e,(this.n<0||t&&this.u>.9&&this.r()<.6)&&this.u>.25&&(this.u=0,this.n=this.r()<.16?.27:this.r.entre(1.8,5.2));let n=this.u;return n<.07?Po(n/.07):n<.21?1-Po((n-.07)/.14):0}},qp=[-.06,.13,.3,.2],pt=(i,e=qp,t=[0,0,0],n=0)=>({a:i,b:e,t,pen:n}),Yp=[pt([-.6,.32,1.05,-.1],[-.5,.28,.95,-.1]),pt([-.95,.24,1.2,.05],[-.1,.14,.4,.2],[0,0,.05]),pt([-.72,.06,1.3,.5],[-.66,.06,1.2,.5],[.05,0,0],.05),pt([-.7,.62,.85,-.3],[-.3,.16,.7,.3],[0,0,-.06],-.02),pt([-.55,.12,1.75,.6],[-.08,.13,.35,.2],[.03,0,.04])],Lo={ecoute:{seq:[pt(qp),pt([-.42,.03,1,.55],[-.38,.03,.95,.55]),pt([-.1,.16,.4,.2],[-.02,.12,.25,.2],[0,0,.06])],tient:[2.6,5],r:{autre:6,bebe:3,cam:1},ex:[0,0,.45],hoche:1},parle:{seq:Yp,tient:[.8,1.9],r:{autre:5,bebe:2,cam:3},ex:[0,0,.6],bat:1},montre:{cote:1,seq:[pt([-.55,1.22,.2,0],[-.32,.5,1.4,.3],[-.02,0,.04]),pt([-.75,.75,.75,0],[-.32,.5,1.4,.3]),pt([-.5,1.3,.12,0],[-.1,.14,.4,.2],[0,0,.06],.04)],tient:[1.3,2.6],r:{autre:3,bebe:5,cam:2},ex:[0,0,.7],bat:.6},coucou:{droite:1,seq:[pt([-2.6,.55,.45,0],[-.15,.2,.5,.2],[-.05,0,.07])],tient:[3,4],r:{cam:8,bebe:1,autre:1},ex:[0,0,.9],salue:1},tient:{cote:1,seq:[pt([-1.05,.45,1.1,.1],[-.12,.16,.45,.2],[.02,0,.03],-.02),pt([-1.2,.3,1.2,.2],[-.45,.35,.95,0],[.04,0,-.04])],tient:[1.4,2.6],r:{baton:5,autre:4,bebe:1},ex:[0,.35,.35],bat:.8},pense:{cote:1,seq:[pt([-1.35,-.1,2.05,.1],[-.5,-.1,1.45,.5],[.02,0,.13]),pt([-1.3,-.06,2,.1],[-.52,-.08,1.4,.5],[-.05,0,.17],.02)],tient:[1.6,3],r:{bebe:4,haut:3,autre:2},ex:[0,.4,0],bat:.3},penaud:{seq:[pt([-.42,-.12,.95,.55],[-.4,-.12,.9,.55],[.12,0,.09],.08),pt([-.12,.1,.3,.2],[-.1,.1,.3,.2],[.16,0,.05],.06)],tient:[1.8,3],r:{sol:5,autre:4},ex:[0,.75,0],bat:.35},peur:{seq:[pt([-1.75,-.24,1.9,0],[-1.72,-.24,1.9,0],[.08,0,0],.09),pt([-1.55,-.05,1.95,.1],[-1.6,-.12,1.95,.1],[.12,0,.06],.05)],tient:[1.5,2.6],r:{bebe:5,autre:4},ex:[0,1,0],bat:.3,frisson:1},joie:{seq:[pt([-2.75,.4,.35,0],[-2.75,.4,.35,0],[-.12,0,0]),pt([-2.1,.55,1.5,0],[-2.1,.55,1.5,0],[-.04,0,.05])],tient:[.9,1.5],r:{bebe:4,autre:4,cam:2},ex:[0,0,.9],saute:1}};Lo.non=Lo.penaud;var nr=rr(),Mi=rr(),Co=rr(),jh=new Me,Gp=new Me,ir=rr(),Vs=rr();function Xh(i,e,t,n=.7){let r=e==="L"?1:-1,s=i["arm"+e],a=i.J["fore"+e],o=-a.position.y,l=-i.J["hand"+e].position.y-i.J["paume"+e].position.y*.6;s.parent.updateWorldMatrix(!0,!1),ir.copy(t).applyMatrix4(jh.copy(s.parent.matrixWorld).invert()).sub(s.position);let c=Be(ir.length(),jp(o-l)*1.15+.01,(o+l)*.995),h=Wp-Hg(Be((o*o+l*l-c*c)/(2*o*l),-1,1));ir.normalize(),nr.set(0,-o-l*Bg(h),l*Gs(h)).normalize(),Mi.set(0,-1,0).addScaledVector(nr,nr.y).normalize(),Mi.lengthSq()<.5&&Mi.set(0,0,-1),h>.02&&(Mi.set(0,-o,0),Mi.addScaledVector(nr,-Mi.dot(nr)).normalize()),Co.crossVectors(nr,Mi),jh.makeBasis(nr,Mi,Co),Vs.set(r*n,-1,-.25),Vs.addScaledVector(ir,-Vs.dot(ir)).normalize(),Co.crossVectors(ir,Vs),Gp.makeBasis(ir,Vs,Co).multiply(jh.transpose()),s.quaternion.setFromRotationMatrix(Gp),a.rotation.set(-h,0,0)}var Io=class{constructor(e,t,n,r){Object.assign(this,{R:e,cote:t,taille:r,r:Uo(n),g:n*13,n:"",i:0,fin:0,dom:t>0?"L":"R",voix:0,lent:0,bat:-9,saut:0,vs:0,phase:9,regard:null,cible:"cam",finR:0}),this.pau=new Ws(n),this.h0=e.hips.position.y,this.ep={L:new mt([-.1,.13,.2],1.9,.68),R:new mt([-.1,.13,.2],1.75,.68)},this.co={L:new mt([.35],2.2,.55),R:new mt([.35],2.05,.55)},this.re={L:[.35],R:[.35]},this.ma={L:new mt([0,0],2.8,.42),R:new mt([0,0],2.8,.42)},this.te=new mt([0,0,0],1.75,.8),this.oe=new mt([0,0],6,1),this.bu=new mt([0,0,0],1.15,.78),this.bas=new mt([0,0,0],.62,.95),this.ge=new mt([0],2.3,.5),this.ex=new mt([0,0,.4],2.4,1),this.poids=.6*t,this.finP=1+this.r()*2}geste(e,t){let n=this.i;if(e.seq.length>1)for(;n===this.i;)n=Math.floor(this.r()*e.seq.length);else n=0;t&&(n=e.seq===Yp?n:0),this.i=n,this.fin=this.r.entre(...e.tient),this.dom=e.droite?"R":e.cote?this.cote>0?"L":"R":this.r()<.6?this.cote>0?"L":"R":this.cote>0?"R":"L",this.v=this.r.entre(.86,1.1);for(let r of["L","R"]){let s=r===this.dom?e.seq[n].a:e.seq[n].b;this.ep[r].pousse([-(s[0]-this.ep[r].x[0])*1.5,-(s[1]-this.ep[r].x[1])*1.1,0])}}choisitRegard(e){let t=Object.entries(e.r).filter(([s])=>s!==this.cible),n=t.reduce((s,[,a])=>s+a,0),r=this.r()*n;for(let[s,a]of t)if((r-=a)<=0){this.cible=s;break}this.finR=this.cible==="autre"?this.r.entre(1.4,3.2):this.r.entre(.8,1.9)}maj(e,t,n){let{R:r,r:s,g:a,cote:o}=this,l=Lo[n.n]||Lo.ecoute,c=n.n!==this.n;c&&(this.n=n.n,this.geste(l,!0),this.t0=t,(this.t0===void 0||s()<.8)&&this.choisitRegard(l),this.phase=l.saute?0:9),this.voix+=(n.voix-this.voix)*(1-Ro(-e*26)),this.lent+=(n.voix-this.lent)*(1-Ro(-e*5));let h=this.voix,u=h>this.lent+.09&&t-this.bat>.34;if(this.fin-=e,u){this.bat=t;let ae=(l.bat||0)*s.entre(.5,1.15)*Gh;this.fin<0&&l.bat?this.geste(l):ae&&(this.ep[this.dom].pousse([.9*ae,.25*ae,0]),this.co[this.dom].pousse([-3.2*ae]),s()<.45&&this.co[this.dom==="L"?"R":"L"].pousse([-1.6*ae])),this.te.pousse([(.75+.4*s())*(.4+ae*.6),(s()-.5)*.5*ae,(s()-.5)*.7*ae]),this.bu.pousse([.16*ae,(s()-.5)*.3*ae,0])}this.fin<0&&(!l.bat||n.voix<.02)&&this.fin<(l.bat?-.5:0)&&this.geste(l),l.hoche&&n.autreParle&&s()<e*.42&&(this.te.pousse([1.5,0,0]),this.oui=t+.34),this.oui&&t>this.oui&&(this.te.pousse([1.1,0,0]),this.oui=0),this.finP-=e,this.finP<0&&(this.poids=-Math.sign(this.poids||1)*s.entre(.45,1),this.finP=s.entre(2.6,6));let d=0;if(l.saute&&(this.phase+=e,this.saut<=0&&this.phase>0&&this.phase<.2?d=.075:this.saut<=0&&this.phase>=.2&&this.phase<1&&(this.vs=2.35*s.entre(.82,1.08)*kg(Gh),this.saut=1e-4,this.phase=9,this.ge.pousse([-1.5]))),this.saut>0&&(this.vs-=11*e,this.saut+=this.vs*e,this.saut<=0)){this.saut=0,this.ge.pousse([1.5]),this.te.pousse([2.2,0,0]);for(let ae of"LR")this.co[ae].pousse([2.5]),this.ep[ae].pousse([1.4,0,0]);this.phase=-s.entre(.12,.75)}let m=Be(this.ge.va([d],e)[0],-.03,.12),g=this.bas.va([this.poids*.034,-jp(this.poids)*.006,this.poids],e),x=Gs(t*(l.frisson?2.6:1.55)+a+he(t*.3,a)*.8),p=Xp(1,this.saut*6);r.hips.position.set((g[0]+he(t*.45,a)*.006)*(1-p),this.h0+g[1]-bi(0,m)-.004,he(t*.4,a+2)*.006),r.hips.rotation.set(0,g[2]*.05,-g[2]*.042);let _=l.seq[this.i],v=_.pen+m*1.4+(l.frisson?.012*on(t*9,a):0),f=this.dom==="L"?1:-1,y=this.bu.va([v+h*.02,(this.reg?this.reg[0]*.16:0)-f*_.a[0]*.05*.6,g[2]*.055+_.t[2]*.3],e);r.upper.rotation.set(y[0]+x*.008,y[1]+he(t*.35,a+4)*.03-g[2]*.04,y[2]+he(t*.3,a+6)*.012),r.upper.scale.set(1+x*.007,1+x*.008,1+x*.014),r.sol.rotation.x=p*.22,r.sol.position.y=p*.03,this.finR-=e;let b=!1;(this.finR<0||u&&s()<.12)&&(this.choisitRegard(l),b=!0),c&&(b=!0);let M=rr(0,1.32*this.taille,0).add(n.pied),w=n.lieux[this.cible]||n.lieux.cam,C=rr().copy(w).sub(M),L=Be(Vp(C.x,bi(.15,C.z))-n.face,-1.25,1.25),F=Be(-Vp(C.y,zg(C.x,C.z)),-.7,.8);this.reg=[L,F];let H=Be(L*.52,-.52,.52),O=Be(F*.5,-.24,.3),G=this.te.va([_.t[0]+O-y[0]*.6,_.t[1]+H-y[1]*.5,_.t[2]*(this.dom==="L"?1:-1)-y[2]*.7],e);r.head.rotation.set(G[0]+he(t*.5,a+8)*.018-h*.03,G[1]+he(t*.42,a+10)*.035,G[2]+he(t*.38,a+12)*.022+(l.frisson?on(t*11,a+3)*.008:0));let V=this.oe.va([Be(L-G[1]-y[1],-.5,.5),Be(F-G[0]-y[0],-.32,.36)],e);r.regarde(V[0]+on(t*1.7,a+14)*.022,V[1]+on(t*1.5,a+15)*.016);for(let ae of["L","R"]){let K=ae==="L"?1:-1,re=ae===this.dom?_.a:_.b,de=ae===this.dom&&this.v||1,me=re[0]*de,le=re[1],A=re[2];if(l.salue&&ae===this.dom){let U=(t-this.t0)%3.4,S=Po(U/.2)*(1-Po((U-1.9)/.5));le+=Gs(U*11.5)*.3*S,A+=(1-S)*.35+Gs(U*11.5-.9)*.22*S,me+=(1-S)*.25}this.saut>0&&(me-=.25);let T=this.ep[ae].va([me+he(t*.5,a+20+K)*.05,le+he(t*.43,a+24+K)*.03+bi(0,m)*.8,re[3]],e);this.re[ae][0]+=(A-this.re[ae][0])*(1-Ro(-e*13));let N=this.co[ae].va([this.re[ae][0]+he(t*.6,a+28+K)*.07],e),D=Be(N[0],.05,2.35);r["arm"+ae].rotation.set(T[0]-y[0]*.5+x*.012,-K*T[2],K*(T[1]+.1)),r.J["fore"+ae].rotation.set(-D,0,0);let P=this.ma[ae].va([Be(-this.co[ae].v[0]*.07-this.ep[ae].v[0]*.05,-.6,.6),Be(-this.ep[ae].v[1]*.08,-.4,.4)],e);r.J["hand"+ae].rotation.set(P[0]-.08,0,K*P[1])}let q=this.ex.va(l.ex,e),Y=bi(0,1-(t-this.bat)/.3)*(n.voix>.02?1:0),ne=this.pau.maj(e,b),ie=l.saute?1:0;this.rit=(this.rit||0)+(ie-(this.rit||0))*(1-Ro(-e*9));let fe=on(t*6.5,a+40);r.visage({ouv:Be(bi(h*(1.05+.35*fe),this.rit*(1.05+.2*h)),0,1.6),rond:Be(h*1.5,0,1)*Be(.25+fe*.9,0,.9)*(1-this.rit),triste:Be(q[1]*.95-this.rit,0,1),souci:Be(q[1],0,1.1),colere:Be(q[0],0,1),leve:Be(q[2]*.25+Y*.55*(1-q[1])+this.rit*.5,0,1),joues:Be(q[2]*.6+this.rit*.6,0,1)}),r.ferme(Be(ne+this.rit*.22*(1-ne)+bi(0,V[1])*.25*(1-ne),0,1)),r.root.scale.setScalar(this.taille),r.root.position.copy(n.pied),r.root.position.y+=this.saut*Gh,r.face.rotation.y=n.face}};var Do=18,Zp=512,Jp=[[1.1,0,0,.5,0,0,0,0],[.3,.95,.16,.86,.25,0,0,.5],[.34,.45,.55,.2,.45,0,.9,0],[.36,1.05,.62,.9,.2,0,1,0],[.62,.6,.55,.72,.3,0,.8,0],[.75,1.15,.7,.92,.15,0,.8,0],[1.1,.75,.6,.78,.25,0,.72,.6],[1.6,0,0,.92,0,0,0,.7],[.45,0,0,.3,0,0,0,0],[.8,.8,.55,.92,.1,0,.5,.6],[.55,.6,.35,.95,.1,0,.6,0],[.55,.6,.36,.84,.25,0,.7,0],[.9,0,0,.32,0,.8,0,0],[1.5,0,0,.62,0,0,0,.3],[.6,1,.45,.75,.2,0,1,0],[.32,1.2,.6,.8,.35,0,0,0],[.7,0,0,.38,0,0,0,.9],[1,0,0,.75,0,0,0,.6]],$_=`
precision highp float;
uniform float genre;
in vec2 uvq; out vec4 sortie;
#define TAU 6.2831853
vec2 h2(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
float gn(vec2 p, vec2 n){ vec2 i=floor(p), f=fract(p), u=f*f*f*(f*(f*6.-15.)+10.);
  #define C(o) dot(h2(mod(i+o,n))*2.-1., f-o)
  return mix(mix(C(vec2(0,0)),C(vec2(1,0)),u.x),mix(C(vec2(0,1)),C(vec2(1,1)),u.x),u.y); }
float fbm(vec2 u, vec2 n, int o){ float s=0.,a=.5; for(int i=0;i<o;i++){ s+=a*gn(u*n+float(i)*vec2(3.,7.),n); n*=2.; a*=.5; } return s; }
float crete(vec2 u, vec2 n, int o){ float s=0.,a=.5; for(int i=0;i<o;i++){ float v=1.-abs(gn(u*n+float(i)*vec2(5.,2.),n))*2.2; s+=a*v*v; n*=2.; a*=.5; } return s; }
// distance au plus proche, \xE0 la fronti\xE8re, tirage de la cellule
vec3 vor(vec2 u, vec2 n, float j){ vec2 p=u*n, i=floor(p), f=fract(p); float a=9.,b=9.,k=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), o=h2(mod(i+g,n)); vec2 r=g+.5+(o-.5)*j-f; float d=dot(r,r); if(d<a){ b=a; a=d; k=o.x; } else if(d<b) b=d; }
  a=sqrt(a); b=sqrt(b); return vec3(a,b-a,k); }
// rend la hauteur, la teinte (autour de .5) et la rugosit\xE9 (autour de .5)
vec3 mati(vec2 u){
  int g=int(genre+.5);
  if(g==0){ float f=fbm(u,vec2(40.),3); return vec3(f*.35,.5+f*.5,.5+fbm(u,vec2(9.),4)); }
  if(g==1){ float d=fbm(u,vec2(3.),5), m=fbm(u,vec2(17.),3), v=vor(u,vec2(70.),1.).x; float e=vor(u,vec2(130.),1.).z;
    return vec3(d*1.5+m*.35-v*.07, .5+d*.7-(v-.4)*.12, .55-step(.965,e)*.55); }
  if(g==2){ vec2 w=u+vec2(gn(u*3.,vec2(3.)),gn(u*3.+2.,vec2(3.)))*.16; float f=fbm(u,vec2(4.),5), st=fbm(w,vec2(3.,14.),4);
    float a1=abs(gn(w*vec2(3.,2.),vec2(3.,2.))), a2=abs(gn(w*vec2(5.,7.)+1.3,vec2(5.,7.)));
    float fi=(1.-smoothstep(0.,.022,a1))*smoothstep(-.12,.12,f), fj=(1.-smoothstep(0.,.03,a2))*.45*smoothstep(-.02,.2,st);
    vec3 v=vor(u,vec2(38.),1.); float bu=smoothstep(.22,.1,v.x)*step(.86,v.z);
    return vec3(f*1.3+st*.5-fi*.10, .47+f*.75+st*.45+fi*.3+fj*.22+bu*.18, .32+f*.6+st*.5+fi*.35); }
  if(g==3){ vec2 w=u+vec2(gn(u*5.,vec2(5.)),gn(u*5.+3.,vec2(5.)))*.07; float c=crete(w,vec2(3.),5), f=fbm(u,vec2(9.),5); vec3 v=vor(w,vec2(5.),1.);
    float fe=smoothstep(.0,.13,v.y); return vec3(c*.9+f*.8+fe*.35+v.z*.3, .28+c*.2+f*.55+fe*.14+(v.z-.5)*.12, .5+f*.6); }
  if(g==4){ float o=gn(u*vec2(5.,2.),vec2(5.,2.))*.5; float r=u.x*7.+o*1.4; float c=abs(fract(r)-.5)*2.; float f=fbm(u,vec2(70.,3.),4), l=fbm(u,vec2(5.,2.),3);
    vec3 n=vor(u+vec2(o*.05,0.),vec2(3.,2.),1.); float no=smoothstep(.12,.04,n.x*vec2(1.).x)*step(.6,n.z);
    return vec3(f*.9-smoothstep(.75,1.,c)*.18-no*.3, .5+f*.75+l*.5-smoothstep(.55,1.,c)*.2-no*.35, .5+f*.8); }
  if(g==5){ vec2 w=u+vec2(gn(u*vec2(6.,3.),vec2(6.,3.)),0.)*.07; vec3 v=vor(w,vec2(9.,3.),1.); float f=fbm(w,vec2(22.,8.),4), p=smoothstep(0.,.32,v.y);
    return vec3(p*1.1+f*.8, .22+p*.3+f*.6+(v.z-.5)*.12, .6+f*.4); }
  if(g==6){ vec3 v=vor(u,vec2(15.),1.), q=vor(u+.37,vec2(29.),1.); float f=fbm(u,vec2(4.),4); 
    return vec3((1.-v.x)*.7+(1.-q.x)*.35, .3+(1.-v.x)*.26+(v.z-.5)*.32+f*.5+(q.z-.5)*.12, .4+v.z*.3); }
  if(g==7){ vec2 p=u*vec2(26.); float ch=step(.5,fract(p.x*.5)); vec2 q=vec2(fract(p.x)-.5,fract(p.y+abs(fract(p.x)-.5)*1.1*1.)-.5); float m=1.-smoothstep(.1,.62,length(q*vec2(1.25,1.))); float f=fbm(u,vec2(60.),3);
    return vec3(m*.5+f*.25, .36+m*.26+f*.5, .5); }
  if(g==8){ float f=crete(u,vec2(3.),2), m=fbm(u,vec2(30.),2); vec3 v=vor(u,vec2(3.),1.); return vec3(f*.7+v.x*.5+m*.03,.5+fbm(u,vec2(3.),2)*.5,.4+m*.7); }
  if(g==9){ float b=fbm(u,vec2(60.,11.),3), c=fbm(u+.3,vec2(38.,16.),3), f=fbm(u,vec2(4.),4); vec3 v=vor(u,vec2(20.,9.),1.); return vec3(b*1.1+c*.7+(1.-v.x)*.3,.42+b*.7+f*.6+(v.z-.5)*.22,.6); }
  if(g==10){ float f=fbm(u,vec2(5.),5), r=sin((u.y*11.+gn(u*4.,vec2(4.))*1.1)*TAU)*.5; vec3 v=vor(u,vec2(80.),1.); vec3 q=vor(u,vec2(17.),1.); float cail=smoothstep(.3,.12,q.x)*step(.8,q.z);
    return vec3(f*.8+r*.10-v.x*.10+cail*.3,.5+f*.7+r*.05+(v.z-.5)*.22+cail*.12,.55+f*.2); }
  if(g==11){ float f=fbm(u,vec2(7.),6); vec3 v=vor(u,vec2(26.),1.), q=vor(u,vec2(5.),1.); float tr=smoothstep(.2,.08,v.x)*step(.66,v.z); 
    return vec3(f*.9-tr*.22,.5+f*.75-tr*.24+(q.z-.5)*.1,.5+f*.7); }
  if(g==12){ vec3 v=vor(u,vec2(9.),.9); float f=fbm(u,vec2(80.,6.),3); return vec3(v.x*.5+f*.12,.5+f*.5,.45+fbm(u,vec2(6.),4)); }
  if(g==13){ vec3 v=vor(u,vec2(34.),1.); float f=fbm(u,vec2(7.),4); return vec3(smoothstep(0.,.35,v.y)*.35+f*.4,.48+f*.6+(v.z-.5)*.1,.45+v.z*.2); }
  if(g==14){ vec2 p=u*vec2(8.,8.); float r=floor(p.y); p.x+=mod(r,2.)*.5; vec2 f=fract(p); float k=h2(mod(floor(p),vec2(8.))).x; float b=smoothstep(.5,.42,abs(f.x-.5))*smoothstep(0.,.16,f.y); 
    return vec3(b*.5+(1.-f.y)*.65+fbm(u,vec2(20.),3)*.25,.34+b*.16+(k-.5)*.35+fbm(u,vec2(14.),3)*.5,.5+k*.2); }
  if(g==17){ vec2 w=u+vec2(gn(u*4.,vec2(4.)),gn(u*4.+2.,vec2(4.)))*.05; float b=fbm(w,vec2(52.,8.),3), c=fbm(w+.4,vec2(24.,5.),3), f=fbm(u,vec2(5.),3); return vec3(b*1.2+c*1.1,.46+b*.75+c*.5+f*.35,.55+b*.3); }
  if(g==16){ float f=fbm(u,vec2(3.,2.),3), l=gn(u*vec2(200.,3.),vec2(200.,3.)); return vec3(f*1.1+l*.03,.5+l*.3+f*.2,.5+f*.5); }
  vec2 w=u+vec2(fbm(u,vec2(3.),3),fbm(u+.5,vec2(3.),3))*.22; float c=crete(w,vec2(2.,5.),4); float f=fbm(u,vec2(16.),4); return vec3(c*1.2+f*.4,.3+c*.25+f*.5,.5+f*.6);
}
void main(){
  float e=1./${Zp}.; vec3 a=mati(uvq), b=mati(uvq+vec2(e,0.)), c=mati(uvq+vec2(0.,e));
  vec2 n=vec2(a.x-b.x,a.x-c.x)*${(Zp/28).toFixed(1)};
  n/=sqrt(1.+dot(n,n));
  sortie=vec4(n*.5+.5,clamp(a.y,0.,1.),clamp(a.z,0.,1.));
}`,Kp=new Es(new Uint8Array(4),1,1,1);Kp.needsUpdate=!0;var Vg={tMati:{value:null},tVol:{value:Kp},volA:{value:new R},volB:{value:new R(1,1,1)},volF:{value:new R(0,0,0)},depot:{value:new We(1,1,1,0)},tempsM:{value:0}};var $p=i=>Number.isInteger(i)?i+".":String(i),Q_=`const vec4 RA[${Do}]=vec4[${Do}](${Jp.map(i=>`vec4(${i.slice(0,4).map($p)})`)});`,ex=`const vec4 RB[${Do}]=vec4[${Do}](${Jp.map(i=>`vec4(${i.slice(4).map($p)})`)});`;var tx=typeof location<"u"&&new URLSearchParams(location.search).has("matieres")?"{ vec3 fc=cou==1.?vec3(1.):cou==2.?vec3(0.,1.,1.):cou==3.?vec3(1.,0.,0.):cou==4.?vec3(1.,.5,0.):cou==5.?vec3(.35,.15,0.):cou==6.?vec3(0.,1.,0.):cou==9.?vec3(0.,.35,0.):cou==10.?vec3(1.,1.,0.):cou==11.?vec3(1.,0.,1.):cou==12.?vec3(0.,0.,1.):cou==14.?vec3(.5,0.,.5):cou==15.?vec3(.5,0.,0.):vec3(.35); diffuseColor.rgb=fc; }":"";var Qp={poils:.85};var{sin:ox,cos:lx,min:cx,max:hx,abs:ux,hypot:dx,floor:px}=Math;var mx=(()=>{let i=[],e=[];for(let n=0;n<3;n++)i.push(-1,n/3,0,1,n/3,0);i.push(0,1,0);for(let n=0;n<3;n++){let r=n*2;n<2?e.push(r,r+1,r+2,r+1,r+3,r+2):e.push(r,r+1,r+2)}return{p:new we(i,3),i:new Hr(e,1)}})();var No=[{q:.7,poils:.85,ombre:2048,ech:4},{q:.62,poils:.68,ombre:2048,ech:4},{q:.54,poils:.5,ombre:1024,ech:4},{q:.44,poils:.32,ombre:1024,ech:2},{q:.36,poils:.2,ombre:512,ech:2}],em="pattes-allure",qh=45,tm=300,Gg=25,Wg=12,jg=19.5,Oo=class{constructor(e){this.vue=e,this.L=[],this.attente=1.5,this.calme=0,this.vues=0,this.ratees=0,this.accrocs=0,this.remontees=0,this.debut=0;let t=new URLSearchParams(location.search).get("qualite");this.fige=t!==null;let n=+t||0;if(!this.fige)try{n=+localStorage.getItem(em)||0}catch{}this.cran=0,this.met(n)}met(e){e=Math.min(No.length-1,Math.max(0,e|0)),this.cran=e;let t=No[e],{rendu:n,key:r}=this.vue;if(Qp.poils=t.poils,n.q=t.q,n.image.samples!==t.ech&&(n.image.dispose(),n.image.samples=t.ech),r.shadow.mapSize.x!==t.ombre&&(r.shadow.mapSize.set(t.ombre,t.ombre),r.shadow.map?.dispose(),r.shadow.map=null),this.vue.resize(),this.L.length=0,this.vues=this.ratees=0,this.attente=1.2,!this.fige)try{localStorage.setItem(em,e)}catch{}}image(e,t){if(this.fige)return;if(!t||document.hidden||e>95){this.attente=Math.max(this.attente,.8),this.L.length=0;return}if(this.attente>0){this.attente-=e/1e3;return}if(this.L.push(e),e>Gg&&this.ratees++,++this.vues>=tm){let r=this.ratees>=Wg&&this.ratees<tm/2;if(this.vues=this.ratees=0,r&&(this.calme=0,this.accrocs<2&&this.cran<No.length-1)){this.accrocs++,this.met(this.cran+1);return}}if(this.L.length<qh)return;let n=this.L.sort((r,s)=>r-s)[qh>>1];if(this.L.length=0,n>jg){this.calme=0,this.debut||=n,this.cran<No.length-1?this.met(this.cran+1):Math.abs(n-33.3)<1.2&&Math.abs(this.debut-33.3)<1.2&&(this.met(1),this.fige=!0);return}this.calme+=n*qh/1e3,this.cran&&this.calme>60&&this.remontees<2&&(this.calme=0,this.remontees++,this.met(this.cran-1))}};var Bn=i=>Math.min(1,Math.max(0,i)),Ti=i=>(i=Bn(i),i*i*(3-2*i)),Dt=(i,e,t)=>i+(e-i)*t,De=(i=0,e=0,t=0)=>new R(i,e,t),Rt=Math.PI,wi=60,Yh=document.getElementById("scene"),Ai=new As({canvas:Yh,antialias:!1,powerPreference:"high-performance"});Ai.setPixelRatio(Math.min(2,devicePixelRatio||1));Ai.shadowMap.enabled=!0;Ai.shadowMap.type=cp;var ar=new wo(Ai);ar.regle({halo:.1,expo:1,satur:1.05});var yt=new _i;yt.background=new ye("#f7d2bb");var qt=new Ft(32,1,.5,120);yt.add(new zs("#fffaf3","#ffcdb0",1.5));var Tn=new Ki("#ffecd2",1.75);Tn.castShadow=!0;Tn.shadow.mapSize.set(2048,2048);Tn.shadow.bias=-3e-4;Tn.shadow.normalBias=.035;Tn.shadow.radius=5.5;Object.assign(Tn.shadow.camera,{left:-5,right:5,top:5,bottom:-4,near:1,far:40});yt.add(Tn,Tn.target);var zo=new Ki("#ffd9b8",1.25);yt.add(zo,zo.target);var Ho=new Ki("#fff0ea",.42);yt.add(Ho,Ho.target);var am=i=>{Tn.position.set(i-7,13,12),Tn.target.position.set(i,1,0),zo.position.set(i+6,7,-8),zo.target.position.set(i,1,0)};{let i=new Gr(Ai),e=new _i;e.background=new ye("#b9a598");for(let[t,n,r,s,a,o]of[[-6,7,4,5,4,6],[6,5,5,3,5,2.6],[0,5,-7,5,4,4]]){let l=new Ve(new Sn(s,a),new bn({color:new ye(o,o*.98,o*.94),side:2}));l.position.set(t,n,r),l.lookAt(0,0,0),e.add(l)}yt.environment=i.fromScene(e,.04).texture,yt.environmentIntensity=.42}var Wo=i=>new xi({roughness:.55,...i}),$r=(i,e)=>{let t=new Ve(i,e.isMaterial?e:Wo(e));return t.castShadow=t.receiveShadow=!0,t},om=(i,e,t,n=.06,r=[2,2,2])=>{let s=new gi(i,e,t,...r.map(h=>h+6)),a=s.attributes.position,o=De(),l=De(i/2-n,e/2-n,t/2-n),c=[i,e,t];for(let h=0;h<a.count;h++){o.fromBufferAttribute(a,h);let u=[0,1,2].map(g=>{let x=o.getComponent(g)/c[g]+.5,p=r[g]+6,_=Math.round(x*p),v=c[g]/2;return _<=3?-v+n*(_/3):_>=p-3?v-n*((p-_)/3):Dt(-v+n,v-n,(_-3)/(p-6))});o.set(...u);let d=o.clone().clamp(l.clone().negate(),l),m=o.clone().sub(d);if(m.lengthSq()>1e-10){let g=Math.max(Math.abs(m.x),Math.abs(m.y),Math.abs(m.z));o.copy(d).addScaledVector(m.normalize(),g)}a.setXYZ(h,o.x,o.y,o.z)}return s.computeVertexNormals(),s},lm=(i,e,t,n,r=.06)=>$r(om(i,e,t,Math.min(r,i/2.01,e/2.01,t/2.01)),{color:n,roughness:.42,clearcoat:.4}),Fo=(i,e,t=44)=>$r(new Xr(new jr(i.map(n=>new ee(...n))).getPoints(36),t),e.isMaterial?e:{roughness:.4,clearcoat:.4,side:2,...e}),Qr=(...i)=>{let e=new ut;return i.length&&e.add(...i),e},Ys=i=>()=>(i=i*16807%2147483647)/2147483647,nu=(i,e)=>{let t=new fo().load(`img/${i}.jpg`);return t.wrapS=t.wrapT=yn,t.anisotropy=8,e&&(t.colorSpace=Pt),t},Xg="#15A466";var cm=nu("bois"),Zh=new ye(1.22,1.2,1.17),nm={mat:{roughness:.92},satin:{roughness:.42},email:{roughness:.2},tapis:{roughness:1,duvet:.3,tricot:1.7,relief:.8},bois:{roughness:.55,map:cm,color:Zh},sol:{roughness:.5,map:nu("sol"),color:Zh}};async function qg(){let i=await Ao("decor");for(let a of i.pieces){let o=new Ve(a.g,At(nm[a.mat]||nm.mat));o.receiveShadow=!0,o.castShadow=a.mat!=="sol",yt.add(o)}let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#a9dcf3"),n.addColorStop(1,"#fdf3e2"),t.fillStyle=n,t.fillRect(0,0,512,512),t.fillStyle="#fffaf2";for(let[a,o,l]of[[150,170,1],[350,230,.8]])for(let[c,h,u]of[[0,0,30],[36,-12,40],[78,2,28]])t.beginPath(),t.arc(a+c*l,o+h*l,u*l,0,7),t.fill();t.fillStyle="#b5dc9d",t.beginPath(),t.ellipse(150,520,300,150,0,0,7),t.fill(),t.fillStyle="#93cb8a",t.beginPath(),t.ellipse(430,540,260,150,0,0,7),t.fill();let r=new $n(e);r.colorSpace=Pt;let s=new Ve(new Sn(9,9),new bn({map:r,color:new ye(1.15,1.15,1.15)}));s.position.set(0,5,-6.4),yt.add(s)}var Yg=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let r=0;r<=8;r++)t.addColorStop(r/8,`rgba(110,48,22,${.5*(.5+.5*Math.cos(r/8*Rt))})`);e.fillStyle=t,e.fillRect(0,0,128,128);let n=new $n(i);return n.colorSpace=Pt,n})(),Zg=(i,e,t,n,r,s=yt)=>{let a=new Ve(new Sn(n,r),new bn({map:Yg,transparent:!0,depthWrite:!1}));return a.rotation.x=-Rt/2,a.position.set(i,e,t),a.renderOrder=1,s.add(a),a},jo={cam:De(),bebe:De(0,1.95,1.9),sol:De(0,.7,2.4),haut:De(-.3,4.2,5),baton:De()},ko=class{constructor(e,t,n){Object.assign(this,{id:e,cote:t,taille:n,voix:0,n:"ecoute",pied:De(t>0?-1.36:1.38,.062,.35)})}async charge(){this.R=await Vh(this.id,this.id==="jonas"?"jonas_poing":null),yt.add(this.R.root),this.ombre=Zg(this.pied.x,.068,this.pied.z+.05,1.7,1.15),this.vie=new Io(this.R,this.cote,this.cote>0?3:8,this.taille)}maj(e,t){let n=this===Ri?Wt:Ri,r=n.R.regard.getWorldPosition(De());this.vie.maj(e,t,{n:this.n,voix:this.voix,autreParle:n.parle,pied:this.pied,face:this.cote*.3,lieux:{...jo,autre:r}}),this.ombre.material.opacity=1-Be(this.vie.saut*1.6,0,.6)}},Ri=new ko("clemence",1,1.68),Wt=new ko("jonas",-1,1.79),Jg=1.55,cn=1.392,Jh=1.8,Hn=2.19,Kg=1.05,$g=.613;var ft=null;async function Qg(){ft=await Vh("bebe"),yt.add(ft.root),ft.root.scale.setScalar(Kg),ft.root.position.set(0,$g,Jh)}var js=(i,e)=>{let t=i*1.9+he(i*.7,e)*.5+e*.5,n=t-Math.floor(t),r=Math.max(0,.55+on(Math.floor(t)*1.37,e+2)*.75)*(on(i*.55,e+9)>-.45?1:.12);return(n<.62?Ti(n/.62):1-Math.pow((n-.62)/.38,2))*r},Kh=i=>{let e=i%2.7;return e<1.9?Math.pow(Math.abs(Math.sin(e*5.2+he(i,3)*.6)),1.4)*(1-e*.2):.04},ev=i=>{let e=i%1.05/1.05;return e<.16?Ti(e/.16):Math.exp(-(e-.16)*5.5)},$h={sage:i=>({r:[-.3+he(i*.5,41)*.05,.08+Math.max(0,he(i*.6,42))*.07,.6+he(i*.45,43)*.05],l:[.3+he(i*.47,44)*.05,.08+Math.max(0,he(i*.55,45))*.07,.6+he(i*.5,46)*.05],t:[.02+he(i*.5,47)*.06,he(i*.4,48)*.3,he(i*.45,49)*.1],m:.05,ex:[0,0,.8],p:[.02,he(i*.4,50)*.03],pied:.35}),impatient:i=>({r:[-.28,.09+js(i,1)*.34,.66],l:[.28,.09+js(i,4)*.34,.66],t:[-.03+js(i,1)*-.06,he(i*.6,51)*.2,he(i*.9,52)*.1],m:.28+he(i*1.3,53)*.14,ex:[0,0,1],p:[.05-js(i,4)*.05,he(i*.8,54)*.06],pied:1}),envie:i=>({r:[-.26+he(i*.9,55)*.06,.4+he(i*1.1,56)*.09,.8+he(i,57)*.05],l:[.26+he(i*.95,58)*.06,.38+he(i*1.05,59)*.1,.78+he(i*.9,60)*.05],t:[-.05,0,he(i*.8,61)*.1],m:.36+he(i*1.2,62)*.12,ex:[0,0,1],p:[.15+he(i*.7,63)*.04,0],pied:.8}),rate:i=>({r:[-.1+he(i*1.5,64)*.17,.09+Math.max(0,he(i*1.9,65))*.1,.72+he(i*1.3,66)*.07],l:[.14+he(i*1.4,67)*.15,.09+Math.max(0,he(i*1.8,68))*.1,.72+he(i*1.2,69)*.07],t:[.28,he(i*.9,70)*.16,he(i*.7,71)*.07],m:.12,ex:[.15,.7,0],p:[.1,he(i*.8,72)*.04],pied:.3}),porte:(i,e)=>({r:"bouche",k:Ti((e-.15)/.65),l:[.3,.08,.6],t:[.05,0,.03],m:e<.2?.1:.5,ex:[0,0,1],j:1,p:[.12*(1-Bn(e/.8)),0],pied:.5}),mange:i=>({r:"bouche",l:[.3,.08+js(i*.7,6)*.16,.6],t:[.05+Kh(i)*.035,he(i*.4,73)*.1,he(i*.5,74)*.09],m:.06+.24*Kh(i),ex:[0,0,1],j:1,p:[.02,he(i*.4,75)*.03],pied:.6}),rire:(i,e)=>{let t=Math.pow(Math.abs(Math.sin(e*8.6)),1.6)*(.35+.65*Bn(1.15-e%2.1/1.5));return{r:[-.4+he(i,76)*.05,.3+t*.13,.52],l:[.4+he(i,77)*.05,.27+t*.15,.52],t:[-.13+t*.07,he(i*.7,78)*.15,he(i*.8,79)*.11],m:.45+t*.3,ex:[0,0,1],p:[-.03+t*.06,he(i*.8,80)*.05],pied:1}},gag:(i,e)=>{let t=ev(e);return{r:[-.32,.1+t*.06,.6],l:[.32,.1+t*.07,.6],t:[.08+.24*t,he(i*.8,81)*.05,0],m:.25+.5*t,ex:[0,1,0],rouge:.45,p:[.03+t*.14,0],pied:.2}}};$h.surpris=$h.sage;var Ut={n:"sage",t0:0,regard:null,morsure:0,p:null,mR:De(-.3,cn,Hn),mL:De(.3,cn,Hn),joue(i){this.n!==i&&(this.n=i,this.t0=An)}},ei=new ut;yt.add(ei);var Xo=De(0,cn+.34,Hn+.12),hm={pau:new Ws(5),te:new mt([0,0,0],1.9,.7),oe:new mt([0,0],5.5,1),bu:new mt([0,0],1.6,.6),mR:new mt([-.3,cn,Hn],2.6,.72),mL:new mt([.3,cn,Hn],2.4,.72),jR:new mt([0],2.6,.5),jL:new mt([0],2.6,.5),r:Uo(21),qui:"cam",fin:1};function tv(i,e){let t=$h[Ut.n](e,e-Ut.t0),n=1-Math.exp(-i*15),r=Ut.p||={t:[0,0,0],m:0,ex:[0,0,0],rouge:0},s=hm,a=[...t.t];s.fin-=i;let o=!1;if(s.fin<0){let O=Ri.parle?"clemence":Wt.parle?"jonas":null,G=s.r();s.qui=O&&G<.55?O:G<.72?"cam":G<.86?"main":s.r()<.5?"jonas":"clemence",s.fin=s.r.entre(.9,2.6),o=!0}let l=De(0,2,Jh+.25),c=Ut.regard||(t.j||Ut.n==="rate"?De(0,cn+.1,Hn+.1):s.qui==="cam"?jo.cam:s.qui==="main"?De(Ut.mL.x,cn+.1,Hn+.05):(s.qui==="jonas"?Wt:Ri).R.regard.getWorldPosition(De())),h=c.clone().sub(l),u=Be(Math.atan2(h.x,Math.max(.25,h.z)),-1.1,1.1),d=Be(-Math.atan2(h.y,Math.max(.5,Math.hypot(h.x,h.z))),-.7,.7),m=Ut.regard?.75:.45;a[1]+=Be(u*m,-.6,.6),a[0]+=Be(d*m,-.35,.35);let g=s.bu.va(t.p,i),x=s.te.va([a[0]-g[0]*.6,a[1],a[2]-g[1]*.6],i),p=s.oe.va([Be(u-x[1],-.42,.42),Be(d-x[0],-.3,.3)],i);ft.regarde(p[0]+on(e*1.6,90)*.03,p[1]+on(e*1.4,91)*.02),r.t=x,r.m=Dt(r.m,t.m,n),r.ex=r.ex.map((O,G)=>Dt(O,t.ex[G],n*.6)),r.rouge=Dt(r.rouge,t.rouge||0,n*.3),s.r()<i*1.5*t.pied&&s.jR.pousse([-6*s.r.entre(.5,1.2)]),s.r()<i*1.4*t.pied&&s.jL.pousse([-6*s.r.entre(.5,1.2)]);let _=s.jR.va([he(e*.5,92)*.12],i)[0],v=s.jL.va([he(e*.45,93)*.12],i)[0];for(let[O,G,V]of[["R",_,-1],["L",v,1]])ft.J["shin"+O].rotation.set(Be(G,-1,.25)*.8,0,V*.04);let f=Math.sin(e*2.5+he(e*.4,94));ft.upper.rotation.set(.02+g[0]+f*.008,Be(x[1],-.6,.6)*.18,g[1]),ft.upper.scale.set(1+f*.008,1+f*.007,1+f*.014),ft.head.rotation.set(...x);let y=r.ex[1],b=r.ex[2];ft.visage({ouv:Be(r.m*2.1,0,1.7),rond:Be(y*.7,0,.7),triste:y*.7,souci:y,colere:r.ex[0],leve:b*.15+Be(r.m-.4,0,1),joues:b*.7});let M=s.pau.maj(i,o);ft.ferme(Be(M+(Ut.n==="rire"?.35*(1-M):0)+Math.max(0,p[1])*.3*(1-M),0,1)),ft.mats.peau.color.setRGB(1+r.rouge*.25,1-r.rouge*.35,1-r.rouge*.35),ft.root.updateMatrixWorld(!0);let w=ft.bouche.getWorldPosition(De()),C=O=>De(O[0]*.92,cn+O[1]*.85,Hn+(O[2]-.6)*.5-.02),L=t.r==="bouche"?De(w.x-.14,w.y-.17,w.z+.13):C(t.r);t.k!==void 0&&(L=Xo.clone().add(De(0,-.12,0)).lerp(L,t.k));let F=C(t.l),H=cn+.062;Ut.mR.fromArray(s.mR.va([L.x,L.y,L.z],i,t.r==="bouche"?3.4:2.6)),Ut.mL.fromArray(s.mL.va([F.x,F.y,F.z],i));for(let[O,G]of[[Ut.mR,s.mR],[Ut.mL,s.mL]])O.y<H&&O.z>Jh+.18&&(O.y=G.x[1]=H,G.v[1]=Math.abs(G.v[1])*.25);if(Xh(ft,"R",Ut.mR),Xh(ft,"L",Ut.mL),ft.root.updateMatrixWorld(!0),ei.visible=!!t.j,t.j){ft.J.paumeR.getWorldPosition(ei.position).lerp(ft.J.handR.getWorldPosition(De()),.45);let O=w.clone().sub(ei.position).normalize(),G=t.k??1;ei.quaternion.setFromUnitVectors(De(0,1,0),De(0,1,0).lerp(O,G).normalize());let V=w.clone().addScaledVector(O,-.215+.05*(Kh(e)-.4)*(G===1?1:0));V.z+=.012,ei.position.lerp(V,G),ei.children[0].scale.y=1-Ut.morsure}}var qo=er({chair:6,pulpe:1,ech:1.15,relief:.45,humide:.75,lueur:.35}),Xs="#f07a18",Zs=i=>{let e=qo.userData.u;e.uTon.value.setRGB(Dt(1,.97,i),Dt(1.32,.86,i),Dt(2.6,.7,i)),e.uE.value.z=Dt(.12,.9,i),e.uE.value.w=Dt(.1,.22,i)},iu=er({chair:6,pulpe:1,ech:1.15,relief:.45,humide:.8,lueur:.22,ton:[.97,.86,.7]}),Js=(i,e,t,n,r=iu)=>Eo($r(om(i,e,t,n,[40,6,10]),{}),r,Xs),um=Js(.095,.5,.095,.024);um.position.y=.09;ei.scale.setScalar(.66);ei.add(Qr(um));function nv(i,e,t,n=1){let r=new ut,s=Ys(i*7+3);for(let a=0;a<i;a++){let o=a*2.4,l=e*Math.sqrt((a+.5)/i),c=Eo(lm(t,t,t,Xs,t*.12),iu,Xs);c.position.set(Math.cos(o)*l,t*.52,Math.sin(o)*l*n),c.rotation.y=s()*3,r.add(c)}return r}var ru={carotte:new yi("carotte",{h:.3,durete:1,fin:0,e:[1.1,.72,.72]},qo),banane:new yi("banane",{h:.33,durete:0,fin:0},er({chair:2,pulpe:3,peau:2,ech:1,relief:.6,humide:.5,lueur:.2,lustre:.25,rugPeau:.55,reliefPeau:.12,echPeau:.6})),avocat:new yi("avocat",{h:.33,durete:0,fin:0},er({chair:4,pulpe:5,ech:.9,relief:.5,humide:.75,lueur:.3})),pomme:new yi("pomme",{h:.37,durete:1},er({chair:6,pulpe:6,peau:7,ech:1.3,relief:.7,humide:.8,lueur:.12,lustre:.85,rugPeau:.32,reliefPeau:.15,echPeau:.8})),raisin:new yi("raisin",{h:.5,durete:.45,fin:.1},er({chair:4,pulpe:4,peau:8,ech:1,relief:.4,humide:.9,lueur:.5,lustre:.5,rugPeau:.42,reliefPeau:.12,echPeau:.9}))},dm=!1,su=Promise.all([Bp(Object.values(ru)),rv()]),Yo=Promise.all([qg(),Ri.charge(),Wt.charge(),Qg()]).then(()=>{dm=!0,av()}),Ci=new ut;Ci.position.x=wi;yt.add(Ci);var Vo=1.95;{let i=new Ve(new Sn(24,24),new bn({map:nu("fond",!0)}));i.scale.setScalar(.66),i.position.set(-.3,4.3,-9),Ci.add(i);let e=cm.clone();e.repeat.set(3.2,2.4),e.needsUpdate=!0;let t=new Ve(new Sn(30,15),At({lum:!1,vertexColors:!1,roughness:.5,map:e,color:new ye("#e9b173").multiply(Zh)}));t.receiveShadow=!0,t.rotation.x=-Rt/2,t.position.set(0,-.2,1),Ci.add(t)}var lr=new ut;lr.position.y=Vo;Ci.add(lr);var pm=i=>{let e=document.createElement("canvas");e.width=e.height=512,i(e.getContext("2d"));let t=new $n(e);return t.colorSpace=Pt,t.anisotropy=8,t},or=new ut;lr.add(or);var ti={},iv=[[4.55,1.35,1/4.55],[4.9,-.1,-1/4.85]];async function rv(){let i=await Hs("main"),[e,t,n]=new Uint32Array(i,0,4),r=16,s=new Float32Array(new Int16Array(i,r,e*3)).map(p=>p/2e3);r+=e*6;let a=new Uint32Array(i.slice(r,r+t*12));r+=t*12;let o=new Float32Array(new Int8Array(i,r,e*3)).map(p=>p/127);r+=e*3;let l=new Float32Array(new Uint8Array(i,r,e*3)).map(p=>Math.pow(p/255,2.2));r+=e*3;let c=[new Uint8Array(i,r,e),new Uint8Array(i,r+e,e)],h=new Ye,u=p=>new Ge(p,3);h.setAttribute("position",u(s)),h.setAttribute("normal",u(o)),h.setAttribute("color",u(l)),h.setIndex(new Ge(a,1)),h.morphTargetsRelative=!0,h.morphAttributes.position=[],h.morphAttributes.normal=[],iv.forEach(([p,_,v],f)=>{let y=new Float32Array(e*3),b=new Float32Array(e*3);for(let M=0;M<e;M++){let w=-v*c[f][M]/255;if(!w)continue;let C=Math.cos(w)-1,L=Math.sin(w),F=s[M*3]-p,H=s[M*3+1]-_,O=o[M*3],G=o[M*3+1];y[M*3]=F*C-H*L,y[M*3+1]=F*L+H*C,b[M*3]=O*C-G*L,b[M*3+1]=O*L+G*C}h.morphAttributes.position.push(u(y)),h.morphAttributes.normal.push(u(b))});let d=0;for(;d<t*3&&a[d]<n;)d+=3;h.addGroup(0,d,0),h.addGroup(d,t*3-d,1);let m=new Ve(h,[At({lum:!1,roughness:.5,dif:[.42,.17,.11]}),Wo({vertexColors:!0,roughness:.3,clearcoat:.7,clearcoatRoughness:.18,side:2})]);m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,or.add(m),ti.m=m;let g=9,x=-9;for(let p=0;p<n;p++)s[p*3]>.6||Math.abs(s[p*3+2])>.3||(c[0][p]>230&&(g=Math.min(g,s[p*3+1])),c[1][p]>230&&(x=Math.max(x,s[p*3+1])));ti.b=[g,x]}var sv=i=>{let e=Wt.R.h.pieces.find(t=>t.mat===i).g.attributes.color.array;return new ye(e[0],e[1],e[2])};function av(){let i=De(8.1,.89,-1.11),e=De(5.1,1.15,-.45).normalize(),t=new ut,n=Fo([[.9,.1],[1.12,0],[1.2,.12],[1.2,.62],[1.12,.72],[1.2,.82],[1.3,2],[1.36,9]],At({lum:!1,vertexColors:!1,color:sv("haut"),roughness:.92,duvet:.55,tricot:.85,relief:.6,side:2}),48);t.add(n),t.position.copy(i),t.quaternion.setFromUnitVectors(De(0,1,0),e),or.add(t)}var Ei={raisin4:null},ov=Wo({side:2,roughness:.42,clearcoat:.5,clearcoatRoughness:.2,map:pm(i=>{let e=Ys(5);i.fillStyle="#5c1c35",i.fillRect(0,0,512,512);for(let t=0;t<900;t++)i.fillStyle=`rgba(${e()>.5?"150,120,170":"50,8,30"},${e()*.12})`,i.beginPath(),i.arc(e()*512,e()*512,4+e()*26,0,7),i.fill()})}),lv=Wo({side:2,roughness:.22,clearcoat:.9,map:pm(i=>{let e=Ys(8),t=i.createRadialGradient(256,256,10,256,256,256);t.addColorStop(0,"#e3ecb4"),t.addColorStop(.55,"#cfdd90"),t.addColorStop(.86,"#b9cc74"),t.addColorStop(.935,"#a99a68"),t.addColorStop(.955,"#5c1c35"),t.addColorStop(1,"#4a1228"),i.fillStyle=t,i.fillRect(0,0,512,512),i.strokeStyle="rgba(248,252,220,.45)";for(let n=0;n<34;n++){let r=n/34*6.28+e()*.1;i.lineWidth=1+e()*3,i.beginPath(),i.moveTo(256+Math.cos(r)*46,256+Math.sin(r)*46),i.lineTo(256+Math.cos(r)*214,256+Math.sin(r)*214),i.stroke()}i.fillStyle="rgba(245,250,215,.55)",i.beginPath(),i.arc(256,256,40,0,7),i.fill()})}),at={...ru,actuel:null,ap:0,k:0,tremble:0},mm=Object.keys(ru);for(let i of mm)at[i].o.visible=!1,lr.add(at[i].o);{let i=new ut,e=.5;for(let t=0;t<4;t++){let n=t*Rt/2,r=Qr($r(new Os(e,24,24,n,Rt/2),ov));for(let s of[0,1]){let a=$r(new Is(e*.99,30,-Rt/2,Rt),lv);a.rotation.y=Rt-n-s*Rt/2,r.add(a)}r.userData.a=n,i.add(r)}i.visible=!1,lr.add(i),Ei.raisin4=i}function Ks(i){at.actuel=i,at.k=0;for(let e of mm)at[e].o.visible=e===i,at[e].ecrase(0);Ei.raisin4.visible=!1,lr.visible=!0,ln.visible=!1}function au(){at.raisin.o.visible=!1,Ei.raisin4.visible=!0,Ei.t=An}function cv(i,e){let t=at[at.actuel];if(!t)return;at.apv=Dt(at.apv??0,at.ap,1-Math.exp(-i*12)),t.ecrase(at.k);let n=at.tremble,r=Bn(at.apv/.72);if(t.o.rotation.set(0,he(e*.35,101)*.14*(1-r),Math.sin(e*47)*.012*n),t.o.position.y=he(e*.5,102)*.03*(1-r),ti.m){let s=ti.m.morphTargetInfluences,[a,o]=t.contact(at.k),l=t.o.position.y;at.og=Dt(at.og??1,1-r,r>.99?1:1-Math.exp(-i*6));let c=.4*(1-r)*(1+he(e*.5,97)*.08),h=Math.min(c,.4*at.og)*(1+he(e*.45,98)*.08);s[0]=a+l-ti.b[0]-.012+c+Math.sin(e*61)*.008*n,s[1]=ti.b[1]-o-l-.012+h+Math.sin(e*57+1)*.008*n,or.position.set(Dt(1.15,-.05,r)+he(e*.45,99)*.05*(1-r),Math.sin(e*53)*.01*n+he(e*.4,100)*.025*(1-r),0)}if(Ei.raisin4.visible){let s=Ti((e-Ei.t)/.45);for(let a of Ei.raisin4.children){let o=a.userData.a+Rt/4;a.position.set(-Math.cos(o)*.34*s,0,Math.sin(o)*.34*s)}Ei.raisin4.rotation.set(.5,e*.5,0)}}var hv=()=>{let i=ti.m,e=i.geometry,t=e.attributes.position.array,[n,r]=e.morphAttributes.position.map(l=>l.array),[s,a]=i.morphTargetInfluences,o=9;for(let l=1;l<t.length;l+=3)o=Math.min(o,t[l]+n[l]*s+r[l]*a);return o+or.position.y+Vo+.2},uv=()=>{let i=at[at.actuel],[e,t]=i.contact(at.k),n=ti.m.geometry,r=n.attributes.position.array,s=n.morphAttributes.position.map(h=>h.array),a=ti.m.morphTargetInfluences,o=or.position.y-i.o.position.y,l=9,c=-9;for(let h=0;h<r.length;h+=3){let u=r[h]+s[0][h]*a[0]+s[1][h]*a[1]+or.position.x,d=r[h+1]+s[0][h+1]*a[0]+s[1][h+1]*a[1]+o;u>.5||Math.abs(r[h+2])>.3||(r[h+1]>0?l=Math.min(l,d):c=Math.max(c,d))}return[+(l-e).toFixed(3),+(t-c).toFixed(3)]},ln=new ut;Ci.add(ln);ln.visible=!1;var Qh=new ut,fm=[];{let i={color:"#e9eef0",metalness:.75,roughness:.24},e=Fo([[.001,0],[1.42,0],[1.5,.08],[1.5,.92],[1.56,.98]],i,60);ln.add(e);let t=Fo([[1.51,.3],[1.53,.32],[1.53,.62],[1.51,.64]],{color:Xg,roughness:.4},60);ln.add(t);for(let c of[-1,1]){let h=$r(new Fs(.24,.075,12,24,Rt),{color:"#3b2418",roughness:.6});h.rotation.set(Rt/2,0,-c*Rt/2),h.position.set(c*1.5,.72,0),ln.add(h)}let n=Fo([[.001,.8],[1.35,.8],[1.46,1.02],[1.5,1.02]],{color:"#f7d9a4",roughness:.6},60);ln.add(n);let r=Ys(21);for(let c=0;c<7;c++){let h=Js(1.72,.22,.22,.04,qo);h.position.set((r()-.5)*.35,.98+(c>4?.21:0),c>4?(c-5.5)*.6:(c-2)*.4),h.rotation.y=(r()-.5)*.3+(c>4?.5:0),Qh.add(h)}ln.add(Qh);let s=document.createElement("canvas");s.width=s.height=128;let a=s.getContext("2d"),o=a.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,.75)"),o.addColorStop(.5,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,128,128);let l=new $n(s);for(let c=0;c<22;c++){let h=new ro(new Rs({map:l,transparent:!0,depthWrite:!1,opacity:0}));h.userData=[r(),(r()-.5)*2.2,r()*6],ln.add(h),fm.push(h)}}var Qn={cuit:0,force:0};function Zo(){lr.visible=!1,at.actuel=null,ln.visible=!0}function dv(i,e){if(ln.visible){Qn.fv=Dt(Qn.fv??0,Qn.force,1-Math.exp(-i*5)),Zs(Qn.cuit),Qh.children.forEach((t,n)=>{t.scale.y=1-Qn.cuit*.12,t.position.y+=Math.sin(e*24+n*2)*.0012*Qn.fv});for(let t of fm){let[n,r,s]=t.userData,a=(e*.42+n)%1;t.position.set(r*(.6+a*.5)+Math.sin(e+s)*.15,1+a*2.6,(n-.5)*1.6),t.scale.setScalar(.6+a*1.7),t.material.opacity=Math.sin(a*Rt)*(.08+.42*Qn.fv)}ln.position.x=Math.sin(e*43)*.008*Qn.fv}}var sr=Qr(Js(.12,.8,.12,.03,qo));yt.add(sr);var Si=.066,Jo=Qr(),gm=[];{let i=Ys(23);for(let e=0;e<18;e++){let t=e%9,n=e>8?1:0,r=Eo(lm(Si,Si,Si,Xs,Si*.12),iu,Xs),s=e*2.4,a=.27*Math.sqrt((e+.5)/18);Jo.add(r),gm.push({m:r,u:De((t-4)*Si,Si*.52,(n-.5)*Si),v:De(Math.cos(s)*a*.98,Si*.52,Math.sin(s)*a*.5),r:(i()-.5)*5,d:i()*.12,a:t-4})}}Jo.position.set(0,cn-.004,Hn+.03);yt.add(Jo);var es=Qr();{let i=Js(.098,.64,.098,.026);es.add(i)}es.visible=!1;yt.add(es);var qs={carotteJonas:!1,des:0},Kr=0,im=0,vm=1.9,pv=i=>(i=Bn(i),1-Math.pow(1-i,3));function mv(i){if(qs.des!==Kr&&(Kr=qs.des,im=i),Jo.visible=Kr>0,!Kr)return;let e=i-im;gm.forEach(({m:t,u:n,v:r,r:s,d:a,a:o},l)=>{if(Kr===1){let c=pv(e/.55),h=Ti((e-.62-Math.abs(o)*.05)/.3),u=Ti((e-1.05-a)/.6),d=Bn((e-1.05-a)/.6);t.position.copy(n),t.position.x+=o*.03*h,t.position.z+=Math.sign(n.z)*.012*h,t.position.lerp(r,u),t.position.y+=Math.abs(Math.sin(d*Rt*2))*.1*(1-d)+.62*(1-c),t.position.z+=.5*(1-c),t.rotation.set(0,s*u,0);let m=Bn((e-vm)/.5)*(Ut.n==="rate"?1:0);t.position.x+=Math.sin(i*8+l)*.03*m,t.position.z+=Math.cos(i*6+l*2)*.025*m,t.position.y+=Math.max(0,Math.sin(i*9+l*1.7))*.05*m,t.rotation.y+=Math.sin(i*3+l)*.8*m,t.userData.p=t.position.clone()}else{let c=Bn((e-a)/.45),h=t.userData.p||r;t.position.copy(h),t.position.x+=c*c*1.5,t.position.y+=Math.sin(c*Rt)*.05-Math.pow(Bn((h.x+c*c*1.5-.36)/.5),2)*1.3,t.rotation.z=-c*5,t.visible=c<1}Kr===1&&(t.visible=!0)})}var Go={titre:[[0,2.9,14.4],[0,2.05,1],33,0],trio:[[0,2.8,14.4],[.02,1.75,1],33,.06],bebe:[[.25,2.3,7.4],[0,1.78,1.8],25,.07],pres:[[.2,2.2,6.4],[0,1.88,1.8],21,.06],jonas:[[.75,2.5,9],[1.12,1.98,.5],28,.07],clemence:[[-.8,2.45,9],[-1.1,1.9,.5],28,.07],plateau:[[0,3,6.9],[0,cn+.42,Hn],25,.08],fin:[[0,3,13.4],[0,.6,1],33,.06],macro:[[wi+.05,3.1,6.7],[wi+.02,Vo-.03,0],31,.06],pince:[[wi+.02,3.2,10.9],[wi,Vo-.05,0],31,.06],feu:[[wi,5,9.4],[wi,1.1,0],34,.07]},gt={de:null,a:Go.titre,t0:-9,d:1,n:"titre"},_m=i=>[De(...i[0]),De(...i[1]),i[2],i[3]],eu=_m(Go.titre),Bo=0,ou=(i=1)=>{Bo=i};function je(i,e=.9){if(gt.n===i)return;gt.de=eu,gt.a=Go[i],gt.t0=An,gt.d=e,gt.n=i;let t=Go[i][0][0]>30;t!==(gt.at||!1)&&(gt.d=0,gt.at=t,am(t?wi:0),Ci.visible=t)}am(0);Ci.visible=!1;var ni=1,zn=1;function lu(){ni=Yh.clientWidth||innerWidth,zn=Yh.clientHeight||innerHeight,Ai.setSize(ni,zn,!1),ar.taille(ni,zn),qt.aspect=ni/zn}var fv=0,xm=new Oo({rendu:ar,key:Tn,resize:lu});addEventListener("resize",lu);lu();function gv(i){let e=gt.d?Ti((i-gt.t0)/gt.d):1,t=_m(gt.a),n=gt.de||t;eu=[n[0].clone().lerp(t[0],e),n[1].clone().lerp(t[1],e),Dt(n[2],t[2],e),Dt(n[3],t[3],e)];let[r,s,a,o]=eu;Bo*=.88,qt.position.copy(r).add(De(he(i*.28,95)*.06+Math.sin(i*70)*.05*Bo,he(i*.24,96)*.04+Math.cos(i*63)*.05*Bo,0));let l=9/16,c=ni/zn;qt.fov=c<l?2*Math.atan(Math.tan(a*Rt/360)*l/c)*180/Rt:a,c<l&&(qt.fov=Dt(qt.fov,a,.35)),qt.setViewOffset(ni,zn,0,zn*o,ni,zn),qt.lookAt(s),qt.updateProjectionMatrix(),qt.updateMatrixWorld(),jo.cam.copy(qt.position);let h=gt.at?.9:gt.n==="titre"||gt.n==="trio"||gt.n==="fin"?1.1:1.7;ar.regle({expo:gt.at?.74:.88,halo:gt.at?.04:.08}),ar.net(r.distanceTo(s)+(gt.at?2.5:.9),h),Ho.position.copy(qt.position).add(De(1.5,1,0)),Ho.target.position.copy(s)}var rm=new vo,sm=new vn(De(0,0,1),0);function cu(i,e,t=Jg+1.05){rm.setFromCamera(new ee(i/ni*2-1,1-e/zn*2),qt),sm.constant=-t;let n=De();return rm.ray.intersectPlane(sm,n)?n:null}function vv(i){let e=i.clone().project(qt);return[(e.x+1)/2*ni,(1-e.y)/2*zn]}function hu(){let i=new As({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});i.setSize(220,160),i.toneMapping=up;let e=new Ft(26,220/160,.1,50),t=new _i;t.add(new zs("#fff","#ffdcb0",2.4));let n=new Ki("#fff",3);n.position.set(-3,6,5),t.add(n);let r={baton:()=>{let a=Qr(Js(2.4,.38,.38,.09));return a.rotation.set(.1,.5,.12),a},des:()=>nv(9,.85,.36,.8)},s={};for(let a in r){let o=r[a]();t.add(o);let l=new Xt().setFromObject(o),c=l.getCenter(De()),h=l.getSize(De()),u=Math.max(h.x,h.y*1.4,h.z);e.position.set(c.x,c.y+u*1.3,c.z+u*2.1),e.lookAt(c),i.render(t,e),s[a]=i.domElement.toDataURL("image/png"),t.remove(o)}return i.dispose(),i.forceContextLoss(),s}var _v=i=>["footL","footR"].map(e=>i.R.J[e].getWorldPosition(De()).toArray()),xv=()=>({BB:ft,vieBB:hm}),yv=()=>{yt.updateMatrixWorld(!0);let i=e=>{let t=new Xt().setFromObject(e,!0);return[t.min.y,t.max.y,t.max.x-t.min.x].map(n=>+n.toFixed(2))};return{jonas:i(Wt.R.root),clemence:i(Ri.R.root),bebe:i(ft.root),teteBebe:i(ft.head),tablette:+cn.toFixed(2)}},An=0,tu=performance.now(),ym=!1,Rn=[],uu=()=>{ym=!0};function Mm(i){An+=i;let e=An;for(let t of Rn)t(i,e);if(Wt.R&&(Wt.R.mains.visible=!(Wt.R.poing.visible=qs.carotteJonas)),!!dm){if(gt.at)cv(i,e),dv(i,e);else{if(Ri.maj(i,e),Wt.maj(i,e),tv(i,e),sr.visible=qs.carotteJonas,sr.visible){Wt.R.root.updateMatrixWorld(!0),Wt.R.J.paumeR.getWorldPosition(sr.position),sr.position.y+=.13;let t=Wt.vie,n=t.ma.R.x;sr.rotation.set(.15+n[0]*.5+(t.co.R.x[0]-1.1)*-.35,0,.28+n[1]*.6+Wt.R.upper.rotation.z),jo.baton.copy(sr.position)}mv(e)}gv(e),yt.updateMatrixWorld(!0),Ai.shadowMap.autoUpdate=!1,Ai.shadowMap.needsUpdate=!(fv^=1),ar.rend(yt,qt)}}function bm(i){let e=i-tu;tu=i,Mm(Math.min(.05,e/1e3)),xm.image(e,ym),requestAnimationFrame(bm)}var du=()=>requestAnimationFrame(i=>{tu=i,bm(i)}),Mv=()=>({...ar.infos,cran:xm.cran});var bu={};Zu(bu,{bravo:()=>ia,bruit:()=>Pi,charge:()=>gu,force:()=>Qo,joueMusique:()=>xu,muet:()=>vu,oups:()=>el,ouvre:()=>ta,pop:()=>is,stop:()=>$o,tic:()=>Mu,toc:()=>na,voix:()=>yu});var Sm=window.AudioContext||window.webkitAudioContext,ot=null,ts,$s,Qs,ea,pu,wm=null,bv=!1,mu={},fu={},gu=(i,e)=>Promise.all(i.map(t=>fetch(`sons/${t}.mp3`).then(n=>n.ok?n.arrayBuffer():null).catch(()=>null).then(n=>{fu[t]=n,e()})));async function ta(){if(!Sm||ot)return;ot=new Sm,ot.resume();let i=ot.createGain();i.connect(ot.destination),ts=ot.createGain(),ts.gain.value=.2,$s=ot.createGain(),$s.gain.value=1,Qs=ot.createGain(),Qs.gain.value=.7,ea=ot.createAnalyser(),ea.fftSize=512,pu=new Float32Array(512),$s.connect(ea);for(let e of[ts,$s,Qs])e.connect(i);ta.m=i,await Promise.all(Object.keys(fu).map(async e=>{try{mu[e]=await ot.decodeAudioData(fu[e])}catch{}}))}var vu=i=>{bv=i,ot&&ta.m.gain.setTargetAtTime(i?0:1,ot.currentTime,.03)};document.addEventListener("visibilitychange",()=>ot&&(document.hidden?ot.suspend():ot.resume()));function _u(i,e,t=!1,n=1){if(!ot||!mu[i])return null;let r=ot.createBufferSource(),s=ot.createGain();return s.gain.value=n,r.buffer=mu[i],r.loop=t,r.connect(s).connect(e),r.start(),r.vol=s,r}var xu=()=>{wm||(wm=_u("musique",ts,!0))},Pi=(i,e=1,t=!1)=>_u(i,Qs,t,e),ns=null;function yu(i){$o();let e=_u(i,$s);return e?(ns=e,ts.gain.setTargetAtTime(.08,ot.currentTime,.1),new Promise(t=>{e.onended=()=>{ns===e&&(ns=null,ts.gain.setTargetAtTime(.2,ot.currentTime,.4)),t()}})):null}var $o=()=>{let i=ns;ns=null;try{i?.stop()}catch{}},Qo=()=>{if(!ns||!ea)return 0;ea.getFloatTimeDomainData(pu);let i=0;for(let e of pu)i+=e*e;return Math.min(1,Math.sqrt(i/512)*6)},cr=(i,e,t=.2,n="sine",r=0,s=i)=>{if(!ot)return;let a=ot.createOscillator(),o=ot.createGain(),l=ot.currentTime+r;a.type=n,a.frequency.setValueAtTime(i,l),a.frequency.exponentialRampToValueAtTime(s,l+e),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(t,l+.006),o.gain.exponentialRampToValueAtTime(.001,l+e),a.connect(o).connect(Qs),a.start(l),a.stop(l+e+.02)},na=()=>{cr(720,.09,.5,"triangle",0,260),cr(1900,.03,.2,"square",0,900)},is=()=>cr(330,.11,.35,"sine",0,880),ia=()=>[523,659,784,1047].forEach((i,e)=>cr(i,.32,.22,"triangle",e*.075)),el=()=>{cr(330,.18,.25,"triangle"),cr(247,.3,.25,"triangle",.14)},Mu=i=>cr(300+i*260,.05,.12,"sine");var zt=i=>document.querySelector(i),{bebe:lt,clemence:vt,jonas:jt,planche:Je,etat:kn,feu:Yt,c01:Pu,mix:Lu}=Ko,aa=new URLSearchParams(location.search).has("vite"),Ze=i=>new Promise(e=>setTimeout(e,aa?i*.25:i)),Sv=matchMedia("(prefers-reduced-motion: reduce)").matches,wu={c_intro:"Il tient assis, il porte tout \xE0 sa bouche. C\u2019est le grand moment : les morceaux !",j_peur:"J\u2019ai peur de mal faire. J\u2019ai tellement peur qu\u2019il s\u2019\xE9touffe, j\u2019arrive pas \xE0 passer le cap.",c_guide:"C\u2019est normal, Jonas. Je suis di\xE9t\xE9ticienne, on va passer le cap ensemble. Vous avez pr\xE9par\xE9 quoi ?",j_carotte:"J\u2019ai lu que je pouvais donner des b\xE2tonnets de carottes, mais j\u2019ai peur que la texture ne soit pas bonne.",c_pince:"On va v\xE9rifier tout de suite. Pincez-en un entre deux doigts.",j_dure:"Elle ne s\u2019\xE9crase m\xEAme pas entre les doigts.",c_dure:"Trop dure. Sans dents, il ne pourrait pas l\u2019\xE9craser.",j_perdu:"Je suis un peu perdu. Je ne veux pas faire de b\xEAtises.",c_aide:"C\u2019est pour \xE7a qu\u2019on teste avant. \xC0 la vapeur, jusqu\u2019\xE0 ce qu\u2019elle soit bien fondante.",c_cuire:"Gardez le doigt appuy\xE9, et sortez-la quand vous la sentez pr\xEAte.",c_ferme:"Encore un peu ferme. On la remet ?",c_fondante:"Voil\xE0 ! Elle s\u2019\xE9crase sans forcer. Dans sa bouche, sa langue fera pareil.",j_gros:"J\u2019ai peur qu\u2019il prenne un trop gros morceau, et qu\u2019il s\u2019\xE9touffe.",c_mains:"Je comprends. Regardez bien ses mains, et choisissez la taille.",c_rate:"Il attrape \xE0 pleine main : les petits morceaux lui \xE9chappent. Donnez-lui plus gros.",c_parfait:"Parfait. Gros comme son poing, il l\u2019attrape. Et bien fondant, il l\u2019\xE9crase avec sa langue.",j_regale:"Il se r\xE9gale ! M\xEAme sans dents, \xE7a marche !",c_gencives:"Ses gencives et sa langue suffisent.",j_fruits:"Est-ce que je peux lui donner des fruits ?",c_avous:"\xC7a d\xE9pend lesquels. \xC0 vous de me le dire : pensez \xE0 vos doigts, et regardez aussi la forme.",j_rond:"\xC7a ne risque pas d\u2019\xEAtre aval\xE9 tout rond ?",c_raisin:"Si. Petit et rond, il peut se coincer dans sa gorge. Le raisin, on le coupe toujours en quatre.",j_etouffe:"Et quand il s\u2019\xE9touffe, je fais quoi ?",c_tousse:"L\xE0, il tousse, il fait du bruit : il se prot\xE8ge. Restez pr\xE8s de lui, et laissez-le faire.",j_lance:"Et l\xE0, j\u2019ai eu super peur\u2026 Mais \xE7a y est, je me lance !",c_soir:"Vous voyez, vous savez faire. Ce soir, pincez avant de servir."},il=zt("#bulle"),wv=zt("#qui"),Ev=zt("#texte"),Eu=null;async function nt(i){let e=i[0]==="c"?vt:jt;wv.textContent=e===vt?"Cl\xE9mence, di\xE9t\xE9ticienne":"Jonas, le papa",il.dataset.qui=i[0],Ev.textContent=wu[i].replace(/ ([!?:;])/g,"\xA0$1"),il.classList.add("la"),e.parle=!0;let t=new Promise(s=>{Eu=s}),n=yu(i),r=900+wu[i].length*52;await Promise.race([t,aa?Ze(500):n?Promise.race([n,Ze(r*2.2)]):Ze(r)]),$o(),e.parle=!1,Eu=null,aa||await Ze(140)}var Cn=()=>il.classList.remove("la");il.addEventListener("click",()=>Eu?.());Rn.push((i,e)=>{let t=Qo();for(let n of[vt,jt])n.voix=Lu(n.voix,n.parle?Math.max(t,Qo()?0:Math.max(0,.3+.4*Math.sin(e*17)*(.6+.4*Math.sin(e*3.1)))):0,1-Math.exp(-i*30))});var Xe=(i,e)=>{i.n=e},Qt=i=>{let e=zt("#consigne");e.classList.toggle("la",!!i),i&&(e.innerHTML=i.replace(/ ([!?:;])(?=[ <]|$)/g,"\xA0$1"))},hr=i=>{zt("#fil i").style.transform=`scaleX(${i})`};function ra(i,e,t=""){let n=zt("#verdict");n.className=e?"ok":"non",n.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,n.offsetWidth,n.classList.add("la")}var tl=()=>zt("#verdict").classList.remove("la");function nl(i=innerWidth/2,e=innerHeight*.42,t=26,n=["#15A466","#FFA500","#CA0244","#ffe9a6"]){if(Sv)return;let r=zt("#eclats");for(let s=0;s<t;s++){let a=document.createElement("i"),o=Math.random()*6.3,l=70+Math.random()*170;a.style.cssText=`left:${i}px;top:${e}px;background:${n[s%n.length]}`,r.append(a),a.animate([{transform:"translate(-50%,-50%) scale(1)",opacity:1},{transform:`translate(${Math.cos(o)*l}px,${Math.sin(o)*l-60}px) rotate(${o*200}deg) scale(.9)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(o)*l*1.15}px,${Math.sin(o)*l+130}px) rotate(${o*400}deg) scale(.3)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.15,.7,.4,1)"}).onfinish=()=>a.remove()}}var Tu=i=>{try{navigator.vibrate?.(i)}catch{}},ii=new Map,Li=0,Au=0,sa=0,rs=!1,Tv=zt("#scene"),dr=()=>{let i=[...ii.values()];if(i.length>=2){let e=Math.hypot(i[0][0]-i[1][0],i[0][1]-i[1][1]);sa||(sa=Math.max(90,e)),Au=Pu((sa-e)/(sa*.55)+.15)}else sa=0,Au=i.length||rs?1:0},Av=[Tv,zt("#serrer")];for(let i of Av){i.addEventListener("pointerdown",e=>{ii.set(e.pointerId,[e.clientX,e.clientY]);try{i.setPointerCapture(e.pointerId)}catch{}dr(),e.preventDefault()}),i.addEventListener("pointermove",e=>{ii.has(e.pointerId)&&(ii.set(e.pointerId,[e.clientX,e.clientY]),dr())});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,t=>{ii.delete(t.pointerId),dr()});i.addEventListener("contextmenu",e=>e.preventDefault())}addEventListener("keydown",i=>{i.code==="Space"&&!i.target.closest("button:not(#serrer),a")&&(rs=!0,dr(),i.preventDefault())});addEventListener("keyup",i=>{i.code==="Space"&&(rs=!1,dr())});addEventListener("blur",()=>{ii.clear(),rs=!1,dr()});var Ru=()=>{ii.clear(),rs=!1,dr()};Rn.push(i=>{Li=Lu(Li,Au,1-Math.exp(-i*14))});var oa=i=>new Promise(e=>{let t=(n,r)=>{let s=i(n,r);s!==void 0&&(Rn.splice(Rn.indexOf(t),1),e(s))};Rn.push(t)}),rl=(i,e="Serrez")=>{zt("#serrer").classList.toggle("la",i),zt("#serrer span").textContent=e,i||Ru()};async function Em(i){rl(!0);let e=0,t=0,n=!1,r=await oa((s,a)=>{Je.ap=Math.max(Je.ap*0,Li);let o=Li>.72;Je.tremble=0,o?e+=s:e=Math.max(0,e-s*2);let l=1-i,c=o?Math.min(l,e/.75):i>.02?0:Je.k;if(Je.k=Lu(Je.k,c,1-Math.exp(-s*12)),o&&i>.02&&Je.k>l-.12&&(Je.tremble=Pu(e*1.4),a-t>.32&&(t=a,na(),Tu(18),ou(.25)),e>1.15))return"dur";if(o&&i<=.02&&(!n&&Je.k>.18&&(n=!0,Pi("squish"),Tu(40)),Je.k>.93))return"mou"});return Je.tremble=0,rl(!1),r==="mou"?(Je.k=1,Je.ap=1):(Je.ap=1,Ze(1100).then(()=>{Je.ap=0,Je.k=0})),r}async function Rv(){Zo(),je("feu"),rl(!0,"Cuire");let i=Pi("vapeur",.6,!0),e=!1,t=0,n=Yt.cuit;await oa((r,s)=>{if(Yt.force=Li,Li>.5&&(Yt.cuit=Math.min(1,Yt.cuit+r/(aa?1.2:4.6)),s-t>.45&&Yt.cuit<1&&(t=s,Mu(Yt.cuit))),i&&(i.vol.gain.value=.2+.9*Li),Yt.cuit-n>.1&&(e=!0),e&&Li<.25||Yt.cuit>=1&&e&&s-t>1.1)return 1}),Yt.force=0;try{i?.stop()}catch{}rl(!1),await Ze(250)}function Tm(i){let e=zt("#choix");return e.innerHTML="",e.className="la n"+i.length,new Promise(t=>{for(let[n,r,s,a]of i){let o=document.createElement("button");o.type="button",o.dataset.v=n,o.className=a||"",o.innerHTML=`${s?`<img src="${s}" alt="">`:""}<span>${r}</span>`,o.addEventListener("click",()=>{e.className="",is(),t(n)},{once:!0}),e.append(o)}})}async function Cv(){let i=es;i.visible=!0,je("plateau"),await Ze(500),Qt("Glissez le b\xE2tonnet jusqu\u2019\xE0 sa main"),Ru();let e=!1,t=0,n=Xo,r=n.clone();r.y-=.95,r.z+=.5,i.position.copy(r),lt.regard=i.position,lt.joue("envie"),await oa((s,a)=>{let o=[...ii.values()][0];if(o){let l=cu(o[0],o[1],n.z+.12);l&&(l.y=Math.max(l.y,n.y-1.2),e=!0,t+=i.position.distanceTo(l),i.position.lerp(l,1-Math.exp(-s*18)))}else rs||e&&t<.25?i.position.lerp(n,1-Math.exp(-s*6)):e?i.position.lerp(r,1-Math.exp(-s*5)):i.position.y=r.y+Math.sin(a*4)*.05;if(i.rotation.z=Math.sin(a*3)*.08,i.position.distanceTo(n)<.4)return 1}),Qt(""),i.visible=!1,Ru(),is(),Tu(25),lt.regard=null}async function Pv(i=!1){lt.morsure=0,lt.joue("porte"),await Ze(750),lt.joue("mange"),Pi("miam",.9);let e=An,t=()=>{lt.morsure=Math.min(.5,(An-e)*.16)};Rn.push(t),await Ze(i?1500:2600),Rn.splice(Rn.indexOf(t),1)}var Su=[{n:"banane",nom:"Une banane bien m\xFBre",bon:"oui",dit:"Elle s\u2019\xE9crase toute seule."},{n:"pomme",nom:"Un quartier de pomme crue",bon:"non",dit:"Trop dure. Cuite et fondante, elle passera."},{n:"avocat",nom:"Une lamelle d\u2019avocat m\xFBr",bon:"oui",dit:"Fondant : sa langue suffit."},{n:"raisin",nom:"Un grain de raisin entier",bon:"non",dit:""}],Cu={},ur=0,la=[];async function Cm(i=0){if(la.length=0,ur=i,hr(0),kn.carotteJonas=!1,kn.des=0,Yt.cuit=0,Zs(0),Je.carotte.durete=1,lt.regard=null,document.body.dataset.phase="jeu",i<1&&(je("bebe",1.1),lt.joue("impatient"),Xe(vt,"parle"),await Ze(500),await nt("c_intro"),Xe(vt,"ecoute"),Xe(jt,"peur"),je("jonas"),await nt("j_peur"),Xe(vt,"parle"),Xe(jt,"ecoute"),je("clemence"),await nt("c_guide"),Xe(vt,"ecoute"),kn.carotteJonas=!0,Xe(jt,"tient"),je("jonas"),lt.joue("envie"),await Ze(250),await nt("j_carotte"),Xe(vt,"montre"),je("trio"),await nt("c_pince"),Cn()),i<2&&(ur=1,hr(.14),Ks("carotte"),je("pince"),Qt("<b>Pincez l\u2019\xE9cran</b> \xE0 deux doigts, ou gardez le bouton appuy\xE9"),await Em(1),Qt(""),ra("Trop dure",!1),el(),await Ze(300),await nt("j_dure"),await nt("c_dure"),tl(),kn.carotteJonas=!1,Xe(vt,"ecoute"),Xe(jt,"penaud"),lt.joue("sage"),je("jonas"),await nt("j_perdu"),Xe(vt,"montre"),je("clemence"),await nt("c_aide"),Cn()),i<3){ur=2;let e=0;for(hr(.3);;){Zo(),je("feu"),e||(await nt("c_cuire"),Cn()),Qt(e?"Encore un peu de vapeur : gardez appuy\xE9":"Gardez appuy\xE9 pour cuire, rel\xE2chez pour go\xFBter du doigt"),await Rv(),e++,Zs(Yt.cuit),Ks("carotte"),je("pince"),Qt("Pr\xEAte ? <b>Pincez</b> pour le savoir");let t=Yt.cuit>.72?0:1-Yt.cuit*.75,n=await Em(t);if(Qt(""),n==="mou")break;ra("Pas encore",!1,"Elle r\xE9siste sous les doigts"),await nt("c_ferme"),Cn(),tl()}ra("Fondante !",!0),ia(),nl();{let t=nt("c_fondante");je("macro",1.2),await Ze(1300),Je.ap=0,await t}Cn(),tl()}if(i<4){ur=3,hr(.48),kn.carotteJonas=!1,Xe(jt,"pense"),Xe(vt,"ecoute"),lt.joue("sage"),je("jonas"),await Ze(200),await nt("j_gros");let e=async()=>{je("plateau"),kn.des=1,await Ze(420),is(),await Ze(300);for(let r=0;r<3;r++)na(),await Ze(110);lt.joue("rate"),await Ze(1500)},t=async()=>{lt.joue("sage"),kn.des=2,await Ze(620),kn.des=0};for(Xe(vt,"parle"),lt.joue("envie"),je("plateau"),await nt("c_mains"),Cn();;){Qt("Quelle taille pour ses petites mains ?");let r=await Tm([["petit","Comme un petit pois",Cu.des],["baton","Comme son poing",Cu.baton]]);if(Qt(""),r==="baton")break;await e(),await nt("c_rate"),Cn(),await t(),lt.joue("envie")}Qt(""),await Cv();let n=Pv();je("pres"),await Ze(300),await nt("c_parfait"),await n,lt.joue("rire"),Pi("rire"),nl(),Xe(jt,"joie"),Xe(vt,"joie"),je("trio"),await nt("j_regale"),Xe(vt,"parle"),await nt("c_gencives"),Xe(vt,"ecoute"),je("jonas"),await nt("j_fruits"),Xe(jt,"ecoute"),Xe(vt,"montre"),je("clemence"),await nt("c_avous"),Cn()}if(i<5){ur=4;for(let e=0;e<Su.length;e++){let t=Su[e];hr(.66+e*.07),Ks(t.n),je("pince"),Je.ap=0,await Ze(350),Qt(`<small>Je peux lui donner ? ${e+1} sur ${Su.length}</small><b>${t.nom}</b>`);let n=await Tm([["oui","Oui","","oui"],["non","Non","","non"]]),r=n===t.bon;la.push(r),Qt(""),Je.ap=1,await Ze(280);let s=Je[t.n].durete,a=An,o=!1;if(await oa(()=>{let l=Pu((An-a)/.7);return Je.k=l*(1-s),Je.tremble=s>.02?l*.8:0,s>.02&&l>.5&&!o&&(o=!0,na()),s<=.02&&l>.25&&!o&&(o=!0,Pi("squish")),l>=1?1:void 0}),Je.tremble=0,r?ia():el(),r&&nl(void 0,void 0,14),t.n==="raisin"){ra(r?"Bien vu":"Le pi\xE8ge",r,"Petit et rond : jamais entier"),Je.ap=0,oa(c=>(Je.k*=Math.exp(-c*8),Je.k<.01?1:void 0)),await Ze(500),await nt("j_rond");let l=nt("c_raisin");await Ze(aa?200:3300),au(),is(),await l,Cn()}else ra(r?"Bien vu":"Regardez",r,t.dit),je("macro",1.1),await Ze(900),Je.ap=0,await Ze(1700);tl(),await Ze(200)}}hr(.95),kn.des=0,Xe(vt,"ecoute"),Xe(jt,"ecoute"),lt.joue("mange"),je("trio"),await Ze(1300),lt.joue("gag"),je("pres",.5),Xe(jt,"peur"),await Ze(700),je("trio"),await nt("j_etouffe"),Xe(vt,"parle"),je("clemence"),await nt("c_tousse"),Cn(),je("pres"),lt.joue("sage"),await Ze(700),lt.joue("rire"),Pi("rire"),await Ze(900),Xe(vt,"ecoute"),Xe(jt,"joie"),je("jonas"),await nt("j_lance"),Xe(vt,"parle"),Xe(jt,"coucou"),je("trio"),await nt("c_soir"),Cn(),Pm()}function Pm(){ur=0,hr(1),Lv();let i=la.filter(Boolean).length;zt("#bilan").textContent=la.length?i===4?"Quatre sur quatre, et sans h\xE9siter.":i===3?"Trois sur quatre. Le quatri\xE8me, vous ne l\u2019oublierez plus.":"Les pi\xE8ges sont faits pour \xEAtre vus ici, pas \xE0 table.":"",document.body.dataset.phase="fin",lt.joue("rire"),je(innerWidth>innerHeight?"titre":"fin",1.4),ia(),nl(void 0,innerHeight*.25,40),Xe(vt,"coucou"),Xe(jt,"joie")}var Lv=()=>{try{localStorage.setItem("premiers-morceaux-jonas-1","1")}catch{}};zt("#son").addEventListener("click",i=>{let e=i.currentTarget.getAttribute("aria-pressed")!=="true";i.currentTarget.setAttribute("aria-pressed",e),i.currentTarget.setAttribute("aria-label",e?"Remettre le son":"Couper le son"),vu(e)});for(let i of document.querySelectorAll(".rejouer"))i.addEventListener("click",()=>Cm().catch(Lm));var Lm=i=>{console.error(i),Qt("Un souci est survenu. Rechargez la page pour reprendre.")};Xe(vt,"coucou");Xe(jt,"coucou");lt.joue("impatient");var Im=+(new URLSearchParams(location.search).get("de")||0),Um=window.claude?.hot;Um?.snapshot?.(()=>({etape:ur}));Um?.ready?.(i=>{i?.etape&&(Im=i.etape)});var Am=[...Object.keys(wu),"musique","rire","miam","squish","vapeur"],Rm=0,ca=zt("#jouer");Cu=hu();du();document.body.dataset.phase="titre";Yo.then(()=>{document.body.dataset.monde=""});await Promise.all([Yo,su,gu(Am,()=>{Rm++,ca.style.setProperty("--k",Rm/Am.length)})]);ca.disabled=!1;ca.textContent="Jouer";ca.addEventListener("click",async()=>{ca.disabled=!0,await ta(),xu(),uu(),Cm(Im).catch(Lm)},{once:!0});window.essai={S:Ko,B:bu,bebe:lt,planche:Je,feu:Yt,etat:kn,fin:Pm,score:la,doigts:ii};
