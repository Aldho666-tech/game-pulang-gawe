(()=>{var Nh="170";var v0=0,Ku=1,M0=2;var md=1,Bh=2,Ti=3,fi=0,Ve=1,Mn=2,hi=0,ir=1,lo=2,ju=3,$u=4,b0=5,ds=100,S0=101,w0=102,E0=103,T0=104,A0=200,R0=201,C0=202,P0=203,mc=204,gc=205,I0=206,L0=207,k0=208,D0=209,U0=210,N0=211,B0=212,F0=213,O0=214,xc=0,_c=1,yc=2,or=3,vc=4,Mc=5,bc=6,Sc=7,gd=0,z0=1,H0=2,Yi=0,Fh=1,Oh=2,zh=3,ua=4,V0=5,Hh=6,Vh=7,Ju="attached",G0="detached",xd=300,lr=301,cr=302,wc=303,Ec=304,Xo=306,di=1e3,Ri=1001,Tc=1002,Cn=1003,W0=1004;var Ra=1005;var bn=1006,Il=1007;var gs=1008;var Ii=1009,_d=1010,yd=1011,Qr=1012,Gh=1013,xs=1014,ei=1015,In=1016,Wh=1017,Xh=1018,hr=1020,vd=35902,Md=1021,bd=1022,zn=1023,Sd=1024,wd=1025,sr=1026,ur=1027,ws=1028,qh=1029,Ed=1030,Yh=1031;var Kh=1033,io=33776,so=33777,ro=33778,ao=33779,Ac=35840,Rc=35841,Cc=35842,Pc=35843,Ic=36196,Lc=37492,kc=37496,Dc=37808,Uc=37809,Nc=37810,Bc=37811,Fc=37812,Oc=37813,zc=37814,Hc=37815,Vc=37816,Gc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,oo=36492,Kc=36494,jc=36495,Td=36283,$c=36284,Jc=36285,Zc=36286;var co=2300,Qc=2301,Ll=2302,Zu=2400,Qu=2401,tf=2402;var X0=3200,q0=3201;var Ad=0,Y0=1,qi="",Be="srgb",xr="srgb-linear",qo="linear",de="srgb";var zs=7680;var ef=519,K0=512,j0=513,$0=514,Rd=515,J0=516,Z0=517,Q0=518,tm=519,nf=35044;var sf="300 es",Ci=2e3,ho=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kl=Math.PI/180,th=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function tn(i,t,e){return Math.max(t,Math.min(e,i))}function em(i,t){return(i%t+t)%t}function Dl(i,t,e){return(1-e)*i+e*t}function Or(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],b=s[5],T=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*g+o*_+l*b,r[6]=a*m+o*v+l*T,r[1]=c*x+h*y+u*w,r[4]=c*g+h*_+u*b,r[7]=c*m+h*v+u*T,r[2]=f*x+d*y+p*w,r[5]=f*g+d*_+p*b,r[8]=f*m+d*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Wt;function Cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=uo("canvas");return i.style.display="block",i}var rf={};function Kr(i){i in rf||(rf[i]=!0,console.warn(i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var af=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],lf=[.3127,.329],cf=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[xr]:{primaries:af,whitePoint:lf,transfer:qo,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:af,whitePoint:lf,transfer:de,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var Hs,eh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hs===void 0&&(Hs=uo("canvas")),Hs.width=t.width,Hs.height=t.height;let n=Hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nl(s[a].image)):r.push(Nl(s[a]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,Ze=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=bn,a=gs,o=zn,l=Ii,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Es(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=xd;Ze.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,w=(m+1)/2,b=(h+f)/4,T=(u+x)/4,A=(p+g)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=T/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-o,m=l*f+c*d+h*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),b=Math.atan2(w,m*y);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w}let v=o*y;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new I,uf=new Ye,pi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Pa.subVectors(this.max,zr),Vs.subVectors(t.a,zr),Gs.subVectors(t.b,zr),Ws.subVectors(t.c,zr),zi.subVectors(Gs,Vs),Hi.subVectors(Ws,Gs),as.subVectors(Vs,Ws);let e=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-as.z,as.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,as.z,0,-as.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-as.y,as.x,0];return!Fl(e,Vs,Gs,Ws,Pa)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,Vs,Gs,Ws,Pa))?!1:(Ia.crossVectors(zi,Hi),e=[Ia.x,Ia.y,Ia.z],Fl(e,Vs,Gs,Ws,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new I,new I,new I,new I,new I,new I,new I,new I],Zn=new I,Ca=new pi,Vs=new I,Gs=new I,Ws=new I,zi=new I,Hi=new I,as=new I,zr=new I,Pa=new I,Ia=new I,os=new I;function Fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var lm=new pi,Hr=new I,Ol=new I,Hn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Ol)),this.expandByPoint(Hr.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new I,zl=new I,La=new I,Vi=new I,Hl=new I,ka=new I,Vl=new I,ta=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zl.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=Vi.dot(this.direction),l=-Vi.dot(La),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector(La,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){Hl.subVectors(e,t),ka.subVectors(n,t),Vl.crossVectors(Hl,ka);let a=this.direction.dot(Vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,t);let l=o*this.direction.dot(ka.crossVectors(Vi,ka));if(l<0)return null;let c=o*this.direction.dot(Hl.cross(Vi));if(c<0||l+c>a)return null;let h=-o*Vi.dot(Vl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Gi.crossVectors(n,An),Gi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Gi.crossVectors(n,An)),Gi.normalize(),Da.crossVectors(An,Gi),s[0]=Gi.x,s[4]=Da.x,s[8]=An.x,s[1]=Gi.y,s[5]=Da.y,s[9]=An.y,s[2]=Gi.z,s[6]=Da.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],w=n[15],b=s[0],T=s[4],A=s[8],S=s[12],M=s[1],C=s[5],N=s[9],B=s[13],F=s[2],D=s[6],U=s[10],G=s[14],V=s[3],K=s[7],nt=s[11],lt=s[15];return r[0]=a*b+o*M+l*F+c*V,r[4]=a*T+o*C+l*D+c*K,r[8]=a*A+o*N+l*U+c*nt,r[12]=a*S+o*B+l*G+c*lt,r[1]=h*b+u*M+f*F+d*V,r[5]=h*T+u*C+f*D+d*K,r[9]=h*A+u*N+f*U+d*nt,r[13]=h*S+u*B+f*G+d*lt,r[2]=p*b+x*M+g*F+m*V,r[6]=p*T+x*C+g*D+m*K,r[10]=p*A+x*N+g*U+m*nt,r[14]=p*S+x*B+g*G+m*lt,r[3]=y*b+_*M+v*F+w*V,r[7]=y*T+_*C+v*D+w*K,r[11]=y*A+_*N+v*U+w*nt,r[15]=y*S+_*B+v*G+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*c-x*f*c+x*l*d-o*g*d-u*l*m+o*f*m,_=p*f*c-h*g*c-p*l*d+a*g*d+h*l*m-a*f*m,v=h*x*c-p*u*c+p*o*d-a*x*d-h*o*m+a*u*m,w=p*u*l-h*x*l-p*o*f+a*x*f+h*o*g-a*u*g,b=e*y+n*_+s*v+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=y*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*T,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*m+n*l*m)*T,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*T,t[4]=_*T,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*T,t[6]=(p*l*r-a*g*r-p*s*c+e*g*c+a*s*m-e*l*m)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*T,t[8]=v*T,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*m-e*u*m)*T,t[10]=(a*x*r-p*o*r+p*n*c-e*x*c-a*n*m+e*o*m)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=w*T,t[13]=(h*x*s-p*u*s+p*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(p*o*s-a*x*s-p*n*l+e*x*l+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,y=l*c,_=l*h,v=l*u,w=n.x,b=n.y,T=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+_)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let c=1/r,h=1/a,u=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Ci)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===ho)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ci){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,p,x;if(o===Ci)p=(a+r)*u,x=-2*u;else if(o===ho)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new I,Qn=new Gt,cm=new I(0,0,0),hm=new I(1,1,1),Gi=new I,Da=new I,An=new I,ff=new Gt,df=new Ye,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,pf=new I,qs=new Ye,Si=new Gt,Ua=new I,Vr=new I,fm=new I,dm=new Ye,mf=new I(1,0,0),gf=new I(0,1,0),xf=new I(0,0,1),_f={type:"added"},pm={type:"removed"},Ys={type:"childadded",child:null},Gl={type:"childremoved",child:null},nn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Qe,n=new Ye,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Wt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Vr,Ua,this.up):Si.lookAt(Ua,Vr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Si),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new I(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new I,wi=new I,Wl=new I,Ei=new I,Ks=new I,js=new I,yf=new I,Xl=new I,ql=new I,Yl=new I,Kl=new ce,jl=new ce,$l=new ce,ps=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),wi.subVectors(n,e),Wl.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(wi),l=ti.dot(Wl),c=wi.dot(wi),h=wi.dot(Wl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kl.setScalar(0),jl.setScalar(0),$l.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(jl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),wi.subVectors(t,e),ti.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ti.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ks.subVectors(s,n),js.subVectors(r,n),Xl.subVectors(t,n);let l=Ks.dot(Xl),c=js.dot(Xl);if(l<=0&&c<=0)return e.copy(n);ql.subVectors(t,s);let h=Ks.dot(ql),u=js.dot(ql);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ks,a);Yl.subVectors(t,r);let d=Ks.dot(Yl),p=js.dot(Yl);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(js,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return yf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(yf,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Ks,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=em(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ie.fromWorkingColorSpace(hn.copy(this),t),Math.round(tn(hn.r*255,0,255))*65536+Math.round(tn(hn.g*255,0,255))*256+Math.round(tn(hn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Be){ie.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Na);let n=Dl(Wi.h,Na.h,e),s=Dl(Wi.s,Na.s,e),r=Dl(Wi.l,Na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Dt;Dt.NAMES=Pd;var mm=0,ji=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Es(),this.name="",this.blending=ir,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==gc&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new I,Ba=new tt,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Or(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Or(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Or(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nf&&(t.usage=this.usage),t}};var go=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xo=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=0,On=new Gt,Zl=new nn,$s=new I,Rn=new pi,Gr=new pi,Je=new I,oe=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?xo:go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Rn.min,Gr.min),Rn.expandByPoint(Je),Je.addVectors(Rn.max,Gr.max),Rn.expandByPoint(Je)):(Rn.expandByPoint(Gr.min),Rn.expandByPoint(Gr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),Je.add($s)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,f=new tt,d=new tt,p=new tt,x=new I,g=new I;function m(A,S,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[A].add(x),o[S].add(x),o[M].add(x),l[A].add(g),l[S].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let M=y[A],C=M.start,N=M.count;for(let B=C,F=C+N;B<F;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new I,v=new I,w=new I,b=new I;function T(A){w.fromBufferAttribute(s,A),b.copy(w);let S=o[A];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(b,S);let C=v.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,S=y.length;A<S;++A){let M=y[A],C=M.start,N=M.count;for(let B=C,F=C+N;B<F;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new qe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new Gt,ls=new ta,Fa=new Hn,Mf=new I,Oa=new I,za=new I,Ha=new I,Ql=new I,Va=new I,bf=new I,Ga=new I,qt=class extends nn{constructor(t=new oe,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ql.fromBufferAttribute(u,t),a?Va.addScaledVector(Ql,h):Va.addScaledVector(Ql.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Fa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Fa,Mf)===null||ls.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),ls.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let b=o.getX(v),T=o.getX(v+1),A=o.getX(v+2);s=Wa(this,m,t,n,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=Wa(this,a,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let b=v,T=v+1,A=v+2;s=Wa(this,m,t,n,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=Wa(this,a,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xm(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:i}}function Wa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Oa),i.getVertexPosition(l,za),i.getVertexPosition(c,Ha);let h=xm(i,t,e,n,Oa,za,Ha,bf);if(h){let u=new I;ps.getBarycoord(bf,Oa,za,Ha,u),s&&(h.uv=ps.getInterpolatedAttribute(s,o,l,c,u,new tt)),r&&(h.uv1=ps.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=ps.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};ps.getNormal(Oa,za,Ha,f.normal),h.face=f,h.barycoord=u}return h}var Li=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function p(x,g,m,y,_,v,w,b,T,A,S){let M=v/T,C=w/A,N=v/2,B=w/2,F=b/2,D=T+1,U=A+1,G=0,V=0,K=new I;for(let nt=0;nt<U;nt++){let lt=nt*C-B;for(let pt=0;pt<D;pt++){let Ft=pt*M-N;K[x]=Ft*y,K[g]=lt*_,K[m]=F,c.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[m]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(pt/T),u.push(1-nt/A),G+=1}}for(let nt=0;nt<A;nt++)for(let lt=0;lt<T;lt++){let pt=f+lt+D*nt,Ft=f+lt+D*(nt+1),X=f+(lt+1)+D*(nt+1),st=f+(lt+1)+D*nt;l.push(pt,Ft,st),l.push(Ft,X,st),V+=6}o.addGroup(d,V,S),d+=V,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function _m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Id(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Ji={clone:fr,merge:pn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_o=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new I,Sf=new tt,wf=new tt,un=class extends _o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=th*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return th*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,wf),e.subVectors(wf,Sf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Zs=1,sh=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Js,Zs,t,e);s.layers=this.layers,this.add(s);let r=new un(Js,Zs,t,e);r.layers=this.layers,this.add(r);let a=new un(Js,Zs,t,e);a.layers=this.layers,this.add(a);let o=new un(Js,Zs,t,e);o.layers=this.layers,this.add(o);let l=new un(Js,Zs,t,e);l.layers=this.layers,this.add(l);let c=new un(Js,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yo=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rh=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:hi});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=bn),new sh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tc=new I,Mm=new I,bm=new Wt,Ai=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bm.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Hn,Xa=new I,ea=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,g-d,v-m).normalize(),n[1].setComponents(l+r,f+c,g+d,v+m).normalize(),n[2].setComponents(l+a,f+h,g+p,v+y).normalize(),n[3].setComponents(l-a,f-h,g-p,v-y).normalize(),n[4].setComponents(l-o,f-u,g-x,v-_).normalize(),e===Ci)n[5].setComponents(l+o,f+u,g+x,v+_).normalize();else if(e===ho)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sn=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let _=0;_<c;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),b=y+1+c*m;d.push(_,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,f1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,b1=`struct PhysicalMaterial {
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
}`,S1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:wm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:km,begin_vertex:Dm,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Bm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,cube_uv_reflection_fragment:Km,defaultnormal_vertex:jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:Qm,colorspace_fragment:t1,colorspace_pars_fragment:e1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:s1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:g1,envmap_vertex:a1,fog_vertex:o1,fog_pars_vertex:l1,fog_fragment:c1,fog_pars_fragment:h1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:f1,lights_lambert_fragment:d1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:x1,lights_toon_pars_fragment:_1,lights_phong_fragment:y1,lights_phong_pars_fragment:v1,lights_physical_fragment:M1,lights_physical_pars_fragment:b1,lights_fragment_begin:S1,lights_fragment_maps:w1,lights_fragment_end:E1,logdepthbuf_fragment:T1,logdepthbuf_pars_fragment:A1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:C1,map_fragment:P1,map_pars_fragment:I1,map_particle_fragment:L1,map_particle_pars_fragment:k1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:U1,morphinstance_vertex:N1,morphcolor_vertex:B1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:z1,normal_fragment_begin:H1,normal_fragment_maps:V1,normal_pars_fragment:G1,normal_pars_vertex:W1,normal_vertex:X1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:j1,iridescence_pars_fragment:$1,opaque_fragment:J1,packing:Z1,premultiplied_alpha_fragment:Q1,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:_g,uv_pars_fragment:yg,uv_pars_vertex:vg,uv_vertex:Mg,worldpos_vertex:bg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Eg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distanceRGBA_vert:Ig,distanceRGBA_frag:Lg,equirect_vert:kg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Bg,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:zg,meshmatcap_vert:Hg,meshmatcap_frag:Vg,meshnormal_vert:Gg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:Kg,meshtoon_vert:jg,meshtoon_frag:$g,points_vert:Jg,points_frag:Zg,shadow_vert:Qg,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},dt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},ci={basic:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:pn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:pn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:pn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:pn([dt.points,dt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:pn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:pn([dt.common,dt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:pn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:pn([dt.sprite,dt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:pn([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:pn([dt.lights,dt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ci.physical={uniforms:pn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var qa={r:0,b:0,g:0},hs=new Qe,ix=new Gt;function sx(i,t,e,n,s,r,a){let o=new Dt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=p(y);v===null?m(o,l):v&&v.isColor&&(m(v,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===Xo)?(h===void 0&&(h=new qt(new Li(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:fr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(_.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(hs)),h.material.toneMapped=ie.getTransfer(v.colorSpace)!==de,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new qt(new sn(2,2),new Ee({name:"BackgroundMaterial",uniforms:fr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(v.colorSpace)!==de,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(qa,Id(i)),n.buffers.color.setClear(qa.r,qa.g,qa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:x,addToRenderList:g}}function rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,C,N,B,F){let D=!1,U=u(B,N,C);r!==U&&(r=U,c(r.object)),D=d(M,B,N,F),D&&p(M,B,N,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(M,C,N,B),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,N){let B=N.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let D=F[C.id];D===void 0&&(D={},F[C.id]=D);let U=D[B];return U===void 0&&(U=f(l()),D[B]=U),U}function f(M){let C=[],N=[],B=[];for(let F=0;F<e;F++)C[F]=0,N[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,C,N,B){let F=r.attributes,D=C.attributes,U=0,G=N.getAttributes();for(let V in G)if(G[V].location>=0){let nt=F[V],lt=D[V];if(lt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),nt===void 0||nt.attribute!==lt||lt&&nt.data!==lt.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function p(M,C,N,B){let F={},D=C.attributes,U=0,G=N.getAttributes();for(let V in G)if(G[V].location>=0){let nt=D[V];nt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));let lt={};lt.attribute=nt,nt&&nt.data&&(lt.data=nt.data),F[V]=lt,U++}r.attributes=F,r.attributesNum=U,r.index=B}function x(){let M=r.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){let N=r.newAttributes,B=r.enabledAttributes,F=r.attributeDivisors;N[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),F[M]!==C&&(i.vertexAttribDivisor(M,C),F[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let N=0,B=C.length;N<B;N++)C[N]!==M[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function _(M,C,N,B,F,D,U){U===!0?i.vertexAttribIPointer(M,C,N,F,D):i.vertexAttribPointer(M,C,N,B,F,D)}function v(M,C,N,B){x();let F=B.attributes,D=N.getAttributes(),U=C.defaultAttributeValues;for(let G in D){let V=D[G];if(V.location>=0){let K=F[G];if(K===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let nt=K.normalized,lt=K.itemSize,pt=t.get(K);if(pt===void 0)continue;let Ft=pt.buffer,X=pt.type,st=pt.bytesPerElement,xt=X===i.INT||X===i.UNSIGNED_INT||K.gpuType===Gh;if(K.isInterleavedBufferAttribute){let ot=K.data,Rt=ot.stride,Ot=K.offset;if(ot.isInstancedInterleavedBuffer){for(let Nt=0;Nt<V.locationSize;Nt++)m(V.location+Nt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<V.locationSize;Nt++)g(V.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Nt=0;Nt<V.locationSize;Nt++)_(V.location+Nt,lt/V.locationSize,X,nt,Rt*st,(Ot+lt/V.locationSize*Nt)*st,xt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)m(V.location+ot,K.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<V.locationSize;ot++)g(V.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let ot=0;ot<V.locationSize;ot++)_(V.location+ot,lt/V.locationSize,X,nt,lt*st,lt/V.locationSize*ot*st,xt)}}else if(U!==void 0){let nt=U[G];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}y()}function w(){A();for(let M in n){let C=n[M];for(let N in C){let B=C[N];for(let F in B)h(B[F].object),delete B[F];delete C[N]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let N in C){let B=C[N];for(let F in B)h(B[F].object),delete B[F];delete C[N]}delete n[M.id]}function T(M){for(let C in n){let N=n[C];if(N[M.id]===void 0)continue;let B=N[M.id];for(let F in B)h(B[F].object),delete B[F];delete N[M.id]}}function A(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function ax(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ii&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function lx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ai,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=h(p,f,_,d);for(let w=0;w!==_;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function cx(i){let t=new WeakMap;function e(a,o){return o===wc?a.mapping=lr:o===Ec&&(a.mapping=cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===wc||o===Ec)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var dr=class extends _o{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,Ef=[.125,.215,.35,.446,.526,.582],ms=20,ec=new dr,Tf=new Dt,nc=null,ic=0,sc=0,rc=!1,fs=(1+Math.sqrt(5))/2,Qs=1/fs,Af=[new I(-fs,Qs,0),new I(fs,Qs,0),new I(-Qs,0,fs),new I(Qs,0,fs),new I(0,fs,-Qs),new I(0,fs,Qs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,Ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:In,format:zn,colorSpace:xr,depthBuffer:!1},s=Rf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=ux(r,t,e)}return s}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,n,s){let o=new un(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Tf),h.toneMapping=Yi,h.autoClear=!1;let d=new Pn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),p=new qt(new Li,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Tf),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;Ya(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ya(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Af[(s-r-1)%Af.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ms-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ms;g>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ms}`);let m=[],y=0;for(let T=0;T<ms;++T){let A=T/x,S=Math.exp(-A*A/2);m.push(S),T===0?y+=S:T<g&&(y+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let v=this._sizeLods[s],w=3*v*(s>_-er?s-_+er:0),b=4*(this._cubeSize-v);Ya(e,w,b,3*v,2*v),l.setRenderTarget(e),l.render(u,ec)}};function hx(i){let t=[],e=[],n=[],s=i,r=i-er+1+Ef.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-er?l=Ef[a-i+er-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),_=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,A=b>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(S,x*p*b),_.set(f,g*p*b);let M=[b,b,b,b,b,b];v.set(M,m*p*b)}let w=new oe;w.setAttribute("position",new qe(y,x)),w.setAttribute("uv",new qe(_,g)),w.setAttribute("faceIndex",new qe(v,m)),t.push(w),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rf(i,t,e){let n=new en(i,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ux(i,t,e){let n=new Float32Array(ms),s=new I(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Cf(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Pf(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function fx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===wc||l===Ec,h=l===lr||l===cr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new pr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new pr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],b=y[_+1],T=y[_+2];f.push(w,b,b,T,T,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,b=_+1,T=_+2;f.push(w,b,b,T,T,w)}}else return;let g=new(Cd(f)?xo:go)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function mx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*u),T=new po(b,v,w,u);T.type=ei,T.needsUpdate=!0;let A=_*4;for(let M=0;M<u;M++){let C=g[M],N=m[M],B=y[M],F=v*w*4*M;for(let D=0;D<C.count;D++){let U=D*A;d===!0&&(s.fromBufferAttribute(C,D),b[F+U+0]=s.x,b[F+U+1]=s.y,b[F+U+2]=s.z,b[F+U+3]=0),p===!0&&(s.fromBufferAttribute(N,D),b[F+U+4]=s.x,b[F+U+5]=s.y,b[F+U+6]=s.z,b[F+U+7]=0),x===!0&&(s.fromBufferAttribute(B,D),b[F+U+8]=s.x,b[F+U+9]=s.y,b[F+U+10]=s.z,b[F+U+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new tt(v,w)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _x(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var vo=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,h=sr){if(h!==sr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=xs),n===void 0&&h===ur&&(n=hr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kd=new Ze,If=new vo(1,1),Dd=new po,Ud=new ih,Nd=new yo,Lf=[],kf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yo(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),je(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),je(e,n)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),je(e,n)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(If.compareFunction=Rd,r=If):r=kd,e.setTexture2D(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nd,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dd,s)}function Fx(i){switch(i){case 5126:return yx;case 35664:return vx;case 35665:return Mx;case 35666:return bx;case 35674:return Sx;case 35675:return wx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Bx}}function Ox(i,t){i.uniform1fv(this.addr,t)}function zx(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function Hx(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wx(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xx(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function Kx(i,t){i.uniform3iv(this.addr,t)}function jx(i,t){i.uniform4iv(this.addr,t)}function $x(i,t){i.uniform1uiv(this.addr,t)}function Jx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function t2(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||kd,r[a])}function e2(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ud,r[a])}function n2(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nd,r[a])}function i2(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dd,r[a])}function s2(i){switch(i){case 5126:return Ox;case 35664:return zx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Kx;case 35669:case 35673:return jx;case 5125:return $x;case 36294:return Jx;case 36295:return Zx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s2(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function Bf(i,t){i.seq.push(t),i.map[t.id]=t}function r2(i,t,e){let n=i.name,s=n.length;for(ac.lastIndex=0;;){let r=ac.exec(n),a=ac.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bf(e,c===void 0?new ah(o,i,t):new oh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lh(o),Bf(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);r2(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a2=37297,o2=0;function l2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Of=new Wt;function c2(i){ie._getMatrix(Of,ie.workingColorSpace,i);let t=`mat3( ${Of.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case qo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+l2(i.getShaderSource(t),a)}else return s}function h2(i,t){let e=c2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u2(i,t){let e;switch(t){case Fh:e="Linear";break;case Oh:e="Reinhard";break;case zh:e="Cineon";break;case ua:e="ACESFilmic";break;case Hh:e="AgX";break;case Vh:e="Neutral";break;case V0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new I;function f2(){ie.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function p2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(g2,_2)}var x2=new Map;function _2(i,t){let e=te[t];if(e===void 0){let n=x2.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(y2,v2)}function v2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===md?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function b2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function w2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case z0:t="ENVMAP_BLENDING_MIX";break;case H0:t="ENVMAP_BLENDING_ADD";break}return t}function E2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function T2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M2(e),c=b2(e),h=S2(e),u=w2(e),f=E2(e),d=d2(e),p=p2(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(jr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(g=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?te.tonemapping_pars_fragment:"",e.toneMapping!==Yi?u2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,h2("linearToOutputTexel",e.outputColorSpace),f2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=ch(a),a=Hf(a,e),a=Vf(a,e),o=ch(o),o=Hf(o,e),o=Vf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+a,v=y+m+o,w=Ff(s,s.VERTEX_SHADER,_),b=Ff(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(w).trim(),F=s.getShaderInfoLog(b).trim(),D=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{let G=zf(s,w,"vertex"),V=zf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+G+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||F==="")&&(U=!1);U&&(C.diagnostics={runnable:D,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:F,prefix:m}})}s.deleteShader(w),s.deleteShader(b),A=new ar(s,x),S=m2(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,a2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var A2=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=A2++,this.code=t,this.usedTimes=0}};function R2(i,t,e,n,s,r,a){let o=new mo,l=new hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,N,B){let F=N.fog,D=B.geometry,U=S.isMeshStandardMaterial?N.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),V=G&&G.mapping===Xo?G.image.height:null,K=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,lt=nt!==void 0?nt.length:0,pt=0;D.morphAttributes.position!==void 0&&(pt=1),D.morphAttributes.normal!==void 0&&(pt=2),D.morphAttributes.color!==void 0&&(pt=3);let Ft,X,st,xt;if(K){let me=ci[K];Ft=me.vertexShader,X=me.fragmentShader}else Ft=S.vertexShader,X=S.fragmentShader,l.update(S),st=l.getVertexShaderID(S),xt=l.getFragmentShaderID(S);let ot=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ot=B.isInstancedMesh===!0,Nt=B.isBatchedMesh===!0,Bt=!!S.map,J=!!S.matcap,rt=!!G,k=!!S.aoMap,wt=!!S.lightMap,at=!!S.bumpMap,St=!!S.normalMap,ut=!!S.displacementMap,Ht=!!S.emissiveMap,Mt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,W=S.clearcoat>0,Z=S.dispersion>0,it=S.iridescence>0,Q=S.sheen>0,Ct=S.transmission>0,mt=E&&!!S.anisotropyMap,bt=W&&!!S.clearcoatMap,ee=W&&!!S.clearcoatNormalMap,ct=W&&!!S.clearcoatRoughnessMap,Tt=it&&!!S.iridescenceMap,Vt=it&&!!S.iridescenceThicknessMap,Xt=Q&&!!S.sheenColorMap,At=Q&&!!S.sheenRoughnessMap,se=!!S.specularMap,Qt=!!S.specularColorMap,ve=!!S.specularIntensityMap,O=Ct&&!!S.transmissionMap,gt=Ct&&!!S.thicknessMap,j=!!S.gradientMap,et=!!S.alphaMap,vt=S.alphaTest>0,_t=!!S.alphaHash,$t=!!S.extensions,Ne=Yi;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let ln={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Ft,fragmentShader:X,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&B._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&B.instanceColor!==null,instancingMorph:Ot&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:xr,alphaToCoverage:!!S.alphaToCoverage,map:Bt,matcap:J,envMap:rt,envMapMode:rt&&G.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:wt,bumpMap:at,normalMap:St,displacementMap:f&&ut,emissiveMap:Ht,normalMapObjectSpace:St&&S.normalMapType===Y0,normalMapTangentSpace:St&&S.normalMapType===Ad,metalnessMap:Mt,roughnessMap:P,anisotropy:E,anisotropyMap:mt,clearcoat:W,clearcoatMap:bt,clearcoatNormalMap:ee,clearcoatRoughnessMap:ct,dispersion:Z,iridescence:it,iridescenceMap:Tt,iridescenceThicknessMap:Vt,sheen:Q,sheenColorMap:Xt,sheenRoughnessMap:At,specularMap:se,specularColorMap:Qt,specularIntensityMap:ve,transmission:Ct,transmissionMap:O,thicknessMap:gt,gradientMap:j,opaque:S.transparent===!1&&S.blending===ir&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:_t,combine:S.combine,mapUv:Bt&&x(S.map.channel),aoMapUv:k&&x(S.aoMap.channel),lightMapUv:wt&&x(S.lightMap.channel),bumpMapUv:at&&x(S.bumpMap.channel),normalMapUv:St&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:Ht&&x(S.emissiveMap.channel),metalnessMapUv:Mt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:mt&&x(S.anisotropyMap.channel),clearcoatMapUv:bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:se&&x(S.specularMap.channel),specularColorMapUv:Qt&&x(S.specularColorMap.channel),specularIntensityMapUv:ve&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:gt&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(St||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(Bt||et),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Bt&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:Ht&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===Ve,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let M=p[S.type],C;if(M){let N=ci[M];C=Ji.clone(N.uniforms)}else C=S.uniforms;return C}function w(S,M){let C;for(let N=0,B=h.length;N<B;N++){let F=h[N];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new T2(i,M,S,r),h.push(C)),C}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:A}}function C2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,x,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,f,d,p,x,g){let m=a(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=a(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||P2),n.length>1&&n.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function I2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qf,i.set(n,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function L2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Dt};break;case"SpotLight":e={position:new I,direction:new I,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function k2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D2=0;function U2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N2(i){let t=new L2,e=k2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Gt,a=new Gt;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,b=0,T=0;c.sort(U2);for(let S=0,M=c.length;S<M;S++){let C=c[S],N=C.color,B=C.intensity,F=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],B);T++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,V=e.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=U,d++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(N).multiplyScalar(B),U.distance=F,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[x]=U;let G=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,G.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=G.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=D,v++}x++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(N).multiplyScalar(B),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=U,g++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let G=C.shadow,V=e.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=U,p++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(B),U.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[m]=U,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==w||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=w,A.numLightProbes=T,n.version=D2++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Yf(i){let t=new N2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function B2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(i),t.set(s,[o])):r>=a.length?(o=new Yf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fh=class extends ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dh=class extends ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`;function z2(i,t,e){let n=new ea,s=new tt,r=new tt,a=new ce,o=new fh({depthPacking:q0}),l=new dh,c={},h=e.maxTextureSize,u={[fi]:Ve,[Ve]:fi,[Mn]:Mn},f=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:F2,fragmentShader:O2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let m=this.type;this.render=function(b,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(hi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==Ti&&this.type===Ti,F=m===Ti&&this.type!==Ti;for(let D=0,U=b.length;D<U;D++){let G=b[D],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();if(s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y)),V.map===null||B===!0||F===!0){let lt=this.type!==Ti?{minFilter:Cn,magFilter:Cn}:{};V.map!==null&&V.map.dispose(),V.map=new en(s.x,s.y,lt),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let nt=V.getViewportCount();for(let lt=0;lt<nt;lt++){let pt=V.getViewport(lt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),N.viewport(a),V.updateMatrices(G,lt),n=V.getFrustum(),v(T,A,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Ti&&y(V,A),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function y(b,T){let A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new en(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,A,d,x,null)}function _(b,T,A,S){let M=null,C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=M.uuid,B=T.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let D=F[B];D===void 0&&(D=M.clone(),F[B]=D,T.addEventListener("dispose",w)),M=D}if(M.visible=T.visible,M.wireframe=T.wireframe,S===Ti?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=A}return M}function v(b,T,A,S,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Ti)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let B=t.update(b),F=b.material;if(Array.isArray(F)){let D=B.groups;for(let U=0,G=D.length;U<G;U++){let V=D[U],K=F[V.materialIndex];if(K&&K.visible){let nt=_(b,K,S,M);b.onBeforeShadow(i,b,T,A,B,nt,V),i.renderBufferDirect(A,null,B,nt,b,V),b.onAfterShadow(i,b,T,A,B,nt,V)}}}else if(F.visible){let D=_(b,F,S,M);b.onBeforeShadow(i,b,T,A,B,D,null),i.renderBufferDirect(A,null,B,D,b,null),b.onAfterShadow(i,b,T,A,B,D,null)}}let N=b.children;for(let B=0,F=N.length;B<F;B++)v(N[B],T,A,S,M)}function w(b){b.target.removeEventListener("dispose",w);for(let A in c){let S=c[A],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var H2={[xc]:_c,[yc]:bc,[vc]:Sc,[or]:Mc,[_c]:xc,[bc]:yc,[Sc]:vc,[Mc]:or};function V2(i,t){function e(){let O=!1,gt=new ce,j=null,et=new ce(0,0,0,0);return{setMask:function(vt){j!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),j=vt)},setLocked:function(vt){O=vt},setClear:function(vt,_t,$t,Ne,ln){ln===!0&&(vt*=Ne,_t*=Ne,$t*=Ne),gt.set(vt,_t,$t,Ne),et.equals(gt)===!1&&(i.clearColor(vt,_t,$t,Ne),et.copy(gt))},reset:function(){O=!1,j=null,et.set(-1,0,0,0)}}}function n(){let O=!1,gt=!1,j=null,et=null,vt=null;return{setReversed:function(_t){if(gt!==_t){let $t=t.get("EXT_clip_control");gt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Ne=vt;vt=null,this.setClear(Ne)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?ot(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(_t){j!==_t&&!O&&(i.depthMask(_t),j=_t)},setFunc:function(_t){if(gt&&(_t=H2[_t]),et!==_t){switch(_t){case xc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=_t}},setLocked:function(_t){O=_t},setClear:function(_t){vt!==_t&&(gt&&(_t=1-_t),i.clearDepth(_t),vt=_t)},reset:function(){O=!1,j=null,et=null,vt=null,gt=!1}}}function s(){let O=!1,gt=null,j=null,et=null,vt=null,_t=null,$t=null,Ne=null,ln=null;return{setTest:function(me){O||(me?ot(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(me){gt!==me&&!O&&(i.stencilMask(me),gt=me)},setFunc:function(me,$n,yi){(j!==me||et!==$n||vt!==yi)&&(i.stencilFunc(me,$n,yi),j=me,et=$n,vt=yi)},setOp:function(me,$n,yi){(_t!==me||$t!==$n||Ne!==yi)&&(i.stencilOp(me,$n,yi),_t=me,$t=$n,Ne=yi)},setLocked:function(me){O=me},setClear:function(me){ln!==me&&(i.clearStencil(me),ln=me)},reset:function(){O=!1,gt=null,j=null,et=null,vt=null,_t=null,$t=null,Ne=null,ln=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,b=null,T=new Dt(0,0,0),A=0,S=!1,M=null,C=null,N=null,B=null,F=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=G>=2);let K=null,nt={},lt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Ft=new ce().fromArray(lt),X=new ce().fromArray(pt);function st(O,gt,j,et){let vt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(O,_t),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<j;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(gt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return _t}let xt={};xt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(or),at(!1),St(Ku),ot(i.CULL_FACE),k(hi);function ot(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Rt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ot(O,gt){return u[O]!==gt?(i.bindFramebuffer(O,gt),u[O]=gt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Nt(O,gt){let j=d,et=!1;if(O){j=f.get(gt),j===void 0&&(j=[],f.set(gt,j));let vt=O.textures;if(j.length!==vt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,$t=vt.length;_t<$t;_t++)j[_t]=i.COLOR_ATTACHMENT0+_t;j.length=vt.length,et=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,et=!0);et&&i.drawBuffers(j)}function Bt(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let J={[ds]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[w0]:i.FUNC_REVERSE_SUBTRACT};J[E0]=i.MIN,J[T0]=i.MAX;let rt={[A0]:i.ZERO,[R0]:i.ONE,[C0]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[U0]:i.SRC_ALPHA_SATURATE,[k0]:i.DST_COLOR,[I0]:i.DST_ALPHA,[P0]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[D0]:i.ONE_MINUS_DST_COLOR,[L0]:i.ONE_MINUS_DST_ALPHA,[N0]:i.CONSTANT_COLOR,[B0]:i.ONE_MINUS_CONSTANT_COLOR,[F0]:i.CONSTANT_ALPHA,[O0]:i.ONE_MINUS_CONSTANT_ALPHA};function k(O,gt,j,et,vt,_t,$t,Ne,ln,me){if(O===hi){x===!0&&(Rt(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),O!==b0){if(O!==g||me!==S){if((m!==ds||v!==ds)&&(i.blendEquation(i.FUNC_ADD),m=ds,v=ds),me)switch(O){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,w=null,b=null,T.set(0,0,0),A=0,g=O,S=me}return}vt=vt||gt,_t=_t||j,$t=$t||et,(gt!==m||vt!==v)&&(i.blendEquationSeparate(J[gt],J[vt]),m=gt,v=vt),(j!==y||et!==_||_t!==w||$t!==b)&&(i.blendFuncSeparate(rt[j],rt[et],rt[_t],rt[$t]),y=j,_=et,w=_t,b=$t),(Ne.equals(T)===!1||ln!==A)&&(i.blendColor(Ne.r,Ne.g,Ne.b,ln),T.copy(Ne),A=ln),g=O,S=!1}function wt(O,gt){O.side===Mn?Rt(i.CULL_FACE):ot(i.CULL_FACE);let j=O.side===Ve;gt&&(j=!j),at(j),O.blending===ir&&O.transparent===!1?k(hi):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let et=O.stencilWrite;o.setTest(et),et&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function St(O){O!==v0?(ot(i.CULL_FACE),O!==C&&(O===Ku?i.cullFace(i.BACK):O===M0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),C=O}function ut(O){O!==N&&(U&&i.lineWidth(O),N=O)}function Ht(O,gt,j){O?(ot(i.POLYGON_OFFSET_FILL),(B!==gt||F!==j)&&(i.polygonOffset(gt,j),B=gt,F=j)):Rt(i.POLYGON_OFFSET_FILL)}function Mt(O){O?ot(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+D-1),K!==O&&(i.activeTexture(O),K=O)}function E(O,gt,j){j===void 0&&(K===null?j=i.TEXTURE0+D-1:j=K);let et=nt[j];et===void 0&&(et={type:void 0,texture:void 0},nt[j]=et),(et.type!==O||et.texture!==gt)&&(K!==j&&(i.activeTexture(j),K=j),i.bindTexture(O,gt||xt[O]),et.type=O,et.texture=gt)}function W(){let O=nt[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(O){Ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ft.copy(O))}function At(O){X.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function se(O,gt){let j=c.get(gt);j===void 0&&(j=new WeakMap,c.set(gt,j));let et=j.get(O);et===void 0&&(et=i.getUniformBlockIndex(gt,O.name),j.set(O,et))}function Qt(O,gt){let et=c.get(gt).get(O);l.get(gt)!==et&&(i.uniformBlockBinding(gt,et,O.__bindingPointIndex),l.set(gt,et))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,nt={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,b=null,T=new Dt(0,0,0),A=0,S=!1,M=null,C=null,N=null,B=null,F=null,Ft.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Rt,bindFramebuffer:Ot,drawBuffers:Nt,useProgram:Bt,setBlending:k,setMaterial:wt,setFlipSided:at,setCullFace:St,setLineWidth:ut,setPolygonOffset:Ht,setScissorTest:Mt,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:Z,compressedTexImage3D:it,texImage2D:Tt,texImage3D:Vt,updateUBOMapping:se,uniformBlockBinding:Qt,texStorage2D:ee,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:Xt,viewport:At,reset:ve}}function Kf(i,t,e,n){let s=G2(n);switch(e){case Md:return i*t;case Sd:return i*t;case wd:return i*t*2;case ws:return i*t/s.components*s.byteLength;case qh:return i*t/s.components*s.byteLength;case Ed:return i*t*2/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case bd:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Kh:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Pc:return Math.max(i,16)*Math.max(t,8)/4;case Ac:case Cc:return Math.max(i,8)*Math.max(t,8)/2;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case Kc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Td:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G2(i){switch(i){case Ii:case _d:return{byteLength:1,components:1};case Qr:case yd:case In:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case xs:case Gh:case ei:return{byteLength:4,components:1};case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return d?new OffscreenCanvas(P,E):uo("canvas")}function x(P,E,W){let Z=1,it=Mt(P);if((it.width>W||it.height>W)&&(Z=W/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(Z*it.width),Ct=Math.floor(Z*it.height);u===void 0&&(u=p(Q,Ct));let mt=E?p(Q,Ct):u;return mt.width=Q,mt.height=Ct,mt.getContext("2d").drawImage(P,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Ct+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,W,Z,it=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),E===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){let Ct=it?qo:ie.getTransfer(Z);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Ct===de?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(P,E){let W;return P?E===null||E===xs||E===hr?W=i.DEPTH24_STENCIL8:E===ei?W=i.DEPTH32F_STENCIL8:E===Qr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xs||E===hr?W=i.DEPTH_COMPONENT24:E===ei?W=i.DEPTH_COMPONENT32F:E===Qr&&(W=i.DEPTH_COMPONENT16),W}function w(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){let E=P.target;E.removeEventListener("dispose",b),A(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),M(E)}function A(P){let E=n.get(P);if(E.__webglInit===void 0)return;let W=P.source,Z=f.get(W);if(Z){let it=Z[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(P),Object.keys(Z).length===0&&f.delete(W)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let W=P.source,Z=f.get(W);delete Z[E.__cacheKey],a.memory.textures--}function M(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let it=0;it<E.__webglFramebuffer[Z].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[Z][it]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=P.textures;for(let Z=0,it=W.length;Z<it;Z++){let Q=n.get(W[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(W[Z])}n.remove(P)}let C=0;function N(){C=0}function B(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function F(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function D(P,E){let W=n.get(P);if(P.isVideoTexture&&ut(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,P,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function U(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){X(W,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function G(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){X(W,P,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function V(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){st(W,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let K={[di]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Tc]:i.MIRRORED_REPEAT},nt={[Cn]:i.NEAREST,[W0]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},lt={[K0]:i.NEVER,[tm]:i.ALWAYS,[j0]:i.LESS,[Rd]:i.LEQUAL,[$0]:i.EQUAL,[Q0]:i.GEQUAL,[J0]:i.GREATER,[Z0]:i.NOTEQUAL};function pt(P,E){if(E.type===ei&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===Il||E.magFilter===Ra||E.magFilter===gs||E.minFilter===bn||E.minFilter===Il||E.minFilter===Ra||E.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,nt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==Ra&&E.minFilter!==gs||E.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ft(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));let Z=E.source,it=f.get(Z);it===void 0&&(it={},f.set(Z,it));let Q=F(E);if(Q!==P.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[Q].usedTimes++;let Ct=it[P.__cacheKey];Ct!==void 0&&(it[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(E)),P.__cacheKey=Q,P.__webglTexture=it[Q].texture}return W}function X(P,E,W){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let it=Ft(P,E),Q=E.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+W);let Ct=n.get(Q);if(Q.version!==Ct.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let mt=ie.getPrimaries(ie.workingColorSpace),bt=E.colorSpace===qi?null:ie.getPrimaries(E.colorSpace),ee=E.colorSpace===qi||mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ct=x(E.image,!1,s.maxTextureSize);ct=Ht(E,ct);let Tt=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type),Xt=_(E.internalFormat,Tt,Vt,E.colorSpace,E.isVideoTexture);pt(Z,E);let At,se=E.mipmaps,Qt=E.isVideoTexture!==!0,ve=Ct.__version===void 0||it===!0,O=Q.dataReady,gt=w(E,ct);if(E.isDepthTexture)Xt=v(E.format===ur,E.type),ve&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Xt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ct.width,ct.height,0,Tt,Vt,null));else if(E.isDataTexture)if(se.length>0){Qt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,Xt,se[0].width,se[0].height);for(let j=0,et=se.length;j<et;j++)At=se[j],Qt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,Tt,Vt,At.data):e.texImage2D(i.TEXTURE_2D,j,Xt,At.width,At.height,0,Tt,Vt,At.data);E.generateMipmaps=!1}else Qt?(ve&&e.texStorage2D(i.TEXTURE_2D,gt,Xt,ct.width,ct.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,Vt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ct.width,ct.height,0,Tt,Vt,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Xt,se[0].width,se[0].height,ct.depth);for(let j=0,et=se.length;j<et;j++)if(At=se[j],E.format!==zn)if(Tt!==null)if(Qt){if(O)if(E.layerUpdates.size>0){let vt=Kf(At.width,At.height,E.format,E.type);for(let _t of E.layerUpdates){let $t=At.data.subarray(_t*vt/At.data.BYTES_PER_ELEMENT,(_t+1)*vt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,_t,At.width,At.height,1,Tt,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,ct.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Xt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,ct.depth,Tt,Vt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Xt,At.width,At.height,ct.depth,0,Tt,Vt,At.data)}else{Qt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,Xt,se[0].width,se[0].height);for(let j=0,et=se.length;j<et;j++)At=se[j],E.format!==zn?Tt!==null?Qt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Xt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,Tt,Vt,At.data):e.texImage2D(i.TEXTURE_2D,j,Xt,At.width,At.height,0,Tt,Vt,At.data)}else if(E.isDataArrayTexture)if(Qt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Xt,ct.width,ct.height,ct.depth),O)if(E.layerUpdates.size>0){let j=Kf(ct.width,ct.height,E.format,E.type);for(let et of E.layerUpdates){let vt=ct.data.subarray(et*j/ct.data.BYTES_PER_ELEMENT,(et+1)*j/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,Tt,Vt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Vt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ct.width,ct.height,ct.depth,0,Tt,Vt,ct.data);else if(E.isData3DTexture)Qt?(ve&&e.texStorage3D(i.TEXTURE_3D,gt,Xt,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Vt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ct.width,ct.height,ct.depth,0,Tt,Vt,ct.data);else if(E.isFramebufferTexture){if(ve)if(Qt)e.texStorage2D(i.TEXTURE_2D,gt,Xt,ct.width,ct.height);else{let j=ct.width,et=ct.height;for(let vt=0;vt<gt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Xt,j,et,0,Tt,Vt,null),j>>=1,et>>=1}}else if(se.length>0){if(Qt&&ve){let j=Mt(se[0]);e.texStorage2D(i.TEXTURE_2D,gt,Xt,j.width,j.height)}for(let j=0,et=se.length;j<et;j++)At=se[j],Qt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Tt,Vt,At):e.texImage2D(i.TEXTURE_2D,j,Xt,Tt,Vt,At);E.generateMipmaps=!1}else if(Qt){if(ve){let j=Mt(ct);e.texStorage2D(i.TEXTURE_2D,gt,Xt,j.width,j.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Vt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Tt,Vt,ct);g(E)&&m(Z),Ct.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function st(P,E,W){if(E.image.length!==6)return;let Z=Ft(P,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let Q=n.get(it);if(it.version!==Q.__version||Z===!0){e.activeTexture(i.TEXTURE0+W);let Ct=ie.getPrimaries(ie.workingColorSpace),mt=E.colorSpace===qi?null:ie.getPrimaries(E.colorSpace),bt=E.colorSpace===qi||Ct===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ee=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let et=0;et<6;et++)!ee&&!ct?Tt[et]=x(E.image[et],!0,s.maxCubemapSize):Tt[et]=ct?E.image[et].image:E.image[et],Tt[et]=Ht(E,Tt[et]);let Vt=Tt[0],Xt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),se=_(E.internalFormat,Xt,At,E.colorSpace),Qt=E.isVideoTexture!==!0,ve=Q.__version===void 0||Z===!0,O=it.dataReady,gt=w(E,Vt);pt(i.TEXTURE_CUBE_MAP,E);let j;if(ee){Qt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,se,Vt.width,Vt.height);for(let et=0;et<6;et++){j=Tt[et].mipmaps;for(let vt=0;vt<j.length;vt++){let _t=j[vt];E.format!==zn?Xt!==null?Qt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,_t.width,_t.height,Xt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,se,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,_t.width,_t.height,Xt,At,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,se,_t.width,_t.height,0,Xt,At,_t.data)}}}else{if(j=E.mipmaps,Qt&&ve){j.length>0&&gt++;let et=Mt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,se,et.width,et.height)}for(let et=0;et<6;et++)if(ct){Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt[et].width,Tt[et].height,Xt,At,Tt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,Tt[et].width,Tt[et].height,0,Xt,At,Tt[et].data);for(let vt=0;vt<j.length;vt++){let $t=j[vt].image[et].image;Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,$t.width,$t.height,Xt,At,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,se,$t.width,$t.height,0,Xt,At,$t.data)}}else{Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Xt,At,Tt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,Xt,At,Tt[et]);for(let vt=0;vt<j.length;vt++){let _t=j[vt];Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Xt,At,_t.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,se,Xt,At,_t.image[et])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),Q.__version=it.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,W,Z,it,Q){let Ct=r.convert(W.format,W.colorSpace),mt=r.convert(W.type),bt=_(W.internalFormat,Ct,mt,W.colorSpace),ee=n.get(E),ct=n.get(W);if(ct.__renderTarget=E,!ee.__hasExternalTextures){let Tt=Math.max(1,E.width>>Q),Vt=Math.max(1,E.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,bt,Tt,Vt,E.depth,0,Ct,mt,null):e.texImage2D(it,Q,bt,Tt,Vt,0,Ct,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,it,ct.__webglTexture,0,at(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,it,ct.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let Z=E.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,Q=v(E.stencilBuffer,it),Ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=at(E);St(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,P)}else{let Z=E.textures;for(let it=0;it<Z.length;it++){let Q=Z[it],Ct=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),bt=_(Q.internalFormat,Ct,mt,Q.colorSpace),ee=at(E);W&&St(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,bt,E.width,E.height):St(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,bt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,bt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),D(E.depthTexture,0);let it=Z.__webglTexture,Q=at(E);if(E.depthTexture.format===sr)St(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(E.depthTexture.format===ur)St(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(P){let E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=Z}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Rt(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),ot(E.__webglDepthbuffer[Z],P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ot(E.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(P,E,W){let Z=n.get(P);E!==void 0&&xt(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ot(P)}function Bt(P){let E=P.texture,W=n.get(P),Z=n.get(E);P.addEventListener("dispose",T);let it=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[mt]=[];for(let bt=0;bt<E.mipmaps.length;bt++)W.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else W.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)W.__webglFramebuffer[mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let mt=0,bt=it.length;mt<bt;mt++){let ee=n.get(it[mt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&St(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){let bt=it[mt];W.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[mt]);let ee=r.convert(bt.format,bt.colorSpace),ct=r.convert(bt.type),Tt=_(bt.internalFormat,ee,ct,bt.colorSpace,P.isXRRenderTarget===!0),Vt=at(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),pt(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)xt(W.__webglFramebuffer[mt][bt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else xt(W.__webglFramebuffer[mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,bt=it.length;mt<bt;mt++){let ee=it[mt],ct=n.get(ee);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),pt(i.TEXTURE_2D,ee),xt(W.__webglFramebuffer,P,ee,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),pt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)xt(W.__webglFramebuffer[bt],P,E,i.COLOR_ATTACHMENT0,mt,bt);else xt(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,mt,0);g(E)&&m(mt),e.unbindTexture()}P.depthBuffer&&Ot(P)}function J(P){let E=P.textures;for(let W=0,Z=E.length;W<Z;W++){let it=E[W];if(g(it)){let Q=y(P),Ct=n.get(it).__webglTexture;e.bindTexture(Q,Ct),m(Q),e.unbindTexture()}}}let rt=[],k=[];function wt(P){if(P.samples>0){if(St(P)===!1){let E=P.textures,W=P.width,Z=P.height,it=i.COLOR_BUFFER_BIT,Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(P),mt=E.length>1;if(mt)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let ee=n.get(E[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,W,Z,0,0,W,Z,it,i.NEAREST),l===!0&&(rt.length=0,k.length=0,rt.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(rt.push(Q),k.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let ee=n.get(E[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(P){return Math.min(s.maxSamples,P.samples)}function St(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ut(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ht(P,E){let W=P.colorSpace,Z=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==xr&&W!==qi&&(ie.getTransfer(W)===de?(Z!==zn||it!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Nt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function X2(i,t){function e(n,s=qi){let r,a=ie.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return i.BYTE;if(n===yd)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Gh)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Md)return i.ALPHA;if(n===bd)return i.RGB;if(n===zn)return i.RGBA;if(n===Sd)return i.LUMINANCE;if(n===wd)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===ws)return i.RED;if(n===qh)return i.RED_INTEGER;if(n===Ed)return i.RG;if(n===Yh)return i.RG_INTEGER;if(n===Kh)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Lc||n===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Lc)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Uc||n===Nc||n===Bc||n===Fc||n===Oc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===Kc||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Td||n===$c||n===Jc||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ph=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_e=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},q2={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:Y2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=new mh,g=e.getContextAttributes(),m=null,y=null,_=[],v=[],w=new tt,b=null,T=new un;T.viewport=new ce;let A=new un;A.viewport=new ce;let S=[T,A],M=new ph,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=_[X];return st===void 0&&(st=new $r,_[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=_[X];return st===void 0&&(st=new $r,_[X]=st),st.getGripSpace()},this.getHand=function(X){let st=_[X];return st===void 0&&(st=new $r,_[X]=st),st.getHandSpace()};function B(X){let st=v.indexOf(X.inputSource);if(st===-1)return;let xt=_[st];xt!==void 0&&(xt.update(X.inputSource,X.frame,c||a),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",D);for(let X=0;X<_.length;X++){let st=v[X];st!==null&&(v[X]=null,_[X].disconnect(st))}C=null,N=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new en(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,xt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?ur:sr,xt=g.stencil?hr:xs);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new en(f.textureWidth,f.textureHeight,{format:zn,type:Ii,depthTexture:new vo(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function D(X){for(let st=0;st<X.removed.length;st++){let xt=X.removed[st],ot=v.indexOf(xt);ot>=0&&(v[ot]=null,_[ot].disconnect(xt))}for(let st=0;st<X.added.length;st++){let xt=X.added[st],ot=v.indexOf(xt);if(ot===-1){for(let Ot=0;Ot<_.length;Ot++)if(Ot>=v.length){v.push(xt),ot=Ot;break}else if(v[Ot]===null){v[Ot]=xt,ot=Ot;break}if(ot===-1)break}let Rt=_[ot];Rt&&Rt.connect(xt)}}let U=new I,G=new I;function V(X,st,xt){U.setFromMatrixPosition(st.matrixWorld),G.setFromMatrixPosition(xt.matrixWorld);let ot=U.distanceTo(G),Rt=st.projectionMatrix.elements,Ot=xt.projectionMatrix.elements,Nt=Rt[14]/(Rt[10]-1),Bt=Rt[14]/(Rt[10]+1),J=(Rt[9]+1)/Rt[5],rt=(Rt[9]-1)/Rt[5],k=(Rt[8]-1)/Rt[0],wt=(Ot[8]+1)/Ot[0],at=Nt*k,St=Nt*wt,ut=ot/(-k+wt),Ht=ut*-k;if(st.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ht),X.translateZ(ut),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Rt[10]===-1)X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Mt=Nt+ut,P=Bt+ut,E=at-Ht,W=St+(ot-Ht),Z=J*Bt/P*Mt,it=rt*Bt/P*Mt;X.projectionMatrix.makePerspective(E,W,Z,it,Mt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let st=X.near,xt=X.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),M.near=A.near=T.near=st,M.far=A.far=T.far=xt,(C!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,N=M.far),T.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,M.layers.mask=T.layers.mask|A.layers.mask;let ot=X.parent,Rt=M.cameras;K(M,ot);for(let Ot=0;Ot<Rt.length;Ot++)K(Rt[Ot],ot);Rt.length===2?V(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),nt(X,M,ot)};function nt(X,st,xt){xt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=th*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let lt=null;function pt(X,st){if(h=st.getViewerPose(c||a),p=st,h!==null){let xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ot=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let Ot=0;Ot<xt.length;Ot++){let Nt=xt[Ot],Bt=null;if(d!==null)Bt=d.getViewport(Nt);else{let rt=u.getViewSubImage(f,Nt);Bt=rt.viewport,Ot===0&&(t.setRenderTargetTextures(y,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(y))}let J=S[Ot];J===void 0&&(J=new un,J.layers.enable(Ot),J.viewport=new ce,S[Ot]=J),J.matrix.fromArray(Nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ot===0&&(M.matrix.copy(J.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(J)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ot=u.getDepthInformation(xt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let xt=0;xt<_.length;xt++){let ot=v[xt],Rt=_[xt];ot!==null&&Rt!==void 0&&Rt.update(ot,st,c||a)}lt&&lt(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let Ft=new Ld;Ft.setAnimationLoop(pt),this.setAnimationLoop=function(X){lt=X},this.dispose=function(){}}},us=new Qe,j2=new Gt;function $2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Id(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ve&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ve&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,us.copy(v),us.x*=-1,us.y*=-1,us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),g.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(us)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J2(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),w=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,T=v.length;b<T;b++){let A=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,M=A.length;S<M;S++){let C=A[S];if(d(C,b,S,w)===!0){let N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],F=0;for(let D=0;D<B.length;D++){let U=B[D],G=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+F,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,w){let b=y.value,T=_+"_"+v;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{let A=w[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return w[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let T=0,A=_.length;T<A;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,C=S.length;M<C;M++){let N=S[M],B=Array.isArray(N.value)?N.value:[N.value];for(let F=0,D=B.length;F<D;F++){let U=B[F],G=x(U),V=v%w,K=V%G.boundary,nt=V+K;v+=K,nt!==0&&w-nt<G.storage&&(v+=w-nt),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=G.storage}}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Mo=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Yi,this.toneMappingExposure=1;let v=this,w=!1,b=0,T=0,A=null,S=-1,M=null,C=new ce,N=new ce,B=null,F=new Dt(0),D=0,U=e.width,G=e.height,V=1,K=null,nt=null,lt=new ce(0,0,U,G),pt=new ce(0,0,U,G),Ft=!1,X=new ea,st=!1,xt=!1,ot=new Gt,Rt=new Gt,Ot=new I,Nt=new ce,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function rt(){return A===null?V:1}let k=n;function wt(R,z){return e.getContext(R,z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nh}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),k===null){let z="webgl2";if(k=wt(z,R),k===null)throw wt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,St,ut,Ht,Mt,P,E,W,Z,it,Q,Ct,mt,bt,ee,ct,Tt,Vt,Xt,At,se,Qt,ve,O;function gt(){at=new dx(k),at.init(),Qt=new X2(k,at),St=new ox(k,at,t,Qt),ut=new V2(k,at),St.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ht=new gx(k),Mt=new C2,P=new W2(k,at,ut,Mt,St,Qt,Ht),E=new cx(v),W=new fx(v),Z=new Sm(k),ve=new rx(k,Z),it=new px(k,Z,Ht,ve),Q=new _x(k,it,Z,Ht),Xt=new xx(k,St,P),ct=new lx(Mt),Ct=new R2(v,E,W,at,St,ve,ct),mt=new $2(v,Mt),bt=new I2,ee=new B2(at),Vt=new sx(v,E,W,ut,Q,d,l),Tt=new z2(v,Q,St),O=new J2(k,Ht,St,ut),At=new ax(k,at,Ht),se=new mx(k,at,Ht),Ht.programs=Ct.programs,v.capabilities=St,v.extensions=at,v.properties=Mt,v.renderLists=bt,v.shadowMap=Tt,v.state=ut,v.info=Ht}gt();let j=new gh(v,k);this.xr=j,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(U,G,!1))},this.getSize=function(R){return R.set(U,G)},this.setSize=function(R,z,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,G=z,e.width=Math.floor(R*V),e.height=Math.floor(z*V),q===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(U*V,G*V).floor()},this.setDrawingBufferSize=function(R,z,q){U=R,G=z,V=q,e.width=Math.floor(R*q),e.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,z,q,Y){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,z,q,Y),ut.viewport(C.copy(lt).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,z,q,Y){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,z,q,Y),ut.scissor(N.copy(pt).multiplyScalar(V).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){ut.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,z=!0,q=!0){let Y=0;if(R){let H=!1;if(A!==null){let ht=A.texture.format;H=ht===Kh||ht===Yh||ht===qh}if(H){let ht=A.texture.type,yt=ht===Ii||ht===xs||ht===Qr||ht===hr||ht===Wh||ht===Xh,Pt=Vt.getClearColor(),It=Vt.getClearAlpha(),jt=Pt.r,Jt=Pt.g,Lt=Pt.b;yt?(p[0]=jt,p[1]=Jt,p[2]=Lt,p[3]=It,k.clearBufferuiv(k.COLOR,0,p)):(x[0]=jt,x[1]=Jt,x[2]=Lt,x[3]=It,k.clearBufferiv(k.COLOR,0,x))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),ee.dispose(),Mt.dispose(),E.dispose(),W.dispose(),Q.dispose(),ve.dispose(),O.dispose(),Ct.dispose(),j.dispose(),j.removeEventListener("sessionstart",zu),j.removeEventListener("sessionend",Hu),rs.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Ht.autoReset,z=Tt.enabled,q=Tt.autoUpdate,Y=Tt.needsUpdate,H=Tt.type;gt(),Ht.autoReset=R,Tt.enabled=z,Tt.autoUpdate=q,Tt.needsUpdate=Y,Tt.type=H}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){let z=R.target;z.removeEventListener("dispose",$t),Ne(z)}function Ne(R){ln(R),Mt.remove(R)}function ln(R){let z=Mt.get(R).programs;z!==void 0&&(z.forEach(function(q){Ct.releaseProgram(q)}),R.isShaderMaterial&&Ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,Y,H,ht){z===null&&(z=Bt);let yt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=x0(R,z,q,Y,H);ut.setMaterial(Y,yt);let It=q.index,jt=1;if(Y.wireframe===!0){if(It=it.getWireframeAttribute(q),It===void 0)return;jt=2}let Jt=q.drawRange,Lt=q.attributes.position,ae=Jt.start*jt,Me=(Jt.start+Jt.count)*jt;ht!==null&&(ae=Math.max(ae,ht.start*jt),Me=Math.min(Me,(ht.start+ht.count)*jt)),It!==null?(ae=Math.max(ae,0),Me=Math.min(Me,It.count)):Lt!=null&&(ae=Math.max(ae,0),Me=Math.min(Me,Lt.count));let Se=Me-ae;if(Se<0||Se===1/0)return;ve.setup(H,Y,Pt,q,It);let yn,ue=At;if(It!==null&&(yn=Z.get(It),ue=se,ue.setIndex(yn)),H.isMesh)Y.wireframe===!0?(ut.setLineWidth(Y.wireframeLinewidth*rt()),ue.setMode(k.LINES)):ue.setMode(k.TRIANGLES);else if(H.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),ut.setLineWidth(kt*rt()),H.isLineSegments?ue.setMode(k.LINES):H.isLineLoop?ue.setMode(k.LINE_LOOP):ue.setMode(k.LINE_STRIP)}else H.isPoints?ue.setMode(k.POINTS):H.isSprite&&ue.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let kt=H._multiDrawStarts,vi=H._multiDrawCounts,fe=H._multiDrawCount,Jn=It?Z.get(It).bytesPerElement:1,Os=Mt.get(Y).currentProgram.getUniforms();for(let Tn=0;Tn<fe;Tn++)Os.setValue(k,"_gl_DrawID",Tn),ue.render(kt[Tn]/Jn,vi[Tn])}else if(H.isInstancedMesh)ue.renderInstances(ae,Se,H.count);else if(q.isInstancedBufferGeometry){let kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,vi=Math.min(q.instanceCount,kt);ue.renderInstances(ae,Se,vi)}else ue.render(ae,Se)};function me(R,z,q){R.transparent===!0&&R.side===Mn&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,Aa(R,z,q),R.side=fi,R.needsUpdate=!0,Aa(R,z,q),R.side=Mn):Aa(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),m=ee.get(q),m.init(z),_.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let Y=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let Pt=ht[yt];me(Pt,q,H),Y.add(Pt)}else me(ht,q,H),Y.add(ht)}),_.pop(),m=null,Y},this.compileAsync=function(R,z,q=null){let Y=this.compile(R,z,q);return new Promise(H=>{function ht(){if(Y.forEach(function(yt){Mt.get(yt).currentProgram.isReady()&&Y.delete(yt)}),Y.size===0){H(R);return}setTimeout(ht,10)}at.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let $n=null;function yi(R){$n&&$n(R)}function zu(){rs.stop()}function Hu(){rs.start()}let rs=new Ld;rs.setAnimationLoop(yi),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(R){$n=R,j.setAnimationLoop(R),R===null?rs.stop():rs.start()},j.addEventListener("sessionstart",zu),j.addEventListener("sessionend",Hu),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,A),m=ee.get(R,_.length),m.init(z),_.push(m),Rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(Rt),xt=this.localClippingEnabled,st=ct.init(this.clippingPlanes,xt),g=bt.get(R,y.length),g.init(),y.push(g),j.enabled===!0&&j.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&Pl(ht,z,-1/0,v.sortObjects)}Pl(R,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(K,nt),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&Vt.addToRenderList(g,R),this.info.render.frame++,st===!0&&ct.beginShadows();let q=m.state.shadowsArray;Tt.render(q,R,z),st===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,H=g.transmissive;if(m.setupLights(),z.isArrayCamera){let ht=z.cameras;if(H.length>0)for(let yt=0,Pt=ht.length;yt<Pt;yt++){let It=ht[yt];Gu(Y,H,R,It)}J&&Vt.render(R);for(let yt=0,Pt=ht.length;yt<Pt;yt++){let It=ht[yt];Vu(g,R,It,It.viewport)}}else H.length>0&&Gu(Y,H,R,z),J&&Vt.render(R),Vu(g,R,z);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,z),ve.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],st===!0&&ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Pl(R,z,q,Y){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){Y&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);let yt=Q.update(R),Pt=R.material;Pt.visible&&g.push(R,yt,Pt,q,Nt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let yt=Q.update(R),Pt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Nt.copy(yt.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(Pt)){let It=yt.groups;for(let jt=0,Jt=It.length;jt<Jt;jt++){let Lt=It[jt],ae=Pt[Lt.materialIndex];ae&&ae.visible&&g.push(R,yt,ae,q,Nt.z,Lt)}}else Pt.visible&&g.push(R,yt,Pt,q,Nt.z,null)}}let ht=R.children;for(let yt=0,Pt=ht.length;yt<Pt;yt++)Pl(ht[yt],z,q,Y)}function Vu(R,z,q,Y){let H=R.opaque,ht=R.transmissive,yt=R.transparent;m.setupLightsView(q),st===!0&&ct.setGlobalState(v.clippingPlanes,q),Y&&ut.viewport(C.copy(Y)),H.length>0&&Ta(H,z,q),ht.length>0&&Ta(ht,z,q),yt.length>0&&Ta(yt,z,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Gu(R,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new en(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?In:Ii,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ht=m.state.transmissionRenderTarget[Y.id],yt=Y.viewport||C;ht.setSize(yt.z,yt.w);let Pt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(F),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),J&&Vt.render(q);let It=v.toneMapping;v.toneMapping=Yi;let jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),st===!0&&ct.setGlobalState(v.clippingPlanes,Y),Ta(R,q,Y),P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht),at.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Lt=0,ae=z.length;Lt<ae;Lt++){let Me=z[Lt],Se=Me.object,yn=Me.geometry,ue=Me.material,kt=Me.group;if(ue.side===Mn&&Se.layers.test(Y.layers)){let vi=ue.side;ue.side=Ve,ue.needsUpdate=!0,Wu(Se,q,Y,yn,ue,kt),ue.side=vi,ue.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht))}v.setRenderTarget(Pt),v.setClearColor(F,D),jt!==void 0&&(Y.viewport=jt),v.toneMapping=It}function Ta(R,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ht=R.length;H<ht;H++){let yt=R[H],Pt=yt.object,It=yt.geometry,jt=Y===null?yt.material:Y,Jt=yt.group;Pt.layers.test(q.layers)&&Wu(Pt,z,q,It,jt,Jt)}}function Wu(R,z,q,Y,H,ht){R.onBeforeRender(v,z,q,Y,H,ht),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,z,q,Y,R,ht),H.transparent===!0&&H.side===Mn&&H.forceSinglePass===!1?(H.side=Ve,H.needsUpdate=!0,v.renderBufferDirect(q,z,Y,H,R,ht),H.side=fi,H.needsUpdate=!0,v.renderBufferDirect(q,z,Y,H,R,ht),H.side=Mn):v.renderBufferDirect(q,z,Y,H,R,ht),R.onAfterRender(v,z,q,Y,H,ht)}function Aa(R,z,q){z.isScene!==!0&&(z=Bt);let Y=Mt.get(R),H=m.state.lights,ht=m.state.shadowsArray,yt=H.state.version,Pt=Ct.getParameters(R,H.state,ht,z,q),It=Ct.getProgramCacheKey(Pt),jt=Y.programs;Y.environment=R.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(R.isMeshStandardMaterial?W:E).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",$t),jt=new Map,Y.programs=jt);let Jt=jt.get(It);if(Jt!==void 0){if(Y.currentProgram===Jt&&Y.lightsStateVersion===yt)return qu(R,Pt),Jt}else Pt.uniforms=Ct.getUniforms(R),R.onBeforeCompile(Pt,v),Jt=Ct.acquireProgram(Pt,It),jt.set(It,Jt),Y.uniforms=Pt.uniforms;let Lt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),qu(R,Pt),Y.needsLights=y0(R),Y.lightsStateVersion=yt,Y.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.lightProbe.value=H.state.probe,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.directionalShadowMap.value=H.state.directionalShadowMap,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotShadowMap.value=H.state.spotShadowMap,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMap.value=H.state.pointShadowMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Jt,Y.uniformsList=null,Jt}function Xu(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=ar.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function qu(R,z){let q=Mt.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function x0(R,z,q,Y,H){z.isScene!==!0&&(z=Bt),P.resetTextureUnits();let ht=z.fog,yt=Y.isMeshStandardMaterial?z.environment:null,Pt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xr,It=(Y.isMeshStandardMaterial?W:E).get(Y.envMap||yt),jt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Jt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Lt=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,Se=Yi;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=v.toneMapping);let yn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=yn!==void 0?yn.length:0,kt=Mt.get(Y),vi=m.state.lights;if(st===!0&&(xt===!0||R!==M)){let Fn=R===M&&Y.id===S;ct.setState(Y,R,Fn)}let fe=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==vi.state.version||kt.outputColorSpace!==Pt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==It||Y.fog===!0&&kt.fog!==ht||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ct.numPlanes||kt.numIntersection!==ct.numIntersection)||kt.vertexAlphas!==jt||kt.vertexTangents!==Jt||kt.morphTargets!==Lt||kt.morphNormals!==ae||kt.morphColors!==Me||kt.toneMapping!==Se||kt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,kt.__version=Y.version);let Jn=kt.currentProgram;fe===!0&&(Jn=Aa(Y,z,H));let Os=!1,Tn=!1,Br=!1,we=Jn.getUniforms(),li=kt.uniforms;if(ut.useProgram(Jn.program)&&(Os=!0,Tn=!0,Br=!0),Y.id!==S&&(S=Y.id,Tn=!0),Os||M!==R){ut.buffers.depth.getReversed()?(ot.copy(R.projectionMatrix),sm(ot),rm(ot),we.setValue(k,"projectionMatrix",ot)):we.setValue(k,"projectionMatrix",R.projectionMatrix),we.setValue(k,"viewMatrix",R.matrixWorldInverse);let Fi=we.map.cameraPosition;Fi!==void 0&&Fi.setValue(k,Ot.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&we.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&we.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Tn=!0,Br=!0)}if(H.isSkinnedMesh){we.setOptional(k,H,"bindMatrix"),we.setOptional(k,H,"bindMatrixInverse");let Fn=H.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),we.setValue(k,"boneTexture",Fn.boneTexture,P))}H.isBatchedMesh&&(we.setOptional(k,H,"batchingTexture"),we.setValue(k,"batchingTexture",H._matricesTexture,P),we.setOptional(k,H,"batchingIdTexture"),we.setValue(k,"batchingIdTexture",H._indirectTexture,P),we.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&we.setValue(k,"batchingColorTexture",H._colorsTexture,P));let Fr=q.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&Xt.update(H,q,Jn),(Tn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,we.setValue(k,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(li.envMap.value=It,li.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(li.envMapIntensity.value=z.environmentIntensity),Tn&&(we.setValue(k,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&_0(li,Br),ht&&Y.fog===!0&&mt.refreshFogUniforms(li,ht),mt.refreshMaterialUniforms(li,Y,V,G,m.state.transmissionRenderTarget[R.id]),ar.upload(k,Xu(kt),li,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ar.upload(k,Xu(kt),li,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&we.setValue(k,"center",H.center),we.setValue(k,"modelViewMatrix",H.modelViewMatrix),we.setValue(k,"normalMatrix",H.normalMatrix),we.setValue(k,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Fn=Y.uniformsGroups;for(let Fi=0,Oi=Fn.length;Fi<Oi;Fi++){let Yu=Fn[Fi];O.update(Yu,Jn),O.bind(Yu,Jn)}}return Jn}function _0(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function y0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,z,q){Mt.get(R.texture).__webglTexture=z,Mt.get(R.depthTexture).__webglTexture=q;let Y=Mt.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){let q=Mt.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){A=R,b=z,T=q;let Y=!0,H=null,ht=!1,yt=!1;if(R){let It=Mt.get(R);if(It.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(It.__hasExternalTextures)P.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Lt=R.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(R.width!==Lt.image.width||R.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(yt=!0);let Jt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?H=Jt[z][q]:H=Jt[z],ht=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?H=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?H=Jt[q]:H=Jt,C.copy(R.viewport),N.copy(R.scissor),B=R.scissorTest}else C.copy(lt).multiplyScalar(V).floor(),N.copy(pt).multiplyScalar(V).floor(),B=Ft;if(ut.bindFramebuffer(k.FRAMEBUFFER,H)&&Y&&ut.drawBuffers(R,H),ut.viewport(C),ut.scissor(N),ut.setScissorTest(B),ht){let It=Mt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,q)}else if(yt){let It=Mt.get(R.texture),jt=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,q||0,jt)}S=-1},this.readRenderTargetPixels=function(R,z,q,Y,H,ht,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){ut.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let It=R.texture,jt=It.format,Jt=It.type;if(!St.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Y&&q>=0&&q<=R.height-H&&k.readPixels(z,q,Y,H,Qt.convert(jt),Qt.convert(Jt),ht)}finally{let It=A!==null?Mt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,Y,H,ht,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){let It=R.texture,jt=It.format,Jt=It.type;if(!St.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-Y&&q>=0&&q<=R.height-H){ut.bindFramebuffer(k.FRAMEBUFFER,Pt);let Lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(z,q,Y,H,Qt.convert(jt),Qt.convert(Jt),0);let ae=A!==null?Mt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(k.FRAMEBUFFER,ae);let Me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await im(k,Me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.deleteBuffer(Lt),k.deleteSync(Me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,q=0){R.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);let Y=Math.pow(2,-q),H=Math.floor(R.image.width*Y),ht=Math.floor(R.image.height*Y),yt=z!==null?z.x:0,Pt=z!==null?z.y:0;P.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,yt,Pt,H,ht),ut.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,Y=null,H=0){R.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],z=arguments[2],H=arguments[3]||0,q=null);let ht,yt,Pt,It,jt,Jt,Lt,ae,Me,Se=R.isCompressedTexture?R.mipmaps[H]:R.image;q!==null?(ht=q.max.x-q.min.x,yt=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,jt=q.min.y,Jt=q.isBox3?q.min.z:0):(ht=Se.width,yt=Se.height,Pt=Se.depth||1,It=0,jt=0,Jt=0),Y!==null?(Lt=Y.x,ae=Y.y,Me=Y.z):(Lt=0,ae=0,Me=0);let yn=Qt.convert(z.format),ue=Qt.convert(z.type),kt;z.isData3DTexture?(P.setTexture3D(z,0),kt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),kt=k.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),kt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let vi=k.getParameter(k.UNPACK_ROW_LENGTH),fe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Jn=k.getParameter(k.UNPACK_SKIP_PIXELS),Os=k.getParameter(k.UNPACK_SKIP_ROWS),Tn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Se.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,It),k.pixelStorei(k.UNPACK_SKIP_ROWS,jt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Jt);let Br=R.isDataArrayTexture||R.isData3DTexture,we=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let li=Mt.get(R),Fr=Mt.get(z),Fn=Mt.get(li.__renderTarget),Fi=Mt.get(Fr.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<Pt;Oi++)Br&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,H,Jt+Oi),R.isDepthTexture?(we&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(z).__webglTexture,H,Me+Oi),k.blitFramebuffer(It,jt,ht,yt,Lt,ae,ht,yt,k.DEPTH_BUFFER_BIT,k.NEAREST)):we?k.copyTexSubImage3D(kt,H,Lt,ae,Me+Oi,It,jt,ht,yt):k.copyTexSubImage2D(kt,H,Lt,ae,Me+Oi,It,jt,ht,yt);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else we?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(kt,H,Lt,ae,Me,ht,yt,Pt,yn,ue,Se.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(kt,H,Lt,ae,Me,ht,yt,Pt,yn,Se.data):k.texSubImage3D(kt,H,Lt,ae,Me,ht,yt,Pt,yn,ue,Se):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,Lt,ae,ht,yt,yn,ue,Se.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,Lt,ae,Se.width,Se.height,yn,Se.data):k.texSubImage2D(k.TEXTURE_2D,H,Lt,ae,ht,yt,yn,ue,Se);k.pixelStorei(k.UNPACK_ROW_LENGTH,vi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Jn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Os),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Tn),H===0&&z.generateMipmaps&&k.generateMipmap(kt),ut.unbindTexture()},this.copyTextureToTexture3D=function(R,z,q=null,Y=null,H=0){return R.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],z=arguments[3],H=arguments[4]||0),Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,q,Y,H)},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,ut.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}},bo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var na=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jf=new I,$f=new ce,Jf=new ce,Z2=new I,Zf=new Gt,ja=new I,oc=new Hn,Qf=new Gt,lc=new ta,So=class extends qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ju,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(s),t.ray.intersectsSphere(oc)!==!1&&(Qf.copy(s).invert(),lc.copy(t.ray).applyMatrix4(Qf),!(this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$f.fromBufferAttribute(s.attributes.skinIndex,t),Jf.fromBufferAttribute(s.attributes.skinWeight,t),jf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Jf.getComponent(r);if(a!==0){let o=$f.getComponent(r);Zf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Z2.copy(jf).applyMatrix4(Zf),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ia=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Cn,h=Cn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},td=new Gt,Q2=new Gt,wo=class i{constructor(t=[],e=[]){this.uuid=Es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Q2;td.multiplyMatrices(o,e[r]),td.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $i(e,t,t,zn,ei);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ia),this.bones.push(a),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},_s=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new Gt,ed=new Gt,$a=[],nd=new pi,t_=new Gt,Wr=new qt,Xr=new Hn,Eo=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),nd.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Xr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),ed.multiplyMatrices(n,tr),Wr.matrixWorld=ed,Wr.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,ws,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ys=class extends ji{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},To=new I,Ao=new I,id=new Gt,qr=new ta,Ja=new Hn,cc=new I,sd=new I,xh=class extends nn{constructor(t=new oe,e=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)To.fromBufferAttribute(e,s-1),Ao.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=To.distanceTo(Ao);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;id.copy(s).invert(),qr.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),_=Za(this,t,qr,l,m,y);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Za(this,t,qr,l,x,g);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Za(this,t,qr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Za(this,t,qr,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Za(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(To.fromBufferAttribute(a,s),Ao.fromBufferAttribute(a,r),e.distanceSqToSegment(To,Ao,cc,sd)>n)return;cc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cc);if(!(l<t.near||l>t.far))return{distance:l,point:sd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var rd=new I,ad=new I,mr=class extends xh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rd.fromBufferAttribute(e,s),ad.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rd.distanceTo(ad);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ni=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,l=new Gt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(tn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sa=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_h=class extends sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qa=new I,hc=new $h,uc=new $h,fc=new $h,ra=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),c=Qa);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),hc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),uc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),fc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),uc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),fc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hc.calc(l),uc.calc(l),fc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function e_(i,t){let e=1-i;return e*e*t}function n_(i,t){return 2*(1-i)*i*t}function i_(i,t){return i*i*t}function Jr(i,t,e,n){return e_(i,t)+n_(i,e)+i_(i,n)}function s_(i,t){let e=1-i;return e*e*e*t}function r_(i,t){let e=1-i;return 3*e*e*i*t}function a_(i,t){return 3*(1-i)*i*i*t}function o_(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return s_(i,t)+r_(i,e)+a_(i,n)+o_(i,s)}var Ro=class extends Vn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yh=class extends Vn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Vn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vh=class extends Vn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Vn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Vn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(od(o,l.x,c.x,h.x,u.x),od(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:ra,CubicBezierCurve:Ro,CubicBezierCurve3:yh,EllipseCurve:sa,LineCurve:Co,LineCurve3:vh,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Io,SplineCurve:Lo}),Mh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ko[s.type]().fromJSON(s))}return this}},vs=class extends Mh{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Co(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Po(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ro(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new sa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class i extends oe{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=tn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new tt,d=new I,p=new I,x=new I,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*h*s,v=Math.sin(_),w=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);let T=l[3*b+0]*v,A=l[3*b+1],S=l[3*b+0]*w;c.push(T,A,S)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,w=v,b=v+t.length,T=v+t.length+1,A=v+1;r.push(w,b,A),r.push(T,A,b)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Do=class i extends ii{constructor(t=1,e=1,n=4,s=8){let r=new vs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Ge=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2));function y(){let v=new I,w=new I,b=0,T=(e-t)/n;for(let A=0;A<=r;A++){let S=[],M=A/r,C=M*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,F=B*l+o,D=Math.sin(F),U=Math.cos(F);w.x=C*D,w.y=-M*n+g,w.z=C*U,u.push(w.x,w.y,w.z),v.set(D,T,U).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-M),S.push(p++)}x.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let M=x[S][A],C=x[S+1][A],N=x[S+1][A+1],B=x[S][A+1];(t>0||S!==0)&&(h.push(M,C,B),b+=3),(e>0||S!==r-1)&&(h.push(C,N,B),b+=3)}c.addGroup(m,b,0),m+=b}function _(v){let w=p,b=new tt,T=new I,A=0,S=v===!0?t:e,M=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let F=N/s*l+o,D=Math.cos(F),U=Math.sin(F);T.x=S*U,T.y=g*M,T.z=S*D,u.push(T.x,T.y,T.z),f.push(0,M,0),b.x=D*.5+.5,b.y=U*.5*M+.5,d.push(b.x,b.y),p++}for(let N=0;N<s;N++){let B=w+N,F=C+N;v===!0?h.push(F,F+1,B):h.push(F+1,F,B),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ki=class extends vs{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vs().fromJSON(s))}return this}},l_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=d_(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)u=i[p],f=i[p+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return aa(r,a,e,o,l,d,0),a}};function Bd(i,t,e,n,s){let r,a;if(s===w_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=ld(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=ld(r,i[r],i[r+1],a);return a&&Ko(a,a.next)&&(la(a),a=a.next),a}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ko(e,e.next)||Le(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function aa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&__(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?h_(i,n,s,r):c_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),la(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=u_(Ms(i),t,e),aa(i,t,e,n,s,r,2)):a===2&&f_(i,t,e,n,s,r):aa(Ms(i),t,e,n,s,r,1);break}}}function c_(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&nr(s,o,r,l,a,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=bh(d,p,t,e,n),y=bh(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&nr(o,h,l,u,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&nr(o,h,l,u,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&nr(o,h,l,u,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&nr(o,h,l,u,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function u_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ko(s,r)&&Fd(s,n,n.next,r)&&oa(s,r)&&oa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),la(n),la(n.next),n=i=r),n=n.next}while(n!==i);return Ms(n)}function f_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&M_(a,o)){let l=Od(a,o);a=Ms(a,a.next),l=Ms(l,l.next),aa(a,t,e,n,s,r,0),aa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function d_(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Bd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(v_(c));for(s.sort(p_),r=0;r<s.length;r++)e=m_(s[r],e);return e}function p_(i,t){return i.x-t.x}function m_(i,t){let e=g_(i,t);if(!e)return t;let n=Od(e,i);return Ms(n,n.next),Ms(e,e.next)}function g_(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&nr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),oa(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&x_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function x_(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function __(i,t,e,n){let s=i;do s.z===0&&(s.z=bh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y_(s)}function y_(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function bh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function v_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function M_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b_(i,t)&&(oa(i,t)&&oa(t,i)&&S_(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Ko(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ko(i,t){return i.x===t.x&&i.y===t.y}function Fd(i,t,e,n){let s=eo(Le(i,t,e)),r=eo(Le(i,t,n)),a=eo(Le(e,n,i)),o=eo(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&to(i,e,t)||r===0&&to(i,n,t)||a===0&&to(e,i,n)||o===0&&to(e,t,n))}function to(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function eo(i){return i>0?1:i<0?-1:0}function b_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function S_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Od(i,t){let e=new Sh(i.i,i.x,i.y),n=new Sh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ld(i,t,e,n){let s=new Sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cd(t),hd(n,t);let a=t.length;e.forEach(cd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,hd(n,e[l]);let o=l_.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Uo=class i extends oe{constructor(t=new ki([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:E_,_,v=!1,w,b,T,A;m&&(_=m.getSpacedPoints(h),v=!0,f=!1,w=m.computeFrenetFrames(h,!1),b=new I,T=new I,A=new I),f||(g=0,d=0,p=0,x=0);let S=o.extractPoints(c),M=S.shape,C=S.holes;if(!ui.isClockWise(M)){M=M.reverse();for(let J=0,rt=C.length;J<rt;J++){let k=C[J];ui.isClockWise(k)&&(C[J]=k.reverse())}}let B=ui.triangulateShape(M,C),F=M;for(let J=0,rt=C.length;J<rt;J++){let k=C[J];M=M.concat(k)}function D(J,rt,k){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,k)}let U=M.length,G=B.length;function V(J,rt,k){let wt,at,St,ut=J.x-rt.x,Ht=J.y-rt.y,Mt=k.x-J.x,P=k.y-J.y,E=ut*ut+Ht*Ht,W=ut*P-Ht*Mt;if(Math.abs(W)>Number.EPSILON){let Z=Math.sqrt(E),it=Math.sqrt(Mt*Mt+P*P),Q=rt.x-Ht/Z,Ct=rt.y+ut/Z,mt=k.x-P/it,bt=k.y+Mt/it,ee=((mt-Q)*P-(bt-Ct)*Mt)/(ut*P-Ht*Mt);wt=Q+ut*ee-J.x,at=Ct+Ht*ee-J.y;let ct=wt*wt+at*at;if(ct<=2)return new tt(wt,at);St=Math.sqrt(ct/2)}else{let Z=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&(Z=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&(Z=!0):Math.sign(Ht)===Math.sign(P)&&(Z=!0),Z?(wt=-Ht,at=ut,St=Math.sqrt(E)):(wt=ut,at=Ht,St=Math.sqrt(E/2))}return new tt(wt/St,at/St)}let K=[];for(let J=0,rt=F.length,k=rt-1,wt=J+1;J<rt;J++,k++,wt++)k===rt&&(k=0),wt===rt&&(wt=0),K[J]=V(F[J],F[k],F[wt]);let nt=[],lt,pt=K.concat();for(let J=0,rt=C.length;J<rt;J++){let k=C[J];lt=[];for(let wt=0,at=k.length,St=at-1,ut=wt+1;wt<at;wt++,St++,ut++)St===at&&(St=0),ut===at&&(ut=0),lt[wt]=V(k[wt],k[St],k[ut]);nt.push(lt),pt=pt.concat(lt)}for(let J=0;J<g;J++){let rt=J/g,k=d*Math.cos(rt*Math.PI/2),wt=p*Math.sin(rt*Math.PI/2)+x;for(let at=0,St=F.length;at<St;at++){let ut=D(F[at],K[at],wt);ot(ut.x,ut.y,-k)}for(let at=0,St=C.length;at<St;at++){let ut=C[at];lt=nt[at];for(let Ht=0,Mt=ut.length;Ht<Mt;Ht++){let P=D(ut[Ht],lt[Ht],wt);ot(P.x,P.y,-k)}}}let Ft=p+x;for(let J=0;J<U;J++){let rt=f?D(M[J],pt[J],Ft):M[J];v?(T.copy(w.normals[0]).multiplyScalar(rt.x),b.copy(w.binormals[0]).multiplyScalar(rt.y),A.copy(_[0]).add(T).add(b),ot(A.x,A.y,A.z)):ot(rt.x,rt.y,0)}for(let J=1;J<=h;J++)for(let rt=0;rt<U;rt++){let k=f?D(M[rt],pt[rt],Ft):M[rt];v?(T.copy(w.normals[J]).multiplyScalar(k.x),b.copy(w.binormals[J]).multiplyScalar(k.y),A.copy(_[J]).add(T).add(b),ot(A.x,A.y,A.z)):ot(k.x,k.y,u/h*J)}for(let J=g-1;J>=0;J--){let rt=J/g,k=d*Math.cos(rt*Math.PI/2),wt=p*Math.sin(rt*Math.PI/2)+x;for(let at=0,St=F.length;at<St;at++){let ut=D(F[at],K[at],wt);ot(ut.x,ut.y,u+k)}for(let at=0,St=C.length;at<St;at++){let ut=C[at];lt=nt[at];for(let Ht=0,Mt=ut.length;Ht<Mt;Ht++){let P=D(ut[Ht],lt[Ht],wt);v?ot(P.x,P.y+_[h-1].y,_[h-1].x+k):ot(P.x,P.y,u+k)}}}X(),st();function X(){let J=s.length/3;if(f){let rt=0,k=U*rt;for(let wt=0;wt<G;wt++){let at=B[wt];Rt(at[2]+k,at[1]+k,at[0]+k)}rt=h+g*2,k=U*rt;for(let wt=0;wt<G;wt++){let at=B[wt];Rt(at[0]+k,at[1]+k,at[2]+k)}}else{for(let rt=0;rt<G;rt++){let k=B[rt];Rt(k[2],k[1],k[0])}for(let rt=0;rt<G;rt++){let k=B[rt];Rt(k[0]+U*h,k[1]+U*h,k[2]+U*h)}}n.addGroup(J,s.length/3-J,0)}function st(){let J=s.length/3,rt=0;xt(F,rt),rt+=F.length;for(let k=0,wt=C.length;k<wt;k++){let at=C[k];xt(at,rt),rt+=at.length}n.addGroup(J,s.length/3-J,1)}function xt(J,rt){let k=J.length;for(;--k>=0;){let wt=k,at=k-1;at<0&&(at=J.length-1);for(let St=0,ut=h+g*2;St<ut;St++){let Ht=U*St,Mt=U*(St+1),P=rt+wt+Ht,E=rt+at+Ht,W=rt+at+Mt,Z=rt+wt+Mt;Ot(P,E,W,Z)}}}function ot(J,rt,k){l.push(J),l.push(rt),l.push(k)}function Rt(J,rt,k){Nt(J),Nt(rt),Nt(k);let wt=s.length/3,at=y.generateTopUV(n,s,wt-3,wt-2,wt-1);Bt(at[0]),Bt(at[1]),Bt(at[2])}function Ot(J,rt,k,wt){Nt(J),Nt(rt),Nt(wt),Nt(rt),Nt(k),Nt(wt);let at=s.length/3,St=y.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Bt(St[0]),Bt(St[1]),Bt(St[3]),Bt(St[1]),Bt(St[2]),Bt(St[3])}function Nt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Bt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return T_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,t.options)}},E_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(f,1-p),new tt(x,1-m)]:[new tt(o,1-l),new tt(h,1-u),new tt(d,1-p),new tt(g,1-m)]}};function T_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ca=class i extends oe{constructor(t=new ki([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];ui.isClockWise(y)===!0&&(p[g]=y.reverse())}let x=ui.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],_=y[0]+u,v=y[1]+u,w=y[2]+u;n.push(_,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return A_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function A_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Re=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let b=w/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(b+v,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=h[m][y+1],v=h[m][y],w=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&d.push(_,v,b),(m!==n-1||l<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gn=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;a.push(x,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var No=class i extends oe{constructor(t=new Io(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new tt,h=new I,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){h=t.getPointAt(_/e,h);let v=a.normals[_],w=a.binormals[_];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+A*w.x,l.y=S*v.y+A*w.y,l.z=S*v.z+A*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),b=(s+1)*_+(v-1),T=(s+1)*_+v,A=(s+1)*(_-1)+v;p.push(w,b,A),p.push(b,T,A)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Bo=class extends Ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Fe=class extends ji{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ad,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function no(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function R_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qu:r=t,o=2*e-n;break;case tf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qu:a=t,l=2*n-e;break;case tf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[c+w]+_*a[l+w]+v*a[u+w];return r}},Eh=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Th=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(e,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case Qc:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&R_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Qc;var bs=class extends si{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=co;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends si{};Ah.prototype.ValueTypeName="color";var Rh=class extends si{};Rh.prototype.ValueTypeName="number";var Ch=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fo=class extends si{InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends si{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=co;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends si{};Ph.prototype.ValueTypeName="vector";var Ih=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},C_=new Ih,Lh=class{constructor(t){this.manager=t!==void 0?t:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oo=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new Gt,ud=new I,fd=new I,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dd=new Gt,Yr=new I,pc=new I,kh=class extends zo{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yr),pc.copy(n.position),pc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pc),n.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}},Ho=class extends ha{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Dh=class extends zo{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Go=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=pd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function pd(){return performance.now()}var Jh="\\[\\]\\.:\\/",P_=new RegExp("["+Jh+"]","g"),Zh="[^"+Jh+"]",I_="[^"+Jh.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",Zh),k_=/(WCOD+)?/.source.replace("WCOD",I_),D_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),U_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),N_=new RegExp("^"+L_+k_+D_+U_+"$"),B_=["material","materials","bones","map"],Uh=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(t){let e=N_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);B_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Uh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nh);var jo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},F_=new dr(-1,1,1,-1,0,1),Qh=class extends oe{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},O_=new Qh,Zi=class{constructor(t){this._mesh=new qt(O_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ts=class extends Ln{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ji.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Zi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fa=class extends Ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$o=class extends Ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Jo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ts(jo),this.copyPass.material.blending=hi,this.clock=new Wo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fa!==void 0&&(a instanceof fa?n=!0:a instanceof $o&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zo=class extends Ln{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var zd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var yr=class i extends Ln{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new en(r,a,{type:In});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new en(r,a,{type:In});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=zd;this.highPassUniforms=Ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=jo;this.copyUniforms=Ji.clone(h.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:lo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Pn,this.fsQuad=new Zi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};yr.BlurDirectionX=new tt(1,0);yr.BlurDirectionY=new tt(0,1);var Hd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Qo=class extends Ln{constructor(){super();let t=Hd;this.uniforms=Ji.clone(t.uniforms),this.material=new Bo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function be(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Yt=(i,t,e)=>i<t?t:i>e?e:i,ri=(i,t,e)=>i+(t-i)*e,da=(i,t,e)=>{let n=Yt((e-i)/(t-i),0,1);return n*n*(3-2*n)},fn=(i,t,e,n)=>ri(i,t,1-Math.exp(-e*n));function vr(i,t,e,n){let s=(t-i)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),i+s*(1-Math.exp(-e*n))}function As(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let a=i[s],o=i[r];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}function tu(i,t,e,n,s,r){let a=s-e,o=r-n,l=a*a+o*o,c=l?Yt(((i-e)*a+(t-n)*o)/l,0,1):0;return Math.hypot(i-e-a*c,t-n-o*c)}function tl(i){let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=i[n][0]*i[e][1]-i[e][0]*i[n][1];return t/2}function kn(i){return tl(i)>0?i:i.slice().reverse()}function Sn(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],a=i[s],o=i[(s+1)%e],l=[a[0]-r[0],a[1]-r[1]],c=[o[0]-a[0],o[1]-a[1]],h=Math.hypot(...l)||1,u=Math.hypot(...c)||1,f=[l[1]/h,-l[0]/h],d=[c[1]/u,-c[0]/u],p=1+f[0]*d[0]+f[1]*d[1],x=t/Math.max(p,.35);n.push([a[0]+(f[0]+d[0])*x,a[1]+(f[1]+d[1])*x])}return n}function Vd(i,t){for(let e=t;e>.3;e-=.3){let n=Sn(i,-e),s=tl(n)>0;for(let r=0;r<i.length&&s;r++){let a=(r+1)%i.length;(i[a][0]-i[r][0])*(n[a][0]-n[r][0])+(i[a][1]-i[r][1])*(n[a][1]-n[r][1])<=0&&(s=!1)}if(s)return[n,e]}return[Sn(i,-.3),.3]}function ft(i,t,e,n,s){let r=Math.cos(s),a=Math.sin(s);return kn([[-e/2,-n/2],[e/2,-n/2],[e/2,n/2],[-e/2,n/2]].map(([o,l])=>[i+o*r+l*a,t-o*a+l*r]))}var el=i=>[i.reduce((t,e)=>t+e[0],0)/i.length,i.reduce((t,e)=>t+e[1],0)/i.length];function Dn(i,t,e,n,s=.5){let r=new Float32Array(i*i),a=1,o=0,l=t,c=be(n);for(let h=0;h<e&&l<=i;h++,l*=2,a*=s){let u=new Float32Array(l*l);for(let f=0;f<u.length;f++)u[f]=c();o+=a;for(let f=0;f<i;f++){let d=f/i*l,p=d|0,x=(p+1)%l,g=d-p;g=g*g*(3-2*g);for(let m=0;m<i;m++){let y=m/i*l,_=y|0,v=(_+1)%l,w=y-_;w=w*w*(3-2*w);let b=u[p*l+_],T=u[p*l+v],A=u[x*l+_],S=u[x*l+v];r[f*i+m]+=a*(b+(T-b)*w+(A-b)*g+(b-T-A+S)*w*g)}}}for(let h=0;h<r.length;h++)r[h]/=o;return r}function Wn(i,t,{srgb:e=!0,rep:n=1}={}){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createImageData(i,i),o=[0,0,0,255];for(let l=0,c=0;l<i;l++)for(let h=0;h<i;h++,c+=4)o[3]=255,t(h,l,o),a.data[c]=o[0],a.data[c+1]=o[1],a.data[c+2]=o[2],a.data[c+3]=o[3];return r.putImageData(a,0,0),il(s,e,n)}function il(i,t=!0,e=1){let n=new ni(i);return n.wrapS=n.wrapT=di,n.repeat.set(1/e,1/e),n.anisotropy=8,t&&(n.colorSpace=Be),n}function Mr(i,t,e,n){let s=(r,a)=>t[(a+i)%i*i+(r+i)%i];return Wn(i,(r,a,o)=>{let l=(s(r-1,a)-s(r+1,a))*e,c=(s(r,a-1)-s(r,a+1))*e,h=1/Math.hypot(l,c,1);o[0]=(l*h*.5+.5)*255,o[1]=(-c*h*.5+.5)*255,o[2]=(h*.5+.5)*255},{srgb:!1,rep:n})}var nl=(i,t,e)=>i+(t-i)*e;function Gd(i=512){let t={};{let n=Dn(i,4,7,11,.62),s=Dn(i,3,4,12),r=Dn(i,5,5,13),a=new Float32Array(i*i),o=new Float32Array(i*i),l=be(5);for(let c=0;c<a.length;c++){let h=Math.abs(r[c]-.5);o[c]=h<.006?1:h<.012?.4:0,a[c]=n[c]*.5+l()*.5-o[c]*1.6}t.asphalt=Wn(i,(c,h,u)=>{let f=h*i+c,d=62+(n[f]-.5)*60+(a[f]-.5)*26+(s[f]>.56?-13:0);d*=1-o[f]*.6,u[0]=d*1.02,u[1]=d,u[2]=d*.99},{rep:7}),t.asphaltN=Mr(i,a,1.5,7),t.asphaltR=Wn(i,(c,h,u)=>{let f=s[h*i+c];u[0]=u[2]=0,u[1]=Yt(255*(f>.6?.28:.92-Math.max(0,f-.52)*5),60,240)},{srgb:!1,rep:7})}{let n=Dn(i,4,6,21),s=new Float32Array(i*i),r=new Float32Array(i*i),a=i/16,o=be(8),l=Array.from({length:512},o);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/a|0,f=c/a|0,d=(u+f)%4,p=d===0||d===1,x=p?(u-d+16)%16:u,g=p?f:(f-(d-2)+16)%16,m=p?h-(u-d)*a:h%a,y=p?c%a:c-(f-(d-2))*a,_=p?a*2:a,v=p?a:a*2,w=Math.min(m,y,_-m,v-y),b=c*i+h;r[b]=l[(g*16+x)%512],s[b]=Yt(w/3.5,0,1)+n[b]*.25}t.paving=Wn(i,(c,h,u)=>{let f=h*i+c,d=Yt(s[f],0,1),p=(105+r[f]*48+(n[f]-.5)*70)*nl(.4,1,d);u[0]=p*1.03,u[1]=p*.97,u[2]=p*.9},{rep:2.4}),t.pavingN=Mr(i,s,2,2.4)}{let n=Dn(i,4,7,31,.65),s=Dn(i,3,5,32),r=be(3);t.grass=Wn(i,(a,o,l)=>{let c=o*i+a,h=Yt((s[c]-.52)*7,0,1),u=.55+n[c]*.8+(r()-.5)*.32;l[0]=nl(58,112,h)*u,l[1]=nl(80,88,h)*u,l[2]=nl(34,60,h)*u},{rep:9}),t.grassN=Mr(i,n,5,9)}{let n=Dn(i,4,7,41,.6),s=Dn(i,8,4,42),r=new Float32Array(i);for(let a=0;a<i;a++)r[a]=s[a]*1.2;t.wall=Wn(i,(a,o,l)=>{let c=o*i+a,h=o/i,u=Yt((r[a]-.62)*3,0,1)*Yt(1-h*1.2,0,1),f=232+(n[c]-.5)*52-u*60-Yt((h-.86)*5,0,1)*60*n[c]*1.6;l[0]=f,l[1]=f*.985,l[2]=f*.955},{rep:5}),t.wallN=Mr(i,n,1.6,5)}{let n=Dn(i,4,6,51),s=new Float32Array(i*i),r=new Float32Array(i*i),a=be(9),o=Array.from({length:600},a),l=12,c=10;for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=h*i+u,d=u/i*l,p=h/i*c,x=d%1,g=p%1;s[f]=Math.sin(x*Math.PI)*.7+g*.7,r[f]=o[((p|0)*l+(d|0))%600]}t.roof=Wn(i,(h,u,f)=>{let d=u*i+h,p=u/i*c%1,x=h/i*l%1,g=(p<.12?.45:1)*(x<.08||x>.92?.6:1),m=(150+r[d]*75+(n[d]-.5)*90)*g;f[0]=m,f[1]=m*.97,f[2]=m*.95},{rep:3}),t.roofN=Mr(i,s,4,3)}{let n=Dn(i,4,7,61,.6);t.conc=Wn(i,(s,r,a)=>{let o=205+(n[r*i+s]-.5)*110;a[0]=o,a[1]=o*.985,a[2]=o*.96},{rep:4}),t.concN=Mr(i,n,2.4,4)}{let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.strokeStyle="#f6f3ea",s.lineWidth=13;for(let r=-2;r<6;r++)s.beginPath(),s.moveTo(r*64-64,-64),s.lineTo(r*64+320,320),s.moveTo(r*64+64*5-256,-64),s.lineTo(r*64-320,320),s.stroke();s.lineWidth=8;for(let r=0;r<=4;r++)for(let a=0;a<=4;a++)s.beginPath(),s.arc(a*64,r*64,15,0,7),s.stroke();t.lattice=il(n,!0,2.2)}{let n=document.createElement("canvas");n.width=1024,n.height=512;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,512);r.addColorStop(0,"#2f7fb4"),r.addColorStop(1,"#174a86"),s.fillStyle=r,s.fillRect(0,0,1024,512);for(let a=0;a<8;a++)for(let o=0;o<32;o++){let l=o*32+a%2*16,c=a*64+32;s.fillStyle=(o+a)%3?"#2a90b8":"#1c3f8e",s.beginPath(),s.moveTo(l,c-26),s.lineTo(l+12,c),s.lineTo(l,c+26),s.lineTo(l-12,c),s.fill()}s.strokeStyle="#e9f0f2",s.lineWidth=3.4;for(let a=-16;a<48;a++)s.beginPath(),s.moveTo(a*32,0),s.lineTo(a*32+256,512),s.moveTo(a*32,0),s.lineTo(a*32-256,512),s.stroke();t.dome=il(n,!0,1)}let e=(n,s=256)=>{let r=document.createElement("canvas");r.width=r.height=s,n(r.getContext("2d"),s);let a=il(r,!0,1);return a.wrapS=a.wrapT=Ri,a};t.leaf=e((n,s)=>{let r=be(71);for(let a=0;a<170;a++){let o=r()*6.28,l=Math.sqrt(r())*s*.4,c=s/2+Math.cos(o)*l,h=s/2+Math.sin(o)*l,u=s*(.045+r()*.05),f=.55+r()*.6;n.save(),n.translate(c,h),n.rotate(r()*6.28),n.fillStyle=`rgb(${88*f|0},${122*f|0},${46*f|0})`,n.beginPath(),n.ellipse(0,0,u,u*.42,0,0,7),n.fill(),n.strokeStyle="rgba(200,220,140,.25)",n.beginPath(),n.moveTo(-u,0),n.lineTo(u,0),n.stroke(),n.restore()}}),t.frond=e((n,s)=>{let r=be(72);n.lineCap="round";for(let a=0;a<34;a++){let o=a/34*s,l=s*.47*Math.sin(Math.PI*Math.min(1,.16+a/34*.86)),c=.6+r()*.5;n.strokeStyle=`rgb(${96*c|0},${128*c|0},${50*c|0})`,n.lineWidth=s*.014;for(let h of[-1,1])n.beginPath(),n.moveTo(o,s/2),n.quadraticCurveTo(o+s*.06,s/2+h*l*.6,o+s*.11,s/2+h*l),n.stroke()}n.strokeStyle="#8b8a4e",n.lineWidth=s*.022,n.beginPath(),n.moveTo(0,s/2),n.lineTo(s,s/2),n.stroke()});{let n=Dn(128,4,5,81,.6);t.smoke=Wn(128,(s,r,a)=>{let o=Math.hypot(s-64,r-64)/64,l=Yt((1-o)*1.6-(1-n[r*128+s])*.95,0,1),c=150+n[r*128+s]*105;a[0]=a[1]=a[2]=c,a[3]=l*255},{}),t.spark=Wn(64,(s,r,a)=>{let o=Math.hypot(s-32,r-32)/32,l=Yt(1-o,0,1);a[0]=a[1]=a[2]=255,a[3]=l*l*255},{}),t.fire=Wn(128,(s,r,a)=>{let o=Math.hypot(s-64,r-64)/64,l=Yt((1-o)*1.9-(1-n[r*128+s])*1.1,0,1);a[0]=255,a[1]=255,a[2]=255,a[3]=l*255},{})}return t.noise=Wn(256,(()=>{let n=Dn(256,4,6,91),s=Dn(256,8,5,92);return(r,a,o)=>{o[0]=n[a*256+r]*255,o[1]=s[a*256+r]*255,o[2]=0}})(),{srgb:!1}),t}function Wd(i,t,e,n=1024,s=128,r){let a=document.createElement("canvas");a.width=n,a.height=s;let o=a.getContext("2d");o.fillStyle=t,o.fillRect(0,0,n,s),o.strokeStyle=e,o.globalAlpha=.5,o.lineWidth=4,o.strokeRect(8,8,n-16,s-16),o.globalAlpha=1,o.fillStyle=e,o.textAlign="center",o.textBaseline="middle";let l=r?s*.42:s*.56;do o.font=`800 ${l}px "Avenir Next Condensed","Arial Narrow",Arial,sans-serif`,l*=.95;while(o.measureText(i).width>n*.92);o.fillText(i,n/2,r?s*.38:s*.53),r&&(o.font=`600 ${s*.2}px Arial,sans-serif`,o.fillText(r,n/2,s*.75));let c=new ni(a);return c.colorSpace=Be,c.anisotropy=8,c}var Rs=i=>new Promise(t=>{let e=document.createElement("script");e.src=i,e.onload=()=>t(1),e.onerror=()=>t(0),document.head.appendChild(e)});async function Xd(i,t){i.usang=1;let e=window.TEKSTUR;if(!e)return i;let n=(s,r,a)=>new Promise(o=>{let l=new Image;l.onload=()=>{let c=l;t&&(c=document.createElement("canvas"),c.width=c.height=Math.min(512,l.width/2),c.getContext("2d").drawImage(l,0,0,c.width,c.height));let h=new Ze(c);h.wrapS=h.wrapT=di,h.repeat.set(1/a,1/a),h.anisotropy=t?4:12,r&&(h.colorSpace=Be),h.needsUpdate=!0,o(h)},l.onerror=()=>o(null),l.src="data:image/webp;base64,"+e[s]});return await Promise.all([["grass","rumput",6],["tanah","tanah",3.2],["kayu","kayu",1.8],["bark","kulitkayu",1.4],["asphalt","aspal",4],["wall","plester",3],["roof","genteng",2.4],["paving","paving",2],["conc","beton",3],["bata","bata",2]].map(async([s,r,a])=>{if(!e[r])return;let[o,l]=await Promise.all([n(r,1,a),n(r+"N",0,a)]);o&&(i[s]=o),l&&(i[s+"N"]=l)})),i}function qd(i){let t=c=>new Fe({vertexColors:!0,roughness:.85,metalness:0,...c}),e=(c,h=c)=>new tt(c,h),n=c=>t({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,depthWrite:!1,...c}),s={wall:t({map:i.wall,normalMap:i.wallN,normalScale:e(.5),roughness:.92}),roof:t({map:i.roof,normalMap:i.roofN,normalScale:e(1.1),roughness:.82,side:2}),conc:t({map:i.conc,normalMap:i.concN,normalScale:e(.6),roughness:.95}),flat:t({roughness:.55,metalness:.25}),glass:t({roughness:.06,metalness:.55,envMapIntensity:1.8}),lit:t({emissive:16752720,emissiveIntensity:1.5,roughness:.4}),red:t({emissive:16717840,emissiveIntensity:2}),gold:t({metalness:.95,roughness:.22,envMapIntensity:1.6}),blue:t({metalness:.3,roughness:.25}),paint:t({roughness:.26,metalness:.35,envMapIntensity:1.25}),cloth:t({side:2,roughness:.95}),cloth2:t({roughness:.93}),skin:t({roughness:.58}),letter:t({roughness:.35,emissive:13637640,emissiveIntensity:.35}),leafy:t({map:i.grass,roughness:.95}),lattice:t({map:i.lattice,alphaTest:.5,side:2}),grass:t({map:i.grass,normalMap:i.grassN,normalScale:e(.8),roughness:1,vertexColors:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),turf:n({map:i.grass,normalMap:i.grassN,roughness:1}),pave:n({map:i.paving,normalMap:i.pavingN,normalScale:e(.8),roughness:.88}),asph:n({map:i.asphalt,normalMap:i.asphaltN,normalScale:e(.55),roughnessMap:i.asphaltR,roughness:1}),mark:n({roughness:.8}),tanah:n({map:i.tanah||i.conc,normalMap:i.tanahN||i.grassN,normalScale:e(i.tanah?1:.5),roughness:1}),kayu:t({map:i.kayu||i.wall,normalMap:i.kayuN||i.wallN,normalScale:e(.8),roughness:.72}),dirt:t({map:i.conc,normalMap:i.grassN,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),bark:t({map:i.bark||i.conc,normalMap:i.barkN||i.concN,normalScale:e(1.4),roughness:1}),leaf:t({map:i.leaf,alphaTest:.42,side:2,roughness:.85}),frond:t({map:i.frond,alphaTest:.4,side:2,roughness:.7})};s.grass.map=i.grass,s.grass.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float mg=texture2D(map,vMapUv*.071).g; diffuseColor.rgb*=mix(.55,1.75,smoothstep(.05,.2,mg));`)};let r=(c,h)=>{c.onBeforeCompile=u=>{u.uniforms.uN={value:i.noise},u.vertexShader=`varying vec3 vW;varying vec3 vWn;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;`),u.fragmentShader=`varying vec3 vW;varying vec3 vWn;uniform sampler2D uN;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   { vec3 an=abs(vWn);vec2 p=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy);float a=texture2D(uN,p*.11).r,b=texture2D(uN,p*.43+.37).g,c=texture2D(uN,vec2(p.x*.9,p.y*.045)).r,e=texture2D(uN,p*1.7).r;float g=dot(diffuseColor.rgb,vec3(.3,.59,.11));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(g),${h}*.42);diffuseColor.rgb*=mix(.74,1.12,smoothstep(.3,.7,a))*mix(.88,1.06,e);
   float bawah=(1.-smoothstep(.02,.75+a*.7,vW.y))*step(an.y,.6);vec3 kotor=mix(vec3(.16,.15,.10),vec3(.2,.17,.13),b);diffuseColor.rgb=mix(diffuseColor.rgb,kotor,bawah*(.35+.6*b)*${h});
   float rem=smoothstep(.56,.72,c)*smoothstep(1.,3.2,vW.y+a)*step(an.y,.6);diffuseColor.rgb*=1.-rem*.38*${h};float kls=smoothstep(.72,.75,b*.55+a*.45)*step(an.y,.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.47,.42)*(.75+.4*e),kls*.75*${h}); }`)},c.customProgramCacheKey=()=>"usang"+h};i.usang&&(r(s.wall,"1."),r(s.conc,".8"),r(s.roof,".6"),r(s.kayu,".5"));let a=i.concN.clone();a.repeat.set(1/7,1/7),a.needsUpdate=!0,s.water=new Fe({color:929846,roughness:.16,metalness:.25,normalMap:a,normalScale:e(1.1),envMapIntensity:.75,transparent:!0,opacity:.97}),s.water.userData.n=a;let o={value:0};s.time=o;let l=(c,h)=>{c.onBeforeCompile=u=>{u.uniforms.uT=o,u.vertexShader=`uniform float uT;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;
 #else
 float ph=0.;
 #endif
 float wk=position.y*${h};transformed.x+=(sin(uT*1.7+ph+position.y)+sin(uT*4.3+position.z*3.+ph)*.35)*wk;transformed.z+=sin(uT*1.3+ph*1.7)*wk*.6;`)}};return l(s.leaf,".022"),l(s.frond,".035"),s.flag=new Ee({side:2,uniforms:{t:o},vertexShader:"varying vec2 u;varying float s;uniform float t;void main(){u=uv;vec3 p=position;float k=uv.x;p.z+=sin(uv.x*7.-t*7.)*.24*k;p.y+=sin(uv.x*4.-t*5.)*.1*k-k*k*.15;s=cos(uv.x*7.-t*7.)*k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;varying float s;void main(){vec3 c=u.y>.5?vec3(.62,.02,.02):vec3(.75,.68,.6);gl_FragColor=vec4(c*(.72+.28*s),1.);}"}),s}var zt=i=>i.trim().split(/\s+/).map(t=>t.split(",").map(Number));var z_=`
A|Jl. Atiek Soeardi|59,837 43,359
A|Jl. Atiek Soeardi|52,146 69,837
A|Jl. Atiek Soeardi|43,359 40,147
S|Jl. H. Somawinata|170,-80 157,-44 139,-17 100,18 58,55 41,56 30,55 -9,25 -55,-13 -71,-29 -81,-46 -91,-81 -94,-112
S|Jl. H. Somawinata|-94,-112 -93,-128 -87,-148 -78,-166 -61,-190 -51,-199 -35,-202 106,-206 121,-202 152,-174 161,-154 170,-132 173,-113 173,-96 170,-80
M|Jl. KH Sarbini|-91,-85 -154,-99 -180,-102 -227,-101 -256,-114 -283,-131 -291,-132 -305,-126 -326,-107 -389,-38
M|Jl. KH Sarbini|-154,-99 -110,-106 -94,-112
M|Jl. H. Abdul Hamid|-125,848 -125,700 -131,363 -135,203 -223,122 -389,-38
M|Jl. Pelopor Keselamatan|-272,74 -271,214 -269,243 -270,308 -267,341 -261,607
M|Jl. Mohammad Mansur|24,-388 24,-502 19,-597
M|Jl. Mohammad Mansur|37,-529 40,-387
B||-131,363 43,359 232,357 272,358 277,357
B||245,836 232,339 225,308 222,191 218,146 219,135 227,123 308,38 337,-5 350,-29 357,-71 356,-97
B||394,839 245,836 75,841
B||79,852 74,863 62,867 52,861 49,855 49,847 53,841 59,837 69,837 75,841 79,852
B||25,138 21,123 27,109 34,104 40,102 53,103 65,114 67,121 65,135 60,141 52,146 40,147 31,144 25,138
B||279,-110 270,-47 254,0 235,32 212,61 175,92 137,115 65,135
B||40,-387 97,-346 181,-292 227,-248 244,-220 266,-171 279,-110
B||40,-387 -60,-282 -84,-261 -91,-259 -301,-255 -320,-252
B||250,-167 231,-210 214,-237 173,-279 30,-377 24,-388
B||65,114 81,114 128,101 166,78 214,34 226,18 245,-22 252,-51 259,-93 258,-132 250,-167
B||58,55 54,70 53,103
B||34,104 37,67 30,55
B||462,598 142,598 -69,603 -379,610
B||-15,848 -3,853 18,867 29,868 52,861
B||-125,848 -26,848 -15,848
B||-261,607 -263,649
B||-263,649 -260,647 -252,649 -249,652 -250,658 -253,661 -260,662 -265,656 -263,649
C||279,-110 342,-111
C||250,-167 192,-147
C||189,-68 270,-47
C||266,-171 250,-167
C||161,-154 175,-148 192,-147 180,-141 170,-132
C||170,-80 189,-68 169,-65 164,-61
C||121,-202 164,-233
C||121,-331 143,-375
C||97,-346 114,-381 118,-386 120,-438
C||-469,349 -325,345 -267,341
C||-317,462 -313,608
C||-315,399 -317,462
C||-69,603 -70,445 -74,432 -75,363
C||-249,654 -126,651
C||-265,656 -378,657
C||-125,700 -250,702
C||-249,751 -125,748
C||-261,757 -291,756
C||-124,795 -248,798 -355,697
C||-253,661 -248,798 -246,842
C||-240,858 -157,849 -125,848
C||-510,901 -337,884 -240,858 -244,852 -246,842
C||-271,848 -247,820
C||-260,786 -263,660
C||304,784 299,782 297,778 296,695 293,657 297,651 413,653
C||-61,848 -48,865 -44,898 -40,906 -22,927 -3,945 12,959 21,991 43,1050
C||-80,-308 -83,-300 -103,-291 -297,-285 -303,-292 -301,-367
C||-86,-595 -82,-513 -80,-308
C||-3,-380 -14,-374 -301,-367
C||63,-442 58,-407 49,-381
D||-19,487 -14,483 25,481
D||-200,344 -199,309 -187,308 -182,309 -181,312 -181,393
D||-131,391 -212,391 -210,399 -208,430 -196,431 -191,425 -192,393
D||-132,342 -200,344 -199,392
D||-26,356 -26,339 -105,340 -110,338 -114,333 -116,245
D||-26,339 19,338 23,325 23,292 16,276 6,267 -13,259 -116,262
D||216,836 216,894 209,931 198,945 187,953 172,958 121,960 107,950 89,911 84,898 84,888 93,874 104,869 216,865
D||133,707 132,694 129,690 124,688 112,687 102,681
D||156,340 157,358
D||122,341 123,358
D||77,272 81,342 122,341 197,340 201,337 203,332 200,262
D||65,640 91,640 101,644 102,650 102,681 66,682
D||120,867 153,881 164,880 174,874 180,866 180,837
D||68,792 89,792 101,786 132,787 134,823 91,825 89,792
D||38,741 27,742 25,749 4,749
D||28,700 29,741
D||32,776 33,807
D||-16,805 -17,780 -15,777 57,775
D||-16,805 -14,807 58,807
D||22,361 25,481 28,590 23,595 -12,597 -16,594 -19,487
D||-150,544 -151,497
D||-262,544 -224,543 -225,498 -129,496
D||-224,390 -222,441
D||-212,391 -251,389 -254,386 -255,310 -270,308
D||37,37 22,26 21,13 26,9 52,7 63,10 67,20 54,32 52,37 37,37
D||30,55 37,37
D||52,37 58,55
D||-16,244 -116,245 -134,245
D||-101,231 -24,229 -19,233 -13,259
D||-212,132 -207,274
D||-223,122 -237,138 -270,142
D||-230,229 -230,264 -270,263
D||-258,-148 -257,-135 -244,-132 -154,-135 -138,-140 -125,-150 -114,-164 -91,-208 -125,-221
D||-299,-130 -294,-146 -152,-152
D||-61,-190 -78,-199 -107,-147 -121,-130 -148,-119 -181,-117
D||-180,-102 -181,-151
D||-66,-63 -38,-26 -20,-44 -20,-47 -31,-60 -37,-63 -66,-63 -91,-81
D||-15,-23 -22,-15 -18,-6 9,11 16,28 29,36
D||29,732 -4,733
D||38,741 56,741
F||147,389 202,388 204,476 205,566 97,566 92,398 99,390 147,389
F||150,547 123,547 118,545 116,541 114,417 115,413 120,410 180,409 183,414 186,540 180,546 150,547
F||202,388 232,357
F||57,359 93,393
F||146,358 147,409
F||237,476 184,476
F||239,597 205,566
F||151,598 150,547
F||63,599 97,566
F||95,479 115,478
F||-125,723 -102,723 -86,721 -68,696 -62,692 -50,692 -42,696 -38,704 -42,748 -34,769 -45,786 -44,796 -37,810 -39,821 -55,833 -75,833 -108,799 -108,786 -92,764 -87,743 -102,723 -106,702 -98,674 -113,644 -108,629 -93,623 -73,636 -76,678 -68,696
F||-321,-106 -300,-45 -246,2 -196,29 -126,43 -106,58 -96,75 -90,130 -64,142 -45,160
F||-13,95 -2,150 14,180 16,211 28,235
T||-329,145 -270,142
T||-331,247 -327,244 -269,243
`,H_={A:9,S:9.5,M:8,B:7,C:5,D:5.5,F:2.6,T:2},Yd=z_.trim().split(`
`).map(i=>{let[t,e,n]=i.split("|");return{k:t,n:e,w:H_[t],p:zt(n)}}),sl=[{id:"bupati",n:"KANTOR BUPATI TANGERANG",f:5,c:15325578,t:16052706,a:10469178,r:9060138,door:[40,5],p:zt("46,-2 46,5 34,5 34,-2 7,-1 7,-29 33,-29 33,-38 46,-38 46,-30 71,-30 72,-2")},{id:"dprd",n:"DPRD KABUPATEN TANGERANG",f:2,fh:4.6,c:15195602,t:8004672,a:8004672,r:6103090,roof:"tajug",door:[100,-103],p:zt("108,-113 107,-138 128,-138 129,-116 158,-117 159,-90 131,-89 131,-65 110,-65 110,-93 100,-92 100,-113")},{id:"gsg",n:"GEDUNG SERBAGUNA PEMDA",f:2,fh:5,c:15656660,t:12159562,a:12159562,r:8141608,door:[-16,-101],p:zt("-64,-118 -28,-118 -28,-105 -16,-105 -16,-98 -28,-98 -28,-84 -63,-83 -63,-90 -74,-96 -74,-104 -64,-111")},{id:"inspek",n:"INSPEKTORAT",f:3,c:14935778,t:16777215,a:3960463,r:8600874,door:[4,-239],p:zt("-24,-254 -7,-255 -6,-251 15,-251 15,-240 -6,-239 -5,-222 -23,-221")},{id:"bappeda",n:"BAPPEDA",f:3,c:15260864,t:16777215,a:7180106,r:8600874,door:[70,-239],p:zt("60,-255 101,-255 101,-221 79,-221 79,-240 60,-239")},{id:"duk",n:"DINAS KEPENDUDUKAN DAN PENCATATAN SIPIL",f:4,c:14279398,t:16777215,a:3112844,r:10134182,roof:"flat",door:[82,298],p:zt("81,263 195,258 198,329 84,334")},{id:"pu",n:"DINAS PEKERJAAN UMUM",f:4,c:15720624,t:16775920,a:13933098,r:8798252,door:[20,304],p:zt("-49,328 -50,316 -63,316 -63,307 -76,307 -76,331 -102,331 -103,288 -95,282 -77,281 -77,289 -64,289 -64,269 -17,268 -17,290 -3,290 -3,280 14,280 20,289 20,329 -3,329 -3,306 -17,306 -16,315 -31,315 -31,328")},{id:"polresta",n:"POLRESTA TANGERANG",f:3,c:14207920,t:7031340,a:7031340,r:4928038,door:[-64,186],p:zt("-128,181 -128,192 -121,197 -100,202 -87,202 -72,198 -64,192 -64,181 -73,176 -85,172 -103,172 -120,176")},{id:"pustaka",n:"PERPUSTAKAAN DAN ARSIP",f:4,c:14866150,t:16777215,a:8215194,r:8798252,door:[-140,320],p:zt("-172,302 -140,302 -140,337 -172,338")},{id:"dinkes",n:"DINAS KESEHATAN",f:3,c:15134950,t:16777215,a:4168298,r:8798252,door:[-206,328],p:zt("-237,305 -210,305 -210,313 -206,313 -206,343 -209,350 -235,350 -239,346 -239,314")},{id:"dindik",n:"DINAS PENDIDIKAN",f:3,c:15788240,t:16777215,a:3826344,r:8798252,door:[-202,372],p:zt("-240,353 -206,353 -206,365 -202,365 -202,379 -206,379 -206,389 -239,389 -243,383 -243,364")},{id:"bpn",n:"KANTOR PERTANAHAN ATR/BPN",f:4,c:15392710,t:9067050,a:9067050,r:8141608,door:[-156,520],p:zt("-221,504 -156,503 -155,543 -220,544")},{id:"gor",n:"GOR PEMDA TIGARAKSA",f:2,fh:5.5,c:14147042,t:3826344,a:13124910,r:7309204,roof:"flat",door:[-143,454],p:zt("-183,442 -143,441 -142,467 -183,467")},{id:"gbi",n:"",f:3,c:15130838,t:16777215,a:8022618,r:8141608,door:[20,540],p:zt("20,577 21,589 -14,589 -14,578 4,577 4,488 20,488")},{id:"satpol",n:"SATPOL PP",f:2,c:14209720,t:5921338,a:5921338,r:6044202,door:[13,640],p:zt("2,634 14,634 13,652 -23,652 -25,621 2,622")},{id:"pa",n:"PENGADILAN AGAMA TIGARAKSA",f:2,fh:5,c:15921126,t:16777215,a:3828298,r:4151876,door:[23,715],col:1,p:zt("-10,702 23,701 23,729 -10,729")},{id:"kodim",n:"KODIM 0510 / TIGARAKSA",f:2,c:10135162,t:15328976,a:4872754,r:4870710,door:[27,792],p:zt("-12,781 -12,803 27,802 27,782")},{id:"jaksa",n:"KEJAKSAAN NEGERI",f:3,c:15262418,t:6969898,a:6969898,r:6042404,door:[108,662],p:zt("113,643 122,643 122,639 133,639 133,683 124,683 124,680 113,680 113,670 108,670 108,653 113,653")},{id:"kemenag",n:"KEMENTERIAN AGAMA",f:3,c:14871768,t:16777215,a:3115594,r:6042404,door:[99,808],p:zt("105,791 129,791 129,824 105,824 105,812 99,812 99,804 105,804")},{id:"ruko1",n:"RUKO FOTOKOPI",f:3,c:15259328,t:16777215,a:13133102,r:10134182,roof:"flat",door:[2,420],p:zt("-2,374 -1,465 2,465 2,474 18,475 15,374")},{id:"polres",n:"POLRES",f:2,c:14207920,t:7031340,a:7031340,r:4928038,door:[-31,655],p:zt("-56,674 -30,673 -32,636 -57,637")},{id:"pemuda",n:"GRAHA PEMUDA",f:2,c:15260864,t:16777215,a:13124910,r:8600874,door:[-243,194],p:zt("-253,162 -232,162 -233,194 -254,193")},{id:"arsip",n:"",f:1,c:13224384,t:8947848,a:8947848,r:8227472,roof:"flat",p:zt("-253,507 -232,507 -232,537 -253,537")},{id:"g1",n:"",f:2,c:14735560,t:16777215,a:8030874,r:8798252,p:zt("-219,442 -193,441 -193,465 -219,465")},{id:"g2",n:"",f:1,c:15789536,t:16777215,a:4164202,r:3107418,p:zt("-14,488 1,488 1,523 -14,523")},{id:"g3",n:"",f:2,c:14735560,t:16777215,a:8030874,r:8798252,p:zt("-251,438 -228,438 -227,461 -250,462")},{id:"g4",n:"",f:2,c:14342344,t:16777215,a:8030874,r:8798252,p:zt("-252,395 -229,395 -229,420 -252,421")},{id:"latif",n:"MASJID JAMI' AL LATIF",f:1,fh:5,c:15921898,t:4164202,a:4164202,r:4155994,mini:1,p:zt("-248,215 -231,223 -239,239 -256,231")},{id:"bpnm",n:"MASJID BPN",f:1,fh:5,c:15921898,t:4164202,a:4164202,r:4155994,mini:1,p:zt("-246,480 -225,483 -227,500 -248,497")},{id:"dpmptsp",n:"DPMPTSP",f:3,c:14869210,t:16777215,a:3826344,r:8600874,door:[-150,-186],p:zt("-172,-208 -128,-208 -128,-186 -172,-186")},{id:"bpkad",n:"BPKAD",f:3,c:15260864,t:16777215,a:7180106,r:8600874,door:[-232,-186],p:zt("-254,-210 -210,-210 -210,-186 -254,-186")}],ke=(i,t,e,n,s,r,a,o)=>Array.from({length:s},(l,c)=>[i+(e-i)*c/(s-1),t+(n-t)*c/(s-1),r,a,o]),Kd=[...ke(-324,361,-284,360,8,6,11,-1),...ke(-324,380,-301,379,5,6,11,-1),...ke(-300,400,-298,457,11,11,6,-2),...ke(-300,471,-296,597,23,11,6,-2),...ke(-282,376,-279,457,15,11,6,-2),...ke(-282,470,-278,596,23,11,6,-2),...ke(-325,627,-279,625,9,6,11,-1),...ke(-239,625,-136,622,19,6,11,-1),...ke(-324,645,-278,644,9,6,11,-1),...ke(-239,643,-135,641,19,6,11,-1),...ke(-327,668,-293,667,7,6,11,-1),...ke(-222,669,-135,667,16,6,11,-1),...ke(-327,686,-321,686,2,6,11,-1),...ke(-221,688,-135,685,16,6,11,-1),...ke(-278,664,-276,739,14,11,6,-1),...ke(-241,719,-154,716,16,6,11,-1),...ke(-240,737,-154,735,16,6,11,-1),...ke(-326,741,-255,808,18,6,11,44),...ke(-238,765,-134,762,19,6,11,-1),...ke(-237,783,-134,781,19,6,11,-1),...ke(-235,814,-131,811,19,6,11,-1),...ke(-234,832,-131,830,19,6,11,-1),...ke(261,679,261,803,15,12,8,0),...zt(`-302,390,11,6,-2 -292,710,11,11,-1 -292,724,15,12,-1 -271,628,7,17,-1 -276,880,7,11,-11 -259,271,8,8,0 -259,876,8,11,-11 -268,878,6,11,-11
  -249,556,12,10,-1 -258,635,8,15,-1 -250,875,6,12,-11 -237,206,31,12,0 -242,283,27,13,0 -241,875,10,13,-11 -232,555,10,8,-1 -230,574,29,13,-1
  -233,674,14,8,-1 -233,683,13,7,-1 -232,692,13,8,-1 -229,874,9,11,-11 -231,968,10,9,-12 -222,285,9,11,1 -211,870,5,8,-11 -219,873,6,13,-11
  -213,922,11,6,-26 -209,864,9,10,-11 -205,883,8,14,-2 -208,929,16,7,-26 -206,941,16,9,-26 -200,963,9,14,-12 -187,975,7,10,-12 -183,408,8,9,-1
  -183,916,7,11,-3 -168,867,8,20,1 -174,916,7,10,-3 -165,917,10,9,-3 -172,953,11,14,-12 -152,867,11,22,1 -147,575,9,9,-1 -147,591,12,12,-1
  -146,724,7,12,-1 -140,736,6,8,-1 -147,736,7,8,-1 -141,867,8,24,1 -148,925,9,13,-13 -138,724,7,12,-1 -129,862,9,14,1 -129,880,11,14,1
  -115,532,8,5,-1 -103,215,11,16,1 -113,379,20,8,-1 -114,409,19,7,0 -113,419,13,8,-1 -113,434,18,9,-1 -111,515,20,7,-1 -111,523,18,8,-1
  -112,540,11,7,-1 -111,571,13,5,-1 -108,579,17,9,-1 -108,589,14,9,-1 -110,861,10,14,1 -110,880,10,14,1 -104,964,7,9,16 -96,408,15,19,-1
  -92,434,14,9,-1 -85,584,22,16,-1 -84,897,8,14,4 -87,917,8,11,1 -85,946,8,7,-3 -77,877,15,14,-5 -72,899,9,9,1 -75,932,13,10,-2
  -59,863,9,11,-5 -60,888,11,11,0 -60,971,8,10,-9 -54,902,11,7,-7 -51,910,16,7,-7 -35,482,8,10,-1 -33,540,19,18,-1 -39,587,41,11,-1
  -33,859,16,8,7 -35,935,18,7,-7 -34,944,19,7,-7 -32,954,13,12,-7 -39,975,23,7,-9 -29,873,12,12,5 -26,902,9,13,-5 -8,453,8,12,-1
  -7,878,11,17,-4 -10,893,17,9,-4 -8,910,11,13,-5 -6,540,17,11,-1 -3,961,17,17,25 16,901,26,14,-3 25,942,15,10,2 22,953,9,11,2 40,952,8,15,2
  35,981,15,9,-3 52,920,9,7,-15 53,954,13,9,2 47,968,16,9,-3 59,934,9,16,-15 101,-409,9,11,12 113,-396,9,11,5 134,-404,6,7,3 133,-392,7,12,2
  148,-402,15,8,3 145,-388,9,12,3 157,-388,11,13,5 178,-398,10,9,3 195,-413,12,20,10 258,633,13,8,-1 258,642,13,10,-1 259,650,13,7,-1
  262,668,12,10,-1 267,866,22,22,1 271,-323,12,10,11 281,616,9,12,-2 272,616,8,12,-2 279,818,8,20,-3 288,-303,9,5,15`)],jd=[zt("-321,-91 -320,-77 -311,-52 -299,-34 -246,11 -196,38 -126,52 -116,56 -106,66 -104,72 -98,136 -94,143 -64,152 -50,167 -42,171 -16,177 -7,186 -2,213 5,211 10,205 11,196 8,184 -6,154 -13,111 -24,81 -38,64 -57,52 -110,26 -146,11 -155,2 -163,-13 -173,-25 -203,-31 -215,-40 -253,-71 -264,-96 -278,-105 -286,-108 -300,-104 -316,-96"),zt("165,133 97,149 82,162 80,191 82,235 92,244 148,238 169,239 169,224 175,217 176,207 183,201 199,199 203,201 199,146 186,137")],ze={alun:zt("68,370 224,366 230,586 74,590"),tamanKota:zt("-126,606 -69,605 -66,685 -24,687 -20,818 30,818 31,844 -39,844 -122,843"),masjid:zt("89,843 178,841 178,864 103,867 90,875 77,888 77,902 66,905 66,876 81,865 85,848"),lapangan:zt("-9,-65 6,-49 85,-49 98,-69 98,-135 84,-157 -8,-153 -15,-130"),situ:zt("-286,-108 -227,-101 -154,-99 -91,-85 -81,-46 -55,-9 30,55 37,67 34,104 21,123 25,138 40,147 43,359 -26,361 23,325 16,276 -13,259 -18,236 -2,213 11,196 -13,111 -57,52 -146,11 -203,-31 -264,-96"),kota:zt("279,-110 254,0 203,68 137,115 65,135 52,146 53,189 77,193 80,162 97,149 165,133 199,146 218,146 308,38 356,-97 342,-111"),aspirasi:zt("250,-167 180,-141 173,-94 189,-68 252,-51 259,-93"),anak:zt("252,-51 226,18 166,78 128,101 65,114 53,103 58,55 139,-17 169,-65 189,-68"),pemda:zt("4,-349 -60,-282 41,-258 102,-264 149,-295 30,-377"),wareng:zt("279,-110 342,-111 344,-268 293,-282 146,-373 123,-330 227,-248 266,-171"),polres:zt("-272,74 -140,202 -130,601 -258,601 -266,425"),olahraga:zt("-303,-292 -83,-300 -14,-374 0,-549 -5,-738 -382,-650"),kosong:zt("236,601 142,602 145,685 143,715 84,715 81,684 67,684 69,790 146,780 147,826 245,835")},eu=[zt("99,342 201,337 203,332 200,262 198,340 81,342"),zt("90,866 216,864 212,925 190,955 121,962 88,915"),zt("-20,-2 90,-2 80,40 55,54 32,54 0,24")];var V_=new I,Cs=new Dt,Pv=new I,$d=new Wt,De=class{constructor(t=150){this.tile=t,this.maps=new Map,this.m=new Gt,this.setAt(0,0,0,0),this.lite=!1}setAt(t,e,n,s=0,r=1){return this.m.makeRotationY(s),r!==1&&this.m.scale(V_.set(r,r,r)),this.m.setPosition(t,e,n),this.dirty()}setMatrix(t){return this.m.copy(t),this.dirty()}dirty(){return $d.getNormalMatrix(this.m),this.nm=$d.clone(),this.key=this.tile?`${Math.floor(this.m.elements[12]/this.tile)},${Math.floor(this.m.elements[14]/this.tile)}`:"0",this}buf(t){let e=t+"|"+this.key,n=this.maps.get(e);return n||this.maps.set(e,n={mat:t,p:[],n:[],u:[],c:[],i:[],v:0}),n}vert(t,e,n,s,r,a,o,l,c){let h=this.m.elements,u=this.nm.elements;t.p.push(h[0]*e+h[4]*n+h[8]*s+h[12],h[1]*e+h[5]*n+h[9]*s+h[13],h[2]*e+h[6]*n+h[10]*s+h[14]);let f=u[0]*r+u[3]*a+u[6]*o,d=u[1]*r+u[4]*a+u[7]*o,p=u[2]*r+u[5]*a+u[8]*o,x=Math.hypot(f,d,p)||1;return t.n.push(f/x,d/x,p/x),t.u.push(l,c),t.c.push(Cs.r,Cs.g,Cs.b),t.v++}box(t,e,n,s,r,a,o,l,c=0,h=0,u=0){if(this.lite&&(r<.09)+(a<.09)+(o<.09)>1)return;Cs.set(l);let f=this.buf(t),d=Math.cos(c),p=Math.sin(c),x=r/2,g=a/2,m=o/2,y=Math.cos(h),_=Math.sin(h),v=Math.cos(u),w=Math.sin(u),b=(A,S,M)=>{let C=A*v-S*w,N=A*w+S*v,B=N*y-M*_,F=N*_+M*y;return[C*d+F*p,B,-C*p+F*d]},T=[[0,0,1,r,a],[0,0,-1,r,a],[1,0,0,o,a],[-1,0,0,o,a],[0,1,0,r,o],[0,-1,0,r,o]];for(let[A,S,M,C,N]of T){let B=M||(S?1:0),F=A?-A:0,D=0,U=S?0:1,G=S?-S:0,V=b(A,S,M),K=f.v;for(let[nt,lt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let pt=b(A*x+B*nt*x+D*lt*x,S*g+U*lt*g,M*m+F*nt*m+G*lt*m);this.vert(f,e+pt[0],n+g+pt[1],s+pt[2],V[0],V[1],V[2],(nt+1)/2*C,(lt+1)/2*N)}f.i.push(K,K+1,K+2,K,K+2,K+3)}}quad(t,e,n,s,r,a,o,l){Cs.set(o);let c=this.buf(t),h=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],u=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],f=[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]],d=Math.hypot(...f)||1;f=f.map(y=>y/d);let p=f[0]*a[0]+f[1]*a[1]+f[2]*a[2]<0;p&&(f=f.map(y=>-y));let x=Math.hypot(...h),g=Math.hypot(...u);l=l||[[0,0],[x,0],[x,g],[0,g]];let m=c.v;[e,n,s,r].forEach((y,_)=>this.vert(c,y[0],y[1],y[2],f[0],f[1],f[2],l[_][0],l[_][1])),p?c.i.push(m,m+2,m+1,m,m+3,m+2):c.i.push(m,m+1,m+2,m,m+2,m+3)}tri(t,e,n,s,r,a){this.quad(t,e,n,s,s,r,a)}poly(t,e,n,s,r=1){Cs.set(s);let a=this.buf(t),o=ui.triangulateShape(e.map(c=>new tt(c[0],c[1])),[]),l=a.v;e.forEach(c=>this.vert(a,c[0],n,c[1],0,r,0,c[0],c[1]));for(let[c,h,u]of o){let f=e[c],d=e[h],p=e[u];(d[0]-f[0])*(p[1]-f[1])-(d[1]-f[1])*(p[0]-f[0])<0==r>0?a.i.push(l+c,l+h,l+u):a.i.push(l+c,l+u,l+h)}}geom(t,e,n,s=0,r=0,a=0,o=0,l=0,c=0,h=1,u=h,f=h){let d=this.m.clone(),p=this.nm,x=new Gt().compose(new I(s,r,a),new Ye().setFromEuler(new Qe(o,l,c)),new I(h,u,f));this.m.multiply(x),this.nm=new Wt().getNormalMatrix(this.m),Cs.set(n);let g=this.buf(t),m=e.attributes.position,y=e.attributes.normal,_=e.attributes.uv,v=g.v;for(let w=0;w<m.count;w++)this.vert(g,m.getX(w),m.getY(w),m.getZ(w),y.getX(w),y.getY(w),y.getZ(w),_?_.getX(w):0,_?_.getY(w):0);if(e.index)for(let w=0;w<e.index.count;w++)g.i.push(v+e.index.getX(w));else for(let w=0;w<m.count;w++)g.i.push(v+w);this.m.copy(d),this.nm=p}cyl(t,e,n,s,r,a,o,l,c=10,h=0,u=0){if(this.lite){if(r<.028)return;c=Math.min(c,r>3?20:6)}this.geom(t,W_(r,a,o,c),l,e,n+o/2,s,h,0,u)}ball(t,e,n,s,r,a,o=1,l=12){this.geom(t,q_(l),a,e,n,s,0,0,0,r,r*o,r)}build(t,e,{cast:n=!0,receive:s=!0}={}){let r=[];for(let a of this.maps.values()){let o=new oe;o.setAttribute("position",new Ut(a.p,3)),o.setAttribute("normal",new Ut(a.n,3)),o.setAttribute("uv",new Ut(a.u,2)),o.setAttribute("color",new Ut(a.c,3)),o.setIndex(a.i);let l=new qt(o,t[a.mat]);l.castShadow=n,l.receiveShadow=s,l.matrixAutoUpdate=!!e.dynamicChildren,e.add(l),r.push(l)}return this.maps.clear(),r}},G_={},W_=(i,t,e,n)=>G_[[i,t,e,n]]||=new Ge(t,i,e,n),X_={},q_=i=>X_[i]||=new Re(1,i,Math.max(6,i*.7|0));function rl(i,t,e,n){let s=i.lite,r=kn(t),a=e.fh||3.7,o=.55,l=o+e.f*a,c=e.burn||0;return i.poly("conc",Sn(r,1.4),.16,12170408),r.forEach((h,u)=>{let f=r[(u+1)%r.length],d=f[0]-h[0],p=f[1]-h[1],x=Math.hypot(d,p);if(x<.3)return;let g=d/x,m=p/x,y=m,_=-g,v=Math.atan2(-m,g),w=(M,C)=>[h[0]+g*M+y*C,h[1]+m*M+_*C];i.quad("wall",[h[0],0,h[1]],[f[0],0,f[1]],[f[0],l,f[1]],[h[0],l,h[1]],[y,0,_],e.c);let[b,T]=w(x/2,.06);i.box("conc",b,0,T,x+.3,o,.3,7236196,v);for(let M=1;M<=e.f;M++){let[C,N]=w(x/2,.16);i.box("conc",C,o+M*a-.38,N,x+.55,.34,.55,e.t,v),M<e.f&&x>5&&n()<.75&&i.box("wall",...nu(w(x/2,.12),o+M*a),x*.96,.75,.22,e.a,v)}if(x<2.6)return;let A=Math.max(1,Math.floor(x/3.5)),S=x/A;for(let M=0;M<=A;M++){let[C,N]=w(Math.min(Math.max(M*S,.2),x-.2),.14);i.box("wall",C,o,N,.42,l-o-.3,.42,e.t,v)}for(let M=0;M<e.f;M++)for(let C=0;C<A;C++){if(e.door&&M===0){let[lt,pt]=w((C+.5)*S,0);if(Math.hypot(lt-e.door[0],pt-e.door[1])<5){let[Ft,X]=w((C+.5)*S,.1);i.box("glass",Ft,o,X,S-.8,2.9,.12,2109498,v);for(let st of[-.5,0,.5]){let[xt,ot]=w((C+.5)*S+st*(S-.8),.2);i.box("flat",xt,o,ot,.09,2.9,.08,12106944,v)}continue}}let N=o+M*a+.95+(M?.1:0),B=a-1.95,F=S-1.15,[D,U]=w((C+.5)*S,.05),G=n(),V=G<.1+c*.4;i.box(V?"lit":"glass",D,N,U,F,B,.1,V?n()<.5?16742952:16760944:G>.84?328965:[1911603,2372924,1582124][n()*3|0],v);let[K,nt]=w((C+.5)*S,.13);if(i.box("flat",K,N-.12,nt,F+.24,.12,.36,e.t,v),!s){if(i.box("flat",K,N+B,nt,F+.2,.1,.24,e.t,v),i.box("flat",K,N,nt,.07,B,.1,14211804,v),i.box("flat",K,N+B*.68,nt,F,.06,.1,14211804,v),G>.6&&G<.7){let[lt,pt]=w((C+.5)*S+F*.2,.5);i.box("flat",lt,N-.78,pt,.85,.56,.34,14869212,v),i.box("flat",...nu(w((C+.5)*S+F*.2-.12,.69),N-.72),.44,.44,.03,3816768,v)}!e.clean&&(V||G>.93)&&i.box("wall",...nu(w((C+.5)*S,.1),N+B),F*.9,a*.32,.06,1775380,v)}}}),Y_(i,r,l,e,n),e.door&&K_(i,r,e,l),l}var nu=([i,t],e)=>[i,e,t];function Y_(i,t,e,n,s){if(n.roof==="flat"){i.poly("conc",t,e-.05,9341570);let c=Sn(t,.3);c.forEach((f,d)=>{let p=c[(d+1)%c.length],x=Math.hypot(p[0]-f[0],p[1]-f[1]);i.box("wall",(f[0]+p[0])/2,e-.1,(f[1]+p[1])/2,x+.3,1.2,.3,n.a,Math.atan2(-(p[1]-f[1]),p[0]-f[0]))});let[h,u]=el(t);for(let f=0;f<4;f++){let d=h+(s()-.5)*14,p=u+(s()-.5)*8;i.box("flat",d,e,p,1.6,1.2,1.2,12106424),i.cyl("flat",d+3,e,p,.8,.8,1.7,14711338,12)}return}let r=Sn(t,1.5),a=n.roof==="tajug"?[[4.2,3.2],[4.5,4],[3,4.6]]:[[7,4.2]],o=r,l=e-.15;i.poly("wall",r,l-.02,14209216,-1),r.forEach((c,h)=>{let u=r[(h+1)%r.length],f=Math.hypot(u[0]-c[0],u[1]-c[1]);f>.3&&i.box("flat",(c[0]+u[0])/2,l-.18,(c[1]+u[1])/2,f+.1,.34,.12,15789280,Math.atan2(-(u[1]-c[1]),u[0]-c[0]))});for(let[c,h]of a){let[u,f]=Vd(o,c),d=h*f/c;if(f<.8)break;o.forEach((p,x)=>{let g=(x+1)%o.length,m=o[g],y=u[x],_=u[g],v=Math.hypot(m[0]-p[0],m[1]-p[1]);if(v<.05)return;let w=(m[1]-p[1])/v,b=-(m[0]-p[0])/v,T=Math.hypot(d,f),A=N=>(N[0]-p[0])*(m[0]-p[0])/v+(N[1]-p[1])*(m[1]-p[1])/v;i.quad("roof",[p[0],l,p[1]],[m[0],l,m[1]],[_[0],l+d,_[1]],[y[0],l+d,y[1]],[w,1,b],n.r,[[0,0],[v,0],[A(_),T],[A(y),T]]);let S=y[0]-p[0],M=y[1]-p[1],C=Math.hypot(S,M,d);i.box("roof",(p[0]+y[0])/2,l+d/2-.02,(p[1]+y[1])/2,C,.22,.34,n.r,Math.atan2(-M,S),0,Math.asin(d/C))}),l+=d,o=u,n.roof==="tajug"&&i.poly("roof",Sn(u,.1),l,n.r)}if(i.poly("roof",o,l,n.r),n.roof==="tajug"){let[c,h]=el(o);i.cyl("flat",c,l,h,.5,.1,3,14200912,8)}}function K_(i,t,e,n){let s=null;if(t.forEach((g,m)=>{let y=t[(m+1)%t.length],_=Math.hypot(y[0]-g[0],y[1]-g[1]);if(_<5)return;let v=(y[0]-g[0])/_,w=(y[1]-g[1])/_,b=(e.door[0]-g[0])*v+(e.door[1]-g[1])*w;b=Math.min(Math.max(b,4),_-4);let T=g[0]+v*b,A=g[1]+w*b,S=Math.hypot(T-e.door[0],A-e.door[1]);(!s||S<s.d)&&(s={d:S,x:T,z:A,ux:v,uz:w,L:_})}),!s)return;let{x:r,z:a,ux:o,uz:l}=s,c=l,h=-o,u=Math.atan2(-l,o),f=Math.min(13,s.L-.6),d=5,p=(g,m)=>[r+o*g+c*m,a+l*g+h*m],x=(g,m,y,_,v,w,b,T)=>{let[A,S]=p(m,_);i.box(g,A,y,S,v,w,b,T,u)};x("conc",0,0,d/2,f,.5,d,12104358),x("conc",0,0,d+.3,f,.33,.6,11051672),x("conc",0,0,d+.8,f,.16,.6,9998984);for(let g of[-f/2+.6,-f/6,f/6,f/2-.6])x("wall",g,.5,d-.6,.6,3.6,.6,e.t),x("conc",g,.5,d-.6,.85,.4,.85,5591114);x("wall",0,4.1,d/2+.1,f+1,.9,d+1,e.a),x("conc",0,5,d/2+.1,f+1.4,.18,d+1.4,e.t),e.signAt=[...p(0,d+.63),u,f+.6],e.porch=[p(-f/2,0),p(f/2,0),p(f/2,d),p(-f/2,d)]}function Xn(i,t,e,n,s,r,a,o,l="#1d3b2a",c="#ffe9a8",h){let u=new qt(new sn(r,a),new Fe({map:Wd(o,l,c,1024,Math.max(64,Math.round(1024*a/r)),h),roughness:.6,emissive:16777215,emissiveIntensity:.12}));return u.material.emissiveMap=u.material.map,u.position.set(t,e,n),u.rotation.y=s,i.add(u),u}function Jd(i,t,e,n){let s=new De(0),r=139.5,a=906.5,o=-Math.atan2(26,52);s.setAt(r,0,a,o);let l=15986402,c=16776693,h=8372388,u=13616820,f=12160872,d=58,p=46;s.box("conc",0,0,0,d+9,.35,p+9,u),s.box("conc",0,.35,0,d+7.6,.35,p+7.6,14209216),s.box("conc",0,.7,0,d+6.2,.35,p+6.2,u),s.box("conc",0,1.05,0,d+4.8,.4,p+4.8,14867147),s.box("wall",0,.3,0,d+6,.5,p+6,h);let x=1.45,g=9.2;s.box("wall",0,x,0,d-11,g,p-11,l);let m=(D,U,G)=>{let V=Math.cos(G),K=Math.sin(G),nt=(Ft,X)=>[Ft*V+X*K,-Ft*K+X*V],lt=Math.round(D/5.2),pt=D/lt;for(let Ft=0;Ft<=lt;Ft++){let X=-D/2+Ft*pt,[st,xt]=nt(X,U);s.box("wall",st,x,xt,1,g,1,c,G),s.box("conc",st,x,xt,1.45,.7,1.45,u,G),s.box("wall",st,x+g-1,xt,1.5,.35,1.5,l,G);let[ot,Rt]=nt(X,U-5.1);s.box("wall",ot,x,Rt,.8,g,.5,c,G)}for(let Ft=0;Ft<lt;Ft++){let X=-D/2+(Ft+.5)*pt,st=Math.abs(Ft-(lt-1)/2)<1.6,[xt,ot]=nt(X,U);s.box("wall",xt,x+g-.9,ot,pt-.9,.9,.5,l,G);let Rt=(Bt,J,rt,k)=>{let wt=nt(rt,U+.05),at=nt(k,U+.05);s.quad("lattice",[wt[0],Bt,wt[1]],[at[0],Bt,at[1]],[at[0],J,at[1]],[wt[0],J,wt[1]],[K,0,V],16777215)};if(Rt(x+(st?5.4:3.4),x+g-.9,X-pt/2+.5,X+pt/2-.5),!st){Rt(x+1.1,x+3.4,X-pt/2+.5,X-pt/2+1.4),Rt(x+1.1,x+3.4,X+pt/2-1.4,X+pt/2-.5);let[Bt,J]=nt(X,U);s.box("wall",Bt,x+1,J,pt-1,.14,.3,c,G);for(let rt=-2;rt<=2;rt++){let[k,wt]=nt(X+rt*.62,U);s.box("wall",k,x,wt,.13,1,.13,c,G)}}let[Ot,Nt]=nt(X,U-5.45);s.box("glass",Ot,x+.1,Nt,pt-1.7,4.2,.2,2110010,G),s.box("lit",...(()=>{let[Bt,J]=nt(X,U-5.4);return[Bt,x+5,J]})(),pt-2.2,2.4,.12,16757850,G),s.quad("lattice",...(()=>{let Bt=nt(X-pt/2+1.1,U-5.25),J=nt(X+pt/2-1.1,U-5.25);return[[Bt[0],x+5,Bt[1]],[J[0],x+5,J[1]],[J[0],x+7.4,J[1]],[Bt[0],x+7.4,Bt[1]]]})(),[K,0,V],16777215)}};m(d-1,p/2-.5,0),m(d-1,p/2-.5,Math.PI),m(p-1,d/2-.5,Math.PI/2),m(p-1,d/2-.5,-Math.PI/2);let y=x+g,_=[[-d/2,-p/2],[d/2,-p/2],[d/2,p/2],[-d/2,p/2]],v=_.map(([D,U])=>[D+Math.sign(D)*4.2,U+Math.sign(U)*4.2]);_.forEach((D,U)=>{let G=_[(U+1)%4],V=v[U],K=v[(U+1)%4],nt=Math.sign(D[0]+G[0])*(D[0]===G[0]?1:0),lt=Math.sign(D[1]+G[1])*(D[1]===G[1]?1:0);s.quad("conc",[D[0],y,D[1]],[G[0],y,G[1]],[K[0],y+2.6,K[1]],[V[0],y+2.6,V[1]],[nt,-.8,lt],f),s.box("wall",(V[0]+K[0])/2,y+2.5,(V[1]+K[1])/2,nt?.5:d+8.9,.7,nt?p+8.9:.5,c)}),s.box("conc",0,y+2.3,0,d+8.2,.3,p+8.2,12170150);for(let D=0;D<30;D++)for(let U of[-1,1])s.box("wall",-d/2-3.5+D*(d+7)/29,y+3.2,U*(p/2+4.2),1,.7,.3,c);for(let D=0;D<24;D++)for(let U of[-1,1])s.box("wall",U*(d/2+4.2),y+3.2,-p/2-3.5+D*(p+7)/23,.3,.7,1,c);let w=y+2.6;s.box("wall",0,w,0,36,4.6,32,l),s.box("wall",0,w+4.6,0,37.4,.5,33.4,c);for(let D=0;D<11;D++)for(let U of[-1,1])s.box("lit",-15+D*3,w+1,U*16.02,1.7,2.6,.1,16757850),s.box("wall",-16.5+D*3,w,U*16.1,.4,4.6,.4,c);for(let D=0;D<9;D++)for(let U of[-1,1])s.box("lit",U*18.02,w+1,-12+D*3,.1,2.6,1.7,16757850);s.cyl("wall",0,w+5,0,14.6,14.2,1.9,c,48);for(let D=0;D<32;D++){let U=D/32*6.283;s.box("glass",Math.cos(U)*14.35,w+5.35,Math.sin(U)*14.35,.2,1.1,1.3,1919590,-U)}let b=new qt(new Re(14,64,32,0,6.2832,0,Math.PI/2),new Fe({map:e.dome,roughness:.28,metalness:.25,envMapIntensity:1.3}));e.dome.repeat.set(2,1),b.scale.y=.74,b.position.set(r,w+6.9,a),b.castShadow=!0,i.add(b);let T=w+6.9+10.3;s.cyl("flat",0,T-.3,0,.9,.5,1,15260064,16),s.ball("gold",0,T+1.5,0,.75,15779936),s.cyl("gold",0,T+2,0,.16,.05,6,15779936,8),s.ball("gold",0,T+3.6,0,.42,15779936),s.geom("gold",new Gn(.55,.1,6,20,4.7),15779936,0,T+8.3,0,0,0,-.8),s.build(t,i);let A=167,S=936,M=new De(0);M.setAt(A,0,S,o);let C=0;M.box("conc",0,0,0,8,1.4,8,u),C=1.4;let N=(D,U,G,V,K="wall")=>{M.cyl(K,0,C,0,D,U,G,V,8),C+=G},B=D=>{M.cyl("wall",0,C,0,D*.62,D,1.1,c,8),C+=1.1,M.cyl("conc",0,C,0,D+.15,D+.15,.22,u,8);for(let U=0;U<24;U++){let G=U/24*6.283;M.box("wall",Math.cos(G)*D*.95,C+.2,Math.sin(G)*D*.95,.12,1,.12,c)}M.cyl("wall",0,C+1.15,0,D,D,.14,c,8)};N(3.6,3.1,12,l),B(4.3),N(2.9,2.6,14,l),B(3.8),N(2.4,2.1,11,l),B(3.3);for(let D=0;D<8;D++){let U=D/8*6.283+.39;M.box("wall",Math.cos(U)*1.8,C,Math.sin(U)*1.8,.45,5,.45,c,-U)}M.cyl("lit",0,C,0,1.1,1.1,5,16760944,8),C+=5,M.cyl("wall",0,C,0,2.4,2.9,.9,c,8),C+=.9,M.geom("blue",new Re(2.3,20,10,0,6.3,0,1.571),2783408,0,C,0,0,0,0,1,1.35,1),C+=3,M.cyl("gold",0,C,0,.14,.04,5,15779936,6),M.ball("gold",0,C+1,0,.4,15779936);for(let D=5;D<40;D+=4)for(let U=0;U<4;U++){let G=U*1.571+.39;M.box("glass",Math.cos(G)*(3.35-D*.025),D,Math.sin(G)*(3.35-D*.025),.5,1.6,.5,1582124,-G)}M.build(t,i),n.addPoly(ft(A,S,8,8,o),40),n.addPoly(ft(r,a,d+9,p+9,o),.35,"step"),n.addPoly(ft(r,a,d+7.6,p+7.6,o),.7,"step"),n.addPoly(ft(r,a,d+6.2,p+6.2,o),1.05,"step"),n.addPoly(ft(r,a,d+4.8,p+4.8,o),1.45,"step"),n.addPoly(ft(r,a,d-11,p-11,o),11);{let D=Math.cos(o),U=Math.sin(o),G=(V,K)=>n.addPoly(ft(r+V*D+K*U,a-V*U+K*D,1.1,1.1,o),10);for(let V=0;V<=11;V++)for(let K of[-22.5,22.5])G(-28.5+V*57/11,K);for(let V=1;V<9;V++)for(let K of[-28.5,28.5])G(K,-22.5+V*5)}let F=new De(0);for(let[D,U]of[[98,850],[116,851],[134,851],[152,850]]){F.setAt(D,0,U,.2),F.box("conc",0,0,0,1.5,.9,1.5,h),F.cyl("flat",0,.9,0,.28,.16,6.2,15261904,10);let G=8;for(let V=0;V<G;V++){let K=V/G*6.283+.39,nt=(V+1)/G*6.283+.39,lt=7,pt=[Math.cos(K)*lt,8.1,Math.sin(K)*lt],Ft=[Math.cos(nt)*lt,8.1,Math.sin(nt)*lt],X=[Math.cos((K+nt)/2)*lt*.86,7.7,Math.sin((K+nt)/2)*lt*.86];F.tri("cloth",[0,6.1,0],pt,X,[0,-1,0],15257504),F.tri("cloth",[0,6.1,0],X,Ft,[0,-1,0],14467216),F.tri("cloth",[0,6.12,0],pt,X,[0,1,0],15257504),F.tri("cloth",[0,6.12,0],X,Ft,[0,1,0],14467216),F.box("flat",pt[0]/2,6.95,pt[2]/2,lt,.07,.07,9067066,-K,0,.28)}n.addPoly(ft(D,U,1.4,1.4,.2),7)}F.build(t,i)}function Zd(i,t,e,n,s){let r=[];for(let a of s){let o=be(a.id.length*97+a.id.charCodeAt(0)*13+a.id.charCodeAt(1)),l=new _e,[c,h]=el(a.p),u=new De(0);u.lite=n.q.lite,l.dynamicChildren=!1;let f=rl(u,a.p,a,o),d=new _e;if(d.position.set(-c,0,-h),d.dynamicChildren=!1,l.position.set(c,0,h),l.add(d),a.mini&&(u.setAt(c,0,h),u.geom("blue",new Re(4,28,12,0,6.3,0,1.571),4168314,0,f+3.2,0,0,0,0,1,1.1,1),u.cyl("gold",0,f+7.4,0,.15,.05,2.4,15779936,6),u.cyl("wall",9,0,8,1.1,.9,16,15921898,10),u.geom("blue",new Re(1.4,16,8,0,6.3,0,1.571),4168314,9,16,8)),a.col){u.setAt(0,0,0);for(let x=0;x<7;x++){let m=703+x*4.1;u.cyl("wall",24.6,.4,m,.5,.42,8.6,16777215,14)}}if(u.build(t,d),a.n&&a.signAt){let[x,g,m,y]=a.signAt;Xn(d,x,4.55,g,m+Math.PI,y,.85,a.n,"#"+new Dt(a.a).multiplyScalar(.45).getHexString(),"#fff4d0")}i.add(l);let p=n.addPoly(a.p,f,"building");a.porch&&n.addPoly(a.porch,.5,"step"),r.push({o:a,g:l,H:f,cx:c,cz:h,p:kn(a.p),col:p,area:Math.abs(tl(a.p)),down:0})}return r}var j_=[{id:"billboard-1",x:82,z:706,ry:-.28,w:9,h:4.5,y:5.2},{id:"videotron",x:28,z:372,ry:.3,w:7,h:3.5,y:4.2,led:1},{id:"banner-1",x:98,z:604,ry:-.2,w:1.5,h:3,y:.8},{id:"billboard-2",x:74,z:254,ry:-.3,w:9,h:4.5,y:5.2},{id:"banner-2",x:26,z:172,ry:.3,w:1.5,h:3,y:.8}],$_=()=>{let i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`},al=i=>{try{let t=new URL(i);return t.protocol==="https:"?t.href:""}catch{return""}},iu=()=>window.IKLAN||{iklan:[]},J_=(i,t=$_())=>(iu().iklan||[]).filter(e=>e&&e.slot===i&&(!e.mulai||e.mulai<=t)&&(!e.selesai||e.selesai>=t));function Z_(i,t,e){let n=t>e?1024:512,s=t>e?512:1024,r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d"),o=i?.warna&&CSS.supports("color",i.warna)?i.warna:"#d9a520";if(a.fillStyle=o,a.fillRect(0,0,n,s),!i){a.fillStyle="#17130c";for(let m=-s;m<n+s;m+=90)a.beginPath(),a.moveTo(m,0),a.lineTo(m+45,0),a.lineTo(m+45-26,26),a.lineTo(m-26,26),a.fill(),a.beginPath(),a.moveTo(m,s-26),a.lineTo(m+45,s-26),a.lineTo(m+19,s),a.lineTo(m-26,s),a.fill()}let l='"Google Sans",Arial,sans-serif',c=(m,y,_)=>{a.font=`${_} ${y}px ${l}`;let v=[""];for(let w of String(m).split(/\s+/)){let b=(v[v.length-1]+" "+w).trim();a.measureText(b).width>n*.86&&v[v.length-1]?v.push(w):v[v.length-1]=b}return v};a.fillStyle=i?"#ffffff":"#17130c",a.textAlign="center",a.textBaseline="middle";let h=i?i.judul||i.nama||"":"Pasang iklan di sini",u=i?i.teks||"":iu().kontak||"Billboard ini masih kosong",f=t>e?118:88,d=c(h,f,700);for(;d.length>(t>e?2:4)&&f>40;)d=c(h,f-=8,700);let p=Math.round(f*.44),x=c(u,p,500),g=s/2-(d.length*f*1.08+x.length*p*1.3)/2+f/2;for(let m of d)a.font=`700 ${f}px ${l}`,a.fillText(m,n/2,g),g+=f*1.08;g+=p*.1;for(let m of x)a.font=`500 ${p}px ${l}`,a.fillText(m,n/2,g),g+=p*1.3;return i&&(a.font=`600 24px ${l}`,a.textAlign="right",a.globalAlpha=.75,a.fillText("Iklan",n-18,24),a.globalAlpha=1),r}function Q_(i,t){let e=Z_(i,t.w,t.h),n=new ni(e);if(n.colorSpace=Be,n.anisotropy=4,i?.gambar&&location.protocol!=="file:"){let s=new Image;s.crossOrigin="anonymous",s.onload=()=>{let r=e.getContext("2d");r.drawImage(s,0,0,e.width,e.height),r.font="600 24px Arial",r.textAlign="right",r.textBaseline="middle",r.fillStyle="#000a",r.fillRect(e.width-84,6,78,34),r.fillStyle="#fff",r.fillText("Iklan",e.width-14,24),n.needsUpdate=!0},s.src=i.gambar}return n}var br=class{constructor(t,e,n=j_){this.b=[],this.count={};for(let s of n){let r=s.x,a=s.z,o=!1;for(let f=0;f<26&&!o;f+=1.5)for(let d=0;d<6.28&&!o;d+=.6){r=s.x+Math.cos(d)*f,a=s.z+Math.sin(d)*f*.7;let p=Math.cos(s.ry),x=Math.sin(s.ry);o=[-.5,0,.5].every(g=>t.free(r+p*s.w*g,a-x*s.w*g,1.1))}if(!o)continue;if(e.setAt(r,0,a,s.ry),s.w>3){for(let f of[-1,1])e.cyl("flat",f*s.w*.3,0,-.35,.2,.17,s.y+s.h,5068120,10),e.box("conc",f*s.w*.3,0,-.35,1,.5,1,9407104);e.box("flat",0,s.y-.15,-.14,s.w+.4,s.h+.3,.22,2896179),e.box("flat",0,s.y-.5,.35,s.w,.06,.9,5068120);for(let f=-2;f<=2;f++)e.box("flat",f*s.w*.2,s.y-.45,.8,.05,.05,.6,5068120),e.box("lit",f*s.w*.2,s.y-.42,1.05,.34,.12,.2,16773328)}else{for(let f of[-1,1])e.cyl("flat",f*(s.w/2+.05),0,0,.04,.04,s.y+s.h+.1,9080980,8);e.box("flat",0,s.y+s.h,0,s.w+.15,.05,.05,9080980)}for(let f of s.w>3?[-1,1]:[0])t.addPoly(ft(r+Math.cos(s.ry)*f*s.w*.3,a-Math.sin(s.ry)*f*s.w*.3,s.w>3?1:s.w,s.w>3?1:.2,s.ry),6);t.taken.push([r,a,s.w>3?5.5:1.5]);let l=Math.min(9,s.w*1.1);t.taken.push([r+Math.sin(s.ry)*l,a+Math.cos(s.ry)*l,l]);let c=J_(s.id),h=(c.length?s.led?c:c.slice(0,1):[null]).map(f=>({ad:f,t:Q_(f,s)})),u=new qt(new sn(s.w,s.h),new Fe({map:h[0].t,emissiveMap:h[0].t,emissive:16777215,emissiveIntensity:s.led?.75:.34,roughness:.7,side:s.w>3?fi:Mn}));u.position.set(r,s.y+s.h/2,a+0),u.position.x+=Math.sin(s.ry)*.02,u.position.z+=Math.cos(s.ry)*.02,u.rotation.y=s.ry,t.scene.add(u),this.b.push({s,x:r,z:a,m:u,L:h,i:0,see:0,T:0,n:new I(Math.sin(s.ry),0,Math.cos(s.ry))})}e.setAt(0,0,0)}update(t,e,n){n&&e.updateMatrixWorld();let s=new I;for(let r of this.b){r.L.length>1&&(r.T+=t)>8&&(r.T=0,r.see=0,r.i=(r.i+1)%r.L.length,r.m.material.map=r.m.material.emissiveMap=r.L[r.i].t);let a=r.L[r.i].ad;if(!a||!n)continue;s.copy(r.m.position).sub(e.position);let o=s.length(),l=-s.dot(r.n)/o;s.copy(r.m.position).project(e),r.s.h/(2*o*Math.tan(e.fov*Math.PI/360))>.08&&l>.3&&s.z<1&&Math.abs(s.x)<.85&&Math.abs(s.y)<.9&&(r.see+=t,r.see>2&&!r.done?.has(r.i)&&((r.done||=new Set).add(r.i),this.log("tayang",r,a)))}}log(t,e,n){let s=`${t}:${e.s.id}:${n.nama||n.judul}`;this.count[s]=(this.count[s]||0)+1;let r=al(iu().laporKe);r&&navigator.sendBeacon&&navigator.sendBeacon(r,JSON.stringify({jenis:t,slot:e.s.id,iklan:n.nama||n.judul}))}reset(){for(let t of this.b)t.see=0,t.done=null}};function Qd(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new I,new I,new I],r=new I,a=new I,o=new I,l=new I;function c(x){let g=~~(x.x*n),m=~~(x.y*n),y=~~(x.z*n);return`${g},${m},${y}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,f={};for(let x=0,g=u.count/3;x<g;x++){let m=3*x,y=s[0].fromBufferAttribute(u,m+0),_=s[1].fromBufferAttribute(u,m+1),v=s[2].fromBufferAttribute(u,m+2);r.subVectors(v,_),a.subVectors(y,_);let w=new I().crossVectors(r,a).normalize();for(let b=0;b<3;b++){let T=s[b],A=c(T);A in f||(f[A]=[]),f[A].push(w)}}let d=new Float32Array(u.count*3),p=new qe(d,3,!1);for(let x=0,g=u.count/3;x<g;x++){let m=3*x,y=s[0].fromBufferAttribute(u,m+0),_=s[1].fromBufferAttribute(u,m+1),v=s[2].fromBufferAttribute(u,m+2);r.subVectors(v,_),a.subVectors(y,_),o.crossVectors(r,a).normalize();for(let w=0;w<3;w++){let b=s[w],T=c(b),A=f[T];l.set(0,0,0);for(let S=0,M=A.length;S<M;S++){let C=A[S];o.dot(C)>e&&l.add(C)}l.normalize(),p.setXYZ(m+w,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}var Ce=0,ty={},wn=(i,t)=>ty[i+"|"+Ce]||=t(),Qi=Math.PI,tp=(i,t,e=.7)=>{let n=new oe;return n.setAttribute("position",new Ut(i,3)),n.setIndex(t),Qd(n,e)},ep=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s),ey=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<t;s++){let r=s/t;e.push(i[n].map((a,o)=>ep(i[Math.max(0,n-1)][o],i[n][o],i[n+1][o],i[Math.min(i.length-1,n+2)][o],r)))}return e.push(i[i.length-1]),e},qn=(i,t,e=14,n=4,s=1)=>wn(i,()=>{n=Ce?1:Math.min(n,3),e=Ce?6:Math.min(e,11);let r=ey(t,n),a=[],o=[];r.forEach((c,h)=>{let u=r[Math.max(0,h-1)],f=r[Math.min(r.length-1,h+1)],d=Math.hypot(f[0]-u[0],f[1]-u[1])||1,p=-(f[1]-u[1])/d,x=(f[0]-u[0])/d;for(let g=0;g<e;g++){let m=g/e*2*Qi,y=Math.cos(m),_=Math.sin(m),v=w=>Math.sign(w)*Math.abs(w)**s;a.push(c[0]+p*v(y)*c[3],c[1]+x*v(y)*c[3],c[2]+v(_)*c[4])}});let l=r.length;for(let c=0;c<l-1;c++)for(let h=0;h<e;h++){let u=c*e+h,f=c*e+(h+1)%e;o.push(u,f,u+e,f,f+e,u+e)}for(let[c,h]of[[0,1],[l-1,0]]){let u=a.length/3,f=r[c];a.push(f[0],f[1],f[2]);for(let d=0;d<e;d++){let p=c*e+d,x=c*e+(d+1)%e;h?o.push(u,x,p):o.push(u,p,x)}}return tp(a,o,.9)}),pa=(i,t,e,n,s,r=7)=>{i.lite&&s<.012||i.geom(t,wn("p"+n.flat().join()+s,()=>new No(new ra(n.map(a=>new I(...a)),!1,"catmullrom",.25),Math.max(4,n.length*(Ce?2:3)),s,Ce?4:5)),e)},We=(i,t,e,n,s,r,a=6)=>{if(i.lite&&r<.012)return;let o=Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2]),l=new Ye().setFromUnitVectors(new I(0,1,0),new I(s[0]-n[0],s[1]-n[1],s[2]-n[2]).normalize()),c=new Qe().setFromQuaternion(l);i.geom(t,wn(`b${r}${a}`,()=>new Ge(r,r,1,Ce?4:Math.min(6,a))),e,(n[0]+s[0])/2,(n[1]+s[1])/2,(n[2]+s[2])/2,c.x,c.y,c.z,1,o,1)},Di=(i,t,e,n,s,r,a,o,l=20)=>i.geom(t,wn(`s${l}`,()=>new Ge(1,1,1,Math.min(Ce?10:16,l))),e,n,s,r,Qi/2,0,0,a,o,a),su=(i,t,e,n,s,r,a,o,l=28)=>i.geom(t,wn(`t${(o/a).toFixed(3)}${l}`,()=>new Gn(1,o/a,Ce||o/a<.08?4:7,Ce?12:22)),e,n,s,r,0,0,0,a,a,a);function wr(i,t,e,n,s){let r=i.lite;if(su(i,"flat",1250069,t,e,0,e-n*.55,n*.62,r?16:30),su(i,s.rm||"gold",s.rim,t,e,0,e-n*1.25,.011,r?14:28),Di(i,"flat",s.hub||10133154,t,e,0,.035,.1,12),s.jari){if(!r)for(let a=0;a<18;a++){let o=a*Qi/9,l=(a%2?1:-1)*.03;We(i,"gold",14211806,[t+Math.cos(o+.35)*.032,e+Math.sin(o+.35)*.032,l],[t+Math.cos(o)*(e-n*1.3),e+Math.sin(o)*(e-n*1.3),0],.0028,4)}}else for(let a=0;a<5;a++){let o=a*Qi*.4+.3;We(i,s.rm||"gold",s.rim,[t,e,0],[t+Math.cos(o)*(e-n*1.3),e+Math.sin(o)*(e-n*1.3),0],.012)}Di(i,"gold",12106944,t,e,s.dz||.06,e*.42,.005,24),Di(i,"flat",3816512,t,e,(s.dz||.06)+.004,e*.24,.005,16)}var ny=(i,t,e,n,s,r=5)=>Array.from({length:r},(a,o)=>{let l=e+(n-e)*o/(r-1),c=o===0||o===r-1;return[i+Math.cos(l)*t,t-0+Math.sin(l)*t,0,c?.006:.011,c?s*.8:s]}).map(a=>a),Er=(i,t,e,n,s,r,a,o,l,c)=>i.geom(t,qn(n,ny(0,a,o,l,c).map(h=>[h[0],h[1]-a,0,h[3],h[4]]),10,4),e,s,r,0),ol=(i,t,e,n)=>{i.box("flat",t,e,0,.012,.1,.26,15790316,0,0,n),i.box("flat",t+(t<0?-.008:.008),e+.045,0,.004,.035,.2,1447964,0,0,n)};function ma(i,t,e={}){Ce=i.lite?1:0;let n=1513499,s=11975360,r=15330286,a=.285,o=.62,l=-.6;wr(i,o,a,.062,{rim:13949148,jari:1}),wr(i,l,a,.07,{rim:13949148,jari:1,dz:-.07}),i.geom("paint",qn("bk-ekor",[[-.98,.73,0,.02,.03],[-.86,.7,0,.055,.075],[-.62,.655,0,.085,.105],[-.36,.59,0,.085,.1],[-.18,.5,0,.06,.075],[-.02,.42,0,.045,.055]],14,4,.8),t),i.geom("paint",qn("bk-tulang",[[-.1,.44,0,.06,.06],[.1,.4,0,.05,.055],[.26,.47,0,.055,.06],[.36,.62,0,.05,.07],[.4,.78,0,.04,.06]],12,4,.85),t),i.geom("paint",qn("bk-tebeng",[[.24,.28,0,.012,.12],[.33,.4,0,.022,.185],[.405,.56,0,.026,.195],[.425,.7,0,.024,.15],[.4,.84,0,.02,.07]],16,5,.9),r),i.geom("paint",qn("bk-tebeng2",[[.4,.46,0,.014,.05],[.44,.58,0,.018,.085],[.455,.7,0,.018,.075],[.43,.83,0,.012,.045]],12,4,.9),t),i.geom("paint",qn("bk-leher",[[.385,.76,0,.05,.055],[.365,.88,0,.055,.07],[.355,.95,0,.05,.08]],12,3),t);for(let c of[-1,1])We(i,"gold",s,[o,a,c*.075],[.45,.74,c*.062],.017,8),We(i,"flat",n,[o,a,c*.075],[.545,.5,c*.07],.026,8),We(i,"gold",s,[l,a,c*.12],[-.5,.62,c*.125],.012),We(i,"paint",12593690,[-.585,.33,c*.12],[-.515,.56,c*.124],.024,8);i.geom("flat",qn("bk-jok",[[-.84,.775,0,.02,.07],[-.72,.785,0,.035,.11],[-.45,.765,0,.038,.118],[-.22,.735,0,.035,.1],[-.06,.7,0,.025,.07]],12,4,.75),n);for(let c of[-1,1])pa(i,"gold",s,[[-.55,.74,c*.13],[-.8,.79,c*.13],[-.95,.8,c*.08],[-.99,.8,0]],.011);i.geom("flat",qn("bk-mesin",[[-.2,.3,0,.075,.1],[-.05,.29,0,.1,.11],[.08,.3,0,.07,.085]],12,3,.7),9409689);for(let c=0;c<5;c++)i.box("flat",.12+c*.032,.27,0,.012,.12,.15,8159622);Di(i,"flat",10396584,-.06,.29,.125,.078,.03,18),Di(i,"flat",10396584,-.14,.29,-.125,.07,.03,18),i.box("flat",-.36,.24,-.09,.44,.075,.03,2763824,0,0,-.02),pa(i,"gold",13159632,[[.22,.26,.05],[.17,.17,.1],[-.1,.16,.125],[-.4,.2,.14]],.014),i.geom("gold",qn("bk-knalpot",[[-.32,.185,.145,.02,.02],[-.42,.205,.145,.04,.04],[-.78,.275,.145,.042,.042],[-.86,.29,.145,.025,.025]],12,3),12764874),Er(i,"paint",t,"bk-sd",o,a,a+.035,.12,2.75,.062),Er(i,"flat",n,"bk-sb",l,a,a+.045,1.5,3.05,.066),ol(i,-.975,.42,.12),i.box("red",-.985,.665,0,.05,.06,.15,13637656),i.geom("paint",qn("bk-batok",[[.29,.93,0,.05,.09],[.38,.955,0,.085,.115],[.46,.94,0,.075,.1],[.5,.925,0,.05,.075]],14,4),t),i.geom("lit",wn("sph",()=>new Re(1,Ce?6:10,Ce?4:8)),16774880,.485,.93,0,0,0,0,.045,.06,.078);for(let c of[-1,1])We(i,"flat",n,[.32,.955,c*.08],[.24,.99,c*.33],.012),We(i,"flat",987154,[.262,.982,c*.24],[.236,.992,c*.345],.019,8),We(i,"gold",s,[.3,.965,c*.2],[.25,1.17,c*.27],.006),i.lite||i.geom("flat",wn("sph",0),n,.25,1.19,c*.28,0,0,0,.014,.042,.06),i.geom("lit",wn("sph",0),16752688,.47,.9,c*.125,0,0,0,.025,.025,.035),We(i,"flat",n,[.08,.2,c*.06],[.08,.2,c*.24],.014),We(i,"flat",n,[-.42,.27,c*.1],[-.42,.27,c*.22],.012);!i.lite&&e.stiker!==0&&(i.box("flat",-.62,.655,.108,.26,.022,.004,r,0,0,-.12),i.box("flat",-.62,.655,-.108,.26,.022,.004,r,0,0,-.12)),We(i,"flat",5593180,[-.12,.2,.08],[-.2,.01,.2],.011)}function np(i,t){Ce=i.lite?1:0;let e=1710620,n=12896460,s=.33,r=.56,a=-.52;wr(i,r,s,.034,{rim:n,jari:1,dz:0}),wr(i,a,s,.034,{rim:n,jari:1,dz:0});let o=(l,c,h=t,u=.017,f="paint")=>We(i,f,h,l,c,u,7);o([-.08,.3,0],[.4,.84,0]),o([-.08,.3,0],[-.2,.84,0]),o([-.19,.78,0],[.38,.8,0]),o([-.08,.3,0],[a,s,.04],t,.012),o([-.08,.3,0],[a,s,-.04],t,.012),o([-.19,.76,0],[a,s,.04],t,.01),o([-.19,.76,0],[a,s,-.04],t,.01);for(let l of[-1,1])o([.42,.72,l*.035],[r,s,l*.035],t,.013);o([.42,.72,-.04],[.42,.72,.04],t,.013),o([.42,.7,0],[.37,1,0],n,.014,"gold"),pa(i,"gold",n,[[.16,1,.29],[.32,1.03,.22],[.4,1,0],[.32,1.03,-.22],[.16,1,-.29]],.012);for(let l of[-1,1])o([.08,.99,l*.29],[.2,1,l*.285],e,.018,"flat");o([-.2,.82,0],[-.22,.93,0],n,.013,"gold"),i.geom("flat",qn("sp-jok",[[-.36,.96,0,.015,.06],[-.3,.965,0,.03,.1],[-.2,.96,0,.028,.08],[-.08,.955,0,.02,.035]],10,3),4860442),Er(i,"paint",t,"sp-s1",r,s,s+.03,.5,2.5,.035),Er(i,"paint",t,"sp-s2",a,s,s+.03,.5,3,.035),Di(i,"gold",n,-.08,.3,.06,.09,.008,18);for(let l of[-1,1])o([-.08,.3,l*.07],[-.08+l*.11,.3-l*.12,l*.08],n,.009,"gold"),i.box("flat",-.08+l*.11,.29-l*.12,l*.13,.1,.02,.09,e);o([-.42,.72,.07],[-.82,.72,.07],e,.008,"flat"),o([-.42,.72,-.07],[-.82,.72,-.07],e,.008,"flat");for(let l of[-.45,-.6,-.75])o([l,.72,.07],[l,.72,-.07],e,.008,"flat");o([-.78,.72,.06],[a,s,.06],e,.008,"flat"),o([-.78,.72,-.06],[a,s,-.06],e,.008,"flat"),i.geom("lit",wn("sph",()=>new Re(1,10,8)),16773840,.5,.8,0,0,0,0,.04,.05,.05)}function ts(i,t,e={}){Ce=i.lite?1:0;let n=!!e.thai,s=1513499,r=11975360,a=n?.285:.27,o=n?.032:.062,l=n?-.02:.025,c=.67,h=-.6,u=e.velg||(n?14196776:2763824),f=n?"gold":"paint",d=n?15132906:9080466,p=n?"T":"",x=(_,v,w,b,T=14,A=4,S=1)=>i.geom(_,qn(w+p,b.map(M=>[M[0],M[1]+l,M[2],M[3],M[4]]),T,A,S),v),g=(_,v,w,b,T="flat",A)=>We(i,T,w,[_[0],_[1]+l,_[2]],[v[0],v[1]+l,v[2]],b,A),m=wn("sph",()=>new Re(1,Ce?6:10,Ce?4:8)),y=(_,v,w,b,T,A,S,M)=>i.geom(_,m,v,w,b+l,T,0,0,0,A,S,M);wr(i,c,a,o,{rim:u,rm:f,dz:.055}),wr(i,h,a,o*1.05,{rim:u,rm:f,dz:.06}),x("paint",t,"mt-ekor",[[-1,.83,0,.012,.02],[-.9,.785,0,.05,.065],[-.68,.7,0,.1,.118],[-.44,.625,0,.125,.138],[-.25,.54,0,.115,.13],[-.13,.43,0,.075,.1]],16,4,.8),x("flat",s,"mt-isi",[[-.42,.56,0,.09,.115],[-.26,.47,0,.15,.128],[-.12,.37,0,.13,.135],[.02,.3,0,.06,.13]],14,4,.7),x("flat",s,"mt-dek",[[-.2,.27,0,.05,.13],[0,.262,0,.058,.145],[.2,.275,0,.06,.148],[.33,.34,0,.055,.135],[.4,.43,0,.03,.11]],14,3,.6);for(let _ of[-1,1])x("paint",t,"mt-sayap"+_,[[-.16,.31,_*.135,.012,.012],[.04,.3,_*.148,.026,.014],[.24,.325,_*.152,.04,.016],[.36,.43,_*.15,.05,.02],[.42,.55,_*.13,.04,.02]],8,3);x("paint",t,"mt-depan",[[.38,.3,0,.03,.1],[.45,.42,0,.055,.155],[.485,.56,0,.078,.185],[.475,.7,0,.082,.17],[.43,.82,0,.062,.12],[.38,.91,0,.045,.08]],18,5,.82),x("flat",s,"mt-dalam",[[.345,.38,0,.03,.12],[.385,.56,0,.035,.15],[.37,.74,0,.03,.12],[.35,.86,0,.02,.08]],12,3,.7),x("flat",s,"mt-dada",[[.5,.4,0,.02,.055],[.545,.52,0,.03,.085],[.55,.62,0,.022,.07]],10,3,.8);for(let _ of[-1,1])i.geom("lit",m,16774880,.532,.69+l,_*.07,0,_*.45,_*.35,.035,.034,.062),i.geom("lit",m,16752688,.5,.765+l,_*.1,0,_*.5,_*.5,.022,.016,.042);x("flat",e.jok||(n?3811872:s),"mt-jok",n?[[-.88,.845,0,.014,.06],[-.68,.815,0,.03,.115],[-.42,.76,0,.032,.125],[-.18,.72,0,.034,.1],[-.07,.68,0,.02,.06]]:[[-.86,.85,0,.02,.075],[-.7,.85,0,.05,.118],[-.5,.81,0,.052,.126],[-.4,.765,0,.05,.132],[-.2,.735,0,.056,.11],[-.08,.68,0,.034,.068]],14,4,.72),Er(i,"paint",n?t:s,"mt-sd"+p,c,a,a+.03,.25,2.7,.058),Er(i,"flat",s,"mt-sb"+p,h,a,a+.05,1.7,3.05,.066);for(let _ of[-1,1])g([c,a-l,_*.07],[.5,.7,_*.058],d,n?.014:.02,"gold",8),i.lite||y("flat",s,.47,.62,_*.1,.012,.02,.03);x("flat",10133154,"mt-cvt",[[-.68,.265,.1,.05,.03],[-.56,.262,.105,.09,.04],[-.3,.25,.105,.06,.035],[-.16,.25,.1,.07,.035],[-.08,.25,.095,.04,.02]],12,4,.9),We(i,"paint",12593690,[-.6,.32+l,.115],[-.56,.62+l,.1],.024,8),x("flat",8159622,"mt-mesin",[[-.38,.24,-.02,.05,.08],[-.2,.24,-.02,.06,.08],[-.08,.26,0,.04,.06]],10,3,.8),n?x("gold",13949148,"mt-kn",[[-.2,.2,-.13,.014,.014],[-.36,.22,-.14,.02,.02],[-.44,.24,-.145,.05,.05],[-.78,.36,-.145,.05,.05],[-.86,.39,-.145,.03,.03]],12,3):x("flat",s,"mt-kn",[[-.3,.2,-.13,.03,.03],[-.42,.23,-.14,.06,.045],[-.76,.32,-.14,.055,.045],[-.86,.345,-.14,.03,.03]],12,3),x("paint",t,"mt-leher",[[.42,.82,0,.05,.085],[.375,.92,0,.05,.075],[.345,.99,0,.045,.09]],12,3),x("paint",t,"mt-batok",[[.23,.98,0,.03,.1],[.32,1,0,.055,.135],[.42,.97,0,.055,.115],[.5,.925,0,.03,.06]],14,4),x("flat",s,"mt-spido",[[.27,1.02,0,.012,.06],[.33,1.04,0,.016,.08],[.38,1.025,0,.01,.06]],10,3);for(let _ of[-1,1])g([.3,.985,_*.08],[.23,1.01,_*.3],s,.011),g([.245,1.005,_*.23],[.215,1.015,_*.325],n?11024938:987154,.019,"flat",8),n?(g([.27,1,_*.22],[.2,1.07,_*.3],14212320,.005,"gold"),i.lite||y("gold",14212320,.19,1.085,_*.305,.008,.026,.036)):(g([.29,.995,_*.19],[.23,1.19,_*.25],s,.006),i.lite||y("flat",s,.23,1.215,_*.26,.014,.042,.06)),g([-.34,.28,_*.1],[-.34,.28,_*.21],n?14196776:s,.012);if(y("red",13637656,-.955,.765,0,.03,.035,.075),ol(i,n?-.945:-.95,.44+l,.1),We(i,"flat",5593180,[-.3,.2+l,.08],[-.38,.01,.2],.011),n||(pa(i,"flat",r,[[-.6,.79,.14],[-.86,.87,.13],[-1,.885,.06],[-1.02,.885,0]],.012),pa(i,"flat",r,[[-.6,.79,-.14],[-.86,.87,-.13],[-1,.885,-.06],[-1.02,.885,0]],.012)),!i.lite)for(let _ of[-1,1])i.box(n?"gold":"flat",-.62,.7+l,_*.124,.24,.022,.004,n?14196776:15263976,0,0,-.16)}function ip(i,t,e=0,n={}){let s=e%5;s===0||s===3?ma(i,t,n):s===1?ts(i,[15247544,10145992,15787720,8006202,3824282][(e/5|0)%5],{thai:1,velg:[14196776,15264492,12073514][e%3],...n}):ts(i,t,n)}var Sr={mpv:{nama:"KELUARGA",L:4.42,W:1.72,H:1.72,r:.315,ax:1.36,rx:-1.3,lap:[[-1.98,-1.42],[-1.34,-.5],[-.4,.5]],kap:[.58,1.36],S:[[-2.2,.42,.7,.74,.7,.62],[-2.18,.3,.86,.95,.8,.7],[-2.14,.25,.98,1.12,.83,.68],[-2.02,.23,1.02,1.5,.85,.64],[-1.86,.22,1.02,1.66,.855,.635],[-1.3,.22,1,1.71,.86,.64],[-.3,.22,.98,1.72,.86,.65],[.45,.22,.96,1.66,.86,.63],[.75,.22,.95,1.5,.86,.64],[1.1,.22,.94,1.24,.855,.68],[1.38,.22,.92,1,.85,.72],[1.8,.23,.88,.95,.84,.7],[2.04,.25,.82,.88,.81,.66],[2.16,.27,.74,.8,.77,.62],[2.21,.32,.62,.66,.72,.58]]},sedan:{nama:"JENDRAL",L:4.5,W:1.74,H:1.44,r:.315,ax:1.38,rx:-1.32,lap:[[-1.28,-.42],[-.34,.52]],kap:[.6,1.3],S:[[-2.24,.42,.72,.76,.68,.58],[-2.2,.28,.86,.92,.8,.66],[-2,.24,.9,.98,.84,.68],[-1.6,.22,.92,1,.85,.68],[-1.3,.2,.92,1.16,.86,.64],[-.9,.2,.91,1.38,.86,.61],[-.3,.2,.9,1.43,.86,.6],[.3,.2,.89,1.4,.86,.6],[.7,.2,.88,1.24,.86,.63],[1.05,.2,.88,1.02,.85,.68],[1.3,.2,.87,.93,.85,.7],[1.8,.22,.82,.88,.83,.68],[2.1,.24,.75,.8,.79,.62],[2.2,.27,.67,.72,.75,.58],[2.25,.32,.56,.6,.7,.54]]},angkot:{nama:"GERIMAX",L:3.95,W:1.58,H:1.86,r:.275,ax:1.2,rx:-1.15,lap:[[-1.82,-1.02],[-.94,-.12],[-.04,.5],[.62,1.2]],kap:[1.14,1.58],S:[[-1.98,.4,.8,.84,.68,.6],[-1.97,.28,1,1.1,.76,.68],[-1.95,.24,1.04,1.6,.78,.68],[-1.86,.23,1.04,1.8,.785,.67],[-1.4,.22,1.04,1.85,.79,.67],[0,.22,1.03,1.86,.79,.67],[.9,.22,1.02,1.82,.79,.66],[1.14,.22,1.01,1.74,.79,.66],[1.36,.22,1,1.4,.788,.68],[1.58,.22,.98,1.07,.785,.7],[1.8,.22,.93,1,.77,.69],[1.93,.24,.84,.9,.75,.67],[1.97,.28,.66,.7,.72,.64]]},pickup:{nama:"KUATIR",L:4.2,W:1.62,H:1.84,r:.285,ax:1.32,rx:-1.15,lap:[[.42,1.22]],kap:[1.06,1.56],bak:[-2.08,.22],S:[[.24,.4,.9,1,.74,.66],[.26,.34,1.02,1.62,.78,.66],[.34,.3,1.03,1.78,.785,.665],[.7,.3,1.02,1.82,.79,.67],[1.06,.3,1.01,1.75,.79,.66],[1.3,.28,1,1.42,.788,.67],[1.56,.27,.98,1.08,.785,.7],[1.82,.27,.93,1,.775,.69],[2,.28,.84,.9,.755,.67],[2.05,.32,.66,.7,.72,.64]]}},iy=[[0,0,1],[.62,0,1],[.93,0,1],[1,.12,1],[1.012,.45,1],[1,.8,1],[.985,1,1]];function sy(i,t){return wn("kab"+i+t,()=>{let e=Sr[i],n=new Set(e.lap.flat());e.kap.forEach(x=>n.add(x)),n.add(e.kap[0]+.06);let s=Ce?4:8;for(let x of[e.ax,e.rx])for(let g=0;g<=s;g++){let m=x-Math.cos(g*Qi/s)*(e.r+.055);n.add(+m.toFixed(3))}let r=e.S;for(let x of r)n.add(x[0]);for(let x=r[0][0];x<r.at(-1)[0];x+=Ce?.5:.22)n.add(+x.toFixed(3));let a=[...n].filter(x=>x>=r[0][0]&&x<=r.at(-1)[0]).sort((x,g)=>x-g).filter((x,g,m)=>!g||x-m[g-1]>.012),o=x=>{let g=0;for(;g<r.length-2&&r[g+1][0]<x;)g++;let m=r[Math.max(0,g-1)],y=r[g],_=r[g+1],v=r[Math.min(r.length-1,g+2)],w=(x-y[0])/(_[0]-y[0]);return y.map((b,T)=>{let A=ep(m[T],y[T],_[T],v[T],w),S=Math.min(y[T],_[T]),M=Math.max(y[T],_[T]),C=(M-S)*.12;return Math.max(S-C,Math.min(M+C,A))})},l=a.map(x=>{let[,g,m,y,_,v]=o(x),w=y-m,b=[];for(let[T,A]of iy)b.push([T*_,g+(m-g)*A]);b.push([_*.965,m+Math.min(.035,w*.3)]),b.push([v+(_*.965-v)*.22,y-Math.min(.11,w*.32)]),b.push([v-.01,y-Math.min(.045,w*.14)]),b.push([v-.1,y-.004]),b.push([v*.45,y+.018]),b.push([0,y+.024]);for(let T of[e.ax,e.rx]){let A=Math.abs(x-T),S=e.r+.05;if(A<S){let M=e.r+Math.sqrt(S*S-A*A);b.forEach((C,N)=>{N>=2&&N<=6&&C[1]<M&&(C[1]=Math.min(M,m-.03+N*.004))})}}return{x,h:w,L:b}}),c=l[0].L.length,h=[[],[]],u=[[],[]],f=[[],[]],d=(x,g,m,y,_)=>{let v=x[0].length/3;x[0].push(...g,...m,...y,..._),x[1].push(v,v+1,v+2,v,v+2,v+3)};for(let x=0;x<l.length-1;x++){let g=l[x],m=l[x+1],y=(g.x+m.x)/2;for(let _=0;_<c-1;_++)for(let v of[1,-1]){let w=(C,N,B=0)=>[C.x,C.L[N][1],v*(C.L[N][0]-B)],b=v>0?[w(g,_),w(m,_),w(m,_+1),w(g,_+1)]:[w(g,_),w(g,_+1),w(m,_+1),w(m,_)],T=e.lap.some(C=>y>C[0]&&y<C[1])&&_===7,A=y>e.kap[0]+.06&&y<e.kap[1]&&_>=9&&g.h>.1,S=i!=="pickup"&&y<r[0][0]+(i==="sedan"?1.2:.3)&&g.h>.16&&m.h>.16&&_>=9&&(i!=="sedan"||y>-1.55)&&y>r[0][0]+.05,M=_===7&&g.h>.25;_<2?d(f,...b):T||A||S?d(u,...b):M?d(f,...b):d(h,...b)}}for(let[x,g]of[[l[0],-1],[l[l.length-1],1]])for(let m=0;m<c-1;m++)for(let y of[1,-1]){let _=[x.x,x.L[m][1],y*x.L[m][0]],v=[x.x,x.L[m+1][1],y*x.L[m+1][0]],w=[x.x,x.L[m][1],0],b=[x.x,x.L[m+1][1],0];y*g<0?d(h,w,_,v,b):d(h,w,b,v,_)}let p=(x,g)=>{let m=new Map,y=[],_=[],v=x[1].map(w=>{let b=x[0].slice(w*3,w*3+3),T=b.map(A=>A.toFixed(3)).join();return m.has(T)||(m.set(T,y.length/3),y.push(...b)),m.get(T)});for(let w=0;w<v.length;w+=3)v[w]!==v[w+1]&&v[w+1]!==v[w+2]&&v[w]!==v[w+2]&&_.push(v[w],v[w+1],v[w+2]);return tp(y,_,g)};return{body:p(h,.55),kaca:p(u,.5),hit:p(f,.5),at:o}})}function ry(i,t,e,n,s,r,a){let o=a?3814964:11449272;i.geom("flat",wn("ban"+s,()=>{let l=[[.6,-.5],[.9,-.5],[.985,-.36],[1,-.15],[1,.15],[.985,.36],[.9,.5],[.6,.5]].map(([h,u])=>new tt(h*s,u*.185)),c=new ii(l,Ce?12:20);return c.rotateX(Qi/2),c}),1315862,t,e,n),Di(i,"flat",1710878,t,e,n+r*.03,s*.62,.1,20),su(i,a?"flat":"gold",o,t,e,n+r*.082,s*.6,.014,24),Di(i,"flat",o,t,e,n+r*.085,s*.15,.03,12);for(let l=0;l<5;l++){let c=l*Qi*.4+Qi/2;for(let h of i.lite?[0]:[-.13,.13])We(i,a?"flat":"gold",o,[t+Math.cos(c)*s*.1,e+Math.sin(c)*s*.1,n+r*.092],[t+Math.cos(c+h)*s*.59,e+Math.sin(c+h)*s*.59,n+r*.08],i.lite?.03:.015,5)}}function Tr(i,t,e,n={}){Ce=i.lite?1:0;let s=Sr[t],r=n.burnt,a=r?1840916:e,o=r?"conc":"paint",l=sy(t,0),c=r?1052172:1579292,h=s.W/2,u=s.S.at(-1)[0],f=s.S[0][0];i.geom(o,l.body,a),i.geom(r?"flat":"glass",l.kaca,r?394758:1252128),i.geom("flat",l.hit,c);for(let b of[s.ax,s.rx])for(let T of[-1,1])Di(i,"flat",526346,b,s.r+.01,T*(h-.2),s.r+.045,.3,22),r&&T>0||ry(i,b,s.r,T*(h-.105),s.r,T,r);let d=(b,T,A,S,M,C,N,B="flat",F=0)=>i.box(B,b,T,A,S,M,C,N,0,0,F),p=b=>l.at(b)[4],x=t==="angkot"||t==="pickup";if(!i.lite)for(let b of[-1,1]){let T=t==="mpv"?[-1.38,-.45,.55]:t==="sedan"?[-.38,.56]:t==="angkot"?[-.08,.56,1.26]:[.38,1.24];for(let A of T)d(A,.34,b*(p(A)+.006),.008,.62,.012,789518);for(let A of T.slice(0,-1))d(A+(x?.5:.2),.8,b*(p(A)+.012),.13,.025,.03,r?c:t==="mpv"?a:c);d((s.ax+s.rx)/2,.3,b*(p(.6)-.004),s.ax-s.rx-s.r*2-.14,.07,.03,c)}for(let b of[-1,1]){let T=s.kap[1]-(x?.46:.62);i.geom("paint",wn("spi",()=>new Re(1,Ce?6:10,Ce?4:8)),a,T,x?1.12:1.03,b*(h+.1),0,0,0,.06,.075,.1),d(T,x?1.08:1,b*(h+.01),.04,.03,.1,c)}let g=n.lights&&!r?"lit":"gold",m=x?.72:t==="mpv"?.68:.62,y=l.at(u-.1)[4],_=wn("sph2",()=>new Re(1,Ce?6:10,Ce?4:8));for(let b of[-1,1])i.geom(r?"flat":g,_,r?2236962:16054008,u-(x?.05:.13),m,b*(y-.13),0,b*-.42,0,.12,x?.11:.095,x?.16:.235),r||i.geom("lit",_,16752704,u-(x?.12:.32),m-.01,b*(y-.005),0,0,0,.06,.04,.03),x||i.geom("flat",_,14212320,u-.06,.36,b*(y-.18),0,0,0,.03,.045,.045);d(u-.02,m-(x?.06:.16),0,.07,x?.1:.13,y*(x?1:.95),c);for(let b=0;b<3;b++)d(u+.017,m-(x?.045:.14)+b*.038,0,.012,.012,y*(x?.96:.9),r?c:13159632,"gold");d(u-.03,.25,0,.13,x?.24:.16,y*1.8,x?t==="pickup"?c:14211804:c),ol(i,u+.05,.33,0);let v=s.bak?s.bak[0]:f,w=s.bak?.76:l.at(f+.08)[4];for(let b of[-1,1])i.box(n.lights&&!r?"red":"paint",v+(s.bak?-.01:.06),t==="sedan"?.68:s.bak?.6:.82,b*(w-(t==="sedan"?.16:.06)),.07,t==="sedan"?.13:t==="mpv"?.34:.24,t==="sedan"?.3:.12,r?2236962:11015188);if(s.bak||d(f+.02,.28,0,.12,.16,w*1.85,x?14211804:r?c:a,x||r?"flat":"paint"),ol(i,v-.03,s.bak?.42:t==="sedan"?.5:.62,0),t==="mpv"&&!r)for(let b of[-1,1])We(i,"flat",10133154,[-1.6,1.765,b*.56],[.2,1.77,b*.57],.013);if(t==="angkot"&&!r){let b=n.garis||16052710;for(let T of[-1,1])d(-.2,.62,T*(h+.006),3.3,.09,.008,b,"paint");d(-.1,1.9,0,.5,.16,.9,16053488)}if(s.bak){let[b,T]=s.bak,A=T-b,S=(b+T)/2;d(S,.5,0,A,.06,s.W-.06,c),d(S,.42,0,A,.09,.7,1052690);for(let M of[-1,1]){d(S,.56,M*(h-.035),A,.36,.05,a,o),d(S,.9,M*(h-.035),A,.035,.08,a,o);for(let C=0;C<4;C++)d(b+.25+C*.55,.58,M*(h-.005),.05,.32,.02,a,o)}d(b+.025,.56,0,.05,.36,s.W-.1,a,o),d(T-.02,.56,0,.05,.5,s.W-.1,a,o);for(let M of[-.6,0,.6])We(i,"flat",c,[T-.02,1,M],[T-.02,1.62,M],.02);if(We(i,"flat",c,[T-.02,1.62,-.62],[T-.02,1.62,.62],.02),!r&&n.isi!==0)for(let M=0;M<5;M++)n.isi==="galon"?(i.cyl("blue",-1.75+M*.36,.56,(M%2-.5)*.7,.135,.135,.36,8042720,14),i.cyl("blue",-1.75+M*.36,.56,(M%2-.5)*.1,.135,.135,.36,8042720,14)):i.box("wall",-1.7+M*.36,.56,(M%2-.5)*.7,.42,.36,.5,[11569754,10123850,12622440][M%3],M*.3)}}var ru=i=>Sr[i]?[Sr[i].L,Sr[i].W,Sr[i].H]:null;var Ar={},sp=(i,t,e,n=.07)=>Ar[i]||=(()=>{let s=new ki(t.map(a=>new tt(...a))),r=new Uo(s,{depth:e-n*2,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:3,curveSegments:6});return r.translate(0,0,-(e-n*2)/2),r})(),ay=(i,t)=>Ar["w"+i+t]||=(()=>{let e=[[.3,-.5],[.86,-.5],[.97,-.38],[1,-.2],[1,.2],[.97,.38],[.86,.5],[.3,.5]].map(([s,r])=>new tt(s*i,r*t)),n=new ii(e,20);return n.rotateX(Math.PI/2),n})();function oy(i,t,e,n,s,r){i.geom("flat",ay(s,r),1315860,t,e,n),i.geom("flat",Ar["h"+s]||=new Ge(s*.62,s*.62,r*.8,18),10133668,t,e,n,Math.PI/2);for(let a=0;a<5;a++)i.box("flat",t+Math.cos(a*1.257)*s*.3,e+Math.sin(a*1.257)*s*.3-.03,n,s*.5,.07,r*1.02,4869714,0,0,a*1.257)}var ll={mpv:{L:4.2,W:1.72,body:[[-2.05,.32],[2,.3],[2.1,.55],[2.05,.82],[1.35,.98],[-2.02,1.02],[-2.1,.7]],cab:[[1.35,.95],[.62,1.62],[-1.75,1.68],[-2,1]],wb:1.3,r:.32,win:[[-1.85,-1.05],[-.98,-.12],[-.05,.72]],top:1.7},sedan:{L:4.5,W:1.76,body:[[-2.2,.32],[2.15,.3],[2.25,.55],[2.15,.76],[1.1,.92],[-1.6,.95],[-2.2,.92]],cab:[[1.15,.9],[.42,1.4],[-.95,1.42],[-1.7,.93]],wb:1.38,r:.32,win:[[-1.2,-.5],[-.42,.55]],top:1.43},angkot:{L:3.9,W:1.62,body:[[-1.9,.32],[1.88,.3],[1.95,.6],[1.86,.98],[-1.92,1.02],[-1.95,.6]],cab:[[1.86,.96],[1.35,1.8],[-1.88,1.86],[-1.93,1]],wb:1.2,r:.29,win:[[-1.75,-.75],[-.68,.3],[.36,1.2]],top:1.88},pickup:{L:4.6,W:1.75,body:[[-2.25,.4],[2.2,.36],[2.3,.65],[2.2,.95],[1.4,1.05],[-2.25,1.05]],cab:[[1.4,1],[.85,1.66],[-.2,1.7],[-.35,1]],wb:1.45,r:.36,win:[[-.15,.85]],top:1.72,bed:1},truck:{L:6.6,W:2.2,body:[[-3.2,.55],[3.2,.5],[3.3,.8],[3.25,1.2],[1.5,1.2],[1.5,.8],[-3.2,.8]],cab:[[3.25,1.15],[3,2.35],[1.7,2.4],[1.6,1.15]],wb:2.1,r:.46,win:[[1.9,2.95]],top:2.42,box:1}};function rp(i,t,e,n={}){if(ru(t))return Tr(i,t,e,n);let s=ll[t],r=n.burnt,a=r?1840916:e,o=r?"conc":"paint",l=s.W;i.geom(o,sp(t+"b",s.body,l),a),i.geom(o,sp(t+"c",s.cab,l-.24,.1),a);let c=r?328965:1054749,h=s.cab[0][1]+.08,u=s.top-.16;for(let[w,b]of s.win)for(let T of[-1,1]){let A=T*(l/2-.1),S=b===s.win[s.win.length-1][1];i.quad(r?"flat":"glass",[w,h,A],[b+(S?.22:0),h,A],[b-(S?.12:0),u,A],[w,u,A],[0,0,T],c)}let[f,d]=s.cab,p=s.cab[2],x=s.cab[3],g=l/2-.24,m=(w,b,T)=>{let A=(C,N)=>[w[0]+(b[0]-w[0])*C+T*.115*N,w[1]+(b[1]-w[1])*C+.05],S=A(.12,1),M=A(.9,1);i.quad(r?"flat":"glass",[S[0],S[1],-g],[S[0],S[1],g],[M[0],M[1],g*.93],[M[0],M[1],-g*.93],[T,.6,0],c)};m(f,d,1),s.box||m(x,p,-1);for(let w of[-s.wb,s.wb])for(let b of[-1,1])i.geom("flat",Ar["a"+s.r]||=new Ge(s.r*1.22,s.r*1.22,.08,20),592137,w,s.r+.04,b*(l/2-.015),Math.PI/2),r&&b>0||oy(i,w,s.r,b*(l/2-.1),s.r,.22);let y=s.body[2][0]+.02,_=s.body[s.body.length-1][0]-.05,v=s.body[2][1]+.08;i.box("flat",y,.3,0,.16,.24,l-.05,r?a:2369322),i.box("flat",_,.32,0,.16,.24,l-.05,r?a:2369322),i.box("flat",y+.02,v-.02,0,.08,.16,l*.45,1053204),i.box("flat",y+.1,.4,0,.02,.11,.42,15921906),i.box("flat",_-.09,.55,0,.02,.11,.42,15921906);for(let w of[-1,1]){i.box(n.lights&&!r?"lit":"flat",y-.02,v,w*(l/2-.26),.12,.16,.34,r?2236962:16773328),i.box(n.lights&&!r?"red":"flat",_+.02,v+.1,w*(l/2-.17),.1,.28,.2,r?2236962:11540504),i.box("flat",s.cab[0][0]-.45,h+.04,w*(l/2+.1),.12,.15,.2,a);for(let[b]of s.win)i.box("flat",b+.2,h-.16,w*(l/2+.01),.16,.035,.03,2236962);for(let[b,T]of s.win)i.box("flat",T+.03,s.body[1][1]+.08,w*(l/2),.015,h-.45,.012,1118481)}if(t==="angkot"&&(i.box("flat",-.2,s.top-.02,0,1.1,.2,.5,16777215),i.box("flat",0,.74,l/2+.004,3.4,.12,.01,16769098),i.box("flat",0,.74,-l/2-.004,3.4,.12,.01,16769098)),s.bed){for(let w of[-1,1])i.box(o,-1.3,1.02,w*(l/2-.05),1.9,.35,.07,a);if(i.box(o,-2.23,1.02,0,.07,.35,l,a),i.box("flat",-1.3,1.02,0,1.8,.03,l-.1,2236962),!r)for(let w=0;w<5;w++)i.box("wall",-1.9+w*.33,1.05,(w%2-.5)*.7,.5,.42,.6,11569754,w)}if(s.box){i.box("wall",-.9,.82,0,4.7,.12,2.3,4864554);for(let w of[-1,1])for(let b=0;b<3;b++)i.box("wall",-.9,1+b*.42,w*1.12,4.7,.34,.06,r?1840916:4160074);i.box("wall",1.4,.94,0,.06,1.3,2.3,4160074)}}var ap=i=>ru(i)||[ll[i].L,ll[i].W,ll[i].top],ly=0;function Rr(i,t,e=ly++){ip(i,t,e)}function op(i,t){let e=new _e,n={},s=t.skin||11039052,r=t.top,a=t.pants||2897478,o=t.shoe||1842208,l=1182987,c=(f,d,p,x,g,m)=>{let y=new _e;y.position.set(p,x,g),y.dynamicChildren=!0;let _=new De(0);return m(_),_.build(i,y),d.add(y),n[f]=y},h=(f,d)=>Ar[`c${f},${d}`]||=new Do(f,d,5,12),u=(f,d,p,x,g,m,y=1,_=1,v=1,w="cloth2")=>f.geom(w,Ar.sph||=new Re(1,18,14),m,d,p,x,0,0,0,g*y,g*_,g*v);c("hips",e,0,.94,0,f=>{u(f,0,0,0,.165,a,1,.82,.72),f.geom("cloth2",h(.13,.06),2759956,0,.1,0,0,0,0,1.12,.22,.84)}),c("chest",n.hips,0,.1,0,f=>{if(f.geom("cloth2",h(.155,.3),r,0,.2,0,0,0,0,1.02,1,.74),u(f,0,.4,0,.19,r,1.02,.52,.66),t.jacket&&(f.box("cloth2",0,.02,-.117,.012,.42,.012,2763308),f.geom("cloth2",new Gn(.085,.035,8,16),r,0,.5,.01,1.35),f.box("cloth2",0,.12,0,.33,.022,.238,15262928)),t.pack){f.geom("cloth2",h(.12,.24),t.pack,0,.22,.19,0,0,0,1.1,1,.7),f.geom("cloth2",h(.08,.1),2106410,0,.13,.29,0,0,0,1.2,.8,.5);for(let d of[-1,1])f.geom("cloth2",h(.024,.34),2106410,d*.1,.27,-.113,.08);f.box("flat",.1,.36,.27,.05,.1,.04,16752672)}t.skirt&&f.geom("cloth2",new mi(.24,.75,14,1,!0),r,0,-.28,0),f.geom("skin",h(.05,.08),s,0,.5,0)}),c("head",n.chest,0,.56,0,f=>{u(f,0,.115,0,.108,s,.88,1.14,1,"skin"),u(f,0,.05,-.03,.075,s,.85,.8,.9,"skin"),u(f,0,.1,-.112,.018,s,.8,1.3,1,"skin");for(let d of[-1,1])u(f,d*.095,.1,.005,.024,s,.5,1.2,.9,"skin"),u(f,d*.036,.13,-.094,.014,16052458,1.1,.8,.5,"skin"),u(f,d*.036,.13,-.101,.0075,1313800,1,1,.5,"skin"),f.box("cloth2",d*.037,.153,-.1,.038,.009,.012,l);f.box("skin",0,.05,-.098,.042,.009,.01,8010288),t.hijab?(u(f,0,.125,.02,.125,t.hijab,.95,1.12,.98),f.geom("cloth2",new Gn(.088,.032,10,20),t.hijab,0,.1,-.05,0,0,0,.92,1.15,1),f.geom("cloth2",new mi(.2,.3,14,1,!0),t.hijab,0,-.08,0,0,0,0,1,1,.85)):t.helm?(u(f,0,.14,.01,.145,t.helm,.96,1,1.05,"paint"),f.box("glass",0,.1,-.12,.2,.1,.03,1582124)):(u(f,0,.15,.018,.113,l,.92,1,1),u(f,0,.2,-.03,.085,l,1,.55,.95),t.peci&&f.cyl("cloth2",0,.165,.01,.108,.1,.1,1184276,18),t.cap&&(u(f,0,.175,.005,.118,t.cap,.95,.8,1),f.box("cloth2",0,.17,-.15,.15,.015,.11,t.cap)),t.beret&&u(f,.03,.22,0,.125,t.beret,1.05,.4,1))});for(let f of[-1,1]){let d=f<0?"L":"R";c("arm"+d,n.chest,f*.205,.41,0,p=>{u(p,0,0,0,.066,r),p.geom("cloth2",h(.05,.2),r,0,-.13,0)}),c("fore"+d,n["arm"+d],0,-.28,0,p=>{p.geom(t.short?"skin":"cloth2",h(.041,.18),t.short?s:r,0,-.11,0),u(p,0,-.27,-.005,.043,s,.7,1.25,1,"skin");for(let x=0;x<4;x++)p.geom("skin",h(.009,.045),s,0,-.33,-.027+x*.018);p.geom("skin",h(.01,.035),s,-f*.025,-.27,-.035,.5),t.watch&&f<0&&p.cyl("flat",0,-.22,0,.044,.044,.03,1118481,12)}),c("leg"+d,n.hips,f*.09,-.03,0,p=>{p.geom("cloth2",h(.079,.29),a,0,-.2,0),t.pack&&p.box("cloth2",f*.075,-.32,0,.03,.15,.11,a)}),c("shin"+d,n["leg"+d],0,-.43,0,p=>{p.geom("cloth2",h(.057,.3),a,0,-.19,0,0,0,0,1,1,1.08),u(p,0,0,-.012,.062,a),u(p,0,-.425,-.045,.062,o,.82,.75,1.95),p.box("cloth2",0,-.485,-.045,.1,.03,.25,15263456)})}return e.userData={J:n,ph:Math.random()*6,amp:0},e.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.matrixAutoUpdate=!0)}),e}function lp(i,t,e,n={}){let s=i.userData,r=s.J;s.ph+=t*(e>.3?4.2+e*1.15:1.6);let a=Math.min(1,e/7.5);s.amp+=((e>.3?.42+a*.55:0)-s.amp)*Math.min(1,t*10);let o=s.amp,l=s.ph,c=Math.sin(l),h=Math.cos(l),u=Math.min(1,t*14),f=(p,x,g=0,m=0)=>{p.rotation.x+=(x-p.rotation.x)*u,p.rotation.y+=(g-p.rotation.y)*u,p.rotation.z+=(m-p.rotation.z)*u};if(n.ride){f(r.chest,-.12),f(r.head,.1),r.hips.position.y=.84,r.hips.position.x=0;for(let p of["L","R"]){let x=p==="L"?-1:1;f(r["leg"+p],1.35,0,x*.12),f(r["shin"+p],-1.3),f(r["arm"+p],.95,0,x*.1),f(r["fore"+p],.35)}return}if(n.sit){r.hips.position.y+=(.52-r.hips.position.y)*u,r.hips.rotation.y=0,f(r.chest,.02+Math.sin(l)*.015),f(r.head,Math.sin(l*.31)*.08,Math.sin(l*.23)*.5);for(let p of["L","R"]){let x=p==="L"?-1:1;f(r["leg"+p],1.5,0,x*.14),f(r["shin"+p],-1.45),f(r["arm"+p],.42+(n.talk&&x>0?Math.sin(l*2.3)*.35:0),0,x*.12),f(r["fore"+p],.75+(n.talk&&x>0?.5:0))}return}if(n.lie){r.hips.position.y=.94;for(let p of["chest","head","legL","legR","shinL","shinR"])f(r[p],0);f(r.armL,.2,0,-.35),f(r.armR,2.3,0,.5),f(r.foreL,.9),f(r.foreR,1.2);return}if(n.air){f(r.chest,-.2),f(r.legL,.9),f(r.shinL,-1.1),f(r.legR,-.25),f(r.shinR,-.7),f(r.armL,-.5,0,-.6),f(r.armR,.9,0,.5),f(r.foreL,.6),f(r.foreR,.8);return}let d=Math.sin(l)*.02*(1-Math.min(1,o*3));if(r.hips.position.y=.94+Math.abs(h)*.055*o-.05*o*o-(n.crouch?.3:0),r.hips.rotation.y=c*.12*o,n.crouch){f(r.chest,-.65),f(r.head,-.2);for(let p of["L","R"])f(r["leg"+p],1.35),f(r["shin"+p],-1.9),f(r["arm"+p],2.6),f(r["fore"+p],1.5);return}f(r.chest,-.08*o-.2*a+d,-c*.22*o),f(r.head,.06*a-d,c*.12*o);for(let[p,x]of[["L",1],["R",-1]]){let g=c*x,m=h*x;f(r["leg"+p],g*.95*o+.12*o),f(r["shin"+p],-Math.max(0,-m*.4+.45)*1.7*o*(m<0?1.15:.55)-.04),f(r["arm"+p],n.wave&&p==="R"?2.7+Math.sin(l*4)*.3:-g*.95*o,0,(p==="L"?-1:1)*(.09+.05*o)),f(r["fore"+p],n.wave&&p==="R"?.4:.18+1.25*a)}}function cl(i,t,e){i.box("wall",0,.55,0,1.6,.75,.8,t),i.box("flat",0,1.3,0,1.7,.05,.9,14211804),i.box("glass",-.3,1.35,0,.9,.55,.7,5927032);for(let n of[-.78,.78])for(let s of[-.38,.38])i.cyl("flat",n,1.3,s,.025,.025,1,8947848,5);i.box("cloth",0,2.3,0,2.1,.08,1.3,e,0,.08),i.box("cloth",0,2.05,.68,2.1,.28,.03,15920864);for(let n of[-1,1])i.geom("flat",new Gn(.33,.035,6,20),1710618,.3,.35,n*.45);i.box("wall",-1.1,.9,.3,.7,.05,.05,6965802),i.box("wall",-1.1,.9,-.3,.7,.05,.05,6965802),i.cyl("flat",.5,1.35,0,.2,.22,.35,12106944,14)}var cy={x0:-400,z0:-460,w:760,h:1500},hl=class{constructor(t,e,n,s){this.scene=t,this.roads=Yd,this.pond=jd,this.housesD=Kd,this.map=cy,this.mats=e,this.T=n,this.q=s,this.cells=new Map,this.R=be(2026),this.fires=[],this.water=[],this.flags=[],this.taken=[]}addPoly(t,e,n){t=kn(t);let s={p:t,h:e,tag:n},r=1e9,a=-1e9,o=1e9,l=-1e9;for(let[c,h]of t)r=Math.min(r,c),a=Math.max(a,c),o=Math.min(o,h),l=Math.max(l,h);s.bb=[r,a,o,l];for(let c=Math.floor((r-1)/16);c<=Math.floor((a+1)/16);c++)for(let h=Math.floor((o-1)/16);h<=Math.floor((l+1)/16);h++){let u=c*4096+h,f=this.cells.get(u);f||this.cells.set(u,f=[]),f.push(s)}return s}near(t,e){return this.cells.get(Math.floor(t/16)*4096+Math.floor(e/16))||[]}collide(t,e){let n=!1;for(let s=0;s<2;s++)for(let r of this.near(t.x,t.z)){if(t.y>=r.h-.45)continue;let a=r.bb;if(t.x<a[0]-e||t.x>a[1]+e||t.z<a[2]-e||t.z>a[3]+e)continue;let o=r.p,l=1e9,c=0,h=0,u=0,f=0;for(let d=0,p=o.length-1;d<o.length;p=d++){let x=o[p][0],g=o[p][1],m=o[d][0]-x,y=o[d][1]-g,_=m*m+y*y;if(_<1e-6)continue;let v=Yt(((t.x-x)*m+(t.z-g)*y)/_,0,1),w=x+m*v,b=g+y*v,T=Math.hypot(t.x-w,t.z-b);if(T<l){l=T,c=w,h=b;let A=Math.sqrt(_);u=y/A,f=-m/A}}if(As(o,t.x,t.z))t.x=c+u*e,t.z=h+f*e,n=!0;else if(l<e){let d=l>1e-4?1/l:0;t.x=c+(t.x-c)*d*e,t.z=h+(t.z-h)*d*e,n=!0}}return n}floor(t,e,n){let s=0;for(let r of this.pond)As(r,t,e)&&(s=-1.15);for(let r of this.near(t,e))n>=r.h-.45&&r.h>s&&t>r.bb[0]&&t<r.bb[1]&&e>r.bb[2]&&e<r.bb[3]&&As(r.p,t,e)&&(s=r.h);return s}solid(t,e,n){for(let s of this.near(t,n))if(s.h>e&&s.tag!=="step"&&t>s.bb[0]&&t<s.bb[1]&&n>s.bb[2]&&n<s.bb[3]&&As(s.p,t,n))return!0;return e<.15}road(t,e,n=0,s=-1,r=0){for(let a=0;a<this.roads.length;a++){if(a===s)continue;let o=this.roads[a];if(o.w<r)continue;let l=o.bb,c=o.w/2+n;if(!(t<l[0]-c||t>l[1]+c||e<l[2]-c||e>l[3]+c)){for(let h=1;h<o.p.length;h++)if(tu(t,e,o.p[h-1][0],o.p[h-1][1],o.p[h][0],o.p[h][1])<c)return o}}return null}roadDist(t,e){let n=1e9;for(let s of this.roads)if(!(s.w<(this.peace?3:5)))for(let r=1;r<s.p.length;r++)n=Math.min(n,tu(t,e,s.p[r-1][0],s.p[r-1][1],s.p[r][0],s.p[r][1])-s.w/2);return n}free(t,e,n=1){if(this.road(t,e,n))return!1;for(let s of this.pond)if(As(s,t,e))return!1;for(let s of this.near(t,e))if(t>s.bb[0]-n&&t<s.bb[1]+n&&e>s.bb[2]-n&&e<s.bb[3]+n)return!1;for(let s of this.taken)if(Math.hypot(s[0]-t,s[1]-e)<s[2]+n)return!1;return!0}build(){let{R:t}=this;for(let n of this.roads){let s=n.p.map(a=>a[0]),r=n.p.map(a=>a[1]);n.bb=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)]}this.taken.push([148,476,11],[45,-103,16],[33,791,5]),Jd(this.scene,this.mats,this.T,this),this.buildings=Zd(this.scene,this.mats,this.T,this,sl);let e=this.b=new De(this.q.lite?110:150);e.lite=!!this.q.lite,this.ground(),this.houses(e),this.props(e),this.vehicles(e),this.rubble(e),this.ads=new br(this,e),e.setAt(0,0,0),e.build(this.mats,this.scene),this.trees(),this.makeMask(),this.grass(),this.skyline()}ribbon(t,e,n){let s=t.length,r=[],a=[];for(let o=0;o<s;o++){let l=t[Math.max(0,o-1)],c=t[Math.min(s-1,o+1)],h=t[o],u=[h[0]-l[0],h[1]-l[1]],f=[c[0]-h[0],c[1]-h[1]];o===0&&(u=f),o===s-1&&(f=u);let d=Math.hypot(...u)||1,p=Math.hypot(...f)||1,x=[-u[1]/d,u[0]/d],g=[-f[1]/p,f[0]/p],m=Math.max(.5,1+x[0]*g[0]+x[1]*g[1]),y=e/2/m,_=[(x[0]+g[0])*y,(x[1]+g[1])*y];r.push([h[0]+_[0],h[1]+_[1]]),a.push([h[0]-_[0],h[1]-_[1]])}return[r,a]}flat(t,e,n,s,r,a){let[o,l]=this.ribbon(n,s);for(let c=1;c<n.length;c++){let h=[o[c-1],o[c],l[c],l[c-1]];t.quad(e,...h.map(u=>[u[0],r,u[1]]),[0,1,0],a,h)}for(let c of[n[0],n[n.length-1]]){let h=[];for(let u=0;u<14;u++)h.push([c[0]+Math.cos(u/14*6.283)*s/2,c[1]+Math.sin(u/14*6.283)*s/2]);t.poly(e,h,r,a)}}ground(){let{scene:t,mats:e}=this,n=1500,s=new ki([[-n,-n],[n,-n],[n,n+600],[-n,n+600]].map(c=>new tt(...c)));for(let c of this.pond)s.holes.push(new vs(c.map(h=>new tt(...h))));let r=new ca(s);r.rotateX(Math.PI/2);{let c=r.index.array;for(let u=0;u<c.length;u+=3)[c[u+1],c[u+2]]=[c[u+2],c[u+1]];let h=r.attributes.normal;for(let u=0;u<h.count;u++)h.setXYZ(u,0,1,0)}let a=new qt(r,e.grass);a.receiveShadow=!0,a.renderOrder=-20,t.add(a);let o=(c,h)=>{let u=new De(0);h(u);for(let f of u.build(e,t,{cast:!1}))f.renderOrder=c};o(-18,c=>{c.poly("pave",ze.alun,.012,15130578);for(let h of eu)c.poly("asph",h,.012,16777215);c.poly("pave",Sn(kn(ze.masjid),0),.012,15788250);for(let h of sl)c.poly("pave",Sn(kn(h.p),6),.012,14209734)}),o(-17,c=>{c.poly("turf",Sn(kn(ze.alun),-26),.014,16777215),c.poly("turf",ze.lapangan,.014,16777215);for(let h of this.roads)h.w>=7&&this.flat(c,"pave",h.p,h.w+(h.w>8?4.6:3),.016,13616826)}),o(-16,c=>{for(let h of this.roads)h.k==="F"?this.flat(c,"pave",h.p,h.w,.02,16177604):h.k==="T"&&this.flat(c,"dirt",h.p,h.w,.02,10123864)}),o(-15,c=>{for(let h of this.roads)h.w>=5&&this.flat(c,"asph",h.p,h.w,.024,16777215)}),o(-14,c=>{this.roads.forEach((h,u)=>{if(h.w<7)return;let[f,d]=this.ribbon(h.p,h.w-.5);if(this.walk(h.p,1,6,(p,x,g,m)=>{this.road(p,x,1,u,5)||(c.setAt(p,0,x,Math.atan2(-m,g)),c.quad("mark",[-1.4,.03,-.07],[1.4,.03,-.07],[1.4,.03,.07],[-1.4,.03,.07],[0,1,0],15262936))}),c.setAt(0,0,0),h.w>8)for(let p of[f,d])this.walk(p,1,3,(x,g,m,y)=>{this.road(x,g,.8,u,5)||(c.setAt(x,0,g,Math.atan2(-y,m)),c.quad("mark",[-1.5,.03,-.05],[1.5,.03,-.05],[1.5,.03,.05],[-1.5,.03,.05],[0,1,0],14210248))});c.setAt(0,0,0)});for(let[h,u,f]of[[45,372,0],[50,625,0],[56,590,0],[66,812,0],[48,165,0]])for(let d=-4;d<=4;d++)c.setAt(h,0,u,f),c.quad("mark",[d*.95-.25,.03,-1.6],[d*.95+.25,.03,-1.6],[d*.95+.25,.03,1.6],[d*.95-.25,.03,1.6],[0,1,0],15394522);c.setAt(45,0,-103);for(let h=0;h<40;h++){let u=h/40*6.283,f=(h+.8)/40*6.283;c.quad("mark",[Math.cos(u)*9,.03,Math.sin(u)*9],[Math.cos(f)*9,.03,Math.sin(f)*9],[Math.cos(f)*9.4,.03,Math.sin(f)*9.4],[Math.cos(u)*9.4,.03,Math.sin(u)*9.4],[0,1,0],15789280)}for(let[h,u,f,d]of[[-2,0,.8,7],[2,0,.8,7],[0,0,4,.8]])c.quad("mark",[h-f/2,.03,u-d/2],[h+f/2,.03,u-d/2],[h+f/2,.03,u+d/2],[h-f/2,.03,u+d/2],[0,1,0],15789280)});let l=new De(0);for(let c of this.pond){let h=kn(c),u=Sn(h,-2.2);l.poly("dirt",h,-1.3,4866096),h.forEach((p,x)=>{let g=(x+1)%h.length,m=h[g],y=Math.hypot(m[0]-p[0],m[1]-p[1])||1,_=-(m[1]-p[1])/y,v=(m[0]-p[0])/y;l.quad("dirt",[p[0],.01,p[1]],[m[0],.01,m[1]],[u[g][0],-1.3,u[g][1]],[u[x][0],-1.3,u[x][1]],[_,1,v],8022608),l.box("conc",(p[0]+m[0])/2,-.1,(p[1]+m[1])/2,y+.3,.32,.5,11051414,Math.atan2(-(m[1]-p[1]),m[0]-p[0]))});let f=new ca(new ki(h.map(p=>new tt(p[0],p[1]))));f.rotateX(Math.PI/2);{let p=f.index.array;for(let g=0;g<p.length;g+=3)[p[g+1],p[g+2]]=[p[g+2],p[g+1]];let x=f.attributes.normal;for(let g=0;g<x.count;g++)x.setXYZ(g,0,1,0)}let d=new qt(f,e.water);d.position.y=-.55,d.renderOrder=1,t.add(d)}l.build(e,t,{cast:!1})}walk(t,e,n,s){let r=e;for(let a=1;a<t.length;a++){let o=t[a][0]-t[a-1][0],l=t[a][1]-t[a-1][1],c=Math.hypot(o,l);if(c){for(;r<c;)s(t[a-1][0]+o*r/c,t[a-1][1]+l*r/c,o/c,l/c),r+=n;r-=c}}}houses(t){let{R:e}=this,n=this.peace?[15784080,9425080,15771792,15920348,10274020,15246516,13163664,15253648,12103900]:[15787208,14674136,15257784,15921126,13622758,15388876,15129776,13945016,12112064],s=[10111536,8798252,8010282,11033144,5917252,6969938],r=[8014378,3828314,9056042,3099242,4868682];for(let[a,o,l,c,h]of this.housesD){let u=-h*Math.PI/180;l>c&&([l,c]=[c,l],u+=Math.PI/2);let f=Math.sin(u),d=Math.cos(u);this.roadDist(a+f*(c/2+2),o+d*(c/2+2))>this.roadDist(a-f*(c/2+2),o-d*(c/2+2))&&(u+=Math.PI),t.setAt(a,0,o,u);let p=l>10,x=e()<(p?.4:.16)?2:1,g=x*3.1+.35,m=n[e()*9|0],y=r[e()*5|0],_=s[e()*6|0],v=e()<.1&&!this.peace,w=2.4,b=c-w,T=-w/2;this.addPoly(ft(a+Math.sin(u)*T,o+Math.cos(u)*T,l,b,u),g),t.box("wall",0,0,T,l-.06,v?g*.62:g,b,v?5918536:m),t.box("conc",0,0,.02,l+.02,.25,c,10130570);let A=T+b/2,S=(M,C,N,B)=>{let F=e()<.12;t.box(F?"lit":"glass",M,C,A+.01,N,B,.06,F?16747064:1845808);for(let[D,U,G,V]of[[0,-.07,N+.16,.08],[0,B,N+.16,.08]])t.box("flat",M+D,C+U,A+.04,G,V,.14,y);for(let D of[-N/2,0,N/2])t.box("flat",M+D,C,A+.04,.07,B,.1,y);for(let D=1;D<5;D++)t.box("flat",M,C+B*D/5,A+.07,N,.02,.02,2763306)};if(t.box("flat",-l*.25,.25,A+.02,.92,2.1,.08,y),t.box("flat",-l*.25,.3,A+.06,.7,1.95,.04,5913120),t.box("flat",-l*.25+.3,1.2,A+.1,.04,.14,.04,13676640),S(l*.2,1,1.5,1.35),p&&S(l*.4,1,1.3,1.35),x>1){S(-l*.24,4.1,1.2,1.4),S(l*.22,4.1,1.5,1.4),t.box("conc",0,3.3,A+.55,l*.96,.16,1.2,13157046);for(let M=0;M<=8;M++)t.box("flat",-l*.46+M*l*.115,3.46,A+1.1,.04,.85,.04,3355443);t.box("flat",0,4.3,A+1.1,l*.94,.05,.06,3355443)}if(v){for(let M=0;M<9;M++)t.box("wall",(e()-.5)*l,e()*g*.4,(e()-.5)*c,.4+e(),.3+e()*.5,.3+e()*.8,4866104,e()*3,e(),e());for(let M=0;M<4;M++)t.box("wall",(e()-.5)*l*.7,g*.4,T+(e()-.5)*b*.8,.14,3,.14,1643280,0,e()-.5,e()-.5);e()<.4&&this.fires.push([a,1.4,o,1.6])}else{let M=Math.min(2.6,l*.3),C=.5,N=g-.05,B=l/2+.12,F=T-b/2-C,D=A+C+.3,U=Math.hypot(B,M);for(let G of[-1,1])t.quad("roof",[G*B,N-.12,F],[G*B,N-.12,D],[0,N+M,D],[0,N+M,F],[G,1,0],_,[[0,0],[D-F,0],[D-F,U],[0,U]]),t.quad("wall",[G*B,N-.16,F],[G*B,N-.16,D],[0,N+M-.05,D],[0,N+M-.05,F],[-G,-1,0],9075304),t.box("flat",G*B/2,N+M/2-.12,D,U,.2,.06,15262420,0,0,-G*Math.atan2(M+.12,B));t.box("roof",0,N+M-.03,(F+D)/2,.3,.13,D-F,_);for(let G of[A-.02,T-b/2+.02])t.tri("wall",[-l/2,g-.02,G],[l/2,g-.02,G],[0,N+M-.1,G],[0,0,G>T?1:-1],m)}if(e()<.7){t.box("flat",l*.22,2.65,A+1.25,l*.52,.07,2.5,[9081496,4876938,8018506][e()*3|0],0,.07);for(let M of[-.02,.46])t.cyl("flat",l*M,.2,A+2.35,.04,.04,2.4,5593180,6)}if(t.box("wall",-l/2+.12,0,A+1.2,.14,1.1,2.4,m),e()<.65){t.box("wall",-l*.3,0,c/2-.06,l*.36,.55,.13,m);for(let M=0;M<7;M++)t.box("flat",-l*.46+M*l*.054,.55,c/2-.06,.03,.65,.03,y);t.box("flat",-l*.3,1.1,c/2-.06,l*.36,.04,.05,y);for(let M=0;M<9;M++)t.box("flat",l*(.02+M*.055),.1,c/2-.06,.03,1.15,.03,y);t.box("flat",l*.24,1.2,c/2-.06,l*.46,.05,.05,y)}if(e()<.3&&(t.box("flat",l*.3,g,T-b*.3,.08,2.6,.08,7829367),t.cyl("flat",l*.3,g+2.4,T-b*.3,.55,.5,1.1,e()<.5?14710826:3828384,14)),e()<.35){t.cyl("flat",-l*.3,g,T,.025,.025,3.4,10066329,5);for(let M=0;M<4;M++)t.box("flat",-l*.3,g+2.7+M*.18,T,1-M*.18,.02,.02,10066329,.5)}e()<.3&&(t.box("flat",l/2-.5,.2,A+.5,.5,.5,.3,14211800),t.cyl("flat",-l*.4,.25,A+.5,.2,.24,.4,10113072,10),t.ball("leafy",-l*.4,.95,A+.5,.35,4876842,1.2,8))}}props(t){let{R:e,scene:n}=this;t.setAt(0,0,0),this.roads.forEach((f,d)=>{if(!(f.w<7))for(let p of this.ribbon(f.p,f.w+.3)){let x=0,g=this.q.lite?3:1.5;this.walk(p,.5,g,(m,y,_,v)=>{x++,!this.road(m,y,.05,d,5)&&(t.setAt(m,0,y,Math.atan2(-v,_)),!(e()<.04)&&t.box("conc",0,0,0,g-.04,.2,.24,x%2?15789282:2500138))})}});let s=[];this.roads.forEach((f,d)=>{if(!(f.w<8||f.n.includes("Pelopor")))for(let[p,x]of this.ribbon(f.p,f.w+2.4).entries())p&&f.k!=="S"||this.walk(x,14,32,(g,m,y,_)=>{if(!this.free(g,m,.6))return;let v=p?-_:_,w=p?y:-y,b=Math.atan2(-w,v),T=e()<.16;if(t.setAt(g,0,m,b),this.taken.push([g,m,1.2]),T){t.cyl("flat",7,.16,0,.1,.06,7,5922918,10,0,Math.PI/2-.02),t.box("flat",7.3,.1,.3,.7,.12,.26,3818052);return}if(t.cyl("conc",0,0,0,.24,.22,.5,10130826,10),t.cyl("flat",0,.4,0,.11,.065,7.4,4872792,10),t.box("flat",.85,7.75,0,1.9,.07,.07,4872792,0,0,.1),t.box("flat",1.85,7.8,0,.7,.12,.26,3818052),e()<.3&&t.box("lit",1.85,7.77,0,.55,.04,.18,16769192),this.addPoly(ft(g,m,.3,.3,0),8),s.push([g,m]),e()<.55){let A=[13642282,15777840,2787914,2775720][e()*4|0];t.box("cloth",.5,3.2,0,.75,2.5,.03,A),t.box("flat",.45,5.7,0,.9,.04,.04,8947848)}})});let r=[];for(let f of["M|Jl. H. Abdul Hamid","M|Jl. Pelopor Keselamatan","B|","M|Jl. KH Sarbini"]){let[d,p]=f.split("|");this.roads.filter(x=>x.k===d&&x.n===p).slice(0,3).forEach(x=>{let g=null;this.walk(this.ribbon(x.p,x.w+3.2)[1],8,36,(m,y,_,v)=>{if(this.road(m,y,.3)||!this.free(m,y,.3)){g=null;return}let w=Math.atan2(-v,_);t.setAt(m,0,y,w),t.cyl("conc",0,0,0,.17,.11,9,9341570,8),t.box("flat",0,8.3,0,.1,.12,1.7,4868682),t.box("flat",0,7.4,0,.1,.1,1.1,4868682);for(let T of[-.75,0,.75])t.cyl("flat",0,8.4,T,.05,.04,.2,8010282,6);e()<.3&&t.cyl("flat",0,6,.5,.32,.32,.9,6976118,12),this.addPoly(ft(m,y,.34,.34,0),9),this.taken.push([m,y,1]);let b=[[-.75,8.55],[0,8.55],[.75,8.55],[-.5,7.5],[.5,7.45],[.1,7.3]].map(([T,A])=>[m+v*-T,A,y+_*T]);g&&b.forEach((T,A)=>{let S=g[A],M=.5+(A>2?.5+e()*.7:e()*.2);for(let C=0;C<9;C++)for(let N of[C,C+1]){let B=N/9;r.push(S[0]+(T[0]-S[0])*B,S[1]+(T[1]-S[1])*B-M*4*B*(1-B),S[2]+(T[2]-S[2])*B)}}),g=b})})}let a=new oe;a.setAttribute("position",new Ut(r,3)),n.add(new mr(a,new ys({color:789002})));let o={T:["11111","00100","00100","00100","00100","00100","00100"],I:["111","010","010","010","010","010","111"],G:["01110","10001","10000","10111","10001","10001","01110"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],K:["10001","10010","10100","11000","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"]},l=0,c="TIGARAKSA",h=[...c].reduce((f,d)=>f+o[d][0].length+1,-1)*.34;t.setAt(80,0,480,-Math.PI/2),t.box("conc",0,0,0,h+1.6,.75,1.7,5920336),t.box("conc",0,.75,0,h+1.2,.1,1.3,13154448),l=-h/2;for(let f of c)o[f].forEach((d,p)=>[...d].forEach((x,g)=>{x==="1"&&t.box("letter",l+g*.34+.17,.85+(6-p)*.36,0,.345,.365,.5,14690328)})),l+=(o[f][0].length+1)*.34;this.addPoly(ft(80,480,h+1.6,1.7,-Math.PI/2),3.4),this.taken.push([80,480,10]),t.setAt(45,0,125),t.cyl("conc",0,0,0,9,9,.4,12103840,40),t.cyl("leafy",0,.4,0,8.3,8.3,.15,5929524,40),t.cyl("conc",0,.5,0,3.4,3,1.2,14208952,8),t.cyl("conc",0,1.7,0,2,1.7,1,12629144,8),t.cyl("wall",0,2.7,0,.9,.45,9,15788760,6);for(let f=0;f<3;f++){let d=f*2.094;t.box("gold",Math.cos(d)*.9,2.7,Math.sin(d)*.9,.2,7.4,.9,14725192,-d,0,.07)}t.ball("gold",0,12.4,0,.85,15779936),this.addPoly(kn(Array.from({length:16},(f,d)=>[45+Math.cos(d/16*6.283)*9,125+Math.sin(d/16*6.283)*9])),.42,"step"),this.addPoly(ft(45,125,5,5,.4),8),this.taken.push([45,125,14]);for(let[f,d]of[[40,22],[148,380],[40,645]]){t.setAt(f,0,d),t.box("conc",0,0,0,2.4,.5,2.4,13682872),t.box("conc",0,.5,0,1.6,.4,1.6,15262422),t.cyl("flat",0,.9,0,.09,.05,13,14212318,10),t.ball("gold",0,14,0,.15,15779936);let p=new qt(new sn(3,2,20,8),this.mats.flag);p.position.set(f+1.55,12.6,d),p.castShadow=!0,n.add(p),this.addPoly(ft(f,d,2.4,2.4,0),.5,"step"),this.addPoly(ft(f,d,.3,.3,0),13),this.taken.push([f,d,4])}let u=[[92,612,0,3832496,13650480],[84,612,0,14721072,2779824],[102,612,.2,14210248,14725168],[66,440,1.6,4889178,13650480],[66,520,1.5,12601914,15261904],[118,590,.1,3832496,3840602],[28,352,0,14721072,13650480],[-60,352,0,3832496,14725168]];for(let[f,d,p,x,g]of u)if(!this.road(f,d,-.2)){t.setAt(f,0,d,p),cl(t,x,g),this.addPoly(ft(f,d,1.8,.95,p),1.8),this.taken.push([f,d,2.5]);for(let m=0;m<4;m++){let y=e()*6.3,_=1.8+e();t.box("flat",Math.cos(y)*_,.42,Math.sin(y)*_,.3,.04,.3,[13646394,3824336][m%2],y,e()<.4?1.5:0),t.cyl("flat",Math.cos(y)*_,0,Math.sin(y)*_,.16,.13,.42,[13646394,3824336][m%2],8)}}t.setAt(148,0,476);for(let f of[-3,3])for(let d of[-3,3])t.cyl("flat",f,0,d,.06,.06,2.7,14211288,8);t.quad("cloth",[-3.4,2.6,-3.4],[3.4,2.6,-3.4],[0,4.2,0],[0,4.2,0],[0,1,-1],15231520),t.quad("cloth",[-3.4,2.6,3.4],[3.4,2.6,3.4],[0,4.2,0],[0,4.2,0],[0,1,1],15231520),t.quad("cloth",[-3.4,2.6,-3.4],[-3.4,2.6,3.4],[0,4.2,0],[0,4.2,0],[-1,1,0],15761466),t.quad("cloth",[3.4,2.6,-3.4],[3.4,2.6,3.4],[0,4.2,0],[0,4.2,0],[1,1,0],15761466),t.box("wall",0,.7,-1.6,2.6,.07,1,9071178);for(let f of[-1.2,1.2])t.box("wall",f,0,-1.6,.08,.7,.9,6965802);for(let f=0;f<7;f++)t.box("wall",-2.4+f%3*.8,(f/3|0)*.5,2.3,.72,.48,.55,[9075274,5925450][f%2],e()*.3);this.addPoly(ft(148,474.4,2.6,1,0),1),Xn(n,148,2.85,479.45,0,3.6,.5,"POSKO DARURAT","#7a2a08","#ffffff");for(let[f,d,p]of[[52,330,4],[42,205,3],[60,655,3],[30,60,3],[120,838,2]])for(let x=0;x<p;x++){let g=f+(x-p/2)*2.3+e(),m=d+e()*2;if(t.setAt(g,0,m,e()*.6-.3,1),x%2){t.box("flat",0,.5,0,1.7,.2,.05,15790312),t.box("flat",0,.85,0,1.7,.2,.05,14699034);for(let y of[-.7,.7])t.box("flat",y,0,0,.06,1.1,.4,14211280);this.addPoly(ft(g,m,1.7,.4,0),1)}else t.cyl("flat",0,0,0,.19,.03,.7,15751194,12),t.cyl("flat",0,.3,0,.125,.09,.15,16053484,12),t.box("flat",0,0,0,.44,.04,.44,2236962)}for(let f=0;f<(this.q.lite?140:500);f++){let d=this.roads[e()*40|0],p=1+(e()*(d.p.length-1)|0),x=e(),g=d.p[p-1][0]+(d.p[p][0]-d.p[p-1][0])*x+(e()-.5)*9,m=d.p[p-1][1]+(d.p[p][1]-d.p[p-1][1])*x+(e()-.5)*9;t.setAt(g,.03,m,e()*6);let y=e();y<.5?t.box("flat",0,0,0,.2+e()*.2,.01,.28,[15262936,13154448,14211288][f%3],0,e()*.3):y<.7?t.cyl("flat",0,.03,0,.035,.035,.2,6987960,7,1.57):t.box("conc",0,0,0,.1+e()*.3,.08+e()*.15,.1+e()*.3,6972508,0,e(),e())}for(let[f,d,p,x,g]of[[33.5,366,0,"ALUN-ALUN  \u25B6    \u25C0 PUSPEMKAB","#0c5a34"],[70,350,Math.PI,"MASJID AGUNG AL AMJAD \u25B2","#0c5a34"],[32,160,0,"\u25B2 LAPANGAN MAULANA YUDHANEGARA","#0c5a34"],[80,822,0,"\u25B2 KODIM  \xB7  ALUN-ALUN","#0c5a34"]]){t.setAt(f,0,d,p);for(let m of[-2,2])t.cyl("flat",m,0,0,.08,.08,4.8,8028806,8);t.box("flat",0,3.6,-.05,5.4,1.2,.06,5923430),Xn(n,f,4.2,d,p,5.2,1.05,x,g,"#ffffff"),this.addPoly(ft(f,d,4.3,.3,p),5)}}park(t,e,n,s,r,a,o={}){t.setAt(n,o.y||0,s,r),rp(t,e,a,o);let[l,c,h]=ap(e);this.addPoly(ft(n,s,l,c,r),h-.05,"car"),this.taken.push([n,s,l/2+.6]),o.burnt&&o.fire!==!1&&this.fires.push([n,1,s,1.2])}vehicles(t){let{R:e}=this,n=[12106944,15263972,1711136,9051164,2771578,5922402,13154456,3824202],s=["mpv","mpv","sedan","angkot","pickup","mpv"],r=[[53,700,1.4,"mpv",1],[66,742,1.7,"angkot",0],[46,662,2.1,"sedan",0],[61,604,.9,"truck",1],[40,548,1.6,"angkot",0],[60,520,1.9,"mpv",0],[47,470,2.7,"mpv",1],[57,430,1.5,"sedan",0],[44,402,.4,"pickup",0],[54,350,1.2,"mpv",0],[38,300,1.7,"angkot",1],[45,262,1.2,"mpv",0],[38,212,2.2,"sedan",0],[43,176,.5,"mpv",1],[70,112,.3,"mpv",0],[86,34,.8,"sedan",1],[-20,14,2.6,"mpv",0],[148,-30,1.1,"pickup",0],[90,356,0,"truck",0],[150,602,.1,"mpv",0],[105,841,.1,"sedan",0],[-129,480,1.6,"mpv",1],[-128,640,1.5,"pickup",0],[-271,420,1.6,"angkot",0],[20,600,3,"mpv",0],[172,-112,1.5,"mpv",1],[-70,-40,1,"mpv",0],[60,-204,.1,"angkot",0],[240,600,1.5,"truck",1],[230,420,1.6,"mpv",0],[150,78,.6,"mpv",0]],a=[2788032,2787914,14210240];for(let[o,l,c,h,u]of r)this.park(t,h,o,l,c,h==="angkot"?a[e()*3|0]:n[e()*8|0],{burnt:u,lights:e()<.5});for(let[o,l,c,h,u,f]of[[196,880,0,3.2,9,0],[120,950,3.1,-.1,8,1.57],[100,338,3,0,14,1.57],[22,40,3.1,1,3,1.4],[-40,344,-3.1,0,8,1.57],[-145,505,0,3.2,9,0]])for(let d=0;d<u;d++)e()<.72&&this.park(t,s[e()*6|0],o+c*d,l+h*d,f+(e()-.5)*.12+(e()<.5?Math.PI:0),n[e()*8|0],{burnt:e()<.12,fire:e()<.5});for(let o of this.housesD)if(e()<.1){let l=-o[4]*Math.PI/180,c=o[0]+(e()-.5)*2,h=o[1]+8;this.road(c,h,0)&&this.free(c,h,-2.4)!==void 0&&this.road(c,h,0).w<7&&!this.taken.some(f=>Math.hypot(f[0]-c,f[1]-h)<4)&&this.park(t,s[e()*6|0],c,h,l,n[e()*8|0])}for(let[o,l,c]of[[30,420,7],[-30,605,6],[106,836.5,4],[22,780,4],[60,30,5],[208,372,5]])for(let h=0;h<c;h++){let u=o+h*.85,f=e()<.3;if(t.setAt(u,f?.28:0,l,1.5+e()*.2),f){let d=t.m.clone().multiply(new Gt().makeRotationX(1.25));t.setMatrix(d)}Rr(t,n[e()*8|0]),this.addPoly(ft(u,l,.5,1.7,0),f?.5:1),this.taken.push([u,l,1])}}rubble(t){let{R:e}=this;for(let[n,s,r,a]of[[30,640,5,34],[70,560,4,26],[30,452,5,34],[66,322,5,30],[28,250,4,26],[62,196,4,22],[92,62,4,24],[-14,-30,4,20],[130,-60,4,20],[180,604,4,20],[-120,420,4,24],[-90,602,4,20]]){for(let o=0;o<a;o++){let l=e()*6.3,c=Math.sqrt(e())*r,h=.3+e()*1.3*(1-c/r*.6);t.setAt(n+Math.cos(l)*c,0,s+Math.sin(l)*c,e()*6),t.box(e()<.3?"roof":"conc",0,-.1+(1-c/r)*e()*.8,0,h*1.5,h*.55,h,e()<.3?8010280:[9077882,6972508,11577496][o%3],0,e()-.5,e()-.5),o%7===0&&t.cyl("flat",0,.2,0,.02,.02,1.8,5913128,5,e(),e())}this.addPoly(ft(n,s,r*1.1,r*1.1,.5),.95),this.taken.push([n,s,r])}t.setAt(0,0,0)}trees(){let{R:t,scene:e,mats:n}=this,s=this.q,r={broad:[],palm:[],bush:[],dead:[]},a=(c,h,u,f,d=1)=>{h<-395||h>355||u<-455||u>1030||!this.free(h,u,d)||(r[c].push([h,u,f,t()*6.28]),c!=="bush"&&(this.taken.push([h,u,c==="palm"?1.6:2.6]),this.addPoly(ft(h,u,.5*f,.5*f,0),5)))},o=(c,h,u)=>a(t()<.13?"dead":t()<.2?"palm":"broad",c,h,u);for(let c=372;c<832;c+=11){let h=(c-359)/478;a(c%22?"palm":"broad",51+h*14+(t()-.5),c,.8+t()*.25,.6)}this.roads.forEach(c=>{if(!(c.w<8))for(let h of this.ribbon(c.p,c.w+8))this.walk(h,6,13,(u,f)=>{t()<.8&&o(u,f,.75+t()*.5)})});let l=(c,h,u=1,f)=>{let d=1e9,p=-1e9,x=1e9,g=-1e9;for(let[m,y]of c)d=Math.min(d,m),p=Math.max(p,m),x=Math.min(x,y),g=Math.max(g,y);for(let m=0;m<h;m++){let y=d+t()*(p-d),_=x+t()*(g-x);As(c,y,_)&&(f?a(f,y,_,u*(.7+t()*.6)):o(y,_,u*(.75+t()*.6)))}};l(ze.situ,420),l(ze.kota,240),l(ze.aspirasi,34),l(ze.anak,60),l(ze.pemda,80),l(ze.wareng,110),l(ze.tamanKota,60),l(ze.polres,60),l(ze.olahraga,60),l(ze.kosong,46),l([[60,360],[235,360],[238,600],[66,600]],44,.85),l([[70,838],[250,838],[250,980],[60,980]],60,1),l([[-398,-458],[350,-458],[350,1030],[-398,1030]],s.lite?260:620),l([[-398,-458],[350,-458],[350,1030],[-398,1030]],s.lite?200:900,1,"bush");for(let c of["situ","kota","tamanKota","anak"])l(ze[c],s.lite?30:130,1,"bush");this.plant(r)}plant(t){let{scene:e,mats:n,R:s}=this,r=this.q,a=(_,v,w,b)=>{let T=[],A=[],S=[],M=[],C=[];for(let[N,B,F,D]of _)for(let U=0;U<v;U++){let G=b()*2-1,V=b()*6.283,K=Math.sqrt(1-G*G),nt=D*(.62+b()*.4),lt=Math.cos(V)*K,pt=G,Ft=Math.sin(V)*K,X=N+lt*nt,st=B+pt*nt*.72,xt=F+Ft*nt,ot=w*(.75+b()*.5),Rt=new I(lt+b()-.5,pt+b()-.2,Ft+b()-.5).normalize(),Ot=new I(b()-.5,b()-.5,b()-.5).cross(Rt).normalize(),Nt=Rt.clone().cross(Ot),Bt=T.length/3,J=.5+.5*Yt((st-B)/D+.7,0,1);for(let[rt,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])T.push(X+(Ot.x*rt+Nt.x*k)*ot/2,st+(Ot.y*rt+Nt.y*k)*ot/2,xt+(Ot.z*rt+Nt.z*k)*ot/2),A.push(lt*.8,pt*.8+.45,Ft*.8),S.push((rt+1)/2,(k+1)/2),M.push(J,J,J);C.push(Bt,Bt+1,Bt+2,Bt,Bt+2,Bt+3)}return o(T,A,S,M,C)},o=(_,v,w,b,T)=>{let A=new oe;return A.setAttribute("position",new Ut(_,3)),A.setAttribute("normal",new Ut(v,3)),A.setAttribute("uv",new Ut(w,2)),A.setAttribute("color",new Ut(b,3)),A.setIndex(T),A},l=(_,v)=>{let w=new De(0);for(let[T,A,S,M]of _){let C=new I(...A).sub(new I(...T)),N=C.length(),B=new Ge(M,S,N,8,1),F=new Qe().setFromQuaternion(new Ye().setFromUnitVectors(new I(0,1,0),C.normalize()));w.geom("x",B,v,(T[0]+A[0])/2,(T[1]+A[1])/2,(T[2]+A[2])/2,F.x,F.y,F.z)}let b=[...w.maps.values()][0];return o(b.p,b.n,b.u,b.c,b.i)},c=r.leaves,h=be(4),u=[[[0,0,0],[.12,2.4,.05],.26,.19],[[.12,2.4,.05],[-1.2,4.4,.5],.15,.07],[[.12,2.4,.05],[1.3,4.6,-.4],.15,.07],[[.12,2.4,.05],[.2,5,1.2],.13,.06],[[.12,2.4,.05],[0,5,-1.1],.13,.06]],f=[];for(let _=0;_<16;_++){let v=u[1+_%4],w=.5+h()*.5,b=v[0].map((T,A)=>T+(v[1][A]-T)*w);f.push([b,[b[0]+(h()-.5)*2.6,b[1]+.5+h()*1.4,b[2]+(h()-.5)*2.6],.04,.012])}let d=()=>{let _=[],v=[],w=[],b=[],T=[];for(let A=0;A<15;A++){let S=A/15*6.283+A%2*.2,M=A%3===0?1.15:A%3===1?.55:.05,C=Math.cos(S),N=Math.sin(S),B=_.length/3;for(let F=0;F<=6;F++){let D=F/6,U=D*3.3,G=6.2+M*U*.75-D*D*(2.1+M*.9),V=.62+D*.4;for(let K of[-1,1])_.push(C*U+-N*K*.75,G-.12,N*U+C*K*.75),v.push(C*.3,1,N*.3),w.push(D,(K+1)/2),b.push(V,V,V);if(F<6){let K=B+F*2;T.push(K,K+1,K+3,K,K+3,K+2)}}}return o(_,v,w,b,T)},p={broad:[[l(u,5916212),n.bark],[a([[-1.3,5,.5,1.7],[1.4,5.1,-.4,1.8],[.2,5.8,1.1,1.7],[0,5.9,-1.1,1.7],[.1,6.5,0,1.6]],c,1.25,be(6)),n.leaf]],palm:[[l([[[0,0,0],[.14,2,0],.2,.15],[[.14,2,0],[.18,4.2,.05],.15,.13],[[.18,4.2,.05],[0,6.25,0],.13,.12]],8022612),n.bark],[d(),n.frond]],bush:[[a([[0,.5,0,.62],[.4,.4,.2,.5]],c/3|0,.62,be(7)),n.leaf]],dead:[[l([...u,...f],1840402),n.bark]]},x=new Gt,g=new Ye,m=new I(0,1,0),y=new Dt;this.treeCount=0;for(let _ in t){let v={};for(let w of t[_])(v[Math.floor(w[0]/130)+","+Math.floor(w[1]/130)]||=[]).push(w);for(let w of Object.values(v))for(let[b,T]of p[_]){let A=new Eo(b,T,w.length);w.forEach((S,M)=>{x.compose(new I(S[0],-.05,S[1]),g.setFromAxisAngle(m,S[3]),new I(S[2],S[2]*(.9+S[3]%1*.25),S[2])),A.setMatrixAt(M,x);let C=.75+S[3]*7%1*.45;A.setColorAt(M,T===n.leaf||T===n.frond?y.setRGB(C*(.95+S[3]*3%1*.35),C,C*.8):y.setRGB(1,1,1))}),A.castShadow=_!=="bush",A.userData.cull=1,A.receiveShadow=!0,A.computeBoundingSphere(),e.add(A),this.treeCount+=w.length}}}makeMask(){let t=(a,o)=>{let l=document.createElement("canvas");l.width=this.map.w*a,l.height=this.map.h*a;let c=l.getContext("2d");c.scale(a,a),c.translate(-this.map.x0,-this.map.z0),c.fillStyle=o.bg,c.fillRect(this.map.x0,this.map.z0,this.map.w,this.map.h);let h=(f,d)=>{c.fillStyle=d,c.beginPath(),f.forEach((p,x)=>x?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])),c.closePath(),c.fill()},u=(f,d,p)=>{c.strokeStyle=p,c.lineWidth=d,c.lineCap=c.lineJoin="round",c.beginPath(),f.p.forEach((x,g)=>g?c.lineTo(x[0],x[1]):c.moveTo(x[0],x[1])),c.stroke()};for(let f in ze)h(ze[f],o.park);h(ze.alun,o.pave),h(Sn(kn(ze.alun),-26),o.park),h(ze.masjid,o.pave);for(let f of eu)h(f,o.road);for(let f of this.pond)h(f,o.water);if(o.side)for(let f of this.roads)u(f,f.w+(f.w>=7?5:.8),o.side);for(let f of this.roads)u(f,o.side?f.w:Math.max(f.w,3),f.w<5?o.path:o.road);for(let f of this.housesD)h(ft(f[0],f[1],f[2]+(o.side?1.5:0),f[3]+(o.side?1.5:0),-f[4]*Math.PI/180),o.house);for(let f of sl)h(o.side?Sn(kn(f.p),6):f.p,o.land);return h(ft(139.5,906.5,o.side?68:58,o.side?56:46,-.4636),o.mosque),l},e="#000",s=t(1,{bg:"#fff",park:"#fff",pave:e,road:e,water:e,side:e,path:e,house:e,land:e,mosque:e}).getContext("2d").getImageData(0,0,this.map.w,this.map.h).data,r=new Uint8Array(this.map.w*this.map.h);for(let a=0;a<r.length;a++)r[a]=s[a*4];this.mask=new $i(r,this.map.w,this.map.h,ws),this.mask.unpackAlignment=1,this.mask.magFilter=this.mask.minFilter=bn,this.mask.needsUpdate=!0,this.mini=t(2,{bg:"#2a2622",park:"#3a4a2c",pave:"#6a6050",road:"#b9ac98",water:"#2f5f78",path:"#7d705f",house:"#57493e",land:"#c98a3c",mosque:"#4fa3cf"})}grass(){let t=this.q.grass,e=46;if(!t)return;let n=new Go,s=[],r=[];for(let h=0;h<9;h++){let u=h*2.4,f=Math.cos(u)*.011,d=Math.sin(u)*.011,p=Math.cos(h*1.9)*.11*(h%3+1)/2,x=Math.sin(h*1.9)*.11*(h%3+1)/2,g=s.length/3;s.push(p-f,0,x-d,p+f,0,x+d,p+d*9*(h%2+.4),.6+h*7%5*.1,x-f*9*(h%2+.4)),r.push(g,g+1,g+2)}n.setAttribute("position",new Ut(s,3)),n.setIndex(r);let a=new Float32Array(t*3),o=be(77);for(let h=0;h<t*3;h++)a[h]=o();n.setAttribute("off",new _s(a,3)),n.instanceCount=t;let l=this.grassMat=new Ee({side:2,uniforms:{mask:{value:this.mask},cam:{value:new I},t:{value:0},fogC:{value:new Dt},sun:{value:1}},vertexShader:`attribute vec3 off;uniform sampler2D mask;uniform vec3 cam;uniform float t;varying float h;varying float v;varying float fz;void main(){float S=${e}.;vec2 w=mod(off.xy*S-cam.xz,S)+cam.xz-S*.5;vec2 uv=(w-vec2(${this.map.x0}.,${this.map.z0}.))/vec2(${this.map.w}.,${this.map.h}.);float k=step(.95,texture2D(mask,uv).r);float d=distance(w,cam.xz)/(S*.5);k*=1.-smoothstep(.65,1.,d);float H=(.1+off.z*.24)*k;vec3 p=position;h=p.y;v=off.z;float wnd=sin(t*2.+w.x*.4+w.y*.3)*.1+sin(t*5.+w.x)*.03;vec3 q=vec3(w.x+p.x*k*1.6+wnd*p.y*p.y*k,p.y*H,w.y+p.z*k*1.6);vec4 mv=viewMatrix*vec4(q,1.);fz=-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform vec3 fogC;uniform float sun;varying float h;varying float v;varying float fz;void main(){vec3 c=mix(vec3(.022,.03,.008),mix(vec3(.13,.15,.035),vec3(.24,.17,.06),v),h)*(.7+.5*sun);c=mix(fogC,c,exp(-fz*fz*.0000072));gl_FragColor=vec4(c,1.);}"}),c=new qt(n,l);c.frustumCulled=!1,this.scene.add(c)}skyline(){let t=document.createElement("canvas");t.width=4096,t.height=256;let e=t.getContext("2d"),n=be(55);for(let[a,o,l]of[["rgba(70,30,20,.75)",120,260],["rgba(28,13,11,1)",70,420]]){e.fillStyle=a;for(let c=0;c<l;c++){let h=8+n()*34,u=o*(.25+n()*n()),f=n()*4096;if(n()<.5?(e.beginPath(),e.ellipse(f,256,h*1.4,u*.8,0,Math.PI,0),e.fill()):e.fillRect(f,256-u,h,u),n()<.22){e.save(),e.fillStyle="rgba(255,120,30,.9)";for(let d=0;d<5;d++)e.fillRect(f+n()*h,256-n()*u,2,3);e.restore()}}e.fillRect(0,236,4096,20)}let s=new ni(t);s.colorSpace=Be,s.wrapS=di;let r=new qt(new Ge(1050,1050,170,64,1,!0),new Pn({map:s,transparent:!0,side:Ve,fog:!1,depthWrite:!1}));r.position.set(0,82,280),r.renderOrder=-30,this.scene.add(r),this.sky2=r}initCull(){this.tiles=[],this.scene.updateMatrixWorld(!0),this.scene.traverse(t=>{if(!t.isMesh||!t.visible)return;let e=t,n=!1;for(;e;)this.buildings.some(o=>o.g===e)&&(n=!0),e=e.parent;let s=t.geometry;if(t.isInstancedMesh&&!t.userData.cull||!t.isInstancedMesh&&!n&&t.parent!==this.scene||t.material.isShaderMaterial||t.renderOrder)return;let r=t.isInstancedMesh?t.boundingSphere:s.boundingSphere||(s.computeBoundingSphere(),s.boundingSphere);if(!r||r.radius>160)return;let a=r.center.clone();t.isInstancedMesh||a.applyMatrix4(t.matrixWorld),this.tiles.push([t,a,r.radius,n?1.8:1])})}cull(t,e){for(let[n,s,r,a]of this.tiles)n.visible=Math.hypot(s.x-t.x,s.z-t.z)-r<e*a}};var cp=i=>i.trim().split(/\s+/).map(t=>t.split(",").map(Number)),Ue={x0:-118,x1:122,z0:-213,z1:196},hy={A:6.4,B:5.4,G:3.4},ul=`
A|Jl. Utama Barat|-48,-169 -48,-8 -51,21 -56,58 -73,126 -101,207 -105,226
A|Jl. Utama Timur|-41,-8 -46,49 -53,82 -98,228
A|Jl. Utama Timur|-37,-177 -40,-168 -41,-8
A|Jl. Pos Ronda|-4,-140 -5,-9 -9,29 -17,79 -48,178 -98,335
A|Jl. Ruko|143,-172 127,-147 123,-143 114,-140 -40,-140
B||-48,-169 -78,-157 -82,-151 -82,-8 -86,27 -102,100 -141,228
B||139,-167 111,-176 85,-180 -33,-182
B||-33,-189 71,-188 112,-182 143,-172 175,-145 193,-118
B||-48,-169 -50,-178 -54,-187 -46,-197 -35,-195 -32,-186 -37,-177
B||-46,-197 -78,-217 -66,-255
B||85,-180 83,-169 -26,-171 -30,-167 -33,-140
B||43,-189 43,-231 33,-261
B||193,-118 187,-115 196,-98 191,-77 162,-39 157,-38 139,-46 134,-46 105,-19 78,-17 65,5
B||101,-17 91,7 95,27 92,52
G|Gang 1|-4,-112 23,-112
G|Gang 2|-4,-86 19,-87
G|Gang 3|-5,-63 17,-62
G|Gang 4|20,-39 -5,-39
G|Gang 5|-41,-8 47,-8
G|Gang 6|-7,3 30,4
G|Gang 7|-9,29 28,33
G|Gang 8|-12,54 52,61
G|Gang 9|-17,79 98,98
G|Gang 10|-23,103 66,117
G|Gang 11|-31,126 27,146
G|Gang 12|-39,153 2,165
G|Gang 13|-48,178 -14,188
G||-82,-8 -48,-8
G||-46,49 -55,48
G||-64,117 -31,126
`.trim().split(`
`).map(i=>{let[t,e,n]=i.split("|");return{k:t,n:e,w:hy[t],p:cp(n)}}),gi=(i,t,e,n,s,r,a,o)=>Array.from({length:s},(l,c)=>[i+(e-i)*c/(s-1),t+(n-t)*c/(s-1),r,a,o]),hp=[...gi(104,-148,59,-150,7,8,8,2),...gi(-74,-133,-73,-111,4,8,6,-4),...gi(29,-218,0,-219,3,7,8,2),...gi(-29,-102,-29,-118,3,12,8,0),...gi(-30,13,-28,-1,3,16,7,4),...gi(-74,-55,-74,-22,3,8,5,-3),...gi(-83,54,-79,37,3,9,9,11),...gi(-113,154,-116,167,3,9,7,13),...gi(-119,176,-123,190,3,10,7,15),...gi(-130,215,-125,198,3,10,9,15),...cp(`50,-151,11,8,2 32,-150,8,6,0 18,-150,7,6,0 25,-148,7,9,0 28,-125,6,5,1 14,-123,8,9,2 14,-132,8,9,2 24,-131,13,9,2 21,-123,7,8,1
  -42,213,7,7,13 -42,222,5,7,12 -50,224,7,6,15 -51,212,8,10,13 -42,186,10,10,20 -47,195,7,5,17 -37,196,6,7,16 -28,200,6,7,22 -25,194,7,6,28 -33,172,11,6,17 -19,176,8,6,21 -16,167,12,7,22 -33,163,14,7,13
  -17,150,14,6,24 -28,145,9,6,24 19,153,13,8,17 8,150,10,8,17 0,147,7,8,17 -11,140,7,10,22 -3,125,14,7,10 -2,115,10,10,21 11,119,10,5,15 11,127,11,7,10 30,123,10,9,15 46,124,11,10,7 -10,99,10,7,13 1,100,7,10,14
  -8,91,12,8,11 18,95,10,6,13 18,103,14,6,9 34,105,10,7,12 47,107,11,8,11 60,111,10,8,11 59,97,7,9,10 49,96,11,11,12 68,105,10,6,4 69,98,11,7,8 93,103,10,6,13 83,100,10,6,13 6,22,8,9,5 -2,20,9,7,8 2,12,11,6,16 16,14,10,9,9
  28,16,8,9,10 18,23,9,6,12 27,50,9,9,6 -2,47,10,6,10 0,40,13,7,13 15,41,9,7,12 11,49,9,7,6 3,73,10,8,12 -7,71,8,8,12 5,66,11,7,12 -5,62,8,7,12 18,67,10,6,12 16,75,11,6,10 29,76,13,7,9 30,69,13,7,9 43,70,9,8,8 41,80,9,7,14
  55,81,12,6,10 64,83,6,6,10 72,84,9,6,10 79,85,6,6,10 86,88,7,6,6 94,89,9,6,6 101,89,7,6,6 75,64,12,6,-3 74,58,12,6,-3 82,50,9,7,8 83,41,12,8,7 84,33,12,7,8 84,-2,7,11,16 76,-5,6,11,19 76,12,11,7,11 115,19,4,6,20
  107,12,10,13,19 99,4,8,13,19 111,-3,25,8,44 121,-8,9,25,-44 134,-13,7,20,-45 137,-38,6,7,38 116,-125,5,10,23 112,-103,5,10,23 109,-95,7,8,28 -60,-219,10,10,18 14,-206,40,9,1 142,-201,8,7,24
  60,-4,9,28,30 44,26,9,28,34 45,-130,8,9,11 62,-94,7,10,19 38,-117,9,15,15 37,-106,10,4,22 15,-105,11,9,8 3,-105,12,9,-1 15,-96,10,8,0 4,-96,9,8,0 12,-78,10,8,2 3,-78,9,8,2 8,-70,12,7,0 3,-56,10,6,1 8,-32,12,6,-2
  2,-27,12,9,-2 18,-27,15,9,1 38,-18,8,10,0 23,-17,15,8,1 6,-16,12,9,-1 -29,-77,12,9,-1 -31,-85,10,5,0 -31,-93,11,7,-2 -30,-129,12,12,1 -18,-122,8,12,3 -18,-106,7,15,6 -19,-90,8,14,1 -18,-73,7,13,-1 -31,-67,12,7,-1
  -31,-37,9,7,8 -31,-47,9,7,-1 -29,-57,9,10,6 -18,-57,8,13,3 -19,-42,10,13,0 -32,-29,8,7,6 -32,-20,8,8,6 -35,30,10,8,2 -34,22,10,8,2 -15,3,7,12,8 -18,17,8,12,7 -22,43,8,12,7 -32,39,11,8,2 -28,61,15,8,12 -28,74,7,13,13
  -40,90,10,8,16 -47,101,11,10,16 -38,107,7,12,12 -40,116,9,5,22 -68,161,7,6,5 -61,136,12,9,19 -48,143,8,12,20 -55,157,8,14,25 -72,175,9,7,10 -58,168,10,6,16 -63,189,11,13,18 -80,201,13,7,14
  -112,86,10,8,14 -107,69,7,8,14 -114,95,10,7,14 -119,106,14,7,14 -92,-127,9,14,0 -74,-82,8,11,-11 -73,-98,8,13,1 -70,-150,10,7,0 -58,-152,10,6,-4 -74,-142,10,8,3 -60,-134,12,12,-2 -62,-121,9,7,-3 -60,-110,12,12,5 -58,-99,11,7,5
  -59,-87,9,12,2 -62,-71,8,14,-1 -72,-66,9,7,-4 -74,-47,6,8,-5 -75,-31,8,6,-3 -95,-45,11,10,3 -94,-21,9,7,7 -106,-21,10,8,9 -94,-11,6,7,8 -107,7,10,7,9 -98,15,10,7,7 -99,29,5,7,2 -103,44,10,7,6 -74,4,10,9,7 -75,15,10,9,7 -77,26,8,11,-2`)],ye=[48,-62,24,40];var ga=new I;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(t),ga[n]=0,ga.normalize();let c=.5*a/(a+o),h=1-ga.angleTo(i)/l;return Math.sign(ga[e])===1?h*c:o/(a+o)+c+c*(1-h)}var fl=class extends Li{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new I,x=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=Yn(p,l,"z","y",r,n),f[m+1]=1-Yn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-Yn(p,l,"z","y",r,n),f[m+1]=1-Yn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-Yn(p,l,"x","z",r,t),f[m+1]=Yn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-Yn(p,l,"x","z",r,t),f[m+1]=1-Yn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-Yn(p,l,"x","y",r,t),f[m+1]=1-Yn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=Yn(p,l,"x","y",r,t),f[m+1]=1-Yn(p,l,"y","x",r,e);break}}};var uy={},es=(i,t)=>uy[i]||=t(),Cr=Math.PI,fy=(i,t)=>new tt(i,t),Te=(i,t,e,n,s,r,a,o,l,c=.03,h=0,u=0,f=0)=>i.geom(t,es(["r",a,o,l,c,i.lite],()=>new fl(a,o,l,i.lite?1:3,Math.min(c,a/2.01,o/2.01,l/2.01))),e,n,s+o/2,r,h,u,f),rn=(i,t,e,n,s,r,a,o,l=1,c=0,h=0)=>i.geom(t,es(n+i.lite,()=>new ii(s.map(u=>fy(...u)),i.lite?8:18)),e,r,a,o,c,0,h,l),xa=(i,t,e,n)=>{let s=[],r=[],a=[];for(let l of n){let c=s.length/3;for(let h=0;h<=t;h++)for(let u=0;u<=i;u++){let f=u/i*2-1,d=h/t*2-1,p=e(f,d);s.push(p[0],p[1],p[2]*l),a.push(u/i,h/t)}for(let h=0;h<t;h++)for(let u=0;u<i;u++){let f=c+h*(i+1)+u,d=f+i+1;l>0?r.push(f,f+1,d,f+1,d+1,d):r.push(f,d,f+1,f+1,d,d+1)}}let o=new oe;return o.setAttribute("position",new Ut(s,3)),o.setAttribute("uv",new Ut(a,2)),o.setIndex(r),o.computeVertexNormals(),o},dy=i=>es("btl"+i,()=>xa(i?4:10,i?4:10,(t,e)=>{let n=Math.sqrt(Math.max(0,1-t**4))*Math.sqrt(Math.max(0,1-e**4));return[t*.5*(1-.07*(1-e*e)),e*.5*(1-.07*(1-t*t)),.5*n]},[1,-1])),au=(i,t)=>Math.sqrt(Math.max(0,1-i**4))*Math.max(0,1-Math.abs(t/.84)**5)*(1+.1*Math.sin(i*5+t*4)),py=i=>es("snk"+i,()=>xa(i?2:5,i?4:9,(t,e)=>[t*.5*(1-.06*au(t,e)),e*.5,.03+.47*Math.max(0,au(t,e))],i?[1]:[1,-1])),my=i=>es("lbl"+i,()=>xa(i?2:4,i?1:3,(t,e)=>{let n=t*.72,s=e*.34+.04*Math.sin(t*3);return[n*.5,s*.5,.2+.47*Math.max(0,au(n,s))]},[1]));function ou(i,t,e,n,s,r,a,o,l,c=0,h=0){let u=[t,e,n,0,h,c,s,r,a];i.geom("paint",py(i.lite),o,...u),i.geom("flat",my(i.lite),l,...u)}var dl=(i,t,e,n,s,r,a,o,l,c=0,h=0,u=0)=>i.geom(t,dy(i.lite),e,n,s,r,c,h,u,a,o,l),gy=[[0,0],[.125,0],[.138,.02],[.138,.09],[.129,.105],[.129,.125],[.138,.14],[.138,.2],[.129,.215],[.129,.235],[.138,.25],[.138,.31],[.125,.35],[.075,.385],[.036,.4],[.034,.43],[0,.43]];function lu(i,t,e,n,s=1,r=0,a=0){rn(i,"blue",8042720,"gln",gy,t,e,n,s,r,a),!r&&!a&&rn(i,"flat",2779840,"glt",[[0,.455],[.036,.455],[.041,.445],[.041,.415],[.034,.41]].reverse(),t,e,n,s)}function fp(i,t,e,n){rn(i,"paint",4890698,"gas",[[.09,0],[.1,.03],[.09,.035],[.115,.06],[.142,.11],[.146,.16],[.14,.21],[.11,.26],[.05,.285],[.03,.3],[.025,.34],[0,.34]],t,e,n),rn(i,"paint",4890698,"gasc",[[.085,.26],[.092,.27],[.092,.37],[.084,.375],[.08,.36]],t,e,n)}var xy=[[0,0],[.03,0],[.034,.01],[.034,.07],[.03,.085],[.034,.1],[.033,.15],[.02,.19],[.013,.205],[.013,.23],[0,.23]];function dp(i,t,e,n,s,r,a=1){rn(i,"paint",s,"btl1",xy,t,e,n,a),rn(i,"flat",r,"btl2",[[.0145,.205],[.0155,.21],[.0155,.238],[0,.24]],t,e,n,a)}function up(i,t,e,n,s,r=1){rn(i,"paint",s,"klg",[[0,0],[.028,0],[.034,.008],[.034,.1],[.028,.112],[0,.11]],t,e,n,r)}function pl(i,t,e,n,s,r,a=1){rn(i,"glass",s,"tpl",[[0,0],[.09,0],[.105,.02],[.108,.1],[.105,.19],[.085,.225],[.08,.24]],t,e,n,a),rn(i,"paint",r,"tpt",[[.092,.235],[.096,.245],[.094,.275],[.08,.288],[.025,.292],[.022,.31],[0,.313]],t,e,n,a)}function pp(i,t,e,n,s=0){Te(i,"paint",14212320,t,e,n,.3,.36,.3,.03,0,s),Te(i,"glass",15255696,t,e+.07,n+.135,.22,.22,.04,.02,0,s),rn(i,"paint",13122090,"kkr",[[.12,0],[.125,.012],[.12,.045],[0,.05]],t,e+.355,n)}var Pr=[[13904418,16769658],[15247386,11541528],[3115578,16777215],[2054840,16769658],[14706202,16777215],[12855930,16771316],[5909126,16767050],[5910040,15777888],[1613992,16777215],[14208176,12855842]];function cu(i,t,e,n,s,r,a,o=.125,l=.15){let[c,h]=Pr[r%Pr.length];for(let u=0;u<s;u++)ou(i,t+(a()-.5)*.014,e-u*l*.96,n+(a()-.5)*.02,o,l,.05,c,h,(a()-.5)*.16,(a()-.5)*.4)}function mp(i,t,e,n,s,r){let a=t;for(;a<e-.15;){let o=r()*5|0,[l,c]=Pr[r()*Pr.length|0],h=2+(r()*3|0);if(o===0)for(let u=0;u<h+1&&a<e;u++,a+=.085)dp(i,a+.04,n,s,l,c,1.25);else if(o===1)for(let u=0;u<h&&a<e;u++,a+=.09)up(i,a+.04,n,s,l,1.2),up(i,a+.04,n+.135,s,l,1.2);else if(o===2)for(let u=0;u<h&&a<e;u++,a+=.165)ou(i,a+.08,n+.13,s,.16,.25,.09,l,c,(r()-.5)*.08,(r()-.5)*.3);else if(o===3){for(let u=0;u<4;u++)Te(i,"paint",u%2?l:c,a+.1,n+u*.062,s,.19,.058,.2,.018,0,(r()-.5)*.12);a+=.21}else Te(i,"cloth2",l,a+.12,n,s,.23,.2+r()*.08,.2,.012),Te(i,"flat",c,a+.12,n+.06,s+.098,.16,.09,.012,.005),a+=.25;a+=.02}}function gp(i,t,e,n){if(Te(i,"paint",13117470,t,e,n,.76,1.8,.68,.05),Te(i,"glass",10142928,t,e+.16,n+.325,.62,1.3,.04,.03),Te(i,"lit",16777215,t,e+1.52,n+.33,.6,.18,.035,.03),Te(i,"gold",13685976,t-.27,e+.55,n+.365,.025,.5,.03,.012),!i.lite)for(let s=0;s<4;s++)for(let r=0;r<6;r++)dp(i,t-.23+r*.09,e+.2+s*.31,n+.35,[13904418,15247386,3115578,3810324][(s+(r/3|0))%4],16052710,1.05)}function hu(i,t,e,n,s,r){Te(i,"glass",9416884,t,e,n,s,.46,.5,.02);for(let a of[-1,1])Te(i,"gold",13159632,t,e+(a>0?.455:-.005),n,s+.02,.02,.52,.008);for(let a=0;a<s/.17-1;a++){let[o,l]=Pr[a*3%Pr.length];ou(i,t-s/2+.14+a*.17,e+.13,n+(i.lite?.25:.235),.15,.2,.05,o,l,(r()-.5)*.1)}}function uu(i,t,e,n,s){rn(i,"cloth2",13146200,"tmp",[[0,.01],[.24,.01],[.28,.05],[.29,.05],[.25,0],[0,0]].reverse(),t,e,n);for(let r=0;r<(i.lite?8:16);r++){let a=s()*6.3,o=Math.sqrt(s())*.2;dl(i,"cloth2",[13140522,12085790,14195258][r%3],t+Math.cos(a)*o,e+.04+s()*.05,n+Math.sin(a)*o,.1,.07,.045,Cr/2+(s()-.5)*.6,0,s()*6)}}function fu(i,t,e,n,s=0,r=1){let a=i.m.clone(),o=i.nm.clone();i.m.multiply(new Gt().compose(new I(t,e,n),new Ye().setFromEuler(new Qe(0,s,0)),new I(r,r,r))),i.nm=new Wt().getNormalMatrix(i.m);let l=3816514,c=2237224;Te(i,"flat",l,0,.02,.12,.62,.5,.14,.05);let h=[[.05,.56,.45,.25],[-.06,.5,.41,.235],[-.18,.38,.32,.22],[-.27,.26,.22,.2]];for(let u=0;u<4;u++)Te(i,"flat",c,0,h[u][3]-h[u][2]/2+.02,h[u][0],h[u][1],h[u][2],.16,.055);Te(i,"flat",789776,0,.1,.185,.53,.39,.02,.04),i.geom("glass",es("lyr"+i.lite,()=>xa(i.lite?4:10,i.lite?4:8,(u,f)=>{let d=1-.05*u*u*f*f;return[u*.5*(1-.035*f*f)*d,f*.5*(1-.035*u*u)*d,(1-u*u*.55)*(1-f*f*.55)]},[1])),2767940,0,.295,.187,0,0,0,.49,.355,.045);for(let u=0;u<4;u++)Te(i,"gold",12106944,.06+u*.045,.045,.188,.03,.018,.016,.006);if(Te(i,"red",16724e3,-.24,.045,.188,.014,.014,.012,.005),!i.lite)for(let u=0;u<6;u++)Te(i,"flat",c,-.17+u*.025,.038,.186,.012,.036,.01,.004);rn(i,"flat",c,"ant",[[.06,0],[.055,.02],[.02,.035],[0,.036]],0,.515,.06);for(let u of[-1,1])i.geom("gold",es("antb",()=>new Ge(.35,1,1,5)),13685976,u*.14,.72,.06,0,0,-u*.62,.006,.46,.006);for(let u of[-.22,.22])Te(i,"flat",c,u,0,.08,.08,.03,.2,.01);i.m.copy(a),i.nm=o}function xp(i,t,e,n,s=0){let r=Math.cos(s),a=Math.sin(s),o=(l,c,h,u,f,...d)=>Te(i,l,c,t+h*r+f*a,e+u,n-h*a+f*r,...d,0,s);o("kayu",9067060,0,.06,0,1.12,.44,.5,.025),o("kayu",11039818,0,.485,0,1.18,.035,.56,.016);for(let l of[-1,1]){o("kayu",10250302,l*.275,.1,.245,.52,.35,.025,.012),o("gold",14200912,l*.05,.27,.265,.022,.07,.02,.01);for(let c of[-.18,.18])o("kayu",5913122,l*.48,0,c,.06,.07,.06,.02)}}function _p(i,t,e,n){Te(i,"cloth2",2373742,t,e,n,2.3,.13,1.36,.055);for(let a=0;a<6;a++)for(let o=0;o<4;o++)dl(i,"cloth2",(a+o)%2?3428494:9084096,t-.945+a*.378,e+.118,n-.5+o*.333,.385,.34,.085,Cr/2);dl(i,"cloth2",15789280,t-.83,e+.225,n-.02,.44,.74,.17,Cr/2-.04,0,.06),dl(i,"cloth2",13126202,t-.8,e+.2,n-.02,.46,.3,.155,Cr/2-.04,0,.06),rn(i,"cloth2",5937770,"glg",[[0,0],[.03,.01],[.04,.04],[.09,.08],[.105,.14],[.105,.86],[.09,.92],[.04,.96],[.03,.99],[0,1]],t-.52,e+.235,n+.54,1.05,0,-Cr/2);let s=i.lite,r=(a,o)=>.035+.028*Math.sin(a*7+o*3)+.022*Math.sin(o*11-a*4)+.016*Math.sin(a*17+o*8);i.geom("cloth",es("slm"+s,()=>xa(s?8:22,s?7:18,(o,l)=>{let c=Math.max(Math.abs(o),Math.abs(l)),h=1+.05*Math.sin(l*6+o*2);return[o*.55*h,l*.5*(1+.06*Math.sin(o*5)),c>.93?0:r(o,l)+.02]},[1])),12077626,t+.66,e+.155,n+.08,-Cr/2,0,.16)}function yp(i,t,e,n){rn(i,"paint",15789540,"rc",[[0,0],[.12,0],[.15,.02],[.165,.1],[.165,.19],[.16,.2],[.16,.21],[.15,.245],[.1,.275],[0,.285]],t,e,n),rn(i,"flat",9080466,"rct",[[.03,0],[.03,.015],[0,.018]],t,e+.283,n),Te(i,"flat",3828400,t,e+.05,n+.155,.1,.09,.025,.012),Te(i,"red",16732208,t,e+.065,n+.17,.016,.016,.01,.004)}function vp(i,t,e,n,s=13650490){rn(i,"paint",s,"trm",[[0,0],[.075,0],[.085,.015],[.085,.2],[.075,.235],[.045,.265],[.045,.28]],t,e,n),rn(i,"flat",15789540,"trt",[[.047,.275],[.05,.285],[.046,.33],[0,.335]],t,e,n)}function Mp(i,t,e,n){Te(i,"paint",4161456,t,e,n,1,1.75,.5,.04);for(let s of[0,1,2])Te(i,"paint",11063528,t,e+.06+s*.565,n-.245,.9,.53,.05,.03),Te(i,"flat",16052710,t,e+.28+s*.565,n-.275,.2,.035,.03,.012)}var gn={x:-18.5,z:-24,bed:[-21.4,-22.55],door:[-13.6,-25.35],spawn:[-19.4,-23.4],room:[-23,-14,-26.5,-21.5]},ns=[{id:"pos",n:"Pos Ronda",x:0,z:-4,r:7},{id:"warung",n:"Warung Teh Lilis",x:16,z:-44,r:7},{id:"kios",n:"Deretan Warung Kopi",x:-1,z:-132,r:9},{id:"ruko",n:"Ruko Suradita",x:45,z:-150,r:20},{id:"lapangan",n:"Lapangan Bola",x:48,z:-62,r:16},{id:"posyandu",n:"Posyandu",x:38,z:2,r:8},{id:"musholla",n:"Musholla",x:-14,z:110,r:10},{id:"ayam",n:"Kandang Ayam",x:104,z:-56,r:25},{id:"masjid",n:"Masjid",x:-73,z:-175,r:20}],yy=[{id:"billboard-3",x:60,z:-128,ry:0,w:7,h:3.5,y:4.6},{id:"banner-3",x:9,z:-8,ry:-.5,w:1.3,h:2.6,y:.8},{id:"banner-4",x:26,z:-41,ry:-.4,w:1.3,h:2.6,y:.8}],ml=class extends hl{constructor(...t){super(...t),this.roads=ul,this.pond=[],this.housesD=hp,this.map={x0:-200,z0:-300,w:420,h:580},this.peace=!0,this.lamps=[],this.R=be(77)}build(){let{R:t}=this;for(let n of this.roads){let s=n.p.map(a=>a[0]),r=n.p.map(a=>a[1]);n.bb=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)]}let e=this.b=new De(80);e.lite=!!this.q.lite,this.buildings=[],this.taken.push([-18,-24,9],[0,-4,5],[16,-46,7],[ye[0],ye[1],22],[40,-1,7],[104,-56,32],[-73,-190,22]),this.kground(),this.kontrakan(e),this.pos(e),this.warung(e),this.kios(e),this.ruko(e),this.umum(e),this.ayam(e),e.setAt(0,0,0),this.houses(e),this.isi(e),this.ads=new br(this,e,yy),e.setAt(0,0,0),e.build(this.mats,this.scene),this.ktrees(),this.kmask(),this.grass(),this.bukit()}kground(){let{scene:t,mats:e}=this,n=new sn(1600,1600);n.rotateX(-Math.PI/2);let s=n.attributes.uv,r=n.attributes.position;for(let l=0;l<s.count;l++)s.setXY(l,r.getX(l),r.getZ(l));let a=new qt(n,e.grass);a.receiveShadow=!0,a.renderOrder=-20,t.add(a);let o=(l,c)=>{let h=new De(0);c(h);for(let u of h.build(e,t,{cast:!1}))u.renderOrder=l};o(-18,l=>{for(let c of this.housesD)l.poly("tanah",ft(c[0],c[1],c[2]+3,c[3]+3,-c[4]*Math.PI/180),.01,13350810);l.poly("tanah",ft(ye[0],ye[1],ye[2]+5,ye[3]+5,0),.011,12753520),l.poly("pave",ft(41,-156,146,30,0),.012,14209734),l.poly("tanah",ft(104,-56,60,50,.75),.011,12098164),l.poly("pave",ft(-73,-190,34,32,-.38),.012,15130834),l.poly("pave",ft(1,-4,10,9,0),.013,13617338),l.poly("pave",ft(16,-45.5,13,9,0),.013,13617338),l.poly("pave",ft(40,0,13,13,0),.013,14209734),l.poly("pave",ft(-16,-24,15,19,0),.012,12564652)}),o(-17,l=>{for(let c of this.roads)this.flat(l,"pave",c.p,c.w+1.1,.015,12104358)}),o(-16,l=>{for(let c of this.roads)c.k!=="A"&&this.flat(l,"pave",c.p,c.w,.02,c.k==="G"?14077890:12893616)}),o(-15,l=>{for(let c of this.roads)c.k==="A"&&this.flat(l,"asph",c.p,c.w,.024,15263458)}),o(-14,l=>{this.roads.forEach((f,d)=>{if(f.k==="A")for(let p of this.ribbon(f.p,f.w+.75))this.walk(p,.5,1.02,(x,g,m,y)=>{this.road(x,g,.15,d)||(l.setAt(x,0,g,Math.atan2(-y,m)),l.quad("mark",[-.52,.028,-.17],[.52,.028,-.17],[.52,.028,.17],[-.52,.028,.17],[0,1,0],1907738),l.quad("mark",[-.06,.03,-.19],[.06,.03,-.19],[.06,.03,.19],[-.06,.03,.19],[0,1,0],10262154))})}),l.setAt(ye[0],0,ye[1]);let c=(f,d,p,x)=>l.quad("mark",[f-p/2,.03,d-x/2],[f+p/2,.03,d-x/2],[f+p/2,.03,d+x/2],[f-p/2,.03,d+x/2],[0,1,0],15262418),[,,h,u]=ye;c(0,-u/2,h,.1),c(0,u/2,h,.1),c(-h/2,0,.1,u),c(h/2,0,.1,u),c(0,0,h,.1)})}wall(t,e,n,s,r,a,o,l=0,c=!0){let h=Math.hypot(s-e,r-n),u=Math.atan2(-(r-n),s-e);t.box("wall",(e+s)/2,l,(n+r)/2,h,a,.15,o,u),c&&this.addPoly(ft((e+s)/2,(n+r)/2,h,.15,u),l+a,l>1.9?"step":void 0)}kontrakan(t){t.setAt(0,0,0);let e=10471348,n=2.95;t.box("conc",-17.3,0,-24,11.6,.14,15.4,12108992),this.addPoly(ft(-17.3,-24,11.6,15.4,0),.14,"step"),this.wall(t,-23,-31.5,-23,-16.5,n,e);for(let a of[-31.5,-26.5,-21.5,-16.5])this.wall(t,-23,a,-14,a,n,e);for(let[a,o]of[[-29,0],[-24,1],[-19,0]]){let l=a-2.5,c=a-1.9,h=a-.85,u=a+.1,f=a+1.7;this.wall(t,-14,l,-14,c,n,e),this.wall(t,-14,h,-14,u,n,e),this.wall(t,-14,f,-14,a+2.5,n,e),t.box("wall",-14,2.2,(c+h)/2,.15,n-2.2,1.05,e),t.box("wall",-14,.1,(u+f)/2,.15,.9,1.6,e),t.box("wall",-14,2.2,(u+f)/2,.15,n-2.2,1.6,e),this.addPoly(ft(-14,(u+f)/2,.15,1.6,0),n),t.box("glass",-14,1,(u+f)/2,.04,1.2,1.6,2372666);for(let d of[u,(u+f)/2,f])t.box("flat",-13.95,1,d,.1,1.2,.07,6961698);for(let d of[c,h])t.box("flat",-13.97,.14,d,.2,2.1,.08,6961698);o?t.box("flat",-13.45,.14,c-.05,1.02,2.02,.05,8014380,-.12):(t.box("flat",-14,.14,(c+h)/2,.07,2.04,1,8014380),this.addPoly(ft(-14,(c+h)/2,.15,1.05,0),n)),t.box("flat",-13.9,2.32,a-1.37,.03,.2,.3,15921122),t.box("lit",-13.2,2.55,a-.3,.12,.1,.5,16773328),this.lamps.push([-12.6,2.2,a-.3,16769712,0,.3])}t.box("wall",-18.5,n,-24,9.4,.1,15.4,15262938),t.quad("flat",[-24,3.1,-32.2],[-24,3.1,-15.8],[-18.5,4.5,-15.8],[-18.5,4.5,-32.2],[-1,1,0],9064512),t.quad("flat",[-10.8,2.75,-32.2],[-10.8,2.75,-15.8],[-18.5,4.5,-15.8],[-18.5,4.5,-32.2],[1,1,0],9064512),t.quad("flat",[-10.8,2.72,-32.2],[-10.8,2.72,-15.8],[-14,3.4,-15.8],[-14,3.4,-32.2],[-1,-1,0],12104874);for(let a of[-31.5,-16.5])t.tri("wall",[-23,n,a],[-14,n,a],[-18.5,4.45,a],[0,0,a<-24?-1:1],e);for(let a of[-31.8,-26.5,-21.5,-16.2])t.box("wall",-11.3,.14,a,.22,2.75,.22,15262938),this.addPoly(ft(-11.3,a,.22,.22,0),3);this.wall(t,-14,-31.5,-14,-16.5,.55,e,n,!1);let s=.14,r=(a,o,l,c,h,u,f,d,p=0,x=0,g=0)=>t.box(a,o,s+l,c,h,u,f,d,p,x,g);for(let a=0;a<9;a++)for(let o=0;o<5;o++)r("flat",-22.4+a,.001,-26+o,.97,.012,.97,(a+o)%2?14210764:12175556);this.wall(t,-23,-24.3,-20.6,-24.3,n-.1,14673634),this.wall(t,-20.6,-26.5,-20.6,-25.3,n-.1,14673634),r("flat",-20.6,0,-24.8,.06,2,.95,5933736),this.addPoly(ft(-20.6,-24.8,.15,1,0),3),_p(t,-21.6,s+.012,-22.5),Mp(t,-18.2,s,-21.85),this.addPoly(ft(-18.2,-21.85,1,.5,0),2),r("flat",-17.9,1.75,-21.85,.4,.22,.35,8018490),xp(t,-16,s,-21.95,Math.PI),fu(t,-16,s+.52,-21.93,Math.PI,1.12),this.addPoly(ft(-16,-21.95,1.1,.6,0),.6),r("flat",-19.6,0,-26.1,.34,.06,.34,2763310),t.cyl("flat",-19.6,.2,-26.1,.03,.03,.9,13159632,8),this.kipas=[-19.6,1.15,-26.1],r("wall",-17.6,0,-26.15,1.3,.72,.5,10122832),this.addPoly(ft(-17.6,-26.15,1.3,.5,0),.85),yp(t,-17.9,.86,-26.13),vp(t,-17.3,.86,-26.15),t.cyl("flat",-17.1,.87,-26,.05,.04,.1,15262936,10),lu(t,-16.3,.14,-26.08),r("cloth",-22.9,1.5,-22.8,.02,.62,.45,15919312),r("cloth",-22.88,1.86,-22.8,.02,.22,.4,13122090),r("flat",-15,1.65,-26.4,1.2,.06,.06,6965802);for(let[a,o]of[[-.4,2767450],[-.05,15262936],[.35,9054762]])r("cloth",-15+a,.95,-26.34,.32,.7,.08,o);for(let[a,o,l,c]of[[-18.9,-22.9,14209216,.4],[-17.2,-24.6,3824186,1.2]])r("cloth",a,.015,o,.5,.05,.4,l,c);r("flat",-20.35,.02,-23.6,.09,.012,.17,1053206,.4),r("cloth",-15.6,.012,-24.2,1.1,.02,.7,9063002,.1),r("lit",-18.4,2.68,-24,.9,.06,.08,16774368),this.lamps.push([-18.4,2.4,-24,16771788,"kamar"]);for(let[a,o,l]of[[-13.5,-26,2779802],[-13.45,-25.75,2779802],[-13.5,-30.6,13126202]])r("flat",a,0,o,.24,.05,.1,l,.2);for(let a of[-28.4,-18.3])t.setAt(-11.9,.14,a,.4),Rr(t,a<-20?11545130:2763310),this.addPoly(ft(-11.9,a,1.8,.6,.4),1),t.setAt(0,0,0);for(let a=0;a<3;a++)t.cyl("flat",-13.4,.14,-21.9+a*.38,.14,.17,.28,[11033140,3828362,14209216][a],10),t.ball("leafy",-13.4,.62,-21.9+a*.38,.24,5933620,1.2,8)}pos(t){t.setAt(-.6,0,-4.2,.05);let e=3112783,n=15254074;t.box("conc",0,0,0,4.6,.5,3.4,11051672),t.box("kayu",0,.5,0,4.4,.06,3.2,11041354);for(let a=0;a<10;a++)t.box("kayu",-2+a*.44,.56,0,.425,.02,3.1,a%2?14198888:13146200);for(let a of[-2.1,2.1])for(let o of[-1.5,1.5])t.box("wall",a,.5,o,.16,2.4,.16,e),t.box("wall",a,.5,o,.18,.5,.18,n);t.box("wall",0,.56,-1.5,4.2,.95,.1,e),t.box("wall",0,1.5,-1.5,4.2,.08,.16,n),t.box("wall",-2.1,.56,0,.1,.75,3,e),t.box("wall",-2.1,1.3,0,.16,.07,3,n);let s=2.85;for(let a of[-1,1])t.quad("roof",[-2.9,s,a*2.3],[2.9,s,a*2.3],[2.3,s+1.25,0],[-2.3,s+1.25,0],[0,1,a],11556922),t.quad("wall",[-2.9,s-.03,a*2.3],[2.9,s-.03,a*2.3],[2.3,s+1.2,0],[-2.3,s+1.2,0],[0,-1,-a],14207144),t.tri("roof",[a*2.9,s,-2.3],[a*2.9,s,2.3],[a*2.3,s+1.25,0],[a,1,0],11556922);t.box("flat",0,2.62,2.2,3.4,.5,.05,1858104),t.box("lit",0,2.72,0,.7,.05,.08,16773328),this.lamps.push([-.6,2.2,-4.2,16770744,0,.3]),t.cyl("wall",2.35,1.5,1.7,.11,.11,.75,8015400,10),t.box("flat",2.35,1.7,1.81,.04,.4,.03,1182214),t.cyl("flat",2.35,2.25,1.7,.012,.012,.5,3355443,4);for(let[a,o]of[[.5,.3],[1.1,-.2],[.1,-.5]])t.cyl("glass",a,.58,o,.035,.045,.1,3810324,8),t.cyl("flat",a,.575,o,.07,.07,.01,15790320,10);let r=be(5);for(let a=0;a<16;a++)t.box("flat",.55+(r()-.5)*.7,.585,-.1+(r()-.5)*.5,.05,.012,.1,16052710,r()*6);fu(t,-1.7,.58,-1.12,.25,.85),t.box("wall",1.5,.58,-1.3,.32,.95,.1,13142586,0,-.25),t.cyl("wall",1.5,1.4,-1.46,.03,.03,.7,5911576,6,-.25),t.box("cloth",-1.2,1.7,-1.44,1,.7,.03,9077876);for(let a=0;a<5;a++)t.box("flat",-1.2,1.78+a*.11,-1.42,.8,.02,.01,5592405);t.box("cloth",-.2,.57,1,1.2,.015,.7,9058890,.1),this.addPoly(ft(-.6,-4.2,4.6,3.4,.05),.56,"step");for(let a of[-2.1,2.1])for(let o of[-1.5,1.5])this.addPoly(ft(-.6+a,-4.2+o,.2,.2,0),3);this.addPoly(ft(-.6,-5.7,4.2,.15,.05),1.5),this.addPoly(ft(-2.7,-4.2,.15,3,.05),1.3),Xn(this.scene,-.6+Math.sin(.05)*2.24,2.87,-4.2+2.24,.05,3.3,.44,"POS RONDA RT 04","#1c5a38","#ffe27a"),t.setAt(0,0,0);for(let[a,o,l]of[[3.2,-1.2,.3],[4.6,-5.6,1.2]]){t.setAt(a,0,o,l),t.box("kayu",0,.42,0,1.8,.07,.36,12093520);for(let c of[-.75,.75])t.box("kayu",c,0,0,.08,.42,.32,10119744);this.addPoly(ft(a,o,1.8,.36,l),.49,"step")}t.setAt(0,0,0)}warung(t){t.setAt(20,0,-48.6);let e=15251530;t.box("conc",0,0,1,7.4,.16,6.8,11578016),t.box("wall",0,.16,-1.9,7,2.75,.15,e);for(let r of[-1,1])t.box("wall",r*3.5,.16,-.4,.15,2.75,3.1,e),this.addPoly(ft(20+r*3.5,-49,.2,3.2,0),3);t.box("flat",0,2.95,0,7.8,.08,4.8,8358544,0,.06),t.box("cloth",0,2.5,3.1,7.6,.05,2.3,3108792,0,.22);for(let r of[-3.6,3.6])t.cyl("flat",r,0,4.1,.035,.035,2.35,10133668,6);t.box("kayu",-.6,.16,1.15,5.6,.85,.55,11565636),hu(t,-.6,1.01,1.15,5.6,be(4)),this.addPoly(ft(19.4,-47.45,5.6,.55,0),1.6),this.addPoly(ft(20,-50.5,7,.2,0),3),this.addPoly(ft(20,-47.6,7.4,6.8,0),.16,"step");let n=be(9),s=[14170666,15777840,3836490,2779840,15235626,14174874,15789792,6961802];for(let r=0;r<4;r++)t.box("wall",-.6,.75+r*.5,-1.62,5.4,.04,.42,9067060),mp(t,-3.25,2.05,.79+r*.5,-1.56,n);t.cyl("flat",-.3,2.47,1.6,.012,.012,.01,8947848,4);for(let r=0;r<38;r++){let a=-3.25+r*.162;Math.abs(a-.6)<.5||cu(t,a,2.36,1.6+r%2*.07,3+(n()*3|0),r*7%10,n,.135,.155)}t.box("wall",-.2,2.43,1.62,6.4,.035,.035,10133668);for(let r=0;r<5;r++)pl(t,-3.2+r*.25,1.485,1.12,[14200944,13138490,15259816,11029034,14205024][r],[13646378,2779840,3115578][r%3],1.05);pp(t,-1.75,1.485,1.12),uu(t,1.65,1.49,1.14,n),gp(t,2.95,.16,-.6);for(let r=0;r<3;r++)lu(t,3+r*.02,.16,.7+r*.34,1.12);for(let r=0;r<3;r++)fp(t,2.52,.16,.78+r*.32);t.box("kayu",-.4,.55,3.05,3.4,.06,.5,12093520);for(let r of[-1.8,1])t.box("wall",r,.16,3.05,.07,.4,.45,8016432);this.addPoly(ft(19.6,-45.55,3.4,.5,0),.61,"step"),t.box("lit",0,2.62,1.2,1,.05,.1,16774368),this.lamps.push([20,2.2,-46.2,16773328,0,.45]),t.setAt(0,0,0),Xn(this.scene,20,3.35,-46.15,0,5.6,.7,"WARUNG TEH LILIS","#b8281c","#ffffff","KOPI  \xB7  GORENGAN  \xB7  PULSA  \xB7  GALON")}kios(t){[["KOPI KANG UJANG",3836538,14174250],["SEBLAK BI IYAM",14186570,2787914],["GORENGAN MANG ADE",9071280,14723114]].forEach(([e,n,s],r)=>{let a=-135.6+r*3.6,o=2.6;t.setAt(o,0,a,-Math.PI/2),t.box("conc",0,0,.3,3.3,.14,3.4,11051672),t.box("wall",0,.14,-1.2,3.2,2.4,.1,n);for(let l of[-1,1])t.box("wall",l*1.6,.14,-.3,.1,2.4,1.9,n);t.box("flat",0,2.5,-.1,3.5,.07,2.8,9080722,0,.07),t.box("cloth",0,2.2,1.75,3.3,.04,1.3,s,0,.3),t.box("wall",0,.14,.7,3,.85,.5,10119738);{let l=be(r+31);hu(t,-.5,.99,.7,1.7,l),pl(t,-1.2,1.46,.7,14200944,13646378),pl(t,-.93,1.46,.7,11029034,2779840),uu(t,-.35,1.465,.7,l);for(let c=0;c<7;c++)cu(t,-1.4+c*.16,2.1,1.02,3,c*3+r,l)}t.cyl("flat",1,1,.7,.26,.3,.14,2763308,14),t.box("lit",0,2.32,.6,.6,.05,.08,16773328),t.box("wall",0,.42,1.9,2.4,.06,.3,11040840);for(let l of[-1,1])t.box("wall",l,0,1.9,.06,.42,.26,8016432);this.addPoly(ft(o+.3,a,2.1,3.2,0),2.6),this.addPoly(ft(o-1.9,a,.3,2.4,0),.48,"step"),this.lamps.push([o-.8,2.1,a,16771264,0,.35]),Xn(this.scene,o-1.35,2.72,a,-Math.PI/2,3.1,.42,e,"#2a2018","#ffe9b0")}),t.setAt(0,0,0),this.taken.push([1.5,-132,7])}ruko(t){let e=[[-18,12,"MARTKITA",2779840,2],[-9,6,"PULSA & SERVIS HP",14174250,2],[-2,6,"APOTEK SEHAT",2792026,2],[4.5,6,"BARBER BANG OJAN",2763310,2],[12,8,"SEGAR MART",14170666,2],[20,6.5,"LAUNDRY KILOAN",3840704,3],[27,7,"FOTOKOPI & PRINT",14721066,2],[35,8.5,"BENGKEL MOTOR",4868686,2],[50,10,"TOKO KELONTONG BAROKAH",3115594,2],[58,6,"AYAM GEPREK",14174762,2],[64,6,"WARNET",4864666,3],[70,6,"JAHIT RAPI",11033226,2],[76.5,6.5,"TOKO CAT",14711338,2],[84.5,8,"BAHAN BANGUNAN",9067050,2],[106,7,"KLINIK GIGI",3842208,3]],n=-167.5,s=-154.5;for(let[r,a,o,l,c]of e){let h=be(r*7+300|0),u=[[r-a/2,n],[r+a/2,n],[r+a/2,s],[r-a/2,s]];t.setAt(0,0,0);let f=rl(t,u,{f:c,fh:3.4,c:[15261900,14673122,15128260,14212296][h()*4|0],t:16052714,a:l,r:10132118,roof:"flat",clean:1},h);this.addPoly(u,f);let d=h()<.35;if(t.box(d?"flat":"glass",r,.1,s+.28,a-.9,2.75,.12,d?10134182:2767424),d)for(let p=0;p<12;p++)t.box("flat",r,.25+p*.22,s+.35,a-.95,.03,.03,8028806);else t.box("lit",r,2.3,s+.36,a-1.4,.16,.04,16774368);t.box("cloth",r,3.02,s+1.1,a-.3,.06,1.7,l,0,.2),Xn(this.scene,r,3.72,s+.48,0,a-.5,.8,o,"#"+new Dt(l).getHexString(),"#ffffff"),d||this.lamps.push([r,2.6,s+1.2,16773336])}}umum(t){let e=be(3);t.setAt(0,0,0);let n=ft(40,-1,7,8.5,0);rl(t,n,{f:1,fh:3.4,c:15789280,t:16777215,a:3842154,r:10111540,door:[36.5,-1],clean:1},e),this.addPoly(n,3.8),Xn(this.scene,36.2,3.2,-1,-Math.PI/2,5,.55,"POSYANDU ANGGREK","#1f7a4c","#ffffff");let s=(r,a,o,l,c,h,u,f)=>{t.setAt(r,0,a,c),t.box("conc",0,0,0,o+3,.3,l+3,13617338),t.box("wall",0,.3,0,o,h,l,16052710);let d=Math.round(o/2.6),p=Math.round(l/2.6);for(let _ of[-1,1]){for(let v=0;v<d;v++){let w=(v+.5-d/2)*o/d;t.box("lit",w,1.1,_*l/2,1.05,h*.45,.1,16767130),t.cyl("lit",w,1.1+h*.45-.52,_*l/2,.52,.52,.1,16767130,16,Math.PI/2),t.box("wall",w+o/d/2,.3,_*(l/2+.1),.3,h,.3,4168298)}for(let v=0;v<p;v++){let w=(v+.5-p/2)*l/p;t.box("lit",_*o/2,1.1,w,.1,h*.45,1.05,16767130),t.box("wall",_*(o/2+.1),.3,w+l/p/2,.3,h,.3,4168298)}}t.box("wall",0,h+.3,0,o+1.4,.4,l+1.4,4168298),t.box("wall",0,h+.7,0,o+1,.5,l+1,16316142),t.cyl("wall",0,h+1.2,0,u*1.05,u,1,16052710,24),t.geom("blue",new Re(u,32,14,0,6.3,0,1.571),3119730,0,h+2.2,0,0,0,0,1,1.05,1),t.cyl("gold",0,h+2.1+u*1.05,0,.07,.03,1.6,15779936,6),this.addPoly(ft(r,a,o,l,c),h),this.addPoly(ft(r,a,o+3,l+3,c),.3,"step");let x=o/2+2.6,g=l/2-1;t.cyl("wall",x,0,g,u*.3,u*.24,h*2.6,16052710,10),t.cyl("wall",x,h*2.6,g,u*.42,u*.42,.3,4168298,10),t.geom("blue",new Re(u*.3,14,8,0,6.3,0,1.571),3119730,x,h*2.6+.3,g,0,0,0,1,1.3,1);let m=Math.cos(c),y=Math.sin(c);this.addPoly(ft(r+x*m+g*y,a-x*y+g*m,u*.6,u*.6,c),9),Xn(this.scene,r+y*(l/2+.3),h+.1,a+m*(l/2+.3),c,Math.min(o*.7,7),.6,f,"#1d5a3c","#ffeeb0"),this.lamps.push([r+y*(l/2+2),3,a+m*(l/2+2),16771256])};s(-73,-190,21,19,-.38,6,4.6,"MASJID JAMI SURADITA"),s(-19,112.5,8,7,.1,3.4,1.7,"MUSHOLLA");for(let r of[-1,1]){t.setAt(ye[0],0,ye[1]+r*ye[3]/2);for(let a of[-1.5,1.5])t.cyl("wall",a,0,0,.05,.05,2,13148256,8);t.box("wall",0,1.95,0,3.1,.09,.09,13148256)}t.setAt(0,0,0)}ayam(t){for(let[n,s]of[[98,-66],[109,-56]]){t.setAt(n,0,s,.72),t.box("conc",0,0,0,24,.3,6,9077880);for(let r=0;r<=8;r++)for(let a of[-1,1])t.cyl("wall",-12+r*3,.3,a*3,.09,.09,2.6,11045460,6);for(let r of[-1,1]){t.box("wall",0,.3,r*3,24,.7,.06,10123850);for(let a=0;a<5;a++)t.box("wall",0,1.15+a*.3,r*3,24,.035,.035,12098148);t.quad("roof",[-12.8,2.7,r*4],[12.8,2.7,r*4],[12.8,4.3,0],[-12.8,4.3,0],[0,1,r],10119760),t.quad("wall",[-12.8,2.68,r*4],[12.8,2.68,r*4],[12.8,4.26,0],[-12.8,4.26,0],[0,-1,-r],12099712)}for(let r=0;r<6;r++)t.box("lit",-10+r*4,2.6,0,.2,.16,.2,16760928);this.addPoly(ft(n,s,24,6,.72),3),this.lamps.push([n,2.4,s,16756816])}t.setAt(0,0,0),Xn(this.scene,91,2,-78,-.3,4.4,.9,"PETERNAKAN AYAM","#5a3a1a","#ffe9b0","DICARI TENAGA HARIAN"),t.setAt(91,0,-78,-.3);for(let n of[-2,2])t.cyl("wall",n,0,-.06,.05,.05,2.5,8016432,6);t.setAt(0,0,0)}isi(t){let{R:e,scene:n}=this,s=[],r=(c,h,u)=>{for(let f=0;f<8;f++)for(let d of[f,f+1]){let p=d/8;s.push(c[0]+(h[0]-c[0])*p,c[1]+(h[1]-c[1])*p-u*4*p*(1-p),c[2]+(h[2]-c[2])*p)}};this.roads.forEach((c,h)=>{if(c.k==="B"&&h>6||!c.n&&c.k==="G")return;let u=c.k==="G"?24:27,f=null;this.walk(this.ribbon(c.p,c.w+1.7)[h%2],c.k==="G"?14:8,u,(d,p,x,g)=>{if(this.road(d,p,.15)||!this.free(d,p,.2)){f=null;return}let m=Math.atan2(-g,x),y=h%2?1:-1;t.setAt(d,0,p,m),t.cyl("conc",0,0,0,.14,.09,7.6,10131084,8),t.box("flat",0,7.1,0,.08,.1,1.3,4868682),t.box("flat",0,5.2,y*.7,.06,.06,1.4,5923430),t.box("lit",0,5.12,y*1.4,.16,.08,.42,16773328),e()<.25&&t.cyl("flat",0,5.4,0,.25,.25,.7,6976118,10),this.addPoly(ft(d,p,.3,.3,0),7),this.taken.push([d,p,.8]),this.lamps.push([d+g*-y*-1.4,5,p+x*y*1.4,16767392]);let _=[[-.55,7.25],[.55,7.25],[0,6.6],[.1,6.3],[-.1,6.1]].map(([w,b])=>[d-g*w,b,p+x*w]);f&&Math.hypot(f[0][0]-d,f[0][2]-p)<60&&_.forEach((w,b)=>r(f[b],w,.4+(b>1?.4+e()*.5:e()*.2))),f=_;let v=this.housesD.map(w=>[Math.hypot(w[0]-d,w[1]-p),w]).filter(w=>w[0]<20).sort((w,b)=>w[0]-b[0]).slice(0,3);for(let[,w]of v)r([d,6.4,p],[w[0],3.6,w[1]],.5)})});let a=new oe;a.setAttribute("position",new Ut(s,3)),n.add(new mr(a,new ys({color:1381658})));let o=[14174778,3828400,15789280,14725184,3836506,13134490,2763316];for(let c of this.housesD){let h=-c[4]*Math.PI/180,u=e(),f=e()<.5?1:-1,d=f*(c[2]/2+.9),p=c[0]+Math.cos(h)*d,x=c[1]-Math.sin(h)*d;if(this.free(p,x,.1)){if(t.setAt(p,0,x,h+Math.PI/2),u<.22){for(let g of[-1.2,1.2])t.cyl("wall",g,0,0,.03,.03,1.75,11045460,5);t.box("flat",0,1.7,0,2.5,.025,.1,8947848);for(let g=0;g<6;g++)e()<.85&&t.box("cloth",-1+g*.4,1+e()*.15,0,.34,.7,.02,o[e()*7|0],0,(e()-.5)*.2)}else if(u<.42)t.setAt(p,0,x,h+e()),Rr(t,o[e()*7|0]),this.addPoly(ft(p,x,1.7,.5,h),1);else if(u<.6)for(let g=0;g<4;g++)t.cyl("flat",-.9+g*.55,0,0,.13,.17,.28,[11033140,14209216,3828362][g%3],8),t.ball("leafy",-.9+g*.55,.5,0,.24,[5933620,4880954,9067066][e()*3|0],1.3,7);else if(u<.68)t.cyl("flat",0,0,0,.42,.38,1,2779824,14),t.box("flat",.9,0,0,.5,.5,.4,3815998);else if(u<.74)t.cyl("wall",0,0,0,.03,.03,2.6,9079434,5),t.cyl("wall",0,2.2,.3,.2,.2,.42,13146704,9),t.cyl("wall",0,2.62,.3,.2,.02,.2,9067056,9);else if(u<.8)for(let g=0;g<7;g++)t.box("conc",(e()-.5)*1.4,0,(e()-.5)*.6,.4,.18,.2,11557434,e()*3)}}for(let[c,h,u,f,d]of[[-2.2,60,1.6,3832496,13650480],[2,-98,1.5,14721072,2787930],[36,-139,.1,14210248,14725168]])t.setAt(c,0,h,u),cl(t,f,d),this.addPoly(ft(c,h,1.8,.95,u),1.8),this.taken.push([c,h,2]),this.lamps.push([c,1.9,h,16771264]);this.walk([[-4.5,-128],[-6,-14]],6,26,(c,h)=>{for(let u=0;u<14;u++){let f=u/13,d=c-4.4+f*8.8,p=5-4*.5*f*(1-f)*1.4;t.setAt(d,p,h,0),t.tri("cloth",[-.2,0,0],[.2,0,0],[0,-.42,0],[0,0,1],[14166570,16052714][u%2]),t.tri("cloth",[-.2,0,0],[.2,0,0],[0,-.42,0],[0,0,-1],[14166570,16052714][u%2])}});for(let[c,h,u]of[[8.5,-152.6,4],[46,-152.6,5],[3.4,-8.6,2],[23,-43.2,2]])for(let f=0;f<u;f++){let d=c+f*.95;t.setAt(d,0,h,1.5+e()*.2),Rr(t,o[e()*7|0]),this.addPoly(ft(d,h,.5,1.6,0),1),this.taken.push([d,h,.8])}let l=["mpv","pickup","mpv","angkot"];[[-26,-152.5,.1],[68,-152.3,0],[-79,-60,1.57],[90,-142.5,.05],[-52,90,1.4],[97,36,1.5]].forEach(([c,h,u],f)=>this.park(t,l[f%4],c,h,u,[13159632,15790316,2767450,2787930,9051164,11577488][f]));for(let c=0;c<160;c++){let h=this.roads[e()*25|0],u=1+(e()*(h.p.length-1)|0),f=e();t.setAt(h.p[u-1][0]+(h.p[u][0]-h.p[u-1][0])*f+(e()-.5)*h.w,.03,h.p[u-1][1]+(h.p[u][1]-h.p[u-1][1])*f+(e()-.5)*h.w,e()*6),t.box("flat",0,0,0,.07+e()*.12,.008,.16,[11569738,9075258,15262936][c%3],0,e()*.2)}t.setAt(0,0,0)}ktrees(){let{R:t,q:e}=this,n={broad:[],palm:[],bush:[],dead:[]},s=(a,o,l,c,h)=>{this.free(o,l,h)&&(n[a].push([o,l,c,t()*6.28]),a!=="bush"&&(this.taken.push([o,l,1.4]),this.addPoly(ft(o,l,.4*c,.4*c,0),4)))},r=e.lite?.45:1;for(let[a,o,l]of[[5.5,-9.5,1.25],[27,-40,1.1],[31,-84,1.1],[65,-84,1.2],[66,-42,1.1],[30,-52,1],[-9,-34,.7]])s("broad",a,o,l,.2);for(let a=0;a<900*r;a++){let o=Ue.x0+t()*(Ue.x1-Ue.x0),l=Ue.z0+t()*(Ue.z1-Ue.z0),c=t();s(c<.3?"broad":c<.52?"palm":"bush",o,l,c<.3?.55+t()*.45:c<.52?.45+t()*.4:.6+t()*.5,c<.52?1.1:.4)}for(let a=0;a<1100*r;a++){let o=t()*6.283,l=150+t()*260,c=Math.cos(o)*l*.8,h=Math.sin(o)*l;c>Ue.x0-6&&c<Ue.x1+6&&h>Ue.z0-6&&h<Ue.z1+6||s(t()<.7?"broad":"palm",c,h,.9+t()*.7,.8)}this.plant(n)}kmask(){let t=this.map,e=(o,l)=>{let c=document.createElement("canvas");c.width=t.w*o,c.height=t.h*o;let h=c.getContext("2d");h.scale(o,o),h.translate(-t.x0,-t.z0),h.fillStyle=l.bg,h.fillRect(t.x0,t.z0,t.w,t.h);let u=(d,p)=>{h.fillStyle=p,h.beginPath(),d.forEach((x,g)=>g?h.lineTo(...x):h.moveTo(...x)),h.closePath(),h.fill()};u(ft(ye[0],ye[1],ye[2]+5,ye[3]+5,0),l.field),u(ft(104,-56,60,50,.75),l.field),u(ft(41,-156,146,30,0),l.pave);for(let d of this.roads)h.strokeStyle=l.road,h.lineWidth=d.w+(l.pad?1.6:0),h.lineCap=h.lineJoin="round",h.beginPath(),d.p.forEach((p,x)=>x?h.lineTo(...p):h.moveTo(...p)),h.stroke();for(let d of this.housesD)u(ft(d[0],d[1],d[2]+(l.pad?3.2:0),d[3]+(l.pad?3.2:0),-d[4]*Math.PI/180),l.house);let f=l.pad?2:0;for(let[d,p,x,g,m,y]of[[-17+f/2,-24,12+f*2,15+f*2,0,l.home],[l.pad?1:-.6,l.pad?-4:-4.2,5+f*2.8,4+f*2.8,0,l.sp],[l.pad?16:20,l.pad?-45.5:-48.4,7.5+f*3.2,5+f*2.6,0,l.sp],[2.6,-132,4+f,11,0,l.sp],[40,-1,7+f*3,8+f*3,0,l.sp],[-73,-190,21+f*7,19+f*7,-.38,l.mosque],[-19,112.5,8+f*2,7+f*2,.1,l.mosque]])u(ft(d,p,x,g,m),y);for(let[d,p]of[[-9,32],[23,34],[67,44],[106,7]])u(ft(d,-161,p,13,0),l.sp);return c},n="#000",s=e(2,{bg:"#fff",field:n,pave:n,road:n,house:n,home:n,sp:n,mosque:n,pad:1}),r=s.getContext("2d").getImageData(0,0,s.width,s.height).data,a=new Uint8Array(s.width*s.height);for(let o=0;o<a.length;o++)a[o]=r[o*4];this.mask=new $i(a,s.width,s.height,ws),this.mask.unpackAlignment=1,this.mask.magFilter=this.mask.minFilter=bn,this.mask.needsUpdate=!0,this.mini=e(3,{bg:"#3f5232",field:"#a88a60",pave:"#8a8272",road:"#d8cfbe",house:"#7a6250",home:"#5ac08a",sp:"#e0a040",mosque:"#4fb08a"})}bukit(){let t=document.createElement("canvas");t.width=2048,t.height=128;let e=t.getContext("2d"),n=be(8);for(let[a,o]of[["rgba(255,255,255,.35)",60],["rgba(255,255,255,.8)",34]]){e.fillStyle=a;for(let l=0;l<260;l++){let c=n()*2048,h=14+n()*40;e.beginPath(),e.ellipse(c,128,h,o*(.4+n()*.6),0,Math.PI,0),e.fill()}e.fillRect(0,118,2048,10)}let s=new ni(t);s.wrapS=di,this.hillM=new Pn({map:s,transparent:!0,side:Ve,fog:!1,depthWrite:!1});let r=this.hill=new qt(new Ge(640,640,60,48,1,!0),this.hillM);r.position.y=27,r.renderOrder=-30,this.scene.add(r)}};function bp(i,t,e){let n=new _e;n.dynamicChildren=!0;let s=new De(0),r=(a,o,l,c,h,u=1,f=1,d=1)=>s.geom("cloth2",vy,h,a,o,l,0,0,0,c*u,c*f,c*d);if(t==="ayam"){r(0,.22,0,.12,e,.85,.9,1.25),r(0,.36,-.13,.055,e),s.geom("cloth2",new mi(.045,.2,6),e,0,.3,-.11,-.4),s.geom("cloth2",new mi(.018,.05,5),14721072,0,.355,-.2,-1.57),s.box("cloth2",0,.39,-.13,.015,.05,.06,14166554),s.geom("cloth2",new mi(.07,.2,6),e,0,.33,.16,.9);for(let a of[-.04,.04])s.cyl("cloth2",a,0,0,.008,.008,.14,14721072,4)}else{r(0,.2,0,.1,e,.8,.85,1.9),r(0,.29,-.2,.07,e);for(let a of[-1,1]){s.geom("cloth2",new mi(.022,.05,4),e,a*.04,.36,-.2);for(let o of[-.12,.12])s.cyl("cloth2",a*.045,0,o,.018,.022,.15,e,6)}s.cyl("cloth2",0,.22,.3,.015,.01,.26,e,5,.7)}return s.build(i,n),n.traverse(a=>{a.matrixAutoUpdate=!0,a.castShadow=!0}),n}var vy=new Re(1,12,9);var _a=()=>window.TOKOH||{},pu=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},Ps=null,mu=!1,xl={},du=new Ye,Sp=new I;function wp(){if(Ps)return Ps;let i=_a()._klip;Ps={...i,c:{}};for(let t in i.klip){let e=i.klip[t];Ps.c[t]={...e,q:new Int16Array(pu(e.q)),h:new Int16Array(pu(e.h))}}return Ps}var gl=(i,t,e,n,s)=>new Promise(r=>{let a=new Ze;a.colorSpace=n?Be:"",a.flipY=!1,a.anisotropy=mu?2:8;let o=new Image;o.onload=()=>{if(mu&&o.width>1024){let l=document.createElement("canvas");l.width=o.width/2,l.height=o.height/2,l.getContext("2d").drawImage(o,0,0,l.width,l.height),a.image=l}else a.image=o;a.needsUpdate=!0,r(a)},o.onerror=()=>r(null),o.src="data:image/webp;base64,"+i}),My=i=>!!(_a()._klip&&_a()[i]),by=i=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float kul=step(vMapUv.x,.375)*step(vMapUv.y,.912);float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*(kul*vec3(.16,.045,.02)+.05)*fr*length(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*1.4;outgoingLight*=mix(vec3(1.),vec3(1.05,.985,.95),kul);
#include <opaque_fragment>`)},i);async function _l(i,t){mu=!!t,wp(),await Promise.all(i.filter(e=>My(e)&&!xl[e]).map(async e=>{let n=_a()[e],s=pu(n.bin),r=h=>{let u=new oe,f=h.n,d=(g,m,y,_,v)=>u.setAttribute(g,new qe(new m(s,h[_][0],f*y),y,v)),p=new Int16Array(s,h.p[0],f*3),x=new Float32Array(f*3);for(let g=0;g<f*3;g++)x[g]=p[g]/32767*2.4;return u.setAttribute("position",new qe(x,3)),d("normal",Int8Array,4,"nn",!0),d("uv",Uint16Array,2,"uv",!0),d("skinIndex",Uint8Array,4,"i"),d("skinWeight",Uint8Array,4,"w",!0),u.setIndex(new qe(new Uint16Array(s,h.t[0],h.t[1]),1)),u.boundingSphere=new Hn(new I(0,.9,0),1.6),u},[a,o,l,c]=await Promise.all([gl(n.map,0,0,1),n.nrm?gl(n.nrm):null,gl(n.rgh),gl(n.alf,0,0,1)]);xl[e]={bones:n.bones,hi:n.hi?r(n.hi):null,lo:r(n.lo),al:n.al?r(n.al):null,m:by(new Fe({map:a,normalMap:o,normalScale:new tt(.9,.9),roughnessMap:l,roughness:1,metalness:0,envMapIntensity:.8,side:Mn})),a:new Fe({map:c,alphaTest:.42,roughness:.62,side:Mn,envMapIntensity:.7})},delete _a()[e].bin}))}var gu={};function xu(i){let t=new _e;return t.dynamicChildren=!0,t.userData={nanti:1,J:{}},xl[i]?Ep(t,i):(gu[i]||=[]).push(t),t}function _u(i){for(let t of gu[i]||[])Ep(t,i);delete gu[i]}function Ep(i,t){let e=xl[t],n=wp(),s=new _e;s.rotation.y=Math.PI,i.add(s);let r=n.nama.map(p=>{let x=new ia;return x.name=p,x}),a=e.bones;n.par.forEach((p,x)=>{let g=r[x];p<0?(s.add(g),g.position.fromArray(a[x])):(r[p].add(g),g.position.set(a[x][0]-a[p][0],a[x][1]-a[p][1],a[x][2]-a[p][2]))});let o=a.map(p=>new Gt().makeTranslation(-p[0],-p[1],-p[2])),l=new wo(r,o),c=(p,x)=>{if(!p)return null;let g=new So(p,x);return g.bind(l,new Gt),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!0,g.boundingSphere=p.boundingSphere,s.add(g),g},h=c(e.hi,e.m),u=c(e.lo,e.m),f=c(e.al,e.a);h&&(u.visible=!1);let d=n.nama.length;i.userData={orang:t,bones:r,B:Object.fromEntries(n.nama.map((p,x)=>[p,r[x]])),hi:h,lo:u,al:f,inn:s,w:{idle:1},t:{idle:Math.random()*6},q:new Float32Array(d*4),hs:a[0][1]/n.hip,y0:a[0][1],ph:Math.random(),J:{},lk:0},i.traverse(p=>{p.matrixAutoUpdate=!0}),i.dynamicChildren=!0}var Is=new Float32Array(160);function Sy(i,t,e,n,s){let r=Ps.nama.length,a=i.f,o=t*i.fps,l=i.l?(Math.floor(o)%a+a)%a:Math.min(a-1,Math.max(0,Math.floor(o))),c=i.l?(l+1)%a:Math.min(a-1,l+1),h=o-Math.floor(o),u=i.q,f=l*r*4,d=c*r*4;for(let x=0;x<r;x++){let g=x*4,m=0,y=0;for(let b=0;b<4;b++)m+=u[f+g+b]*u[d+g+b];let _=m<0?-h:h,v=[0,0,0,0];for(let b=0;b<4;b++)v[b]=(u[f+g+b]*(1-h)+u[d+g+b]*_)/32767,y+=v[b]*Is[g+b];let w=y<0?-e:e;for(let b=0;b<4;b++)Is[g+b]+=v[b]*w}let p=i.h;for(let x=0;x<3;x++)s[x]+=(p[l*3+x]*(1-h)+p[c*3+x]*h)/1e4*e}function Tp(i,t,e,n={}){let s=i.userData,r=s.w,a={},o=Ps.c,l=e/(s.hs||1);if(n.klip&&o[n.klip])a[n.klip]=1;else if(n.ride)a.naik=1;else if(n.lie)a.tidur=1;else if(n.sit){let x=n.sila?"sila":"duduk";a[n.talk?x+"_bicara":n.hp?x+"_hp":x]=1}else if(n.air)a.lompat=1;else if(n.crouch)a.jongkok=1;else if(n.bawa)a[l>.25?"bawa_jalan":"bawa_diam"]=1;else if(l>.25){let x=Math.min(1,Math.max(0,(l-2)/1.8));a.jalan=1-x,a.lari=x}else a[n.wave?"lambai":n.talk?"bicara":n.hp?"hp":s.id||"idle"]=1;let c=1-Math.exp(-t*(n.cepat||9)),h=0;for(let x in a)x in r||(r[x]=0,x in s.t||(s.t[x]=o[x].l?Math.random()*3:0));for(let x in r)r[x]+=((a[x]||0)-r[x])*c,r[x]<.01&&!a[x]?delete r[x]:h+=r[x];let u=(r.jalan||0)+(r.bawa_jalan||0),f=r.lari||0;if(u+f>0){let x=o.jalan,g=o.lari,m=Math.max(l,.6)/(u+f)*(u/x.v/(x.f/x.fps)+f/g.v/(g.f/g.fps));s.ph=(s.ph+t*m)%1,s.t.jalan=s.t.bawa_jalan=s.ph*x.f/x.fps,s.t.lari=s.ph*g.f/g.fps}Is.fill(0);let d=[0,0,0];for(let x in r)x!=="jalan"&&x!=="lari"&&x!=="bawa_jalan"&&(s.t[x]+=t),Sy(o[x],s.t[x],r[x]/h,r,d);let p=s.bones;for(let x=0;x<p.length;x++)p[x].quaternion.set(Is[x*4],Is[x*4+1],Is[x*4+2],Is[x*4+3]).normalize();if(p[0].position.set(d[0]*s.hs,s.y0+d[1]*s.hs,d[2]*s.hs),n.lihat){let x=Math.max(-1,Math.min(1,n.lihat));s.lk+=(x-s.lk)*c*.5}else s.lk*=1-c*.5;Math.abs(s.lk)>.01&&(du.setFromAxisAngle(Sp.set(0,1,0),s.lk*.55),s.B.Head.quaternion.premultiply(du),s.B.Neck1.quaternion.premultiply(du.setFromAxisAngle(Sp,s.lk*.3)))}function Ap(i,t){let e=i.userData;if(!e.orang)return;let n=t>13;e.hi&&(e.hi.visible=!n,e.lo.visible=n),e.al&&(e.al.castShadow=t<9)}var re={on:!1,x:0,y:0,run:!1};function Rp({look:i,jump:t,act:e,pause:n,active:s}){let r=y=>document.getElementById(y),a=r("tc"),o=r("js"),l=r("jk"),c=70,h=null,u=null,f=0,d=0,p=0,x=0,g=()=>{h=null,re.x=re.y=0,re.run=!1,l.style.transform="",o.classList.remove("on","run"),o.style.left=o.style.top=""};a.addEventListener("pointerdown",y=>{if(!(!s()||y.target!==a)){y.preventDefault(),c=o.offsetWidth/2||70,y.clientX<innerWidth*.48&&h===null?(h=y.pointerId,f=Math.max(c+14,y.clientX),d=Math.min(innerHeight-c-14,Math.max(c+14,y.clientY)),o.style.left=f+"px",o.style.top=d+"px",o.classList.add("on")):u===null&&(u=y.pointerId,p=y.clientX,x=y.clientY);try{a.setPointerCapture(y.pointerId)}catch{}}}),a.addEventListener("pointermove",y=>{if(y.pointerId===h){let _=(y.clientX-f)/c,v=(y.clientY-d)/c,w=Math.hypot(_,v);re.run=w>1.12,w>1&&(_/=w,v/=w),l.style.transform=`translate(${_*c}px,${v*c}px)`,o.classList.toggle("run",re.run);let b=Math.hypot(_,v)<.16;re.x=b?0:_,re.y=b?0:v}else y.pointerId===u&&(i(y.clientX-p,y.clientY-x),p=y.clientX,x=y.clientY)});for(let y of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(y,_=>{_.pointerId===h&&g(),_.pointerId===u&&(u=null)});let m=(y,_)=>r(y).addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation(),s()&&_()});m("bj",t),m("be",e),m("pr",e),m("bp",n),addEventListener("contextmenu",y=>{re.on&&y.preventDefault()}),re.reset=()=>{g(),u=null}}var Cp=()=>matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900;function Pp(){let i=document.documentElement;try{let t=(i.requestFullscreen||i.webkitRequestFullscreen)?.call(i);Promise.resolve(t).catch(()=>{})}catch{}}var yl=class{start(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.sampleRate*2,s=this.nb=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);for(let u=0;u<n;u++)r[u]=Math.random()*2-1;this.out=e.createGain(),this.out.gain.value=.8;let a=e.createDynamicsCompressor();this.out.connect(a),a.connect(e.destination),this.wind=this.loop(420,"lowpass",.02),this.city=this.loop(120,"lowpass",.06);let o=e.createOscillator(),l=e.createOscillator(),c=e.createGain();o.frequency.value=4300,l.type="square",l.frequency.value=17,c.gain.value=.5,this.cr=e.createGain(),this.cr.gain.value=0;let h=e.createGain();h.gain.value=.5,l.connect(c),c.connect(h.gain),o.connect(h),h.connect(this.cr),this.cr.connect(this.out),o.start(),l.start(),this.next={bird:0,gtr:0,cl:0}}loop(t,e,n){let s=this.c,r=s.createBufferSource(),a=s.createBiquadFilter(),o=s.createGain();return r.buffer=this.nb,r.loop=!0,a.type=e,a.frequency.value=t,o.gain.value=n,r.connect(a),a.connect(o),o.connect(this.out),r.start(),o}tone(t,e,n,s,r="sine",a=0){if(!this.c)return;let o=this.c,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+s),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(n,l+.01),h.gain.exponentialRampToValueAtTime(5e-4,l+s),c.connect(h),h.connect(this.out),c.start(l),c.stop(l+s)}burst(t,e,n,s){if(!this.c)return;let r=this.c,a=r.currentTime,o=r.createBufferSource(),l=r.createBiquadFilter(),c=r.createGain();o.buffer=this.nb,l.type="lowpass",l.frequency.setValueAtTime(t,a),l.frequency.exponentialRampToValueAtTime(e,a+s),c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(5e-4,a+s),o.connect(l),l.connect(c),c.connect(this.out),o.start(a,Math.random()),o.stop(a+s)}step(t){this.burst(t?800:520,150,t?.1:.055,.09)}kick(){this.tone(170,70,.28,.12),this.burst(900,200,.1,.07)}pick(){this.tone(660,660,.1,.12),this.tone(990,990,.1,.22,"sine",.1)}cluck(){for(let t=0;t<3;t++)this.tone(720,420,.05,.07,"sawtooth",t*.09)}musik(t,e,n){let s=e&&this.mus!==!1&&this.gerak;if(!this.mk){if(!s)return;this.mk={};for(let a of["siang","malam"]){let o=new Audio;o.loop=!0,o.preload="none",o.src=`audio/musik/${a}.mp3`,o.volume=0,this.mk[a]={a:o,v:0}}}let r=t>=17.6||t<5;for(let a in this.mk){let o=this.mk[a],l=s&&a==="malam"===r?n?.28:.75:0;if(o.v+=Math.max(-.012,Math.min(.012,l-o.v)),o.v>.01){if(o.a.volume=Math.min(1,o.v),o.a.paused&&!o.p){o.p=1;let c=o.a.play();c&&c.then(()=>{o.p=0},()=>{o.p=0,o.v=0,this.gerak=!1})}}else o.a.paused||o.a.pause()}}peluit(){this.tone(2300,2500,.07,.16,"square"),this.tone(2350,2250,.05,.16,"square",.02)}mesin(t,e,n){if(!this.c)return;if(!this.ms){let o=this.c.createOscillator(),l=this.c.createOscillator(),c=this.c.createBiquadFilter(),h=this.c.createGain();o.type="sawtooth",l.type="square",c.type="lowpass",c.frequency.value=420,h.gain.value=0,o.connect(c),l.connect(c),c.connect(h),h.connect(this.out),o.start(),l.start(),this.ms={o,o2:l,f:c,g:h}}let s=this.c.currentTime,r=this.ms,a=46+t*9;r.o.frequency.setTargetAtTime(a,s,.12),r.o2.frequency.setTargetAtTime(a*.5,s,.12),r.f.frequency.setTargetAtTime(260+t*55,s,.15),r.g.gain.setTargetAtTime(e&&!n?.05+t*.004:0,s,.1)}alarm(){for(let t=0;t<4;t++)for(let e=0;e<3;e++)this.tone(1320,1320,.06,.09,"square",t*.7+e*.14)}rooster(){[[520,760,.16],[780,800,.14],[860,980,.3],[960,520,.6]].reduce((t,[e,n,s])=>(this.tone(e,n,.07,s,"sawtooth",t),t+s*.9),.4)}frame(t){if(!this.c)return;let e=this.c.currentTime,n=(r,a)=>r.setTargetAtTime(a,e,.4),s=t.room?.35:1;if(n(this.cr.gain,t.night*.014*s),n(this.wind.gain,.018*s),n(this.city.gain,(.09-t.night*.05)*s),!!t.play){if(t.h>5&&t.h<17.5&&e>this.next.bird){this.next.bird=e+1.5+Math.random()*5;let r=2400+Math.random()*1800;for(let a=0;a<2+Math.random()*4;a++)this.tone(r,r*(.8+Math.random()*.5),.016*s,.08,"sine",a*.12)}if(t.h>4.8&&t.h<7.5&&Math.random()<.0012&&this.rooster(),t.farm>.1&&t.night<.5&&e>this.next.cl&&(this.next.cl=e+.8+Math.random()*2,this.cluck()),t.night>.6&&t.pos>.05&&e>this.next.gtr){let r=[[196,247,294,392],[165,196,247,330],[262,330,392,523],[147,220,294,370]],a=r[this.ci=((this.ci??-1)+1)%4];[0,1,2,3,2,1,3,2].forEach((o,l)=>this.tone(a[o],a[o],.055*t.pos,1.1,"triangle",l*.27)),this.next.gtr=e+2.16}}}mute(t){this.out&&this.out.gain.setTargetAtTime(t?0:.8,this.c.currentTime,.05)}};var Lp={b1_imas_01:["Bu Imas","Nak? Ibu tahu kamu di dalam. Sandalmu ada dua-duanya.","dari balik pintu, curiga tapi geli"],b1_raka_01:["Kamu","Lima menit lagi, Bu. Lagi mikir masa depan.","baru bangun, serak, malas"],b1_imas_02:["Bu Imas","Masa depanmu jatuh tempo empat belas hari lagi. Enam ratus ribu.","datar, tegas"],b1_raka_02:["Kamu","Iya, Bu. Ini bangun. Beneran bangun.","buru-buru, setengah menguap"],b1_raka_03:["Kamu","Uang tinggal delapan ribu. Cukup buat kopi, nggak cukup buat hidup.","bicara sendiri, pasrah tapi lucu"],b1_lilis_01:["Teh Lilis","Nah, ini dia orangnya. Utang kopimu sudah satu halaman, lho.","ramah, menyindir halus"],b1_raka_04:["Kamu","Satu halaman bolak-balik, Teh?","pura-pura polos"],b1_lilis_02:["Teh Lilis","Dua belas ribu. Mau bayar pakai uang atau pakai tenaga?","tegas tapi tersenyum"],b1_raka_05:["Kamu","Tenaga aja, Teh. Itu doang yang masih ada.","jujur, sedikit malu"],b1_raka_06:["Kamu","Kalau pakai doa?","iseng"],b1_lilis_03:["Teh Lilis","Doanya simpan buat kamu sendiri. Kayaknya lebih butuh.","cepat, jenaka"],b1_lilis_04:["Teh Lilis","Galonnya di samping warung. Antar ke tiga rumah, sepuluh ribu per galon.","memberi instruksi"],b1_lilis_05:["Teh Lilis","Jalannya pelan-pelan. Jatuh, saya potong.","mengancam sambil bercanda"],b1_wawan_01:["Pak Wawan","Wah, galonnya jalan sendiri. Eh, ada orangnya.","bapak-bapak, melucu"],b1_raka_08:["Kamu","Satu beres. Punggung masih nempel.","ngos-ngosan, lega"],b1_sari_01:["Mbak Sari","Makasih, Kak. Taruh situ aja. Anak baru di kontrakan Bu Imas, ya?","muda, ramah"],b1_raka_07:["Kamu","Baru tiga bulan. Masih edisi perkenalan.","kikuk"],b1_nani_01:["Bu Nani","Cepat juga. Yang kemarin nganterin malah ikut nonton sinetron.","ibu-ibu, cerewet hangat"],b1_raka_16:["Kamu","Aduh, jatuh. Untung nggak pecah.","panik lalu lega"],b1_lilis_06:["Teh Lilis","Tiga rumah, nggak ada yang jatuh. Kaget saya.","terkesan"],b1_lilis_07:["Teh Lilis","Yang jatuh tadi kedengaran sampai sini, lho.","menahan tawa"],b1_lilis_08:["Teh Lilis","Dipotong utang dua belas ribu, ya. Sisanya buat kamu.","hangat, menghitung uang"],b1_raka_09:["Kamu","Uang pertama bulan ini. Mau dibingkai rasanya.","bangga kecil-kecilan"],b1_lilis_09:["Teh Lilis","Nanti malam mampir ke pos. Bang Jek biasanya tahu kerjaan.","memberi tips, pelan"],b1_jek_01:["Bang Jek","Duduk. Kopi masih panas, omongan masih hangat.","santai, gaya abang Betawi"],b1_ade_01:["Mang Ade","Anak baru, ya? Gorengan dua ribu, nasihat gratis.","pedagang, ceria"],b1_raka_10:["Kamu","Bang, ada kerjaan nggak?","berharap"],b1_jek_02:["Bang Jek","Kerjaan mah banyak. Yang ngerjain yang dikit.","sok bijak"],b1_raka_11:["Kamu","Serius, Bang. Kontrakan tinggal dua minggu.","serius, agak cemas"],b1_jek_03:["Bang Jek","Dua minggu? Itu mah lama. Gue pernah ditagih sambil ditungguin.","membanggakan diri"],b1_raka_12:["Kamu","Abang sendiri kerjanya apa?","penasaran, polos"],b1_jek_04:["Bang Jek","Gue? Konsultan. Buka dua puluh empat jam, di sini.","penuh percaya diri"],b1_jek_05:["Bang Jek","Besok minimarket di ruko cari tukang parkir. Dateng jam tujuh.","berbisik seperti rahasia besar"],b1_raka_13:["Kamu","Jam tujuh pagi, Bang?","memastikan"],b1_jek_06:["Bang Jek","Masa jam tujuh malem.","yakin sekali"],b1_raka_14:["Kamu","Tiga belas hari lagi. Ada nasinya, lagi. Galaknya ngitung, baiknya juga ngitung.","terharu, pelan"],b1_raka_15:["Kamu","Besok jam tujuh. Nggak pakai lima menit lagi.","bertekad, mengantuk"]},Ip=[18.6,-45.6],ya=[14.4,-44.3],is=[{id:"wawan",n:"Pak Wawan",tokoh:"m1",p:[2,0,-36.7],yaw:0,L:["b1_wawan_01","b1_raka_08"]},{id:"sari",n:"Mbak Sari",tokoh:"w2",p:[3,0,-60.7],yaw:0,L:["b1_sari_01","b1_raka_07"]},{id:"nani",n:"Bu Nani",tokoh:"w1",p:[12,0,-83.9],yaw:0,L:["b1_nani_01"]}],kp=[{k:"bangun",j:"Bangun dari kasur",d:i=>i?"Geser joystick untuk bangun.":"Tekan W untuk bangun."},{k:"lilis",j:"Lunasi utang kopi",d:"Temui Teh Lilis di warungnya.",ke:[...Ip,"Warung Teh Lilis"]},{k:"antar",j:"Antar tiga galon"},{k:"lapor",j:"Ambil upahmu",d:"Kembali ke Teh Lilis.",ke:[...Ip,"Teh Lilis"]},{k:"pos",j:"Cari info kerja",d:"Nongkrong di pos ronda.",ke:[0,-2.4,"Pos Ronda"]},{k:"pulang",j:"Pulang ke kontrakan",d:"Ada kertas menempel di pintu.",ke:[-13.6,-25.3,"Kontrakan"]},{k:"tidur",j:"Tidur",d:"Rebahan di kasur, lalu tidur sampai pagi.",ke:[-21.4,-22.6,"Kasur"]}];var Up={b2_raka_01:["Kamu","Setengah tujuh. Belum pernah lihat matahari semuda ini.","baru bangun, takjub sendiri"],b2_hasan_01:["Pak Hasan","Cari apa, Dik? Kami belum buka.","sopan, agak heran"],b2_raka_02:["Kamu","Lowongan tukang parkir, Pak. Kata Bang Jek jam tujuh.","semangat"],b2_hasan_02:["Pak Hasan","Betul, jam tujuh. Jam tujuh malam.","datar, menahan senyum"],b2_raka_03:["Kamu","Jam tujuh malam, ya.","kecewa, pelan"],b2_hasan_03:["Pak Hasan","Siang sudah ada yang jaga. Tapi semangatnya saya catat, kok.","ramah, menghibur"],b2_raka_04:["Kamu","Bang Jek, Bang Jek. Infonya bener, jamnya doang yang ngarang.","menggerutu sendiri"],b2_dodi_01:["Dodi","Lho, ini siapa? Teman sebangku gue! Kerja di mana sekarang?","heboh, percaya diri"],b2_raka_05:["Kamu","Lagi cari-cari, Dod. Siapa tahu nemu.","jujur, santai"],b2_dodi_02:["Dodi","Santai. Gue juga pernah gitu. Bentar doang, sih.","sok menghibur"],b2_raka_06:["Kamu","Direktur, Dod. Direktur utama kasur lipat.","bercanda dengan muka datar"],b2_dodi_03:["Dodi","Masih sama aja lu dari dulu.","tertawa lepas"],b2_dodi_04:["Dodi","Gue baru naik jabatan. Capek, rapat terus.","pamer, pura-pura mengeluh"],b2_raka_07:["Kamu","Rapat kok di depan ruko, Dod?","polos"],b2_dodi_05:["Dodi","Eh, iya. Ini lagi survei lokasi. Duluan, ya.","gugup, buru-buru pergi"],b2_raka_08:["Kamu","Dua belas jam nunggu. Namanya juga investasi waktu.","menghela napas, menyemangati diri"],b2_hasan_04:["Pak Hasan","Nah, datang juga. Ini peluitnya.","senang"],b2_hasan_05:["Pak Hasan","Tunggu sampai pas di garis hijau, baru bilang hop. Jangan kena pot saya.","memberi instruksi, serius soal pot"],b2_raka_09:["Kamu","Terus, terus, hop. Hidup saya juga butuh yang begitu, Pak.","berkelakar"],b2_hasan_06:["Pak Hasan","Rapi. Pot saya utuh semua.","puas"],b2_hasan_07:["Pak Hasan","Pot saya tadinya dua. Sekarang satu setengah.","sedih tapi lucu"],b2_hasan_08:["Pak Hasan","Ini upahnya, sama tipnya. Sayang cuma malam ini, besok yang lama balik.","menyesal, tulus"],b2_raka_10:["Kamu","Nggak apa-apa, Pak. Semalam juga rezeki.","ikhlas"],b2_hasan_09:["Pak Hasan","Kalau berani bau, kandang ayam Pak Somad cari orang besok pagi.","berbagi info"],b2_raka_11:["Kamu","Bau nggak masalah, Pak. Yang masalah nggak ada uang.","mantap"],b2_raka_12:["Kamu","Dodi survei lokasi. Jam tujuh pagi. Pakai baju yang sama kayak kemarin.","curiga, pelan, sebelum tidur"]},Np={id:"hasan",n:"Pak Hasan",tokoh:"m1",p:[-18.3,0,-153.4],yaw:0},Dp=[-17.6,-151.4,"Pak Hasan"],Bp=[{k:"berangkat",j:"Datang jam tujuh",d:"Temui Pak Hasan di depan Martkita.",ke:Dp},{k:"dodi",j:"Ada yang memanggilmu",d:"Sapa Dodi di sebelah ruko.",ke:[-1.4,-151.4,"Dodi"]},{k:"tunggu",j:"Tunggu sampai malam",d:"Duduk di warung kopi.",ke:[-.6,-132,"Warung kopi"]},{k:"parkir",j:"Jaga parkir",d:"Temui Pak Hasan lagi.",ke:Dp},{k:"pulang2",j:"Pulang dan tidur",d:"Rebahan di kasur, lalu tidur sampai pagi.",ke:[-21.4,-22.6,"Kasur"]}];var vl=i=>-13.4+i*2.3,Fp=-145.6,Ir=-150.9,Op=-152.6,Ls=i=>document.getElementById(i),yu=[["bebek",2051994,1.15],["matic",11545130,1.5],["mpv",13159632,1.35],["thai",10145992,2.05],["pickup",2106412,1.7],["matic",15262936,2.5]],Ml=class{constructor(t,e){this.c=t,this.selesai=e,this.i=-1,this.tip=0,this.rusak=0,this.g=new _e,t.scene.add(this.g),this.k=[];let n=(r,a,o,l)=>{let c=new qt(new sn(r,a),new Pn({color:o,transparent:!0,opacity:l,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20}));return c.rotation.x=-Math.PI/2,c.renderOrder=5,this.g.add(c),c};this.hijau=n(1.9,.62,3528810,.85),this.kuning=n(1.9,1.7,16762938,.38);for(let r=0;r<=6;r++)n(.08,4.6,16052710,.8).position.set(vl(r)-1.15,.05,Ir+1.2);this.pot=new _e;let s=new De(0);s.cyl("flat",0,0,0,.2,.27,.42,11033140,12),s.ball("leafy",0,.68,0,.34,5933620,1.1,10),this.pot.dynamicChildren=!0,s.build(t.M(),this.pot),this.g.add(this.pot),this.g.traverse(r=>{r.matrixAutoUpdate=!0}),Ls("pk").classList.add("on"),document.body.classList.add("ngobrol"),this.fn=r=>{r.preventDefault(),this.hop()},Ls("pk").addEventListener("pointerdown",this.fn),this.berikut()}buat([t,e]){let n=new _e,s=new De(0);return n.dynamicChildren=!0,s.lite=this.c.touch.on,t==="bebek"?ma(s,e):t==="matic"?ts(s,e):t==="thai"?ts(s,e,{thai:1,velg:15264492}):Tr(s,t,e,{lights:1,isi:0}),s.build(this.c.M(),n),n.traverse(r=>{r.matrixAutoUpdate=!0}),n.rotation.order="YXZ",this.g.add(n),n}berikut(){if(this.i++,this.i>=yu.length){this.fase="usai",this.t=0;return}let t=yu[this.i],e=vl(this.i);this.m=this.buat(t),this.v=t[2],this.L={mpv:2.2,pickup:2.1}[t[0]]||.95,this.x=e,this.fase="datang",this.t=0,this.hijau.position.set(e,.055,Ir),this.kuning.position.set(e,.05,Ir),this.pot.position.set(e,0,Op-.28),this.pot.rotation.set(0,0,0),Ls("pkn").textContent=`Kendaraan ${this.i+1} dari ${yu.length}`,this.teks("")}teks(t,e=""){let n=Ls("pkt");n.textContent=t,n.className=e}get buntut(){return this.z-this.L}hop(){if(this.fase!=="mundur")return;let t=Math.abs(this.buntut-Ir);this.c.snd.peluit();let e=0,n,s;t<.33?(e=5e3,n="Pas!",s="ok"):t<.9?(e=2e3,n="Lumayan",s="sd"):(n=this.buntut>Ir?"Masih jauh, Bang":"Kebablasan",s="no"),this.beri(e,n,s)}beri(t,e,n){this.tip+=t,this.fase="jeda",this.t=0,this.teks(t?`${e}  +Rp${t/1e3}.000`:e,n),Ls("pkr").textContent=`Tip Rp${this.tip?this.tip/1e3+".000":0}`,t&&this.c.snd.pick()}update(t,e,n){this.t+=t;let s=this.m,r=o=>o*o*(3-2*o);if(this.fase==="datang"){let o=Yt(this.t/1.5,0,1),l=r(Yt((o-.55)/.45,0,1));s.position.set(this.x+(1-r(o))*13,0,Fp+1.5*(1-l)),s.rotation.y=Math.PI-l*Math.PI*-.5,this.z=Fp,o>=1&&(this.fase="mundur",this.t=0,this.u=0)}if(this.fase==="mundur"){this.z-=this.v*(.75+.35*Math.sin(this.t*2.3+this.i))*t,s.position.set(this.x,0,this.z),s.rotation.y=-Math.PI/2;let o=Math.floor(this.t/.55);o!==this.u&&(this.u=o,this.teks(o%2?"Terus\u2026":"Terus, terus\u2026"),this.c.snd.tone(620,640,.035,.07)),this.buntut<Op&&(this.rusak++,this.c.snd.kick(),this.pot.rotation.z=1.2,this.beri(0,"Bruk! Potnya kena","no"))}if(this.fase==="jeda"&&this.t>1.25&&this.berikut(),this.fase==="usai"&&this.t>.5){this.tutup();return}let a=vl(Math.min(this.i,5));e.position.set(a-1.75,0,Ir+1.1),e.rotation.set(0,Math.PI*1.12,0),e.visible=!0,n(e,t,0,{wave:this.fase==="mundur"||this.fase==="datang"})}kamera(t,e,n){let s=vl(Math.min(this.i,5));this.cx=this.cx===void 0?s:this.cx+(s-this.cx)*Math.min(1,e*4);let r=t.aspect<1;t.position.set(this.cx+(r?3.4:6.2),r?5.6:3.5,r?-144.4:-145.2),t.lookAt(this.cx-(r?.1:.9),r?-.1:.3,r?-150.6:-149.8),t.fov=n(r?52:44),t.updateProjectionMatrix()}tutup(){Ls("pk").removeEventListener("pointerdown",this.fn),Ls("pk").classList.remove("on"),document.body.classList.remove("ngobrol"),this.c.scene.remove(this.g),this.g.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()}),this.selesai(this.tip,this.rusak)}};var dn=i=>"Rp"+Math.round(i).toString().replace(/\B(?=(\d{3})+$)/g,"."),vu={...Lp,...Up},ss=[{j:"Lima Menit Lagi",T:kp},{j:"Info dari Pos",T:Bp}],Mu=1e4,wy=12e3,zp=2e3,Kn=new I,Lr=new I;function bu(){let i=new _e,t=new Fe({color:7320804,roughness:.18,metalness:.05,transparent:!0,opacity:.82}),e=new Fe({color:2381472,roughness:.5}),n=[[0,0],[.13,0],[.137,.02],[.137,.1],[.128,.115],[.137,.13],[.137,.2],[.128,.215],[.137,.23],[.137,.3],[.12,.345],[.05,.385],[.034,.4],[.034,.43]].map(a=>new tt(...a)),s=new qt(new ii(n,18),t),r=new qt(new Ge(.038,.038,.04,12),e);return r.position.y=.445,i.add(s,r),i.traverse(a=>{a.castShadow=a.isMesh,a.matrixAutoUpdate=!0}),i}var bl=class{constructor(t){this.c=t,this.a=new Audio,this.a.preload="auto",this.goyang=0,this.tumpuk=is.map((n,s)=>{let r=bu();return r.position.set(ya[0]+(s-1)*.32,.02,ya[1]),t.scene.add(r),r}),this.bawa=bu(),this.bawa.visible=!1,t.scene.add(this.bawa),this.jatuhM=bu(),this.jatuhM.visible=!1,t.scene.add(this.jatuhM),(this.el=document.getElementById("dg")).addEventListener("pointerdown",n=>{n.target.closest("button")||(n.preventDefault(),this.lanjut())})}get S(){return this.c.S()}get G(){return this.c.G()}get bab(){return ss[this.S.bab]}get on(){return!!this.bab}get t(){return this.bab.T[this.S.m]}is(t){return this.on&&this.t.k===t}get antar(){return this.is("antar")||this.S.job==="galon"}bukaSuara(){this.a.muted=!0;let t=this.a.play();t&&t.catch(()=>{}),this.a.pause(),this.a.muted=!1}maju(){this.S.m++,this.c.save(),this.on&&(this.c.toast(this.t.j),this.c.snd.pick())}uang(t){this.S.rp=Math.max(0,this.S.rp+t),this.c.save();let e=document.getElementById("rp");e.classList.remove("nk"),e.offsetWidth,e.classList.add("nk")}dialog(t,e,n){this.c.turun();let s=this.G;s.dlg={L:[...t],sel:e,i:-1},s.subs.length=0,s.subT=0,this.done=n,document.body.classList.add("ngobrol"),s.vel&&s.vel.set(0,0,0),this.berikut()}berikut(){let t=this.G.dlg,e=t.L.shift(),n=this.el;if(this.a.pause(),t.pilih=null,!e){this.G.dlg=null,this.G.who="",n.classList.remove("on"),document.body.classList.remove("ngobrol");let h=this.done;this.done=null,h&&h();return}n.classList.add("on");let[s,r,a]=n.children;if(a.innerHTML="",Array.isArray(e)){t.pilih=e,s.textContent="Jawab",r.textContent="",t.who="Kamu",t.bic=0,t.T=1/0,e.forEach((h,u)=>{let f=document.createElement("button");f.className="btn"+(u?" b":""),f.innerHTML=this.c.touch.on?"":`<kbd>${u+1}</kbd>`,f.append(h[0]),f.onclick=()=>this.pilih(u),a.append(f)});return}let[o,l]=vu[e];t.who=o,s.textContent=o==="Kamu"?this.S.nama:o,r.textContent=l,t.T=1.5+l.length*.058,t.bic=t.T-.5,t.tua=0,a.innerHTML=`<small>${this.c.touch.on?"Ketuk untuk lanjut":"E untuk lanjut"}</small>`;let c=this.vo(e);if(c){let h=t.n=(t.n||0)+1,u=()=>{this.G.dlg===t&&t.n===h&&(t.T=(t.tua||0)+1.5+l.length*.058,t.bic=t.T-.5)};t.T=t.bic=14,this.a.onended=()=>{this.G.dlg===t&&t.n===h&&t.tua>.2&&(t.bic=t.tua,t.T=t.tua+.35)},this.a.onerror=u,this.a.src=c;let f=this.a.play();f&&f.catch(u)}else t.n=(t.n||0)+1}lanjut(){let t=this.G.dlg;t&&!t.pilih&&t.tua>.25&&this.berikut()}pilih(t){let e=this.G.dlg;!e||!e.pilih||!e.pilih[t]||(e.L.unshift(...e.pilih[t][1]),this.c.snd.pick(),this.berikut())}tombol(t){let e=this.G.dlg;return e?(e.pilih?(t==="Digit1"||t==="Digit2")&&this.pilih(+t[5]-1):(t==="KeyE"||t==="Space"||t==="Enter")&&this.lanjut(),!0):!1}npc(t){return this.c.NPC.find(e=>e.n===t)}kamera(t,e,n){let s=this.G.dlg,r=this.G;if(!s||!s.sel||r.lie)return!1;let a=this.npc(s.sel)||s.sel,o,l=s.who==="Kamu"?null:this.npc(s.who)||a,c=!!r.sit,h=l?[r.pos.x,0,r.pos.z]:a.p,u=l?l.m:this.c.hero(),f=u&&u.userData.B&&u.userData.B.Head,d=(l?l.sit:c)?.74:l?1.4:1.52;if(o=l?l.p:[r.pos.x,c?r.sit.p[1]:r.pos.y,r.pos.z],f){f.getWorldPosition(Lr),Lr.y+=.06;let _=s.kpl&&s.kini===s.who?s.kpl.lerp(Lr,Math.min(1,e*2.5)):s.kpl=Lr.clone();o=[_.x,o[1],_.z],d=_.y-o[1]}let p=t.aspect<1;Kn.set(h[0]-o[0],0,h[2]-o[2]).normalize();let x=c?1.55:1.75,g=-Kn.z,m=Kn.x,y=s.sisi??=1;for(;x>.8&&this.c.world().solid(o[0]+Kn.x*x+g*(p?.4:.55)*y,o[1]+d+.06,o[2]+Kn.z*x+m*(p?.4:.55)*y);x-=.15);return Lr.set(o[0]+Kn.x*x+g*(p?.4:.55)*y,o[1]+d+.06,o[2]+Kn.z*x+m*(p?.4:.55)*y),s.kini!==s.who&&(s.kini=s.who,s.dekat=0),s.dekat+=e,t.position.copy(Lr),t.lookAt(o[0]-g*(p?0:.1)*y,o[1]+d-(p?.17:.04),o[2]-m*(p?0:.1)*y),t.fov=n(40-Math.min(s.dekat,6)*.5),t.updateProjectionMatrix(),!0}mulai(){let t=this.S;this.is("bangun")?(this.c.snd.alarm(),this.dialog(["b1_imas_01","b1_raka_01","b1_imas_02","b1_raka_02"],null)):this.on&&this.c.toast(this.t.j),this.antar&&(t.gl=0)}update(t){let e=this.S,n=this.G,s=n.dlg;if(s&&(s.tua=(s.tua||0)+t,s.pilih||(n.who=s.who,n.subT=s.tua<s.bic?.1:0,s.tua>s.T&&this.berikut()),s&&s.sel&&!n.sit)){let o=this.npc(s.sel)||s.sel;n.yaw=Math.atan2(-(o.p[0]-n.pos.x),-(o.p[2]-n.pos.z))}this.is("bangun")&&!n.lie&&!s&&(this.maju(),this.ucap("b1_raka_03")),this.is("berangkat")&&!n.lie&&!s&&!e.sapa&&(e.sapa=1,this.ucap("b2_raka_01")),this.tumpuk.forEach((o,l)=>{o.visible=e.bab===0&&e.m<2||this.antar&&l>=e.an+(e.gl?1:0)});for(let o of is){let l=o.npc;l&&(l.misi=this.antar||(this.is("lapor")||e.gd===e.day)&&o.id==="nani")}let r=this.antar&&e.gl===1;n.bawa=r,this.jatuhM.visible=this.antar&&e.gl===2;let a=document.getElementById("gy");if(r&&!s){let o=Math.abs((n.yaw-(this.py??n.yaw)+9.4248)%6.2832-3.1416)/Math.max(t,.001);this.lw=fn(this.lw||0,Math.min(o,6),6,t);let l=n.spd,c=(l>3.6?1.4:l>.8?.36:0)+Math.max(0,this.lw-1)*.4+Math.sin(performance.now()*.0011)*.1+(n.ground?0:1);if(this.goyang=Yt(this.goyang+(c-this.goyang)*t*.6,0,1),this.goyang>=1){this.goyang=0,e.gl=2,e.jt++,this.c.snd.kick();let h=.7;this.jatuhM.position.set(n.pos.x-Math.sin(n.yaw)*h,n.pos.y+.14,n.pos.z-Math.cos(n.yaw)*h),this.jatuhM.rotation.set(0,n.yaw,Math.PI/2),this.c.say(...vu.b1_raka_16.slice(0,2)),this.suara("b1_raka_16"),this.c.save()}}this.py=n.yaw,a.classList.toggle("on",r&&!s),r&&(a.lastElementChild.firstChild.style.transform=`scaleX(${this.goyang})`,a.classList.toggle("awas",this.goyang>.62))}taruh(t){let e=this.G,n=t.userData.B;if(this.bawa.visible=!!e.bawa&&t.visible,!this.bawa.visible)return;t.updateMatrixWorld(!0),n?n.Spine1.getWorldPosition(Kn):Kn.set(e.pos.x,e.pos.y+1.3,e.pos.z);let s=Math.sin(e.yaw),r=Math.cos(e.yaw),a=Math.sin(performance.now()*.006)*this.goyang*.32;this.bawa.position.set(Kn.x+r*.2+s*-.02,Kn.y+.235,Kn.z-s*.2-r*.02),this.bawa.rotation.set(-.1,e.yaw,-.06+a)}vo(t){let e=window.SUARA||[],n=["w1","w2"].includes(this.S.tokoh)&&t.includes("_raka_"),s=n?t.replace("_raka_","_rakap_"):t;return!this.c.bisu()&&e.includes(s)?`audio/suara/${s}.mp3`:null}suara(t){let e=this.vo(t);if(e){this.a.onended=null,this.a.src=e;let n=this.a.play();n&&n.catch(()=>{})}}ucap(t){this.c.say(...vu[t].slice(0,2)),this.suara(t)}aksi(t){let e=this.S,n=this.G,s=this.c,r=this.npc("Teh Lilis"),a=this.npc("Pak Hasan"),o=e.h%24;if(e.bab>0&&!e.job&&!this.antar&&e.gd!==e.day&&o>6&&o<17&&t(r.p[0],r.p[2],7,`Kerja: antar 3 galon (${dn(Mu*3)})`,()=>{e.job="galon",e.an=e.gl=e.jt=0,s.save(),s.toast("Antar tiga galon")},.1),e.bab>1&&!e.job&&e.pd!==e.day&&o>=18&&o<22&&t(a.p[0],a.p[2],4.4,"Kerja: jaga parkir",()=>this.parkir(),.1),this.is("lilis")&&t(r.p[0],r.p[2],7,"Bicara dengan Teh Lilis",()=>{r.met=1,e.met.includes("lilis")||e.met.push("lilis"),this.dialog(["b1_lilis_01","b1_raka_04","b1_lilis_02",[["Pakai tenaga aja",["b1_raka_05"]],["Kalau pakai doa?",["b1_raka_06","b1_lilis_03"]]],"b1_lilis_04","b1_lilis_05"],"Teh Lilis",()=>{e.an=0,e.gl=0,e.jt=0,this.maju()})},.05),this.antar)if(!e.gl)t(...ya,2.2,"Angkat galon",()=>{e.gl=1,this.goyang=0,n.vel.set(0,0,0),s.snd.pick(),e.an||s.toast("Jalan pelan supaya galon tidak jatuh")},.05);else if(e.gl===2)t(this.jatuhM.position.x,this.jatuhM.position.z,2,"Angkat lagi",()=>{e.gl=1,this.goyang=0},.02);else{let l=is[e.an];t(l.p[0],l.p[2],2.6,`Serahkan ke ${l.n}`,()=>{e.gl=0,this.dialog(l.L,l.n,()=>{if(e.an++,e.an>=is.length)if(e.job){let c=Mu*3-Math.min(e.jt,6)*zp;e.job=null,e.gd=e.day,this.uang(c),s.toast(`Galon beres, +${dn(c)}`)}else e.gd=e.day,this.maju();else s.toast(`${e.an} dari 3 galon terkirim`),s.save()})},.03)}this.on&&(this.is("lapor")&&t(r.p[0],r.p[2],7,"Ambil upah",()=>{this.dialog([e.jt?"b1_lilis_07":"b1_lilis_06","b1_lilis_08","b1_raka_09","b1_lilis_09"],"Teh Lilis",()=>{let l=Mu*3-wy-Math.min(e.jt,6)*zp;this.uang(l),e.dpt=l,e.jt||e.nb++,this.maju(),s.toast(`+${dn(l)}`)})},.05),this.is("pos")&&t(0,-2.6,4,"Nongkrong di pos",s.dudukPos,.03),this.is("pulang")&&t(-13.6,-25.3,2.4,"Baca kertas di pintu",()=>{document.getElementById("srt").classList.add("on"),document.getElementById("sok").onclick=()=>{document.getElementById("srt").classList.remove("on"),s.lanjutMain(),this.maju(),this.dialog(["b1_raka_14","b1_raka_15"],null)},s.jeda()},.02))}aksi2(t){let e=this.S,n=this.npc("Pak Hasan"),s=this.npc("Dodi"),r=this.c;this.on&&(this.is("berangkat")&&t(n.p[0],n.p[2],4.4,"Tanya lowongan",()=>this.dialog(["b2_hasan_01","b2_raka_02","b2_hasan_02","b2_raka_03","b2_hasan_03","b2_raka_04"],"Pak Hasan",()=>this.maju()),.03),this.is("dodi")&&t(s.p[0],s.p[2],3.2,"Sapa Dodi",()=>this.dialog(["b2_dodi_01",[["Lagi cari-cari",["b2_raka_05","b2_dodi_02"]],["Direktur, dong",["b2_raka_06","b2_dodi_03"]]],"b2_dodi_04","b2_raka_07","b2_dodi_05"],"Dodi",()=>{e.met.includes("dodi")||e.met.push("dodi"),this.maju()}),.03),this.is("tunggu")&&t(.7,-132,3,"Duduk menunggu",()=>{r.turun(),r.dudukKopi(),this.ucap("b2_raka_08"),setTimeout(()=>r.fade(()=>{e.h=18.8,this.maju()}),2600)},.03),this.is("parkir")&&t(n.p[0],n.p[2],4.4,"Mulai jaga parkir",()=>{if(e.h%24<18&&e.h%24>2)return r.toast("Balik lagi jam tujuh malam");this.dialog(["b2_hasan_04","b2_hasan_05","b2_raka_09"],"Pak Hasan",()=>this.parkir())},.03))}parkir(){let t=this.S,e=this.G,n=this.c;n.turun(),e.mini=new Ml(n,(s,r)=>{e.mini=null,t.pd=t.day;let a=25e3+s-r*5e3;t.tip=a,t.rusak=r,e.pos.set(-16.9,0,-151.6),this.is("parkir")?this.dialog([r?"b2_hasan_07":"b2_hasan_06","b2_hasan_08","b2_raka_10","b2_hasan_09","b2_raka_11"],"Pak Hasan",()=>{this.uang(a),n.toast(`+${dn(a)}`),this.maju()}):(this.uang(a),n.toast(`Parkir beres, +${dn(a)}`))})}duduk(){if(!this.is("pos"))return!1;let t=this.c,e=this.S,n=()=>this.dialog(["b1_jek_01","b1_ade_01","b1_raka_10","b1_jek_02",[["Serius, Bang",["b1_raka_11","b1_jek_03"]],["Abang kerjanya apa?",["b1_raka_12","b1_jek_04"]]],"b1_jek_05","b1_raka_13","b1_jek_06"],"Bang Jek",()=>{e.met.includes("jek")||e.met.push("jek"),this.maju()});return e.h<19?t.fade(()=>{e.h=19.2,t.toast("Beberapa gelas kopi kemudian"),setTimeout(n,900)}):n(),!0}get mauTidur(){return this.is("tidur")||this.is("pulang2")}tidur(){if(!this.mauTidur)return!1;let t=this.S,e=t.bab,n=r=>document.getElementById(r),s=()=>{t.bab++,t.m=0,t.sapa=0,this.c.fade(()=>{this.c.hariBaru();let r=!!ss[t.bab];n("t0").textContent=`Bab ${e+1} selesai`,n("tj").textContent=ss[e].j,n("t1").textContent=dn(t.rp),n("t2l").textContent=e?"Hasil jaga parkir":"Galon jatuh",n("t2").textContent=e?dn(t.tip||0):t.jt?`${t.jt} kali`:"Tidak pernah",n("t3").textContent=dn(Math.max(0,6e5-t.rp)),n("tb").textContent=e?"Karakter baru: Bang Jek dan Mang Ade. Jaga parkir bisa diulang tiap malam.":"Karakter baru: Nisa dan Bayu. Antar galon bisa diulang tiap pagi. Sepeda dan motor bisa dibeli di Garasi.",n("tok").textContent=r?`Lanjut Bab ${t.bab+1}`:"Bebas keliling kampung",this.c.save(),setTimeout(()=>{this.c.jeda(),n("tmt").classList.add("on"),n("tok").onclick=()=>{n("tmt").classList.remove("on"),this.c.lanjutMain(),this.on&&this.c.toast(this.t.j)},n("tmn").onclick=()=>{this.c.save(),location.reload()}},1200)})};return e===1?this.dialog(["b2_raka_12"],null,s):s(),!0}hud(t){let e=this.S;if(!this.on&&!e.job)return null;let n=e.job==="galon",s=n?{k:"antar"}:this.t,r=typeof s.d=="function"?s.d(t):s.d,a=s.ke,o=s.j;if(s.k==="antar"){if(e.gl===2)r="Galonnya jatuh. Angkat lagi.",a=[this.jatuhM.position.x,this.jatuhM.position.z,"Galon"];else if(e.gl){let l=is[e.an];r=`Bawa ke rumah ${l.n}. Pelan-pelan.`,a=[l.p[0],l.p[2],l.n]}else r="Ambil galon di samping warung.",a=[...ya,"Galon"];o=`Antar tiga galon (${e.an}/3)`}return{kecil:n?"Kerja harian":`Bab ${e.bab+1}: ${this.bab.j}`,j:o,d:r,ke:a}}};var ks=[{id:"raka",n:"Raka",s:"Kaus hijau, jins, sandal jepit"},{id:"w2",n:"Sasa",s:"Kaus kuning, rambut kuncir"},{id:"w1",n:"Nisa",s:"Gamis biru, kerudung abu",bab:1},{id:"m2",n:"Bayu",s:"Kaus garis merah",bab:1},{id:"jek",n:"Bang Jek",s:"Topi hijau, kaus hitam",bab:2},{id:"ade",n:"Mang Ade",s:"Kaus oranye, sarung",bab:2}],ai=[{id:"sepeda",n:"Sepeda Onthel",rp:45e3,v:5.6,s:"Tidak pakai bensin, pakai betis.",f:i=>np(i,2310191)},{id:"bebek",n:"Bebek Tua",rp:18e4,v:9,s:"Dipakai tiga generasi. Masih nyala.",f:i=>ma(i,2051994)},{id:"matic",n:"Matic Karbu",rp:24e4,v:10,s:"Tinggal gas. Remnya percaya saja.",f:i=>ts(i,11545130)},{id:"thai",n:"Matic Thailook",rp:32e4,v:11,s:"Ban cungkring, velg emas, gengsi penuh.",f:i=>ts(i,15247544,{thai:1})},{id:"pikap",n:"Pikap Angkut",rp:0,bab:3,s:"Terbuka di Bab 3.",f:i=>Tr(i,"pickup",2106412,{isi:"galon"})}],Su=(i,t,e)=>{let n=ai.find(a=>a.id===i),s=new _e,r=new De(0);return s.dynamicChildren=!0,r.lite=!1,n.f(r),r.build(t,s),s.traverse(a=>{a.matrixAutoUpdate=!0}),s.rotation.order="YXZ",s},Ey=/anj|bangs|kont|mem[e3]k|ngent|jemb|tolol|goblo|pant[e3]k|asu\b|b[a4]b[i1]|fuck|shit/i,Hp=i=>(i=String(i).replace(/[^\p{L}\p{N} .]/gu,"").replace(/\s+/g," ").trim().slice(0,12),i.length<3?{e:"Minimal 3 huruf."}:Ey.test(i.replace(/[\s.]/g,""))?{e:"Nama itu tidak bisa dipakai."}:{n:i}),Vp=()=>{let i=["Juragan","Sultan","Bos","Raja","Jagoan"],t=["Galon","Pos","Gang","Kopi","Sarung","Cilok"];return i[Math.random()*i.length|0]+" "+t[Math.random()*t.length|0]};var Zt=i=>document.getElementById(i);function Gp(i){let t=()=>i.S(),e=0,n=0,s=0,r=u=>{i.tab(u);for(let f of["utama","karakter","garasi"])Zt("m_"+f).hidden=f!==u;u==="karakter"&&(e=Math.max(0,ks.findIndex(f=>f.id===t().tokoh)),Zt("nmi").value=t().nama,Zt("nme").textContent="",l()),u==="garasi"&&(n=Math.max(0,ai.findIndex(f=>f.id===t().motor)),c()),u==="utama"&&(a(),i.hero(t().tokoh)),Zt("menu").scrollTop=0},a=()=>{let u=t(),f=ss[u.bab],d=u.bab||u.m||u.day>1;Zt("mb").textContent=f?`Bab ${u.bab+1}: ${f.j}`:"Semua bab selesai",Zt("ld").textContent=`${u.nama}, hari ${u.day}, ${dn(u.rp)}`,Zt("go").textContent=d?"Lanjutkan":"Mulai main",Zt("nw").hidden=!d},o=u=>(u.bab||0)<=t().bab,l=async()=>{let u=ks[e],f=o(u);Zt("kn").textContent=u.n,Zt("ks").textContent=f?u.s:`Terkunci. Selesaikan Bab ${u.bab}.`,Zt("kc").textContent=`${e+1} / ${ks.length}`;let d=Zt("kp");d.disabled=!f,d.textContent=f?u.id===t().tokoh?"Simpan":"Pakai karakter ini":"Terkunci";let p=++s;await i.hero(u.id,()=>p===s)},c=()=>{let u=ai[n],f=t(),d=f.punya.includes(u.id),p=u.bab,x=Zt("gp");Zt("gn").textContent=u.n,Zt("gs").textContent=u.s,Zt("gc").textContent=`${n+1} / ${ai.length}`,Zt("gh").textContent=p?"":d?"Milikmu":dn(u.rp),Zt("gu").textContent=`Uangmu ${dn(f.rp)}`,Zt("gl").firstChild.style.width=Math.round(u.v?u.v/11*100:60)+"%",x.disabled=!!p||!d&&f.rp<u.rp,x.textContent=p?"Terkunci":d?f.motor===u.id?"Sedang dipakai":"Pakai ini":f.rp<u.rp?`Kurang ${dn(u.rp-f.rp)}`:"Beli",i.motor(u.id)},h=(u,f)=>(u+f)%f;Zt("kl").onclick=()=>{e=h(e-1,ks.length),l()},Zt("kr").onclick=()=>{e=h(e+1,ks.length),l()},Zt("gkl").onclick=()=>{n=h(n-1,ai.length),c()},Zt("gkr").onclick=()=>{n=h(n+1,ai.length),c()},Zt("kp").onclick=()=>{let u=Hp(Zt("nmi").value);if(u.e){Zt("nme").textContent=u.e;return}t().nama=u.n,t().tokoh=ks[e].id,i.save(),i.foto(),r("utama")},Zt("nma").onclick=()=>{Zt("nmi").value=Vp(),Zt("nme").textContent=""},Zt("gp").onclick=()=>{let u=ai[n],f=t();if(!f.punya.includes(u.id)){if(f.rp<u.rp)return;if(Zt("gp").dataset.y!==u.id){Zt("gp").dataset.y=u.id,Zt("gp").textContent=`Yakin beli? Sisa ${dn(f.rp-u.rp)}`;return}f.rp-=u.rp,f.punya.push(u.id)}Zt("gp").dataset.y="",f.motor=u.id,f.kp=null,i.save(),c()};for(let u of document.querySelectorAll("[data-tab]"))u.onclick=()=>r(u.dataset.tab);return Zt("go").onclick=i.play,Zt("nw").onclick=()=>{if(Zt("nw").dataset.y){i.ulang();return}Zt("nw").dataset.y=1,Zt("nw").textContent="Yakin? Semua progres hilang",setTimeout(()=>{Zt("nw").dataset.y="",Zt("nw").textContent="Ulang dari awal"},3500)},r}var kr=(i,t)=>t.id&&window.TOKOH?xu(t.id):op(i,t),oi=(i,t,e,n={})=>{if(i.userData.nanti)return;if(!i.userData.orang)return lp(i,t,e,n);let s=i.position;Ap(i,Math.hypot(s.x-he.position.x,s.z-he.position.z)),Tp(i,t,e,n)},Et=i=>document.getElementById(i),Sa=new URLSearchParams(location.search),Ea=Sa.has("test"),_i={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},ku={hp:{pr:1.25,msaa:0,shadow:1024,leaves:7,grass:0,lite:1,far:105,tex:256,sh:34,sh2:1,pl:3,crowd:5},low:{pr:.8,msaa:0,shadow:1024,leaves:14,grass:0,far:190,pl:4,crowd:7},med:{pr:1.1,msaa:2,shadow:2048,leaves:24,grass:12e3,far:300,pl:6,crowd:10},high:{pr:1.6,msaa:4,shadow:4096,leaves:34,grass:24e3,pl:8,crowd:12}},e0=ku[Sa.get("q")||_i.get("ktr_q")]?Sa.get("q")||_i.get("ktr_q"):"med",Ie={...ku[e0]},Wp=["raka","jek","ade"],Ty=["lilis","imas","rt","m1","w2","m2","w1","dodi","k1","k2"];async function Ay(){if(window.TOKOH){for(let i of Ty)await Rs(`aset/tokoh/${i}.js`)&&(await _l([i],Ie.lite),_u(i)),await new Promise(t=>setTimeout(t,60));window.__susul=1}}var Xp=[[-.01,-.075,.05],[-.9,0,0]],Ry=40,$e=new Mo({canvas:Et("c"),powerPreference:"high-performance"});$e.info.autoReset=!1;$e.toneMapping=ua;$e.shadowMap.enabled=!0;$e.shadowMap.type=Bh;var le=new na,he=new un(62,1,.08,1800);le.fog=new bo(13161688,.0034);var El=new Oo(16777215,6969924,1),_n=new Vo(16777215,3);_n.castShadow=!0;Object.assign(_n.shadow.camera,{near:1,far:260});_n.shadow.bias=-4e-4;_n.shadow.normalBias=.04;le.add(El,_n,_n.target);var Bn=new Jo($e,new en(4,4,{type:In}));Bn.addPass(new Zo(le,he));var n0="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";Bn.addPass(new Ts({uniforms:{tDiffuse:{value:null}},vertexShader:n0,fragmentShader:"uniform sampler2D tDiffuse;varying vec2 u;bool bad(float v){return (floatBitsToUint(v)&0x7f800000u)==0x7f800000u;}void main(){vec4 c=texture2D(tDiffuse,u);if(bad(c.r)||bad(c.g)||bad(c.b))c=vec4(.3,.3,.3,1.);gl_FragColor=vec4(clamp(c.rgb,0.,40.),1.);}"}));var i0=new yr(new tt(256,256),.3,.5,1);Bn.addPass(i0);Bn.addPass(new Qo);var Tl=new Ts({uniforms:{tDiffuse:{value:null},t:{value:0},warm:{value:0},sleepy:{value:0}},vertexShader:n0,fragmentShader:"uniform sampler2D tDiffuse;uniform float t,warm,sleepy;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+t)*43758.5);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;vec2 d=u-.5;float r=dot(d,d);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12-sleepy*.5);c=mix(c,c*c*(3.-2.*c),.22);c*=mix(vec3(1.),vec3(1.05,1.,.93),warm);c*=1.-r*(.55+sleepy*1.3);c+=(h(u*917.)-.5)*.022;gl_FragColor=vec4(c,1.);}"});Bn.addPass(Tl);var wa=()=>he.aspect<1,wu=i=>{let t=Yt(.66/he.aspect,1,1.5);return t===1?i:2*Math.atan(Math.tan(i*Math.PI/360)*t)*180/Math.PI},Us=1,va=!1;function Du(){let i=innerWidth,t=innerHeight;$e.setPixelRatio(Math.min(devicePixelRatio,Ie.pr)*Us),$e.setSize(i,t,!1),Bn.setPixelRatio($e.getPixelRatio()),Bn.setSize(i,t),he.aspect=i/t,he.updateProjectionMatrix()}addEventListener("resize",()=>{va=!0});var Ns=i=>new Dt(i),Eu=[[0,330004,660006,1450042,9414880,.55,4872848,.8,1],[4.6,462108,1186872,2633804,9414880,.5,4872848,.8,1],[5.7,2375790,8026780,15770744,16756864,.7,9081008,.9,.55],[6.6,3831992,10272984,16768176,16765088,2.2,12111072,1.25,.05],[9,3112136,8830180,14216436,16773336,3.6,13163760,1.45,0],[12.5,2782404,8041700,13822194,16775920,4.2,13689588,1.55,0],[15.5,3438780,9484504,15786692,16771264,3.5,13161696,1.4,0],[17.3,3824788,11569812,16754784,16751696,2.8,12100772,1.15,.08],[18.1,1977432,6965874,15759432,16742976,1.1,9074832,.9,.6],[19,660008,1843780,3813456,9414880,.5,5660812,.85,1],[24,330004,660006,1450042,9414880,.55,4872848,.8,1]].map(i=>i.map((t,e)=>[1,2,3,4,6].includes(e)?Ns(t):t)),xn={top:{value:Ns(0)},mid:{value:Ns(0)},hor:{value:Ns(0)},sc:{value:Ns(0)},sd:{value:new I(0,1,0)},md:{value:new I(.3,.7,-.6).normalize()},night:{value:0},t:{value:0}},Ur=new qt(new Re(1500,40,24),new Ee({side:Ve,depthWrite:!1,fog:!1,uniforms:xn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,mid,hor,sc,sd,md;uniform float night,t;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.2,y));c=mix(c,top,smoothstep(.12,.75,y));float s=max(dot(v,sd),.001);c+=sc*(pow(s,10.)*.16+pow(s,900.)*7.)*(1.-night);if(y>.02){vec2 q=v.xz/(v.y+.16)*1.3+vec2(t*.006,0.);float f=fb(q+fb(q*1.7)*.6),k=smoothstep(.46,.78,f)*smoothstep(.02,.18,y);float e=fb(q+sd.xz*.12);vec3 cl=mix(mix(mid,hor,.4)*.75,hor*1.05+sc*.18,clamp((f-e)*3.+.55,0.,1.));cl=mix(cl,vec3(.03,.04,.075),night*.85);c=mix(c,cl,k*.85);vec2 g=floor(v.xz/(v.y+.4)*190.);float st=step(.9965,h(g))*h(g+3.)*night*(1.-k)*smoothstep(.05,.3,y);c+=vec3(.8,.88,1.)*st*(.7+.3*sin(t*3.+h(g)*40.));}float m=dot(v,md);c+=night*(smoothstep(.99955,.9997,m)*vec3(1.5,1.45,1.25)+pow(max(m,.001),160.)*vec3(.1,.13,.2));gl_FragColor=vec4(c,1.);}`}));Ur.frustumCulled=!1;Ur.renderOrder=-40;le.add(Ur);var Cy=Ns(0),En=0;function Fs(i){i=(i+24)%24;let t=0;for(;Eu[t+1][0]<i;)t++;let e=Eu[t],n=Eu[t+1],s=(i-e[0])/(n[0]-e[0]);xn.top.value.lerpColors(e[1],n[1],s),xn.mid.value.lerpColors(e[2],n[2],s),xn.hor.value.lerpColors(e[3],n[3],s),xn.sc.value.lerpColors(e[4],n[4],s),_n.color.copy(xn.sc.value),_n.intensity=ri(e[5],n[5],s),El.color.lerpColors(e[6],n[6],s),El.intensity=ri(e[7],n[7],s)*1.15,En=xn.night.value=ri(e[8],n[8],s);let r=(i-6)/12*Math.PI;xn.sd.value.set(Math.cos(r)*.9,Math.sin(r),-.38).normalize(),le.fog.color.copy(xn.hor.value).lerp(xn.mid.value,.45),le.fog.density=(Ie.lite?.0062:.0032)+(i>5&&i<8?.0035*da(8,6,i):0),El.groundColor.setHex(6969924).multiplyScalar(1-En*.55),$e.toneMappingExposure=ri(.86,1.3,En),le.environmentIntensity=ri(.55,.16,En),an&&(an.lit.emissiveIntensity=ri(.02,1.55,En),an.lit.color.copy(Cy.setHex(5858410)).lerp(Ns(16777215),En),an.lit.emissive.setHex(16761466)),pe&&pe.hillM.color.copy(xn.mid.value).lerp(xn.hor.value,.4).multiplyScalar(ri(.62,.5,En)),i0.strength=ri(.16,.5,En)}var Tu,an,pe,Kt,Al=[],s0=[],r0=[],a0=[],o0;var xi,xe=new yl,on={},ne={yaw:0,pitch:-.05,dist:3.6},Ui=[{id:"jek",n:"Bang Jek",p:[-1.3,.56,-5.05],yaw:2.9,sit:1,o:{top:2763310,short:1,pants:6969914,cap:3112783},say:["Eh, bangun juga lu. Sini duduk, kopi masih panas.","Kerjaan mah banyak. Yang ngerjain yang dikit.","Di kandang ayam lagi butuh orang. Gue sih alergi. Alergi kerja.","Ntar malem gaple. Kalah nyuci gelas."]},{id:"lilis",n:"Teh Lilis",p:[20.6,.44,-49],yaw:Math.PI,o:{top:13126266,hijab:15784112,skirt:1},say:["Mau ngutang lagi? Bukunya udah tebel, lho.","Kopi lima ribu, gorengan tiga dua ribu. Senyum gratis.","Kalau mau bantu angkat galon, bilang aja ya."]},{id:"imas",n:"Bu Imas",p:[-10.4,.14,-20.6],yaw:1.9,o:{top:8010378,hijab:5909098,skirt:1},say:["Kontrakan tinggal empat belas hari lagi, ya. Ibu cuma ngingetin.","Udah makan belum? Ibu nanya doang, bukan perhatian.","Kerannya jangan lupa dimatiin."]},{id:"rt",n:"Pak RT",p:[34.4,0,1.2],yaw:1.6,o:{top:10127962,pants:3816010,peci:1},say:["Minggu pagi kerja bakti. Yang nggak datang, kirim gorengan.","Kamu anak muda, tenaganya masih banyak. Kampung butuh kamu.","Kalau lihat lampu gang mati, lapor ke saya."]},{id:"dodi",n:"Dodi",p:[-1.4,0,-152.6],yaw:2.6,o:{top:15790320,pants:1975344,watch:1},say:["Bro! Masih di sini aja? Gue baru naik jabatan, nih.","Kantor gue lagi buka lowongan. Tapi ya, harus pengalaman dua tahun.","Santai, rezeki udah ada yang ngatur."]}],Py=[["Bang Jek","Kata orang, rezeki nggak ke mana. Berarti gue juga jangan ke mana-mana."],["Mang Ade","Gorengan sisa tiga. Siapa cepat dia dapat."],["Bang Jek","Lu tahu nggak, gue dulu hampir jadi manajer. Hampir ngelamar."],["Mang Ade","Besok toko bangunan katanya bongkar semen. Lumayan tuh."],["Kamu","Lima menit lagi gue pulang, deh."],["Bang Jek","Lima menit versi lu itu dua jam, Ka."],["Mang Ade","Kucing Pak RT ilang lagi. Yang nemu dikasih tiga puluh ribu."],["Kamu","Besok gue bangun pagi. Beneran."],["Bang Jek","Dari kemarin juga ngomongnya gitu."]],l0=(i,t)=>{let e=(t-i)%6.2832;return e>3.1416&&(e-=6.2832),e<-3.1416&&(e+=6.2832),Math.abs(e)>2?0:e},Oe=null,$=null,L=null,ge="load",Dr=!1,Sl=()=>({day:1,h:7,en:100,mood:60,nb:50,rp:8e3,bab:0,m:0,nama:"Raka",tokoh:"raka",punya:[],motor:"",kp:null,gd:0,pd:0,job:null,an:0,gl:0,jt:0,found:[],met:[]}),jn=()=>_i.set("ktr_kerja",JSON.stringify($)),Iy=["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"],c0=i=>(i=(i+24)%24,String(i|0).padStart(2,"0")+"."+String(i%1*60|0).padStart(2,"0"));async function Ly(){let i=o=>new Promise(l=>{Et("ld").textContent=o,setTimeout(l,40)});await i("Mengecat tembok\u2026"),await Promise.all([Rs("aset/tekstur.js"),Rs("aset/tokoh/klip.js"),Rs("audio/suara/daftar.js"),...Wp.map(o=>Rs(`aset/tokoh/${o}.js`))]),Tu=await Xd(Gd(Ie.tex),Ie.lite),an=qd(Tu),await i("Membangun gang demi gang\u2026"),pe=new ml(le,an,Tu,Ie),pe.build(),pe.scene.updateMatrixWorld(!0),Ie.far&&pe.initCull(),await i("Membangunkan warga\u2026"),await _l(Wp,Ie.lite),Kt=kr(an,{id:"raka",top:4161386,pants:3818582,short:1,shoe:2775690}),le.add(Kt);for(let o of Ui)o.m=kr(an,{id:o.id,...o.o}),o.m.position.set(...o.p),o.m.rotation.y=o.yaw,o.y0=o.yaw,le.add(o.m),o.el=jp(o.n);let t={n:"Mang Ade",m:kr(an,{id:"ade",top:14185514,short:1,pants:3816004}),p:[.6,.56,-5.1],yaw:3.4,y0:3.4,sit:1,night:1};t.m.position.set(...t.p),le.add(t.m),Ui.push(t);for(let o of[...is,Np]){let l={id:o.id,n:o.n,p:o.p,yaw:o.yaw+Math.PI,y0:o.yaw+Math.PI,mk:o.id==="hasan"?0:1,hs:o.id==="hasan",m:kr(an,{id:o.tokoh,top:5925498})};l.m.position.set(...o.p),le.add(l.m),Ui.push(l),o.npc=l}let e=[9058874,3824266,14209216,4880986,13148224,5917306],n=ul.filter(o=>o.n&&o.p.length>1);for(let o=0;o<Ie.crowd;o++){let l=kr(an,{id:["m1","w1","m2","w2","ade"][o%5],top:e[o%6],pants:[2763316,5917242,3820138][o%3],hijab:o%3===1?e[(o+2)%6]:0,skirt:o%3===1,peci:o%5===0,skin:[11039052,9067066,12618336][o%3],short:o%2});le.add(l);let c=n[o*3%n.length];s0.push({m:l,r:c,s:Math.random()*40,d:o%2?1:-1,v:1+Math.random()*.5,yaw:0,off:(c.w/2-.5)*(o%2?1:-1),h0:5.5+o%4*.6,h1:19+o%5})}for(let o=0;o<4;o++){let l=kr(an,{id:o%2?"k2":"k1",top:[14174778,3832512,14729280,15790320][o],pants:2767450,short:1});l.scale.setScalar(window.TOKOH?.84+o*.04:.74),le.add(l),Al.push({m:l,x:ye[0]+o*3-4,z:ye[1]+o*4-6,yaw:0,v:0})}xi=new qt(new Re(.13,16,12),new Fe({color:16052454,roughness:.5})),xi.castShadow=!0,xi.position.set(ye[0],.13,ye[1]),xi.v=new I,le.add(xi),h0();let s=[15260872,11034666,3810328,16052454,12089914];for(let o=0;o<13;o++){let l=o>9,c=bp(an,l?"kucing":"ayam",l?[14192698,2763310,15261904][o-10]:s[o%5]);le.add(c);let h=l?[[4,-7],[22,-43],[-10,-20]][o-10]:o<6?[92,-72]:[[-7,14],[26,-58],[30,-88],[6,-70]][o-6];r0.push({m:c,cat:l,x:h[0]+Math.random()*3,z:h[1]+Math.random()*3,c:h,t:0,yaw:Math.random()*6,v:0})}for(let o=0;o<Ie.pl;o++){let l=new Ho(16769200,0,21,1.55);le.add(l),a0.push(l)}{let o=new _e,l=new Fe({color:3836608,roughness:.4,side:2});for(let h=0;h<3;h++){let u=new qt(new sn(.1,.19),l);u.position.set(Math.cos(h*2.09)*.09,Math.sin(h*2.09)*.09,0),u.rotation.set(.35,0,h*2.09-1.57),o.add(u)}o.position.set(...pe.kipas),o0=o;let c=new qt(new Gn(.21,.012,6,24),new Fe({color:13159632}));c.position.copy(o.position),le.add(o,c)}Ay(),await i("Menjemur pakaian\u2026");let r=new pr($e),a=new na;Fs(10),a.add(Ur),le.environment=r.fromScene(a,0,1,2e3).texture,le.add(Ur),Iu=jp(""),Iu.classList.remove("w"),Du();try{$={...Sl(),...JSON.parse(_i.get("ktr_kerja")||"{}")}}catch{$=Sl()}for((!($.h>=0&&$.h<25)||!Array.isArray($.found))&&($=Sl()),Array.isArray($.punya)||($.punya=[]);ss[$.bab]&&$.m>=ss[$.bab].T.length;)$.bab++,$.m=0;!$.m&&!$.bab&&($.h=7),Oe=new bl({S:()=>$,G:()=>L,NPC:Ui,scene:le,snd:xe,toast:Ni,say:Bs,fade:Rl,save:jn,touch:re,world:()=>pe,bisu:()=>Dr,hariBaru:()=>Bu(!1),jeda:()=>{ge="pause",jn(),document.pointerLockElement&&document.exitPointerLock()},lanjutMain:f0,hero:()=>Kt,M:()=>an,turun:Uu,dudukKopi:()=>{let o=Lu[2];L.sit=o,L.speed=1,L.yaw=o.yaw,ne.yaw=o.yaw+2.6,ne.pitch=-.12},dudukPos:()=>p0(Lu[0])}),Ny(),$.tokoh!=="raka"&&await Pu($.tokoh),Cl(),Fs($.h),await $e.compileAsync(le,he).catch(()=>{}),qp(),Rp({active:()=>ge==="play",look:(o,l)=>{ne.yaw-=o*.0062,ne.pitch=Yt(ne.pitch-l*.005,-1,.62)},jump:()=>{L.jump=.18},act:()=>{L.mini?L.mini.hop():Oe.tombol("KeyE")||(L.act=!0)},pause:Nr}),ge="menu",document.body.classList.remove("blur"),Et("menu").classList.add("siap"),Yp=Gp({S:()=>$,save:jn,play:d0,foto:qp,tab:o=>{Cu=o,Nn&&(le.remove(Nn),Nn=null)},hero:Pu,motor:o=>{Nn&&le.remove(Nn),Nn=Su(o,an,Ie.lite),le.add(Nn)},ulang:()=>{let o=[$.nama,$.tokoh];$=Sl(),[$.nama,$.tokoh]=o,$.tokoh!=="raka"&&$.tokoh!=="w2"&&($.tokoh="raka"),jn(),location.reload()}}),Yp("utama"),window.__ready=!0}function qp(){$e.setPixelRatio(1),Bn.setPixelRatio(1),$e.setSize(160,160,!1),Bn.setSize(160,160);let i=$.h;Fs(9.5),Kt.visible=!0,Kt.position.set(8,0,6.5),Kt.rotation.set(0,-2.1,0);for(let n=0;n<20;n++)oi(Kt,.05,0);let t=new I(-Math.sin(-2.1),0,-Math.cos(-2.1));he.aspect=1,he.fov=21,he.position.set(8+t.x*1.6,1.66,6.5+t.z*1.6),he.lookAt(8,1.58,6.5),he.updateProjectionMatrix(),_n.position.set(8+t.x*40+20,50,6.5+t.z*40),_n.target.position.set(8,0,6.5),Bn.render(.016);let e=document.createElement("canvas");e.width=e.height=160,e.getContext("2d").drawImage($e.domElement,0,0,160,160),Et("fc").style.setProperty("--im",`url(${e.toDataURL("image/jpeg",.88)})`),Fs(i),Du()}function h0(){if(Kt.userData.orang){let i=new _e,t=new qt(new Li(.072,.15,.009),new Fe({color:1053206,roughness:.3})),e=new qt(new sn(.064,.136),new Fe({color:10274047,emissive:8040703,emissiveIntensity:.9}));e.position.z=.0052,i.add(t,e),i.position.set(...Xp[0]),i.rotation.set(...Xp[1]),i.visible=!1,i.traverse(n=>{n.matrixAutoUpdate=!0}),Kt.userData.B.RightHand.add(i),Kt.userData.hpM=i}}var Cu="utama",Nn=null,Yp=null,Un=null,Kp="";async function Pu(i,t=()=>!0){if(Kt.userData.orang===i||!window.TOKOH||(window.TOKOH[i]||await Rs(`aset/tokoh/${i}.js`),await _l([i],Ie.lite),_u(i),!t()))return;let e=xu(i);e.position.copy(Kt.position),e.rotation.copy(Kt.rotation),le.remove(Kt),Kt=e,le.add(Kt),h0();for(let n=0;n<6;n++)oi(Kt,.1,0)}var ky=[-9.2,-26.6,0];function Cl(){if(Un&&Kp!==$.motor&&(le.remove(Un),Un=null),!$.motor)return;Un||(Un=Su($.motor,an,Ie.lite),Kp=$.motor,le.add(Un));let i=$.kp||($.kp=[...ky]);Un.position.set(i[0],0,i[1]),Un.rotation.set(0,i[2]+Math.PI/2,0)}function Dy(){L.naik=ai.find(i=>i.id===$.motor),L.vs=0,L.yaw=$.kp[2],L.pos.set($.kp[0],0,$.kp[1]),ne.yaw=L.yaw}function Uu(){if(!L.naik)return;L.naik=null,$.kp=[L.pos.x,L.pos.z,L.yaw],Cl();let i=Math.sin(L.yaw),t=Math.cos(L.yaw);L.pos.x-=t*.75,L.pos.z+=i*.75,L.vel.set(0,0,0),jn()}function Uy(i,t){let e=L.pos,n=L.naik;if(t){let l=re.x||re.y?Yt(Xe.length()*1.1,.3,1):on.ShiftLeft||on.ShiftRight?1:.82;Xe.normalize();let c=Math.sin(ne.yaw),h=Math.cos(ne.yaw),u=Xe.x*h+Xe.z*c,f=-Xe.x*c+Xe.z*h,d=Math.atan2(-u,-f),p=L.yaw;L.yaw=vr(L.yaw,d,2.9+2/(1+L.vs),i);let x=l0(p,d);L.lean=fn(L.lean||0,Yt(x*L.vs*.07,-.38,.38),6,i),L.vs=fn(L.vs,n.v*l*(1-Math.min(.45,Math.abs(x)*.3)),1.5,i)}else L.vs=fn(L.vs,0,2.4,i),L.lean=fn(L.lean||0,0,6,i);let s=e.x,r=e.z;e.x-=Math.sin(L.yaw)*L.vs*i,e.z-=Math.cos(L.yaw)*L.vs*i,pe.collide(e,.42),e.x=Yt(e.x,Ue.x0,Ue.x1),e.z=Yt(e.z,Ue.z0,Ue.z1);let a=Math.hypot(e.x-s,e.z-r)/Math.max(i,.001);a<L.vs*.6&&(L.vs=a),L.spd=a;let o=pe.floor(e.x,e.z,e.y);o>.3?(e.x=s,e.z=r,L.vs=0):e.y=fn(e.y,o,14,i),Bi(e)&&Uu()}var Iu;function jp(i){let t=document.createElement("div");return t.className="mk w",t.innerHTML="<i></i><span></span>",t.lastChild.textContent=i,Et("mks").append(t),t}function Ny(){L={pos:new I(gn.spawn[0],.14,gn.spawn[1]),vel:new I,vy:0,yaw:-1.6,ground:!0,spd:0,subs:[],subT:0,stepD:0,sit:null,lie:0,speed:1,tk:-1,bt:0,warn:0},ne.yaw=-1.6,ne.pitch=-.05,Nu()}function Nu(){L.lie=1,L.sit=null,L.pos.set(gn.bed[0],.3,gn.bed[1]),ne.yaw=-.75,ne.pitch=-.42,L.cd=2.2}var Bs=(i,t)=>{L.subs.push([i,t,1.8+t.length*.055])},Ni=i=>{Et("tt").textContent=i,Et("to").classList.add("on"),clearTimeout(Ni.k),Ni.k=setTimeout(()=>Et("to").classList.remove("on"),2800)};function Rl(i){L.busy=1,Et("fade").style.opacity=1,setTimeout(()=>{i(),setTimeout(()=>{Et("fade").style.opacity=0,L.busy=0},350)},750)}function Bu(i){$.day++,$.h=i?8.5:6.5,$.en=i?70:100,$.mood=Math.max(20,$.mood-(i?5:0)),Nu(),Fs($.h),jn(),Ni(`Hari ${$.day}`),Bs("Kamu",i?"Aduh, kesiangan. Semalam begadang lagi.":"Pagi. Oke, hari ini beneran cari kerja."),xe.rooster()}addEventListener("keydown",i=>{i.code==="Space"&&ge==="play"&&i.preventDefault(),!i.repeat&&ge==="play"&&L.mini?(i.code==="KeyE"||i.code==="Space")&&L.mini.hop():!i.repeat&&ge==="play"&&!Oe.tombol(i.code)&&(i.code==="KeyE"&&(L.act=!0),i.code==="Space"&&(L.jump=.15)),on[i.code]=!0,i.code==="Escape"&&ge==="play"&&!document.pointerLockElement&&Nr()});addEventListener("keyup",i=>{on[i.code]=!1});addEventListener("blur",()=>{for(let i in on)on[i]=!1;ge==="play"&&!Ea&&Nr()});document.addEventListener("visibilitychange",()=>{document.hidden&&ge==="play"&&Nr()});var Fu=!1,Ou=()=>{if(!re.on)try{let i=Et("c").requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}};Et("c").addEventListener("mousedown",()=>{re.on||(Fu=!0,ge==="play"&&Ou())});addEventListener("mouseup",()=>{Fu=!1});addEventListener("mousemove",i=>{ge!=="play"||!(document.pointerLockElement||Fu)||(ne.yaw-=Yt(i.movementX,-200,200)*.0023,ne.pitch=Yt(ne.pitch-Yt(i.movementY,-200,200)*.002,-1,.62))});addEventListener("wheel",i=>{ne.dist=Yt(ne.dist+i.deltaY*.003,1.8,6.5)},{passive:!0});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&ge==="play"&&!Ea&&Nr()});addEventListener("pointerdown",()=>{xe.gerak=!0},!0);addEventListener("keydown",()=>{xe.gerak=!0},!0);addEventListener("visibilitychange",()=>{if(document.hidden&&xe.musik(9,!1),document.hidden&&xe.mk)for(let i in xe.mk)xe.mk[i].a.pause(),xe.mk[i].v=0});xe.mus=_i.get("ktr_mus")!=="0";Et("ms").textContent="Musik: "+(xe.mus?"nyala":"mati");Et("ms").onclick=()=>{xe.mus=!xe.mus,_i.set("ktr_mus",xe.mus?1:0),Et("ms").textContent="Musik: "+(xe.mus?"nyala":"mati")};var Ma=_i.get("ktr_ub")===null?1:+_i.get("ktr_ub")||0;function u0(){document.documentElement.style.setProperty("--k",[.84,1,1.18][Ma]*(Math.max(innerHeight,innerWidth)<660?.86:1)),Et("ub").textContent="Tombol: "+["sedang","besar","jumbo"][Ma]}u0();function Nr(){ge==="play"&&(ge="pause",Oe.a.pause(),jn(),Et("pause").classList.add("on"),xe.mute(!0),document.pointerLockElement&&document.exitPointerLock())}function f0(){Et("pause").classList.remove("on"),Et("promo").classList.remove("on"),ge="play",xe.mute(Dr),Ou()}Et("rs").onclick=Et("px").onclick=f0;Et("mu").onclick=()=>{Dr=!Dr,Et("mu").textContent="Suara: "+(Dr?"mati":"nyala")};Et("ub").onclick=()=>{Ma=(Ma+1)%3,_i.set("ktr_ub",Ma),u0()};Et("hm").onclick=()=>{jn(),location.href="index.html"};function d0(){he.clearViewOffset(),Nn&&(le.remove(Nn),Nn=null),Pu($.tokoh),Cl(),xe.start(),Oe.bukaSuara(),re.on&&Pp(),Et("menu").classList.remove("on"),document.body.classList.remove("blur"),Et("hud").classList.add("on"),ge="play",Ou(),Oe.mulai()}var Xe=new I,Pe=new I,Bi=i=>i.x>gn.room[0]&&i.x<gn.room[1]&&i.z>gn.room[2]&&i.z<gn.room[3];function By(i){let t=L.pos;Xe.set(0,0,0),(on.KeyW||on.ArrowUp)&&(Xe.z-=1),(on.KeyS||on.ArrowDown)&&(Xe.z+=1),(on.KeyA||on.ArrowLeft)&&(Xe.x-=1),(on.KeyD||on.ArrowRight)&&(Xe.x+=1),(re.x||re.y)&&(Xe.x=re.x,Xe.z=re.y);let e=Xe.lengthSq()>.02;if(L.jump>0&&(L.jump-=i),L.busy||L.dlg){L.spd=0;return}if(L.mini){L.spd=0;return}if(L.naik){Uy(i,e);return}if(L.lie||L.sit){L.spd=0,(e||L.jump>0)&&(L.lie?(L.lie=0,t.set(gn.spawn[0],.14,gn.spawn[1]),L.yaw=-1.57,ne.yaw=-1.57,ne.pitch=-.08):(t.set(L.sit.out[0],0,L.sit.out[1]),L.sit=null,L.speed=1),L.jump=0);return}let n=Bi(t),s=(on.ShiftLeft||on.ShiftRight||re.run)&&e&&$.en>5;$.en=Yt($.en-i*(s?.5:e?.1:0),0,100);let r=(s?6:2.9)*($.en<15?.7:1)*(n?.7:1);if(e){let c=re.x||re.y?Yt(Xe.length()*1.1,.35,1):1;Xe.normalize().multiplyScalar(c);let h=Math.sin(ne.yaw),u=Math.cos(ne.yaw),f=Xe.x*u+Xe.z*h,d=-Xe.x*h+Xe.z*u;L.vel.x=fn(L.vel.x,f*r,11,i),L.vel.z=fn(L.vel.z,d*r,11,i),L.yaw=vr(L.yaw,Math.atan2(-f,-d),11,i)}else L.vel.x=fn(L.vel.x,0,13,i),L.vel.z=fn(L.vel.z,0,13,i);let a=t.x,o=t.z;t.x+=L.vel.x*i,t.z+=L.vel.z*i,pe.collide(t,.3),t.x=Yt(t.x,Ue.x0,Ue.x1),t.z=Yt(t.z,Ue.z0,Ue.z1),L.spd=Math.min(8,Math.hypot(t.x-a,t.z-o)/Math.max(i,.001));let l=pe.floor(t.x,t.z,t.y);L.ground&&L.jump>0&&(L.vy=5,L.ground=!1,L.jump=0,$.en=Math.max(0,$.en-.4)),!L.ground||t.y>l+.45?(L.vy-=15*i,t.y+=L.vy*i,L.ground=!1,t.y<=l&&(t.y=l,L.vy=0,L.ground=!0,xe.step(!0))):t.y=fn(t.y,l,16,i),L.stepD+=L.spd*i,L.ground&&L.stepD>(s?1.9:1.2)&&(L.stepD=0,xe.step(s))}function Fy(i){if(L.busy||L.dlg||L.mini)return;let t=$.h;$.h+=i/Ry*L.speed;let e=$.h%24;if((t|0)!==($.h|0)&&jn(),t<18.05&&$.h>=18.05&&Ni("Lampu gang mulai menyala"),t<23&&$.h>=23&&Bs("Kamu","Udah jam sebelas. Harusnya udah tidur, sih."),$.h>=25){L.busy=1,Bs("Kamu","Mata udah nggak kuat. Pulang."),Rl(()=>{$.h=0,Bu(!0)});return}if(L.sit?($.mood=Yt($.mood+i*L.speed*.05,0,100),$.en=Yt($.en+i*L.speed*.006,0,100)):$.mood=Yt($.mood-i*.012,0,100),L.sit&&L.sit.pos&&(L.bt-=i)<0&&!L.subs.length&&L.subT<=0){let n=e>=18.5||e<2,s=Py.filter(r=>n||r[0]!=="Mang Ade");L.bi=((L.bi??-1)+1)%s.length,Bs(...s[L.bi]),L.bt=3.2}}function Oy(i){let t=$.h%24,e=he.position;for(let r of Ui){let a=L.mini&&(r.hs||r.id==="dodi")?!1:r.hs?t>6.2&&t<22:r.mk?!!r.misi:r.night?t>=18||t<1.5:r.id==="imas"?t>6&&t<21:r.id==="rt"?t>7&&t<18:r.id==="dodi"?t>6.5&&t<21:!0;r.on=a;let o=Math.hypot(r.p[0]-L.pos.x,r.p[2]-L.pos.z);if(r.m.visible=a&&Math.hypot(r.p[0]-e.x,r.p[2]-e.z)<(Ie.lite?55:95),!r.m.visible)continue;let l=o<6&&!r.sit?Math.atan2(-(L.pos.x-r.p[0]),-(L.pos.z-r.p[2])):r.y0;r.yaw=vr(r.yaw,l,4,i),r.m.rotation.y=r.yaw;let c=L.subT>0&&L.who===r.n;r.m.position.y=r.p[1]-(r.sit?.46:0),oi(r.m,i,0,r.sit?{sit:1,sila:1,talk:c,lihat:o<5?l0(r.yaw,Math.atan2(-(L.pos.x-r.p[0]),-(L.pos.z-r.p[2]))):0}:{wave:o<9&&o>4&&!r.met,talk:c})}for(let r of s0){if(!(t>r.h0&&t<r.h1)){r.m.visible=!1;continue}r.s+=r.v*r.d*i;let o=r.s,l=1,c=0,h=r.r.p,u=0;for(let x=1;x<h.length;x++)u+=Math.hypot(h[x][0]-h[x-1][0],h[x][1]-h[x-1][1]);for(r.s<1&&(r.d=1,r.s=1),r.s>u-1&&(r.d=-1,r.s=u-1),o=r.s;l<h.length&&(c=Math.hypot(h[l][0]-h[l-1][0],h[l][1]-h[l-1][1]),!(o<=c));l++)o-=c;l=Math.min(l,h.length-1);let f=(h[l][0]-h[l-1][0])/c,d=(h[l][1]-h[l-1][1])/c;Pe.set(h[l-1][0]+f*o-d*r.off,0,h[l-1][1]+d*o+f*r.off),(Pe.x<Ue.x0-8||Pe.x>Ue.x1+8||Pe.z>Ue.z1+5)&&(r.d*=-1,r.s+=r.d*2);let p=Math.hypot(Pe.x-e.x,Pe.z-e.z);r.m.visible=p<(Ie.lite?55:100),r.x=Pe.x,r.z=Pe.z,r.m.visible&&(pe.collide(Pe,.3),r.yaw=vr(r.yaw,Math.atan2(-f*r.d,-d*r.d),6,i),r.m.position.copy(Pe),r.m.rotation.y=r.yaw,oi(r.m,i,r.v))}let n=t>15&&t<17.9,s=Math.hypot(ye[0]-e.x,ye[1]-e.z)<95;if(xi.visible=s,n&&s){let r=xi.position,a=xi.v;r.addScaledVector(a,i),a.multiplyScalar(Math.exp(-i*.7)),r.x>ye[0]+11&&(a.x=-Math.abs(a.x)),r.x<ye[0]-11&&(a.x=Math.abs(a.x)),r.z>ye[1]+19&&(a.z=-Math.abs(a.z)),r.z<ye[1]-19&&(a.z=Math.abs(a.z)),xi.rotation.x+=a.z*i*7,xi.rotation.z-=a.x*i*7;let o=0,l=99;Al.forEach((h,u)=>{let f=Math.hypot(h.x-r.x,h.z-r.z);f<l&&(l=f,o=u)}),Al.forEach((h,u)=>{let f=u===o?r.x:r.x+Math.cos(u*2.1)*5,d=u===o?r.z:r.z+Math.sin(u*2.1)*6,p=Math.hypot(f-h.x,d-h.z);if(h.v=fn(h.v,p>.5?u===o?4:2.8:0,4,i),p>.1&&(h.yaw=vr(h.yaw,Math.atan2(-(f-h.x),-(d-h.z)),7,i),h.x+=(f-h.x)/p*h.v*i,h.z+=(d-h.z)/p*h.v*i),u===o&&l<.45){let x=Math.random()*6.28;a.set(Math.cos(x)*7,0,Math.sin(x)*7),Math.hypot(L.pos.x-r.x,L.pos.z-r.z)<40&&xe.kick()}}),Math.hypot(L.pos.x-r.x,L.pos.z-r.z)<.55&&L.spd>.5&&(a.set(-Math.sin(L.yaw)*L.spd*2.1,0,-Math.cos(L.yaw)*L.spd*2.1),xe.kick(),$.mood=Math.min(100,$.mood+.6))}for(let r of Al)r.m.visible=n&&s,r.m.visible&&(r.m.position.set(r.x,0,r.z),r.m.rotation.y=r.yaw,oi(r.m,i,r.v*1.3));for(let r of r0){let a=Math.hypot(r.x-e.x,r.z-e.z);if(r.m.visible=a<45&&(r.cat||t<18.5&&t>5),!r.m.visible)continue;r.t-=i;let o=Math.hypot(r.x-L.pos.x,r.z-L.pos.z);!r.cat&&o<1.8&&L.spd>1?(r.yaw=Math.atan2(-(r.x-L.pos.x),-(r.z-L.pos.z)),r.v=3.2,r.t<0&&xe.cluck(),r.t=.8):r.t<0&&(r.t=1+Math.random()*3,r.v=Math.random()<.5?0:.55,r.yaw=Math.hypot(r.x-r.c[0],r.z-r.c[1])>5?Math.atan2(r.x-r.c[0],r.z-r.c[1]):r.yaw+(Math.random()-.5)*2.5),Pe.set(r.x-Math.sin(r.yaw)*r.v*i,0,r.z-Math.cos(r.yaw)*r.v*i),pe.collide(Pe,.15),r.x=Pe.x,r.z=Pe.z,r.m.position.set(r.x,r.v?Math.abs(Math.sin(ba*14))*.03:0,r.z),r.m.rotation.y=r.yaw,r.m.rotation.x=!r.cat&&!r.v?-Math.max(0,Math.sin(ba*5+r.c[0]))*.5:0}}var Lu=[{p:[.45,.56,-3.25],yaw:0,out:[.2,-1.2],n:"Nongkrong di pos",pos:1,r:3.4},{p:[19.2,.61,-45.55],yaw:0,out:[19.2,-44.4],n:"Duduk di warung",r:2},{p:[.7,.48,-132],yaw:Math.PI/2,out:[-.6,-132],n:"Duduk di warung kopi",r:1.8}];function p0(i){L.sit=i,L.speed=6,L.bt=1,L.yaw=i.yaw,ne.yaw=i.pos?2.6:i.yaw+2.6,ne.pitch=-.16,i.pos&&Oe.duduk()?(L.speed=1,$.nong=1):i.pos&&!$.nong&&($.nong=1,Ni("Waktu berjalan lebih cepat saat nongkrong"))}function zy(){let i=L.pos,t=null,e=9,n=(a,o,l,c,h,u=1)=>{let f=Math.hypot(a-i.x,o-i.z);f<l&&f*u<e&&(e=f*u,t={l:c,f:h})};if(L.busy||L.dlg||L.mini){Et("pr").classList.remove("on"),Et("be").classList.remove("on"),L.lb="",L.act=!1;return}if(L.lie)t={l:Oe.mauTidur||$.h>=20||$.h<5?"Tidur sampai pagi":"Tidur lagi satu jam",f:Hy};else if(L.sit)t={l:L.speed>1?"Berhenti nongkrong":"Nongkrong lebih lama",f:()=>{L.speed>1?(i.set(L.sit.out[0],0,L.sit.out[1]),L.sit=null,L.speed=1):L.speed=6}};else if(L.bawa||$.gl&&Oe.antar)Oe.aksi(n);else if(L.naik)L.vs<5&&(Oe.aksi(n),Oe.aksi2(n),t||(t={l:"Turun",f:Uu}));else{Oe.aksi(n),Oe.aksi2(n),Un&&$.kp&&n($.kp[0],$.kp[1],2,`Naik ${ai.find(a=>a.id===$.motor).n}`,Dy,.5),Bi(i)&&n(gn.bed[0],gn.bed[1],2.1,"Rebahan",Nu);for(let a of Ui)a.on&&a.say&&n(a.p[0],a.p[2],a.id==="lilis"?5.6:a.sit?4.4:2.6,`Ngobrol dengan ${a.n}`,()=>{a.i=((a.i??-1)+1)%a.say.length,L.subs.length=0,L.subT=0,Bs(a.n,a.say[a.i]),a.met=1,$.met.includes(a.id)||($.met.push(a.id),$.mood=Math.min(100,$.mood+4),jn(),xe.pick())},$.met.includes(a.id)?1.3:.2);for(let a of Lu)n(a.p[0],a.p[2],a.r,a.n,()=>p0(a));if(!t){let a=pe.ads.b.find(o=>o.L[o.i].ad&&al(o.L[o.i].ad.tautan)&&Math.hypot(o.x-i.x,o.z-i.z)<9);a&&(t={l:"Lihat promo",f:()=>Vy(a)})}}let s=Et("pr");Et("be").classList.toggle("on",!!t);let r=re.on&&t&&t.l==="Turun";s.classList.toggle("sembunyi",!!r),Et("be").textContent!==(r?"Turun":"Aksi")&&(Et("be").textContent=r?"Turun":"Aksi"),t?(L.lb!==t.l&&(L.lb=t.l,s.innerHTML="<kbd><span>E</span></kbd>",s.append(t.l)),s.classList.add("on")):s.classList.remove("on"),L.act&&t&&t.f(),L.act=!1;for(let a of ns)!$.found.includes(a.id)&&Math.hypot(a.x-i.x,a.z-i.z)<a.r&&!Bi(i)&&($.found.push(a.id),$.mood=Math.min(100,$.mood+5),jn(),xe.pick(),Ni(a.n),$.found.length===ns.length&&setTimeout(()=>{Ni("Kamu sudah kenal seluruh kampung"),Bs("Kamu","Lumayan juga ini kampung. Besok mulai cari kerjaan, deh.")},3e3))}function Hy(){if(!Oe.tidur())if($.h>=20||$.h<5){let i=$.h>=24;Rl(()=>Bu(i))}else Rl(()=>{$.h+=1,$.en=Math.min(100,$.en+14),Fs($.h),jn(),Ni(c0($.h))})}function Vy(i){let t=i.L[i.i].ad,e=al(t.tautan);Nr(),Et("pause").classList.remove("on"),Et("pn").textContent=t.judul||t.nama||"Promo",Et("pt").textContent=t.teks||"",Et("pd").textContent=new URL(e).hostname,Et("pg").style.display="none",t.gambar&&(Et("pg").onload=()=>{Et("pg").style.display=""},Et("pg").src=t.gambar),Et("pl").href=e,Et("pl").onclick=()=>pe.ads.log("klik",i,t),Et("promo").classList.add("on")}function Gy(i){if(L.mini){L.mini.kamera(he,i,wu),Kt.visible=!0;return}if(Oe.kamera(he,i,wu)){Kt.visible=!0;return}let t=L.pos,e=!!(Bi(t)||L.lie),n=L.lie?.55:L.sit?.95:1.5,s=L.naik?5.2:L.lie?1.9:L.sit?3.1:e?Math.min(ne.dist,2.3):ne.dist,r=Math.sin(ne.yaw),a=Math.cos(ne.yaw),o=Math.cos(ne.pitch),l=Math.sin(ne.pitch),c=L.lie||L.sit?0:e?.3:.45*(wa()?.4:1),h=L.sit?t.y-.1:t.y,u=t.x+a*c,f=t.z-r*c,d=h+n,p=.2;for(;p<s;p+=.12){let x=u+r*o*p,g=d-l*p,m=f+a*o*p;if(pe.solid(x,g,m)||e&&(g>2.75||g<.3))break}p=Math.max(.3,Math.min(s,p-.16)),L.cd=p<(L.cd||s)?p:fn(L.cd||s,p,5,i),p=L.cd,he.position.set(u+r*o*p,Math.max(.22,d-l*p),f+a*o*p),he.rotation.set(ne.pitch,ne.yaw,0,"YXZ"),L.fv=fn(L.fv||60,e?72:60+da(3,6,L.spd)*7,5,i),he.fov=wu(e&&wa()?L.fv-6:L.fv),he.updateProjectionMatrix(),Kt.visible=p>.55}var Wy=Et("mm").getContext("2d");function Xy(i){Et("hp").firstChild.style.transform=`scaleX(${$.en/100})`,Et("st").firstChild.style.transform=`scaleX(${$.mood/100})`,Et("hpn").textContent=Math.round($.en),Et("tv").textContent=c0($.h),Et("td").textContent=`Hari ${$.day}, ${Iy[($.day-1)%7]}`+(L.speed>1?"  \xBB":""),Et("tm").classList.toggle("low",$.h>=23);let t=L.pos,e=Bi(t)?{n:"Kontrakan"}:ns.find(u=>Math.hypot(u.x-t.x,u.z-t.z)<u.r)||(()=>{let u=pe.road(t.x,t.z,1);return u&&u.n?{n:u.n}:null})();Et("loc").textContent=e?e.n:"Kampung Suradita";let n=ns.filter(u=>!$.found.includes(u.id)).sort((u,f)=>Math.hypot(u.x-t.x,u.z-t.z)-Math.hypot(f.x-t.x,f.z-t.z))[0],s=Oe.on||$.job?Oe.hud(re.on):null,r=s?s.ke&&{n:s.ke[2],x:s.ke[0],z:s.ke[1]}:n;if(Et("rp").textContent=dn($.rp),Et("on").textContent=s?s.kecil:`Tempat ${$.found.length}/${ns.length}, warga ${$.met.length}/5`,Et("ot").textContent=s?s.j:L.lie?"Bangun dari kasur":n?"Kenalan sama kampung":$.h>=18?"Nongkrong atau pulang tidur":"Bebas keliling kampung",Et("od").textContent=s?s.d:L.lie?re.on?"Geser joystick untuk bangun.":"Tekan W untuk bangun.":n?`Terdekat: ${n.n}`:"Bab 3 menyusul. Cari uang atau keliling dulu.",L.subT>0)L.subT-=i,L.subT<=0&&Et("sb").classList.remove("on");else if(L.subs.length){let[u,f,d]=L.subs.shift();L.who=u,Et("sb").innerHTML="";let p=document.createElement("b");p.textContent=(u==="Kamu"?$.nama:u)+": ",Et("sb").append(p,f),Et("sb").classList.add("on"),L.subT=d}let a=(u,f,d,p,x,g)=>{if(Pe.set(f,d,p).project(he),!g||!x&&(Pe.z>1||Math.abs(Pe.x)>.95)){u.style.display="none";return}u.style.display="";let m=Pe.x,y=Pe.y;Pe.z>1&&(m=-m*9,y=-.8),y=Yt(y,re.on?-.08:-.56,wa()?Math.min(.4,1-572/innerHeight):re.on?.24:.64),m=wa()?Yt(m,-.72,.72):re.on?Yt(m,y>.2?-.36:-.8,.55):Yt(m,y>.1?-.5:-.84,y>.2?.56:.84),u.style.transform=`translate(${(m*.5+.5)*innerWidth}px,${(-y*.5+.5)*innerHeight}px) translate(-50%,-100%)`,x&&(u.lastChild.textContent=x)};a(Iu,r?r.x:0,r&&s?2.3:2.8,r?r.z:0,r?`${r.n}, ${Math.round(Math.hypot(r.x-t.x,r.z-t.z))} m`:"",!!r&&!L.lie&&!L.sit);for(let u of Ui)if(u.el){let f=Math.hypot(u.p[0]-t.x,u.p[2]-t.z);a(u.el,u.p[0],u.p[1]+(u.sit?1.45:2),u.p[2],"",u.on&&f<14&&!L.lie&&!L.sit&&!Bi(t))}let o=Wy,l=412,c=3.1;o.save(),o.fillStyle="#3f5232",o.fillRect(0,0,l,l),o.translate(l/2,l*.58),o.rotate(ne.yaw),o.scale(c,c),o.drawImage(pe.mini,pe.map.x0-t.x,pe.map.z0-t.z,pe.map.w,pe.map.h);let h=(u,f,d,p)=>{o.fillStyle=p,o.beginPath(),o.arc(u-t.x,f-t.z,d,0,7),o.fill()};for(let u of Ui)u.on&&u.say&&h(u.p[0],u.p[2],1.8,"#8fe8b8");for(let u of ns){let f=u.x-t.x,d=u.z-t.z,p=$.found.includes(u.id),x=Math.hypot(f,d),g=58;if(x>g){if(s||u!==n)continue;f*=g/x,d*=g/x}o.save(),o.translate(f,d),o.rotate(.785),o.fillStyle="#14110c",o.fillRect(-3,-3,6,6),o.fillStyle=p?"#e8e0cc":"#ffc83a",o.fillRect(-2.2,-2.2,4.4,4.4),o.restore()}if(s&&r){let u=r.x-t.x,f=r.z-t.z,d=Math.hypot(u,f),p=58;d>p&&(u*=p/d,f*=p/d),h(t.x+u,t.z+f,4.6,"#14110c"),h(t.x+u,t.z+f,3.4,"#ffc83a")}Un&&$.kp&&!L.naik&&h($.kp[0],$.kp[1],2.4,"#6fc0ff"),o.restore(),o.save(),o.translate(l/2,l*.58),o.rotate(ne.yaw-L.yaw),o.fillStyle="#fff",o.strokeStyle="#14110c",o.lineWidth=3,o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,5),o.lineTo(-9,10),o.closePath(),o.stroke(),o.fill(),o.restore()}function qy(){let i=he.position,t=Bi(L.pos),e=pe.lamps.map(n=>[Math.hypot(n[0]-i.x,n[2]-i.z)*(t&&n[4]?.01:1),n]).sort((n,s)=>n[0]-s[0]);a0.forEach((n,s)=>{let r=e[s];if(!r){n.intensity=0;return}let a=r[1];n.position.set(a[0],a[1]-.1,a[2]),n.color.setHex(a[3]);let o=a[4]?Math.max(En,.45):En;n.intensity=o*(a[4]?9:62*(a[5]||1))*da(60,35,r[0])})}var Ds=[3.1,0,.9],$p=.62;function Yy(i){Au+=i;let t=Cu==="garasi",e=wa(),n=$p+Math.sin(Au*.35)*.05,s=(t?4.3:Cu==="karakter"&&!e?3.5:4.4)*(e?1.28:1);Kt.visible=!t,Kt.position.set(...Ds),Kt.rotation.set(0,$p+Math.PI,0),oi(Kt,i,0,{}),Nn&&(Nn.position.set(Ds[0],0,Ds[2]),Nn.rotation.set(0,Au*.5+2.4,0)),he.position.set(Ds[0]+Math.sin(n)*s,t?1.35:1.3,Ds[2]+Math.cos(n)*s),he.lookAt(Ds[0],t?.5:.98,Ds[2]),he.fov=e?46:36;let r=innerWidth,a=innerHeight;he.setViewOffset(r,a,e?0:-r*.2,e?a*.18:0,r,a),he.updateProjectionMatrix()}var Jp=0,ba=0,Au=0,Zp=0,Qp=!1,wl=0,Ru=0,Ky=0;function m0(i){if(requestAnimationFrame(m0),ge==="load")return;let t=(i-Jp)/1e3;if(Jp=i,va&&(va=!1,Du()),g0(Math.min(.05,t||.016)),$e.info.reset(),Bn.render(.016),window.__frames=(window.__frames||0)+1,t<.5&&(Ru+=t,wl++),wl>=90){let e=wl/Ru;e<(re.on?26:38)&&Us>.55&&!Ea?(Us=Math.max(.55,Us-.12),va=!0):e>57&&Us<1&&++Ky===6&&(Us=Math.min(1,Us+.1),va=!0),wl=Ru=0}}function g0(i){if(xe.musik(ge==="menu"?9:$.h%24,ge!=="load"&&!Dr&&!document.hidden,ge==="pause"||!!L.dlg),ge==="pause"){xe.mesin(0,!1);return}ba+=i,xn.t.value+=i,an.time.value+=i,o0.rotation.z+=i*22;let t=ge==="play";if(Tl.uniforms.t.value=ba%10,t&&(L.mini&&L.mini.update(i,Kt,oi),Oe.update(i),By(i),Fy(i),zy()),Fs(ge==="menu"?9.5:$.h),Oy(i),Kt.userData.hpM&&(Kt.userData.hpM.visible=!1),!L.mini)if(ge==="menu")Yy(i);else if(Kt.position.copy(L.pos),L.naik){let c=L.naik,h=Math.sin(L.yaw),u=Math.cos(L.yaw),f=c.id==="sepeda",d=f?.13:.16;Un.position.copy(L.pos),Un.rotation.set(0,L.yaw+Math.PI/2,0),Un.rotation.x=-(L.lean||0),Kt.position.x+=h*d,Kt.position.z+=u*d,Kt.position.y+=f?.1:c.id==="thai"?-.12:-.07,Kt.rotation.set(0,L.yaw,L.lean||0,"YXZ"),oi(Kt,i,0,{ride:1})}else if(L.lie)Kt.rotation.set(Math.PI/2,-Math.PI/2,0,"YXZ"),Kt.position.set(gn.bed[0]+.75,.4,gn.bed[1]),oi(Kt,i,0,{lie:1});else if(L.sit){L.pos.set(...L.sit.p),Kt.position.copy(L.pos),Kt.position.y-=.46,Kt.rotation.set(0,L.yaw,0);{let c=L.subT>0&&L.who==="Kamu";L.main=c?0:(L.main||0)+i;let h=!c&&L.main%26>7;Kt.userData.hpM&&(Kt.userData.hpM.visible=h),oi(Kt,i,0,{sit:1,sila:L.sit&&L.sit.p[1]>.5&&Math.hypot(L.sit.p[0],L.sit.p[2]+4)<5,talk:c,hp:h})}}else Kt.rotation.set(0,L.yaw,0),oi(Kt,i,t?L.spd:0,{air:!L.ground,bawa:L.bawa,talk:!!L.dlg&&L.who==="Kamu"});ge==="menu"?Oe.bawa.visible=!1:(Gy(i),Oe.taruh(Kt));let e=he.position;if(Ur.position.copy(e),pe.hill.position.set(e.x*.9,27,e.z*.9),Ie.far&&(Zp=(Zp+1)%6)===1&&pe.cull(e,ge==="menu"?Ie.far*1.3:Ie.far),Ie.sh2&&($e.shadowMap.autoUpdate=!1,(Qp=!Qp)&&($e.shadowMap.needsUpdate=!0)),pe.ads.update(i,he,t),qy(),pe.grassMat){let c=pe.grassMat.uniforms;c.cam.value.copy(e),c.t.value=ba,c.fogC.value.copy(le.fog.color),c.sun.value=ri(1.6,-.9,En)}let n=Ie.sh||46,s=_n.shadow.camera;s.right!==n&&(s.left=s.bottom=-n,s.right=s.top=n,s.updateProjectionMatrix());let r=n*2/Ie.shadow*8,a=ge==="menu"?e:L.pos,o=Math.round((a.x-Math.sin(ne.yaw)*14)/r)*r,l=Math.round((a.z-Math.cos(ne.yaw)*14)/r)*r;_n.target.position.set(o,0,l),Pe.copy(En>.75?xn.md.value:xn.sd.value),Pe.y=Math.max(Pe.y,.2),_n.position.copy(_n.target.position).addScaledVector(Pe.normalize(),120),Tl.uniforms.warm.value=1-En,Tl.uniforms.sleepy.value=$.h>23?da(23,25,$.h)*.8:$.en<15?.4:0,document.body.classList.toggle("live",t),t&&Xy(i),xe.mesin(L.vs||0,t&&!!L.naik,L.naik&&L.naik.id==="sepeda"),xe.frame({h:$.h%24,night:En,pos:Yt(1-Math.hypot(L.pos.x,L.pos.z+4)/26,0,1),room:Bi(L.pos),farm:Yt(1-Math.hypot(L.pos.x-104,L.pos.z+56)/45,0,1),play:t})}function t0(i){_i.set("ktr_dev",i),re.on=i==="hp",document.body.classList.toggle("hp",re.on),re.on&&(e0="hp",Ie={...ku.hp}),_n.shadow.mapSize.setScalar(Ie.shadow);for(let t of[Bn.renderTarget1,Bn.renderTarget2])t.samples=Ie.msaa;Et("dev").classList.remove("on"),Et("menu").classList.add("on"),Ly().then(()=>requestAnimationFrame(m0)).catch(t=>{console.error(t),Et("ld").textContent="Gagal memuat: "+t.message})}{let i=Cp()?"hp":"laptop";document.querySelectorAll("[data-dev]").forEach(e=>{e.classList.toggle("sel",e.dataset.dev===i),e.dataset.dev===i&&(e.querySelector("em").textContent="Cocok untuk perangkat ini"),e.onclick=()=>t0(e.dataset.dev)});let t=Sa.get("dev")||(Ea?"laptop":"");(t==="hp"||t==="laptop")&&t0(t)}{let i=Et("wm");if(i){let t=()=>{i.classList.add("off"),setTimeout(()=>i.remove(),700)};Ea&&!Sa.has("wm")?i.remove():(i.onclick=t,setTimeout(t,3600))}}window.__motor=Cl;window.__k={get G(){return L},get S(){return $},cam:ne,keys:on,step:g0,camera:he,renderer:$e,scene:le,get world(){return pe},set state(i){ge=i},get state(){return ge},info:()=>$e.info.render,NPC:Ui,PLACES:ns,play:d0,get cerita(){return Oe}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
