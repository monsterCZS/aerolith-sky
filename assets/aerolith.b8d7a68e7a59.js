(function(){"use strict";const ms={ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},w1=0,lp=1,K1=2,Oa=1,P1=2,Di=3,Yi=0,Gn=1,ce=2,qi=0,Is=1,QA=2,cp=3,pp=4,Q1=5,ZA=100,Z1=101,H1=102,N1=103,B1=104,v1=200,L1=201,D1=202,Y1=203,Ga=204,Wa=205,F1=206,z1=207,X1=208,_1=209,$1=210,tu=211,eu=212,nu=213,iu=214,wa=0,Ka=1,Pa=2,Rs=3,Qa=4,Za=5,Ha=6,Na=7,Ba=0,Au=1,su=2,kA=0,ou=1,ru=2,au=3,lu=4,cu=5,pu=6,Su=7,Sp=300,xs=301,qs=302,hr=303,va=304,dr=306,Fi=1e3,HA=1001,kr=1002,We=1003,uu=1004,fr=1005,In=1006,La=1007,Ti=1008,hu=1008,gi=1009,up=1010,hp=1011,Ts=1012,Da=1013,fA=1014,Wn=1015,ri=1016,Ya=1017,Fa=1018,ao=1020,dp=35902,kp=35899,fp=1021,Jp=1022,on=1023,lo=1026,co=1027,za=1028,Xa=1029,_a=1030,$a=1031,Jr=1033,Er=33776,mr=33777,yr=33778,Ir=33779,tl=35840,el=35841,nl=35842,il=35843,Al=36196,sl=37492,ol=37496,rl=37808,al=37809,ll=37810,cl=37811,pl=37812,Sl=37813,ul=37814,hl=37815,dl=37816,kl=37817,fl=37818,Jl=37819,El=37820,ml=37821,yl=36492,Il=36494,Rl=36495,xl=36283,ql=36284,Tl=36285,gl=36286,du=3200,Ep=3201,Vl=0,ku=1,JA="",wn="srgb",NA="srgb-linear",Rr="linear",Ie="srgb",gs=7680,mp=519,fu=512,Ju=513,Eu=514,yp=515,mu=516,yu=517,Iu=518,Ru=519,Ml=35044,Ip=35048,Rp="300 es",Vi=2e3,xr=2001;class BA{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const A=i[t];if(A!==void 0){const s=A.indexOf(e);s!==-1&&A.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const A=i.slice(0);for(let s=0,o=A.length;s<o;s++)A[s].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xu=1234567;const qr=Math.PI/180,Tr=180/Math.PI;function EA(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function xp(n,t){return(n%t+t)%t}function Lk(n,t,e,i,A){return i+(n-t)*(A-i)/(e-t)}function Dk(n,t,e){return n!==t?(e-n)/(t-n):0}function gr(n,t,e){return(1-e)*n+e*t}function Yk(n,t,e,i){return gr(n,t,1-Math.exp(-e*i))}function Fk(n,t=1){return t-Math.abs(xp(n,t*2)-t)}function zk(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Xk(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _k(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $k(n,t){return n+Math.random()*(t-n)}function t0(n){return n*(.5-Math.random())}function e0(n){n!==void 0&&(xu=n);let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n0(n){return n*qr}function i0(n){return n*Tr}function A0(n){return(n&n-1)===0&&n!==0}function s0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function o0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function r0(n,t,e,i,A){const s=Math.cos,o=Math.sin,r=s(e/2),l=o(e/2),c=s((t+i)/2),a=o((t+i)/2),p=s((t-i)/2),u=o((t-i)/2),S=s((i-t)/2),k=o((i-t)/2);switch(A){case"XYX":n.set(r*a,l*p,l*u,r*c);break;case"YZY":n.set(l*u,r*a,l*p,r*c);break;case"ZXZ":n.set(l*p,l*u,r*a,r*c);break;case"XZX":n.set(r*a,l*k,l*S,r*c);break;case"YXY":n.set(l*S,r*a,l*k,r*c);break;case"ZYZ":n.set(l*k,l*S,r*a,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+A)}}function Mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ue={DEG2RAD:qr,RAD2DEG:Tr,generateUUID:EA,clamp:ae,euclideanModulo:xp,mapLinear:Lk,inverseLerp:Dk,lerp:gr,damp:Yk,pingpong:Fk,smoothstep:zk,smootherstep:Xk,randInt:_k,randFloat:$k,randFloatSpread:t0,seededRandom:e0,degToRad:n0,radToDeg:i0,isPowerOfTwo:A0,ceilPowerOfTwo:s0,floorPowerOfTwo:o0,setQuaternionFromProperEuler:r0,normalize:Re,denormalize:Mi};class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,A=t.elements;return this.x=A[0]*e+A[3]*i+A[6],this.y=A[1]*e+A[4]*i+A[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),A=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*A+t.x,this.y=s*A+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(t=0,e=0,i=0,A=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=A}static slerpFlat(t,e,i,A,s,o,r){let l=i[A+0],c=i[A+1],a=i[A+2],p=i[A+3];const u=s[o+0],S=s[o+1],k=s[o+2],d=s[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=a,t[e+3]=p;return}if(r===1){t[e+0]=u,t[e+1]=S,t[e+2]=k,t[e+3]=d;return}if(p!==d||l!==u||c!==S||a!==k){let f=1-r;const h=l*u+c*S+a*k+p*d,m=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const y=Math.sqrt(E),I=Math.atan2(y,h*m);f=Math.sin(f*I)/y,r=Math.sin(r*I)/y}const J=r*m;if(l=l*f+u*J,c=c*f+S*J,a=a*f+k*J,p=p*f+d*J,f===1-r){const y=1/Math.sqrt(l*l+c*c+a*a+p*p);l*=y,c*=y,a*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=a,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,A,s,o){const r=i[A],l=i[A+1],c=i[A+2],a=i[A+3],p=s[o],u=s[o+1],S=s[o+2],k=s[o+3];return t[e]=r*k+a*p+l*S-c*u,t[e+1]=l*k+a*u+c*p-r*S,t[e+2]=c*k+a*S+r*u-l*p,t[e+3]=a*k-r*p-l*u-c*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,A){return this._x=t,this._y=e,this._z=i,this._w=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,A=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),a=r(A/2),p=r(s/2),u=l(i/2),S=l(A/2),k=l(s/2);switch(o){case"XYZ":this._x=u*a*p+c*S*k,this._y=c*S*p-u*a*k,this._z=c*a*k+u*S*p,this._w=c*a*p-u*S*k;break;case"YXZ":this._x=u*a*p+c*S*k,this._y=c*S*p-u*a*k,this._z=c*a*k-u*S*p,this._w=c*a*p+u*S*k;break;case"ZXY":this._x=u*a*p-c*S*k,this._y=c*S*p+u*a*k,this._z=c*a*k+u*S*p,this._w=c*a*p-u*S*k;break;case"ZYX":this._x=u*a*p-c*S*k,this._y=c*S*p+u*a*k,this._z=c*a*k-u*S*p,this._w=c*a*p+u*S*k;break;case"YZX":this._x=u*a*p+c*S*k,this._y=c*S*p+u*a*k,this._z=c*a*k-u*S*p,this._w=c*a*p-u*S*k;break;case"XZY":this._x=u*a*p-c*S*k,this._y=c*S*p-u*a*k,this._z=c*a*k+u*S*p,this._w=c*a*p+u*S*k;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,A=Math.sin(i);return this._x=t.x*A,this._y=t.y*A,this._z=t.z*A,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],A=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],a=e[6],p=e[10],u=i+r+p;if(u>0){const S=.5/Math.sqrt(u+1);this._w=.25/S,this._x=(a-l)*S,this._y=(s-c)*S,this._z=(o-A)*S}else if(i>r&&i>p){const S=2*Math.sqrt(1+i-r-p);this._w=(a-l)/S,this._x=.25*S,this._y=(A+o)/S,this._z=(s+c)/S}else if(r>p){const S=2*Math.sqrt(1+r-i-p);this._w=(s-c)/S,this._x=(A+o)/S,this._y=.25*S,this._z=(l+a)/S}else{const S=2*Math.sqrt(1+p-i-r);this._w=(o-A)/S,this._x=(s+c)/S,this._y=(l+a)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const A=Math.min(1,e/i);return this.slerp(t,A),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,A=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,a=e._w;return this._x=i*a+o*r+A*c-s*l,this._y=A*a+o*l+s*r-i*c,this._z=s*a+o*c+i*l-A*r,this._w=o*a-i*r-A*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,A=this._y,s=this._z,o=this._w;let r=o*t._w+i*t._x+A*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=A,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const S=1-e;return this._w=S*o+e*this._w,this._x=S*i+e*this._x,this._y=S*A+e*this._y,this._z=S*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),a=Math.atan2(c,r),p=Math.sin((1-e)*a)/c,u=Math.sin(e*a)/c;return this._w=o*p+this._w*u,this._x=i*p+this._x*u,this._y=A*p+this._y*u,this._z=s*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),A=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(A*Math.sin(t),A*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,i=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,A=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*A,this.y=s[1]*e+s[4]*i+s[7]*A,this.z=s[2]*e+s[5]*i+s[8]*A,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,A=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*A+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*A+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*A+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*A+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,A=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*A-r*i),a=2*(r*e-s*A),p=2*(s*i-o*e);return this.x=e+l*c+o*p-r*a,this.y=i+l*a+r*c-s*p,this.z=A+l*p+s*a-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,A=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*A,this.y=s[1]*e+s[5]*i+s[9]*A,this.z=s[2]*e+s[6]*i+s[10]*A,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,A=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=A*l-s*r,this.y=s*o-i*l,this.z=i*r-A*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qp.copy(this).projectOnVector(t),this.sub(qp)}reflect(t){return this.sub(qp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,A=this.z-t.z;return e*e+i*i+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const A=Math.sin(e)*t;return this.x=A*Math.sin(i),this.y=Math.cos(e)*t,this.z=A*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),A=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=A,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qp=new Z,qu=new Ne;class Ae{constructor(t,e,i,A,s,o,r,l,c){Ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,A,s,o,r,l,c)}set(t,e,i,A,s,o,r,l,c){const a=this.elements;return a[0]=t,a[1]=A,a[2]=r,a[3]=e,a[4]=s,a[5]=l,a[6]=i,a[7]=o,a[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,A=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],a=i[4],p=i[7],u=i[2],S=i[5],k=i[8],d=A[0],f=A[3],h=A[6],m=A[1],E=A[4],J=A[7],y=A[2],I=A[5],R=A[8];return s[0]=o*d+r*m+l*y,s[3]=o*f+r*E+l*I,s[6]=o*h+r*J+l*R,s[1]=c*d+a*m+p*y,s[4]=c*f+a*E+p*I,s[7]=c*h+a*J+p*R,s[2]=u*d+S*m+k*y,s[5]=u*f+S*E+k*I,s[8]=u*h+S*J+k*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],a=t[8];return e*o*a-e*r*c-i*s*a+i*r*l+A*s*c-A*o*l}invert(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],a=t[8],p=a*o-r*c,u=r*l-a*s,S=c*s-o*l,k=e*p+i*u+A*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0);const d=1/k;return t[0]=p*d,t[1]=(A*c-a*i)*d,t[2]=(r*i-A*o)*d,t[3]=u*d,t[4]=(a*e-A*l)*d,t[5]=(A*s-r*e)*d,t[6]=S*d,t[7]=(i*l-c*e)*d,t[8]=(o*e-i*s)*d,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,A,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-A*c,A*l,-A*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Tp.makeScale(t,e)),this}rotate(t){return this.premultiply(Tp.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let A=0;A<9;A++)if(e[A]!==i[A])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Tp=new Ae;function Tu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gu(){const n=Vr("canvas");return n.style.display="block",n}const Vu={};function Mr(n){n in Vu||(Vu[n]=!0,console.warn(n))}function a0(n,t,e){return new Promise(function(i,A){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:A();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Mu=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){const n={enabled:!0,workingColorSpace:NA,spaces:{},convert:function(A,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ie&&(A.r=mA(A.r),A.g=mA(A.g),A.b=mA(A.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(A.applyMatrix3(this.spaces[s].toXYZ),A.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(A.r=po(A.r),A.g=po(A.g),A.b=po(A.b))),A},workingToColorSpace:function(A,s){return this.convert(A,this.workingColorSpace,s)},colorSpaceToWorking:function(A,s){return this.convert(A,s,this.workingColorSpace)},getPrimaries:function(A){return this.spaces[A].primaries},getTransfer:function(A){return A===JA?Rr:this.spaces[A].transfer},getToneMappingMode:function(A){return this.spaces[A].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(A,s=this.workingColorSpace){return A.fromArray(this.spaces[s].luminanceCoefficients)},define:function(A){Object.assign(this.spaces,A)},_getMatrix:function(A,s,o){return A.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(A){return this.spaces[A].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(A=this.workingColorSpace){return this.spaces[A].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(A,s){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(A,s)},toWorkingColorSpace:function(A,s){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(A,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[NA]:{primaries:t,whitePoint:i,transfer:Rr,toXYZ:Mu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Mu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}const de=l0();function mA(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let So;class bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{So===void 0&&(So=Vr("canvas")),So.width=t.width,So.height=t.height;const A=So.getContext("2d");t instanceof ImageData?A.putImageData(t,0,0):A.drawImage(t,0,0,t.width,t.height),i=So}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const A=i.getImageData(0,0,t.width,t.height),s=A.data;for(let o=0;o<s.length;o++)s[o]=mA(s[o]/255)*255;return i.putImageData(A,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mA(e[i]/255)*255):e[i]=mA(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let c0=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=EA(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},A=this.data;if(A!==null){let s;if(Array.isArray(A)){s=[];for(let o=0,r=A.length;o<r;o++)A[o].isDataTexture?s.push(gp(A[o].image)):s.push(gp(A[o]))}else s=gp(A);i.url=s}return e||(t.images[this.uuid]=i),i}}function gp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let p0=0;const Vp=new Z;class kn extends BA{constructor(t=kn.DEFAULT_IMAGE,e=kn.DEFAULT_MAPPING,i=HA,A=HA,s=In,o=Ti,r=on,l=gi,c=kn.DEFAULT_ANISOTROPY,a=JA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=EA(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=A,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vp).x}get height(){return this.source.getSize(Vp).y}get depth(){return this.source.getSize(Vp).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const A=this[e];if(A===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}A&&i&&A.isVector2&&i.isVector2||A&&i&&A.isVector3&&i.isVector3||A&&i&&A.isMatrix3&&i.isMatrix3?A.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case HA:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case HA:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null,kn.DEFAULT_MAPPING=Sp,kn.DEFAULT_ANISOTROPY=1;class Je{constructor(t=0,e=0,i=0,A=1){Je.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=A}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,A){return this.x=t,this.y=e,this.z=i,this.w=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,A=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*A+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*A+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*A+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*A+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,A,s;const l=t.elements,c=l[0],a=l[4],p=l[8],u=l[1],S=l[5],k=l[9],d=l[2],f=l[6],h=l[10];if(Math.abs(a-u)<.01&&Math.abs(p-d)<.01&&Math.abs(k-f)<.01){if(Math.abs(a+u)<.1&&Math.abs(p+d)<.1&&Math.abs(k+f)<.1&&Math.abs(c+S+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,J=(S+1)/2,y=(h+1)/2,I=(a+u)/4,R=(p+d)/4,T=(k+f)/4;return E>J&&E>y?E<.01?(i=0,A=.707106781,s=.707106781):(i=Math.sqrt(E),A=I/i,s=R/i):J>y?J<.01?(i=.707106781,A=0,s=.707106781):(A=Math.sqrt(J),i=I/A,s=T/A):y<.01?(i=.707106781,A=.707106781,s=0):(s=Math.sqrt(y),i=R/s,A=T/s),this.set(i,A,s,e),this}let m=Math.sqrt((f-k)*(f-k)+(p-d)*(p-d)+(u-a)*(u-a));return Math.abs(m)<.001&&(m=1),this.x=(f-k)/m,this.y=(p-d)/m,this.z=(u-a)/m,this.w=Math.acos((c+S+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends BA{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);const A={width:t,height:e,depth:i.depth},s=new kn(A);this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let A=0,s=this.textures.length;A<s;A++)this.textures[A].image.width=t,this.textures[A].image.height=e,this.textures[A].image.depth=i,this.textures[A].isArrayTexture=this.textures[A].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const A=Object.assign({},t.textures[e].image);this.textures[e].source=new Ul(A)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends ju{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Mp extends kn{constructor(t=null,e=1,i=1,A=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:A},this.magFilter=We,this.minFilter=We,this.wrapR=HA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bl extends kn{constructor(t=null,e=1,i=1,A=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:A},this.magFilter=We,this.minFilter=We,this.wrapR=HA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jl.copy(i.boundingBox)),jl.applyMatrix4(t.matrixWorld),this.union(jl)}const A=t.children;for(let s=0,o=A.length;s<o;s++)this.expandByObject(A[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Cl.subVectors(this.max,Ur),uo.subVectors(t.a,Ur),ho.subVectors(t.b,Ur),ko.subVectors(t.c,Ur),vA.subVectors(ho,uo),LA.subVectors(ko,ho),Vs.subVectors(uo,ko);let e=[0,-vA.z,vA.y,0,-LA.z,LA.y,0,-Vs.z,Vs.y,vA.z,0,-vA.x,LA.z,0,-LA.x,Vs.z,0,-Vs.x,-vA.y,vA.x,0,-LA.y,LA.x,0,-Vs.y,Vs.x,0];return!Up(e,uo,ho,ko,Cl)||(e=[1,0,0,0,1,0,0,0,1],!Up(e,uo,ho,ko,Cl))?!1:(Ol.crossVectors(vA,LA),e=[Ol.x,Ol.y,Ol.z],Up(e,uo,ho,ko,Cl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yA),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const yA=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ui=new Z,jl=new zi,uo=new Z,ho=new Z,ko=new Z,vA=new Z,LA=new Z,Vs=new Z,Ur=new Z,Cl=new Z,Ol=new Z,Ms=new Z;function Up(n,t,e,i,A){for(let s=0,o=n.length-3;s<=o;s+=3){Ms.fromArray(n,s);const r=A.x*Math.abs(Ms.x)+A.y*Math.abs(Ms.y)+A.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),a=i.dot(Ms);if(Math.max(-Math.max(l,c,a),Math.min(l,c,a))>r)return!1}return!0}const S0=new zi,br=new Z,bp=new Z;class DA{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):S0.setFromPoints(t).getCenter(i);let A=0;for(let s=0,o=t.length;s<o;s++)A=Math.max(A,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(A),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);const e=br.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),A=(i-this.radius)*.5;this.center.addScaledVector(br,A/i),this.radius+=A}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(bp)),this.expandByPoint(br.copy(t.center).sub(bp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const IA=new Z,jp=new Z,Gl=new Z,YA=new Z,Cp=new Z,Wl=new Z,Op=new Z;class wl{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,IA)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=IA.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(IA.copy(this.origin).addScaledVector(this.direction,e),IA.distanceToSquared(t))}distanceSqToSegment(t,e,i,A){jp.copy(t).add(e).multiplyScalar(.5),Gl.copy(e).sub(t).normalize(),YA.copy(this.origin).sub(jp);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Gl),r=YA.dot(this.direction),l=-YA.dot(Gl),c=YA.lengthSq(),a=Math.abs(1-o*o);let p,u,S,k;if(a>0)if(p=o*l-r,u=o*r-l,k=s*a,p>=0)if(u>=-k)if(u<=k){const d=1/a;p*=d,u*=d,S=p*(p+o*u+2*r)+u*(o*p+u+2*l)+c}else u=s,p=Math.max(0,-(o*u+r)),S=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(o*u+r)),S=-p*p+u*(u+2*l)+c;else u<=-k?(p=Math.max(0,-(-o*s+r)),u=p>0?-s:Math.min(Math.max(-s,-l),s),S=-p*p+u*(u+2*l)+c):u<=k?(p=0,u=Math.min(Math.max(-s,-l),s),S=u*(u+2*l)+c):(p=Math.max(0,-(o*s+r)),u=p>0?s:Math.min(Math.max(-s,-l),s),S=-p*p+u*(u+2*l)+c);else u=o>0?-s:s,p=Math.max(0,-(o*u+r)),S=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),A&&A.copy(jp).addScaledVector(Gl,u),S}intersectSphere(t,e){IA.subVectors(t.center,this.origin);const i=IA.dot(this.direction),A=IA.dot(IA)-i*i,s=t.radius*t.radius;if(A>s)return null;const o=Math.sqrt(s-A),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,A,s,o,r,l;const c=1/this.direction.x,a=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,A=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,A=(t.min.x-u.x)*c),a>=0?(s=(t.min.y-u.y)*a,o=(t.max.y-u.y)*a):(s=(t.max.y-u.y)*a,o=(t.min.y-u.y)*a),i>o||s>A||((s>i||isNaN(i))&&(i=s),(o<A||isNaN(A))&&(A=o),p>=0?(r=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(r=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||r>A)||((r>i||i!==i)&&(i=r),(l<A||A!==A)&&(A=l),A<0)?null:this.at(i>=0?i:A,e)}intersectsBox(t){return this.intersectBox(t,IA)!==null}intersectTriangle(t,e,i,A,s){Cp.subVectors(e,t),Wl.subVectors(i,t),Op.crossVectors(Cp,Wl);let o=this.direction.dot(Op),r;if(o>0){if(A)return null;r=1}else if(o<0)r=-1,o=-o;else return null;YA.subVectors(this.origin,t);const l=r*this.direction.dot(Wl.crossVectors(YA,Wl));if(l<0)return null;const c=r*this.direction.dot(Cp.cross(YA));if(c<0||l+c>o)return null;const a=-r*YA.dot(Op);return a<0?null:this.at(a/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,i,A,s,o,r,l,c,a,p,u,S,k,d,f){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,A,s,o,r,l,c,a,p,u,S,k,d,f)}set(t,e,i,A,s,o,r,l,c,a,p,u,S,k,d,f){const h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=A,h[1]=s,h[5]=o,h[9]=r,h[13]=l,h[2]=c,h[6]=a,h[10]=p,h[14]=u,h[3]=S,h[7]=k,h[11]=d,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,A=1/fo.setFromMatrixColumn(t,0).length(),s=1/fo.setFromMatrixColumn(t,1).length(),o=1/fo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*A,e[1]=i[1]*A,e[2]=i[2]*A,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,A=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(A),c=Math.sin(A),a=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){const u=o*a,S=o*p,k=r*a,d=r*p;e[0]=l*a,e[4]=-l*p,e[8]=c,e[1]=S+k*c,e[5]=u-d*c,e[9]=-r*l,e[2]=d-u*c,e[6]=k+S*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*a,S=l*p,k=c*a,d=c*p;e[0]=u+d*r,e[4]=k*r-S,e[8]=o*c,e[1]=o*p,e[5]=o*a,e[9]=-r,e[2]=S*r-k,e[6]=d+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*a,S=l*p,k=c*a,d=c*p;e[0]=u-d*r,e[4]=-o*p,e[8]=k+S*r,e[1]=S+k*r,e[5]=o*a,e[9]=d-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*a,S=o*p,k=r*a,d=r*p;e[0]=l*a,e[4]=k*c-S,e[8]=u*c+d,e[1]=l*p,e[5]=d*c+u,e[9]=S*c-k,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,S=o*c,k=r*l,d=r*c;e[0]=l*a,e[4]=d-u*p,e[8]=k*p+S,e[1]=p,e[5]=o*a,e[9]=-r*a,e[2]=-c*a,e[6]=S*p+k,e[10]=u-d*p}else if(t.order==="XZY"){const u=o*l,S=o*c,k=r*l,d=r*c;e[0]=l*a,e[4]=-p,e[8]=c*a,e[1]=u*p+d,e[5]=o*a,e[9]=S*p-k,e[2]=k*p-S,e[6]=r*a,e[10]=d*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u0,t,h0)}lookAt(t,e,i){const A=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),FA.crossVectors(i,_n),FA.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),FA.crossVectors(i,_n)),FA.normalize(),Kl.crossVectors(_n,FA),A[0]=FA.x,A[4]=Kl.x,A[8]=_n.x,A[1]=FA.y,A[5]=Kl.y,A[9]=_n.y,A[2]=FA.z,A[6]=Kl.z,A[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,A=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],a=i[1],p=i[5],u=i[9],S=i[13],k=i[2],d=i[6],f=i[10],h=i[14],m=i[3],E=i[7],J=i[11],y=i[15],I=A[0],R=A[4],T=A[8],q=A[12],x=A[1],g=A[5],V=A[9],M=A[13],b=A[2],j=A[6],O=A[10],K=A[14],w=A[3],N=A[7],X=A[11],D=A[15];return s[0]=o*I+r*x+l*b+c*w,s[4]=o*R+r*g+l*j+c*N,s[8]=o*T+r*V+l*O+c*X,s[12]=o*q+r*M+l*K+c*D,s[1]=a*I+p*x+u*b+S*w,s[5]=a*R+p*g+u*j+S*N,s[9]=a*T+p*V+u*O+S*X,s[13]=a*q+p*M+u*K+S*D,s[2]=k*I+d*x+f*b+h*w,s[6]=k*R+d*g+f*j+h*N,s[10]=k*T+d*V+f*O+h*X,s[14]=k*q+d*M+f*K+h*D,s[3]=m*I+E*x+J*b+y*w,s[7]=m*R+E*g+J*j+y*N,s[11]=m*T+E*V+J*O+y*X,s[15]=m*q+E*M+J*K+y*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],A=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],a=t[2],p=t[6],u=t[10],S=t[14],k=t[3],d=t[7],f=t[11],h=t[15];return k*(+s*l*p-A*c*p-s*r*u+i*c*u+A*r*S-i*l*S)+d*(+e*l*S-e*c*u+s*o*u-A*o*S+A*c*a-s*l*a)+f*(+e*c*p-e*r*S-s*o*p+i*o*S+s*r*a-i*c*a)+h*(-A*r*a-e*l*p+e*r*u+A*o*p-i*o*u+i*l*a)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const A=this.elements;return t.isVector3?(A[12]=t.x,A[13]=t.y,A[14]=t.z):(A[12]=t,A[13]=e,A[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],a=t[8],p=t[9],u=t[10],S=t[11],k=t[12],d=t[13],f=t[14],h=t[15],m=p*f*c-d*u*c+d*l*S-r*f*S-p*l*h+r*u*h,E=k*u*c-a*f*c-k*l*S+o*f*S+a*l*h-o*u*h,J=a*d*c-k*p*c+k*r*S-o*d*S-a*r*h+o*p*h,y=k*p*l-a*d*l-k*r*u+o*d*u+a*r*f-o*p*f,I=e*m+i*E+A*J+s*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/I;return t[0]=m*R,t[1]=(d*u*s-p*f*s-d*A*S+i*f*S+p*A*h-i*u*h)*R,t[2]=(r*f*s-d*l*s+d*A*c-i*f*c-r*A*h+i*l*h)*R,t[3]=(p*l*s-r*u*s-p*A*c+i*u*c+r*A*S-i*l*S)*R,t[4]=E*R,t[5]=(a*f*s-k*u*s+k*A*S-e*f*S-a*A*h+e*u*h)*R,t[6]=(k*l*s-o*f*s-k*A*c+e*f*c+o*A*h-e*l*h)*R,t[7]=(o*u*s-a*l*s+a*A*c-e*u*c-o*A*S+e*l*S)*R,t[8]=J*R,t[9]=(k*p*s-a*d*s-k*i*S+e*d*S+a*i*h-e*p*h)*R,t[10]=(o*d*s-k*r*s+k*i*c-e*d*c-o*i*h+e*r*h)*R,t[11]=(a*r*s-o*p*s-a*i*c+e*p*c+o*i*S-e*r*S)*R,t[12]=y*R,t[13]=(a*d*A-k*p*A+k*i*u-e*d*u-a*i*f+e*p*f)*R,t[14]=(k*r*A-o*d*A-k*i*l+e*d*l+o*i*f-e*r*f)*R,t[15]=(o*p*A-a*r*A+a*i*l-e*p*l-o*i*u+e*r*u)*R,this}scale(t){const e=this.elements,i=t.x,A=t.y,s=t.z;return e[0]*=i,e[4]*=A,e[8]*=s,e[1]*=i,e[5]*=A,e[9]*=s,e[2]*=i,e[6]*=A,e[10]*=s,e[3]*=i,e[7]*=A,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],A=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,A))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),A=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,a=s*r;return this.set(c*o+i,c*r-A*l,c*l+A*r,0,c*r+A*l,a*r+i,a*l-A*o,0,c*l-A*r,a*l+A*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,A,s,o){return this.set(1,i,s,0,t,1,o,0,e,A,1,0,0,0,0,1),this}compose(t,e,i){const A=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,a=o+o,p=r+r,u=s*c,S=s*a,k=s*p,d=o*a,f=o*p,h=r*p,m=l*c,E=l*a,J=l*p,y=i.x,I=i.y,R=i.z;return A[0]=(1-(d+h))*y,A[1]=(S+J)*y,A[2]=(k-E)*y,A[3]=0,A[4]=(S-J)*I,A[5]=(1-(u+h))*I,A[6]=(f+m)*I,A[7]=0,A[8]=(k+E)*R,A[9]=(f-m)*R,A[10]=(1-(u+d))*R,A[11]=0,A[12]=t.x,A[13]=t.y,A[14]=t.z,A[15]=1,this}decompose(t,e,i){const A=this.elements;let s=fo.set(A[0],A[1],A[2]).length();const o=fo.set(A[4],A[5],A[6]).length(),r=fo.set(A[8],A[9],A[10]).length();this.determinant()<0&&(s=-s),t.x=A[12],t.y=A[13],t.z=A[14],bi.copy(this);const c=1/s,a=1/o,p=1/r;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=a,bi.elements[5]*=a,bi.elements[6]*=a,bi.elements[8]*=p,bi.elements[9]*=p,bi.elements[10]*=p,e.setFromRotationMatrix(bi),i.x=s,i.y=o,i.z=r,this}makePerspective(t,e,i,A,s,o,r=Vi,l=!1){const c=this.elements,a=2*s/(e-t),p=2*s/(i-A),u=(e+t)/(e-t),S=(i+A)/(i-A);let k,d;if(l)k=s/(o-s),d=o*s/(o-s);else if(r===Vi)k=-(o+s)/(o-s),d=-2*o*s/(o-s);else if(r===xr)k=-o/(o-s),d=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=a,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=S,c[13]=0,c[2]=0,c[6]=0,c[10]=k,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,A,s,o,r=Vi,l=!1){const c=this.elements,a=2/(e-t),p=2/(i-A),u=-(e+t)/(e-t),S=-(i+A)/(i-A);let k,d;if(l)k=1/(o-s),d=o/(o-s);else if(r===Vi)k=-2/(o-s),d=-(o+s)/(o-s);else if(r===xr)k=-1/(o-s),d=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=a,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=S,c[2]=0,c[6]=0,c[10]=k,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let A=0;A<16;A++)if(e[A]!==i[A])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const fo=new Z,bi=new te,u0=new Z(0,0,0),h0=new Z(1,1,1),FA=new Z,Kl=new Z,_n=new Z,Cu=new te,Ou=new Ne;class $n{constructor(t=0,e=0,i=0,A=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=A}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,A=this._order){return this._x=t,this._y=e,this._z=i,this._order=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const A=t.elements,s=A[0],o=A[4],r=A[8],l=A[1],c=A[5],a=A[9],p=A[2],u=A[6],S=A[10];switch(e){case"XYZ":this._y=Math.asin(ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-a,S),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(r,S),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,S),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-a,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(r,S));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-a,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Gp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let d0=0;const Gu=new Z,Jo=new Ne,RA=new te,Pl=new Z,jr=new Z,k0=new Z,f0=new Ne,Wu=new Z(1,0,0),wu=new Z(0,1,0),Ku=new Z(0,0,1),Pu={type:"added"},J0={type:"removed"},Eo={type:"childadded",child:null},Wp={type:"childremoved",child:null};class $e extends BA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=EA(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new Z,e=new $n,i=new Ne,A=new Z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:A},modelViewMatrix:{value:new te},normalMatrix:{value:new Ae}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jo.setFromAxisAngle(t,e),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(t,e){return Jo.setFromAxisAngle(t,e),this.quaternion.premultiply(Jo),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(RA.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pl.copy(t):Pl.set(t,e,i);const A=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?RA.lookAt(jr,Pl,this.up):RA.lookAt(Pl,jr,this.up),this.quaternion.setFromRotationMatrix(RA),A&&(RA.extractRotation(A.matrixWorld),Jo.setFromRotationMatrix(RA),this.quaternion.premultiply(Jo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),Wp.child=t,this.dispatchEvent(Wp),Wp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),RA.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),RA.multiply(t.parent.matrixWorld)),t.applyMatrix4(RA),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,A=this.children.length;i<A;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const A=this.children;for(let s=0,o=A.length;s<o;s++)A[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,k0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const A=this.children;for(let s=0,o=A.length;s<o;s++)A[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const A={};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.castShadow===!0&&(A.castShadow=!0),this.receiveShadow===!0&&(A.receiveShadow=!0),this.visible===!1&&(A.visible=!1),this.frustumCulled===!1&&(A.frustumCulled=!1),this.renderOrder!==0&&(A.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(A.userData=this.userData),A.layers=this.layers.mask,A.matrix=this.matrix.toArray(),A.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(A.matrixAutoUpdate=!1),this.isInstancedMesh&&(A.type="InstancedMesh",A.count=this.count,A.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(A.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(A.type="BatchedMesh",A.perObjectFrustumCulled=this.perObjectFrustumCulled,A.sortObjects=this.sortObjects,A.drawRanges=this._drawRanges,A.reservedRanges=this._reservedRanges,A.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),A.instanceInfo=this._instanceInfo.map(r=>({...r})),A.availableInstanceIds=this._availableInstanceIds.slice(),A.availableGeometryIds=this._availableGeometryIds.slice(),A.nextIndexStart=this._nextIndexStart,A.nextVertexStart=this._nextVertexStart,A.geometryCount=this._geometryCount,A.maxInstanceCount=this._maxInstanceCount,A.maxVertexCount=this._maxVertexCount,A.maxIndexCount=this._maxIndexCount,A.geometryInitialized=this._geometryInitialized,A.matricesTexture=this._matricesTexture.toJSON(t),A.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(A.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(A.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(A.boundingBox=this.boundingBox.toJSON()));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?A.background=this.background.toJSON():this.background.isTexture&&(A.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(A.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){A.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,a=l.length;c<a;c++){const p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(A.bindMode=this.bindMode,A.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),A.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));A.material=r}else A.material=s(t.materials,this.material);if(this.children.length>0){A.children=[];for(let r=0;r<this.children.length;r++)A.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){A.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];A.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),a=o(t.images),p=o(t.shapes),u=o(t.skeletons),S=o(t.animations),k=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),a.length>0&&(i.images=a),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),S.length>0&&(i.animations=S),k.length>0&&(i.nodes=k)}return i.object=A,i;function o(r){const l=[];for(const c in r){const a=r[c];delete a.metadata,l.push(a)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const A=t.children[i];this.add(A.clone())}return this}}$e.DEFAULT_UP=new Z(0,1,0),$e.DEFAULT_MATRIX_AUTO_UPDATE=!0,$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ji=new Z,xA=new Z,wp=new Z,qA=new Z,mo=new Z,yo=new Z,Qu=new Z,Kp=new Z,Pp=new Z,Qp=new Z,Zp=new Je,Hp=new Je,Np=new Je;class ai{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,A){A.subVectors(i,e),ji.subVectors(t,e),A.cross(ji);const s=A.lengthSq();return s>0?A.multiplyScalar(1/Math.sqrt(s)):A.set(0,0,0)}static getBarycoord(t,e,i,A,s){ji.subVectors(A,e),xA.subVectors(i,e),wp.subVectors(t,e);const o=ji.dot(ji),r=ji.dot(xA),l=ji.dot(wp),c=xA.dot(xA),a=xA.dot(wp),p=o*c-r*r;if(p===0)return s.set(0,0,0),null;const u=1/p,S=(c*l-r*a)*u,k=(o*a-r*l)*u;return s.set(1-S-k,k,S)}static containsPoint(t,e,i,A){return this.getBarycoord(t,e,i,A,qA)===null?!1:qA.x>=0&&qA.y>=0&&qA.x+qA.y<=1}static getInterpolation(t,e,i,A,s,o,r,l){return this.getBarycoord(t,e,i,A,qA)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qA.x),l.addScaledVector(o,qA.y),l.addScaledVector(r,qA.z),l)}static getInterpolatedAttribute(t,e,i,A,s,o){return Zp.setScalar(0),Hp.setScalar(0),Np.setScalar(0),Zp.fromBufferAttribute(t,e),Hp.fromBufferAttribute(t,i),Np.fromBufferAttribute(t,A),o.setScalar(0),o.addScaledVector(Zp,s.x),o.addScaledVector(Hp,s.y),o.addScaledVector(Np,s.z),o}static isFrontFacing(t,e,i,A){return ji.subVectors(i,e),xA.subVectors(t,e),ji.cross(xA).dot(A)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,A){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[A]),this}setFromAttributeAndIndices(t,e,i,A){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,A),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),xA.subVectors(this.a,this.b),ji.cross(xA).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,A,s){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,A,s)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,A=this.b,s=this.c;let o,r;mo.subVectors(A,i),yo.subVectors(s,i),Kp.subVectors(t,i);const l=mo.dot(Kp),c=yo.dot(Kp);if(l<=0&&c<=0)return e.copy(i);Pp.subVectors(t,A);const a=mo.dot(Pp),p=yo.dot(Pp);if(a>=0&&p<=a)return e.copy(A);const u=l*p-a*c;if(u<=0&&l>=0&&a<=0)return o=l/(l-a),e.copy(i).addScaledVector(mo,o);Qp.subVectors(t,s);const S=mo.dot(Qp),k=yo.dot(Qp);if(k>=0&&S<=k)return e.copy(s);const d=S*c-l*k;if(d<=0&&c>=0&&k<=0)return r=c/(c-k),e.copy(i).addScaledVector(yo,r);const f=a*k-S*p;if(f<=0&&p-a>=0&&S-k>=0)return Qu.subVectors(s,A),r=(p-a)/(p-a+(S-k)),e.copy(A).addScaledVector(Qu,r);const h=1/(f+d+u);return o=d*h,r=u*h,e.copy(i).addScaledVector(mo,o).addScaledVector(yo,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zA={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function Bp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const A=t;A&&A.isColor?this.copy(A):typeof A=="number"?this.setHex(A):typeof A=="string"&&this.setStyle(A)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,A=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,A),this}setHSL(t,e,i,A=de.workingColorSpace){if(t=xp(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Bp(o,s,t+1/3),this.g=Bp(o,s,t),this.b=Bp(o,s,t-1/3)}return de.colorSpaceToWorking(this,A),this}setStyle(t,e=wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let A;if(A=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=A[1],r=A[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(A=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=A[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mA(t.r),this.g=mA(t.g),this.b=mA(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return de.workingToColorSpace(gn.copy(this),t),Math.round(ae(gn.r*255,0,255))*65536+Math.round(ae(gn.g*255,0,255))*256+Math.round(ae(gn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(gn.copy(this),e);const i=gn.r,A=gn.g,s=gn.b,o=Math.max(i,A,s),r=Math.min(i,A,s);let l,c;const a=(r+o)/2;if(r===o)l=0,c=0;else{const p=o-r;switch(c=a<=.5?p/(o+r):p/(2-o-r),o){case i:l=(A-s)/p+(A<s?6:0);break;case A:l=(s-i)/p+2;break;case s:l=(i-A)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=a,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=wn){de.workingToColorSpace(gn.copy(this),t);const e=gn.r,i=gn.g,A=gn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${A.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(A*255)})`}offsetHSL(t,e,i){return this.getHSL(zA),this.setHSL(zA.h+t,zA.s+e,zA.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zA),t.getHSL(Ql);const i=gr(zA.h,Ql.h,e),A=gr(zA.s,Ql.s,e),s=gr(zA.l,Ql.l,e);return this.setHSL(i,A,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,A=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*A,this.g=s[1]*e+s[4]*i+s[7]*A,this.b=s[2]*e+s[5]*i+s[8]*A,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new wt;wt.NAMES=Zu;let E0=0;class XA extends BA{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=EA(),this.name="",this.type="Material",this.blending=Is,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Wa,this.blendEquation=ZA,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const A=this[e];if(A===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}A&&A.isColor?A.set(i):A&&A.isVector3&&i&&i.isVector3?A.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ga&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==ZA&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function A(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=A(t.textures),o=A(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const A=e.length;i=new Array(A);for(let s=0;s!==A;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vp extends XA{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new Z,Zl=new Kt;let m0=0;class Be{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ml,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let A=0,s=this.itemSize;A<s;A++)this.array[t+A]=e.array[i+A];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zl.fromBufferAttribute(this,e),Zl.applyMatrix3(t),this.setXY(e,Zl.x,Zl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,A){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),A=Re(A,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=A,this}setXYZW(t,e,i,A,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),A=Re(A,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=A,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}}class Cr extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lp extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xt extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}}let y0=0;const li=new te,Dp=new $e,Io=new Z,ti=new zi,Or=new zi,fn=new Z;class Ee extends BA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=EA(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?Lp:Cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const A=this.attributes.tangent;return A!==void 0&&(A.transformDirection(t),A.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return Dp.lookAt(t),Dp.updateMatrix(),this.applyMatrix4(Dp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let A=0,s=t.length;A<s;A++){const o=t[A];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{const i=Math.min(t.length,e.count);for(let A=0;A<i;A++){const s=t[A];e.setXYZ(A,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,A=e.length;i<A;i++){const s=e[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new DA);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];Or.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(ti.min,Or.min),ti.expandByPoint(fn),fn.addVectors(ti.max,Or.max),ti.expandByPoint(fn)):(ti.expandByPoint(Or.min),ti.expandByPoint(Or.max))}ti.getCenter(i);let A=0;for(let s=0,o=t.count;s<o;s++)fn.fromBufferAttribute(t,s),A=Math.max(A,i.distanceToSquared(fn));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,a=r.count;c<a;c++)fn.fromBufferAttribute(r,c),l&&(Io.fromBufferAttribute(t,c),fn.add(Io)),A=Math.max(A,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(A),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,A=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let T=0;T<i.count;T++)r[T]=new Z,l[T]=new Z;const c=new Z,a=new Z,p=new Z,u=new Kt,S=new Kt,k=new Kt,d=new Z,f=new Z;function h(T,q,x){c.fromBufferAttribute(i,T),a.fromBufferAttribute(i,q),p.fromBufferAttribute(i,x),u.fromBufferAttribute(s,T),S.fromBufferAttribute(s,q),k.fromBufferAttribute(s,x),a.sub(c),p.sub(c),S.sub(u),k.sub(u);const g=1/(S.x*k.y-k.x*S.y);isFinite(g)&&(d.copy(a).multiplyScalar(k.y).addScaledVector(p,-S.y).multiplyScalar(g),f.copy(p).multiplyScalar(S.x).addScaledVector(a,-k.x).multiplyScalar(g),r[T].add(d),r[q].add(d),r[x].add(d),l[T].add(f),l[q].add(f),l[x].add(f))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let T=0,q=m.length;T<q;++T){const x=m[T],g=x.start,V=x.count;for(let M=g,b=g+V;M<b;M+=3)h(t.getX(M+0),t.getX(M+1),t.getX(M+2))}const E=new Z,J=new Z,y=new Z,I=new Z;function R(T){y.fromBufferAttribute(A,T),I.copy(y);const q=r[T];E.copy(q),E.sub(y.multiplyScalar(y.dot(q))).normalize(),J.crossVectors(I,q);const g=J.dot(l[T])<0?-1:1;o.setXYZW(T,E.x,E.y,E.z,g)}for(let T=0,q=m.length;T<q;++T){const x=m[T],g=x.start,V=x.count;for(let M=g,b=g+V;M<b;M+=3)R(t.getX(M+0)),R(t.getX(M+1)),R(t.getX(M+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,S=i.count;u<S;u++)i.setXYZ(u,0,0,0);const A=new Z,s=new Z,o=new Z,r=new Z,l=new Z,c=new Z,a=new Z,p=new Z;if(t)for(let u=0,S=t.count;u<S;u+=3){const k=t.getX(u+0),d=t.getX(u+1),f=t.getX(u+2);A.fromBufferAttribute(e,k),s.fromBufferAttribute(e,d),o.fromBufferAttribute(e,f),a.subVectors(o,s),p.subVectors(A,s),a.cross(p),r.fromBufferAttribute(i,k),l.fromBufferAttribute(i,d),c.fromBufferAttribute(i,f),r.add(a),l.add(a),c.add(a),i.setXYZ(k,r.x,r.y,r.z),i.setXYZ(d,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,S=e.count;u<S;u+=3)A.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),a.subVectors(o,s),p.subVectors(A,s),a.cross(p),i.setXYZ(u+0,a.x,a.y,a.z),i.setXYZ(u+1,a.x,a.y,a.z),i.setXYZ(u+2,a.x,a.y,a.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(r,l){const c=r.array,a=r.itemSize,p=r.normalized,u=new c.constructor(l.length*a);let S=0,k=0;for(let d=0,f=l.length;d<f;d++){r.isInterleavedBufferAttribute?S=l[d]*r.data.stride+r.offset:S=l[d]*a;for(let h=0;h<a;h++)u[k++]=c[S++]}return new Be(u,a,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,A=this.attributes;for(const r in A){const l=A[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let a=0,p=c.length;a<p;a++){const u=c[a],S=t(u,i);l.push(S)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const A={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],a=[];for(let p=0,u=c.length;p<u;p++){const S=c[p];a.push(S.toJSON(t.data))}a.length>0&&(A[l]=a,s=!0)}s&&(t.data.morphAttributes=A,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const A=t.attributes;for(const c in A){const a=A[c];this.setAttribute(c,a.clone(e))}const s=t.morphAttributes;for(const c in s){const a=[],p=s[c];for(let u=0,S=p.length;u<S;u++)a.push(p[u].clone(e));this.morphAttributes[c]=a}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,a=o.length;c<a;c++){const p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hu=new te,Us=new wl,Hl=new DA,Nu=new Z,Nl=new Z,Bl=new Z,vl=new Z,Yp=new Z,Ll=new Z,Bu=new Z,Dl=new Z;class me extends $e{constructor(t=new Ee,e=new vp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const A=e[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=A.length;s<o;s++){const r=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,A=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(A,t);const r=this.morphTargetInfluences;if(s&&r){Ll.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const a=r[l],p=s[l];a!==0&&(Yp.fromBufferAttribute(p,t),o?Ll.addScaledVector(Yp,a):Ll.addScaledVector(Yp.sub(e),a))}e.add(Ll)}return e}raycast(t,e){const i=this.geometry,A=this.material,s=this.matrixWorld;A!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),Us.copy(t.ray).recast(t.near),!(Hl.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Hl,Nu)===null||Us.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Hu.copy(s).invert(),Us.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let A;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,a=s.attributes.uv1,p=s.attributes.normal,u=s.groups,S=s.drawRange;if(r!==null)if(Array.isArray(o))for(let k=0,d=u.length;k<d;k++){const f=u[k],h=o[f.materialIndex],m=Math.max(f.start,S.start),E=Math.min(r.count,Math.min(f.start+f.count,S.start+S.count));for(let J=m,y=E;J<y;J+=3){const I=r.getX(J),R=r.getX(J+1),T=r.getX(J+2);A=Yl(this,h,t,i,c,a,p,I,R,T),A&&(A.faceIndex=Math.floor(J/3),A.face.materialIndex=f.materialIndex,e.push(A))}}else{const k=Math.max(0,S.start),d=Math.min(r.count,S.start+S.count);for(let f=k,h=d;f<h;f+=3){const m=r.getX(f),E=r.getX(f+1),J=r.getX(f+2);A=Yl(this,o,t,i,c,a,p,m,E,J),A&&(A.faceIndex=Math.floor(f/3),e.push(A))}}else if(l!==void 0)if(Array.isArray(o))for(let k=0,d=u.length;k<d;k++){const f=u[k],h=o[f.materialIndex],m=Math.max(f.start,S.start),E=Math.min(l.count,Math.min(f.start+f.count,S.start+S.count));for(let J=m,y=E;J<y;J+=3){const I=J,R=J+1,T=J+2;A=Yl(this,h,t,i,c,a,p,I,R,T),A&&(A.faceIndex=Math.floor(J/3),A.face.materialIndex=f.materialIndex,e.push(A))}}else{const k=Math.max(0,S.start),d=Math.min(l.count,S.start+S.count);for(let f=k,h=d;f<h;f+=3){const m=f,E=f+1,J=f+2;A=Yl(this,o,t,i,c,a,p,m,E,J),A&&(A.faceIndex=Math.floor(f/3),e.push(A))}}}}function I0(n,t,e,i,A,s,o,r){let l;if(t.side===Gn?l=i.intersectTriangle(o,s,A,!0,r):l=i.intersectTriangle(A,s,o,t.side===Yi,r),l===null)return null;Dl.copy(r),Dl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Dl);return c<e.near||c>e.far?null:{distance:c,point:Dl.clone(),object:n}}function Yl(n,t,e,i,A,s,o,r,l,c){n.getVertexPosition(r,Nl),n.getVertexPosition(l,Bl),n.getVertexPosition(c,vl);const a=I0(n,t,e,i,Nl,Bl,vl,Bu);if(a){const p=new Z;ai.getBarycoord(Bu,Nl,Bl,vl,p),A&&(a.uv=ai.getInterpolatedAttribute(A,r,l,c,p,new Kt)),s&&(a.uv1=ai.getInterpolatedAttribute(s,r,l,c,p,new Kt)),o&&(a.normal=ai.getInterpolatedAttribute(o,r,l,c,p,new Z),a.normal.dot(i.direction)>0&&a.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new Z,materialIndex:0};ai.getNormal(Nl,Bl,vl,u.normal),a.face=u,a.barycoord=p}return a}class bs extends Ee{constructor(t=1,e=1,i=1,A=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:A,heightSegments:s,depthSegments:o};const r=this;A=Math.floor(A),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],a=[],p=[];let u=0,S=0;k("z","y","x",-1,-1,i,e,t,o,s,0),k("z","y","x",1,-1,i,e,-t,o,s,1),k("x","z","y",1,1,t,i,e,A,o,2),k("x","z","y",1,-1,t,i,-e,A,o,3),k("x","y","z",1,-1,t,e,i,A,s,4),k("x","y","z",-1,-1,t,e,-i,A,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(p,2));function k(d,f,h,m,E,J,y,I,R,T,q){const x=J/R,g=y/T,V=J/2,M=y/2,b=I/2,j=R+1,O=T+1;let K=0,w=0;const N=new Z;for(let X=0;X<O;X++){const D=X*g-M;for(let st=0;st<j;st++){const St=st*x-V;N[d]=St*m,N[f]=D*E,N[h]=b,c.push(N.x,N.y,N.z),N[d]=0,N[f]=0,N[h]=I>0?1:-1,a.push(N.x,N.y,N.z),p.push(st/R),p.push(1-X/T),K+=1}}for(let X=0;X<T;X++)for(let D=0;D<R;D++){const st=u+D+j*X,St=u+D+j*(X+1),nt=u+(D+1)+j*(X+1),at=u+(D+1)+j*X;l.push(st,St,at),l.push(St,nt,at),w+=6}r.addGroup(S,w,q),S+=w,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ro(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const A=n[e][i];A&&(A.isColor||A.isMatrix3||A.isMatrix4||A.isVector2||A.isVector3||A.isVector4||A.isTexture||A.isQuaternion)?A.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=A.clone():Array.isArray(A)?t[e][i]=A.slice():t[e][i]=A}}return t}function Kn(n){const t={};for(let e=0;e<n.length;e++){const i=Ro(n[e]);for(const A in i)t[A]=i[A]}return t}function R0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Lu={clone:Ro,merge:Kn};var x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends XA{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ro(t.uniforms),this.uniformsGroups=R0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const A in this.uniforms){const o=this.uniforms[A].value;o&&o.isTexture?e.uniforms[A]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[A]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[A]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[A]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[A]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[A]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[A]={type:"m4",value:o.toArray()}:e.uniforms[A]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const A in this.extensions)this.extensions[A]===!0&&(i[A]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Fp extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _A=new Z,Du=new Kt,Yu=new Kt;class Bn extends Fp{constructor(t=50,e=1,i=.1,A=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=A,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_A.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_A.x,_A.y).multiplyScalar(-t/_A.z),_A.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_A.x,_A.y).multiplyScalar(-t/_A.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Yu),e.subVectors(Yu,Du)}setViewOffset(t,e,i,A,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,A=this.aspect*i,s=-.5*A;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*A/l,e-=o.offsetY*i/c,A*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+A,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xo=-90,qo=1;class Fu extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const A=new Bn(xo,qo,t,e);A.layers=this.layers,this.add(A);const s=new Bn(xo,qo,t,e);s.layers=this.layers,this.add(s);const o=new Bn(xo,qo,t,e);o.layers=this.layers,this.add(o);const r=new Bn(xo,qo,t,e);r.layers=this.layers,this.add(r);const l=new Bn(xo,qo,t,e);l.layers=this.layers,this.add(l);const c=new Bn(xo,qo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,A,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),A.up.set(0,1,0),A.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),A.up.set(0,-1,0),A.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:A}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,a]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),k=t.xr.enabled;t.xr.enabled=!1;const d=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,A),t.render(e,s),t.setRenderTarget(i,1,A),t.render(e,o),t.setRenderTarget(i,2,A),t.render(e,r),t.setRenderTarget(i,3,A),t.render(e,l),t.setRenderTarget(i,4,A),t.render(e,c),i.texture.generateMipmaps=d,t.setRenderTarget(i,5,A),t.render(e,a),t.setRenderTarget(p,u,S),t.xr.enabled=k,i.texture.needsPMREMUpdate=!0}}class zp extends kn{constructor(t=[],e=xs,i,A,s,o,r,l,c,a){super(t,e,i,A,s,o,r,l,c,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zu extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},A=[i,i,i,i,i,i];this.texture=new zp(A),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},A=new bs(5,5,5),s=new be({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:qi});s.uniforms.tEquirect.value=e;const o=new me(A,s),r=e.minFilter;return e.minFilter===Ti&&(e.minFilter=In),new Fu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,A=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,A);t.setRenderTarget(s)}}class en extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T0={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let A=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const d of t.hand.values()){const f=e.getJointPose(d,i),h=this._getHandJoint(c,d);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const a=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=a.position.distanceTo(p.position),S=.02,k=.005;c.inputState.pinching&&u>S+k?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=S-k&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(A=e.getPose(t.targetRaySpace,i),A===null&&s!==null&&(A=s),A!==null&&(r.matrix.fromArray(A.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,A.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(A.linearVelocity)):r.hasLinearVelocity=!1,A.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(A.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return r!==null&&(r.visible=A!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new en;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Xp extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _p{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=EA()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let A=0,s=this.stride;A<s;A++)this.array[t+A]=e.array[i+A];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=EA()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=EA()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new Z;class zl{constructor(t,e,i,A=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=A}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,A){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),A=Re(A,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=A,this}setXYZW(t,e,i,A,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),A=Re(A,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=A,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const A=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[A+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const A=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[A+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xi extends kn{constructor(t=null,e=1,i=1,A,s,o,r,l,c=We,a=We,p,u){super(null,o,r,l,c,a,A,s,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class js extends Be{constructor(t,e,i,A=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=A}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const To=new te,Xu=new te,Xl=[],_u=new zi,g0=new te,Gr=new me,Wr=new DA;class _i extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let A=0;A<i;A++)this.setMatrixAt(A,g0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),_u.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(_u)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new DA),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),Wr.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,A=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let r=0;r<i.length;r++)i[r]=A[o+r]}raycast(t,e){const i=this.matrixWorld,A=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let s=0;s<A;s++){this.getMatrixAt(s,To),Xu.multiplyMatrices(i,To),Gr.matrixWorld=Xu,Gr.raycast(t,Xl);for(let o=0,r=Xl.length;o<r;o++){const l=Xl[o];l.instanceId=s,l.object=this,e.push(l)}Xl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,A=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(A*this.count),A,this.count,za,Wn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=A*t;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $p=new Z,V0=new Z,M0=new Ae;class $i{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,A){return this.normal.set(t,e,i),this.constant=A,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const A=$p.subVectors(i,e).cross(V0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(A,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($p),A=this.normal.dot(i);if(A===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/A;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||M0.getNormalMatrix(t),A=this.coplanarPoint($p).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-A.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new DA,U0=new Kt(.5,.5),_l=new Z;class wr{constructor(t=new $i,e=new $i,i=new $i,A=new $i,s=new $i,o=new $i){this.planes=[t,e,i,A,s,o]}set(t,e,i,A,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(A),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi,i=!1){const A=this.planes,s=t.elements,o=s[0],r=s[1],l=s[2],c=s[3],a=s[4],p=s[5],u=s[6],S=s[7],k=s[8],d=s[9],f=s[10],h=s[11],m=s[12],E=s[13],J=s[14],y=s[15];if(A[0].setComponents(c-o,S-a,h-k,y-m).normalize(),A[1].setComponents(c+o,S+a,h+k,y+m).normalize(),A[2].setComponents(c+r,S+p,h+d,y+E).normalize(),A[3].setComponents(c-r,S-p,h-d,y-E).normalize(),i)A[4].setComponents(l,u,f,J).normalize(),A[5].setComponents(c-l,S-u,h-f,y-J).normalize();else if(A[4].setComponents(c-l,S-u,h-f,y-J).normalize(),e===Vi)A[5].setComponents(c+l,S+u,h+f,y+J).normalize();else if(e===xr)A[5].setComponents(l,u,f,J).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);const e=U0.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){const e=this.planes,i=t.center,A=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<A)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const A=e[i];if(_l.x=A.normal.x>0?t.max.x:t.min.x,_l.y=A.normal.y>0?t.max.y:t.min.y,_l.z=A.normal.z>0?t.max.z:t.min.z,A.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $u extends XA{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const th=new te,tS=new wl,$l=new DA,tc=new Z;class go extends $e{constructor(t=new Ee,e=new $u){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,A=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(A),$l.radius+=s,t.ray.intersectsSphere($l)===!1)return;th.copy(A).invert(),tS.copy(t.ray).applyMatrix4(th);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,p=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),S=Math.min(c.count,o.start+o.count);for(let k=u,d=S;k<d;k++){const f=c.getX(k);tc.fromBufferAttribute(p,f),eh(tc,f,l,A,t,e,this)}}else{const u=Math.max(0,o.start),S=Math.min(p.count,o.start+o.count);for(let k=u,d=S;k<d;k++)tc.fromBufferAttribute(p,k),eh(tc,k,l,A,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const A=e[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=A.length;s<o;s++){const r=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function eh(n,t,e,i,A,s,o){const r=tS.distanceSqToPoint(n);if(r<e){const l=new Z;tS.closestPointToPoint(n,l),l.applyMatrix4(i);const c=A.ray.origin.distanceTo(l);if(c<A.near||c>A.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class nh extends kn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=We,this.minFilter=We,this.generateMipmaps=!1,this.needsUpdate=!0}}class ec extends kn{constructor(t,e,i=fA,A,s,o,r=We,l=We,c,a=lo,p=1){if(a!==lo&&a!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:p};super(u,A,s,o,r,l,a,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class eS extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class nc extends Ee{constructor(t=1,e=1,i=1,A=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:A,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;A=Math.floor(A),s=Math.floor(s);const a=[],p=[],u=[],S=[];let k=0;const d=[],f=i/2;let h=0;m(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(a),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(S,2));function m(){const J=new Z,y=new Z;let I=0;const R=(e-t)/i;for(let T=0;T<=s;T++){const q=[],x=T/s,g=x*(e-t)+t;for(let V=0;V<=A;V++){const M=V/A,b=M*l+r,j=Math.sin(b),O=Math.cos(b);y.x=g*j,y.y=-x*i+f,y.z=g*O,p.push(y.x,y.y,y.z),J.set(j,R,O).normalize(),u.push(J.x,J.y,J.z),S.push(M,1-x),q.push(k++)}d.push(q)}for(let T=0;T<A;T++)for(let q=0;q<s;q++){const x=d[q][T],g=d[q+1][T],V=d[q+1][T+1],M=d[q][T+1];(t>0||q!==0)&&(a.push(x,g,M),I+=3),(e>0||q!==s-1)&&(a.push(g,V,M),I+=3)}c.addGroup(h,I,0),h+=I}function E(J){const y=k,I=new Kt,R=new Z;let T=0;const q=J===!0?t:e,x=J===!0?1:-1;for(let V=1;V<=A;V++)p.push(0,f*x,0),u.push(0,x,0),S.push(.5,.5),k++;const g=k;for(let V=0;V<=A;V++){const b=V/A*l+r,j=Math.cos(b),O=Math.sin(b);R.x=q*O,R.y=f*x,R.z=q*j,p.push(R.x,R.y,R.z),u.push(0,x,0),I.x=j*.5+.5,I.y=O*.5*x+.5,S.push(I.x,I.y),k++}for(let V=0;V<A;V++){const M=y+V,b=g+V;J===!0?a.push(b,b+1,M):a.push(b+1,b,M),T+=3}c.addGroup(h,T,J===!0?1:2),h+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ic extends Ee{constructor(t=[],e=[],i=1,A=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:A};const s=[],o=[];r(A),c(i),a(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),A===0?this.computeVertexNormals():this.normalizeNormals();function r(m){const E=new Z,J=new Z,y=new Z;for(let I=0;I<e.length;I+=3)S(e[I+0],E),S(e[I+1],J),S(e[I+2],y),l(E,J,y,m)}function l(m,E,J,y){const I=y+1,R=[];for(let T=0;T<=I;T++){R[T]=[];const q=m.clone().lerp(J,T/I),x=E.clone().lerp(J,T/I),g=I-T;for(let V=0;V<=g;V++)V===0&&T===I?R[T][V]=q:R[T][V]=q.clone().lerp(x,V/g)}for(let T=0;T<I;T++)for(let q=0;q<2*(I-T)-1;q++){const x=Math.floor(q/2);q%2===0?(u(R[T][x+1]),u(R[T+1][x]),u(R[T][x])):(u(R[T][x+1]),u(R[T+1][x+1]),u(R[T+1][x]))}}function c(m){const E=new Z;for(let J=0;J<s.length;J+=3)E.x=s[J+0],E.y=s[J+1],E.z=s[J+2],E.normalize().multiplyScalar(m),s[J+0]=E.x,s[J+1]=E.y,s[J+2]=E.z}function a(){const m=new Z;for(let E=0;E<s.length;E+=3){m.x=s[E+0],m.y=s[E+1],m.z=s[E+2];const J=f(m)/2/Math.PI+.5,y=h(m)/Math.PI+.5;o.push(J,1-y)}k(),p()}function p(){for(let m=0;m<o.length;m+=6){const E=o[m+0],J=o[m+2],y=o[m+4],I=Math.max(E,J,y),R=Math.min(E,J,y);I>.9&&R<.1&&(E<.2&&(o[m+0]+=1),J<.2&&(o[m+2]+=1),y<.2&&(o[m+4]+=1))}}function u(m){s.push(m.x,m.y,m.z)}function S(m,E){const J=m*3;E.x=t[J+0],E.y=t[J+1],E.z=t[J+2]}function k(){const m=new Z,E=new Z,J=new Z,y=new Z,I=new Kt,R=new Kt,T=new Kt;for(let q=0,x=0;q<s.length;q+=9,x+=6){m.set(s[q+0],s[q+1],s[q+2]),E.set(s[q+3],s[q+4],s[q+5]),J.set(s[q+6],s[q+7],s[q+8]),I.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),T.set(o[x+4],o[x+5]),y.copy(m).add(E).add(J).divideScalar(3);const g=f(y);d(I,x+0,m,g),d(R,x+2,E,g),d(T,x+4,J,g)}}function d(m,E,J,y){y<0&&m.x===1&&(o[E]=m.x-1),J.x===0&&J.z===0&&(o[E]=y/2/Math.PI+.5)}function f(m){return Math.atan2(m.z,-m.x)}function h(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ic(t.vertices,t.indices,t.radius,t.details)}}class ih{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,A=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(A),e.push(s),A=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let A=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(A=Math.floor(r+(l-r)/2),c=i[A]-o,c<0)r=A+1;else if(c>0)l=A-1;else{l=A;break}if(A=l,i[A]===o)return A/(s-1);const a=i[A],u=i[A+1]-a,S=(o-a)/u;return(A+S)/(s-1)}getTangent(t,e){let A=t-1e-4,s=t+1e-4;A<0&&(A=0),s>1&&(s=1);const o=this.getPoint(A),r=this.getPoint(s),l=e||(o.isVector2?new Kt:new Z);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new Z,A=[],s=[],o=[],r=new Z,l=new te;for(let S=0;S<=t;S++){const k=S/t;A[S]=this.getTangentAt(k,new Z)}s[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE;const a=Math.abs(A[0].x),p=Math.abs(A[0].y),u=Math.abs(A[0].z);a<=c&&(c=a,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),r.crossVectors(A[0],i).normalize(),s[0].crossVectors(A[0],r),o[0].crossVectors(A[0],s[0]);for(let S=1;S<=t;S++){if(s[S]=s[S-1].clone(),o[S]=o[S-1].clone(),r.crossVectors(A[S-1],A[S]),r.length()>Number.EPSILON){r.normalize();const k=Math.acos(ae(A[S-1].dot(A[S]),-1,1));s[S].applyMatrix4(l.makeRotationAxis(r,k))}o[S].crossVectors(A[S],s[S])}if(e===!0){let S=Math.acos(ae(s[0].dot(s[t]),-1,1));S/=t,A[0].dot(r.crossVectors(s[0],s[t]))>0&&(S=-S);for(let k=1;k<=t;k++)s[k].applyMatrix4(l.makeRotationAxis(A[k],S*k)),o[k].crossVectors(A[k],s[k])}return{tangents:A,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function nS(){let n=0,t=0,e=0,i=0;function A(s,o,r,l){n=s,t=r,e=-3*s+3*o-2*r-l,i=2*s-2*o+r+l}return{initCatmullRom:function(s,o,r,l,c){A(o,r,c*(r-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,r,l,c,a,p){let u=(o-s)/c-(r-s)/(c+a)+(r-o)/a,S=(r-o)/a-(l-o)/(a+p)+(l-r)/p;u*=a,S*=a,A(o,r,u,S)},calc:function(s){const o=s*s,r=o*s;return n+t*s+e*o+i*r}}}const Ac=new Z,iS=new nS,AS=new nS,sS=new nS;class sc extends ih{constructor(t=[],e=!1,i="centripetal",A=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=A}getPoint(t,e=new Z){const i=e,A=this.points,s=A.length,o=(s-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,a;this.closed||r>0?c=A[(r-1)%s]:(Ac.subVectors(A[0],A[1]).add(A[0]),c=Ac);const p=A[r%s],u=A[(r+1)%s];if(this.closed||r+2<s?a=A[(r+2)%s]:(Ac.subVectors(A[s-1],A[s-2]).add(A[s-1]),a=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let k=Math.pow(c.distanceToSquared(p),S),d=Math.pow(p.distanceToSquared(u),S),f=Math.pow(u.distanceToSquared(a),S);d<1e-4&&(d=1),k<1e-4&&(k=d),f<1e-4&&(f=d),iS.initNonuniformCatmullRom(c.x,p.x,u.x,a.x,k,d,f),AS.initNonuniformCatmullRom(c.y,p.y,u.y,a.y,k,d,f),sS.initNonuniformCatmullRom(c.z,p.z,u.z,a.z,k,d,f)}else this.curveType==="catmullrom"&&(iS.initCatmullRom(c.x,p.x,u.x,a.x,this.tension),AS.initCatmullRom(c.y,p.y,u.y,a.y,this.tension),sS.initCatmullRom(c.z,p.z,u.z,a.z,this.tension));return i.set(iS.calc(l),AS.calc(l),sS.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const A=t.points[e];this.points.push(A.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const A=this.points[e];t.points.push(A.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const A=t.points[e];this.points.push(new Z().fromArray(A))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function b0(n,t,e=2){const i=t&&t.length,A=i?t[0]*e:n.length;let s=Ah(n,0,A,e,!0);const o=[];if(!s||s.next===s.prev)return o;let r,l,c;if(i&&(s=W0(n,t,s,e)),n.length>80*e){r=1/0,l=1/0;let a=-1/0,p=-1/0;for(let u=e;u<A;u+=e){const S=n[u],k=n[u+1];S<r&&(r=S),k<l&&(l=k),S>a&&(a=S),k>p&&(p=k)}c=Math.max(a-r,p-l),c=c!==0?32767/c:0}return Kr(s,o,e,r,l,c,0),o}function Ah(n,t,e,i,A){let s;if(A===D0(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=ah(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=ah(o/i|0,n[o],n[o+1],s);return s&&Vo(s,s.next)&&(Zr(s),s=s.next),s}function Os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vo(e,e.next)||we(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Kr(n,t,e,i,A,s,o){if(!n)return;!o&&s&&Z0(n,i,A,s);let r=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?C0(n,i,A,s):j0(n)){t.push(l.i,n.i,c.i),Zr(n),n=c.next,r=c.next;continue}if(n=c,n===r){o?o===1?(n=O0(Os(n),t),Kr(n,t,e,i,A,s,2)):o===2&&G0(n,t,e,i,A,s):Kr(Os(n),t,e,i,A,s,1);break}}}function j0(n){const t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;const A=t.x,s=e.x,o=i.x,r=t.y,l=e.y,c=i.y,a=Math.min(A,s,o),p=Math.min(r,l,c),u=Math.max(A,s,o),S=Math.max(r,l,c);let k=i.next;for(;k!==t;){if(k.x>=a&&k.x<=u&&k.y>=p&&k.y<=S&&Pr(A,r,s,l,o,c,k.x,k.y)&&we(k.prev,k,k.next)>=0)return!1;k=k.next}return!0}function C0(n,t,e,i){const A=n.prev,s=n,o=n.next;if(we(A,s,o)>=0)return!1;const r=A.x,l=s.x,c=o.x,a=A.y,p=s.y,u=o.y,S=Math.min(r,l,c),k=Math.min(a,p,u),d=Math.max(r,l,c),f=Math.max(a,p,u),h=oS(S,k,t,e,i),m=oS(d,f,t,e,i);let E=n.prevZ,J=n.nextZ;for(;E&&E.z>=h&&J&&J.z<=m;){if(E.x>=S&&E.x<=d&&E.y>=k&&E.y<=f&&E!==A&&E!==o&&Pr(r,a,l,p,c,u,E.x,E.y)&&we(E.prev,E,E.next)>=0||(E=E.prevZ,J.x>=S&&J.x<=d&&J.y>=k&&J.y<=f&&J!==A&&J!==o&&Pr(r,a,l,p,c,u,J.x,J.y)&&we(J.prev,J,J.next)>=0))return!1;J=J.nextZ}for(;E&&E.z>=h;){if(E.x>=S&&E.x<=d&&E.y>=k&&E.y<=f&&E!==A&&E!==o&&Pr(r,a,l,p,c,u,E.x,E.y)&&we(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;J&&J.z<=m;){if(J.x>=S&&J.x<=d&&J.y>=k&&J.y<=f&&J!==A&&J!==o&&Pr(r,a,l,p,c,u,J.x,J.y)&&we(J.prev,J,J.next)>=0)return!1;J=J.nextZ}return!0}function O0(n,t){let e=n;do{const i=e.prev,A=e.next.next;!Vo(i,A)&&oh(i,e,e.next,A)&&Qr(i,A)&&Qr(A,i)&&(t.push(i.i,e.i,A.i),Zr(e),Zr(e.next),e=n=A),e=e.next}while(e!==n);return Os(e)}function G0(n,t,e,i,A,s){let o=n;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&B0(o,r)){let l=rh(o,r);o=Os(o,o.next),l=Os(l,l.next),Kr(o,t,e,i,A,s,0),Kr(l,t,e,i,A,s,0);return}r=r.next}o=o.next}while(o!==n)}function W0(n,t,e,i){const A=[];for(let s=0,o=t.length;s<o;s++){const r=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Ah(n,r,l,i,!1);c===c.next&&(c.steiner=!0),A.push(N0(c))}A.sort(w0);for(let s=0;s<A.length;s++)e=K0(A[s],e);return e}function w0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),A=(t.next.y-t.y)/(t.next.x-t.x);e=i-A}return e}function K0(n,t){const e=P0(n,t);if(!e)return t;const i=rh(e,n);return Os(i,i.next),Os(e,e.next)}function P0(n,t){let e=t;const i=n.x,A=n.y;let s=-1/0,o;if(Vo(n,e))return e;do{if(Vo(n,e.next))return e.next;if(A<=e.y&&A>=e.next.y&&e.next.y!==e.y){const p=e.x+(A-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>s&&(s=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;const r=o,l=o.x,c=o.y;let a=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&sh(A<c?i:s,A,l,c,A<c?s:i,A,e.x,e.y)){const p=Math.abs(A-e.y)/(i-e.x);Qr(e,n)&&(p<a||p===a&&(e.x>o.x||e.x===o.x&&Q0(o,e)))&&(o=e,a=p)}e=e.next}while(e!==r);return o}function Q0(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function Z0(n,t,e,i){let A=n;do A.z===0&&(A.z=oS(A.x,A.y,t,e,i)),A.prevZ=A.prev,A.nextZ=A.next,A=A.next;while(A!==n);A.prevZ.nextZ=null,A.prevZ=null,H0(A)}function H0(n){let t,e=1;do{let i=n,A;n=null;let s=null;for(t=0;i;){t++;let o=i,r=0;for(let c=0;c<e&&(r++,o=o.nextZ,!!o);c++);let l=e;for(;r>0||l>0&&o;)r!==0&&(l===0||!o||i.z<=o.z)?(A=i,i=i.nextZ,r--):(A=o,o=o.nextZ,l--),s?s.nextZ=A:n=A,A.prevZ=s,s=A;i=o}s.nextZ=null,e*=2}while(t>1);return n}function oS(n,t,e,i,A){return n=(n-e)*A|0,t=(t-i)*A|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function N0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sh(n,t,e,i,A,s,o,r){return(A-o)*(t-r)>=(n-o)*(s-r)&&(n-o)*(i-r)>=(e-o)*(t-r)&&(e-o)*(s-r)>=(A-o)*(i-r)}function Pr(n,t,e,i,A,s,o,r){return!(n===o&&t===r)&&sh(n,t,e,i,A,s,o,r)}function B0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!v0(n,t)&&(Qr(n,t)&&Qr(t,n)&&L0(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||Vo(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vo(n,t){return n.x===t.x&&n.y===t.y}function oh(n,t,e,i){const A=rc(we(n,t,e)),s=rc(we(n,t,i)),o=rc(we(e,i,n)),r=rc(we(e,i,t));return!!(A!==s&&o!==r||A===0&&oc(n,e,t)||s===0&&oc(n,i,t)||o===0&&oc(e,n,i)||r===0&&oc(e,t,i))}function oc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function rc(n){return n>0?1:n<0?-1:0}function v0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qr(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function L0(n,t){let e=n,i=!1;const A=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&A<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rh(n,t){const e=rS(n.i,n.x,n.y),i=rS(t.i,t.x,t.y),A=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=A,A.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function ah(n,t,e,i){const A=rS(n,t,e);return i?(A.next=i.next,A.prev=i,i.next.prev=A,i.next=A):(A.prev=A,A.next=A),A}function Zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rS(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(n,t,e,i){let A=0;for(let s=t,o=e-i;s<e;s+=i)A+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return A}class Y0{static triangulate(t,e,i=2){return b0(t,e,i)}}class ac{static area(t){const e=t.length;let i=0;for(let A=e-1,s=0;s<e;A=s++)i+=t[A].x*t[s].y-t[s].x*t[A].y;return i*.5}static isClockWise(t){return ac.area(t)<0}static triangulateShape(t,e){const i=[],A=[],s=[];lh(t),ch(i,t);let o=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)A.push(o),o+=e[l].length,ch(i,e[l]);const r=Y0.triangulate(i,A);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function lh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ch(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Hr extends ic{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],A=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,A,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hr(t.radius,t.detail)}}class $A extends Ee{constructor(t=1,e=1,i=1,A=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:A};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(A),c=r+1,a=l+1,p=t/r,u=e/l,S=[],k=[],d=[],f=[];for(let h=0;h<a;h++){const m=h*u-o;for(let E=0;E<c;E++){const J=E*p-s;k.push(J,-m,0),d.push(0,0,1),f.push(E/r),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<r;m++){const E=m+c*h,J=m+c*(h+1),y=m+1+c*(h+1),I=m+1+c*h;S.push(E,J,I),S.push(J,y,I)}this.setIndex(S),this.setAttribute("position",new Xt(k,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $A(t.width,t.height,t.widthSegments,t.heightSegments)}}class tA extends XA{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ph extends XA{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class aS extends XA{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sh extends XA{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const lc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class uh{constructor(t,e,i){const A=this;let s=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(a){r++,s===!1&&A.onStart!==void 0&&A.onStart(a,o,r),s=!0},this.itemEnd=function(a){o++,A.onProgress!==void 0&&A.onProgress(a,o,r),o===r&&(s=!1,A.onLoad!==void 0&&A.onLoad())},this.itemError=function(a){A.onError!==void 0&&A.onError(a)},this.resolveURL=function(a){return l?l(a):a},this.setURLModifier=function(a){return l=a,this},this.addHandler=function(a,p){return c.push(a,p),this},this.removeHandler=function(a){const p=c.indexOf(a);return p!==-1&&c.splice(p,2),this},this.getHandler=function(a){for(let p=0,u=c.length;p<u;p+=2){const S=c[p],k=c[p+1];if(S.global&&(S.lastIndex=0),S.test(a))return k}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const hh=new uh;class cc{constructor(t){this.manager=t!==void 0?t:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(A,s){i.load(t,A,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}cc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mo=new WeakMap;class dh extends cc{constructor(t){super(t)}load(t,e,i,A){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=lc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let p=Mo.get(o);p===void 0&&(p=[],Mo.set(o,p)),p.push({onLoad:e,onError:A})}return o}const r=Vr("img");function l(){a(),e&&e(this);const p=Mo.get(this)||[];for(let u=0;u<p.length;u++){const S=p[u];S.onLoad&&S.onLoad(this)}Mo.delete(this),s.manager.itemEnd(t)}function c(p){a(),A&&A(p),lc.remove(`image:${t}`);const u=Mo.get(this)||[];for(let S=0;S<u.length;S++){const k=u[S];k.onError&&k.onError(p)}Mo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function a(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),lc.add(`image:${t}`,r),s.manager.itemStart(t),r.src=t,r}}class lS extends cc{constructor(t){super(t)}load(t,e,i,A){const s=new kn,o=new dh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},i,A),s}}class cS extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kh extends cS{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pS=new te,fh=new Z,Jh=new Z;class F0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),Jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jh),e.updateMatrixWorld(),pS.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pS,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pS)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Uo extends Fp{constructor(t=-1,e=1,i=1,A=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=A,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,A,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,A=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=A+e,l=A-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=a*this.view.offsetY,l=r-a*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class z0 extends F0{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eh extends cS{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new z0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class SS extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class mh extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class X0 extends _p{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class uS{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class yh extends BA{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ih(n,t,e,i){const A=_0(i);switch(e){case fp:return n*t;case za:return n*t/A.components*A.byteLength;case Xa:return n*t/A.components*A.byteLength;case _a:return n*t*2/A.components*A.byteLength;case $a:return n*t*2/A.components*A.byteLength;case Jp:return n*t*3/A.components*A.byteLength;case on:return n*t*4/A.components*A.byteLength;case Jr:return n*t*4/A.components*A.byteLength;case Er:case mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yr:case Ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(n,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(n,8)*Math.max(t,8)/2;case Al:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yl:case Il:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tl:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(n){switch(n){case gi:case up:return{byteLength:1,components:1};case Ts:case hp:case ri:return{byteLength:2,components:1};case Ya:case Fa:return{byteLength:2,components:4};case fA:case Da:case Wn:return{byteLength:4,components:1};case dp:case kp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rh(){let n=null,t=!1,e=null,i=null;function A(s,o){e(s,o),i=n.requestAnimationFrame(A)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(A),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function $0(n){const t=new WeakMap;function e(r,l){const c=r.array,a=r.usage,p=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,a),r.onUploadCallback();let S;if(c instanceof Float32Array)S=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)S=n.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?S=n.HALF_FLOAT:S=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)S=n.SHORT;else if(c instanceof Uint32Array)S=n.UNSIGNED_INT;else if(c instanceof Int32Array)S=n.INT;else if(c instanceof Int8Array)S=n.BYTE;else if(c instanceof Uint8Array)S=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)S=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:S,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:p}}function i(r,l,c){const a=l.array,p=l.updateRanges;if(n.bindBuffer(c,r),p.length===0)n.bufferSubData(c,0,a);else{p.sort((S,k)=>S.start-k.start);let u=0;for(let S=1;S<p.length;S++){const k=p[u],d=p[S];d.start<=k.start+k.count+1?k.count=Math.max(k.count,d.start+d.count-k.start):(++u,p[u]=d)}p.length=u+1;for(let S=0,k=p.length;S<k;S++){const d=p[S];n.bufferSubData(c,d.start*a.BYTES_PER_ELEMENT,a,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function A(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const a=t.get(r);(!a||a.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:A,remove:s,update:o}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,$f=`struct PhysicalMaterial {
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
}`,tJ=`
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
#endif`,eJ=`#if defined( RE_IndirectDiffuse )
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
#endif`,nJ=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iJ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AJ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sJ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oJ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rJ=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aJ=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lJ=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cJ=`#if defined( USE_POINTS_UV )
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
#endif`,pJ=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SJ=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uJ=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hJ=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dJ=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kJ=`#ifdef USE_MORPHTARGETS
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
#endif`,fJ=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JJ=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EJ=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mJ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yJ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IJ=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,RJ=`#ifdef USE_NORMALMAP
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
#endif`,xJ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qJ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TJ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gJ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VJ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MJ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,UJ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bJ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jJ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CJ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OJ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GJ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,wJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KJ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PJ=`float getShadowMask() {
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
}`,QJ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZJ=`#ifdef USE_SKINNING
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
#endif`,HJ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NJ=`#ifdef USE_SKINNING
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
#endif`,BJ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vJ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LJ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DJ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YJ=`#ifdef USE_TRANSMISSION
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
#endif`,FJ=`#ifdef USE_TRANSMISSION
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
#endif`,zJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_J=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$J=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const oe={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:Af,alphatest_fragment:sf,alphatest_pars_fragment:of,aomap_fragment:rf,aomap_pars_fragment:af,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:pf,beginnormal_vertex:Sf,bsdfs:uf,iridescence_fragment:hf,bumpmap_pars_fragment:df,clipping_planes_fragment:kf,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Ef,color_fragment:mf,color_pars_fragment:yf,color_pars_vertex:If,color_vertex:Rf,common:xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:gf,displacementmap_vertex:Vf,emissivemap_fragment:Mf,emissivemap_pars_fragment:Uf,colorspace_fragment:bf,colorspace_pars_fragment:jf,envmap_fragment:Cf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Gf,envmap_pars_vertex:Wf,envmap_physical_pars_fragment:Df,envmap_vertex:wf,fog_vertex:Kf,fog_pars_vertex:Pf,fog_fragment:Qf,fog_pars_fragment:Zf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:vf,lights_pars_begin:Lf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Ff,lights_phong_fragment:zf,lights_phong_pars_fragment:Xf,lights_physical_fragment:_f,lights_physical_pars_fragment:$f,lights_fragment_begin:tJ,lights_fragment_maps:eJ,lights_fragment_end:nJ,logdepthbuf_fragment:iJ,logdepthbuf_pars_fragment:AJ,logdepthbuf_pars_vertex:sJ,logdepthbuf_vertex:oJ,map_fragment:rJ,map_pars_fragment:aJ,map_particle_fragment:lJ,map_particle_pars_fragment:cJ,metalnessmap_fragment:pJ,metalnessmap_pars_fragment:SJ,morphinstance_vertex:uJ,morphcolor_vertex:hJ,morphnormal_vertex:dJ,morphtarget_pars_vertex:kJ,morphtarget_vertex:fJ,normal_fragment_begin:JJ,normal_fragment_maps:EJ,normal_pars_fragment:mJ,normal_pars_vertex:yJ,normal_vertex:IJ,normalmap_pars_fragment:RJ,clearcoat_normal_fragment_begin:xJ,clearcoat_normal_fragment_maps:qJ,clearcoat_pars_fragment:TJ,iridescence_pars_fragment:gJ,opaque_fragment:VJ,packing:MJ,premultiplied_alpha_fragment:UJ,project_vertex:bJ,dithering_fragment:jJ,dithering_pars_fragment:CJ,roughnessmap_fragment:OJ,roughnessmap_pars_fragment:GJ,shadowmap_pars_fragment:WJ,shadowmap_pars_vertex:wJ,shadowmap_vertex:KJ,shadowmask_pars_fragment:PJ,skinbase_vertex:QJ,skinning_pars_vertex:ZJ,skinning_vertex:HJ,skinnormal_vertex:NJ,specularmap_fragment:BJ,specularmap_pars_fragment:vJ,tonemapping_fragment:LJ,tonemapping_pars_fragment:DJ,transmission_fragment:YJ,transmission_pars_fragment:FJ,uv_pars_fragment:zJ,uv_pars_vertex:XJ,uv_vertex:_J,worldpos_vertex:$J,background_vert:`varying vec2 vUv;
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
}`},Tt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Ci={basic:{uniforms:Kn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Kn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Kn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Kn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Kn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Kn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Kn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Kn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Kn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Kn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Kn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Kn([Tt.common,Tt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Kn([Tt.lights,Tt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ci.physical={uniforms:Kn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const pc={r:0,b:0,g:0},Gs=new $n,tE=new te;function eE(n,t,e,i,A,s,o){const r=new wt(0);let l=s===!0?0:1,c,a,p=null,u=0,S=null;function k(E){let J=E.isScene===!0?E.background:null;return J&&J.isTexture&&(J=(E.backgroundBlurriness>0?e:t).get(J)),J}function d(E){let J=!1;const y=k(E);y===null?h(r,l):y&&y.isColor&&(h(y,1),J=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||J)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(E,J){const y=k(J);y&&(y.isCubeTexture||y.mapping===dr)?(a===void 0&&(a=new me(new bs(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Ro(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(I,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),A.update(a)),Gs.copy(J.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),a.material.uniforms.envMap.value=y,a.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=J.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=J.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(tE.makeRotationFromEuler(Gs)),a.material.toneMapped=de.getTransfer(y.colorSpace)!==Ie,(p!==y||u!==y.version||S!==n.toneMapping)&&(a.material.needsUpdate=!0,p=y,u=y.version,S=n.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new me(new $A(2,2),new be({name:"BackgroundMaterial",uniforms:Ro(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),A.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=J.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||u!==y.version||S!==n.toneMapping)&&(c.material.needsUpdate=!0,p=y,u=y.version,S=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,J){E.getRGB(pc,vu(n)),i.buffers.color.setClear(pc.r,pc.g,pc.b,J,o)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,J=1){r.set(E),l=J,h(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(r,l)},render:d,addToRenderList:f,dispose:m}}function nE(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},A=u(null);let s=A,o=!1;function r(x,g,V,M,b){let j=!1;const O=p(M,V,g);s!==O&&(s=O,c(s.object)),j=S(x,M,V,b),j&&k(x,M,V,b),b!==null&&t.update(b,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,J(x,g,V,M),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function a(x){return n.deleteVertexArray(x)}function p(x,g,V){const M=V.wireframe===!0;let b=i[x.id];b===void 0&&(b={},i[x.id]=b);let j=b[g.id];j===void 0&&(j={},b[g.id]=j);let O=j[M];return O===void 0&&(O=u(l()),j[M]=O),O}function u(x){const g=[],V=[],M=[];for(let b=0;b<e;b++)g[b]=0,V[b]=0,M[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:V,attributeDivisors:M,object:x,attributes:{},index:null}}function S(x,g,V,M){const b=s.attributes,j=g.attributes;let O=0;const K=V.getAttributes();for(const w in K)if(K[w].location>=0){const X=b[w];let D=j[w];if(D===void 0&&(w==="instanceMatrix"&&x.instanceMatrix&&(D=x.instanceMatrix),w==="instanceColor"&&x.instanceColor&&(D=x.instanceColor)),X===void 0||X.attribute!==D||D&&X.data!==D.data)return!0;O++}return s.attributesNum!==O||s.index!==M}function k(x,g,V,M){const b={},j=g.attributes;let O=0;const K=V.getAttributes();for(const w in K)if(K[w].location>=0){let X=j[w];X===void 0&&(w==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),w==="instanceColor"&&x.instanceColor&&(X=x.instanceColor));const D={};D.attribute=X,X&&X.data&&(D.data=X.data),b[w]=D,O++}s.attributes=b,s.attributesNum=O,s.index=M}function d(){const x=s.newAttributes;for(let g=0,V=x.length;g<V;g++)x[g]=0}function f(x){h(x,0)}function h(x,g){const V=s.newAttributes,M=s.enabledAttributes,b=s.attributeDivisors;V[x]=1,M[x]===0&&(n.enableVertexAttribArray(x),M[x]=1),b[x]!==g&&(n.vertexAttribDivisor(x,g),b[x]=g)}function m(){const x=s.newAttributes,g=s.enabledAttributes;for(let V=0,M=g.length;V<M;V++)g[V]!==x[V]&&(n.disableVertexAttribArray(V),g[V]=0)}function E(x,g,V,M,b,j,O){O===!0?n.vertexAttribIPointer(x,g,V,b,j):n.vertexAttribPointer(x,g,V,M,b,j)}function J(x,g,V,M){d();const b=M.attributes,j=V.getAttributes(),O=g.defaultAttributeValues;for(const K in j){const w=j[K];if(w.location>=0){let N=b[K];if(N===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(N=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(N=x.instanceColor)),N!==void 0){const X=N.normalized,D=N.itemSize,st=t.get(N);if(st===void 0)continue;const St=st.buffer,nt=st.type,at=st.bytesPerElement,v=nt===n.INT||nt===n.UNSIGNED_INT||N.gpuType===Da;if(N.isInterleavedBufferAttribute){const $=N.data,ut=$.stride,kt=N.offset;if($.isInstancedInterleavedBuffer){for(let Y=0;Y<w.locationSize;Y++)h(w.location+Y,$.meshPerAttribute);x.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Y=0;Y<w.locationSize;Y++)f(w.location+Y);n.bindBuffer(n.ARRAY_BUFFER,St);for(let Y=0;Y<w.locationSize;Y++)E(w.location+Y,D/w.locationSize,nt,X,ut*at,(kt+D/w.locationSize*Y)*at,v)}else{if(N.isInstancedBufferAttribute){for(let $=0;$<w.locationSize;$++)h(w.location+$,N.meshPerAttribute);x.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let $=0;$<w.locationSize;$++)f(w.location+$);n.bindBuffer(n.ARRAY_BUFFER,St);for(let $=0;$<w.locationSize;$++)E(w.location+$,D/w.locationSize,nt,X,D*at,D/w.locationSize*$*at,v)}}else if(O!==void 0){const X=O[K];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(w.location,X);break;case 3:n.vertexAttrib3fv(w.location,X);break;case 4:n.vertexAttrib4fv(w.location,X);break;default:n.vertexAttrib1fv(w.location,X)}}}}m()}function y(){T();for(const x in i){const g=i[x];for(const V in g){const M=g[V];for(const b in M)a(M[b].object),delete M[b];delete g[V]}delete i[x]}}function I(x){if(i[x.id]===void 0)return;const g=i[x.id];for(const V in g){const M=g[V];for(const b in M)a(M[b].object),delete M[b];delete g[V]}delete i[x.id]}function R(x){for(const g in i){const V=i[g];if(V[x.id]===void 0)continue;const M=V[x.id];for(const b in M)a(M[b].object),delete M[b];delete V[x.id]}}function T(){q(),o=!0,s!==A&&(s=A,c(s.object))}function q(){A.geometry=null,A.program=null,A.wireframe=!1}return{setup:r,reset:T,resetDefaultState:q,dispose:y,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:d,enableAttribute:f,disableUnusedAttributes:m}}function iE(n,t,e){let i;function A(c){i=c}function s(c,a){n.drawArrays(i,c,a),e.update(a,i,1)}function o(c,a,p){p!==0&&(n.drawArraysInstanced(i,c,a,p),e.update(a,i,p))}function r(c,a,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,a,0,p);let S=0;for(let k=0;k<p;k++)S+=a[k];e.update(S,i,1)}function l(c,a,p,u){if(p===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let k=0;k<c.length;k++)o(c[k],a[k],u[k]);else{S.multiDrawArraysInstancedWEBGL(i,c,0,a,0,u,0,p);let k=0;for(let d=0;d<p;d++)k+=a[d]*u[d];e.update(k,i,1)}}this.setMode=A,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function AE(n,t,e,i){let A;function s(){if(A!==void 0)return A;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");A=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else A=0;return A}function o(R){return!(R!==on&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const T=R===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==gi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Wn&&!T)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const a=l(c);a!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",a,"instead."),c=a);const p=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),k=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),J=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=k>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:S,maxVertexTextures:k,maxTextureSize:d,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:m,maxVaryings:E,maxFragmentUniforms:J,vertexTextures:y,maxSamples:I}}function sE(n){const t=this;let e=null,i=0,A=!1,s=!1;const o=new $i,r=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const S=p.length!==0||u||i!==0||A;return A=u,i=p.length,S},this.beginShadows=function(){s=!0,a(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){e=a(p,u,0)},this.setState=function(p,u,S){const k=p.clippingPlanes,d=p.clipIntersection,f=p.clipShadows,h=n.get(p);if(!A||k===null||k.length===0||s&&!f)s?a(null):c();else{const m=s?0:i,E=m*4;let J=h.clippingState||null;l.value=J,J=a(k,u,E,S);for(let y=0;y!==E;++y)J[y]=e[y];h.clippingState=J,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function a(p,u,S,k){const d=p!==null?p.length:0;let f=null;if(d!==0){if(f=l.value,k!==!0||f===null){const h=S+d*4,m=u.matrixWorldInverse;r.getNormalMatrix(m),(f===null||f.length<h)&&(f=new Float32Array(h));for(let E=0,J=S;E!==d;++E,J+=4)o.copy(p[E]).applyMatrix4(m,r),o.normal.toArray(f,J),f[J+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,f}}function oE(n){let t=new WeakMap;function e(o,r){return r===hr?o.mapping=xs:r===va&&(o.mapping=qs),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===hr||r===va)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new zu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",A),e(c.texture,o.mapping)}else return null}}return o}function A(o){const r=o.target;r.removeEventListener("dispose",A);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const bo=4,xh=[.125,.215,.35,.446,.526,.582],Ws=20,hS=new Uo,qh=new wt;let dS=null,kS=0,fS=0,JS=!1;const ws=(1+Math.sqrt(5))/2,jo=1/ws,Th=[new Z(-ws,jo,0),new Z(ws,jo,0),new Z(-jo,0,ws),new Z(jo,0,ws),new Z(0,ws,-jo),new Z(0,ws,jo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],rE=new Z;class ES{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,A=100,s={}){const{size:o=256,position:r=rE}=s;dS=this._renderer.getRenderTarget(),kS=this._renderer.getActiveCubeFace(),fS=this._renderer.getActiveMipmapLevel(),JS=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,A,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dS,kS,fS),this._renderer.xr.enabled=JS,t.scissorTest=!1,Sc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dS=this._renderer.getRenderTarget(),kS=this._renderer.getActiveCubeFace(),fS=this._renderer.getActiveMipmapLevel(),JS=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:ri,format:on,colorSpace:NA,depthBuffer:!1},A=gh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aE(s)),this._blurMaterial=lE(s,t,e)}return A}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,hS)}_sceneToCubeUV(t,e,i,A,s){const l=new Bn(90,1,e,i),c=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,S=p.toneMapping;p.getClearColor(qh),p.toneMapping=kA,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(A),p.clearDepth(),p.setRenderTarget(null));const d=new vp({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),f=new me(new bs,d);let h=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,h=!0):(d.color.copy(qh),h=!0);for(let E=0;E<6;E++){const J=E%3;J===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+a[E],s.y,s.z)):J===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+a[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+a[E]));const y=this._cubeSize;Sc(A,J*y,E>2?y:0,y,y),p.setRenderTarget(A),h&&p.render(f,l),p.render(t,l)}f.geometry.dispose(),f.material.dispose(),p.toneMapping=S,p.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,A=t.mapping===xs||t.mapping===qs;A?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());const s=A?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Sc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,hS)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const A=this._lodPlanes.length;for(let s=1;s<A;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Th[(A-s-1)%Th.length];this._blur(t,s-1,s,o,r)}e.autoClear=i}_blur(t,e,i,A,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,A,"latitudinal",s),this._halfBlur(o,t,i,i,A,"longitudinal",s)}_halfBlur(t,e,i,A,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const a=3,p=new me(this._lodPlanes[A],c),u=c.uniforms,S=this._sizeLods[i]-1,k=isFinite(s)?Math.PI/(2*S):2*Math.PI/(2*Ws-1),d=s/k,f=isFinite(s)?1+Math.floor(a*d):Ws;f>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ws}`);const h=[];let m=0;for(let R=0;R<Ws;++R){const T=R/d,q=Math.exp(-T*T/2);h.push(q),R===0?m+=q:R<f&&(m+=2*q)}for(let R=0;R<h.length;R++)h[R]=h[R]/m;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=h,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:E}=this;u.dTheta.value=k,u.mipInt.value=E-i;const J=this._sizeLods[A],y=3*J*(A>E-bo?A-E+bo:0),I=4*(this._cubeSize-J);Sc(e,y,I,3*J,2*J),l.setRenderTarget(e),l.render(p,hS)}}function aE(n){const t=[],e=[],i=[];let A=n;const s=n-bo+1+xh.length;for(let o=0;o<s;o++){const r=Math.pow(2,A);e.push(r);let l=1/r;o>n-bo?l=xh[o-n+bo-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),a=-c,p=1+c,u=[a,a,p,a,p,p,a,a,p,p,a,p],S=6,k=6,d=3,f=2,h=1,m=new Float32Array(d*k*S),E=new Float32Array(f*k*S),J=new Float32Array(h*k*S);for(let I=0;I<S;I++){const R=I%3*2/3-1,T=I>2?0:-1,q=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];m.set(q,d*k*I),E.set(u,f*k*I);const x=[I,I,I,I,I,I];J.set(x,h*k*I)}const y=new Ee;y.setAttribute("position",new Be(m,d)),y.setAttribute("uv",new Be(E,f)),y.setAttribute("faceIndex",new Be(J,h)),t.push(y),A>bo&&A--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gh(n,t,e){const i=new Xn(n,t,e);return i.texture.mapping=dr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sc(n,t,e,i,A){n.viewport.set(t,e,i,A),n.scissor.set(t,e,i,A)}function lE(n,t,e){const i=new Float32Array(Ws),A=new Z(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:A}},vertexShader:mS(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Vh(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mS(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Mh(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mS(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function mS(){return`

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
	`}function cE(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===hr||l===va,a=l===xs||l===qs;if(c||a){let p=t.get(r);const u=p!==void 0?p.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new ES(n)),p=c?e.fromEquirectangular(r,p):e.fromCubemap(r,p),p.texture.pmremVersion=r.pmremVersion,t.set(r,p),p.texture;if(p!==void 0)return p.texture;{const S=r.image;return c&&S&&S.height>0||a&&S&&A(S)?(e===null&&(e=new ES(n)),p=c?e.fromEquirectangular(r):e.fromCubemap(r),p.texture.pmremVersion=r.pmremVersion,t.set(r,p),r.addEventListener("dispose",s),p.texture):null}}}return r}function A(r){let l=0;const c=6;for(let a=0;a<c;a++)r[a]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function pE(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let A;switch(i){case"WEBGL_depth_texture":A=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":A=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":A=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":A=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:A=n.getExtension(i)}return t[i]=A,A}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const A=e(i);return A===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),A}}}function SE(n,t,e,i){const A={},s=new WeakMap;function o(p){const u=p.target;u.index!==null&&t.remove(u.index);for(const k in u.attributes)t.remove(u.attributes[k]);u.removeEventListener("dispose",o),delete A[u.id];const S=s.get(u);S&&(t.remove(S),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(p,u){return A[u.id]===!0||(u.addEventListener("dispose",o),A[u.id]=!0,e.memory.geometries++),u}function l(p){const u=p.attributes;for(const S in u)t.update(u[S],n.ARRAY_BUFFER)}function c(p){const u=[],S=p.index,k=p.attributes.position;let d=0;if(S!==null){const m=S.array;d=S.version;for(let E=0,J=m.length;E<J;E+=3){const y=m[E+0],I=m[E+1],R=m[E+2];u.push(y,I,I,R,R,y)}}else if(k!==void 0){const m=k.array;d=k.version;for(let E=0,J=m.length/3-1;E<J;E+=3){const y=E+0,I=E+1,R=E+2;u.push(y,I,I,R,R,y)}}else return;const f=new(Tu(u)?Lp:Cr)(u,1);f.version=d;const h=s.get(p);h&&t.remove(h),s.set(p,f)}function a(p){const u=s.get(p);if(u){const S=p.index;S!==null&&u.version<S.version&&c(p)}else c(p);return s.get(p)}return{get:r,update:l,getWireframeAttribute:a}}function uE(n,t,e){let i;function A(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,S){n.drawElements(i,S,s,u*o),e.update(S,i,1)}function c(u,S,k){k!==0&&(n.drawElementsInstanced(i,S,s,u*o,k),e.update(S,i,k))}function a(u,S,k){if(k===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,s,u,0,k);let f=0;for(let h=0;h<k;h++)f+=S[h];e.update(f,i,1)}function p(u,S,k,d){if(k===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<u.length;h++)c(u[h]/o,S[h],d[h]);else{f.multiDrawElementsInstancedWEBGL(i,S,0,s,u,0,d,0,k);let h=0;for(let m=0;m<k;m++)h+=S[m]*d[m];e.update(h,i,1)}}this.setMode=A,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=a,this.renderMultiDrawInstances=p}function hE(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=r*(s/3);break;case n.LINES:e.lines+=r*(s/2);break;case n.LINE_STRIP:e.lines+=r*(s-1);break;case n.LINE_LOOP:e.lines+=r*s;break;case n.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function A(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:A,update:i}}function dE(n,t,e){const i=new WeakMap,A=new Je;function s(o,r,l){const c=o.morphTargetInfluences,a=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,p=a!==void 0?a.length:0;let u=i.get(r);if(u===void 0||u.count!==p){let q=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",q)};u!==void 0&&u.texture.dispose();const S=r.morphAttributes.position!==void 0,k=r.morphAttributes.normal!==void 0,d=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],h=r.morphAttributes.normal||[],m=r.morphAttributes.color||[];let E=0;S===!0&&(E=1),k===!0&&(E=2),d===!0&&(E=3);let J=r.attributes.position.count*E,y=1;J>t.maxTextureSize&&(y=Math.ceil(J/t.maxTextureSize),J=t.maxTextureSize);const I=new Float32Array(J*y*4*p),R=new Mp(I,J,y,p);R.type=Wn,R.needsUpdate=!0;const T=E*4;for(let x=0;x<p;x++){const g=f[x],V=h[x],M=m[x],b=J*y*4*x;for(let j=0;j<g.count;j++){const O=j*T;S===!0&&(A.fromBufferAttribute(g,j),I[b+O+0]=A.x,I[b+O+1]=A.y,I[b+O+2]=A.z,I[b+O+3]=0),k===!0&&(A.fromBufferAttribute(V,j),I[b+O+4]=A.x,I[b+O+5]=A.y,I[b+O+6]=A.z,I[b+O+7]=0),d===!0&&(A.fromBufferAttribute(M,j),I[b+O+8]=A.x,I[b+O+9]=A.y,I[b+O+10]=A.z,I[b+O+11]=M.itemSize===4?A.w:1)}}u={count:p,texture:R,size:new Kt(J,y)},i.set(r,u),r.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let S=0;for(let d=0;d<c.length;d++)S+=c[d];const k=r.morphTargetsRelative?1:1-S;l.getUniforms().setValue(n,"morphTargetBaseInfluence",k),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function kE(n,t,e,i){let A=new WeakMap;function s(l){const c=i.render.frame,a=l.geometry,p=t.get(l,a);if(A.get(p)!==c&&(t.update(p),A.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),A.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),A.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;A.get(u)!==c&&(u.update(),A.set(u,c))}return p}function o(){A=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Uh=new kn,bh=new ec(1,1),jh=new Mp,Ch=new bl,Oh=new zp,Gh=[],Wh=[],wh=new Float32Array(16),Kh=new Float32Array(9),Ph=new Float32Array(4);function Co(n,t,e){const i=n[0];if(i<=0||i>0)return n;const A=t*e;let s=Gh[A];if(s===void 0&&(s=new Float32Array(A),Gh[A]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,n[o].toArray(s,r)}return s}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uc(n,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function JE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function EE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function mE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function yE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;Ph.set(i),n.uniformMatrix2fv(this.addr,!1,Ph),an(e,i)}}function IE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),an(e,i)}}function RE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;wh.set(i),n.uniformMatrix4fv(this.addr,!1,wh),an(e,i)}}function xE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function TE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function gE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function VE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ME(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function UE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function bE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function jE(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A);let s;this.type===n.SAMPLER_2D_SHADOW?(bh.compareFunction=yp,s=bh):s=Uh,e.setTexture2D(t||s,A)}function CE(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTexture3D(t||Ch,A)}function OE(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTextureCube(t||Oh,A)}function GE(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTexture2DArray(t||jh,A)}function WE(n){switch(n){case 5126:return fE;case 35664:return JE;case 35665:return EE;case 35666:return mE;case 35674:return yE;case 35675:return IE;case 35676:return RE;case 5124:case 35670:return xE;case 35667:case 35671:return qE;case 35668:case 35672:return TE;case 35669:case 35673:return gE;case 5125:return VE;case 36294:return ME;case 36295:return UE;case 36296:return bE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return CE;case 35680:case 36300:case 36308:case 36293:return OE;case 36289:case 36303:case 36311:case 36292:return GE}}function wE(n,t){n.uniform1fv(this.addr,t)}function KE(n,t){const e=Co(t,this.size,2);n.uniform2fv(this.addr,e)}function PE(n,t){const e=Co(t,this.size,3);n.uniform3fv(this.addr,e)}function QE(n,t){const e=Co(t,this.size,4);n.uniform4fv(this.addr,e)}function ZE(n,t){const e=Co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function HE(n,t){const e=Co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function NE(n,t){const e=Co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function BE(n,t){n.uniform1iv(this.addr,t)}function vE(n,t){n.uniform2iv(this.addr,t)}function LE(n,t){n.uniform3iv(this.addr,t)}function DE(n,t){n.uniform4iv(this.addr,t)}function YE(n,t){n.uniform1uiv(this.addr,t)}function FE(n,t){n.uniform2uiv(this.addr,t)}function zE(n,t){n.uniform3uiv(this.addr,t)}function XE(n,t){n.uniform4uiv(this.addr,t)}function _E(n,t,e){const i=this.cache,A=t.length,s=uc(e,A);rn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==A;++o)e.setTexture2D(t[o]||Uh,s[o])}function $E(n,t,e){const i=this.cache,A=t.length,s=uc(e,A);rn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==A;++o)e.setTexture3D(t[o]||Ch,s[o])}function tm(n,t,e){const i=this.cache,A=t.length,s=uc(e,A);rn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==A;++o)e.setTextureCube(t[o]||Oh,s[o])}function em(n,t,e){const i=this.cache,A=t.length,s=uc(e,A);rn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==A;++o)e.setTexture2DArray(t[o]||jh,s[o])}function nm(n){switch(n){case 5126:return wE;case 35664:return KE;case 35665:return PE;case 35666:return QE;case 35674:return ZE;case 35675:return HE;case 35676:return NE;case 5124:case 35670:return BE;case 35667:case 35671:return vE;case 35668:case 35672:return LE;case 35669:case 35673:return DE;case 5125:return YE;case 36294:return FE;case 36295:return zE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return em}}class im{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=WE(e.type)}}class Am{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nm(e.type)}}class sm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const A=this.seq;for(let s=0,o=A.length;s!==o;++s){const r=A[s];r.setValue(t,e[r.id],i)}}}const yS=/(\w+)(\])?(\[|\.)?/g;function Qh(n,t){n.seq.push(t),n.map[t.id]=t}function om(n,t,e){const i=n.name,A=i.length;for(yS.lastIndex=0;;){const s=yS.exec(i),o=yS.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===A){Qh(e,c===void 0?new im(r,n,t):new Am(r,n,t));break}else{let p=e.map[r];p===void 0&&(p=new sm(r),Qh(e,p)),e=p}}}class hc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let A=0;A<i;++A){const s=t.getActiveUniform(e,A),o=t.getUniformLocation(e,s.name);om(s,o,this)}}setValue(t,e,i,A){const s=this.map[e];s!==void 0&&s.setValue(t,i,A)}setOptional(t,e,i){const A=e[i];A!==void 0&&this.setValue(t,i,A)}static upload(t,e,i,A){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,A)}}static seqWithValue(t,e){const i=[];for(let A=0,s=t.length;A!==s;++A){const o=t[A];o.id in e&&i.push(o)}return i}}function Zh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const rm=37297;let am=0;function lm(n,t){const e=n.split(`
`),i=[],A=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=A;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Hh=new Ae;function cm(n){de._getMatrix(Hh,de.workingColorSpace,n);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Rr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+lm(n.getShaderSource(t),r)}else return s}function pm(n,t){const e=cm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sm(n,t){let e;switch(t){case ou:e="Linear";break;case ru:e="Reinhard";break;case au:e="Cineon";break;case lu:e="ACESFilmic";break;case pu:e="AgX";break;case Su:e="Neutral";break;case cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dc=new Z;function um(){de.getLuminanceCoefficients(dc);const n=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function dm(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function km(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let A=0;A<i;A++){const s=n.getActiveAttrib(t,A),o=s.name;let r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:r}}return e}function Nr(n){return n!==""}function Bh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function IS(n){return n.replace(fm,Em)}const Jm=new Map;function Em(n,t){let e=oe[t];if(e===void 0){const i=Jm.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return IS(e)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(n){return n.replace(mm,ym)}function ym(n,t,e,i){let A="";for(let s=parseInt(t);s<parseInt(e);s++)A+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return A}function Dh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Im(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===P1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function Rm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xs:case qs:t="ENVMAP_TYPE_CUBE";break;case dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xm(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qs:t="ENVMAP_MODE_REFRACTION";break}return t}function qm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ba:t="ENVMAP_BLENDING_MULTIPLY";break;case Au:t="ENVMAP_BLENDING_MIX";break;case su:t="ENVMAP_BLENDING_ADD";break}return t}function Tm(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function gm(n,t,e,i){const A=n.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Im(e),c=Rm(e),a=xm(e),p=qm(e),u=Tm(e),S=hm(e),k=dm(s),d=A.createProgram();let f,h,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k].filter(Nr).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k].filter(Nr).join(`
`),h.length>0&&(h+=`
`)):(f=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),h=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+a:"",e.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kA?"#define TONE_MAPPING":"",e.toneMapping!==kA?oe.tonemapping_pars_fragment:"",e.toneMapping!==kA?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=IS(o),o=Bh(o,e),o=vh(o,e),r=IS(r),r=Bh(r,e),r=vh(r,e),o=Lh(o),r=Lh(r),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=m+f+o,J=m+h+r,y=Zh(A,A.VERTEX_SHADER,E),I=Zh(A,A.FRAGMENT_SHADER,J);A.attachShader(d,y),A.attachShader(d,I),e.index0AttributeName!==void 0?A.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&A.bindAttribLocation(d,0,"position"),A.linkProgram(d);function R(g){if(n.debug.checkShaderErrors){const V=A.getProgramInfoLog(d)||"",M=A.getShaderInfoLog(y)||"",b=A.getShaderInfoLog(I)||"",j=V.trim(),O=M.trim(),K=b.trim();let w=!0,N=!0;if(A.getProgramParameter(d,A.LINK_STATUS)===!1)if(w=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(A,d,y,I);else{const X=Nh(A,y,"vertex"),D=Nh(A,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+A.getError()+" - VALIDATE_STATUS "+A.getProgramParameter(d,A.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+j+`
`+X+`
`+D)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(O===""||K==="")&&(N=!1);N&&(g.diagnostics={runnable:w,programLog:j,vertexShader:{log:O,prefix:f},fragmentShader:{log:K,prefix:h}})}A.deleteShader(y),A.deleteShader(I),T=new hc(A,d),q=km(A,d)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let q;this.getAttributes=function(){return q===void 0&&R(this),q};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=A.getProgramParameter(d,rm)),x},this.destroy=function(){i.releaseStatesOfProgram(this),A.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=am++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=I,this}let Vm=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,A=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(A)===!1&&(o.add(A),A.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Um(t),e.set(t,i)),i}}class Um{constructor(t){this.id=Vm++,this.code=t,this.usedTimes=0}}function bm(n,t,e,i,A,s,o){const r=new Gp,l=new Mm,c=new Set,a=[],p=A.logarithmicDepthBuffer,u=A.vertexTextures;let S=A.precision;const k={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(q){return c.add(q),q===0?"uv":`uv${q}`}function f(q,x,g,V,M){const b=V.fog,j=M.geometry,O=q.isMeshStandardMaterial?V.environment:null,K=(q.isMeshStandardMaterial?e:t).get(q.envMap||O),w=K&&K.mapping===dr?K.image.height:null,N=k[q.type];q.precision!==null&&(S=A.getMaxPrecision(q.precision),S!==q.precision&&console.warn("THREE.WebGLProgram.getParameters:",q.precision,"not supported, using",S,"instead."));const X=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,D=X!==void 0?X.length:0;let st=0;j.morphAttributes.position!==void 0&&(st=1),j.morphAttributes.normal!==void 0&&(st=2),j.morphAttributes.color!==void 0&&(st=3);let St,nt,at,v;if(N){const ye=Ci[N];St=ye.vertexShader,nt=ye.fragmentShader}else St=q.vertexShader,nt=q.fragmentShader,l.update(q),at=l.getVertexShaderID(q),v=l.getFragmentShaderID(q);const $=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),kt=M.isInstancedMesh===!0,Y=M.isBatchedMesh===!0,ot=!!q.map,Gt=!!q.matcap,G=!!K,bt=!!q.aoMap,dt=!!q.lightMap,ft=!!q.bumpMap,ht=!!q.normalMap,Ft=!!q.displacementMap,xt=!!q.emissiveMap,jt=!!q.metalnessMap,ue=!!q.roughnessMap,ke=q.anisotropy>0,W=q.clearcoat>0,U=q.dispersion>0,z=q.iridescence>0,it=q.sheen>0,Q=q.transmission>0,P=ke&&!!q.anisotropyMap,mt=W&&!!q.clearcoatMap,ct=W&&!!q.clearcoatNormalMap,Rt=W&&!!q.clearcoatRoughnessMap,gt=z&&!!q.iridescenceMap,pt=z&&!!q.iridescenceThicknessMap,Ut=it&&!!q.sheenColorMap,_t=it&&!!q.sheenRoughnessMap,Nt=!!q.specularMap,Vt=!!q.specularColorMap,re=!!q.specularIntensityMap,B=Q&&!!q.transmissionMap,It=Q&&!!q.thicknessMap,qt=!!q.gradientMap,Wt=!!q.alphaMap,Jt=q.alphaTest>0,lt=!!q.alphaHash,Zt=!!q.extensions;let ie=kA;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Ce={shaderID:N,shaderType:q.type,shaderName:q.name,vertexShader:St,fragmentShader:nt,defines:q.defines,customVertexShaderID:at,customFragmentShaderID:v,isRawShaderMaterial:q.isRawShaderMaterial===!0,glslVersion:q.glslVersion,precision:S,batching:Y,batchingColor:Y&&M._colorsTexture!==null,instancing:kt,instancingColor:kt&&M.instanceColor!==null,instancingMorph:kt&&M.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:NA,alphaToCoverage:!!q.alphaToCoverage,map:ot,matcap:Gt,envMap:G,envMapMode:G&&K.mapping,envMapCubeUVHeight:w,aoMap:bt,lightMap:dt,bumpMap:ft,normalMap:ht,displacementMap:u&&Ft,emissiveMap:xt,normalMapObjectSpace:ht&&q.normalMapType===ku,normalMapTangentSpace:ht&&q.normalMapType===Vl,metalnessMap:jt,roughnessMap:ue,anisotropy:ke,anisotropyMap:P,clearcoat:W,clearcoatMap:mt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:U,iridescence:z,iridescenceMap:gt,iridescenceThicknessMap:pt,sheen:it,sheenColorMap:Ut,sheenRoughnessMap:_t,specularMap:Nt,specularColorMap:Vt,specularIntensityMap:re,transmission:Q,transmissionMap:B,thicknessMap:It,gradientMap:qt,opaque:q.transparent===!1&&q.blending===Is&&q.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Jt,alphaHash:lt,combine:q.combine,mapUv:ot&&d(q.map.channel),aoMapUv:bt&&d(q.aoMap.channel),lightMapUv:dt&&d(q.lightMap.channel),bumpMapUv:ft&&d(q.bumpMap.channel),normalMapUv:ht&&d(q.normalMap.channel),displacementMapUv:Ft&&d(q.displacementMap.channel),emissiveMapUv:xt&&d(q.emissiveMap.channel),metalnessMapUv:jt&&d(q.metalnessMap.channel),roughnessMapUv:ue&&d(q.roughnessMap.channel),anisotropyMapUv:P&&d(q.anisotropyMap.channel),clearcoatMapUv:mt&&d(q.clearcoatMap.channel),clearcoatNormalMapUv:ct&&d(q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&d(q.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&d(q.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(q.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(q.sheenColorMap.channel),sheenRoughnessMapUv:_t&&d(q.sheenRoughnessMap.channel),specularMapUv:Nt&&d(q.specularMap.channel),specularColorMapUv:Vt&&d(q.specularColorMap.channel),specularIntensityMapUv:re&&d(q.specularIntensityMap.channel),transmissionMapUv:B&&d(q.transmissionMap.channel),thicknessMapUv:It&&d(q.thicknessMap.channel),alphaMapUv:Wt&&d(q.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ht||ke),vertexColors:q.vertexColors,vertexAlphas:q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!j.attributes.uv&&(ot||Wt),fog:!!b,useFog:q.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:q.flatShading===!0&&q.wireframe===!1,sizeAttenuation:q.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ut,skinning:M.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:st,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:q.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ot&&q.map.isVideoTexture===!0&&de.getTransfer(q.map.colorSpace)===Ie,decodeVideoTextureEmissive:xt&&q.emissiveMap.isVideoTexture===!0&&de.getTransfer(q.emissiveMap.colorSpace)===Ie,premultipliedAlpha:q.premultipliedAlpha,doubleSided:q.side===ce,flipSided:q.side===Gn,useDepthPacking:q.depthPacking>=0,depthPacking:q.depthPacking||0,index0AttributeName:q.index0AttributeName,extensionClipCullDistance:Zt&&q.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&q.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:q.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function h(q){const x=[];if(q.shaderID?x.push(q.shaderID):(x.push(q.customVertexShaderID),x.push(q.customFragmentShaderID)),q.defines!==void 0)for(const g in q.defines)x.push(g),x.push(q.defines[g]);return q.isRawShaderMaterial===!1&&(m(x,q),E(x,q),x.push(n.outputColorSpace)),x.push(q.customProgramCacheKey),x.join()}function m(q,x){q.push(x.precision),q.push(x.outputColorSpace),q.push(x.envMapMode),q.push(x.envMapCubeUVHeight),q.push(x.mapUv),q.push(x.alphaMapUv),q.push(x.lightMapUv),q.push(x.aoMapUv),q.push(x.bumpMapUv),q.push(x.normalMapUv),q.push(x.displacementMapUv),q.push(x.emissiveMapUv),q.push(x.metalnessMapUv),q.push(x.roughnessMapUv),q.push(x.anisotropyMapUv),q.push(x.clearcoatMapUv),q.push(x.clearcoatNormalMapUv),q.push(x.clearcoatRoughnessMapUv),q.push(x.iridescenceMapUv),q.push(x.iridescenceThicknessMapUv),q.push(x.sheenColorMapUv),q.push(x.sheenRoughnessMapUv),q.push(x.specularMapUv),q.push(x.specularColorMapUv),q.push(x.specularIntensityMapUv),q.push(x.transmissionMapUv),q.push(x.thicknessMapUv),q.push(x.combine),q.push(x.fogExp2),q.push(x.sizeAttenuation),q.push(x.morphTargetsCount),q.push(x.morphAttributeCount),q.push(x.numDirLights),q.push(x.numPointLights),q.push(x.numSpotLights),q.push(x.numSpotLightMaps),q.push(x.numHemiLights),q.push(x.numRectAreaLights),q.push(x.numDirLightShadows),q.push(x.numPointLightShadows),q.push(x.numSpotLightShadows),q.push(x.numSpotLightShadowsWithMaps),q.push(x.numLightProbes),q.push(x.shadowMapType),q.push(x.toneMapping),q.push(x.numClippingPlanes),q.push(x.numClipIntersection),q.push(x.depthPacking)}function E(q,x){r.disableAll(),x.supportsVertexTextures&&r.enable(0),x.instancing&&r.enable(1),x.instancingColor&&r.enable(2),x.instancingMorph&&r.enable(3),x.matcap&&r.enable(4),x.envMap&&r.enable(5),x.normalMapObjectSpace&&r.enable(6),x.normalMapTangentSpace&&r.enable(7),x.clearcoat&&r.enable(8),x.iridescence&&r.enable(9),x.alphaTest&&r.enable(10),x.vertexColors&&r.enable(11),x.vertexAlphas&&r.enable(12),x.vertexUv1s&&r.enable(13),x.vertexUv2s&&r.enable(14),x.vertexUv3s&&r.enable(15),x.vertexTangents&&r.enable(16),x.anisotropy&&r.enable(17),x.alphaHash&&r.enable(18),x.batching&&r.enable(19),x.dispersion&&r.enable(20),x.batchingColor&&r.enable(21),x.gradientMap&&r.enable(22),q.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),q.push(r.mask)}function J(q){const x=k[q.type];let g;if(x){const V=Ci[x];g=Lu.clone(V.uniforms)}else g=q.uniforms;return g}function y(q,x){let g;for(let V=0,M=a.length;V<M;V++){const b=a[V];if(b.cacheKey===x){g=b,++g.usedTimes;break}}return g===void 0&&(g=new gm(n,x,q,s),a.push(g)),g}function I(q){if(--q.usedTimes===0){const x=a.indexOf(q);a[x]=a[a.length-1],a.pop(),q.destroy()}}function R(q){l.remove(q)}function T(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:J,acquireProgram:y,releaseProgram:I,releaseShaderCache:R,programs:a,dispose:T}}function jm(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function A(o,r,l){n.get(o)[r]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:A,dispose:s}}function Cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Yh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fh(){const n=[];let t=0;const e=[],i=[],A=[];function s(){t=0,e.length=0,i.length=0,A.length=0}function o(p,u,S,k,d,f){let h=n[t];return h===void 0?(h={id:p.id,object:p,geometry:u,material:S,groupOrder:k,renderOrder:p.renderOrder,z:d,group:f},n[t]=h):(h.id=p.id,h.object=p,h.geometry=u,h.material=S,h.groupOrder=k,h.renderOrder=p.renderOrder,h.z=d,h.group=f),t++,h}function r(p,u,S,k,d,f){const h=o(p,u,S,k,d,f);S.transmission>0?i.push(h):S.transparent===!0?A.push(h):e.push(h)}function l(p,u,S,k,d,f){const h=o(p,u,S,k,d,f);S.transmission>0?i.unshift(h):S.transparent===!0?A.unshift(h):e.unshift(h)}function c(p,u){e.length>1&&e.sort(p||Cm),i.length>1&&i.sort(u||Yh),A.length>1&&A.sort(u||Yh)}function a(){for(let p=t,u=n.length;p<u;p++){const S=n[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:i,transparent:A,init:s,push:r,unshift:l,finish:a,sort:c}}function Om(){let n=new WeakMap;function t(i,A){const s=n.get(i);let o;return s===void 0?(o=new Fh,n.set(i,[o])):A>=s.length?(o=new Fh,s.push(o)):o=s[A],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gm(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new wt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[t.id]=e,e}}}function Wm(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let wm=0;function Km(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Pm(n){const t=new Gm,e=Wm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const A=new Z,s=new te,o=new te;function r(c){let a=0,p=0,u=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let S=0,k=0,d=0,f=0,h=0,m=0,E=0,J=0,y=0,I=0,R=0;c.sort(Km);for(let q=0,x=c.length;q<x;q++){const g=c[q],V=g.color,M=g.intensity,b=g.distance,j=g.shadow&&g.shadow.map?g.shadow.map.texture:null;if(g.isAmbientLight)a+=V.r*M,p+=V.g*M,u+=V.b*M;else if(g.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(g.sh.coefficients[O],M);R++}else if(g.isDirectionalLight){const O=t.get(g);if(O.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const K=g.shadow,w=e.get(g);w.shadowIntensity=K.intensity,w.shadowBias=K.bias,w.shadowNormalBias=K.normalBias,w.shadowRadius=K.radius,w.shadowMapSize=K.mapSize,i.directionalShadow[S]=w,i.directionalShadowMap[S]=j,i.directionalShadowMatrix[S]=g.shadow.matrix,m++}i.directional[S]=O,S++}else if(g.isSpotLight){const O=t.get(g);O.position.setFromMatrixPosition(g.matrixWorld),O.color.copy(V).multiplyScalar(M),O.distance=b,O.coneCos=Math.cos(g.angle),O.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),O.decay=g.decay,i.spot[d]=O;const K=g.shadow;if(g.map&&(i.spotLightMap[y]=g.map,y++,K.updateMatrices(g),g.castShadow&&I++),i.spotLightMatrix[d]=K.matrix,g.castShadow){const w=e.get(g);w.shadowIntensity=K.intensity,w.shadowBias=K.bias,w.shadowNormalBias=K.normalBias,w.shadowRadius=K.radius,w.shadowMapSize=K.mapSize,i.spotShadow[d]=w,i.spotShadowMap[d]=j,J++}d++}else if(g.isRectAreaLight){const O=t.get(g);O.color.copy(V).multiplyScalar(M),O.halfWidth.set(g.width*.5,0,0),O.halfHeight.set(0,g.height*.5,0),i.rectArea[f]=O,f++}else if(g.isPointLight){const O=t.get(g);if(O.color.copy(g.color).multiplyScalar(g.intensity),O.distance=g.distance,O.decay=g.decay,g.castShadow){const K=g.shadow,w=e.get(g);w.shadowIntensity=K.intensity,w.shadowBias=K.bias,w.shadowNormalBias=K.normalBias,w.shadowRadius=K.radius,w.shadowMapSize=K.mapSize,w.shadowCameraNear=K.camera.near,w.shadowCameraFar=K.camera.far,i.pointShadow[k]=w,i.pointShadowMap[k]=j,i.pointShadowMatrix[k]=g.shadow.matrix,E++}i.point[k]=O,k++}else if(g.isHemisphereLight){const O=t.get(g);O.skyColor.copy(g.color).multiplyScalar(M),O.groundColor.copy(g.groundColor).multiplyScalar(M),i.hemi[h]=O,h++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=p,i.ambient[2]=u;const T=i.hash;(T.directionalLength!==S||T.pointLength!==k||T.spotLength!==d||T.rectAreaLength!==f||T.hemiLength!==h||T.numDirectionalShadows!==m||T.numPointShadows!==E||T.numSpotShadows!==J||T.numSpotMaps!==y||T.numLightProbes!==R)&&(i.directional.length=S,i.spot.length=d,i.rectArea.length=f,i.point.length=k,i.hemi.length=h,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=J,i.spotShadowMap.length=J,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=J+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,T.directionalLength=S,T.pointLength=k,T.spotLength=d,T.rectAreaLength=f,T.hemiLength=h,T.numDirectionalShadows=m,T.numPointShadows=E,T.numSpotShadows=J,T.numSpotMaps=y,T.numLightProbes=R,i.version=wm++)}function l(c,a){let p=0,u=0,S=0,k=0,d=0;const f=a.matrixWorldInverse;for(let h=0,m=c.length;h<m;h++){const E=c[h];if(E.isDirectionalLight){const J=i.directional[p];J.direction.setFromMatrixPosition(E.matrixWorld),A.setFromMatrixPosition(E.target.matrixWorld),J.direction.sub(A),J.direction.transformDirection(f),p++}else if(E.isSpotLight){const J=i.spot[S];J.position.setFromMatrixPosition(E.matrixWorld),J.position.applyMatrix4(f),J.direction.setFromMatrixPosition(E.matrixWorld),A.setFromMatrixPosition(E.target.matrixWorld),J.direction.sub(A),J.direction.transformDirection(f),S++}else if(E.isRectAreaLight){const J=i.rectArea[k];J.position.setFromMatrixPosition(E.matrixWorld),J.position.applyMatrix4(f),o.identity(),s.copy(E.matrixWorld),s.premultiply(f),o.extractRotation(s),J.halfWidth.set(E.width*.5,0,0),J.halfHeight.set(0,E.height*.5,0),J.halfWidth.applyMatrix4(o),J.halfHeight.applyMatrix4(o),k++}else if(E.isPointLight){const J=i.point[u];J.position.setFromMatrixPosition(E.matrixWorld),J.position.applyMatrix4(f),u++}else if(E.isHemisphereLight){const J=i.hemi[d];J.direction.setFromMatrixPosition(E.matrixWorld),J.direction.transformDirection(f),d++}}}return{setup:r,setupView:l,state:i}}function zh(n){const t=new Pm(n),e=[],i=[];function A(a){c.camera=a,e.length=0,i.length=0}function s(a){e.push(a)}function o(a){i.push(a)}function r(){t.setup(e)}function l(a){t.setupView(e,a)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:A,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Qm(n){let t=new WeakMap;function e(A,s=0){const o=t.get(A);let r;return o===void 0?(r=new zh(n),t.set(A,[r])):s>=o.length?(r=new zh(n),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hm=`uniform sampler2D shadow_pass;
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
}`;function Nm(n,t,e){let i=new wr;const A=new Kt,s=new Kt,o=new Je,r=new aS({depthPacking:Ep}),l=new Sh,c={},a=e.maxTextureSize,p={[Yi]:Gn,[Gn]:Yi,[ce]:ce},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Zm,fragmentShader:Hm}),S=u.clone();S.defines.HORIZONTAL_PASS=1;const k=new Ee;k.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const d=new me(k,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let h=this.type;this.render=function(I,R,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||I.length===0)return;const q=n.getRenderTarget(),x=n.getActiveCubeFace(),g=n.getActiveMipmapLevel(),V=n.state;V.setBlending(qi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const M=h!==Di&&this.type===Di,b=h===Di&&this.type!==Di;for(let j=0,O=I.length;j<O;j++){const K=I[j],w=K.shadow;if(w===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;A.copy(w.mapSize);const N=w.getFrameExtents();if(A.multiply(N),s.copy(w.mapSize),(A.x>a||A.y>a)&&(A.x>a&&(s.x=Math.floor(a/N.x),A.x=s.x*N.x,w.mapSize.x=s.x),A.y>a&&(s.y=Math.floor(a/N.y),A.y=s.y*N.y,w.mapSize.y=s.y)),w.map===null||M===!0||b===!0){const D=this.type!==Di?{minFilter:We,magFilter:We}:{};w.map!==null&&w.map.dispose(),w.map=new Xn(A.x,A.y,D),w.map.texture.name=K.name+".shadowMap",w.camera.updateProjectionMatrix()}n.setRenderTarget(w.map),n.clear();const X=w.getViewportCount();for(let D=0;D<X;D++){const st=w.getViewport(D);o.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),V.viewport(o),w.updateMatrices(K,D),i=w.getFrustum(),J(R,T,w.camera,K,this.type)}w.isPointLightShadow!==!0&&this.type===Di&&m(w,T),w.needsUpdate=!1}h=this.type,f.needsUpdate=!1,n.setRenderTarget(q,x,g)};function m(I,R){const T=t.update(d);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Xn(A.x,A.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(R,null,T,u,d,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(R,null,T,S,d,null)}function E(I,R,T,q){let x=null;const g=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(g!==void 0)x=g;else if(x=T.isPointLight===!0?l:r,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const V=x.uuid,M=R.uuid;let b=c[V];b===void 0&&(b={},c[V]=b);let j=b[M];j===void 0&&(j=x.clone(),b[M]=j,R.addEventListener("dispose",y)),x=j}if(x.visible=R.visible,x.wireframe=R.wireframe,q===Di?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:p[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const V=n.properties.get(x);V.light=T}return x}function J(I,R,T,q,x){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&x===Di)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);const M=t.update(I),b=I.material;if(Array.isArray(b)){const j=M.groups;for(let O=0,K=j.length;O<K;O++){const w=j[O],N=b[w.materialIndex];if(N&&N.visible){const X=E(I,N,q,x);I.onBeforeShadow(n,I,R,T,M,X,w),n.renderBufferDirect(T,null,M,X,I,w),I.onAfterShadow(n,I,R,T,M,X,w)}}}else if(b.visible){const j=E(I,b,q,x);I.onBeforeShadow(n,I,R,T,M,j,null),n.renderBufferDirect(T,null,M,j,I,null),I.onAfterShadow(n,I,R,T,M,j,null)}}const V=I.children;for(let M=0,b=V.length;M<b;M++)J(V[M],R,T,q,x)}function y(I){I.target.removeEventListener("dispose",y);for(const T in c){const q=c[T],x=I.target.uuid;x in q&&(q[x].dispose(),delete q[x])}}}const Bm={[wa]:Ka,[Pa]:Ha,[Qa]:Na,[Rs]:Za,[Ka]:wa,[Ha]:Pa,[Na]:Qa,[Za]:Rs};function vm(n,t){function e(){let B=!1;const It=new Je;let qt=null;const Wt=new Je(0,0,0,0);return{setMask:function(Jt){qt!==Jt&&!B&&(n.colorMask(Jt,Jt,Jt,Jt),qt=Jt)},setLocked:function(Jt){B=Jt},setClear:function(Jt,lt,Zt,ie,Ce){Ce===!0&&(Jt*=ie,lt*=ie,Zt*=ie),It.set(Jt,lt,Zt,ie),Wt.equals(It)===!1&&(n.clearColor(Jt,lt,Zt,ie),Wt.copy(It))},reset:function(){B=!1,qt=null,Wt.set(-1,0,0,0)}}}function i(){let B=!1,It=!1,qt=null,Wt=null,Jt=null;return{setReversed:function(lt){if(It!==lt){const Zt=t.get("EXT_clip_control");lt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),It=lt;const ie=Jt;Jt=null,this.setClear(ie)}},getReversed:function(){return It},setTest:function(lt){lt?$(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(lt){qt!==lt&&!B&&(n.depthMask(lt),qt=lt)},setFunc:function(lt){if(It&&(lt=Bm[lt]),Wt!==lt){switch(lt){case wa:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Wt=lt}},setLocked:function(lt){B=lt},setClear:function(lt){Jt!==lt&&(It&&(lt=1-lt),n.clearDepth(lt),Jt=lt)},reset:function(){B=!1,qt=null,Wt=null,Jt=null,It=!1}}}function A(){let B=!1,It=null,qt=null,Wt=null,Jt=null,lt=null,Zt=null,ie=null,Ce=null;return{setTest:function(ye){B||(ye?$(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(ye){It!==ye&&!B&&(n.stencilMask(ye),It=ye)},setFunc:function(ye,PA,dA){(qt!==ye||Wt!==PA||Jt!==dA)&&(n.stencilFunc(ye,PA,dA),qt=ye,Wt=PA,Jt=dA)},setOp:function(ye,PA,dA){(lt!==ye||Zt!==PA||ie!==dA)&&(n.stencilOp(ye,PA,dA),lt=ye,Zt=PA,ie=dA)},setLocked:function(ye){B=ye},setClear:function(ye){Ce!==ye&&(n.clearStencil(ye),Ce=ye)},reset:function(){B=!1,It=null,qt=null,Wt=null,Jt=null,lt=null,Zt=null,ie=null,Ce=null}}}const s=new e,o=new i,r=new A,l=new WeakMap,c=new WeakMap;let a={},p={},u=new WeakMap,S=[],k=null,d=!1,f=null,h=null,m=null,E=null,J=null,y=null,I=null,R=new wt(0,0,0),T=0,q=!1,x=null,g=null,V=null,M=null,b=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,K=0;const w=n.getParameter(n.VERSION);w.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(w)[1]),O=K>=1):w.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),O=K>=2);let N=null,X={};const D=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),St=new Je().fromArray(D),nt=new Je().fromArray(st);function at(B,It,qt,Wt){const Jt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(B,lt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<qt;Zt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,Wt,0,n.RGBA,n.UNSIGNED_BYTE,Jt):n.texImage2D(It+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Jt);return lt}const v={};v[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),v[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),v[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),v[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),$(n.DEPTH_TEST),o.setFunc(Rs),ft(!1),ht(lp),$(n.CULL_FACE),bt(qi);function $(B){a[B]!==!0&&(n.enable(B),a[B]=!0)}function ut(B){a[B]!==!1&&(n.disable(B),a[B]=!1)}function kt(B,It){return p[B]!==It?(n.bindFramebuffer(B,It),p[B]=It,B===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=It),B===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=It),!0):!1}function Y(B,It){let qt=S,Wt=!1;if(B){qt=u.get(It),qt===void 0&&(qt=[],u.set(It,qt));const Jt=B.textures;if(qt.length!==Jt.length||qt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Zt=Jt.length;lt<Zt;lt++)qt[lt]=n.COLOR_ATTACHMENT0+lt;qt.length=Jt.length,Wt=!0}}else qt[0]!==n.BACK&&(qt[0]=n.BACK,Wt=!0);Wt&&n.drawBuffers(qt)}function ot(B){return k!==B?(n.useProgram(B),k=B,!0):!1}const Gt={[ZA]:n.FUNC_ADD,[Z1]:n.FUNC_SUBTRACT,[H1]:n.FUNC_REVERSE_SUBTRACT};Gt[N1]=n.MIN,Gt[B1]=n.MAX;const G={[v1]:n.ZERO,[L1]:n.ONE,[D1]:n.SRC_COLOR,[Ga]:n.SRC_ALPHA,[$1]:n.SRC_ALPHA_SATURATE,[X1]:n.DST_COLOR,[F1]:n.DST_ALPHA,[Y1]:n.ONE_MINUS_SRC_COLOR,[Wa]:n.ONE_MINUS_SRC_ALPHA,[_1]:n.ONE_MINUS_DST_COLOR,[z1]:n.ONE_MINUS_DST_ALPHA,[tu]:n.CONSTANT_COLOR,[eu]:n.ONE_MINUS_CONSTANT_COLOR,[nu]:n.CONSTANT_ALPHA,[iu]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(B,It,qt,Wt,Jt,lt,Zt,ie,Ce,ye){if(B===qi){d===!0&&(ut(n.BLEND),d=!1);return}if(d===!1&&($(n.BLEND),d=!0),B!==Q1){if(B!==f||ye!==q){if((h!==ZA||J!==ZA)&&(n.blendEquation(n.FUNC_ADD),h=ZA,J=ZA),ye)switch(B){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case QA:n.blendFunc(n.ONE,n.ONE);break;case cp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case QA:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cp:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pp:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}m=null,E=null,y=null,I=null,R.set(0,0,0),T=0,f=B,q=ye}return}Jt=Jt||It,lt=lt||qt,Zt=Zt||Wt,(It!==h||Jt!==J)&&(n.blendEquationSeparate(Gt[It],Gt[Jt]),h=It,J=Jt),(qt!==m||Wt!==E||lt!==y||Zt!==I)&&(n.blendFuncSeparate(G[qt],G[Wt],G[lt],G[Zt]),m=qt,E=Wt,y=lt,I=Zt),(ie.equals(R)===!1||Ce!==T)&&(n.blendColor(ie.r,ie.g,ie.b,Ce),R.copy(ie),T=Ce),f=B,q=!1}function dt(B,It){B.side===ce?ut(n.CULL_FACE):$(n.CULL_FACE);let qt=B.side===Gn;It&&(qt=!qt),ft(qt),B.blending===Is&&B.transparent===!1?bt(qi):bt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const Wt=B.stencilWrite;r.setTest(Wt),Wt&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){x!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),x=B)}function ht(B){B!==w1?($(n.CULL_FACE),B!==g&&(B===lp?n.cullFace(n.BACK):B===K1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),g=B}function Ft(B){B!==V&&(O&&n.lineWidth(B),V=B)}function xt(B,It,qt){B?($(n.POLYGON_OFFSET_FILL),(M!==It||b!==qt)&&(n.polygonOffset(It,qt),M=It,b=qt)):ut(n.POLYGON_OFFSET_FILL)}function jt(B){B?$(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function ue(B){B===void 0&&(B=n.TEXTURE0+j-1),N!==B&&(n.activeTexture(B),N=B)}function ke(B,It,qt){qt===void 0&&(N===null?qt=n.TEXTURE0+j-1:qt=N);let Wt=X[qt];Wt===void 0&&(Wt={type:void 0,texture:void 0},X[qt]=Wt),(Wt.type!==B||Wt.texture!==It)&&(N!==qt&&(n.activeTexture(qt),N=qt),n.bindTexture(B,It||v[B]),Wt.type=B,Wt.texture=It)}function W(){const B=X[N];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function U(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function P(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(B){St.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),St.copy(B))}function _t(B){nt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function Nt(B,It){let qt=c.get(It);qt===void 0&&(qt=new WeakMap,c.set(It,qt));let Wt=qt.get(B);Wt===void 0&&(Wt=n.getUniformBlockIndex(It,B.name),qt.set(B,Wt))}function Vt(B,It){const Wt=c.get(It).get(B);l.get(It)!==Wt&&(n.uniformBlockBinding(It,Wt,B.__bindingPointIndex),l.set(It,Wt))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},N=null,X={},p={},u=new WeakMap,S=[],k=null,d=!1,f=null,h=null,m=null,E=null,J=null,y=null,I=null,R=new wt(0,0,0),T=0,q=!1,x=null,g=null,V=null,M=null,b=null,St.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:$,disable:ut,bindFramebuffer:kt,drawBuffers:Y,useProgram:ot,setBlending:bt,setMaterial:dt,setFlipSided:ft,setCullFace:ht,setLineWidth:Ft,setPolygonOffset:xt,setScissorTest:jt,activeTexture:ue,bindTexture:ke,unbindTexture:W,compressedTexImage2D:U,compressedTexImage3D:z,texImage2D:gt,texImage3D:pt,updateUBOMapping:Nt,uniformBlockBinding:Vt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:it,texSubImage3D:Q,compressedTexSubImage2D:P,compressedTexSubImage3D:mt,scissor:Ut,viewport:_t,reset:re}}function Lm(n,t,e,i,A,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,a=new WeakMap;let p;const u=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(W,U){return S?new OffscreenCanvas(W,U):Vr("canvas")}function d(W,U,z){let it=1;const Q=ke(W);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const P=Math.floor(it*Q.width),mt=Math.floor(it*Q.height);p===void 0&&(p=k(P,mt));const ct=U?k(P,mt):p;return ct.width=P,ct.height=mt,ct.getContext("2d").drawImage(W,0,0,P,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+P+"x"+mt+")."),ct}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),W;return W}function f(W){return W.generateMipmaps}function h(W){n.generateMipmap(W)}function m(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(W,U,z,it,Q=!1){if(W!==null){if(n[W]!==void 0)return n[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let P=U;if(U===n.RED&&(z===n.FLOAT&&(P=n.R32F),z===n.HALF_FLOAT&&(P=n.R16F),z===n.UNSIGNED_BYTE&&(P=n.R8)),U===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.R8UI),z===n.UNSIGNED_SHORT&&(P=n.R16UI),z===n.UNSIGNED_INT&&(P=n.R32UI),z===n.BYTE&&(P=n.R8I),z===n.SHORT&&(P=n.R16I),z===n.INT&&(P=n.R32I)),U===n.RG&&(z===n.FLOAT&&(P=n.RG32F),z===n.HALF_FLOAT&&(P=n.RG16F),z===n.UNSIGNED_BYTE&&(P=n.RG8)),U===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.RG8UI),z===n.UNSIGNED_SHORT&&(P=n.RG16UI),z===n.UNSIGNED_INT&&(P=n.RG32UI),z===n.BYTE&&(P=n.RG8I),z===n.SHORT&&(P=n.RG16I),z===n.INT&&(P=n.RG32I)),U===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.RGB8UI),z===n.UNSIGNED_SHORT&&(P=n.RGB16UI),z===n.UNSIGNED_INT&&(P=n.RGB32UI),z===n.BYTE&&(P=n.RGB8I),z===n.SHORT&&(P=n.RGB16I),z===n.INT&&(P=n.RGB32I)),U===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),z===n.UNSIGNED_INT&&(P=n.RGBA32UI),z===n.BYTE&&(P=n.RGBA8I),z===n.SHORT&&(P=n.RGBA16I),z===n.INT&&(P=n.RGBA32I)),U===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(P=n.R11F_G11F_B10F)),U===n.RGBA){const mt=Q?Rr:de.getTransfer(it);z===n.FLOAT&&(P=n.RGBA32F),z===n.HALF_FLOAT&&(P=n.RGBA16F),z===n.UNSIGNED_BYTE&&(P=mt===Ie?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return(P===n.R16F||P===n.R32F||P===n.RG16F||P===n.RG32F||P===n.RGBA16F||P===n.RGBA32F)&&t.get("EXT_color_buffer_float"),P}function J(W,U){let z;return W?U===null||U===fA||U===ao?z=n.DEPTH24_STENCIL8:U===Wn?z=n.DEPTH32F_STENCIL8:U===Ts&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===fA||U===ao?z=n.DEPTH_COMPONENT24:U===Wn?z=n.DEPTH_COMPONENT32F:U===Ts&&(z=n.DEPTH_COMPONENT16),z}function y(W,U){return f(W)===!0||W.isFramebufferTexture&&W.minFilter!==We&&W.minFilter!==In?Math.log2(Math.max(U.width,U.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?U.mipmaps.length:1}function I(W){const U=W.target;U.removeEventListener("dispose",I),T(U),U.isVideoTexture&&a.delete(U)}function R(W){const U=W.target;U.removeEventListener("dispose",R),x(U)}function T(W){const U=i.get(W);if(U.__webglInit===void 0)return;const z=W.source,it=u.get(z);if(it){const Q=it[U.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(W),Object.keys(it).length===0&&u.delete(z)}i.remove(W)}function q(W){const U=i.get(W);n.deleteTexture(U.__webglTexture);const z=W.source,it=u.get(z);delete it[U.__cacheKey],o.memory.textures--}function x(W){const U=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(U.__webglFramebuffer[it]))for(let Q=0;Q<U.__webglFramebuffer[it].length;Q++)n.deleteFramebuffer(U.__webglFramebuffer[it][Q]);else n.deleteFramebuffer(U.__webglFramebuffer[it]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[it])}else{if(Array.isArray(U.__webglFramebuffer))for(let it=0;it<U.__webglFramebuffer.length;it++)n.deleteFramebuffer(U.__webglFramebuffer[it]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let it=0;it<U.__webglColorRenderbuffer.length;it++)U.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[it]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}const z=W.textures;for(let it=0,Q=z.length;it<Q;it++){const P=i.get(z[it]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),o.memory.textures--),i.remove(z[it])}i.remove(W)}let g=0;function V(){g=0}function M(){const W=g;return W>=A.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+A.maxTextures),g+=1,W}function b(W){const U=[];return U.push(W.wrapS),U.push(W.wrapT),U.push(W.wrapR||0),U.push(W.magFilter),U.push(W.minFilter),U.push(W.anisotropy),U.push(W.internalFormat),U.push(W.format),U.push(W.type),U.push(W.generateMipmaps),U.push(W.premultiplyAlpha),U.push(W.flipY),U.push(W.unpackAlignment),U.push(W.colorSpace),U.join()}function j(W,U){const z=i.get(W);if(W.isVideoTexture&&jt(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&z.__version!==W.version){const it=W.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{v(z,W,U);return}}else W.isExternalTexture&&(z.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+U)}function O(W,U){const z=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&z.__version!==W.version){v(z,W,U);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+U)}function K(W,U){const z=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&z.__version!==W.version){v(z,W,U);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+U)}function w(W,U){const z=i.get(W);if(W.version>0&&z.__version!==W.version){$(z,W,U);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+U)}const N={[Fi]:n.REPEAT,[HA]:n.CLAMP_TO_EDGE,[kr]:n.MIRRORED_REPEAT},X={[We]:n.NEAREST,[uu]:n.NEAREST_MIPMAP_NEAREST,[fr]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},D={[fu]:n.NEVER,[Ru]:n.ALWAYS,[Ju]:n.LESS,[yp]:n.LEQUAL,[Eu]:n.EQUAL,[Iu]:n.GEQUAL,[mu]:n.GREATER,[yu]:n.NOTEQUAL};function st(W,U){if(U.type===Wn&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===In||U.magFilter===La||U.magFilter===fr||U.magFilter===Ti||U.minFilter===In||U.minFilter===La||U.minFilter===fr||U.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,N[U.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,N[U.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,N[U.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,X[U.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,X[U.minFilter]),U.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,D[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===We||U.minFilter!==fr&&U.minFilter!==Ti||U.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,A.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function St(W,U){let z=!1;W.__webglInit===void 0&&(W.__webglInit=!0,U.addEventListener("dispose",I));const it=U.source;let Q=u.get(it);Q===void 0&&(Q={},u.set(it,Q));const P=b(U);if(P!==W.__cacheKey){Q[P]===void 0&&(Q[P]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[P].usedTimes++;const mt=Q[W.__cacheKey];mt!==void 0&&(Q[W.__cacheKey].usedTimes--,mt.usedTimes===0&&q(U)),W.__cacheKey=P,W.__webglTexture=Q[P].texture}return z}function nt(W,U,z){return Math.floor(Math.floor(W/z)/U)}function at(W,U,z,it){const P=W.updateRanges;if(P.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,z,it,U.data);else{P.sort((pt,Ut)=>pt.start-Ut.start);let mt=0;for(let pt=1;pt<P.length;pt++){const Ut=P[mt],_t=P[pt],Nt=Ut.start+Ut.count,Vt=nt(_t.start,U.width,4),re=nt(Ut.start,U.width,4);_t.start<=Nt+1&&Vt===re&&nt(_t.start+_t.count-1,U.width,4)===Vt?Ut.count=Math.max(Ut.count,_t.start+_t.count-Ut.start):(++mt,P[mt]=_t)}P.length=mt+1;const ct=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),gt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let pt=0,Ut=P.length;pt<Ut;pt++){const _t=P[pt],Nt=Math.floor(_t.start/4),Vt=Math.ceil(_t.count/4),re=Nt%U.width,B=Math.floor(Nt/U.width),It=Vt,qt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,re,B,It,qt,z,it,U.data)}W.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function v(W,U,z){let it=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(it=n.TEXTURE_3D);const Q=St(W,U),P=U.source;e.bindTexture(it,W.__webglTexture,n.TEXTURE0+z);const mt=i.get(P);if(P.version!==mt.__version||Q===!0){e.activeTexture(n.TEXTURE0+z);const ct=de.getPrimaries(de.workingColorSpace),Rt=U.colorSpace===JA?null:de.getPrimaries(U.colorSpace),gt=U.colorSpace===JA||ct===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let pt=d(U.image,!1,A.maxTextureSize);pt=ue(U,pt);const Ut=s.convert(U.format,U.colorSpace),_t=s.convert(U.type);let Nt=E(U.internalFormat,Ut,_t,U.colorSpace,U.isVideoTexture);st(it,U);let Vt;const re=U.mipmaps,B=U.isVideoTexture!==!0,It=mt.__version===void 0||Q===!0,qt=P.dataReady,Wt=y(U,pt);if(U.isDepthTexture)Nt=J(U.format===co,U.type),It&&(B?e.texStorage2D(n.TEXTURE_2D,1,Nt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,pt.width,pt.height,0,Ut,_t,null));else if(U.isDataTexture)if(re.length>0){B&&It&&e.texStorage2D(n.TEXTURE_2D,Wt,Nt,re[0].width,re[0].height);for(let Jt=0,lt=re.length;Jt<lt;Jt++)Vt=re[Jt],B?qt&&e.texSubImage2D(n.TEXTURE_2D,Jt,0,0,Vt.width,Vt.height,Ut,_t,Vt.data):e.texImage2D(n.TEXTURE_2D,Jt,Nt,Vt.width,Vt.height,0,Ut,_t,Vt.data);U.generateMipmaps=!1}else B?(It&&e.texStorage2D(n.TEXTURE_2D,Wt,Nt,pt.width,pt.height),qt&&at(U,pt,Ut,_t)):e.texImage2D(n.TEXTURE_2D,0,Nt,pt.width,pt.height,0,Ut,_t,pt.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){B&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,Nt,re[0].width,re[0].height,pt.depth);for(let Jt=0,lt=re.length;Jt<lt;Jt++)if(Vt=re[Jt],U.format!==on)if(Ut!==null)if(B){if(qt)if(U.layerUpdates.size>0){const Zt=Ih(Vt.width,Vt.height,U.format,U.type);for(const ie of U.layerUpdates){const Ce=Vt.data.subarray(ie*Zt/Vt.data.BYTES_PER_ELEMENT,(ie+1)*Zt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Jt,0,0,ie,Vt.width,Vt.height,1,Ut,Ce)}U.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Jt,0,0,0,Vt.width,Vt.height,pt.depth,Ut,Vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Jt,Nt,Vt.width,Vt.height,pt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Jt,0,0,0,Vt.width,Vt.height,pt.depth,Ut,_t,Vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Jt,Nt,Vt.width,Vt.height,pt.depth,0,Ut,_t,Vt.data)}else{B&&It&&e.texStorage2D(n.TEXTURE_2D,Wt,Nt,re[0].width,re[0].height);for(let Jt=0,lt=re.length;Jt<lt;Jt++)Vt=re[Jt],U.format!==on?Ut!==null?B?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Jt,0,0,Vt.width,Vt.height,Ut,Vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Jt,Nt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?qt&&e.texSubImage2D(n.TEXTURE_2D,Jt,0,0,Vt.width,Vt.height,Ut,_t,Vt.data):e.texImage2D(n.TEXTURE_2D,Jt,Nt,Vt.width,Vt.height,0,Ut,_t,Vt.data)}else if(U.isDataArrayTexture)if(B){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,Nt,pt.width,pt.height,pt.depth),qt)if(U.layerUpdates.size>0){const Jt=Ih(pt.width,pt.height,U.format,U.type);for(const lt of U.layerUpdates){const Zt=pt.data.subarray(lt*Jt/pt.data.BYTES_PER_ELEMENT,(lt+1)*Jt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,pt.width,pt.height,1,Ut,_t,Zt)}U.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ut,_t,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,pt.width,pt.height,pt.depth,0,Ut,_t,pt.data);else if(U.isData3DTexture)B?(It&&e.texStorage3D(n.TEXTURE_3D,Wt,Nt,pt.width,pt.height,pt.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ut,_t,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,pt.width,pt.height,pt.depth,0,Ut,_t,pt.data);else if(U.isFramebufferTexture){if(It)if(B)e.texStorage2D(n.TEXTURE_2D,Wt,Nt,pt.width,pt.height);else{let Jt=pt.width,lt=pt.height;for(let Zt=0;Zt<Wt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,Nt,Jt,lt,0,Ut,_t,null),Jt>>=1,lt>>=1}}else if(re.length>0){if(B&&It){const Jt=ke(re[0]);e.texStorage2D(n.TEXTURE_2D,Wt,Nt,Jt.width,Jt.height)}for(let Jt=0,lt=re.length;Jt<lt;Jt++)Vt=re[Jt],B?qt&&e.texSubImage2D(n.TEXTURE_2D,Jt,0,0,Ut,_t,Vt):e.texImage2D(n.TEXTURE_2D,Jt,Nt,Ut,_t,Vt);U.generateMipmaps=!1}else if(B){if(It){const Jt=ke(pt);e.texStorage2D(n.TEXTURE_2D,Wt,Nt,Jt.width,Jt.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,_t,pt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,Ut,_t,pt);f(U)&&h(it),mt.__version=P.version,U.onUpdate&&U.onUpdate(U)}W.__version=U.version}function $(W,U,z){if(U.image.length!==6)return;const it=St(W,U),Q=U.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+z);const P=i.get(Q);if(Q.version!==P.__version||it===!0){e.activeTexture(n.TEXTURE0+z);const mt=de.getPrimaries(de.workingColorSpace),ct=U.colorSpace===JA?null:de.getPrimaries(U.colorSpace),Rt=U.colorSpace===JA||mt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const gt=U.isCompressedTexture||U.image[0].isCompressedTexture,pt=U.image[0]&&U.image[0].isDataTexture,Ut=[];for(let lt=0;lt<6;lt++)!gt&&!pt?Ut[lt]=d(U.image[lt],!0,A.maxCubemapSize):Ut[lt]=pt?U.image[lt].image:U.image[lt],Ut[lt]=ue(U,Ut[lt]);const _t=Ut[0],Nt=s.convert(U.format,U.colorSpace),Vt=s.convert(U.type),re=E(U.internalFormat,Nt,Vt,U.colorSpace),B=U.isVideoTexture!==!0,It=P.__version===void 0||it===!0,qt=Q.dataReady;let Wt=y(U,_t);st(n.TEXTURE_CUBE_MAP,U);let Jt;if(gt){B&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Wt,re,_t.width,_t.height);for(let lt=0;lt<6;lt++){Jt=Ut[lt].mipmaps;for(let Zt=0;Zt<Jt.length;Zt++){const ie=Jt[Zt];U.format!==on?Nt!==null?B?qt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt,0,0,ie.width,ie.height,Nt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt,0,0,ie.width,ie.height,Nt,Vt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt,re,ie.width,ie.height,0,Nt,Vt,ie.data)}}}else{if(Jt=U.mipmaps,B&&It){Jt.length>0&&Wt++;const lt=ke(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Wt,re,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(pt){B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ut[lt].width,Ut[lt].height,Nt,Vt,Ut[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,re,Ut[lt].width,Ut[lt].height,0,Nt,Vt,Ut[lt].data);for(let Zt=0;Zt<Jt.length;Zt++){const Ce=Jt[Zt].image[lt].image;B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt+1,0,0,Ce.width,Ce.height,Nt,Vt,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt+1,re,Ce.width,Ce.height,0,Nt,Vt,Ce.data)}}else{B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt,Vt,Ut[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,re,Nt,Vt,Ut[lt]);for(let Zt=0;Zt<Jt.length;Zt++){const ie=Jt[Zt];B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt+1,0,0,Nt,Vt,ie.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Zt+1,re,Nt,Vt,ie.image[lt])}}}f(U)&&h(n.TEXTURE_CUBE_MAP),P.__version=Q.version,U.onUpdate&&U.onUpdate(U)}W.__version=U.version}function ut(W,U,z,it,Q,P){const mt=s.convert(z.format,z.colorSpace),ct=s.convert(z.type),Rt=E(z.internalFormat,mt,ct,z.colorSpace),gt=i.get(U),pt=i.get(z);if(pt.__renderTarget=U,!gt.__hasExternalTextures){const Ut=Math.max(1,U.width>>P),_t=Math.max(1,U.height>>P);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,P,Rt,Ut,_t,U.depth,0,mt,ct,null):e.texImage2D(Q,P,Rt,Ut,_t,0,mt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),xt(U)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,pt.__webglTexture,0,Ft(U)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,pt.__webglTexture,P),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(W,U,z){if(n.bindRenderbuffer(n.RENDERBUFFER,W),U.depthBuffer){const it=U.depthTexture,Q=it&&it.isDepthTexture?it.type:null,P=J(U.stencilBuffer,Q),mt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Ft(U);xt(U)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,P,U.width,U.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,P,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,P,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,W)}else{const it=U.textures;for(let Q=0;Q<it.length;Q++){const P=it[Q],mt=s.convert(P.format,P.colorSpace),ct=s.convert(P.type),Rt=E(P.internalFormat,mt,ct,P.colorSpace),gt=Ft(U);z&&xt(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Rt,U.width,U.height):xt(U)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Rt,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(W,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(U.depthTexture);it.__renderTarget=U,(!it.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),j(U.depthTexture,0);const Q=it.__webglTexture,P=Ft(U);if(U.depthTexture.format===lo)xt(U)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(U.depthTexture.format===co)xt(U)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ot(W){const U=i.get(W),z=W.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==W.depthTexture){const it=W.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),it){const Q=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),U.__depthDisposeCallback=Q}U.__boundDepthTexture=it}if(W.depthTexture&&!U.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const it=W.texture.mipmaps;it&&it.length>0?Y(U.__webglFramebuffer[0],W):Y(U.__webglFramebuffer,W)}else if(z){U.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[it]),U.__webglDepthbuffer[it]===void 0)U.__webglDepthbuffer[it]=n.createRenderbuffer(),kt(U.__webglDepthbuffer[it],W,!1);else{const Q=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=U.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,P)}}else{const it=W.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),kt(U.__webglDepthbuffer,W,!1);else{const Q=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,P)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(W,U,z){const it=i.get(W);U!==void 0&&ut(it.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ot(W)}function G(W){const U=W.texture,z=i.get(W),it=i.get(U);W.addEventListener("dispose",R);const Q=W.textures,P=W.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=U.version,o.memory.textures++),P){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(U.mipmaps&&U.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<U.mipmaps.length;Rt++)z.__webglFramebuffer[ct][Rt]=n.createFramebuffer()}else z.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<U.mipmaps.length;ct++)z.__webglFramebuffer[ct]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let ct=0,Rt=Q.length;ct<Rt;ct++){const gt=i.get(Q[ct]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(W.samples>0&&xt(W)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const Rt=Q[ct];z.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);const gt=s.convert(Rt.format,Rt.colorSpace),pt=s.convert(Rt.type),Ut=E(Rt.internalFormat,gt,pt,Rt.colorSpace,W.isXRRenderTarget===!0),_t=Ft(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,Ut,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(z.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(P){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),st(n.TEXTURE_CUBE_MAP,U);for(let ct=0;ct<6;ct++)if(U.mipmaps&&U.mipmaps.length>0)for(let Rt=0;Rt<U.mipmaps.length;Rt++)ut(z.__webglFramebuffer[ct][Rt],W,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else ut(z.__webglFramebuffer[ct],W,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);f(U)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let ct=0,Rt=Q.length;ct<Rt;ct++){const gt=Q[ct],pt=i.get(gt);let Ut=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Ut=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,pt.__webglTexture),st(Ut,gt),ut(z.__webglFramebuffer,W,gt,n.COLOR_ATTACHMENT0+ct,Ut,0),f(gt)&&h(Ut)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(ct=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,it.__webglTexture),st(ct,U),U.mipmaps&&U.mipmaps.length>0)for(let Rt=0;Rt<U.mipmaps.length;Rt++)ut(z.__webglFramebuffer[Rt],W,U,n.COLOR_ATTACHMENT0,ct,Rt);else ut(z.__webglFramebuffer,W,U,n.COLOR_ATTACHMENT0,ct,0);f(U)&&h(ct),e.unbindTexture()}W.depthBuffer&&ot(W)}function bt(W){const U=W.textures;for(let z=0,it=U.length;z<it;z++){const Q=U[z];if(f(Q)){const P=m(W),mt=i.get(Q).__webglTexture;e.bindTexture(P,mt),h(P),e.unbindTexture()}}}const dt=[],ft=[];function ht(W){if(W.samples>0){if(xt(W)===!1){const U=W.textures,z=W.width,it=W.height;let Q=n.COLOR_BUFFER_BIT;const P=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(W),ct=U.length>1;if(ct)for(let gt=0;gt<U.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);const Rt=W.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let gt=0;gt<U.length;gt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[gt]);const pt=i.get(U[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,z,it,0,0,z,it,Q,n.NEAREST),l===!0&&(dt.length=0,ft.length=0,dt.push(n.COLOR_ATTACHMENT0+gt),W.depthBuffer&&W.resolveDepthBuffer===!1&&(dt.push(P),ft.push(P),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<U.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[gt]);const pt=i.get(U[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.resolveDepthBuffer===!1&&l){const U=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function Ft(W){return Math.min(A.maxSamples,W.samples)}function xt(W){const U=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function jt(W){const U=o.render.frame;a.get(W)!==U&&(a.set(W,U),W.update())}function ue(W,U){const z=W.colorSpace,it=W.format,Q=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||z!==NA&&z!==JA&&(de.getTransfer(z)===Ie?(it!==on||Q!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),U}function ke(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=M,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=w,this.rebindTextures=Gt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=xt}function Xh(n,t){function e(i,A=JA){let s;const o=de.getTransfer(A);if(i===gi)return n.UNSIGNED_BYTE;if(i===Ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===up)return n.BYTE;if(i===hp)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===Da)return n.INT;if(i===fA)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===Jp)return n.RGB;if(i===on)return n.RGBA;if(i===lo)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===za)return n.RED;if(i===Xa)return n.RED_INTEGER;if(i===_a)return n.RG;if(i===$a)return n.RG_INTEGER;if(i===Jr)return n.RGBA_INTEGER;if(i===Er||i===mr||i===yr||i===Ir)if(o===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Er)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Er)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ir)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===nl||i===il)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Al||i===sl||i===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Al||i===sl)return o===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ol)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rl||i===al||i===ll||i===cl||i===pl||i===Sl||i===ul||i===hl||i===dl||i===kl||i===fl||i===Jl||i===El||i===ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===Il||i===Rl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===yl)return o===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xl||i===ql||i===Tl||i===gl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===xl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`;class Fm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new eS(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new be({vertexShader:Dm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new $A(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zm extends BA{constructor(t,e){super();const i=this;let A=null,s=1,o=null,r="local-floor",l=1,c=null,a=null,p=null,u=null,S=null,k=null;const d=typeof XRWebGLBinding<"u",f=new Fm,h={},m=e.getContextAttributes();let E=null,J=null;const y=[],I=[],R=new Kt;let T=null;const q=new Bn;q.viewport=new Je;const x=new Bn;x.viewport=new Je;const g=[q,x],V=new mh;let M=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(v){let $=y[v];return $===void 0&&($=new Fl,y[v]=$),$.getTargetRaySpace()},this.getControllerGrip=function(v){let $=y[v];return $===void 0&&($=new Fl,y[v]=$),$.getGripSpace()},this.getHand=function(v){let $=y[v];return $===void 0&&($=new Fl,y[v]=$),$.getHandSpace()};function j(v){const $=I.indexOf(v.inputSource);if($===-1)return;const ut=y[$];ut!==void 0&&(ut.update(v.inputSource,v.frame,c||o),ut.dispatchEvent({type:v.type,data:v.inputSource}))}function O(){A.removeEventListener("select",j),A.removeEventListener("selectstart",j),A.removeEventListener("selectend",j),A.removeEventListener("squeeze",j),A.removeEventListener("squeezestart",j),A.removeEventListener("squeezeend",j),A.removeEventListener("end",O),A.removeEventListener("inputsourceschange",K);for(let v=0;v<y.length;v++){const $=I[v];$!==null&&(I[v]=null,y[v].disconnect($))}M=null,b=null,f.reset();for(const v in h)delete h[v];t.setRenderTarget(E),S=null,u=null,p=null,A=null,J=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(v){s=v,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(v){r=v,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(v){c=v},this.getBaseLayer=function(){return u!==null?u:S},this.getBinding=function(){return p===null&&d&&(p=new XRWebGLBinding(A,e)),p},this.getFrame=function(){return k},this.getSession=function(){return A},this.setSession=async function(v){if(A=v,A!==null){if(E=t.getRenderTarget(),A.addEventListener("select",j),A.addEventListener("selectstart",j),A.addEventListener("selectend",j),A.addEventListener("squeeze",j),A.addEventListener("squeezestart",j),A.addEventListener("squeezeend",j),A.addEventListener("end",O),A.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,kt=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?co:lo,kt=m.stencil?ao:fA);const ot={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(ot),A.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),J=new Xn(u.textureWidth,u.textureHeight,{format:on,type:gi,depthTexture:new ec(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};S=new XRWebGLLayer(A,e,ut),A.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),J=new Xn(S.framebufferWidth,S.framebufferHeight,{format:on,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}J.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await A.requestReferenceSpace(r),at.setContext(A),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(A!==null)return A.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(v){for(let $=0;$<v.removed.length;$++){const ut=v.removed[$],kt=I.indexOf(ut);kt>=0&&(I[kt]=null,y[kt].disconnect(ut))}for(let $=0;$<v.added.length;$++){const ut=v.added[$];let kt=I.indexOf(ut);if(kt===-1){for(let ot=0;ot<y.length;ot++)if(ot>=I.length){I.push(ut),kt=ot;break}else if(I[ot]===null){I[ot]=ut,kt=ot;break}if(kt===-1)break}const Y=y[kt];Y&&Y.connect(ut)}}const w=new Z,N=new Z;function X(v,$,ut){w.setFromMatrixPosition($.matrixWorld),N.setFromMatrixPosition(ut.matrixWorld);const kt=w.distanceTo(N),Y=$.projectionMatrix.elements,ot=ut.projectionMatrix.elements,Gt=Y[14]/(Y[10]-1),G=Y[14]/(Y[10]+1),bt=(Y[9]+1)/Y[5],dt=(Y[9]-1)/Y[5],ft=(Y[8]-1)/Y[0],ht=(ot[8]+1)/ot[0],Ft=Gt*ft,xt=Gt*ht,jt=kt/(-ft+ht),ue=jt*-ft;if($.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.translateX(ue),v.translateZ(jt),v.matrixWorld.compose(v.position,v.quaternion,v.scale),v.matrixWorldInverse.copy(v.matrixWorld).invert(),Y[10]===-1)v.projectionMatrix.copy($.projectionMatrix),v.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const ke=Gt+jt,W=G+jt,U=Ft-ue,z=xt+(kt-ue),it=bt*G/W*ke,Q=dt*G/W*ke;v.projectionMatrix.makePerspective(U,z,it,Q,ke,W),v.projectionMatrixInverse.copy(v.projectionMatrix).invert()}}function D(v,$){$===null?v.matrixWorld.copy(v.matrix):v.matrixWorld.multiplyMatrices($.matrixWorld,v.matrix),v.matrixWorldInverse.copy(v.matrixWorld).invert()}this.updateCamera=function(v){if(A===null)return;let $=v.near,ut=v.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(ut=f.depthFar)),V.near=x.near=q.near=$,V.far=x.far=q.far=ut,(M!==V.near||b!==V.far)&&(A.updateRenderState({depthNear:V.near,depthFar:V.far}),M=V.near,b=V.far),V.layers.mask=v.layers.mask|6,q.layers.mask=V.layers.mask&3,x.layers.mask=V.layers.mask&5;const kt=v.parent,Y=V.cameras;D(V,kt);for(let ot=0;ot<Y.length;ot++)D(Y[ot],kt);Y.length===2?X(V,q,x):V.projectionMatrix.copy(q.projectionMatrix),st(v,V,kt)};function st(v,$,ut){ut===null?v.matrix.copy($.matrixWorld):(v.matrix.copy(ut.matrixWorld),v.matrix.invert(),v.matrix.multiply($.matrixWorld)),v.matrix.decompose(v.position,v.quaternion,v.scale),v.updateMatrixWorld(!0),v.projectionMatrix.copy($.projectionMatrix),v.projectionMatrixInverse.copy($.projectionMatrixInverse),v.isPerspectiveCamera&&(v.fov=Tr*2*Math.atan(1/v.projectionMatrix.elements[5]),v.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&S===null))return l},this.setFoveation=function(v){l=v,u!==null&&(u.fixedFoveation=v),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=v)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(v){return h[v]};let St=null;function nt(v,$){if(a=$.getViewerPose(c||o),k=$,a!==null){const ut=a.views;S!==null&&(t.setRenderTargetFramebuffer(J,S.framebuffer),t.setRenderTarget(J));let kt=!1;ut.length!==V.cameras.length&&(V.cameras.length=0,kt=!0);for(let G=0;G<ut.length;G++){const bt=ut[G];let dt=null;if(S!==null)dt=S.getViewport(bt);else{const ht=p.getViewSubImage(u,bt);dt=ht.viewport,G===0&&(t.setRenderTargetTextures(J,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(J))}let ft=g[G];ft===void 0&&(ft=new Bn,ft.layers.enable(G),ft.viewport=new Je,g[G]=ft),ft.matrix.fromArray(bt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(bt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(dt.x,dt.y,dt.width,dt.height),G===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),kt===!0&&V.cameras.push(ft)}const Y=A.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&A.depthUsage=="gpu-optimized"&&d){p=i.getBinding();const G=p.getDepthInformation(ut[0]);G&&G.isValid&&G.texture&&f.init(G,A.renderState)}if(Y&&Y.includes("camera-access")&&d){t.state.unbindTexture(),p=i.getBinding();for(let G=0;G<ut.length;G++){const bt=ut[G].camera;if(bt){let dt=h[bt];dt||(dt=new eS,h[bt]=dt);const ft=p.getCameraImage(bt);dt.sourceTexture=ft}}}}for(let ut=0;ut<y.length;ut++){const kt=I[ut],Y=y[ut];kt!==null&&Y!==void 0&&Y.update(kt,$,c||o)}St&&St(v,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),k=null}const at=new Rh;at.setAnimationLoop(nt),this.setAnimationLoop=function(v){St=v},this.dispose=function(){}}}const Ks=new $n,Xm=new te;function _m(n,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function i(f,h){h.color.getRGB(f.fogColor.value,vu(n)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function A(f,h,m,E,J){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(f,h):h.isMeshToonMaterial?(s(f,h),p(f,h)):h.isMeshPhongMaterial?(s(f,h),a(f,h)):h.isMeshStandardMaterial?(s(f,h),u(f,h),h.isMeshPhysicalMaterial&&S(f,h,J)):h.isMeshMatcapMaterial?(s(f,h),k(f,h)):h.isMeshDepthMaterial?s(f,h):h.isMeshDistanceMaterial?(s(f,h),d(f,h)):h.isMeshNormalMaterial?s(f,h):h.isLineBasicMaterial?(o(f,h),h.isLineDashedMaterial&&r(f,h)):h.isPointsMaterial?l(f,h,m,E):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===Gn&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===Gn&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const m=t.get(h),E=m.envMap,J=m.envMapRotation;E&&(f.envMap.value=E,Ks.copy(J),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),f.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Ks)),f.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function o(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function r(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,m,E){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*m,f.scale.value=E*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function a(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function p(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function u(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function S(f,h,m){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gn&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=m.texture,f.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function k(f,h){h.matcap&&(f.matcap.value=h.matcap)}function d(f,h){const m=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(m.matrixWorld),f.nearDistance.value=m.shadow.camera.near,f.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:A}}function $m(n,t,e,i){let A={},s={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,E){const J=E.program;i.uniformBlockBinding(m,J)}function c(m,E){let J=A[m.id];J===void 0&&(k(m),J=a(m),A[m.id]=J,m.addEventListener("dispose",f));const y=E.program;i.updateUBOMapping(m,y);const I=t.render.frame;s[m.id]!==I&&(u(m),s[m.id]=I)}function a(m){const E=p();m.__bindingPointIndex=E;const J=n.createBuffer(),y=m.__size,I=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,J),n.bufferData(n.UNIFORM_BUFFER,y,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,J),J}function p(){for(let m=0;m<r;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(m){const E=A[m.id],J=m.uniforms,y=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let I=0,R=J.length;I<R;I++){const T=Array.isArray(J[I])?J[I]:[J[I]];for(let q=0,x=T.length;q<x;q++){const g=T[q];if(S(g,I,q,y)===!0){const V=g.__offset,M=Array.isArray(g.value)?g.value:[g.value];let b=0;for(let j=0;j<M.length;j++){const O=M[j],K=d(O);typeof O=="number"||typeof O=="boolean"?(g.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,V+b,g.__data)):O.isMatrix3?(g.__data[0]=O.elements[0],g.__data[1]=O.elements[1],g.__data[2]=O.elements[2],g.__data[3]=0,g.__data[4]=O.elements[3],g.__data[5]=O.elements[4],g.__data[6]=O.elements[5],g.__data[7]=0,g.__data[8]=O.elements[6],g.__data[9]=O.elements[7],g.__data[10]=O.elements[8],g.__data[11]=0):(O.toArray(g.__data,b),b+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,g.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function S(m,E,J,y){const I=m.value,R=E+"_"+J;if(y[R]===void 0)return typeof I=="number"||typeof I=="boolean"?y[R]=I:y[R]=I.clone(),!0;{const T=y[R];if(typeof I=="number"||typeof I=="boolean"){if(T!==I)return y[R]=I,!0}else if(T.equals(I)===!1)return T.copy(I),!0}return!1}function k(m){const E=m.uniforms;let J=0;const y=16;for(let R=0,T=E.length;R<T;R++){const q=Array.isArray(E[R])?E[R]:[E[R]];for(let x=0,g=q.length;x<g;x++){const V=q[x],M=Array.isArray(V.value)?V.value:[V.value];for(let b=0,j=M.length;b<j;b++){const O=M[b],K=d(O),w=J%y,N=w%K.boundary,X=w+N;J+=N,X!==0&&y-X<K.storage&&(J+=y-X),V.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=J,J+=K.storage}}}const I=J%y;return I>0&&(J+=y-I),m.__size=J,m.__cache={},this}function d(m){const E={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(E.boundary=4,E.storage=4):m.isVector2?(E.boundary=8,E.storage=8):m.isVector3||m.isColor?(E.boundary=16,E.storage=12):m.isVector4?(E.boundary=16,E.storage=16):m.isMatrix3?(E.boundary=48,E.storage=48):m.isMatrix4?(E.boundary=64,E.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),E}function f(m){const E=m.target;E.removeEventListener("dispose",f);const J=o.indexOf(E.__bindingPointIndex);o.splice(J,1),n.deleteBuffer(A[E.id]),delete A[E.id],delete s[E.id]}function h(){for(const m in A)n.deleteBuffer(A[m]);o=[],A={},s={}}return{bind:l,update:c,dispose:h}}class _h{constructor(t={}){const{canvas:e=gu(),context:i=null,depth:A=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=o;const k=new Uint32Array(4),d=new Int32Array(4);let f=null,h=null;const m=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kA,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const J=this;let y=!1;this._outputColorSpace=wn;let I=0,R=0,T=null,q=-1,x=null;const g=new Je,V=new Je;let M=null;const b=new wt(0);let j=0,O=e.width,K=e.height,w=1,N=null,X=null;const D=new Je(0,0,O,K),st=new Je(0,0,O,K);let St=!1;const nt=new wr;let at=!1,v=!1;const $=new te,ut=new Z,kt=new Je,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Gt(){return T===null?w:1}let G=i;function bt(C,L){return e.getContext(C,L)}try{const C={alpha:!0,depth:A,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:a,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Jt,!1),G===null){const L="webgl2";if(G=bt(L,C),G===null)throw bt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let dt,ft,ht,Ft,xt,jt,ue,ke,W,U,z,it,Q,P,mt,ct,Rt,gt,pt,Ut,_t,Nt,Vt,re;function B(){dt=new pE(G),dt.init(),Nt=new Xh(G,dt),ft=new AE(G,dt,t,Nt),ht=new vm(G,dt),ft.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),Ft=new hE(G),xt=new jm,jt=new Lm(G,dt,ht,xt,ft,Nt,Ft),ue=new oE(J),ke=new cE(J),W=new $0(G),Vt=new nE(G,W),U=new SE(G,W,Ft,Vt),z=new kE(G,U,W,Ft),pt=new dE(G,ft,jt),ct=new sE(xt),it=new bm(J,ue,ke,dt,ft,Vt,ct),Q=new _m(J,xt),P=new Om,mt=new Qm(dt),gt=new eE(J,ue,ke,ht,z,S,l),Rt=new Nm(J,z,ft),re=new $m(G,Ft,ft,ht),Ut=new iE(G,dt,Ft),_t=new uE(G,dt,Ft),Ft.programs=it.programs,J.capabilities=ft,J.extensions=dt,J.properties=xt,J.renderLists=P,J.shadowMap=Rt,J.state=ht,J.info=Ft}B();const It=new zm(J,G);this.xr=It,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(C){C!==void 0&&(w=C,this.setSize(O,K,!1))},this.getSize=function(C){return C.set(O,K)},this.setSize=function(C,L,tt=!0){if(It.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,K=L,e.width=Math.floor(C*w),e.height=Math.floor(L*w),tt===!0&&(e.style.width=C+"px",e.style.height=L+"px"),this.setViewport(0,0,C,L)},this.getDrawingBufferSize=function(C){return C.set(O*w,K*w).floor()},this.setDrawingBufferSize=function(C,L,tt){O=C,K=L,w=tt,e.width=Math.floor(C*tt),e.height=Math.floor(L*tt),this.setViewport(0,0,C,L)},this.getCurrentViewport=function(C){return C.copy(g)},this.getViewport=function(C){return C.copy(D)},this.setViewport=function(C,L,tt,et){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,L,tt,et),ht.viewport(g.copy(D).multiplyScalar(w).round())},this.getScissor=function(C){return C.copy(st)},this.setScissor=function(C,L,tt,et){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,L,tt,et),ht.scissor(V.copy(st).multiplyScalar(w).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){ht.setScissorTest(St=C)},this.setOpaqueSort=function(C){N=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(C=!0,L=!0,tt=!0){let et=0;if(C){let F=!1;if(T!==null){const Et=T.texture.format;F=Et===Jr||Et===$a||Et===Xa}if(F){const Et=T.texture.type,Mt=Et===gi||Et===fA||Et===Ts||Et===ao||Et===Ya||Et===Fa,Qt=gt.getClearColor(),Ot=gt.getClearAlpha(),zt=Qt.r,$t=Qt.g,Lt=Qt.b;Mt?(k[0]=zt,k[1]=$t,k[2]=Lt,k[3]=Ot,G.clearBufferuiv(G.COLOR,0,k)):(d[0]=zt,d[1]=$t,d[2]=Lt,d[3]=Ot,G.clearBufferiv(G.COLOR,0,d))}else et|=G.COLOR_BUFFER_BIT}L&&(et|=G.DEPTH_BUFFER_BIT),tt&&(et|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Jt,!1),gt.dispose(),P.dispose(),mt.dispose(),xt.dispose(),ue.dispose(),ke.dispose(),z.dispose(),Vt.dispose(),re.dispose(),it.dispose(),It.dispose(),It.removeEventListener("sessionstart",dA),It.removeEventListener("sessionend",Qk),oo.stop()};function qt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=Ft.autoReset,L=Rt.enabled,tt=Rt.autoUpdate,et=Rt.needsUpdate,F=Rt.type;B(),Ft.autoReset=C,Rt.enabled=L,Rt.autoUpdate=tt,Rt.needsUpdate=et,Rt.type=F}function Jt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){const L=C.target;L.removeEventListener("dispose",lt),Zt(L)}function Zt(C){ie(C),xt.remove(C)}function ie(C){const L=xt.get(C).programs;L!==void 0&&(L.forEach(function(tt){it.releaseProgram(tt)}),C.isShaderMaterial&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,L,tt,et,F,Et){L===null&&(L=Y);const Mt=F.isMesh&&F.matrixWorld.determinant()<0,Qt=Oq(C,L,tt,et,F);ht.setMaterial(et,Mt);let Ot=tt.index,zt=1;if(et.wireframe===!0){if(Ot=U.getWireframeAttribute(tt),Ot===void 0)return;zt=2}const $t=tt.drawRange,Lt=tt.attributes.position;let pe=$t.start*zt,Te=($t.start+$t.count)*zt;Et!==null&&(pe=Math.max(pe,Et.start*zt),Te=Math.min(Te,(Et.start+Et.count)*zt)),Ot!==null?(pe=Math.max(pe,0),Te=Math.min(Te,Ot.count)):Lt!=null&&(pe=Math.max(pe,0),Te=Math.min(Te,Lt.count));const Fe=Te-pe;if(Fe<0||Fe===1/0)return;Vt.setup(F,et,Qt,tt,Ot);let Ge,Me=Ut;if(Ot!==null&&(Ge=W.get(Ot),Me=_t,Me.setIndex(Ge)),F.isMesh)et.wireframe===!0?(ht.setLineWidth(et.wireframeLinewidth*Gt()),Me.setMode(G.LINES)):Me.setMode(G.TRIANGLES);else if(F.isLine){let Yt=et.linewidth;Yt===void 0&&(Yt=1),ht.setLineWidth(Yt*Gt()),F.isLineSegments?Me.setMode(G.LINES):F.isLineLoop?Me.setMode(G.LINE_LOOP):Me.setMode(G.LINE_STRIP)}else F.isPoints?Me.setMode(G.POINTS):F.isSprite&&Me.setMode(G.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Me.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Yt=F._multiDrawStarts,Ze=F._multiDrawCounts,fe=F._multiDrawCount,si=Ot?W.get(Ot).bytesPerElement:1,ur=xt.get(et).currentProgram.getUniforms();for(let oi=0;oi<fe;oi++)ur.setValue(G,"_gl_DrawID",oi),Me.render(Yt[oi]/si,Ze[oi])}else if(F.isInstancedMesh)Me.renderInstances(pe,Fe,F.count);else if(tt.isInstancedBufferGeometry){const Yt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ze=Math.min(tt.instanceCount,Yt);Me.renderInstances(pe,Fe,Ze)}else Me.render(pe,Fe)};function Ce(C,L,tt){C.transparent===!0&&C.side===ce&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,ap(C,L,tt),C.side=Yi,C.needsUpdate=!0,ap(C,L,tt),C.side=ce):ap(C,L,tt)}this.compile=function(C,L,tt=null){tt===null&&(tt=C),h=mt.get(tt),h.init(L),E.push(h),tt.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),C!==tt&&C.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();const et=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const Et=F.material;if(Et)if(Array.isArray(Et))for(let Mt=0;Mt<Et.length;Mt++){const Qt=Et[Mt];Ce(Qt,tt,F),et.add(Qt)}else Ce(Et,tt,F),et.add(Et)}),h=E.pop(),et},this.compileAsync=function(C,L,tt=null){const et=this.compile(C,L,tt);return new Promise(F=>{function Et(){if(et.forEach(function(Mt){xt.get(Mt).currentProgram.isReady()&&et.delete(Mt)}),et.size===0){F(C);return}setTimeout(Et,10)}dt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ye=null;function PA(C){ye&&ye(C)}function dA(){oo.stop()}function Qk(){oo.start()}const oo=new Rh;oo.setAnimationLoop(PA),typeof self<"u"&&oo.setContext(self),this.setAnimationLoop=function(C){ye=C,It.setAnimationLoop(C),C===null?oo.stop():oo.start()},It.addEventListener("sessionstart",dA),It.addEventListener("sessionend",Qk),this.render=function(C,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(L),L=It.getCamera()),C.isScene===!0&&C.onBeforeRender(J,C,L,T),h=mt.get(C,E.length),h.init(L),E.push(h),$.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),nt.setFromProjectionMatrix($,Vi,L.reversedDepth),v=this.localClippingEnabled,at=ct.init(this.clippingPlanes,v),f=P.get(C,m.length),f.init(),m.push(f),It.enabled===!0&&It.isPresenting===!0){const Et=J.xr.getDepthSensingMesh();Et!==null&&G1(Et,L,-1/0,J.sortObjects)}G1(C,L,0,J.sortObjects),f.finish(),J.sortObjects===!0&&f.sort(N,X),ot=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,ot&&gt.addToRenderList(f,C),this.info.render.frame++,at===!0&&ct.beginShadows();const tt=h.state.shadowsArray;Rt.render(tt,C,L),at===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=f.opaque,F=f.transmissive;if(h.setupLights(),L.isArrayCamera){const Et=L.cameras;if(F.length>0)for(let Mt=0,Qt=Et.length;Mt<Qt;Mt++){const Ot=Et[Mt];Hk(et,F,C,Ot)}ot&&gt.render(C);for(let Mt=0,Qt=Et.length;Mt<Qt;Mt++){const Ot=Et[Mt];Zk(f,C,Ot,Ot.viewport)}}else F.length>0&&Hk(et,F,C,L),ot&&gt.render(C),Zk(f,C,L);T!==null&&R===0&&(jt.updateMultisampleRenderTarget(T),jt.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(J,C,L),Vt.resetDefaultState(),q=-1,x=null,E.pop(),E.length>0?(h=E[E.length-1],at===!0&&ct.setGlobalState(J.clippingPlanes,h.state.camera)):h=null,m.pop(),m.length>0?f=m[m.length-1]:f=null};function G1(C,L,tt,et){if(C.visible===!1)return;if(C.layers.test(L.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(L);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||nt.intersectsSprite(C)){et&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);const Mt=z.update(C),Qt=C.material;Qt.visible&&f.push(C,Mt,Qt,tt,kt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||nt.intersectsObject(C))){const Mt=z.update(C),Qt=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Qt)){const Ot=Mt.groups;for(let zt=0,$t=Ot.length;zt<$t;zt++){const Lt=Ot[zt],pe=Qt[Lt.materialIndex];pe&&pe.visible&&f.push(C,Mt,pe,tt,kt.z,Lt)}}else Qt.visible&&f.push(C,Mt,Qt,tt,kt.z,null)}}const Et=C.children;for(let Mt=0,Qt=Et.length;Mt<Qt;Mt++)G1(Et[Mt],L,tt,et)}function Zk(C,L,tt,et){const F=C.opaque,Et=C.transmissive,Mt=C.transparent;h.setupLightsView(tt),at===!0&&ct.setGlobalState(J.clippingPlanes,tt),et&&ht.viewport(g.copy(et)),F.length>0&&rp(F,L,tt),Et.length>0&&rp(Et,L,tt),Mt.length>0&&rp(Mt,L,tt),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Hk(C,L,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[et.id]===void 0&&(h.state.transmissionRenderTarget[et.id]=new Xn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ri:gi,minFilter:Ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const Et=h.state.transmissionRenderTarget[et.id],Mt=et.viewport||g;Et.setSize(Mt.z*J.transmissionResolutionScale,Mt.w*J.transmissionResolutionScale);const Qt=J.getRenderTarget(),Ot=J.getActiveCubeFace(),zt=J.getActiveMipmapLevel();J.setRenderTarget(Et),J.getClearColor(b),j=J.getClearAlpha(),j<1&&J.setClearColor(16777215,.5),J.clear(),ot&&gt.render(tt);const $t=J.toneMapping;J.toneMapping=kA;const Lt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),h.setupLightsView(et),at===!0&&ct.setGlobalState(J.clippingPlanes,et),rp(C,tt,et),jt.updateMultisampleRenderTarget(Et),jt.updateRenderTargetMipmap(Et),dt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Te=0,Fe=L.length;Te<Fe;Te++){const Ge=L[Te],Me=Ge.object,Yt=Ge.geometry,Ze=Ge.material,fe=Ge.group;if(Ze.side===ce&&Me.layers.test(et.layers)){const si=Ze.side;Ze.side=Gn,Ze.needsUpdate=!0,Nk(Me,tt,et,Yt,Ze,fe),Ze.side=si,Ze.needsUpdate=!0,pe=!0}}pe===!0&&(jt.updateMultisampleRenderTarget(Et),jt.updateRenderTargetMipmap(Et))}J.setRenderTarget(Qt,Ot,zt),J.setClearColor(b,j),Lt!==void 0&&(et.viewport=Lt),J.toneMapping=$t}function rp(C,L,tt){const et=L.isScene===!0?L.overrideMaterial:null;for(let F=0,Et=C.length;F<Et;F++){const Mt=C[F],Qt=Mt.object,Ot=Mt.geometry,zt=Mt.group;let $t=Mt.material;$t.allowOverride===!0&&et!==null&&($t=et),Qt.layers.test(tt.layers)&&Nk(Qt,L,tt,Ot,$t,zt)}}function Nk(C,L,tt,et,F,Et){C.onBeforeRender(J,L,tt,et,F,Et),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(J,L,tt,et,C,Et),F.transparent===!0&&F.side===ce&&F.forceSinglePass===!1?(F.side=Gn,F.needsUpdate=!0,J.renderBufferDirect(tt,L,et,F,C,Et),F.side=Yi,F.needsUpdate=!0,J.renderBufferDirect(tt,L,et,F,C,Et),F.side=ce):J.renderBufferDirect(tt,L,et,F,C,Et),C.onAfterRender(J,L,tt,et,F,Et)}function ap(C,L,tt){L.isScene!==!0&&(L=Y);const et=xt.get(C),F=h.state.lights,Et=h.state.shadowsArray,Mt=F.state.version,Qt=it.getParameters(C,F.state,Et,L,tt),Ot=it.getProgramCacheKey(Qt);let zt=et.programs;et.environment=C.isMeshStandardMaterial?L.environment:null,et.fog=L.fog,et.envMap=(C.isMeshStandardMaterial?ke:ue).get(C.envMap||et.environment),et.envMapRotation=et.environment!==null&&C.envMap===null?L.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",lt),zt=new Map,et.programs=zt);let $t=zt.get(Ot);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===Mt)return vk(C,Qt),$t}else Qt.uniforms=it.getUniforms(C),C.onBeforeCompile(Qt,J),$t=it.acquireProgram(Qt,Ot),zt.set(Ot,$t),et.uniforms=Qt.uniforms;const Lt=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),vk(C,Qt),et.needsLights=Wq(C),et.lightsStateVersion=Mt,et.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function Bk(C){if(C.uniformsList===null){const L=C.currentProgram.getUniforms();C.uniformsList=hc.seqWithValue(L.seq,C.uniforms)}return C.uniformsList}function vk(C,L){const tt=xt.get(C);tt.outputColorSpace=L.outputColorSpace,tt.batching=L.batching,tt.batchingColor=L.batchingColor,tt.instancing=L.instancing,tt.instancingColor=L.instancingColor,tt.instancingMorph=L.instancingMorph,tt.skinning=L.skinning,tt.morphTargets=L.morphTargets,tt.morphNormals=L.morphNormals,tt.morphColors=L.morphColors,tt.morphTargetsCount=L.morphTargetsCount,tt.numClippingPlanes=L.numClippingPlanes,tt.numIntersection=L.numClipIntersection,tt.vertexAlphas=L.vertexAlphas,tt.vertexTangents=L.vertexTangents,tt.toneMapping=L.toneMapping}function Oq(C,L,tt,et,F){L.isScene!==!0&&(L=Y),jt.resetTextureUnits();const Et=L.fog,Mt=et.isMeshStandardMaterial?L.environment:null,Qt=T===null?J.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:NA,Ot=(et.isMeshStandardMaterial?ke:ue).get(et.envMap||Mt),zt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,$t=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Lt=!!tt.morphAttributes.position,pe=!!tt.morphAttributes.normal,Te=!!tt.morphAttributes.color;let Fe=kA;et.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Fe=J.toneMapping);const Ge=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Me=Ge!==void 0?Ge.length:0,Yt=xt.get(et),Ze=h.state.lights;if(at===!0&&(v===!0||C!==x)){const Nn=C===x&&et.id===q;ct.setState(et,C,Nn)}let fe=!1;et.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ze.state.version||Yt.outputColorSpace!==Qt||F.isBatchedMesh&&Yt.batching===!1||!F.isBatchedMesh&&Yt.batching===!0||F.isBatchedMesh&&Yt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Yt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Yt.instancing===!1||!F.isInstancedMesh&&Yt.instancing===!0||F.isSkinnedMesh&&Yt.skinning===!1||!F.isSkinnedMesh&&Yt.skinning===!0||F.isInstancedMesh&&Yt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Yt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Yt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Yt.instancingMorph===!1&&F.morphTexture!==null||Yt.envMap!==Ot||et.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ct.numPlanes||Yt.numIntersection!==ct.numIntersection)||Yt.vertexAlphas!==zt||Yt.vertexTangents!==$t||Yt.morphTargets!==Lt||Yt.morphNormals!==pe||Yt.morphColors!==Te||Yt.toneMapping!==Fe||Yt.morphTargetsCount!==Me)&&(fe=!0):(fe=!0,Yt.__version=et.version);let si=Yt.currentProgram;fe===!0&&(si=ap(et,L,F));let ur=!1,oi=!1,Ca=!1;const He=si.getUniforms(),Ri=Yt.uniforms;if(ht.useProgram(si.program)&&(ur=!0,oi=!0,Ca=!0),et.id!==q&&(q=et.id,oi=!0),ur||x!==C){ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),He.setValue(G,"projectionMatrix",C.projectionMatrix),He.setValue(G,"viewMatrix",C.matrixWorldInverse);const zn=He.map.cameraPosition;zn!==void 0&&zn.setValue(G,ut.setFromMatrixPosition(C.matrixWorld)),ft.logarithmicDepthBuffer&&He.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&He.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,oi=!0,Ca=!0)}if(F.isSkinnedMesh){He.setOptional(G,F,"bindMatrix"),He.setOptional(G,F,"bindMatrixInverse");const Nn=F.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),He.setValue(G,"boneTexture",Nn.boneTexture,jt))}F.isBatchedMesh&&(He.setOptional(G,F,"batchingTexture"),He.setValue(G,"batchingTexture",F._matricesTexture,jt),He.setOptional(G,F,"batchingIdTexture"),He.setValue(G,"batchingIdTexture",F._indirectTexture,jt),He.setOptional(G,F,"batchingColorTexture"),F._colorsTexture!==null&&He.setValue(G,"batchingColorTexture",F._colorsTexture,jt));const xi=tt.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&pt.update(F,tt,si),(oi||Yt.receiveShadow!==F.receiveShadow)&&(Yt.receiveShadow=F.receiveShadow,He.setValue(G,"receiveShadow",F.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ri.envMap.value=Ot,Ri.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&L.environment!==null&&(Ri.envMapIntensity.value=L.environmentIntensity),oi&&(He.setValue(G,"toneMappingExposure",J.toneMappingExposure),Yt.needsLights&&Gq(Ri,Ca),Et&&et.fog===!0&&Q.refreshFogUniforms(Ri,Et),Q.refreshMaterialUniforms(Ri,et,w,K,h.state.transmissionRenderTarget[C.id]),hc.upload(G,Bk(Yt),Ri,jt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(hc.upload(G,Bk(Yt),Ri,jt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&He.setValue(G,"center",F.center),He.setValue(G,"modelViewMatrix",F.modelViewMatrix),He.setValue(G,"normalMatrix",F.normalMatrix),He.setValue(G,"modelMatrix",F.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Nn=et.uniformsGroups;for(let zn=0,W1=Nn.length;zn<W1;zn++){const ro=Nn[zn];re.update(ro,si),re.bind(ro,si)}}return si}function Gq(C,L){C.ambientLightColor.needsUpdate=L,C.lightProbe.needsUpdate=L,C.directionalLights.needsUpdate=L,C.directionalLightShadows.needsUpdate=L,C.pointLights.needsUpdate=L,C.pointLightShadows.needsUpdate=L,C.spotLights.needsUpdate=L,C.spotLightShadows.needsUpdate=L,C.rectAreaLights.needsUpdate=L,C.hemisphereLights.needsUpdate=L}function Wq(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,L,tt){const et=xt.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),xt.get(C.texture).__webglTexture=L,xt.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,L){const tt=xt.get(C);tt.__webglFramebuffer=L,tt.__useDefaultFramebuffer=L===void 0};const wq=G.createFramebuffer();this.setRenderTarget=function(C,L=0,tt=0){T=C,I=L,R=tt;let et=!0,F=null,Et=!1,Mt=!1;if(C){const Ot=xt.get(C);if(Ot.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(G.FRAMEBUFFER,null),et=!1;else if(Ot.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(Ot.__hasExternalTextures)jt.rebindTextures(C,xt.get(C.texture).__webglTexture,xt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Lt=C.depthTexture;if(Ot.__boundDepthTexture!==Lt){if(Lt!==null&&xt.has(Lt)&&(C.width!==Lt.image.width||C.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}const zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);const $t=xt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[L])?F=$t[L][tt]:F=$t[L],Et=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?F=xt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?F=$t[tt]:F=$t,g.copy(C.viewport),V.copy(C.scissor),M=C.scissorTest}else g.copy(D).multiplyScalar(w).floor(),V.copy(st).multiplyScalar(w).floor(),M=St;if(tt!==0&&(F=wq),ht.bindFramebuffer(G.FRAMEBUFFER,F)&&et&&ht.drawBuffers(C,F),ht.viewport(g),ht.scissor(V),ht.setScissorTest(M),Et){const Ot=xt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ot.__webglTexture,tt)}else if(Mt){const Ot=L;for(let zt=0;zt<C.textures.length;zt++){const $t=xt.get(C.textures[zt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+zt,$t.__webglTexture,tt,Ot)}}else if(C!==null&&tt!==0){const Ot=xt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ot.__webglTexture,tt)}q=-1},this.readRenderTargetPixels=function(C,L,tt,et,F,Et,Mt,Qt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ot=Ot[Mt]),Ot){ht.bindFramebuffer(G.FRAMEBUFFER,Ot);try{const zt=C.textures[Qt],$t=zt.format,Lt=zt.type;if(!ft.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=C.width-et&&tt>=0&&tt<=C.height-F&&(C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Qt),G.readPixels(L,tt,et,F,Nt.convert($t),Nt.convert(Lt),Et))}finally{const zt=T!==null?xt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(G.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,L,tt,et,F,Et,Mt,Qt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ot=Ot[Mt]),Ot)if(L>=0&&L<=C.width-et&&tt>=0&&tt<=C.height-F){ht.bindFramebuffer(G.FRAMEBUFFER,Ot);const zt=C.textures[Qt],$t=zt.format,Lt=zt.type;if(!ft.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,pe),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Qt),G.readPixels(L,tt,et,F,Nt.convert($t),Nt.convert(Lt),0);const Te=T!==null?xt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(G.FRAMEBUFFER,Te);const Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await a0(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,pe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.deleteBuffer(pe),G.deleteSync(Fe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,L=null,tt=0){const et=Math.pow(2,-tt),F=Math.floor(C.image.width*et),Et=Math.floor(C.image.height*et),Mt=L!==null?L.x:0,Qt=L!==null?L.y:0;jt.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Mt,Qt,F,Et),ht.unbindTexture()};const Kq=G.createFramebuffer(),Pq=G.createFramebuffer();this.copyTextureToTexture=function(C,L,tt=null,et=null,F=0,Et=null){Et===null&&(F!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=F,F=0):Et=0);let Mt,Qt,Ot,zt,$t,Lt,pe,Te,Fe;const Ge=C.isCompressedTexture?C.mipmaps[Et]:C.image;if(tt!==null)Mt=tt.max.x-tt.min.x,Qt=tt.max.y-tt.min.y,Ot=tt.isBox3?tt.max.z-tt.min.z:1,zt=tt.min.x,$t=tt.min.y,Lt=tt.isBox3?tt.min.z:0;else{const xi=Math.pow(2,-F);Mt=Math.floor(Ge.width*xi),Qt=Math.floor(Ge.height*xi),C.isDataArrayTexture?Ot=Ge.depth:C.isData3DTexture?Ot=Math.floor(Ge.depth*xi):Ot=1,zt=0,$t=0,Lt=0}et!==null?(pe=et.x,Te=et.y,Fe=et.z):(pe=0,Te=0,Fe=0);const Me=Nt.convert(L.format),Yt=Nt.convert(L.type);let Ze;L.isData3DTexture?(jt.setTexture3D(L,0),Ze=G.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(jt.setTexture2DArray(L,0),Ze=G.TEXTURE_2D_ARRAY):(jt.setTexture2D(L,0),Ze=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,L.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,L.unpackAlignment);const fe=G.getParameter(G.UNPACK_ROW_LENGTH),si=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ur=G.getParameter(G.UNPACK_SKIP_PIXELS),oi=G.getParameter(G.UNPACK_SKIP_ROWS),Ca=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ge.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ge.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,zt),G.pixelStorei(G.UNPACK_SKIP_ROWS,$t),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Lt);const He=C.isDataArrayTexture||C.isData3DTexture,Ri=L.isDataArrayTexture||L.isData3DTexture;if(C.isDepthTexture){const xi=xt.get(C),Nn=xt.get(L),zn=xt.get(xi.__renderTarget),W1=xt.get(Nn.__renderTarget);ht.bindFramebuffer(G.READ_FRAMEBUFFER,zn.__webglFramebuffer),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,W1.__webglFramebuffer);for(let ro=0;ro<Ot;ro++)He&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.get(C).__webglTexture,F,Lt+ro),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.get(L).__webglTexture,Et,Fe+ro)),G.blitFramebuffer(zt,$t,Mt,Qt,pe,Te,Mt,Qt,G.DEPTH_BUFFER_BIT,G.NEAREST);ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(F!==0||C.isRenderTargetTexture||xt.has(C)){const xi=xt.get(C),Nn=xt.get(L);ht.bindFramebuffer(G.READ_FRAMEBUFFER,Kq),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,Pq);for(let zn=0;zn<Ot;zn++)He?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xi.__webglTexture,F,Lt+zn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xi.__webglTexture,F),Ri?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nn.__webglTexture,Et,Fe+zn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nn.__webglTexture,Et),F!==0?G.blitFramebuffer(zt,$t,Mt,Qt,pe,Te,Mt,Qt,G.COLOR_BUFFER_BIT,G.NEAREST):Ri?G.copyTexSubImage3D(Ze,Et,pe,Te,Fe+zn,zt,$t,Mt,Qt):G.copyTexSubImage2D(Ze,Et,pe,Te,zt,$t,Mt,Qt);ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ri?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ze,Et,pe,Te,Fe,Mt,Qt,Ot,Me,Yt,Ge.data):L.isCompressedArrayTexture?G.compressedTexSubImage3D(Ze,Et,pe,Te,Fe,Mt,Qt,Ot,Me,Ge.data):G.texSubImage3D(Ze,Et,pe,Te,Fe,Mt,Qt,Ot,Me,Yt,Ge):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,pe,Te,Mt,Qt,Me,Yt,Ge.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,pe,Te,Ge.width,Ge.height,Me,Ge.data):G.texSubImage2D(G.TEXTURE_2D,Et,pe,Te,Mt,Qt,Me,Yt,Ge);G.pixelStorei(G.UNPACK_ROW_LENGTH,fe),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,si),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ur),G.pixelStorei(G.UNPACK_SKIP_ROWS,oi),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ca),Et===0&&L.generateMipmaps&&G.generateMipmap(Ze),ht.unbindTexture()},this.initRenderTarget=function(C){xt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){I=0,R=0,T=null,ht.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const ty=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:lu,AddEquation:ZA,AddOperation:su,AdditiveBlending:QA,AgXToneMapping:pu,AlphaFormat:fp,AlwaysCompare:Ru,AlwaysDepth:Ka,AlwaysStencilFunc:mp,ArrayCamera:mh,BackSide:Gn,BasicDepthPacking:du,Box3:zi,BoxGeometry:bs,BufferAttribute:Be,BufferGeometry:Ee,ByteType:up,Cache:lc,Camera:Fp,CatmullRomCurve3:sc,CineonToneMapping:au,ClampToEdgeWrapping:HA,Color:wt,ColorManagement:de,ConstantAlphaFactor:nu,ConstantColorFactor:tu,Controls:yh,CubeCamera:Fu,CubeReflectionMapping:xs,CubeRefractionMapping:qs,CubeTexture:zp,CubeUVReflectionMapping:dr,CullFaceBack:lp,CullFaceFront:K1,CullFaceNone:w1,Curve:ih,CustomBlending:Q1,CustomToneMapping:cu,CylinderGeometry:nc,Data3DTexture:bl,DataArrayTexture:Mp,DataTexture:Xi,DefaultLoadingManager:hh,DepthFormat:lo,DepthStencilFormat:co,DepthTexture:ec,DirectionalLight:Eh,DoubleSide:ce,DstAlphaFactor:F1,DstColorFactor:X1,DynamicDrawUsage:Ip,EqualCompare:Eu,EqualDepth:Qa,EquirectangularReflectionMapping:hr,EquirectangularRefractionMapping:va,Euler:$n,EventDispatcher:BA,ExternalTexture:eS,Float32BufferAttribute:Xt,FloatType:Wn,FramebufferTexture:nh,FrontSide:Yi,Frustum:wr,GLSL3:Rp,GreaterCompare:mu,GreaterDepth:Ha,GreaterEqualCompare:Iu,GreaterEqualDepth:Za,Group:en,HalfFloatType:ri,HemisphereLight:kh,ImageLoader:dh,ImageUtils:bu,InstancedBufferAttribute:js,InstancedBufferGeometry:SS,InstancedInterleavedBuffer:X0,InstancedMesh:_i,IntType:Da,InterleavedBuffer:_p,InterleavedBufferAttribute:zl,KeepStencilOp:gs,Layers:Gp,LessCompare:Ju,LessDepth:Pa,LessEqualCompare:yp,LessEqualDepth:Rs,Light:cS,LinearFilter:In,LinearMipMapLinearFilter:hu,LinearMipmapLinearFilter:Ti,LinearMipmapNearestFilter:La,LinearSRGBColorSpace:NA,LinearToneMapping:ou,LinearTransfer:Rr,Loader:cc,LoadingManager:uh,MOUSE:ms,Material:XA,MathUtils:Ue,Matrix3:Ae,Matrix4:te,MaxEquation:B1,Mesh:me,MeshBasicMaterial:vp,MeshDepthMaterial:aS,MeshDistanceMaterial:Sh,MeshLambertMaterial:ph,MeshStandardMaterial:tA,MinEquation:N1,MirroredRepeatWrapping:kr,MixOperation:Au,MultiplyBlending:pp,MultiplyOperation:Ba,NearestFilter:We,NearestMipmapLinearFilter:fr,NearestMipmapNearestFilter:uu,NeutralToneMapping:Su,NeverCompare:fu,NeverDepth:wa,NoBlending:qi,NoColorSpace:JA,NoToneMapping:kA,NormalBlending:Is,NotEqualCompare:yu,NotEqualDepth:Na,Object3D:$e,ObjectSpaceNormalMap:ku,OctahedronGeometry:Hr,OneFactor:L1,OneMinusConstantAlphaFactor:iu,OneMinusConstantColorFactor:eu,OneMinusDstAlphaFactor:z1,OneMinusDstColorFactor:_1,OneMinusSrcAlphaFactor:Wa,OneMinusSrcColorFactor:Y1,OrthographicCamera:Uo,PCFShadowMap:Oa,PCFSoftShadowMap:P1,PMREMGenerator:ES,PerspectiveCamera:Bn,Plane:$i,PlaneGeometry:$A,Points:go,PointsMaterial:$u,PolyhedronGeometry:ic,Quaternion:Ne,RED_GREEN_RGTC2_Format:Tl,RED_RGTC1_Format:xl,REVISION:"180",RGBADepthPacking:Ep,RGBAFormat:on,RGBAIntegerFormat:Jr,RGBA_ASTC_10x10_Format:Jl,RGBA_ASTC_10x5_Format:dl,RGBA_ASTC_10x6_Format:kl,RGBA_ASTC_10x8_Format:fl,RGBA_ASTC_12x10_Format:El,RGBA_ASTC_12x12_Format:ml,RGBA_ASTC_4x4_Format:rl,RGBA_ASTC_5x4_Format:al,RGBA_ASTC_5x5_Format:ll,RGBA_ASTC_6x5_Format:cl,RGBA_ASTC_6x6_Format:pl,RGBA_ASTC_8x5_Format:Sl,RGBA_ASTC_8x6_Format:ul,RGBA_ASTC_8x8_Format:hl,RGBA_BPTC_Format:yl,RGBA_ETC2_EAC_Format:ol,RGBA_PVRTC_2BPPV1_Format:il,RGBA_PVRTC_4BPPV1_Format:nl,RGBA_S3TC_DXT1_Format:mr,RGBA_S3TC_DXT3_Format:yr,RGBA_S3TC_DXT5_Format:Ir,RGBFormat:Jp,RGB_BPTC_SIGNED_Format:Il,RGB_BPTC_UNSIGNED_Format:Rl,RGB_ETC1_Format:Al,RGB_ETC2_Format:sl,RGB_PVRTC_2BPPV1_Format:el,RGB_PVRTC_4BPPV1_Format:tl,RGB_S3TC_DXT1_Format:Er,RGFormat:_a,RGIntegerFormat:$a,Ray:wl,RedFormat:za,RedIntegerFormat:Xa,ReinhardToneMapping:ru,RenderTarget:ju,RepeatWrapping:Fi,ReverseSubtractEquation:H1,SIGNED_RED_GREEN_RGTC2_Format:gl,SIGNED_RED_RGTC1_Format:ql,SRGBColorSpace:wn,SRGBTransfer:Ie,Scene:Xp,ShaderChunk:oe,ShaderLib:Ci,ShaderMaterial:be,ShapeUtils:ac,ShortType:hp,Source:Ul,Sphere:DA,Spherical:uS,SrcAlphaFactor:Ga,SrcAlphaSaturateFactor:$1,SrcColorFactor:D1,StaticDrawUsage:Ml,SubtractEquation:Z1,SubtractiveBlending:cp,TOUCH:ys,TangentSpaceNormalMap:Vl,Texture:kn,TextureLoader:lS,Triangle:ai,UVMapping:Sp,Uint16BufferAttribute:Cr,Uint32BufferAttribute:Lp,UniformsLib:Tt,UniformsUtils:Lu,UnsignedByteType:gi,UnsignedInt101111Type:kp,UnsignedInt248Type:ao,UnsignedInt5999Type:dp,UnsignedIntType:fA,UnsignedShort4444Type:Ya,UnsignedShort5551Type:Fa,UnsignedShortType:Ts,VSMShadowMap:Di,Vector2:Kt,Vector3:Z,Vector4:Je,WebGLCoordinateSystem:Vi,WebGLCubeRenderTarget:zu,WebGLRenderTarget:Xn,WebGLRenderer:_h,WebGLUtils:Xh,WebGPUCoordinateSystem:xr,WebXRController:Fl,ZeroFactor:v1,createCanvasElement:gu},Symbol.toStringTag,{value:"Module"})),ey={floor:.01383,brick:.01139,stone:.02122,ivory:.00739,cliff:.0123};function ny(n,t,e){const i=`
    vec2 tileDx=dFdx(vMapUv),tileDy=dFdy(vMapUv);
    vec2 tileUV=vMapUv;
    vec3 faceN=normalize(vNormal);
    #ifdef DOUBLE_SIDED
      faceN*=gl_FrontFacing?1.:-1.;
    #endif
    mat3 stoneBasis=getTangentFrame(-vViewPosition,faceN,vMapUv);
    vec3 viewUV=normalize(vViewPosition)*stoneBasis;
    float reachUV=(1.-smoothstep(6.4,23.,length(vViewPosition)))*smoothstep(.069,.297,viewUV.z);
    float slopeUV=1.-clamp(viewUV.z,0.,1.);
    float mipUV=clamp(.5*log2(max(1.,1048576.*max(dot(tileDx,tileDx),dot(tileDy,tileDy))))-.35,0.,5.);
    if(reachUV>.002){
      // Intersect a short ray measured from the crown towards the joint.
      // Recesses are above the original fit only at the highest ridges.
      float relief=${t.toFixed(6)}*reachUV;
      vec2 slope=viewUV.xy*relief/max(.229,viewUV.z);
      vec2 originUV=vMapUv+slope*.229;
      float intervals=mix(${e?"5.,9.":"8.,19."},slopeUV);
      float width=1./intervals;
      float low=0.,high=0.,below=0.,above=1.;
      for(int i=0;i<${e?10:20};i++){
        high=min(1.,high+width);
        below=1.-textureLod(roughnessMap,originUV-slope*high,mipUV).r-high;
        if(below<.0)break;
        above=below;
        low=high;
      }
      for(int j=0;j<2;j++){
        float f=(low+high)*.5;
        float val=1.-textureLod(roughnessMap,originUV-slope*f,mipUV).r-f;
        if(val>0.){low=f;above=val;}
        else{high=f;below=val;}
      }
      float hit=mix(low,high,clamp(above/max(.00001,above-below),.0,1.));
      tileUV=originUV-slope*hit;
    }
    vec3 packedTile=textureGrad(roughnessMap,tileUV,tileDx,tileDy).rgb;
    vec3 tileColor=textureGrad(map,tileUV,tileDx,tileDy).rgb;
    float detailWeight=1.-smoothstep(5.,32.,length(vViewPosition));
    diffuseColor.rgb*=tileColor*mix(1.,.35+.65*packedTile.b,detailWeight);
  `;n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",i).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*packedTile.g;").replace("#include <normal_fragment_maps>",`
      vec3 mapN=textureGrad(normalMap,tileUV,tileDx,tileDy).xyz*2.-1.;
      mapN.xy*=normalScale;
      normal=normalize(tbn*mapN);
    `).replace("vec3 stoneBase=texture2D(map,vMapUv).rgb;","vec3 stoneBase=tileColor;").replace("float retention=runoffField","float retention=.173*(.601-packedTile.r)*nearDetail+runoffField")}const iy="./views/place-1.654186f8eb30.jpg",Ay="./views/place-2.f9163efe5ff0.jpg",sy="./views/place-3.970a152f0eb7.jpg",oy="./views/place-4.257ffcf18ec9.jpg",ry="./views/place-5.a15f23fd0aa0.jpg",ay="./views/place-6.ce4972559c47.jpg",ly="./views/place-7.cdb356945bdf.jpg",cy="./views/place-8.a84dfa1a78fb.jpg",py="./views/place-9.111893e1e49e.jpg",Sy="./views/place-10.628a83151c75.jpg",uy="./views/place-11.1592d742d168.jpg",hy="./views/place-12.7c9df7a94c07.jpg",dy="./views/place-13.1241c731d42e.jpg",ky="./views/place-14.7ffb4cd304d4.jpg",fy="./views/place-15.277fb98a1bd6.jpg",Jy="./views/place-16.d0144372a930.jpg",Ey="./views/place-17.d5ed0c701665.jpg",my="./views/place-18.12edef8829bd.jpg",yy="./views/place-19.feab9092cb30.jpg",Iy="./views/place-20.140a54c1ea00.jpg",Ry="./views/place-21.6187e463b6d2.jpg",xy="./views/place-22.623c9bba8426.jpg",qy="./views/place-23.8287d05afe96.jpg",Ty="./views/place-24.a0c4f51ad601.jpg",gy="./views/place-25.b64f661924a7.jpg",Vy="./views/place-26.aa039ce5fbe3.jpg",My="./views/place-27.073c24e669af.jpg",Uy="./views/place-28.c153bd5d2e5b.jpg",by="./views/place-29.419cdbcf81b9.jpg",jy="./views/place-30.397cdb10b4fb.jpg",Cy="./views/place-31.ebd55105d5c3.jpg",Oy="./views/place-32.d6990956eb0a.jpg",$h={type:"change"},RS={type:"start"},td={type:"end"},kc=new wl,ed=new $i,Gy=Math.cos(70*Ue.DEG2RAD),ln=new Z,vn=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xS=1e-6;class Wy extends yh{constructor(t,e=null){super(t,e),this.state=qe.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Ne,this._lastTargetPosition=new Z,this._quat=new Ne().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uS,this._sphericalDelta=new uS,this._scale=1,this._panOffset=new Z,this._rotateStart=new Kt,this._rotateEnd=new Kt,this._rotateDelta=new Kt,this._panStart=new Kt,this._panEnd=new Kt,this._panDelta=new Kt,this._dollyStart=new Kt,this._dollyEnd=new Kt,this._dollyDelta=new Kt,this._dollyDirection=new Z,this._mouse=new Kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ky.bind(this),this._onPointerDown=wy.bind(this),this._onPointerUp=Py.bind(this),this._onContextMenu=Ly.bind(this),this._onMouseWheel=Hy.bind(this),this._onKeyDown=Ny.bind(this),this._onTouchStart=By.bind(this),this._onTouchMove=vy.bind(this),this._onMouseDown=Qy.bind(this),this._onMouseMove=Zy.bind(this),this._interceptControlDown=Dy.bind(this),this._interceptControlUp=Yy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($h),this.update(),this.state=qe.NONE}update(t=null){const e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,A=this.maxAzimuthAngle;isFinite(i)&&isFinite(A)&&(i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),A<-Math.PI?A+=vn:A>Math.PI&&(A-=vn),i<=A?this._spherical.theta=Math.max(i,Math.min(A,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+A)/2?Math.max(i,this._spherical.theta):Math.min(A,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=ln.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const r=new Z(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new Z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(kc.origin.copy(this.object.position),kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kc.direction))<Gy?this.object.lookAt(this.target):(ed.setFromNormalAndCoplanarPoint(this.object.up,this.target),kc.intersectPlane(ed,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>xS||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xS||this._lastTargetPosition.distanceToSquared(this.target)>xS?(this.dispatchEvent($h),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const A=this.object.position;ln.copy(A).sub(this.target);let s=ln.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),A=t-i.left,s=e-i.top,o=i.width,r=i.height;this._mouse.x=A/o*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._rotateStart.set(i,A)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._panStart.set(i,A)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,A=t.pageY-e.y,s=Math.sqrt(i*i+A*A);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),A=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(A,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._panEnd.set(i,A)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,A=t.pageY-e.y,s=Math.sqrt(i*i+A*A);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function wy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ky(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Py(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(td),this.state=qe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=qe.DOLLY;break;case ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=qe.ROTATE}break;case ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(RS)}function Zy(n){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Hy(n){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(n.preventDefault(),this.dispatchEvent(RS),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(td))}function Ny(n){this.enabled!==!1&&this._handleKeyDown(n)}function By(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=qe.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=qe.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(RS)}function vy(n){switch(this._trackPointer(n),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=qe.NONE}}function Ly(n){this.enabled!==!1&&n.preventDefault()}function Dy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Fy="./media/Above-the-cloud-sea.8e042c8a0387.m4a",qS=3,Oo=n=>n*qS,ts=n=>n/qS,Vn=ts(1.74),es=ts(9.81),nd=ts(2.26),TA=qS,zy=.184;function Xy(n,t,e,i){const A=[];for(let s=0;s<=e;s++){const o=s/e;for(let r=0;r<=e;r++){const l=r/e,c=[(1-l)*(1-o),l*(1-o),l*o,(1-l)*o],a=[0,0,0],p=[0,0,0],u=[0,0,0];for(let d=0;d<4;d++)for(let f=0;f<3;f++)a[f]+=c[d]*t[d].p[f],p[f]+=c[d]*t[d].norm[f];for(let d=0;d<4;d++){const{p:f,norm:h}=t[d],m=(f[0]-a[0])*h[0]+(f[1]-a[1])*h[1]+(f[2]-a[2])*h[2];for(let E=0;E<3;E++)u[E]+=h[E]*c[d]*m}const S=1/(Math.hypot(...p)||1);for(let d=0;d<3;d++)p[d]*=S,a[d]+=.739*u[d];const k=A.length;if(A.push({p:a,m:p}),r&&s){const d=A[k-e-2],f=A[k-e-1],h=A[k-1];n.face(d.p,f.p,a,h.p,i,null,[d.m,f.m,p,h.m])}}}}function _y(n,t,e,i){n.customProgramCacheKey=()=>"weathered-gneiss",n.onBeforeCompile=A=>{Object.assign(A.uniforms,{rockCliff:{value:t.map},rockRelief:{value:t.normalMap},mossFace:{value:e.map},mossRelief:{value:e.normalMap},cracks:{value:i}});const s=`varying vec3 bedrock,bedNormal;
`;A.vertexShader=s+A.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bedrock=position;
      bedNormal=normal;
    `),A.fragmentShader=s+`
      uniform sampler2D rockCliff,rockRelief,mossFace,mossRelief,cracks;
      vec3 swatch(sampler2D s,vec3 p,vec3 a){
        return texture2D(s,p.yz).rgb*a.x+texture2D(s,p.zx).rgb*a.y+texture2D(s,p.xy).rgb*a.z;
      }
      vec3 chips(sampler2D s,vec3 p,vec3 a){
        vec2 x=texture2D(s,p.yz).xy-.5;
        vec2 y=texture2D(s,p.zx).xy-.5;
        vec2 z=texture2D(s,p.xy).xy-.5;
        return a.x*vec3(0.,x)+a.y*vec3(y.y,0.,y.x)+a.z*vec3(z,0.);
      }
    `+A.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 bn=normalize(bedNormal);
      vec3 wt=pow(abs(bn),vec3(3.43));
      wt/=max(.001,dot(wt,vec3(1.)));
      vec3 grain=swatch(cracks,bedrock*.433,wt);
      vec3 grainB=swatch(cracks,bedrock*4.41,wt);
      vec3 strata=bedrock*.374;
      strata.y*=1.45;
      vec3 gneiss=swatch(rockCliff,strata,wt);
      vec3 teeth=swatch(rockCliff,strata*4.86,wt);
      vec3 lichen=swatch(mossFace,bedrock*.611,wt);
      float col=dot(gneiss,vec3(.27,.58,.15));
      float shoreline=1.-smoothstep(-.109,.132,bedrock.y+.079*(grain.x-.5));
      float lobe=bn.y*.389+grain.r*.543+grainB.g*.197+.14*vColor.g+.093*grain.b;
      float carpet=smoothstep(.777,.903,lobe)*(1.-.86*shoreline);
      vec3 grey=mix(gneiss,vec3(col),.738)*vec3(1.336,1.323,1.214);
      vec3 blade=lichen*vec3(.743,.718,.444)*(.718+.389*grainB.r);
      grey*=.491+.809*grainB.g+.842*teeth.b;
      float base=.567+.433*smoothstep(-.201,.212,bedrock.y);
      diffuseColor.rgb=mix(grey,blade,carpet)*base*(.828+.327*vColor.r)*(1.-.57*shoreline);
    `).replace("#include <normal_fragment_maps>",`
      vec3 fault=chips(rockRelief,strata,wt)+.58*chips(rockRelief,strata*4.86,wt);
      vec3 tuft=chips(mossRelief,bedrock*.611,wt);
      vec3 detail=mix(fault*1.74,tuft*1.531,carpet);
      normal=normalize(normal+mat3(viewMatrix)*(detail-bn*dot(bn,detail)));
      roughnessFactor=mix(.863,.232,shoreline);
    `)}}function $y(n){const t=n.lights||[];for(const k of n.fittings||[]){const{type:d,x:f,y:h,z:m,r:E}=k,J=d===0?(E-.145)/.184:1;t.push([f,h+(d===2?1.391:d===1?1.16:J*1.221),m,-J])}if(!t.length)return null;const e=112,i=42,A=112,s=e*i*A,o=3.25,r=new Uint16Array(s*4),l=new Float32Array(s*4).fill(1e6),c=Math.ceil((1+t.length)/64),a=new Float32Array(64*c*4),p=(k,d)=>Math.max(0,Math.min(d-1,k));t.forEach(([k,d,f,h],m)=>{a.set([k,d,f,h],4*(m+1));const E=k/o+e*.5,J=d/o,y=f/o+A*.5;for(let I=p(Math.floor(E)-1,e);I<=p(Math.floor(E)+1,e);I++)for(let R=p(Math.floor(J)-1,i);R<=p(Math.floor(J)+1,i);R++)for(let T=p(Math.floor(y)-1,A);T<=p(Math.floor(y)+1,A);T++){const q=Math.abs(I+.5-E),x=Math.abs(R+.5-J),g=Math.abs(T+.5-y);if((Math.max(0,q-.5)**2+Math.max(0,x-.5)**2+Math.max(0,g-.5)**2)*o*o>9.61)continue;const M=(q*q+x*x+g*g)/Math.abs(h),b=(I+e*(R+i*T))*4;for(let j=0;j<4;j++)if(!(M>l[b+j])){for(let O=3;O>j;O--)l[b+O]=l[b+O-1],r[b+O]=r[b+O-1];l[b+j]=M,r[b+j]=m+1;break}}});const u=new bl(r,e,i,A);u.format=Jr,u.type=Ts,u.magFilter=u.minFilter=We,u.needsUpdate=!0;const S=new Xi(a,64,c,on,Wn);return S.needsUpdate=!0,console.log("Local lighting: "+t.length+" sources"),{lampCells:{value:u},lampTable:{value:S}}}const tI=`
  uniform highp usampler3D lampCells;
  uniform highp sampler2D lampTable;
  vec3 nearbyLamps(vec3 p,vec3 n,vec3 colour,float rough,float metal){
    ivec3 box=ivec3(floor(p*(1./3.25)+vec3(56.,.0,56.)));
    if(any(lessThan(box,ivec3(0)))||any(greaterThanEqual(box,ivec3(112,42,112))))return vec3(0.);
    vec3 toEye=cameraPosition-p;
    float distance2=dot(toEye,toEye);
    if(distance2>15376.)return vec3(0.);
    uvec4 ids=texelFetch(lampCells,box,0);
    vec3 V=toEye*inversesqrt(max(.0001,distance2)),sum=vec3(.0);
    for(int j=0;j<4;j++){
      int index=int(ids[j]);
      if(index==0)break;
      vec4 src=texelFetch(lampTable,ivec2(index%64,index/64),0);
      vec3 offset=src.xyz-p;
      float s=abs(src.w);
      float d2=dot(offset,offset);
      float radius2=min(9.352,s*s*8.64);
      if(d2>=radius2)continue;
      vec3 L=offset*inversesqrt(d2+.0001);
      float incidence=max(.0,dot(n,L));
      float fall=(1.-smoothstep(.063,radius2,d2))*s*s/(d2+.194);
      vec3 flux=src.w>.0?vec3(1.378,.531,.134):vec3(.084,.269,.327);
      vec3 h=normalize(V+L+.00002);
      float cosH=max(dot(n,h),0.);
      float reflectance=.034+.313*metal+.117*pow(1.-max(dot(n,V),0.),5.);
      float spec=pow(cosH,mix(144.,8.,rough))*reflectance;
      float flutter=.975+.025*sin(float(index)*7.79+2.33*pondClock);
      vec3 diffuse=colour*(.137+.851*incidence)*(1.-.53*metal);
      sum+=flux*fall*flutter*(diffuse+vec3(spec*(.17+incidence)*(.56+.67*metal)));
    }
    return sum*(1.-smoothstep(6084.,15376.,distance2));
  }
`;function eI(n,t,e){n.customProgramCacheKey=()=>"amber-filigree",n.onBeforeCompile=i=>{i.uniforms.chimney={value:e},i.uniforms.wickTime=t.time,i.vertexShader=`varying vec3 vPane;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vPane=vec3(uv,position.x*1.47+position.z*.739+position.y*.276);
    `),i.fragmentShader=`varying vec3 vPane; uniform sampler2D chimney; uniform float wickTime;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=(vPane.xy-vec2(.5,.401))*vec2(1.,1.63);
      vec3 grime=texture2D(chimney,vPane.xy*vec2(.46,.757)+vPane.z*.092).rgb;
      float burn=sin(wickTime*4.11+vPane.z*3.8)+.36*sin(wickTime*9.67+vPane.z*2.6);
      vec2 w=p-vec2(.042*burn*p.y,.072*burn);
      float flame=exp(-11.*abs(w.x)-5.6*abs(w.y));
      float smokey=smoothstep(.54,.91,vPane.y-.14*grime.x);
      float edge=smoothstep(.0,.21,.5-abs(p.x))*smoothstep(.0,.153,vPane.y);
      float core=.039+(.21+.77*edge)*(.49+.62*grime.r)*(1.-.682*smokey);
      vec3 glow=mix(vec3(.713,.263,.077),vec3(1.78,.827,.232),1.-smoothstep(.0,.809,length(p)));
      outgoingLight=outgoingLight*.081+glow*core*(.964+.103*burn)+vec3(6.14,4.1,1.59)*flame;
      #include <opaque_fragment>
    `)}}const id=`
vec3 rosePattern(vec2 p,float w,out float divider){
      // The glass and projected light share one pearl, amber and deep teal palette.
      float index=floor(p.x*.5+.5);
      p.x-=index*2.;
      float style=mod(index,5.);

      vec2 u=p;
      p+=.0027*sin(p.yx*63.+2.*cos(p.xy*25.+style));
      vec2 diamond=vec2(p.x+p.y*.8,p.x-p.y*.8);
      vec2 id=floor(diamond*9.);
      float age=fract(sin(dot(id,vec2(13.47,43.19))+style)*4266.4);
      vec2 grid=.5-abs(fract(diamond*9.)-.5);
      float lead=min(grid.x,grid.y)*.09;
      vec3 ground=vec3(.007,.055,.064);
      vec3 flower=vec3(.066,.364,.348);
      vec3 honey=vec3(.807,.324,.027);
      vec3 pearl=vec3(.763,.421,.095);
      vec3 panel=mix(ground,vec3(.024,.201,.193),smoothstep(.14,.975,age));
      if(age>.935)panel=mix(honey,pearl,.52);
      float spacing=style==1.||style==3.?.73:.896;
      vec2 q=vec2(p.x,mod(p.y+.026,spacing)-spacing*.5);
      float d=length(q),a=atan(q.y,q.x+.000001);
      float n=style==1.?5.:style==2.?3.:style==4.?6.:4.;
      a+=mod(floor((p.y+.026)/spacing),2.)*1.5708/n;
      float petal=abs(cos(n*a));
      float rosette=.198+.093*sqrt(petal);
      // A band of small inset pieces, then alternating leaves and a boss.
      if(d<.338){
        float spoke=petal*d/n;
        float ring=abs(d-.307);
        float fine=min(abs(d-.109),abs(d-.061));
        lead=min(min(abs(d-.338),abs(d-rosette)),min(ring,fine));
        panel=ground;
        if(d>.307){
          panel=cos(a*4.*n)>.0?pearl:honey;
          lead=min(lead,abs(cos(a*4.*n))*.023);
        }else if(d>.109){
          float lobe=cos(n*a);
          float vein=abs(sin(a*n))*d/n;
          float tip=.124+.124*petal;
          panel=d>rosette?ground:lobe<0.?mix(pearl,honey,.54):flower;
          if(d<tip)panel=mix(panel,lobe<0.?ground:pearl,.45);
          lead=min(lead,min(spoke,abs(d-tip)*.66));
          if(d<tip){
            lead=min(lead,vein);
            float eyelet=length(vec2(vein*.78,d-.188));
            if(eyelet<.024)panel=lobe<0.?pearl:honey;
            lead=min(lead,abs(eyelet-.024));
          }
          if(d>rosette){
            float filigree=length(vec2(spoke,d-.271));
            lead=min(lead,abs(filigree-.022));
            if(filigree<.022)panel=pearl;
          }
        }else{
          panel=d<.038?1.26*pearl:d<.061?flower:honey;
          lead=min(lead,abs(d-.038));
          if(d>.061)lead=min(lead,spoke);
        }
      }
      if(abs(p.x)>.356){
        float edge=abs(p.x)-.356;
        vec2 bead=vec2(edge-.072,mod(p.y,.148)-.074);
        float inset=abs(bead.x)+abs(bead.y)*.762;
        panel=inset<.023?flower:inset<.052?honey:edge<.019||edge>.122?pearl:ground;
        lead=min(min(abs(edge-.123),abs(edge-.019)),min(abs(inset-.052),abs(inset-.023)));
      }
      float face=smoothstep(.0026-w*.44,.0055+w*.49,lead);
      float striae=sin(88.*u.x+4.*sin(u.y*27.))*sin(68.*u.y+u.x*24.);
      float bubbles=sin(462.*u.y+4.*sin(u.x*149.))*cos(364.*u.x+1.9*sin(u.y*246.));
      float patina=.7+.49*age+.116*striae+.12*bubbles*(1.-smoothstep(.003,.011,w));
      panel*=patina*(1.-smoothstep(.34,.54,abs(u.x))*.52);
      panel=mix(mix(vec3(.003,.003,.003),panel,face),ground*.57+flower*.139+pearl*.089,smoothstep(.015,.086,w));
  divider=lead;
  return panel;
}
vec3 roseDye(vec2 p,float w){
  float edge;
  return rosePattern(p,w,edge);
}
`;function Ad(n,t=!1){n.customProgramCacheKey=()=>t?"cloister-rose":"lancet-rose",n.onBeforeCompile=e=>{e.vertexShader=`varying vec2 lightUV;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      lightUV=uv;
    `),e.fragmentShader=id+`varying vec2 lightUV; uniform sampler2D giltNoise;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float pixelGlass=max(fwidth(lightUV.x),fwidth(lightUV.y));
      vec3 glassSeeds=texture2D(giltNoise,lightUV*.793).rgb;
      vec3 bubbles=texture2D(giltNoise,lightUV*4.68+glassSeeds.rg*.037).rgb;
      vec3 oldPane=texture2D(giltNoise,lightUV*.218+.002*bubbles.gr).rgb;
      vec2 panelUV=lightUV+.0026*(glassSeeds.gr-.5);
      float lead;
      vec3 panel=rosePattern(panelUV,pixelGlass,lead);
      float line=1.-smoothstep(.0021-.4*pixelGlass,.0044+.63*pixelGlass,lead);
      float sharp=1.-smoothstep(.005,.064,pixelGlass);
      float glassFace=(1.-line)*sharp;
      float crest=(1.-smoothstep(.0003,.00197+pixelGlass*.47,abs(lead-.0049)))*sharp;
      float caustic=smoothstep(.592,.802,bubbles.r*.47+glassSeeds.g*.26+oldPane.g*.27);
      float pitting=.191+1.43*glassSeeds.r+1.04*(bubbles.g-.5);
      panel*=max(.22,pitting)*mix(.45,1.53,oldPane.r);
      vec3 ridgeColor=vec3(.615,.326,.068)*(.43+.83*bubbles.r);
      diffuseColor.rgb=mix(panel,ridgeColor,crest*.69);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec2 bead=vec2(dFdx(lead),dFdy(lead))/max(pixelGlass,.0015);
      vec3 wobble=(glassSeeds.gbr-.5)*.183+(bubbles-.5)*.141;
      normal=normalize(normal+wobble+vec3(bead,.0)*crest*.67);
      metalnessFactor=.038+.783*line*sharp;
      roughnessFactor=.134+.209*glassSeeds.g+.161*line;
    `).replace("#include <opaque_fragment>",`
      float front=gl_FrontFacing?1.:0.;
      float backing=mix(.668,.251,front)*(.465+oldPane.g);
      vec3 transmitted=panel*(backing+caustic*glassFace*(1.59-1.06*front));
      vec3 goldTrace=crest*ridgeColor*(.115+.49*caustic);
      outgoingLight=outgoingLight*.284+transmitted+goldTrace;
      outgoingLight=min(outgoingLight,mix(vec3(3.63,2.85,1.73),vec3(1.53,1.234,.933),front));
      #include <opaque_fragment>
    `)}}const _=Math.PI*2,{sin:Ct,cos:vt,sqrt:nI,hypot:Oi,abs:cn,max:gA,min:ze}=Math,Go=(n,t=0,e=1)=>ze(e,gA(t,n)),pn=(n,t,e)=>n+(t-n)*e;function se(n){let t=n>>>0;return(e=0,i=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,e+(i-e)*(t/4294967296))}const ve=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],ci=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Xe=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],VA=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Sn=n=>Xe(n,1/(Oi(n[0],n[1],n[2])||1)),Bt=(n,t,e,i,A)=>[n+e*Ct(i),A,t+e*vt(i)];function Ht(n,t,e=0){const i=Ct(e),A=vt(e);return(s,o,r)=>[n+A*s+i*r,o,t-i*s+A*r]}const Dt=(n,t)=>typeof n=="number"?n*t:Xe(n,t),ge=n=>new wt(n).toArray(),sd=[0,1,0],iI=[0,-1,0],fc=157286;class od{constructor(t,e,i,A){this.parent=t,this.material=e,this.wash=null,this.cast=i,this.receive=A,this.v=this.i=0,this.data=new Float32Array(fc*11),this.index=new Uint32Array(fc*2)}flush(){if(!this.v)return;const t=new Ee,e=new _p(this.data.slice(0,this.v*11),11);for(const[A,s,o]of[["position",3,0],["normal",3,3],["uv",2,6],["color",3,8]])t.setAttribute(A,new zl(e,s,o));t.setIndex(new Be(this.index.slice(0,this.i),1)),t.computeBoundingSphere();const i=new me(t,this.material);i.castShadow=this.cast,i.receiveShadow=this.receive,i.name=this.material.name,this.parent.add(i),this.v=this.i=0}put(t,e,i,A,s){const o=this.v++*11,r=this.data;r[o]=t[0],r[o+1]=t[1],r[o+2]=t[2],r[o+3]=e[0],r[o+4]=e[1],r[o+5]=e[2],r[o+6]=i,r[o+7]=A,typeof s=="number"?r[o+8]=r[o+9]=r[o+10]=s:(r[o+8]=s[0],r[o+9]=s[1],r[o+10]=s[2]),this.wash&&(r[o+8]*=this.wash[0],r[o+9]*=this.wash[1],r[o+10]*=this.wash[2])}face(t,e,i,A,s=1,o=null,r=null,l=null){this.v+4>fc&&this.flush();const c=r?r[0]:Sn(VA(ci(e,t),ci(A,t)));if(!o){const S=cn(c[1])>.68,k=S||cn(c[0])<cn(c[2])?0:2,d=S?2:1;o=[t[k],t[d],e[k],e[d],i[k],i[d],A[k],A[d]]}const a=this.v,p=this.i,u=this.index;this.put(t,c,o[0],o[1],l?l[0]:s),this.put(e,r?r[1]:c,o[2],o[3],l?l[1]:s),this.put(i,r?r[2]:c,o[4],o[5],l?l[2]:s),this.put(A,r?r[3]:c,o[6],o[7],l?l[3]:s),u[p]=a,u[p+1]=a+1,u[p+2]=a+2,u[p+3]=a,u[p+4]=a+2,u[p+5]=a+3,this.i+=6}tri(t,e,i,A=1,s=null,o=null,r=null){this.v+3>fc&&this.flush();const l=s?s[0]:Sn(VA(ci(e,t),ci(i,t)));r||(r=[t[0],t[2],e[0],e[2],i[0],i[2]]);const c=this.v;this.put(t,l,r[0],r[1],o?o[0]:A),this.put(e,s?s[1]:l,r[2],r[3],o?o[1]:A),this.put(i,s?s[2]:l,r[4],r[5],o?o[2]:A),this.index[this.i++]=c,this.index[this.i++]=c+1,this.index[this.i++]=c+2}}function AI(n,t,e,i,A,s,o,r,l,c,a,p){const u=ze(o*.22,ze(s*c,r*p)*.108,.036),S=Ct(e*.613+i*2.17+A*1.38),k=u*(.762+.194*S),d=(J,y)=>{const I=s*.5*pn(1,c,J)-y,R=r*.5*pn(1,p,J)-y,T=ze(.31*I,.31*R,k*(1.156+.361*S)),q=(x,g)=>t(e+x,i+o*J,A+a*J+g);return[q(-I+T,R),q(I-T,R),q(I,R-T),q(I,-R+T),q(I-T,-R),q(-I+T,-R),q(-I,-R+T),q(-I,R-T)]},f=d(0,0),h=d(1-k/o,0),m=d(1,k),E=(J,y)=>{n.face(J[0],J[1],J[2],J[7],y),n.face(J[7],J[2],J[3],J[6],y),n.face(J[6],J[3],J[4],J[5],y)};E(m,Dt(l,1.035)),E(f.slice().reverse(),Dt(l,.74));for(let J=0;J<8;J++){const y=(J+1)%8;n.face(f[J],f[y],h[y],h[J],Dt(l,J%2?1.08:1)),n.face(h[J],h[y],m[y],m[J],Dt(l,1.114+.081*Ct(J*5.79+S*11)))}}function H(n,t,e,i,A,s,o,r,l=1,c=1,a=0,p=1){if(n.cutStone&&s>.142&&r>.153&&o>.052&&ze(c,p)>.34&&gA(s,r,o)>.345)return AI(n,t,e,i,A,s,o,r,l,c,a,p);const u=e-s/2,S=e+s/2,k=A-r/2,d=A+r/2,f=e-s*c/2,h=e+s*c/2,m=A-r*p/2+a,E=A+r*p/2+a,J=t(u,i,d),y=t(S,i,d),I=t(S,i,k),R=t(u,i,k),T=t(f,i+o,E),q=t(h,i+o,E),x=t(h,i+o,m),g=t(f,i+o,m);n.face(J,y,q,T,l),n.face(y,I,x,q,l),n.face(I,R,g,x,l),n.face(R,J,T,g,l),n.face(T,q,x,g,Dt(l,1.035)),n.face(R,I,y,J,Dt(l,.74))}function At(n,t,e,i,A,s=1,o=0,r=_,l=!0){let c=i[0][0];for(let a=1;a<i.length;a++){const[p,u,S=1]=i[a-1],[k,d,f=1]=i[a],h=d-u,m=k-p,E=Oi(m,h);if(E<1e-6)continue;const J=m/E,y=-h/E,I=(u+d)/2,R=Dt(s,S),T=Dt(s,f),q=R===T?null:[R,R,T,T];for(let x=0;x<A;x++){const g=pn(o,r,x/A),V=pn(o,r,(x+1)/A),M=[Ct(g)*J,y,vt(g)*J],b=[Ct(V)*J,y,vt(V)*J];if(d<1e-4||u<1e-4)d<1e-4?n.tri(Bt(t,e,u,g,p),Bt(t,e,u,V,p),[t,k,e],R,[M,b,sd]):n.tri([t,p,e],Bt(t,e,d,V,k),Bt(t,e,d,g,k),T,[iI,b,M]);else{const j=g*I,O=V*I;n.face(Bt(t,e,u,g,p),Bt(t,e,u,V,p),Bt(t,e,d,V,k),Bt(t,e,d,g,k),R,[j,c,O,c,O,c+E,j,c+E],l?[M,b,b,M]:null,q)}}c+=E}}function Wo(n,t,e,i,A,s,o,r=.89,l=0,c=_,a=0){const p=Math.max(1,Math.round((c-l)*(i+.5*a)/(s*3))),u=Oi(s,a),S=s/u,k=d=>[Ct(d)*S,-a/u,vt(d)*S];for(let d=0;d<o;d++){const f=pn(l,c,d/o),h=pn(l,c,(d+1)/o),m=d*p/o,E=(d+1)*p/o,J=.926+.074*Ct(d*5.317+t*.437+A);n.frieze.face(Bt(t,e,i,f,A),Bt(t,e,i,h,A),Bt(t,e,i+a,h,A+s),Bt(t,e,i+a,f,A+s),r*J,[m,0,E,0,E,1,m,1],[k(f),k(h),k(h),k(f)])}}function Br(n,t,e,i,A,s,o,r=.85){const l=Math.max(1,Math.round(s/(o*3))),c=e-.5*s,a=e+.5*s;n.frieze.face(t(c,i,A),t(a,i,A),t(a,i+o,A),t(c,i+o,A),r,[0,0,l,0,l,1,0,1])}function rt(n,t,e,i,A=i,s=1,o=5){const r=Sn(ci(e,t)),l=cn(r[1])>.997?[1,0,0]:sd,c=Sn(VA(l,r)),a=VA(c,r),p=Oi(...ci(e,t)),u=k=>ve(Xe(c,Ct(k)),Xe(a,vt(k)));let S=u(0);for(let k=1;k<=o;k++){const d=u(_*k/o);n.face(ve(t,Xe(S,i)),ve(t,Xe(d,i)),ve(e,Xe(d,A)),ve(e,Xe(S,A)),s,[0,0,i,0,i,p,0,p],[S,d,d,S]),S=d}}function eA(n,t,e,i,A=1,s=0){const o=(c,a,p)=>{const u=a.map(([S,k])=>[e+S*A,k*A]);At(c,t,i,u,6,p,s,_+s,!1)},r=n.lamp.parent,l=r.scale.x;n.lights?.push([r.position.x+t*l,r.position.y+(e+.315*A)*l,r.position.z+i*l,A*l]),o(n.brass,[[0,.082],[.034,.14],[.057,.158],[.068,.197],[.096,.211],[.136,.198]],.865),o(n.gold,[[.112,.198],[.125,.207],[.14,.198]],.73),o(n.iron,[[.536,.232],[.565,.249],[.578,.296],[.604,.288]],1.097),o(n.gold,[[.537,.237],[.554,.248],[.563,.244]],.93),o(n.copper,[[.599,.294],[.624,.234],[.651,.217],[.739,.095],[.764,.059]],1.026),o(n.brass,[[.751,.06],[.764,.092],[.779,.076],[.834,.04],[.866,.056],[.939,0]],1.049);for(let c=0;c<6;c++){const a=s+_*c/6,p=a+_/6,u=(d,f,h=0)=>Bt(t,i,d*A,a+(p-a)*h,e+f*A),S=(d,f,h,m,E=1)=>rt(d,f,h,m*A,m*A,E,4);n.lamp.face(u(.178,.128),u(.178,.128,1),u(.237,.541,1),u(.237,.541),1,[0,0,1,0,1,1,0,1]),rt(n.iron,u(.193,.086),u(.249,.56),.014*A,.016*A,1,5),rt(n.brass,u(.295,.601),u(.068,.748),.011*A,.01*A,.942,4);const k=(d,f)=>{const m=.178+.059*((f-.128)/.413),E=u(m,f),J=u(m,f,1);return ve(ve(Xe(E,1-d),Xe(J,d)),[.009*A*Ct((a+p)*.5),0,.009*A*vt((a+p)*.5)])};for(const d of[0,1]){const f=d===0?1:-1;S(n.brass,k(d,.335),k(d+.119*f,.418),.008,.93),S(n.brass,k(d+.119*f,.418),k(.5,.502),.008,.89),S(n.iron,k(d,.231),k(.5,.156),.008,.89),S(n.gold,k(d+.116*f,.52),k(.5,.458),.005,.972)}S(n.iron,k(.5,.499),k(.5,.54),.014),S(n.brass,u(.285,.581),u(.308,.514),.009),rt(n.gold,u(.308,.517),u(.297,.467),.019*A,.004*A,1.093,5)}}function sI(){const t=se(247196),e=new Uint8Array(256*256*4),i=[4,8,16,32,64,128,256].map(s=>{const o=Float32Array.from({length:s*s},()=>t(-1,1)),r=(l,c)=>o[l%s+c%s*s];return(l,c)=>{const a=l*s/256,p=c*s/256,u=a|0,S=p|0;let k=a-u,d=p-S;return k=k*k*(3-2*k),d=d*d*(3-2*d),pn(pn(r(u,S),r(u+1,S),k),pn(r(u,S+1),r(u+1,S+1),k),d)}});for(let s=0;s<256;s++)for(let o=0;o<256;o++){const r=(o+s*256)*4;let l=0,c=0;for(let a=0;a<i.length;a++){const p=i[a](o,s);l+=p*Math.pow(.68,a),c+=p*Math.pow(.82,6-a)}e[r]=255*Go(.5+.32*l),e[r+1]=255*Go(.5+.26*c),e[r+2]=Math.floor(255*t()),e[r+3]=255}const A=new Xi(e,256,256);return A.minFilter=Ti,A.magFilter=In,A.generateMipmaps=!0,A.wrapS=A.wrapT=Fi,A.needsUpdate=!0,A}function oI(){const t=se(783429),e=new Uint8Array(384*384*4),i=new Uint8Array(384*384*4);for(let s=0;s<895;s++){const o=t(0,384),r=t(0,384),l=t(0,_),c=Ct(l),a=vt(l),p=t(.021,.046)*384,u=p*t(.317,.681),S=t(.457,1),k=t(.868,1.078),d=t(-.521,.541),f=t(-.386,.455);for(let h=Math.floor(r-p);h<r+p;h++)for(let m=Math.floor(o-p);m<o+p;m++){const E=m-o,J=h-r,y=(E*c+J*a)/p,I=(E*a-J*c)/u;if(Math.abs(y)**1.62+I*I>1)continue;const T=((m+384)%384+384*((h+384)%384))*4,q=Go(S*(.871+y*.15+(I>0?.102:0)+(cn(I)<.073?.12:0)));e[T]=255*Go(q*k),e[T+1]=255*q,e[T+2]=255*q*.913,e[T+3]=255;const x=d+(I>0?.263:-.263),g=f-.16*y,V=x*a+g*c,M=-x*c+g*a;i[T]=127.5*(1+V),i[T+1]=127.5*(1+M),i[T+2]=127.5*(1+nI(gA(.001,1-V*V-M*M))),i[T+3]=255}}const A=s=>{const o=new Xi(s,384,384);return o.wrapS=o.wrapT=Fi,o.magFilter=In,o.minFilter=Ti,o.generateMipmaps=!0,o.needsUpdate=!0,o};return{map:A(e),normalMap:A(i)}}async function rI(n,t){const{tex:e,time:i}=n,[A,s,o,r,l,c,a]=await Promise.all([e("ivory",.303,.303),e("moss",.37,.37),e("stone",.31,.31),e("floor",.48,.48),e("grass",.32,.32),e("bark",.8,.8),e("cliff")]);n.mossFiber=s.map;const p=n.dustPattern=sI();function u(h,m,E="",J=!0,y=!0){const I=new tA({name:h,vertexColors:!0,...m});if(E==="leadglass")Ad(I);else if(E&&E!=="leaf"&&E!=="crown"){if(I.onBeforeCompile=R=>{R.uniforms.stainMap={value:p},R.vertexShader=`varying vec3 vPriory;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPriory=position;`);const T=`
          vec2 wall = vec2(vPriory.x * .89 + vPriory.z * .31, vPriory.y);
          vec2 side = vec2(vPriory.z * .93 - vPriory.x * .35, vPriory.y);
          float rain = texture2D(stainMap, wall * vec2(.227,.023)).r
                     * texture2D(stainMap, side * vec2(.3,.010)).r;
          float grains = texture2D(stainMap, wall * .73 + side*.38).g;
          float grime = texture2D(stainMap, vPriory.xz * .112 + vPriory.y * vec2(.05,.028)).r;
        `,q=E==="jadeStone"?`
          vec2 slate=vPriory.xz+vPriory.y*vec2(.83,.25);
          vec3 dust=texture2D(stainMap,slate*.578).rgb;
          vec3 grain=texture2D(stainMap,slate*2.148).rgb;
          vec2 veinUV=slate*.162+.066*(dust.rg-.45)+.017*(grain.br-.47);
          float seam=abs(texture2D(stainMap,veinUV).x-.474);
          float quartz=1.-smoothstep(.006,.059,seam);
          diffuseColor.rgb*=.436+.584*dust.g+.322*grains+.324*grain.x;
          diffuseColor.rgb+=vec3(.046,.077,.072)*quartz*quartz*(.51+.6*dust.r);
        `:E==="leafGold"?`
          // Broken sheets of gold over a dark ochre bole. Hairline joints
          // and pitting leave small patches of substrate exposed.
          vec2 uvG=vec2(wall.x+side.x*.374,vPriory.y+.221*side.x);
          vec3 wear=texture2D(stainMap,uvG*1.573).rgb;
          vec2 seam=abs(fract(uvG*2.71+wear.r*.034)-.5);
          float leaf=1.-.31*smoothstep(.487,.5,max(seam.x,seam.y));
          float worn=smoothstep(.37,.818,.41*grime+.28*grains+.65*wear.x+.27*rain);
          vec3 foil=vec3(1.,.671,.212)*(.876+.523*wear.z);
          diffuseColor.rgb*=leaf*mix(foil,vec3(.289,.149,.046),worn*worn);
        `:E==="oldbrass"?`
          float bloom=smoothstep(.36,.75,.37*grains+.46*grime+.56*rain);
          diffuseColor.rgb *= mix(vec3(.63,.47,.31),vec3(.32,.48,.49),bloom*.69)*(.78+.4*grains);
        `:E==="copper"?`
          vec3 copperFine=texture2D(stainMap, vPriory.xz*.913 + vPriory.y*vec2(.84,.519)).rgb;
          vec3 copperPits=texture2D(stainMap, vPriory.xz*.231 + side*.48).rgb;
          float sea=smoothstep(.22,.718,copperFine.y*.29+copperPits.x*.41+rain*.667);
          float ox=smoothstep(.225,.698,.41*grime+.26*grains+.282*rain+.25*sea);
          vec3 rawMetal=mix(vec3(.076,.063,.043),vec3(.34,.226,.149),copperPits.x);
          vec3 green=mix(vec3(.079,.083,.076),vec3(.228,.267,.231),sea);
          diffuseColor.rgb *= mix(rawMetal,green,ox*.49)*(.643+.62*grains+.28*copperFine.z);
        `:E==="ground"?`
          float ly = texture2D(stainMap, vPriory.xz * .044).r;
          diffuseColor.rgb *= mix(vec3(.45,.455,.376), vec3(1.12,1.07,1.04),
            smoothstep(.14,.50,ly*.7 + grime*.3));
          if (dot(vPriory.xz,vPriory.xz)>22801. && vPriory.z>0. &&
              vPriory.x>-.541*vPriory.z && vPriory.z>.078*vPriory.x) {
            vec2 dirt=texture2D(stainMap,vPriory.xz*.156).rg;
            float pavingPatina=smoothstep(.262,.645,.22*grime+.59*dirt.x+.305*dirt.y);
            diffuseColor.rgb *= mix(vec3(.327,.288,.24),vec3(.925,.913,.862),pavingPatina);
          }
        `:`
          float damp = 1.-smoothstep(.25,3.2+grime*3.,vPriory.y);
          vec2 stains=texture2D(stainMap,vPriory.xz*.162+vPriory.y*.008).rg;
          float scar = smoothstep(.218,.683,rain+.139*grains);
          float soil = clamp( .52*scar+.615*damp*(.35+grime)+.25*(1.-grime),0.,.88);
          float runs = smoothstep(.522,.880,.35*grime+.64*stains.x+.168*stains.y+.08*grains);
          diffuseColor.rgb *= mix(vec3(.99,.985,.971),vec3(.35,.328,.298),soil);
          diffuseColor.rgb *= mix(vec3(1.),vec3(.477,.454,.416),runs);
          float patina=smoothstep(.43,.756,grime*.6+rain*.42+stains.y*.26+grains*.079);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.53,.435),patina*.68);
          // Rain leaches the old mortar on the southern face. Mineral bands
          // cling to the lower courses and washed-out iron stains to the top.
          if (dot(vPriory.xz,vPriory.xz)>22801. && vPriory.z>0. &&
              vPriory.x>-.541*vPriory.z && vPriory.z>.078*vPriory.x) {
            float salts=smoothstep(.24,.71,.34*stains.g+.26*grains+.51*rain);
            float scab=smoothstep(.267,.674,grime*.41+.56*stains.x+.24*rain);
            vec3 dust=mix(vec3(.51,.413,.347),vec3(1.112,1.071,.98),salts);
            diffuseColor.rgb*=dust*mix(vec3(1.),vec3(.485,.436,.414),scab*.82);
            diffuseColor.rgb+=vec3(.047,.041,.034)*salts*salts;
          }
        `;R.fragmentShader=`uniform sampler2D stainMap;
varying vec3 vPriory;
`+R.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+T+q)},E==="relief"&&n.frieze){const R=I.onBeforeCompile;I.onBeforeCompile=T=>{R(T),T.fragmentShader=T.fragmentShader.replace("#include <metalnessmap_fragment>",`
            #include <metalnessmap_fragment>
            vec3 cut=texture2D(map,vMapUv).rgb;
            float raised=smoothstep(.11,.42,cut.r)*smoothstep(.077,.225,cut.r-cut.b);
            float gilded=raised*smoothstep(.462,.774,.71*grime+.52*grains);
            metalnessFactor+=.657*gilded;
            roughnessFactor=mix(roughnessFactor,.313,gilded);
            diffuseColor.rgb*=mix(vec3(1.),vec3(1.28,1.014,.518),gilded);
          `)}}I.customProgramCacheKey=()=>"upper-city-v2-"+E}else(E==="leaf"||E==="crown")&&(I.onBeforeCompile=R=>{R.uniforms.tBreeze=i,R.vertexShader=`uniform float tBreeze;
`+R.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float w = sin(position.z*1.47 + position.x*.37 + tBreeze*1.51);
          transformed.xz += vec2(.032,.016) * sin(position.y*1.73+position.z*.42+tBreeze*2.32+w) * min(position.y,.93);
        `),E==="leaf"&&(R.fragmentShader=R.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            diffuseColor.rgb *= vec3(.667,.677,.676)*(.73+.53*vPrioryLeaf);
          `),R.vertexShader=`varying float vPrioryLeaf;
`+R.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vPrioryLeaf=uv.y;`),R.fragmentShader=`varying float vPrioryLeaf;
`+R.fragmentShader)},I.customProgramCacheKey=()=>"upper-city-"+E);return new od(t,I,J,y)}const S=(h,m,E)=>new wt().setRGB(h,m,E),k={gold:u("Worn gold leaf / burnished edge",{color:16775132,roughness:.293,metalness:.637,envMapIntensity:1.21,emissive:7947014,emissiveIntensity:.33,side:ce},"leafGold"),relic:u("Fractured limestone / incised dial",{...o,normalScale:new Kt(.77,.77),color:S(1.74,1.839,1.804),side:ce,roughness:.96},"ground"),enamel:u("Night jade / cloisonné",{color:2638918,metalness:.247,roughness:.472,side:ce},"jadeStone"),aether:u("Sunstone / inlaid pearl",{color:16772533,emissive:16767118,emissiveIntensity:.71,metalness:.26,roughness:.29,side:ce},"",!1),prism:u("Aquamarine / sacred crystal",{color:9883344,emissive:7587529,emissiveIntensity:.436,roughness:.143,metalness:.42,envMapIntensity:1.56,side:ce},"",!1),schist:u("Gneiss / submerged shore",{roughness:.881}),straw:u("Woven straw and windfall",{color:16109453,roughness:.923,side:ce}),egg:u("Porcelain shell / river kite",{color:16314321,roughness:.456}),linen:u("Dyed flax / banners",{side:ce,roughness:.93}),oak:u("Seasoned oak / joinery",{...c,color:S(1.84,1.58,1.3),roughness:.85}),shell:u("Ashlar / high hall",{...A,normalScale:new Kt(.73,.73),color:S(1.63,1.66,1.94)},"walls"),frieze:u("Acanthus / pierced limestone",{map:n.frieze||null,bumpMap:n.frieze||null,bumpScale:.041,color:S(1.39,1.467,1.6),roughness:.772,side:ce},"relief"),trim:u("Dressed limestone / reveals",{...A,color:S(1.49,1.46,1.71),normalScale:new Kt(.43,.43)},"walls"),terrace:u("Foundation / paving",{...r,color:S(1.76,2.05,2.19)},"ground"),dark:u("Plinths / shaded courses",{...o,color:S(1.95,2.13,2.41)},"walls"),moss:u("Lichen / coping",{...s,color:S(.913,.883,.674)},"ground"),bed:u("Herb garden / cover",{...l,color:S(.49,.77,.42)},"ground",!1),birch:u("Silver birch / papery bark",{...c,normalScale:new Kt(.51,.38),roughness:.95}),rootwood:u("Ancient roots / wet heartwood",{...c,color:S(.736,.693,.554),roughness:.938}),bark:u("Bentwood and bark",{...c,color:S(1.1,1.1,.85)}),copper:u("Oxidised metal / domes",{color:12632756,roughness:.578,metalness:.39},"copper"),brass:u("Cast bronze / gilded edges",{color:10323814,side:ce,roughness:.68,metalness:.46},"oldbrass"),iron:u("Lead / wrought fittings",{color:3747363,roughness:.5,metalness:.48}),glass:u("Leaded rose glass",{roughness:.39,side:ce,metalness:.036,envMapIntensity:.28},"leadglass",!1),lamp:u("Amber lanterns",{color:16764272,emissive:16755019,emissiveIntensity:1.26,roughness:.188},"",!1),crown:u("Interior leaf clusters",{side:ce,roughness:.843,alphaTest:.503,...oI()},"crown"),foliage:u("Hanging ivy / grove",{side:ce,roughness:.84},"leaf"),grass:u("Grass / wildflowers",{side:ce,roughness:.85},"leaf",!1)};for(const h of[k.terrace,k.trim,k.dark,k.shell,k.relic])h.cutStone=!n.compact;k.lights=n.lights=[],eI(k.lamp.material,n,p),n.botany&&(k.sprouts=n.botanicalAnchors={ferns:[],bushes:[],vines:[]}),k.rootwood.material.onBeforeCompile=h=>{h.uniforms.colony={value:p},h.uniforms.poolMoss={value:s.map},h.vertexShader=`varying vec2 rootUv;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 rootUv=uv;`),h.fragmentShader=`varying vec2 rootUv;uniform sampler2D colony,poolMoss;
`+h.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float ridge=texture2D(colony,rootUv*.372).r;
      vec3 velvet=texture2D(poolMoss,rootUv*.613).rgb;
      float flakes=texture2D(colony,rootUv*2.133).g;
      float mossEdge=smoothstep(.843,1.166,ridge*.65+vColor.g*.516+flakes*.112);
      diffuseColor.rgb=mix(diffuseColor.rgb,velvet*vec3(.396,.513,.283)*(.617+flakes*.696),mossEdge);
    `)},k.rootwood.material.customProgramCacheKey=()=>"rooted-abbey",k.aether.material.onBeforeCompile=h=>{h.uniforms.solarPulse=i,h.vertexShader=`varying float glint;uniform float solarPulse;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      glint=.893+.277*sin(.924*solarPulse+.211*position.x+.116*position.z);
    `),h.fragmentShader=`varying float glint;
`+h.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=glint;
    `)},k.aether.material.customProgramCacheKey=()=>"inlaid-sunstone",k.prism.material.onBeforeCompile=h=>{h.uniforms.driftTime=i,h.vertexShader=`uniform float driftTime;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float lift=.836*driftTime+.163*position.x+.113*position.z;
      transformed.y+=.114*sin(lift);
    `),h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=.081+1.28*vColor.rgb;
    `)},k.prism.material.customProgramCacheKey=()=>"faceted-crystal",_y(k.schist.material,a,s,p);const d=k.egg.material;d.customProgramCacheKey=()=>"speckled-ivory-shell",d.onBeforeCompile=h=>{h.uniforms.spots={value:p},h.fragmentShader=`uniform sampler2D spots;
`+h.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 mottled=texture2D(spots,vEggTex*vec2(3.59,3.92)).rgb;
      vec3 specks=texture2D(spots,vEggTex*13.1+.04*mottled.gr).rgb;
      float ocelli=smoothstep(.694,.801,.541*mottled.g+.539*specks.r);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.27,.118,.05),ocelli)*(.736+.58*mottled.r);
    `),h.fragmentShader=`varying vec2 vEggTex;
`+h.fragmentShader,h.vertexShader=`varying vec2 vEggTex;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vEggTex=uv;`)};const f=k.birch.material;return f.customProgramCacheKey=()=>"woodland-birch",f.onBeforeCompile=h=>{h.uniforms.scars={value:p},h.fragmentShader=`uniform sampler2D scars;
`+h.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 barkUV = vMapUv * vec2(.48, 1.86);
      float knot = texture2D(scars,barkUV*vec2(1.3,.51)).g;
      float stripe = texture2D(scars,barkUV*vec2(1.63,4.2)+.09*knot).r;
      float flakes = smoothstep(.64,.82,stripe*.79+knot*.3);
      vec3 silver = vec3(.48,.456,.377)*(.66+knot*.78);
      diffuseColor.rgb = mix(silver+.56*diffuseColor.rgb, diffuseColor.rgb*.69, flakes);
    `)},k.flush=()=>{for(const h of Object.values(k))h instanceof od&&h.flush()},k}const{cos:wo,sin:nA,atan2:aI}=Math;function lI(n,t){n.nests=[];const e=new en;e.name="Cornice rookeries",n.scene.add(e),t.flush();for(const A of Object.values(t))A.parent&&(A.parent=e);const i=se(971632);for(const A of[13,2,4,6,7,9,11,24,26,29,31,32]){const s=n.halls[A],o=aI(s.x,s.z)+.047*nA(A),r=s.datum+s.H+.079,l=s.x+(s.r+1.286)*nA(o),c=s.z+(s.r+1.286)*wo(o),a=Ht(l,c,o),p=i(.317,.404);H(t.trim,a,0,r-.208,-.414,1.21,.179,1.971,.813,.91),H(t.dark,a,0,r-.292,-.39,1.034,.109,1.747,.727);for(const S of[-1,1]){rt(t.trim,a(.336*S,r-1.79,-1.385),a(.336*S,r-.24,.267),.136,.114,.649,7),H(t.trim,a,S*.52,r-.134,-.337,.126,.184,1.83,.784),H(t.gold,a,S*.52,r-.069,.583,.137,.037,.072,.926);for(let k=0;k<5;k++){const d=i(.168,.682);rt(t.moss,a(S*.507,r,.426-k*.154),a(S*.605,r-d,.667-k*.178),.039,.008,.569,5)}}At(t.moss,l,c,[[r-.062,p*.86],[r+.04,p],[r+.087,p*.896],[r+.055,p*.665],[r+.048,0]],23,.72);for(let S=0;S<115;S++){const k=S*2.399964,d=i(.012,.171),f=(.768+d)*p+i(-.046,.053),h=T=>a((f+.014*nA(T*3))*nA(k+T),r+d+.021*nA(S+T*2.2),f*wo(k+T)),m=i(.443,1.28),E=i(.009,.019),J=S%4?t.oak:t.bark,y=h(i(-.889,-.467)),I=h(0),R=h(i(.36,1.16));rt(J,y,I,E*.66,E,m,4),rt(J,I,R,E,E*.273,m,4),S%4===0&&rt(J,I,a(p*1.297*nA(k+.421),r+d+.047,p*1.185*wo(k+.421)),E*.58,.001,m,4)}At(t.straw,l,c,[[r+.039,p*.89],[r+.117,p*.734],[r+.105,p*.536],[r+.105,0]],36,[.409,.318,.153]);const u=se(592152+A);for(let S=0;S<636;S++){const k=S*2.399964,d=p*Math.sqrt(u(.009,1.18)),f=Math.min(1,Math.max(0,(d/p-.44)/.46)),h=r+.106+(.04+.023*nA(3*k))*f+u(-.012,.013),m=u(.033,.176),E=u(-.026,.023),J=u(-.022,.022),y=q=>a(d*nA(k)+m*q*wo(k)+J*q*q*nA(k),h+E*q+.013*q*q,d*wo(k)-m*q*nA(k)+J*q*q*wo(k)),I=u(.459,1.36)*(.6+.39*f),R=[I,I*u(.482,.789),I*u(.223,.39)],T=u(.0013,.0042);rt(t.straw,y(-1),y(0),T*.39,T,R,3),rt(t.straw,y(0),y(1),T,T*.09,R,3)}if(t.sprouts)for(const S of[-1,1])for(let k=0;k<18;k++){const d=a(S*.554,r+.048,.428-.062*k);t.sprouts.vines.push([...d,o+S*1.28,u(.136,.441)])}for(let S=0;S<3;S++){const[k,d,f]=a(-.169+S*.077,r+.131,-.107-.043*(S%2));At(t.egg,k,f,[[d-.033,0],[d-.03,.016],[d-.022,.026],[d-.012,.031],[d,.033],[d+.014,.032],[d+.024,.029],[d+.036,.022],[d+.044,.011],[d+.047,0]],22,[1.06,1.08,1.04])}n.nests.push({id:A,x:l,y:r+.116,z:c,a:o})}t.flush()}function cI(n){const t=Ht(n.x,n.z,n.a);return[t(-.917,n.y+.568,.857),t(.031,n.y+.091,.02)]}const{sin:xe,cos:un,max:rd,PI:Ps,atan2:pI}=Math,{smoothstep:MA}=Ue,Jc=Z;function SI(){const n=[],t=[],e=[],i=[],A=[];function a(f,h,m,E,J=0){return n.push(f,h,m),t.push(...new wt(E).toArray()),e.push(J),i.push([.5,.5]),e.length-1}function p(f,h,m,E,J,y,I,R=0,T=10,q=0){for(let g=0;g<=10;g++)for(let V=0;V<=T;V++){const M=_*V/T,b=Ps*g/10,j=xe(b)*(1-q*un(b)),O=a(f+E*un(M)*j,h+J*xe(M)*j,m+y*un(b),I,R);V&&g&&A.push(O-T-2,O-1,O,O,O-T-1,O-T-2)}}function u(f,h,m,E,J,y=1){const I=a(...f,J,y);for(const R of[h,m,E])a(...R,J,y);A.push(I,I+1,I+2,I,I+2,I+3)}const S=[[-.536,.078,.013,.009],[-.442,.054,.073,.053],[-.336,.036,.118,.088],[-.216,.016,.153,.126],[-.082,.003,.173,.154],[.046,.002,.181,.161],[.138,.008,.173,.158],[.213,.033,.15,.145],[.268,.059,.124,.124],[.308,.092,.11,.122],[.344,.131,.115,.134],[.392,.157,.119,.12],[.444,.158,.104,.101],[.481,.148,.086,.082],[.513,.134,.056,.052],[.529,.136,.027,.028],[.536,.133,.002,.003]],k=24;for(let f=0;f<S.length;f++){const[h,m,E,J]=S[f];for(let y=0;y<k;y++){const I=_*y/k,R=MA(xe(I),.23,.795)*(1-MA(h,.071,.321)),T=new wt(15657693).lerp(new wt(7438731),R);T.multiplyScalar(.845+.138*xe(I)+.037*un(I*3+f));const q=a(E*un(I),m+J*xe(I),h,T,2),x=y===k-1?q-k+1:q+1;f&&A.push(q-k,x-k,x,x,q,q-k)}}p(0,.134,.574,.047,.034,.133,13207858,2,13,.53),p(0,.111,.571,.043,.017,.117,10245405,2,13,.45),p(0,.108,.653,.024,.018,.027,10499861,2,9),p(0,.121,.69,.013,.021,.023,12748854,2,9,-.18);for(const f of[-1,1]){p(.103*f,.174,.419,.012,.032,.047,4799791,2,13,.25),p(.111*f,.176,.424,.012,.022,.024,12753746,2,13),p(.118*f,.176,.424,.009,.016,.017,1052686,2,12),p(.125*f,.183,.428,.0038,.004,.004,16777203,2,7),p(.041*f,.149,.55,.005,.005,.015,4795164,2,7),p(.072*f,-.158,-.046,.024,.072,.033,15657693,3,8),p(.072*f,-.244,-.048,.011,.103,.012,12219432,3,9),p(.071*f,-.337,.006,.036,.009,.077,11892274,3,9);for(let J=-1;J<=1;J++)p(.071*f+J*.026,-.342,.041,.008,.006,.064,13802063,3,6);const h=(J,y,I)=>[J*f,y,I],m=J=>[.082+1.228*J,.098+.083*xe(J*Ps),.22+.14*xe(J*3.8)-.325*J*J],E=(J,y,I)=>{const[R,T,q]=m(J);return h(R+I+y*(.031+.136*J),T-y*.073+.044*xe(y*Ps),q-y*(.417*(1-J*J)+.112))};for(let J=0;J<26;J++){const y=J/26,I=(J+1)/26,R=J>20?2701642:J%2?10596023:9280937,T=(q,x,g,V,M)=>{const b=q===0?0:.007,j=a(...E(y,q,-b),M,1);a(...E(I,q,b),M,1),a(...E(I,x,-V),M,1),a(...E(y,x+.013,V),M,1);for(let O=0;O<4;O++){i[j+O]=[O===0||O===3?0:1,O<2?q:x];for(let K=0;K<3;K++)t[(j+O)*3+K]*=O<2?g:g*.839}A.push(j,j+1,j+2,j,j+2,j+3)};T(0,.297,1.047,0,R),T(.273,.654,.928,-.005,R),T(.624,.924,1.017,.002,J>17?1385784:R),T(.904,1.027,.979,.012,J>20&&J<24?15657693:J>17?1385784:14079947)}for(let J=0;J<6;J++){const y=.029*J;u(h(.014,.032,-.291),h(.093,.028,-.279),h(y+.037,.013,-.674+.063*J/6),h(y,.015,-.68+.06*J/6),J%2?15657693:13684933,0)}}const d=new Ee;return d.setAttribute("position",new Xt(n,3)),d.setAttribute("color",new Xt(t,3)),d.setAttribute("part",new Xt(e,1)),d.setAttribute("uv",new Xt(i.flat(),2)),d.setIndex(A),d.computeVertexNormals(),d}function uI(n){return new be({side:ce,vertexColors:!0,uniforms:{skyRay:{value:n||new Jc(.866,.477,.152)}},vertexShader:`
    attribute float part;
    attribute vec4 motion;
    varying vec3 pigment,wp,skinN,restP;
    varying vec2 vane;
    varying float zone;
    uniform vec3 skyRay;
    flat varying float birdKey;
    void main(){
      vec3 p=position;
      float phase=motion.x,fold=motion.z;
      vec3 N=normal;
      vane=uv;
      restP=position;
      zone=part;
      if(part==1.){
        float wing=sign(p.x),span=abs(p.x);
        float flap=.154+motion.y*.744*sin(phase);
        float fore=flap+.24+.33*motion.y*sin(phase-.88);
        float wrist=max(0.,span-.654);
        float elbow=span-wrist;
        p.x=wing*(cos(flap)*elbow+cos(fore)*wrist);
        p.y+=sin(flap)*elbow+sin(fore)*wrist;
        float t=clamp((span-.081-.08*uv.y)/1.241,0.,1.);
        float f=uv.y;
        // Arc the folded wing over the flank. The outmost black primaries
        // cross behind the tail and expose their pale, split tips.
        float width=.1+.086*sin(3.14159265*pow(t,.713))-.057*t;
        float edge=sin(3.14159265*f);
        vec3 rest=vec3(wing*(width+.029*edge-.014*f-.012*t),.176-.143*t-f*(.172-.098*t)+.024*edge,
          .225-t*.82-f*(.195-.12*t));
        p=mix(p,rest,fold);
        vec3 lifted=vec3(-wing*sin(fore),cos(fore),.29-.63*f);
        vec3 closed=vec3(wing,.691-.866*f,-.05-.447*t);
        N=normalize(mix(lifted,closed,fold));
      }else if(part==2.){
        float neck=smoothstep(.138,.408,p.z);
        float turn=fold*(.418*sin(phase*.164)+.309*cos(.105*phase))*neck;
        mat2 turnHead=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
        p.xz=turnHead*(p.xz-vec2(0.,.257))+vec2(0.,.257);
        N.xz=turnHead*N.xz;
        p.y+=fold*(.066+.023*sin(.324*phase))*neck;
      }else if(part==3.){
        p.yz=mix(vec2(-.056+p.y*.22,-.231+p.y*.53),p.yz,smoothstep(.0,.67,fold));
      }else N=vec3(.143*sign(p.x),1.,-.063);
      skinN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*N);
      birdKey=-1.-float(gl_InstanceID);
      pigment=color*motion.w;
      wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`
    varying vec3 pigment,wp,skinN,restP;
    varying vec2 vane;
    varying float zone;
    uniform vec3 skyRay;
    flat varying float birdKey;
    void main(){
      vec3 v=normalize(cameraPosition-wp);
      vec3 n=normalize(skinN);
      if(dot(v,n)<0.)n=-n;
      float l=max(0.,dot(n,skyRay));
      float rim=pow(1.-abs(dot(n,v)),3.);
      vec3 coat=pigment;
      float belly=smoothstep(-.183,.113,restP.y);
      if(zone==1.){
        float edge=abs(vane.x-.5);
        float shaft=1.-smoothstep(.009,.028+fwidth(vane.x),edge);
        float layer=cos((vane.y+.029*edge)*138.)*(1.-smoothstep(.0,.035,fwidth(vane.y)));
        float border=smoothstep(.32,.49,edge);
        coat*=.95+.17*shaft+.106*layer-.24*border;
      }else if(zone==2.){
        vec2 p=vec2(restP.x+.694*restP.y,restP.z);
        float down=sin(217.*p.x+1.16*sin(177.*p.y))*cos(p.y*251.);
        coat*=(.726+.274*belly)*(.987+.071*down*(1.-smoothstep(.004,.027,fwidth(p.y))));
      }
      vec3 light=vec3(.239,.292,.362)*(.84+.38*n.y)+vec3(1.436,1.15,.871)*(.12+.88*l);
      bool darkEye=zone==2.&&coat.r<.094&&restP.z>.364&&restP.y>.141;
      float shine=pow(max(0.,dot(n,normalize(v+skyRay))),darkEye?84.:16.);
      float sheen=mix(.036,.442,float(darkEye))*shine;
      vec3 finalColor=light*coat+vec3(1.,.958,.864)*sheen+rim*coat*vec3(.19,.16,.13);
      // Opaque bird fragments do not use coverage in this float target.
      // Negative alpha indexes the previous position for temporal AA.
      gl_FragColor=vec4(finalColor,birdKey);
    }`})}const TS=[[158,108,21,.095,.051],[202,67,17,.79,-.042],[118,131,16,-.62,.066],[173,91,18,2.61,-.058],[217,26,15,-1.05,.042],[138,119,14,-2.12,.058]];function ad(n,t){const e=t%2?1:-1,i=[[0,0,0],[.17,1.22,4.2],[1.1,4.6,10],[11,10,22],[21,18,38],[20,21,58],[1,23,69],[-20,19,54],[-20,16,37],[-8,11,20],[-.71,3.19,8],[0,.53,2.55],[0,0,0]],A=new sc(i.map(([p,u,S])=>new Jc(n.x+un(n.a)*p*e+xe(n.a)*S,n.y+.101+u,n.z-xe(n.a)*p*e+un(n.a)*S))),s=39+t%5*5.327,o=10+t%3*2.514,r=new Jc,l=new Jc,c=A.points[0],a={p:r};return p=>{const u=((p-24.7+t*18.91)%s+s)%s,S=rd(0,(u-o)/(s-o)),k=.079,f=(S<k?S*S/(2*k):S>1-k?1-k-(1-S)**2/(2*k):S-k/2)/(1-k);u<=o?r.copy(c):A.getPointAt(f,r),A.getTangentAt(f,l);const h=u<o?1-MA(u,o-.64,o):MA(S,.933,.999);return a.yaw=u<o?n.a+Ps*(1-MA(u,.88,o-.89)):pI(l.x,l.z),a.pitch=u<o?0:-Math.asin(l.y)*(1-h)*.77-.28*h*(1-h),a.bank=e*xe(Ps*S)*.42,a.fold=h,a.activity=u<o?1-h:rd(.57+.402*xe(p*1.22+t),1-MA(S,.11,.28),MA(S,.83,.96)),a.perched=u<o-.64,a}}function gS(n){const[t,e,,i,A]=TS[0],s=n-25.5,o=i+A*s,r=e+3.3*xe(.27*s),l=t+3.22*xe(.13*s);return[[(l+8)*xe(o-.143),r+3.72,(l+8)*un(o-.143)],[(l-4)*xe(o-.038),r-1.16,(l-4)*un(o-.038)]]}async function hI(n){const t=se(77131),e=SI(),i=new js(new Float32Array(640),4);i.setUsage(Ip),e.setAttribute("motion",i);const A=new _i(e,uI(n.sun),160);A.name="Ivory kites • thermal flocks and returning parents",A.instanceMatrix.setUsage(Ip),A.frustumCulled=!1,A.userData.noBake=!0,n.scene.add(A);const s=[];TS.forEach(([p,u,S,k,d],f)=>{for(let h=0;h<S;h++){const m=Math.floor((h+1)/2),E=h%2?1:-1;s.push({r:p+E*m*2.254+t(-.56,.56),a:k-Math.sign(d)*m*3.13/p+t(-.004,.004),speed:d,y:u+.31*m+t(-1.58,1.58),i:h,size:t(.852,1.28),seed:t(0,_),group:f})}});const o=n.birdMotion=new Xi(new Float32Array(640),160,1,on,Wn),r=new $e,l=[];let c=0;const a=(p,u,S,k,d,f,h,m,E,J,y)=>{r.position.set(p,u,S),r.rotation.set(d,k,f,"YXZ"),r.scale.setScalar(ts(h)),r.updateMatrix();const I=A.instanceMatrix.array,R=c*16+12,T=o.image.data;T[c*4]=I[R]-p,T[c*4+1]=I[R+1]-u,T[c*4+2]=I[R+2]-S,A.setMatrixAt(c,r.matrix),i.setXYZW(c++,m,E,J,y)};n.updates.push(p=>{!l.length&&n.nests&&n.nests.forEach((S,k)=>l.push(ad(S,k))),c=0;const u=p-25.5;for(const S of s){const k=.341*u+S.seed,d=S.a+u*S.speed+.009*xe(.74*k),f=S.r+3.22*xe(.13*u+S.group)+.83*un(k),h=S.y+3.3*xe(.27*u+S.group)+1.18*un(k*.917),m=.154*xe(2*k)+Math.sign(S.speed)*.192;a(f*xe(d),h,f*un(d),d+Math.sign(S.speed)*Ps*.5,.084*un(k),m,S.size,10.21*p/S.size+S.seed,.067+.891*MA(xe(k*2.4),-.16,.74),0,.839)}for(let S=0;S<3;S++){const k=.56*u+S*2.27,d=.095+u*.051-[.114,.089,.103][S]+.004*xe(k),f=158+3.22*xe(.13*u)+[4.08,5.83,.13][S]+.62*un(k),h=108+3.3*xe(.27*u)+[2.16,1.34,2.22][S]+.377*xe(k);a(f*xe(d),h,f*un(d),d+Ps*.5+.059*un(k),-.063*xe(k),.237*un(k),1.357-S*.097,10.178*p+S,.07+.743*MA(un(k),-.28,.77),0,.733)}l.forEach((S,k)=>{const{p:d,yaw:f,pitch:h,bank:m,activity:E,fold:J}=S(p);if(a(d.x,d.y,d.z,f,h,m,.944,12.22*p+k,E,J,.93),k%3===0){const y=n.nests[k];a(y.x+un(y.a)*.207,y.y+.066,y.z-xe(y.a)*.207,y.a-1.44,0,0,.71,9.17*p,0,1,.687)}}),o.needsUpdate=!0,A.count=c,A.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0})}const dI=Object.freeze(Object.defineProperty({__proto__:null,buildLife:hI,colonyRoute:ad,flockView:gS,groups:TS},Symbol.toStringTag,{value:"Module"})),Qs=[{start:.106,spout:.417,end:.181,middle:111.16},{start:1.414,spout:.993,end:1.141,middle:108.49},{start:2.477,spout:2.127,end:2.367,middle:110.71},{start:-1.203,spout:-1.469,end:-1.745,middle:111.08},{start:-2.386,spout:-2.737,end:-3.016,middle:108.26}],iA=Qs.flatMap(n=>[{tier:2,y:81,a:n.start,b:n.spout,r:82.25,lip:93.84,target:n.middle,level:58.164},{tier:1,y:58,a:n.spout,b:n.end,r:n.middle,lip:119.83,target:133.7,level:32.66}]);function Ec(n,t,e=0){return n>0&&Qs.some(i=>Math.abs(Math.atan2(Math.sin(t-(n===2?i.spout:i.end)),Math.cos(t-(n===2?i.spout:i.end))))*(n===2?88:115)<1.32+e)}function Mn(n,t,e,i=0){if(!n)return!1;const A=Math.hypot(t,e);if(A<(n===2?81:107)-2-i)return!1;const s=Math.atan2(t,e);for(const{tier:o,a:r,b:l,r:c,lip:a}of iA)if(n===o&&(Math.abs(c-A)<1.04+i&&s>=Math.min(r,l)&&s<=Math.max(r,l)||Math.hypot((s-r)*c,A-c)<(o===2?1.1:2.08)+i||Math.abs(s-l)*A<1.2+i&&A>=c-1.2-i&&A<a+i))return!0;return!1}const{sin:mc,cos:yc,atan2:Ic,abs:Un,hypot:Rc,min:kI,max:fI,floor:JI,PI:ld}=Math,vr=(n,t,e)=>fI(t,kI(n,e)),Ke=n=>Ic(mc(n),yc(n)),Pe=(n,t,e)=>[t*mc(n),e,t*yc(n)],cd=[0,ld/2];function VS(n,t,e,i,A,s,o,r,l){s*=TA,r*=TA,o/=TA;const c=[0],a=[i],p=[],u=(A-i)/s;let S=0;for(let h=1;h<=s;h++){const m=i+u*h,E=h!==s&&h%r===0,J=o+(E?l:0);p.push({from:S,to:S+J,y:m,i:h,deep:E}),S+=J,c.push(S),a.push(m)}const k=h=>Ke(h-n)*e*t,d=h=>n+h/e*t,f=(h,m=!0)=>{const E=vr(h,0,S);let J=0,y=s;for(;y-J>1;){const R=JI((J+y)*.5);c[R]>E?y=R:J=R}if(!m)return a[y];const I=(E-c[J])/o;return a[J]+u*Math.min(1,I)};return{type:"stairs",start:n,end:d(S),R:e,dir:t,bottom:i,top:A,rise:u,length:S,run:p,half:2.26,s:k,a:d,y:f}}function MS(n,t,e,i,A,s=!1){return{type:"platform",start:n,end:t,dir:Math.sign(t-n),angle:(n+t)*.5,half:Un(t-n)*.5,inner:e,outer:i,y:A,exit:s}}function EI(n,t){const e=n.run.length>100*TA?6:3,i=n.length/e;return Array.from({length:e},(A,s)=>{const o=s*i,r=n.y(o)-t-1.16;return{x:o,span:i,center:o+.5*i,height:r>5.6?r:0,clear:.5*i-1.411}})}function pd(n){const t=n===0?1:-1,e=-.65+(n===0?1:5)*ld*2/13,i=VS(e-t*.17,t,121.44,32,58,144,.248,36,1.04),A=MS(i.end,i.end+t*4.52/i.R,112.6,i.R+i.half,58,!0);return{id:"river"+n,wing:n,level:0,first:i,out:A,parts:[i,A]}}function Sd(n){const i=n===0?cd[0]+.17510839574300355-.21183849884039635:cd[n]+.006,A=VS(i,-1,101.48,58,69.5,64,.26,32,1.13),s=VS(A.end,1,94.86,69.5,81,64,.26,32,1.13),o=MS(A.end,A.end-.044,s.R-s.half,A.R+A.half,69.5),r=MS(s.end,s.end+4.65/s.R,85.4,s.R+s.half,81,!0);return{id:"crown"+n,wing:n,level:1,first:A,out:r,parts:[A,o,s,r]}}const bn=[pd(0),Sd(0),pd(1),Sd(1)];for(const n of bn)for(const t of n.parts)t.type==="stairs"&&(t.bays=EI(t,n.first.bottom));function Zs(n,t,e=0){return n>0&&bn.some(({level:i,out:A})=>i+1===n&&Un(Ke(t-A.angle))<A.half+e/(n===1?115:88))}function UA(n,t,e,i=0){for(const A of bn){if(n===A.level+1&&t>A.out.inner-i&&Zs(n,e,i))return!0;if(n===A.level){for(const s of A.parts)if(s.type==="stairs"){const o=s.s(e);if(Un(t-s.R)<s.half+i&&o>-i&&o<s.length+i)return!0}else if(t>s.inner-i&&t<s.outer+i&&Un(Ke(e-s.angle))<s.half+i/t)return!0}}return!1}function US(n=0,t=2.6){const e=bn[n].first;return Pe(e.a(-t),e.R,e.bottom+Vn)}function ud(n,t,e){let i;for(let A=0;A<n.parts.length;A++){const s=n.parts[A];let o,r,l;if(s.type==="stairs"){const a=vr(s.s(e),0,s.length);o=s.a(a),r=vr(t,s.R-s.half+.6,s.R+s.half-.6),l=s.y(a)}else{const a=s.half-.55/((s.outer+s.inner)*.5);let p=Ke(e-s.angle)*s.dir;const u=n.parts.some(S=>S.type==="stairs"&&Un(t-S.R)<S.half-.59&&(Un(S.start-s.start)<1e-4||Un(S.end-s.start)<1e-4));o=s.angle+s.dir*vr(p,u?-s.half:-a,a),r=vr(t,s.inner+(s.exit?0:.59),s.outer-.59),l=s.y}const c=Rc(r-t,t*Ke(o-e));(!i||c<i.distance)&&(i={route:n,p:s,index:A,distance:c,y:l,a:o,r})}return i}function bS(n,t,e=1/0){const i=Rc(n,t),A=Ic(n,t);for(const s of bn){const o=ud(s,i,A);if(o.distance<.62&&e>=o.y-1.6)return o}}function mI(){let n=null,t=null;function e(s=null){t=s,n=s?.route||null}function i(s,o){const r=Ic(s.x,s.z),l=Rc(s.x,s.z);if(!n){for(const p of bn){const{first:u,out:S}=p;o===p.level&&Un(l-u.R)<u.half-.48&&u.s(r)>=0&&u.s(r)<.32&&(n=p),o===p.level+1&&Un(Ke(r-S.angle))<S.half-.48/S.inner&&l>=S.inner&&l<S.inner+.38&&(n=p)}if(!n)return o}const c=n.first,a=n.out;return c.s(r)<0&&c.s(r)>-1&&Un(l-c.R)<c.half-.38?(o=n.level,e(),o):l<a.inner&&l>a.inner-1&&Un(Ke(r-a.angle))<a.half?(o=n.level+1,e(),o):(t=ud(n,l,r),s.x=t.r*mc(t.a),s.z=t.r*yc(t.a),n.level+ +(t.y>=(a.y+c.bottom)*.5))}function A(s,o){if(n||o===2)return;let r=Ic(s.x,s.z),l=Rc(s.x,s.z);for(const c of bn)if(c.level===o)for(const a of c.parts){if(a.type!=="stairs")continue;const p=a.s(r),u=a.half+.29;if(p<-.24||p>=a.length||Un(l-a.R)>=u||p<.04&&Un(l-a.R)<a.half-.48)continue;const S=a.bays.find(d=>p>=d.x&&p<d.x+d.span),k=u-Un(l-a.R);if(S?.height){const d=p-S.center;if(Un(d)<=S.clear)continue;if(Un(d)-S.clear<k){r=a.a(S.center+Math.sign(d)*S.clear);continue}}p<.01||p<k?r=a.a(-.25):l=a.R+(l>=a.R?u:-u)}s.x=mc(r)*l,s.z=yc(r)*l}return{get contact(){return t},reset:e,move:i,wall:A}}const{sin:ns,cos:is,hypot:jS,min:hd,max:yI,abs:Lr,PI:II}=Math,xc=(n,t,e)=>yI(t,hd(e,n)),As={y:33.08,gates:[0,.73,1.34]},le={a:-.57,r:112,radius:13.5,y:85,scale:.5},Gi=(n,t,e=le.y)=>[t*ns(le.a)+n*is(le.a),e,t*is(le.a)-n*ns(le.a)],CS=(n,t)=>[n*is(le.a)-t*ns(le.a),n*ns(le.a)+t*is(le.a)],OS=n=>81+4*xc((n-80)/18,0,1);function Ko(n,t,e=0){const[i,A]=CS(n,t);return A>=79.8-e&&A<=le.r&&Lr(i)<3.55+e||jS(i,A-le.r)<le.radius+e}const qc=[[[139.7,-2.46,2.46],[146,-2.48,2.44],[148.2,-3,2.51],[149,-5.76,4.8],[152,-7.81,5.12],[153,-6.9,6.88],[154.6,-7.23,6.63],[155,-4.16,6.72],[156.3,-3.7,5.21],[157,-5.12,5.77],[159,-5.24,4.91],[160.6,-4.3,2.17],[162,-2.2,2.41],[163,-1.8,1.65],[164.2,-.32,1.31]],[[139.7,-2.46,2.46],[144.5,-2.41,2.31],[145.7,-3.45,2.49],[147,-3.83,3.88],[148,-2.97,4.62],[149.1,-2.75,3.54],[150,-3.1,2.69],[150.91,-2.13,2.36],[152.6,-.88,1.49]],[[139.7,-2.46,2.46],[145,-2.57,2.46],[148.2,-2.34,2.32],[149,-2.45,4.62],[150.5,-4.41,5.21],[151.4,-4.2,4.37],[153,-5.13,4.49],[154,-5.5,2.13],[155.3,-3.25,2.03],[156.2,-3.18,2.44],[157.7,-1.87,1.56],[158.6,-.9,.86]]].map((n,t)=>({points:n,a:As.gates[t],end:n.at(-1)[0]})),GS=(n,t,e,i=As.y)=>[e*ns(n)+t*is(n),i,e*is(n)-t*ns(n)],Dr=(n,t)=>{const e=n.points;let i=1;for(;i<e.length-1&&t>e[i][0];)i++;const A=e[i-1],s=e[i],o=xc((t-A[0])/(s[0]-A[0]),0,1);return[A[1]+(s[1]-A[1])*o,A[2]+(s[2]-A[2])*o]};function dd(n,t,e=0){for(const i of qc){const{a:A,end:s}=i,o=n*is(A)-t*ns(A),r=n*ns(A)+t*is(A);if(r<139.72||r>s+e||Lr(o)>8+e)continue;const[l,c]=Dr(i,r);if(o>=l-e&&o<=c+e)return{ledge:i,u:o,v:r}}}const kd=(n,t)=>!!dd(n,t);function fd(n){if(jS(n.x,n.z)<=139.9)return!1;const t=dd(n.x,n.z,.61);if(!t)return!1;const{ledge:e,u:i,v:A}=t,s=hd(A,e.end-1.33),[o,r]=Dr(e,s),[l,,c]=GS(e.a,xc(i,o+.72,r-.72),s);return n.x=l,n.z=c,!0}const Tc=[1,2,3,5,7,9,10,11].map(n=>n*II/6),RI=[["南市断崖","步行",[.6,33.66,159.1],[-2.4,41,137.2],77,0],["天穹星盘","步行",Gi(3.44,121.65,85.58),Gi(-2,93,88.34),76,2],["南郭遗址","飞行",[119,94,235],[49,38,89],58],["圣光礼堂","步行",null],["星盘上空","飞行",Gi(16,132,105),Gi(0,111,84),58],["星盘飞扶壁","飞行",Gi(28,132,69),Gi(0,107,75),62],["双阶水瀑","飞行",Pe(.218,172,82),Pe(.284,112,53),59],["上城水渠","步行",Pe(.283,81.29,81.58),Pe(.413,82.25,80.93),73,2],["沉没王庭","飞行",[-4.79,85.54,33.698],[0,85.71,23.63],68],["主阶门廊","步行",Pe(0,95,81.58),[0,87.29,37],68,2],["二层引水庭","步行",Pe(1.063,107.24,58.58),Pe(.992,108.49,60.39),78,1],["星泉御道","步行",[1.713,81.68,71.26],[2.739,81.96,68.92],72,2],["金檐鸟巢","飞行",null],["伴鸟翱翔","飞行",null],["西侧水苑","飞行",Pe(-1.622,145,78),Pe(-1.537,107,59),61]];function Jd(n){let[t,e]=CS(n.x,n.z);const i=jS(t,e-le.r);if(e<80||e<99.32&&Lr(t)>6.2)return!1;if(e<99.32&&Lr(t)<6.21){if(Lr(t)>3.11&&e<86.32)return!1;t=xc(t,-3.08,3.08)}else if(i>le.radius-.61){if(i>le.radius+3.44)return!1;const o=(le.radius-.61)/i;t*=o,e=le.r+(e-le.r)*o}const[A,,s]=Gi(t,e);return n.x=A,n.z=s,!0}const{sin:gc,cos:WS,hypot:Vc,atan2:xI,min:Yr,max:wS,abs:hn,PI:Fr,round:zr}=Math,jn=2*Fr,Ln=(n,t,e)=>Yr(e,wS(t,n)),Jn=.72,Po=jn-2*Jn,bA=.738;function qI(n,t,e,i){const{r:A,H:s}=n,o=Math.max(2,zr((s-.78)/4.86)),r=(s-.78)/o,l=Yr(3.35,A-2.19),c=l-1.55,a=Math.ceil(r/zy)*TA,p=["藏书阁","星象厅","修道院","钟楼","礼拜堂","庭阁"][i%6];return Object.assign(n,{id:i,level:t,datum:e,floors:o,rise:r,outer:l,hub:c,steps:a,mid:l-.765,radius:A-1.12,zone:A+1.97,label:(n.damage?"残破的":"")+p}),n}const TI=(n,t)=>{const e=Ln(t/jn,0,n.floors-1),i=Math.floor(e);return bA+n.rise*(i+Ln(((e-i)*jn-Jn)/Po,0,1))};function jA(n,t,e,i=0){const A=t-n.x,s=e-n.z,o=A*gc(n.rot)+s*WS(n.rot);return o>n.r-1.76-i&&o<n.r+3.22+i&&hn(A*WS(n.rot)-s*gc(n.rot))<1.39+i}function gI(n){const t=n.halls||[],e=n.porches||[];let i=null,A=0,s=null,o=null,r=0,l=0,c=null;const a=(y,I)=>[Ke(xI(I.x-y.x,I.z-y.z)-y.rot),Vc(I.x-y.x,I.z-y.z)],p=(y,I,R)=>{r=Ke(I),l=R,y.x=i.x+gc(i.rot+I)*R,y.z=i.z+WS(i.rot+I)*R};function u(){i=o=s=c=null,A=r=l=0}function S(y,I,R=0,T=0,q=y.mid){return u(),i=y,A=Ln(R,0,y.floors-1),p(I,T,q),q<y.outer&&hn(r)>Jn?p(I,T,y.outer+.23):q<y.outer&&(s=A*jn+r),y.level}function k(y,I,R=y.x,T=y.z){return u(),c=y,I.x=R,I.z=T,0}function d(y,I){if(i||c)return!0;for(const R of t){if(I!==R.level||R.remote)continue;const T=y.x-R.x,q=y.z-R.z,x=R.zone-.08;if(T*T+q*q>x*x)continue;const[g,V]=a(R,y);if(hn(g)<.86/R.r&&V>R.r+.21)return S(R,y,0,g,V),!0}return!1}function f(y){if(c){const V=Vc(y.x-c.x,y.z-c.z);return V>4.55&&(y.x=c.x+(y.x-c.x)*4.55/V,y.z=c.z+(y.z-c.z)*4.55/V),0}if(!i)return 0;const I=i,R=r;let[T,q]=a(I,y);const x=I.r*hn(gc(T)),g=A===0&&hn(T)<.42&&x<.87;if(s!==null){s+=Ke(T-r);const V=(I.floors-1)*jn;s=Ln(s,-Jn+.12,V+Jn-.12),A=zr(s/jn),T=Ke(s),q=wS(I.hub+.29,q),hn(T)>Jn-.09&&(q=Yr(q,I.outer-.21)),q>=I.outer&&hn(T)<=Jn-.09&&(s=null)}else q<I.outer+.24&&(hn(T)<=Jn-.09&&q<I.outer?s=A*jn+T:hn(T)>Jn-.09&&(q=wS(q,I.outer+.24)));if(s===null){if(!g){if(!I.remote&&A===0&&q>I.r+1.405)return u(),0;if(l>I.radius+.02&&A===0&&hn(r)<.42)T=Ln(T,-.855/I.r,.855/I.r);else{const V=hn(Ke(T*I.bays-Fr))*I.r/I.bays,M=hn(T)<.36||I.r<5.45?I.radius:I.radius-.22*Ln((.78-V)/.27,0,1);q=Yr(q,M);for(const b of I.props){if(b.floor!==A||q<b.inner)continue;const j=b.width/b.inner;hn(Ke(T-b.angle))>=j||(l>b.inner+.002&&hn(Ke(r-b.angle))>=j-.002?T=Ke(b.angle+Math.sign(Ke(r-b.angle))*(j+1e-4)):q=b.inner)}}}if(q>=I.zone&&g){if(!I.remote)return u(),0;q=I.zone}}return p(y,T,q),s!==null&&hn(T)>.07?Ke(T-R):0}function h(){if(c)return c.datum;if(!i)return 0;const y=i;if(s!==null)return y.datum+TI(y,s);const I=y.remote?.15:0;return y.datum+(A?bA+y.rise*A:I+(bA-I)*Ln((y.zone-l)/1.49,0,1))}function m(y){if(!i)return;const I=i,R=I.floors-1,T=s===null?A:s/jn,q=y===0?0:y===1?Math.floor(T+.114)+1:Math.ceil(T-.114)-1;if(q<0||q>R)return;const x=s!==null?"turn":hn(r)>.02?"ring":q===A?"out":"in";o={dir:y,to:q,phase:x}}function E(y,I){if(!o||!i)return;const R=o,T=i,q=I*ts(5.88),x=(j,O,K)=>j+Ln(O-j,-K,K);let g=r,V=l,M=0,b=0;if(R.phase==="ring")M=g-Math.sign(g)*Fr/2,V=x(V,(T.outer+T.radius)*.5,q),g=x(g,0,q/V),g||(R.phase=R.to===A?"out":"in");else if(R.phase==="in"){g=0,V=x(V,T.mid,q);const j=Ln(1-(V-T.mid)/2.15,0,1);M=Fr-R.dir*1.12*j*j,b=R.dir*.163*j,V===T.mid&&(s=A*jn,R.phase="turn")}else if(R.phase==="turn"){V=x(V,T.mid,q);const j=Math.sign(R.to*jn-s),O=Yr(1.39,ts(5.27)/V);s=x(s,R.to*jn,O*I),g=Ke(s),A=zr(s/jn);const K=Ln(1-hn(R.to*jn-s)/.72,0,1);M=g+j*(Fr*.5+.35)*(1-K),b=(j*.37-.115)*(1-K),s===R.to*jn&&(s=null,R.phase="out")}else{g=0;const j=R.dir===0?T.zone:T.radius-.77;if(V=x(V,j,q),V===j&&(o=null,!R.dir&&!T.remote))return p(y,g,V),u(),{heading:T.rot,pitch:0}}return p(y,g,V),{heading:T.rot+M,pitch:b}}function J(y){const I=t.find(T=>Vc(y.x-T.x,y.z-T.z)<T.r+.34&&y.y>T.datum-2&&y.y<T.datum+T.H+5);if(I){const[T,q]=a(I,y),x=(y.y-Vn-I.datum-bA)/I.rise,g=Ln(zr(x),0,I.floors-1);if(q<I.outer&&q>I.hub){const V=T<0?T+jn:T,M=Ln((V-Jn)/Po,0,1),b=zr(x-M);if(b>=0&&b<I.floors-1&&hn(b+M-x)<.33)return S(I,y,b),s=b*jn+V,p(y,T,Ln(q,I.hub+.32,I.outer-.23)),I.level}return S(I,y,g,T,Ln(q,I.outer+.27,I.radius-.1))}const R=e.find(T=>Vc(y.x-T.x,y.z-T.z)<5.9&&hn(y.y-T.datum)<11);if(R)return k(R,y,y.x,y.z)}return{reset:u,enter:S,port:k,latch:d,move:f,height:h,go:m,assist:E,land:J,interrupt:()=>{o=null},get current(){return i},get floor(){return A},get theta(){return s},get active(){return!!(i||c)},get guiding(){return!!o},get porch(){return c}}}const VI=[[0,-102,-131,68,-37,-64,53,56,-5],[3,-130,-107,115,-49,-62,32,52,-3],[6,-169,-83,196,-42,-31,18,50,-1.6],[10,-188,-61,302,-32,7,9,48,0],[14,-153,-40,393,-22,33,6,46,.35],[18,-68,-18,461,-7,38,0,43,0],[21,7,-3,478,4,36,0,41,0],[24,87,11,463,7,38,0,41,-.65],[27,156,19,415,9,41,0,42,-2.1],[30,199,23,340,10,43,6,44,-3.6],[33,205,23,254,16,43,19,46,-4.3],[36,179,25,180,37,42,60,49,-3],[38,149,32,146,49,43,88,51,-1.25],[40,115,42,126,40,53,98,53,1.2],[42,82,57,117,18,70,84,54,2.1],[44,51,76,112,4,88,70,55,2],[46,26,90,107,-4,100,54,56,1.1],[48,9,97,98,-3,99,45,57,-1],[50,1,97,85,-2,96,34,58,-1.9],[52,-1,94,71,2,94,24,58,-.6],[54,0,90.5,58,4,94,17,58,.6],[56,3,88,46,6,97,11,57,1.4],[58,5,87,36,9,102,6,58,1],[60,6,87.4,29,13,110,1,58,0]];function KS(n,t=VI){let e=0;for(;e<t.length-2&&t[e+1][0]<n;)e++;const i=t[Math.max(0,e-1)],A=t[e],s=t[e+1],o=t[Math.min(t.length-1,e+2)],r=s[0]-A[0],l=(n-A[0])/r;return A.map((c,a)=>{const p=(s[a]-i[a])/(s[0]-i[0])*r,u=(o[a]-A[a])/(o[0]-A[0])*r;return A[a]+l*(p+l*(3*(s[a]-A[a])-2*p-u+l*(2*(A[a]-s[a])+p+u)))})}function PS(n,t,e){const[i,A,s,o,r,l,c,a]=e||KS(t).slice(1);n.position.set(i,A,s),n.up.set(0,1,0),n.lookAt(o,r,l),n.rotateZ(Ue.degToRad(a||0)),n.fov=c||46,n.updateProjectionMatrix(),n.updateMatrixWorld(!0)}const{hypot:Mc,sin:pi,cos:AA,atan2:Uc,abs:QS,min:CA,max:Xr}=Math,Ed=[[57.8,47.6,5.1,13.4,0],[96.4,45.8,5.9,17.4,1],[155,48.8,5.8,14.2,0],[229,47.1,5.3,15.8,1],[282,46.5,5,12.9,0],[326.7,50.3,6.7,16.7,0]],MI=Ed.map(([n,t,e])=>{const i=n*Math.PI/180,A=i+Math.PI+.86,s=t*pi(i),o=t*AA(i);return{x:s,z:o,r:e,px:s+(e+1.83)*pi(A),pz:o+(e+1.83)*AA(A)}}),Qo=80.89,Wi=Qo-81;function je(n,t,e){const i=Xr(0,CA(1,(e-n)/(t-n)));return i*i*(3-2*i)}function Le(n){return 32.43+2.22*pi(3*n-.3)+1.68*AA(5*n+.49)-1.26*pi(8*n+1.3)+.47*pi(16*n-.3)+.21*AA(27*n)}function sA(n){return 15.46-1.9*AA(n)+1.76*AA(4*n-.47)+.72*pi(7*n+1.37)+.52*pi(13*n)+.32*AA(17*n+.9)}const Zo=n=>CA(37.65,Le(n)+4.08+.51*pi(5*n+1.1));function Ho(n,t,e=Mc(n,t),i=Uc(n,t)){return QS(e-Zo(i))}function md(n,t,e){const i=Mc(n,t);if(i>39+e||i<28-e)return 1;const A=Uc(n,t),s=.008;let o=1/0,r,l;for(let c=-15;c<=15;c++){const a=A+s*c,p=Zo(a),u=p*pi(a)-n,S=p*AA(a)-t;if(c>-15){const k=u-r,d=S-l,f=Xr(0,CA(1,-(r*k+l*d)/(k*k+d*d)));o=CA(o,(r+f*k)**2+(l+f*d)**2)}r=u,l=S}return CA(1,Xr(.055,(Math.sqrt(o)-.86)/e))}function nn(n,t,e=Mc(n,t),i=Uc(n,t)){if(e>=47.45)return-.049;const A=e-Le(i),s=sA(i)-e,o=Xr(A,s),r=pi(.75*n+.57*t)+.62*pi(.45*t-.534*n)+.34*AA(n*1.53-t*.81)+.144*pi(n*2.81+3.34*t);if(o<0){const p=-o;return Wi-.27*CA(1,p)-1.96*je(.1,6,p)+.13*r*je(.2,3,p)}if(s>0)return Wi+.29*CA(1,o)+(.56+.23*r)*je(.3,2.8,o);const l=je(.68,1.76,Ho(n,t,e,i)),c=(.65+.31*r+.26*AA(.41*n-.28*t))*je(.27,3.3,o)*(.15+.85*l);let a=Wi+.29*CA(1,o)+c;if(a*=1-je(40.9,46.8,e),e>35)for(const p of MI){const u=(n-p.x)**2+(t-p.z)**2;u>(p.r+7.5)**2||(a*=je(p.r+.85,p.r+3.47,Math.sqrt(u))*je(1.85,4.5,Mc(n-p.px,t-p.pz)))}return t>26&&(a*=Xr(1-je(0,.61,o),je(4.7,7.7,QS(n)))),a-.049*je(46,47.45,e)}function UI(n,t){const e=Le(Uc(n,t))+.46;return t>24&&QS(n)<5.45?CA(e,31.43+.103*n*n):e}const bI=[[8.27,21.65],[-21.58,1.43],[14.8,-20.6]],_r=[0,.73,1.34,2.15,3.08,3.91,4.63,5.27],No=32.66,oA=[-.65+4*Math.PI/13,-.65+12*Math.PI/13,-.65+22*Math.PI/13],dn=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),Hs=n=>Math.min(..._r.map(t=>Math.abs(dn(n,t))))*134,ss=n=>128.92+.67*Math.sin(8*n+.33)+.45*Math.cos(17*n),$r=n=>139.82+.47*Math.sin(14*n+.42),Bo=n=>33.08+1.63*Math.max(0,1-((n-134)/7.35)**2),jI=[0,.48,1.24,1.2,-.86,.94,0,1.17,.75,.75,.32,.68,.28],Ns=[[-1.02,103.2,6.3,19.8,2],[-.87,103,4.4,11.5,0],[-.44,104,5.9,15.5,1],[.16,101.5,5.4,14.7,0],[.53,103.2,6.5,21.7,2],[.68,102.6,4.5,12.1,1],[1.19,102,5.4,17.4,1],[1.72,103.8,5.7,14.6,2],[2.62,102.8,7,20.9,2],[2.8,103.1,5.3,14.5,0],[3.68,102,5.9,18.4,1],[4.29,103,6.2,19.8,2],[4.99,102,5.2,14.9,0]].map(([n,t,e,i,A],s)=>({a:n,rot:n+jI[s],x:t*Math.sin(n),z:t*Math.cos(n),r:e,H:i,dome:A})),bc=[0,2,6,8,10,13].map(n=>.141+(n+.5)*(2*Math.PI)/14),{sin:rA,cos:wi,hypot:Si,atan2:ta,PI:ea}=Math,{clamp:OA,damp:ZS,smoothstep:na}=Ue,HS=2.61*ea/8,yd=[["云海全景","飞行",null],["悬空水道","飞行",[-148,49,162],[-83,24,117],58],["镜河石桥","步行",[0,34.71+Vn,134],[46,36,124],71,0],["中层城墙","步行",[102,58+Vn,0],[95,62,-38],70,1],["双塔大门","步行",[0,81+Vn,79],[0,97,24],76,2],["古树灵池","步行",[0,81+Vn,34.18],[0,94.2,0],76,2],["树冠之上","飞行",[-117,233,272],[0,66,0],60],["云下仰望","飞行",[114,-45,391],[1,40,0],49],["瀑布河湾","飞行",[10.1,34.9,135.1],[41,36.3,122.1],64],["断环长桥","飞行",[-240,96,160],[-128,28,50],59],["登城长阶","步行",US(),Pe(bn[0].first.a(10),121.44,39.6),67,0],["林冠折梯","步行",US(1),Pe(bn[1].first.a(9),101.48,65.5),67,1],["残塔花园","步行",[-34,58+Vn,103],[-44,64,92],67,1],["林间浅湾","步行",Pe(HS-.031,Le(HS-.031)+.719,83),Pe(HS-.61,15,84.42),68,2],["残塔入口","步行",null],["破窗眺台","步行",null],["彩窗回廊","步行",null],...RI],Id=yd.map(([n,t])=>({name:n,mode:t}));function CI(n,t){return n.map((e,i)=>{const A=[],s=(r,l,c)=>A.push({x:r,z:l,r:c}),o=n[i+1];if(o)for(let r=0;r<o.count;r++){const l=o.offset+(r+.5)*o.angle;s(rA(l)*(o.r+1.5),wi(l)*(o.r+1.5),o.turret+1.05)}else{for(const{x:r,z:l,r:c}of t)s(r,l,c+1.4);for(const r of[-1,1]){for(const l of[34.4,44.6,56.327,68.852,80.841])s(r*5.568,l,.87);s(r*7.459,49.453,2.03)}}if(i===2)for(const{tier:r,r:l,a:c}of iA)r===2&&s(rA(c)*l,wi(c)*l,1.27);if(i===1)for(const r of[-1,1]){const[l,,c]=Gi(r*4.31,110.73);s(l,c,1.82)}if(i===1)for(const r of Ns)s(r.x,r.z,r.r+1.22);if(i===0)for(let r=116;r<=142;r+=2)s(rA(-.65)*r,wi(-.65)*r,5.9);return{objects:A,low:o?o.r+2.4:22,high:e.r-1.65,y:e.top}})}function OI(n){const{camera:t,wards:e,rooms:i}=n,A=CI(e,i),s=[...n.streetObjects||[]],o=Tc.map(Y=>{const ot=12.34*rA(Y),Gt=le.r+12.34*wi(Y),G=.908,[bt,,dt]=Gi(ot,Gt);return{x:bt,z:dt,r:G}});function r(Y){for(let ot=0;ot<3;ot++){let Gt=!1;for(const G of Y){const bt=a.x-G.x,dt=a.z-G.z,ft=bt*bt+dt*dt;if(ft>=G.r*G.r)continue;const ht=G.r/(Math.sqrt(ft)||1);a.x=G.x+(ft===0?G.r:bt*ht),a.z=G.z+dt*ht,Gt=!0}if(!Gt)break}}for(const Y of n.fittings||[])A[Y.level].objects.push(Y);n.grove&&A[2].objects.push(...n.grove.solids);const l=gI(n),c=mI(),a=t.position,p=new Z,u=new Z,S=new Z,k=new Set;let d=0,f=0,h=-1,m=0,E=0,J=1,y=1,I=1,R=!1,T=0,q=0,x=0,g=58,V=!1,M=!1;function b(){l.interrupt(),k.clear(),p.set(0,0,0),T=q=x=0,R=!1}function j(){t.rotation.set(f,d,0,"YXZ"),t.updateMatrixWorld(!0)}function O(){t.getWorldDirection(S),d=ta(-S.x,-S.z),f=Math.asin(OA(S.y,-.9998,.9998)),t.up.set(0,1,0),j()}function K(){if(!c.contact&&l.latch(a,h)){d+=l.move(a);return}if(h=c.move(a,h),c.contact)return;if(h===0&&fd(a)){r(s),fd(a);return}if(h===2&&Jd(a)){r(o),Jd(a);return}const{objects:Y,low:ot,high:Gt}=A[h];if(h===0){const G=ta(a.x,a.z),bt=Si(a.x,a.z),dt=ss(G)-.54;if(bt>dt)if(Hs(G)<2.52){const ft=_r.find(Ft=>Math.abs(dn(G,Ft))<.018880597014925372),ht=ft+OA(dn(G,ft),-1.69/134,1.69/134);a.x=rA(ht)*bt,a.z=wi(ht)*bt}else a.x*=dt/bt,a.z*=dt/bt}for(let G=0;G<4;G++){let bt=!1;for(const{x:ht,z:Ft,r:xt}of Y){const jt=a.x-ht,ue=a.z-Ft,ke=jt*jt+ue*ue;if(ke>=xt*xt)continue;const W=Math.sqrt(ke);W<1e-5?a.x=ht+xt:(a.x=ht+jt*xt/W,a.z=Ft+ue*xt/W),bt=!0}c.wall(a,h);const dt=Si(a.x,a.z),ft=h===2?UI(a.x,a.z):ot;if(dt<.001)a.z=ft;else if(dt<ft||dt>Gt){const ht=OA(dt,ft,Gt)/dt;a.x*=ht,a.z*=ht}else if(!bt)break}}function w(){if(l.active)return l.height()+Vn;if(c.contact)return c.contact.y+Vn;if(h===2&&Ko(a.x,a.z))return OS(CS(a.x,a.z)[1])+Vn;const Y=n.soil?.(h,a.x,a.z),ot=Y?.soil?Math.min(.71,Y.y-A[h].y):0;if(h===0){const bt=Si(a.x,a.z),dt=ta(a.x,a.z);if(bt>141.35)return As.y+Vn;const ft=32+1.06*na(bt,123.4,125.34),ht=Hs(dt)<2.31?Bo(bt):0;return Math.max(ft,ht,32+ot)+Vn}const Gt=h===2?Math.max(nn(a.x,a.z),.23*(1-na(Si(a.x,a.z-36.6),5.2,5.98))):0,G=h===2&&a.z>31&&a.z<85&&Math.abs(a.x)<4.31?.091:0;return A[h].y+Vn+Math.max(ot,Gt,G,Mn(h,a.x,a.z,.14)?.258:0)}function N(Y,ot="door",Gt=0,G=0){b(),m=E=0,c.reset(),V=!1,g=74,t.near=.033;let bt=Y.rot+G;if(ot==="porch")h=l.port(Y,a),bt=Y.a+ea;else{let ft=Y.zone-.09;ot==="door"&&(bt=Y.rot+ea),ot==="view"&&(ft=Math.max(Y.outer+.32,Y.radius-.955)),ot==="prism"&&(ft=Y.radius-1.235),ot==="room"&&(ft=Y.radius-.49,bt+=ea+(G===0?0:.91)),h=l.enter(Y,a,Gt,G,ft)}a.y=w();const dt=ot==="view"?-.058:ot==="porch"?.19:.126;return ot==="prism"?t.lookAt(Y.x+5.926,a.y+.14,Y.z+2.021):t.lookAt(a.x+rA(bt),a.y+dt,a.z+wi(bt)),t.fov=g,O(),"walk"}function X(Y){if(M=!1,l.reset(),Y===20)return N(n.halls[13],"prism",1,-1.41);if(Y===14)return N(n.halls[22]);if(Y===15)return N(n.halls[0],"view",3,0);if(Y===16)return N(n.halls[13],"room",1,-1.37);let[,,ot,Gt,G,bt=-1]=yd[Y];return Y===29&&([ot,Gt]=cI(n.nests[0]),G=54),Y===30&&(M=!0,[ot,Gt]=gS(n.time.value),G=61),b(),m=E=0,c.reset(),h=bt,V=!ot,g=G||49.2,V?PS(t,25.5,[179,148,448,11,43,19,49.2,0]):(a.fromArray(ot),Y===26&&c.reset(bS(a.x,a.z,a.y)),h>=0&&(K(),a.y=w()),t.lookAt(...Gt)),t.near=h>=0?.04:Y===29?.022:.117,t.fov=V?D():G,O(),h>=0?"walk":"fly"}function D(){return OA(2*Ue.radToDeg(Math.atan(.457*Math.max(1,1.12/t.aspect))),49.2,108)}function st(Y){if(M=!1,l.reset(),b(),m=E=0,h=-1,c.reset(),O(),Y==="walk"){const ot=Si(a.x,a.z),Gt=l.land(a);if(Gt!==void 0)return h=Gt,V=!1,g=74,a.y=w(),t.near=.033,Y;if(Ko(a.x,a.z)&&a.y>78)return h=2,V=!1,g=73,K(),a.y=w(),Y;if(ot>142&&!kd(a.x,a.z)||a.y<0)return X(4);if(ot<20)return X(5);h=ot>115?0:ot>88?1:2,c.reset(bS(a.x,a.z,a.y)),K(),a.y=w(),f=OA(f,-.25,.35),j()}return g=Y==="walk"?71:Ue.clamp(t.fov,50,72),V=!1,Y}function St(Y,ot){M=!1,l.reset();const Gt=n.halls?.find(ht=>Si(Y-ht.x,ot-ht.z)<ht.r+.38);if(Gt)return N(Gt);const G=n.porches?.find(ht=>Si(Y-ht.x,ot-ht.z)<6.6);if(G)return N(G,"porch");const bt=bS(Y,ot),dt=bn.some((ht,Ft)=>{const[xt,,jt]=US(Ft,1.5);return Si(xt-Y,jt-ot)<3.18});if(Ko(Y,ot)&&!bt&&!dt)return b(),m=E=0,V=!1,h=2,g=74,c.reset(),a.set(Y,85,ot),K(),a.y=w(),t.lookAt(0,91,0),t.fov=g,O(),"walk";b(),m=E=0,V=!1;const ft=Si(Y,ot);if(a.set(Y,122,ot),c.reset(bt),ft>e[0].r&&!kd(Y,ot))h=-1,g=62,t.lookAt(0,78,0);else{h=ft>e[1].r?0:ft>e[2].r?1:2;const ht=ta(Y,ot),Ft=h===2&&Math.abs(ft-Zo(ht))<1.76;if(ft<4&&a.set(0,81+Vn,34.18),Ft&&a.fromArray(Pe(ht,Zo(ht),81+Vn)),K(),a.y=w(),g=71,c.contact){const{p:xt,a:jt}=c.contact;xt.type==="stairs"?t.lookAt(...Pe(jt+xt.dir*.06,xt.R,a.y+2.7)):t.lookAt(0,a.y,0)}else if(Ft){const xt=ht+.192;t.lookAt(...Pe(xt,Zo(xt),a.y-.39))}else ft>142?t.lookAt(0,71,0):h===2?t.lookAt(0,ft<45?87:92,0):t.lookAt(a.x*.94+a.z*.32,a.y+3,a.z*.94-a.x*.32)}return t.fov=g,O(),h===-1?"fly":"walk"}function nt(Y,ot,Gt=!1){(Y||ot)&&(M=!1);const G=(Gt?.0042:.00225)*I;d-=Y*G,f=OA(f-ot*G,-1.557,1.557),j()}function at(){if(l.current)return(l.theta===null?nd:ts(1.57))*y*(R?2.23:1);if(h>=0)return nd*y*(R?3.04:1);const Y=Si(a.x,a.z),ot=Si(Math.max(0,Y-142),Math.max(0,a.y-137,-95-a.y));return(8+24*na(ot,4,138))*J*(R?3:1)}const v=Y=>Number(k.has(Y));function $(Y){const ot=v("ArrowRight")-v("ArrowLeft"),Gt=v("ArrowDown")-v("ArrowUp");(ot||Gt)&&nt(ot*Y*720,Gt*Y*660);const G=v("KeyD")-v("KeyA")+T,bt=v("KeyW")-v("KeyS")+q,dt=h>=0?0:Math.max(v("KeyE"),v("Space"))-v("KeyQ")+x;if((G||dt||bt||ot||Gt)&&(M=!1),M){const[jt,ue]=gS(n.time.value);a.fromArray(jt),t.lookAt(...ue),O();return}if((G||bt||ot||Gt)&&l.interrupt(),l.guiding){p.set(0,0,0),m=E=0;const{heading:jt,pitch:ue}=l.assist(a,Y);a.y=w();const ke=ea+jt-d;d+=ta(rA(ke),wi(ke))*(1-Math.exp(-8.3*Y)),f=ZS(f,ue,6,Y),t.fov=ZS(t.fov,75,5,Y),j();return}R=k.has("ShiftLeft")||k.has("ShiftRight");const ft=h<0?f:0;u.set(wi(d)*G-rA(d)*bt*wi(ft),dt+rA(ft)*bt,-rA(d)*G-wi(d)*bt*wi(ft)),u.multiplyScalar(at()/Math.max(1,u.length()));const ht=Math.ceil(Y*100)||1,Ft=Y/ht;for(let jt=0;jt<ht;jt++)if(p.lerp(u,1-Math.exp(-(h>=0?17:11)*Ft)),a.addScaledVector(p,Ft),h>=0)K(),E-=es*Ft,m=Math.max(0,m+E*Ft),m||(E=0),a.y=w()+m;else{const ue=Si(a.x,a.z);ue>1050&&(a.x*=1050/ue,a.z*=1050/ue),a.y=OA(a.y,-160,730)}p.lengthSq()<1e-5&&p.set(0,0,0),l.active&&j(),t.near=l.active?.031:h>=0?.04:Ue.lerp(.029,.44,na(a.length(),180,360));const xt=V?Ue.lerp(Math.max(65,D()*.82),D(),na(a.length(),175,370)):g;t.fov=ZS(t.fov,xt,6,Y),Math.abs(xt-t.fov)<.01&&(t.fov=xt),t.updateMatrixWorld(!0)}function ut(){h>=0&&m===0&&(E=ts(3.46))}function kt(Y){return h<0?J=OA(J*Y,.125,4):y=OA(y*Y,.45,1.6),h<0?J:y}return{inside:l,visit:N,stop:b,change:st,locate:X,arrive:St,tick:$,look:nt,hop:ut,adjust:kt,keys:k,speed:at,get level(){return h},get stair(){return c.contact},get multiplier(){return h<0?J:y},set sensitivity(Y){I=Y},stick(Y,ot){T=Y,q=ot},elevate(Y){x=Y}}}function GI(n,t){const e=E=>document.getElementById(E),i=e("map"),A=e("plan"),s=e("coords"),o=["#33464b","#495a55","#636c58"],r="#efdcad",l=(E,J,y,I,R="none",T=.85)=>'<circle cx="'+E+'" cy="'+J+'" r="'+y+'" fill="'+I+'" stroke="'+R+'" stroke-width="'+T+'"/>',c=(E,J,y,I=11,R=r)=>'<text x="'+E+'" y="'+J+'" fill="'+R+'" font-size="'+I+'" stroke="none" text-anchor="middle">'+y+"</text>",a=(E,J)=>[E*Math.sin(J),E*Math.cos(J)];let p=l(0,0,208,"#111f2a","#82939a",.6);for(let E=0;E<72;E++){const J=E*Math.PI/36;if(E%18===0)continue;const[y,I]=a(207,J),[R,T]=a(E%3?203:199,J);p+='<path d="M'+y+" "+I+"L"+R+" "+T+'" stroke="#adbbc2" stroke-width=".75"/>'}p+=c(0,-189,"N",12)+c(195,1,"E")+c(0,204,"S",10)+c(-196,4,"W");for(const{r:E,tier:J,count:y,angle:I,offset:R,turret:T}of n.wards){p+=l(0,0,E,o[J],r,1.3),p+=l(0,0,E-3,"none","#adad8c",.75);for(let q=0;q<y;q++){const[x,g]=a(E+1.5,R+(q+.5)*I);p+=l(x,g,T,"#7b8268",r)}}p+='<path d="M-70 91l-31 41" stroke="#84cee3" stroke-width="6"/><path d="M0 86V32" stroke="#ded2ae" stroke-width="8"/>',p+=l(0,0,134,"none","#53a4af",9.7);for(const E of _r){const[J,y]=a(126,E),[I,R]=a(141,E);p+='<path d="M'+J+" "+y+"L"+I+" "+R+'" stroke="#ffe7b6" stroke-width="4"/>'}for(const E of oA){const[J,y]=a(114,E),[I,R]=a(134,E);p+='<path d="M'+J+" "+y+"L"+I+" "+R+'" stroke="#9ce7f5" stroke-width="4"/>'}for(const E of bc){const[J,y]=a(144,E);p+=l(J,y,6,"#ac7b41",r)}const u=(E,J,y,I="none",R="")=>'<path d="M'+E.map(T=>T.map(q=>q.toFixed(2)).join(" ")).join("L")+'" stroke="'+J+'" stroke-width="'+y+'" fill="'+I+'" '+R+"/>";for(const{a:E,points:J}of qc){const y=I=>J.map(R=>{const[T,,q]=GS(E,R[I],R[0]);return[T,q]});p+=u([...y(1),...y(2).reverse(),y(1)[0]],r,1.13,"#93724a")}for(const{a:E,b:J,r:y,target:I}of iA){const R=Array.from({length:28},(T,q)=>a(y,E+(J-E)*q/27));p+=u(R,"#82c8ce",2.1)+u([a(y,J),a(I,J)],"#9edfeb",1.62,"none",'stroke-dasharray="3 1"')}const[S,,k]=Gi(0,le.r);p+=u([a(83,le.a),a(le.r-le.radius+1,le.a)],"#f3c887",6.5),p+=l(S,k,le.radius,"#655e50",r,1.3)+l(S,k,9.5,"none",r,.75)+c(S,k+4,"✧",13);for(const{x:E,z:J}of n.grove?.trees||[])p+=l(E,J,2.51,"#315747");for(const{x:E,z:J,r:y,damage:I,rot:R}of n.halls)p+=l(E,J,y,I?"#754b36":"#273f44",r)+l(E,J,y*.56,I?"#d29369":"#8a997e");for(const{x:E,z:J,r:y,rot:I}of n.halls){const R=[y*.57,y+1.91].map(T=>[E+T*Math.sin(I),J+T*Math.cos(I)]);p+=u(R,"#f8cd7b",2.16)}for(const{parts:E}of bn)for(const J of E)if(J.type==="stairs"){const y=Array.from({length:19},(I,R)=>a(J.R,J.a(R*J.length/18)));p+=u(y,"#352e21",6)+u(y,"#e7ba68",4.66);for(let I=0;I<J.length;I+=2.29)p+=u([a(J.R-2.23,J.a(I)),a(J.R+2.23,J.a(I))],"#63472b",.76)}else p+=u([a(J.inner,J.angle),a(J.outer,J.angle)],"#352e21",6),p+=u([a(J.inner,J.angle),a(J.outer,J.angle)],"#f3cc80",4.66);for(const E of[Le,sA]){const J=Array.from({length:137},(y,I)=>I*Math.PI/68).map(y=>a(E(y),y));p+=u(J,E===Le?"#8ac6c2":"#a1b470",.83,E===Le?"#438b95":"#203f36")}p+=l(0,23.73,4.6,"#655a45",r,1.27)+u([[-9,24],[9,24]],r,1.02);for(const{x:E,z:J,type:y}of n.fittings||[])y===2&&(p+=l(E,J,1.718,"#67e3db",r,.515)),y===1&&(p+=l(E,J,.85,r,"none"));const d=Array.from({length:193},(E,J)=>{const y=J*Math.PI/96;return a(Zo(y),y)});p+=u(d,"#223933",2.51),p+=u(d,"#f6e7b8",1.61,"none",'stroke-dasharray="2.35 1.94"'),p+=l(0,36.6,5.53,"#8b825e",r),p+='<use href="#tree" x="-13" y="-13" width="26" height="26" color="#ead9aa" stroke="currentColor"/>',p+='<g id="marker"><path d="M0 0 -17 -36 Q0 -43 17 -36Z" fill="#c9faff" fill-opacity=".34" stroke="none"/><circle r="10" fill="#10212f" stroke="#eaffff"/><path d="M0 -7 5 6 0 3 -5 6Z" stroke="none" fill="#9bf7f9"/></g>',A.innerHTML=p;const f=e("marker");function h(E){i.hidden=E!=="map",e("cards").hidden=E==="map",e("toMap").setAttribute("aria-pressed",String(!i.hidden)),e("toPlaces").setAttribute("aria-pressed",String(i.hidden))}e("toMap").onclick=()=>h("map"),e("toPlaces").onclick=()=>h("places"),A.addEventListener("click",E=>{const J=new DOMPoint(E.clientX,E.clientY).matrixTransform(A.getScreenCTM().inverse());t(J.x,J.y)});function m({x:E,y:J,z:y},I){if(i.hidden)return;const R=Math.hypot(E,y),T=Math.min(1,196/Math.max(1,R));f.setAttribute("transform","translate("+E*T+" "+y*T+") rotate("+I+")"),s.textContent="X  "+Math.round(Oo(E))+"     Y  "+Math.round(Oo(J))+"     Z  "+Math.round(Oo(y))+" m",e("outside").hidden=R<=196}return h("places"),{display:h,update:m}}const WI=Object.assign({"./views/1.jpg":iy,"./views/10.jpg":Ay,"./views/11.jpg":sy,"./views/12.jpg":oy,"./views/13.jpg":ry,"./views/14.jpg":ay,"./views/15.jpg":ly,"./views/16.jpg":cy,"./views/17.jpg":py,"./views/18.jpg":Sy,"./views/19.jpg":uy,"./views/2.jpg":hy,"./views/20.jpg":dy,"./views/21.jpg":ky,"./views/22.jpg":fy,"./views/23.jpg":Jy,"./views/24.jpg":Ey,"./views/25.jpg":my,"./views/26.jpg":yy,"./views/27.jpg":Iy,"./views/28.jpg":Ry,"./views/29.jpg":xy,"./views/3.jpg":qy,"./views/30.jpg":Ty,"./views/31.jpg":gy,"./views/32.jpg":Vy,"./views/4.jpg":My,"./views/5.jpg":Uy,"./views/6.jpg":by,"./views/7.jpg":jy,"./views/8.jpg":Cy,"./views/9.jpg":Oy});function wI(n,t){const{camera:e,renderer:i}=n,A=i.domElement,s=Q=>document.getElementById(Q),o=document.body,r=s("hud"),l=document.querySelector("time"),c=matchMedia("(pointer:coarse)").matches,a=OI(n),p=new Wy(e,A);p.enabled=!1,p.enableDamping=!0,p.dampingFactor=.105,p.maxDistance=1e3,p.minDistance=1.5,p.zoomSpeed=1.25;const u=new Audio(Fy);u.preload="none",u.volume=.67;let S="fly",k=25.5,d=0,f=!1,h=!1,m=0,E=0,J,y,I=null,R="",T=-1,q=!0;const x=()=>S==="fly"||S==="walk",g=()=>document.pointerLockElement===A,V=new Z,M=GI(n,(Q,P)=>dt("map",void 0,[Q,P]));function b(Q,P,mt,ct=""){const Rt=s(Q);Rt.querySelector("use").setAttribute("href","#"+P),Rt.setAttribute("aria-label",mt),Rt.title=mt+(ct?" ("+ct+")":"")}function j(Q,P=1700){clearTimeout(J),s("notice").textContent=Q,s("notice").classList.add("show"),J=setTimeout(()=>s("notice").classList.remove("show"),P)}function O(){o.classList.remove("watching"),clearTimeout(y),S==="movie"&&f&&!R&&(y=setTimeout(()=>o.classList.add("watching"),3e3))}function K(){a.stop(),I=null,s("stick").firstElementChild.style.transform=""}function w(){g()&&document.exitPointerLock()}function N(Q=""){R=Q;for(const[P,mt]of[["atlas","places"],["guide","help"]])s(P).hidden=Q!==P,s(mt).setAttribute("aria-expanded",String(Q===P));Q&&(w(),K(),o.classList.remove("clear")),O()}function X(Q=!1){u.loop=S!=="movie",!h||document.hidden||S==="movie"&&!f?u.pause():(Q&&(u.currentTime=d),u.play().catch(P=>{P.name!=="AbortError"&&(h=!1,b("sound","mute","开启音乐","M"),j("音乐暂时无法播放"))})),b("sound",h?"volume":"mute",h?"关闭音乐":"开启音乐","M")}let D=1920,st=0,St=0,nt=1.1,at=0,v=0;function $(){const Q=s("quality").value==="auto"?D:1600;t.uniforms.cloudStride.value=1+Math.max(0,1152-Q)*.00143+v}function ut(Q){if(s("quality").value!=="auto"||!Q||R)return;if(at=Math.max(0,at-Q),nt>0){nt-=Q;return}st+=Q,St++;const P=St/st,mt=P<28?.257:P<=52?.42:2.54;if(st<mt)return;const ct=Math.min(c?1280:2304,Math.max(704,Math.ceil(Math.max(innerWidth,innerHeight)*(devicePixelRatio||1))));P<43&&(v=Math.min(.446,v+.207)),P>52&&(v=Math.max(0,v-.116)),$();const Rt=P<36?Math.max(704,Math.min(D,ct)-(P<28?384:192)):P>52?Math.max(D,Math.min(ct,D+192)):D;(Rt<D||Rt>D&&!at)&&(Rt<D&&(at=11),D=Rt,kt(),nt=P>52?2:.25),st=St=0}function kt(){$();const Q=Math.max(1,innerWidth),P=Math.max(1,innerHeight),mt=Math.min(devicePixelRatio||1,(Number(s("quality").value)||D)/Math.max(Q,P));t.resize(Math.max(2,Math.round(Q*mt)),Math.max(2,Math.round(P*mt))),q=!0}c&&(D=960),kt(),window.addEventListener("resize",kt),s("quality").onchange=()=>{v=0,nt=.56,at=St=st=0,kt()},s("antialias").onchange=Q=>{t.setAntialias(Q.target.value),q=!0},s("bounce").oninput=Q=>{t.resetHistory(),n.indirect.value=Number(Q.target.value)*.01,q=!0},s("mirror").onchange=Q=>{t.resetHistory(),n.reflections=Q.target.value==="on",q=!0},s("sense").oninput=Q=>{a.sensitivity=Number(Q.target.value)/100};function Y(){const Q=S==="walk",P=s("pace");P.step="any",P.min=Q?Math.log2(.45):-3,P.max=Q?Math.log2(1.6):2,P.value=Math.log2(a.multiplier),P.disabled=!x()}s("pace").oninput=Q=>{a.adjust(2**Number(Q.target.value)/a.multiplier)};function ot(){const Q=c?{fly:["左侧移动","滑动环视","右侧升降"],walk:["左侧移动","滑动环视","右侧跳跃"],movie:["点按画面唤出控制栏"],orbit:["单指旋转","双指缩放和平移"]}:{fly:["WASD 移动","单击环视","E/Q 升降","Shift 加速","滚轮调速","Esc 释放鼠标"],walk:["WASD 移动","单击环视","空格跳跃","Shift 奔跑","V 飞行","Esc 释放鼠标"],movie:["Space 播放或暂停","←/→ 前后跳转","V 从此处飞行"],orbit:["左键旋转","右键平移","滚轮缩放","V 从此处飞行"]};s("hint").innerHTML=Q[S].map(P=>"<span>"+P.replace(/^(WASD|E\/Q|Shift|Esc|Space|V|←\/→) /,"<kbd>$1</kbd>")+"</span>").join("")}n.tour=s("tour").value,s("tour").onchange=()=>{t.resetHistory(),n.tour=s("tour").value,d=0,f=!0,X(!0),Gt(),O(),q=!0,A.focus({preventScroll:!0})};function Gt(){b("play",f?"pause":"start",f?"暂停":"播放","Space"),s("scrub").value=d,l.textContent=d>=60?"01:00":"00:"+String(Math.floor(d)).padStart(2,"0")}function G(){f=!f,f&&d>=60&&(d=0),Gt(),X(!0),O()}function bt(Q){t.resetHistory(),d=Math.max(0,Math.min(60,Q)),d===60&&(f=!1),Gt(),X(!0),q=!0,O()}function dt(Q,P,mt){if(P===void 0&&S===Q&&Q!=="movie"){N();return}K(),t.resetHistory();const ct=S==="movie";p.enabled=!1,f=!1,mt?S=a.arrive(...mt):P!==void 0?S=a.locate(P):(S=Q,x()?a.change(Q):S==="orbit"?(p.enabled=!0,p.reset(),p.target.set(0,37,0),e.position.set(140,111,392),e.fov=Math.min(110,56*Math.max(1,.99/e.aspect)),p.update()):(d=0,f=!0)),x()||(w(),a.inside.reset(),e.near=.45),ct&&(k=d),n.roaming=S!=="movie",o.dataset.mode=S;for(const Rt of document.querySelectorAll("[data-action]"))Rt.setAttribute("aria-pressed",String(Rt.dataset.action===S));N(),s("timeline").hidden=S!=="movie",Gt(),X(S==="movie"),ot(),Y(),q=!0,s("notice").classList.remove("show"),P!==void 0&&m?j(Id[P].name,1150):S==="walk"?j(["镜河岸边","中层城墙","上层庭院"][a.level]+" · 步行"):S==="fly"&&m&&j("自由飞行")}function ft(){o.classList.remove("clear"),dt("fly",0)}s("reset").onclick=ft,s("play").onclick=G,s("scrub").oninput=Q=>bt(Number(Q.target.value)),s("scrub").onchange=()=>A.focus({preventScroll:!0});function ht(Q){if(R==="atlas"&&Q==="map"==!s("map").hidden){N();return}M.display(Q),N("atlas"),q=!0}s("places").onclick=()=>ht("places"),s("instruments").onclick=()=>ht("map"),s("help").onclick=()=>N(R==="guide"?"":"guide");for(const Q of document.querySelectorAll(".close"))Q.onclick=()=>N();for(const Q of document.querySelectorAll("[data-action]"))Q.onclick=()=>dt(Q.dataset.action);for(const Q of[0,28,29,30,31,25,18,21,22,23,24,27,26,17,20,19,14,15,16,5,10,11,12,13,2,8,4,3,1,9,6,7]){const P=Id[Q],mt=document.createElement("button");mt.innerHTML="<b>"+(Q<10?(Q+1)%10:["T","Y","U","I","J","K","L","N","P","Z","C","⇧P","⇧1","⇧2","⇧3","⇧6","⇧Y","⇧4","⇧5","⇧7","⇧8","⇧9"][Q-10])+"</b><span>"+P.name+"<small>"+P.mode+"</small></span>";const ct=WI["./views/"+(Q+1)+".jpg"];ct&&(mt.style.backgroundImage="url("+ct+")"),mt.onclick=()=>dt("",Q),s("cards").appendChild(mt)}s("sound").onclick=()=>{h=!h,X(!0)},document.fullscreenEnabled||(s("expand").hidden=!0),s("expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{j("请使用浏览器的全屏功能")}},document.addEventListener("fullscreenchange",()=>{b("expand",document.fullscreenElement?"exit":"full",document.fullscreenElement?"退出全屏":"全屏","F"),kt()}),r.addEventListener("click",Q=>{Q.target.closest("button")&&Q.detail&&A.focus({preventScroll:!0})});let Ft;r.addEventListener("touchstart",Q=>{const P=Q.target.closest("button");Ft=P&&!P.closest("#lifts")&&Q.touches.length===1?{btn:P,x:Q.touches[0].clientX,y:Q.touches[0].clientY}:null},{passive:!0}),r.addEventListener("touchend",Q=>{const P=Q.changedTouches[0];Ft&&Ft.btn===Q.target.closest("button")&&Math.hypot(P.clientX-Ft.x,P.clientY-Ft.y)<10&&Q.cancelable&&(Q.preventDefault(),Ft.btn.click()),Ft=null},{passive:!1});function xt(){try{if(!A.requestPointerLock)throw Error();A.requestPointerLock()?.catch(()=>j("按住鼠标拖动环视"))}catch{j("按住鼠标拖动环视")}}document.addEventListener("pointerlockerror",()=>j("按住鼠标拖动环视")),document.addEventListener("pointerlockchange",()=>{I=null,o.classList.toggle("locked",g()),g()?j("移动鼠标环视 · Esc 释放鼠标",2500):(K(),o.classList.remove("clear"),s("notice").classList.remove("show"))}),document.addEventListener("mousemove",Q=>{g()&&x()&&a.look(Q.movementX,Q.movementY)}),A.addEventListener("contextmenu",Q=>Q.preventDefault()),A.addEventListener("pointerdown",Q=>{if(R){N();return}!x()||g()||I||Q.button===1||(A.focus({preventScroll:!0}),A.setPointerCapture(Q.pointerId),I={id:Q.pointerId,x:Q.clientX,y:Q.clientY,dist:0})}),A.addEventListener("pointermove",Q=>{if(!I||I.id!==Q.pointerId||g()||!x())return;const P=Q.clientX-I.x,mt=Q.clientY-I.y;I.x=Q.clientX,I.y=Q.clientY,I.dist+=Math.abs(P)+Math.abs(mt),a.look(P,mt,Q.pointerType==="touch")}),A.addEventListener("pointerup",Q=>{if(!I||I.id!==Q.pointerId)return;const P=I.dist<4&&Q.pointerType==="mouse"&&Q.button===0;I=null,P&&xt()}),A.addEventListener("lostpointercapture",Q=>{Q.pointerId===I?.id&&(I=null)}),A.addEventListener("wheel",Q=>{if(!x()||Q.ctrlKey)return;Q.preventDefault();const P=a.adjust(2**(-Math.sign(Q.deltaY)*.25));Y(),j("移动速度 × "+Number(P.toFixed(2)),900)},{passive:!1});const jt=s("stick");function ue(Q,P,mt,ct){let Rt=null;Q.onpointerdown=gt=>{Rt===null&&(Rt=gt.pointerId,Q.setPointerCapture(Rt),P(gt))},Q.onpointermove=gt=>{Rt===gt.pointerId&&mt(gt)},Q.onlostpointercapture=gt=>{Rt===gt.pointerId&&(Rt=null,ct())}}function ke(Q){const P=jt.getBoundingClientRect();let mt=(Q.clientX-P.left-P.width*.5)/32,ct=(Q.clientY-P.top-P.height*.5)/32;const Rt=Math.max(1,Math.hypot(mt,ct));mt/=Rt,ct/=Rt,a.stick(mt,-ct),jt.firstElementChild.style.transform="translate("+32*mt+"px,"+32*ct+"px)"}ue(jt,ke,ke,()=>{a.stick(0,0),jt.firstElementChild.style.transform=""});for(const[Q,P]of[["up",1],["down",-1]])ue(s(Q),()=>{S==="walk"?a.hop():a.elevate(P)},()=>{},()=>a.elevate(0));const W=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space"];window.addEventListener("keydown",Q=>{if(Q.metaKey||Q.ctrlKey||Q.altKey)return;const P=Q.code;if(P==="Escape"){N(),o.classList.remove("clear"),w(),K(),A.focus({preventScroll:!0});return}if(!(Q.target.matches?.("select,input")&&(P.startsWith("Arrow")||P==="Space"))&&!(P==="Space"&&Q.target.matches?.("button"))){if(W.includes(P)&&Q.preventDefault(),!Q.repeat){if(P==="KeyR")return ft();if(P==="KeyM")return s("sound").click();if(P==="KeyF"&&!s("expand").hidden)return s("expand").click();if(P==="KeyG")return s("places").click();if(P==="KeyB")return s("instruments").click();if(P==="Slash")return s("help").click();if(P==="KeyH"){N(),o.classList.toggle("clear");return}if(P==="KeyO")return dt(S==="orbit"?"fly":"orbit");if(P==="KeyV")return dt(S==="fly"?"walk":"fly");if(P==="KeyJ")return dt("",14);if(P==="KeyK")return dt("",15);if(P==="KeyL")return dt("",16);if(P==="KeyN")return dt("",17);if(P==="KeyP")return dt("",Q.shiftKey?21:18);if(P==="KeyZ")return dt("",19);if(P==="KeyC")return dt("",20);if(S==="walk"&&a.inside.current&&["KeyE","KeyQ","KeyX"].includes(P)){a.inside.go(P==="KeyE"?1:P==="KeyQ"?-1:0);return}if(P==="KeyT")return dt("",10);if(P==="KeyY")return dt("",Q.shiftKey?26:11);if(Q.shiftKey&&/^Digit[1-9]$/.test(P))return dt("",{Digit1:22,Digit2:23,Digit3:24,Digit4:27,Digit5:28,Digit6:25,Digit7:29,Digit8:30,Digit9:31}[P]);if(P==="KeyU")return dt("",12);if(P==="KeyI")return dt("",13);if(/^Digit[0-9]$/.test(P))return dt("",(Number(P.at(-1))+9)%10)}if(!R){if(S==="movie"){P==="Space"&&!Q.repeat&&G(),(P==="ArrowRight"||P==="ArrowLeft")&&bt(d+(P==="ArrowRight"?1:-1));return}x()&&W.includes(P)&&(P==="Space"&&!Q.repeat&&a.hop(),a.keys.add(P))}}}),window.addEventListener("keyup",Q=>a.keys.delete(Q.code)),window.addEventListener("blur",K),window.addEventListener("pointermove",O,{passive:!0}),window.addEventListener("pointerdown",O,{passive:!0}),document.addEventListener("visibilitychange",()=>{K(),m=0,X(!0),document.hidden||(q=!0,t.resetHistory())});const U=s("hallbar");for(const[Q,P]of[["floorup",1],["floordown",-1],["doorway",0]])s(Q).onclick=()=>a.inside.go(P);function z(Q){const{current:P,floor:mt,guiding:ct}=a.inside;if(U.hidden=S!=="walk"||!P,A.dataset.hall=P?P.id:"",A.dataset.floor=P?mt+1:"",A.dataset.guiding=ct?"1":"",!U.hidden){const pt=P.label+"　"+(mt+1)+" / "+P.floors;s("hallname").textContent!==pt&&(s("hallname").textContent=pt),s("floorup").disabled=ct||mt===P.floors-1&&a.inside.theta===null,s("floordown").disabled=ct||mt===0&&a.inside.theta===null,s("doorway").disabled=ct}const Rt=e.position;e.getWorldDirection(V);const gt=(Math.round(Math.atan2(V.x,-V.z)*180/Math.PI)+360)%360;if(T!==gt){const pt=["北","东北","东","东南","南","西南","西","西北"];s("bearing").textContent=pt[Math.round(gt/45)%8]+"　"+String(gt).padStart(3,"0")+"°",s("needle").style.transform="rotate("+gt+"deg)",T=gt}s("height").textContent="高度  "+Math.round(Oo(Rt.y))+" m",A.dataset.metres=Rt.toArray().map(pt=>Oo(pt).toFixed(2)).join(","),A.dataset.position=Rt.toArray().map(pt=>pt.toFixed(3)).join(","),A.dataset.heading=String(gt),A.dataset.stair=a.stair?.route.id||"",A.dataset.ward=String(a.level),R==="atlas"&&M.update(Rt,gt),E=Q}function it(Q){if(!document.hidden){const P=m?Math.min((Q-m)*.001,.1):0;m=Q,ut(P),S==="movie"?(n.walkField?.update(e.position,P,!1),f&&(d=h&&!u.paused&&!u.seeking?u.currentTime:d+P,(d>=60||h&&u.ended)&&(d=60,f=!1,X(),O()),Gt(),q=!0),q&&t.draw(d,!1,!f)):(k+=P,S==="orbit"?p.update():a.tick(P),n.walkField?.update(e.position,P,S==="walk"),t.draw(k,!0)),(Q-E>80||q)&&z(Q),q=!1}requestAnimationFrame(it)}dt("fly",0),it(performance.now()),r.hidden=!1,s("slate").hidden=!0}const jc=[...oA,...Qs.map(n=>n.end)],KI=jc.map(n=>"vec2("+Math.sin(n).toFixed(7)+","+Math.cos(n).toFixed(7)+")").join(`,
`),PI=`
vec3 plungeSpray(vec3 c,vec3 dir,float z,float offset){
  if(sprayActive<.5||eye.y>43.&&dir.y>0.||eye.y<31.&&dir.y<0.)return c;
  const vec2 az[${jc.length}]=vec2[${jc.length}](${KI});
  float envelope=dot(sun,dir);
  for(int i=0;i<${jc.length};i++){
    vec2 normal=az[i];
    vec2 side=vec2(normal.y,-normal.x);
    float major=1.-step(${oA.length}.0,float(i));
    vec3 localEye=eye-vec3(normal.x*133.7,${No.toFixed(3)},normal.y*133.7);
    float nearest=clamp(dot(-localEye,dir),0.,z);
    vec3 q=localEye+dir*nearest;
    if(dot(q,q)>126.)continue;
    vec3 axes=mix(vec3(4.43,3.86,4.81),vec3(9.37,7.48,6.49),major);
    vec3 scale=1./axes;
    vec3 ro=vec3(dot(side,localEye.xz),localEye.y-.28,dot(normal,localEye.xz))*scale;
    vec3 rd=vec3(dot(side,dir.xz),dir.y,dot(normal,dir.xz))*scale;
    float a=dot(rd,rd),b=dot(rd,ro),det=b*b-a*(dot(ro,ro)-1.);
    if(det<.00001)continue;
    float start=max(.0,(-b-sqrt(det))/a),end=min(z,(-b+sqrt(det))/a);
    if(end<=start)continue;
    float stepSize=(end-start)/float(PLUME_STEPS);
    float scatter=0.,lit=0.;
    for(int j=0;j<PLUME_STEPS;j++){
      float t=start+(offset+float(j))*stepSize;
      vec3 p=ro+rd*t;
      vec3 wp=eye+dir*t;
      vec3 local=p*axes;
      vec3 air=local-vec3(.92,.795,-.29)*time;
      vec4 rag=field(air*.039);
      vec4 frost=field(.107*air+rag.rgb*.142-vec3(0.,time*.071,0.));
      float n=.551*rag.r+.256*rag.g+.193*frost.r;
      float curl=clamp(.93-dot(p,p)+1.42*(n-.523),.0,1.);
      float vapour=curl*curl*exp(-max(.0,p.y)*2.6)*smoothstep(-.18,.0,p.y);
      float spray=max(.0,1.-length(vec3(p.x*.99,p.y*2.17,p.z*1.74))+.596*(frost.g-.49));
      float density=(.107*vapour+spray*spray*.198)*(.362+.638*major);
      float opacity=(1.-scatter)*(1.-exp(-density*stepSize));
      lit+=opacity*visibility(wp);
      scatter+=opacity;
    }
    vec3 glow=vec3(.292,.341,.382)*scatter+lit*vec3(.882,.751,.562)*(.647+.378*phase(.584,envelope));
    c=c*(1.-scatter)+glow;
  }
  return c;
}
`,QI=`
  vec3 planeN=normalize((vec4(nonPerturbedNormal,0.)*viewMatrix).xyz);
  float upward=smoothstep(.74,.976,planeN.y);
  float range=length(vViewPosition);
  float nearDetail=1.-smoothstep(9.,36.,range);
  float fissure=0.;
  #ifdef USE_MAP
    // A coarser copy supplies local colour adaptation across light sandstone
    // and dark paving. Deep mortar retains moisture longer than the crowns.
    vec3 stoneBase=texture2D(map,vMapUv).rgb;
    vec3 flank=textureLod(map,vMapUv,5.35).rgb;
    float high=dot((stoneBase+.028)/(flank+.028),vec3(.27,.53,.2));
    fissure=(1.-smoothstep(.48,.962,high))*nearDetail;
    diffuseColor.rgb*=mix(1.,clamp(.39+.62*high,.34,1.23),nearDetail);
  #endif
  vec2 stoneUV=worldP.xz+worldP.y*vec2(.583,-.47);
  vec3 granule=texture2D(dustPattern,stoneUV*1.655).rgb;
  vec3 stain=texture2D(dustPattern,stoneUV*.328+.018*granule.gr).rgb;
  vec3 streak=texture2D(dustPattern,worldP.xz*vec2(.422,.33)+worldP.y*vec2(.0074,.0098)+.009*stain.gr).rgb;
  float slope=1.-upward;
  float fineScale=.56*granule.g+.44*stain.g;
  // Mineral blooms sit along the dry margins of old oxide runs.
  float wetLine=.637*streak.r+.26*stain.r+.103*fineScale;
  float oxides=smoothstep(.51,.736,wetLine)*slope;
  float leach=(1.-smoothstep(.012,.104,abs(wetLine-.481)))*slope;
  float fernShade=smoothstep(.25,.74,dampBase+.23*puddle+.13*(1.-exposure));
  float lace=clamp(.19*speck+.267*granule.r+.54*stain.r+.212*fernShade+.129*oxides+.125*fissure,0.,1.);
  float lichen=smoothstep(.661,.759,lace+.055*oxides)*smoothstep(-.48,.17,planeN.y);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.437,.393,.304),oxides*.859);
  diffuseColor.rgb+=vec3(.059,.051,.042)*leach*smoothstep(.366,.739,fineScale);
  diffuseColor.rgb=mix(diffuseColor.rgb,nap*vec3(.376,.453,.211)*(.51+.59*granule.g),lichen*.83);

  float runoffField=clamp(.22*stain.r+.416*silt.r+.214*stain.g+.15*granule.g+.071*exposure,0.,1.);
  float causeway=(1.-smoothstep(4.31,5.,abs(worldP.x)))*smoothstep(24.,43.,worldP.z)*(1.-smoothstep(.3,1.8,abs(worldP.y-81.)));
  float retention=runoffField+.137*puddle+.114*fissure+.146*causeway;
  float soaked=upward*smoothstep(.275,.672,retention);
  float film=smoothstep(.549,.642,retention)*upward;
  film*=1.-clamp(.73*matCover+.59*lichen,0.,.924);
  float water=clamp(.429*soaked+.37*upward+.356*film+.29*fissure+.195*oxides,0.,1.);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.227,.227,.226),water)*(.831+.329*fineScale);
  diffuseColor.rgb*=1.-.315*fissure;
  // Polished flagstone crowns and trampled, oxide-stained grit.
  float embankment=clamp(.37*speck+.47*silt.r+.34*stain.r,0.,1.);
  vec3 grit=mix(vec3(.69,.543,.467),vec3(.943,.871,.827),embankment);
  diffuseColor.rgb*=mix(vec3(1.),grit,causeway*(1.-.39*matCover));
  roughnessFactor=mix(roughnessFactor,.36+.253*granule.g,water);
  roughnessFactor=mix(roughnessFactor,.128+.097*granule.r,film);
  vec3 poolNormal=normalize(planeN+vec3(stain.g-.5,0.,granule.r-.5)*.038);
  vec3 wetN=normalize(mix(worldN,poolNormal,film*.818));
  normal=mat3(viewMatrix)*wetN;
  float mirror=nearDetail*(.195*soaked+.805*film);
`,ZI=`
  uniform sampler2D basalt,causeway;
  uniform float hasCauseway;
  uniform mat4 toCauseway;
  vec2 projectMirror(vec3 p) {
    // Undo the actual frame projection including the temporal subpixel shift.
    return .5+.5*(p.xy/max(.001,-p.z)-invProj[3].xy)/vec2(invProj[0][0],invProj[1][1]);
  }
  vec3 reflectedPaving(vec3 base,vec3 p,vec3 rd,float amount) {
    if(rd.y>=-.004 || amount<.022)return base;
    vec3 worldP=eye+mat3(worldCam)*p;
    vec2 uv=worldP.xz;
    vec2 grain=textureLod(basalt,uv*1.14,clamp(log2(-p.z*.48),0.,5.)).rg;
    vec2 wide=textureLod(basalt,uv*.327,clamp(log2(-p.z*.19),0.,5.)).gr;
    vec2 rough=(grain-.5)*.052+(wide-.5)*.049;
    bool channel=amount>1.99;
    float wet=smoothstep(.06,.98,amount);
    rough*=mix(1.43,.47,wet);
    vec3 n=normalize(vec3(rough.x,1.,rough.y));
    if(channel){
      float bits=clamp((amount-2.)*256.,0.,1023.);
      vec2 code=vec2(mod(bits,32.),floor(bits/32.));
      vec2 slope=(code/31.-.5)*.58945;
      n=normalize(vec3(slope.x,1.,slope.y));
    }
    vec3 ref=reflect(rd,n);
    vec3 V=vec3(vec4(ref,0.)*worldCam);
    vec3 hit=vec3(0.);
    float trust=0.;
    float travel=.038-.007*p.z,last=.016;
    vec3 origin=p+vec3(vec4(0.,.006,0.,0.)*worldCam);
    // Exponential spacing for the nearest few metres, then refine the
    // first crossing. Reject false intersections on silhouettes and borders.
    for(int j=0;j<MIRROR_STEPS;j++){
      vec3 point=origin+travel*V;
      if(point.z>-.35||travel>49.)break;
      vec2 v=projectMirror(point);
      if(max(abs(v.x-.5),abs(v.y-.5))>=.499)break;
      float delta=at(v).z-point.z;
      if(delta>0.){
        float low=last,high=travel;
        for(int k=0;k<5;k++){
          float m=.5*(low+high);
          vec3 h=origin+m*V;
          vec2 a=projectMirror(h);
          if(at(a).z>h.z)high=m;
          else low=m;
        }
        vec3 h=origin+high*V;
        vec2 a=projectMirror(h);
        float gap=at(a).z-h.z;
        float edge=1.-smoothstep(.415,.497,max(abs(a.x-.5),abs(a.y-.5)));
        float valid=1.-smoothstep(.036+.013*high,.33+.046*high,gap);
        float sep=length((a-st)/pixel);
        trust=valid*edge*smoothstep(1.,5.,sep)*smoothstep(.027,.163,high)*(1.-smoothstep(28.,49.,high));
        hit=textureLod(rawColor,a,0.).rgb;
        break;
      }
      last=travel;
      travel+=.045+travel*.262;
    }
    float angle=clamp(-dot(rd,n),.0,1.);
    float fresnel=.053+.847*pow(1.-angle,4.);
    float gloss=min(.913,(.172+.828*wet)*(.275+fresnel*.895));
    vec3 spec=min(hit,vec3(9.))*(.87+.16*wide.g);
    if(channel){
      float weight=(.142+.847*pow(1.-angle,4.33))*trust;
      return mix(base,.181*base+spec,weight);
    }
    // Planar return for puddles on the tree approach. Intersect the floor
    // plane exactly; the SSR trace still supplies contact-level detail.
    if(hasCauseway>.5&&abs(worldP.y-81.11)<.22&&abs(worldP.x)<4.93&&worldP.z>30.3&&worldP.z<86.8){
      float fade=(1.-smoothstep(4.226,4.93,abs(worldP.x)))*smoothstep(30.3,32.7,worldP.z)*(1.-smoothstep(84.,86.8,worldP.z));
      vec4 q=toCauseway*vec4(worldP.x,81.108,worldP.z,1.);
      vec2 plane=q.xy/max(.0001,q.w)*.5+.5;
      vec2 frag=plane+(mat3(toCauseway)*vec3(n.x,0.,n.z)).xy*.431;
      float edge=min(min(frag.x,frag.y),min(1.-frag.x,1.-frag.y));
      fade*=smoothstep(.001,.024,edge);
      vec4 m=textureLod(causeway,frag,0.);
      vec3 env=skyColor(ref)*.726;
      vec3 planeLight=m.rgb+env*(1.-clamp(m.a,0.,1.));
      planeLight=mix(planeLight,vec3(.712,.566,.427),.049+.136*max(.0,dot(ref,sun)));
      // Some of the bounced skylight is absorbed in the muddy film.
      planeLight=min(planeLight,vec3(5.4))*vec3(.945,.831,.694);
      float depthFilm=smoothstep(.183,.711,amount+.142*(grain.x-.5));
      float blend=fade*depthFilm;
      spec=mix(spec,planeLight,blend*(1.-.316*trust));
      trust=mix(trust,1.,blend);
      gloss=mix(gloss,.265+.726*fresnel,blend);
    }
    // When the reflected ray exits the viewport, fall back to skylight
    // coming through the canopy above. Gentle breakup at worn joints.
    float softSky=(.012+.112*smoothstep(.17,.79,wide.x))*mix(.24,1.,smoothstep(70.,81.,worldP.y)*smoothstep(27.,47.,worldP.z));
    vec3 fallback=vec3(1.06,1.019,.853)*softSky*(.24+.76*wet)*smoothstep(.032,.28,ref.y);
    return mix(base+fallback*gloss,base*.352+spec,trust*gloss);
  }
`,Rd=[[1,-3],[-1,3],[-5,-1],[5,1],[3,7],[-3,-7],[7,-5],[-7,5]],HI=`
varying vec2 st;
uniform sampler2D currentColor,depthTex,previous,birdMotion;
uniform mat4 lastViewProjection;
uniform vec2 pixel,offset,slope,planes;
uniform mat4 prevClip;
uniform float trust;

// Do all reconstruction, clipping and blending in a bounded luminance
// domain. The last channel retains the prior unfiltered eye distance.
vec3 compressHDR(vec3 c){
  return c/(1.+dot(c,vec3(.25,.5,.25)));
}
vec3 ycocg(vec3 c){
  return vec3(dot(c,vec3(.25,.50,.25)),(c.r-c.b)*.5,(2.*c.g-c.r-c.b)*.25);
}
vec3 toRGB(vec3 v){
  return vec3(v.x+v.y-v.z,v.x+v.z,v.x-v.y-v.z);
}
vec3 tap(vec2 uv){return compressHDR(textureLod(previous,uv,0.).rgb);}

// Five bilinear fetches approximate a separable cubic history filter.
// No filter is needed for a perfectly stationary pixel.
vec3 reconstruct(vec2 uv){
  vec2 p=uv/pixel-.5;
  vec2 f=fract(p),base=(floor(p)+.5)*pixel;
  // Slightly stronger negative lobes preserve subpixel railings over
  // successive resamples. Neighbourhood clipping bounds any overshoot.
  const float s=.669;
  vec2 a=-s*f*(1.-f)*(1.-f),d=-s*(1.-f)*f*f;
  vec2 c=f*(s+f*((3.-2.*s)+(s-2.)*f)),bc=1.-a-d;
  vec2 centre=base+pixel*c/bc;
  vec3 v=tap(centre)*bc.x*bc.y;
  v+=bc.y*(a.x*tap(vec2(base.x-pixel.x,centre.y))+d.x*tap(vec2(base.x+2.*pixel.x,centre.y)));
  v+=bc.x*(a.y*tap(vec2(centre.x,base.y-pixel.y))+d.y*tap(vec2(centre.x,base.y+2.*pixel.y)));
  return v/(bc.x+bc.y-bc.x*bc.y);
}
void main(){
  float z=textureLod(depthTex,st,0.).r;
  // Sky has no surface depth. Track its orientation with a distant proxy.
  float depth=z>=1.?1200.:planes.x/((1.-z)+z*planes.y);
  vec3 ray=vec3((st*2.-1.)*slope,-1.);
  vec4 q=prevClip*vec4(ray*depth,1.);
  // The camera and the flock move together in the tracking view.
  // Reproject each body separately. Wing tips still use colour rejection.
  float marker=textureLod(currentColor,st,0.).a;
  bool bird=marker<-.5;
  if(bird && trust>0.){
    vec3 delta=texelFetch(birdMotion,ivec2(clamp(-marker-1.,0.,159.),0),0).xyz;
    q+=lastViewProjection*vec4(delta,0.);
  }
  vec2 oldUV=.5+.5*q.xy/max(.0001,q.w);
  vec2 dp=(oldUV-st)/pixel;
  float motion=length(dp);
  float moving=smoothstep(.015,.825,motion);
  vec3 centre=vec3(0.),sum=vec3(0.),mean=vec3(0.),mom=vec3(0.);
  vec3 lo=vec3(8.),hi=vec3(-8.);
  float total=0.;
  // Reconstruct the unjittered pixel centre. The same samples describe
  // the luminance and colour ranges around silhouettes and fine foliage.
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 d=vec2(x,y);
    vec3 c=ycocg(compressHDR(textureLod(currentColor,st+d*pixel,0.).rgb));
    lo=min(lo,c);hi=max(hi,c);
    mean+=c;mom+=c*c;
    float k=exp2(-4.39*dot(d+offset,d+offset));
    sum+=k*c;total+=k;
    if(x==0&&y==0)centre=c;
  }
  mean*=1./9.;
  vec3 sigma=sqrt(max(vec3(0.),mom/9.-mean*mean));
  vec3 now=mix(sum/total,centre,.21);
  if(trust==0.)now=mix(now,mean,.19);
  bool valid=trust>0. && q.w>0. && all(lessThan(abs(oldUV-.5),.5-.5*pixel));
  if(valid){
    float oldDepth=texelFetch(previous,ivec2(oldUV/pixel),0).a;
    vec3 old=ycocg(motion<.003?tap(st):reconstruct(oldUV));
    // Rejection depends on the parallax of the two surfaces. A rotation
    // alone moves both sides of a fine edge together, even at a depth step.
    vec2 baseline=(prevClip[3].xy-q.xy/q.w*prevClip[3].w)*.5/pixel;
    float disparity=length(baseline)*abs(1./max(oldDepth,.001)-1./q.w);
    float hidden=bird ? 0. : smoothstep(.50,2.45,disparity);
    // At a disocclusion the jittered centre alone cannot represent the
    // revealed surface. Keep a spatial contribution for that first frame.
    now=mix(now,mean,hidden*.265);
    vec3 range=(1.62-.32*moving)*sigma+vec3(.008,.003,.003);
    vec3 lower=max(mean-range,lo),upper=min(mean+range,hi);
    vec3 mid=(upper+lower)*.5;
    vec3 radius=(upper-lower)*.5+vec3(.004,.002,.002);
    vec3 t=abs(old-mid)/radius;
    float excess=max(1.,max(t.r,max(t.g,t.b)));
    vec3 clipped=mid+(old-mid)/excess;
    // A moving subject such as a flying bird can have velocity independent
    // of the camera. A colour change outside the local envelope sheds history.
    float change=length(old-clipped);
    float reactive=smoothstep(.046,.218,change);
    float feedback=mix(.966,.867,moving)-.112*smoothstep(5.,37.,motion);
    if(bird)feedback=min(.784,feedback);
    feedback=min(trust,feedback)*(1.-hidden)*(1.-.91*reactive);
    old=mix(old,clipped,mix(mix(.086,.48,moving),1.,reactive));
    now=mix(now,old,feedback);
  }
  vec3 rgb=max(toRGB(now),vec3(0.))/max(.025,1.-now.x);
  gl_FragColor=vec4(min(rgb,vec3(32.)),depth);
}`;function NI(n,t,e,i,A,s,o){const{camera:r}=n,l=new te,c=new te,a=new te,p=new Z,u=new Ne,S={lastViewProjection:{value:new te},birdMotion:{value:null},currentColor:{value:t.texture},depthTex:{value:e},previous:{value:null},pixel:i,offset:{value:new Kt},slope:{value:new Kt},planes:{value:new Kt},prevClip:{value:l},trust:{value:0}},k=A(HI,S);let d=null,f=null,h=0,m=0,E=0,J=0;function y(){h=0,m=0}function I(x,g){y(),d&&(d.setSize(x,g),f.setSize(x,g))}function R(){y(),d&&(d.dispose(),f.dispose(),d=f=null,S.previous.value=null)}function T(x){r.updateMatrixWorld(!0),m&&(x<J||x-J>.15||r.position.distanceToSquared(p)>144||Math.abs(r.quaternion.dot(u))<.981||Math.abs(E-r.fov)>5)&&y(),d||(d=s(t.width,t.height),f=s(t.width,t.height)),E=r.fov,J=x,p.copy(r.position),u.copy(r.quaternion),a.copy(r.projectionMatrix),S.lastViewProjection.value.copy(c),S.birdMotion.value=n.birdMotion||null,l.multiplyMatrices(c,r.matrixWorld),c.multiplyMatrices(a,r.matrixWorldInverse),S.slope.value.set(1/a.elements[0],1/a.elements[5]),S.planes.value.set(r.near,r.near/r.far);const g=S.offset.value,V=h%Rd.length;return m?(g.fromArray(Rd[V]).multiplyScalar(1/16),h++):g.set(0,0),r.projectionMatrix.elements[8]+=2*g.x/t.width,r.projectionMatrix.elements[9]+=2*g.y/t.height,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),h*13%32/32}function q(){r.projectionMatrix.copy(a),r.projectionMatrixInverse.copy(a).invert(),S.previous.value=m?d.texture:t.texture,S.trust.value=m/(m+1),o(k,f,!1);const x=d;return d=f,f=x,m=Math.min(m+1,32),d}return{begin:T,resolve:q,reset:y,resize:I,release:R}}function xd(n){if(n.paneLight)return n.paneLight;const t=new Float32Array(256*4),e=new Xi(t,32,8,on,Wn);e.needsUpdate=!0;let i=null;const A=new Je(0,0,0,-1),s=new Je,o=new Je,r={value:0};return n.updates.push((l,c)=>{const a=c.position;let p=18,u;for(const S of n.halls||[]){const k=Math.hypot(a.x-S.x,a.z-S.z)-S.r,d=Math.max(k,S.datum-a.y,a.y-S.datum-S.H);d<p&&(p=d,u=S)}r.value=u?1-Ue.smoothstep(p,2.25,17):0,u&&(i!==u&&(i=u,t.fill(0),u.panes.forEach((S,k)=>t.set(S,4*(k%u.bays+32*Math.floor(k/u.bays)))),e.needsUpdate=!0),A.set(u.x,u.datum,u.z,u.r),s.set(u.rot,u.bays,u.rise,u.H),o.set(u.hub,u.outer,u.damage?.angle||0,u.damage?1:0))}),n.paneLight={hallBays:{value:e},hallBounds:{value:A},hallInfo:{value:s},hallActive:r,hallShaft:{value:o}}}const qd=`
uniform vec4 hallBounds,hallInfo,hallShaft;
uniform float hallActive;
uniform highp sampler2D hallBays;
vec4 traceWindow(vec3 local,float blur){
  float h=hallInfo.z,bays=hallInfo.y,wall=hallBounds.w-.473;
  float level=floor((local.y-.47)/h);
  float y=local.y-.738-level*h;
  vec3 ray=normalize(vec3(.866,.477,.152));
  float dp=dot(ray.xz,local.xz),b=dot(ray.xz,ray.xz);
  float t=(sqrt(max(0.,dp*dp+b*(wall*wall-dot(local.xz,local.xz))))-dp)/b;
  float Y=y+t*ray.y;
  if(Y>h-.35||Y<.36||t<.23||level<0.)return vec4(0.);
  vec3 q=local+ray*t;
  float slot=(atan(q.x,q.z)-hallInfo.x)*bays/6.2831853;
  float bay=floor(slot+.5);
  vec4 pane=texelFetch(hallBays,ivec2(mod(bay,bays),level),0);
  if(pane.x<.01)return vec4(0.);
  float X=(slot-bay)*6.2831853*hallBounds.w/bays;
  float halfSpan=pane.x*.5,s=fract(pane.w)*2.;
  float e=(s*s-1.)*.5;
  float fall=(1.+e)*halfSpan-length(vec2(abs(X)+e*halfSpan,max(0.,Y-pane.y-pane.z)));
  float margin=min(Y-pane.y,fall);
  float aperture=smoothstep(.018-blur,.08+blur,margin);
  aperture*=smoothstep(.08,.49,dot(normalize(q.xz),ray.xz));
  // Drums shield each other at grazing angles. The stone newel casts
  // a real interruption in the pattern on the opposite side of a stair.
  float k=clamp(-dp/b,0.,t);
  aperture*=smoothstep(hallShaft.x-.06,hallShaft.x+.068,length(local.xz+ray.xz*k));
  float transmission=aperture*exp(-.139*t);
  if(pane.x>1.42)transmission*=smoothstep(.023,.079+blur,abs(X));
  return vec4(floor(pane.w)+X/pane.x,(Y-pane.y)/pane.x,aperture,transmission);
}
`,BI=qd+`
vec3 glassMist(vec3 eyePoint,vec3 ray,float end,float noise){
  vec3 o=eyePoint-hallBounds.xyz;
  if(hallActive<.01||length(o.xz)>hallBounds.w-.53||o.y<.61||o.y>hallInfo.w)return vec3(0.);
  vec3 beam=vec3(0.);
  float dl=min(13.,end)/18.;
  // Stratify the airborne colour separately from the crisp image on stone.
  for(int i=0;i<18;i++){
    vec3 p=o+ray*dl*(float(i)+.071+.858*noise);
    if(length(p.xz)>hallBounds.w-.51)break;
    vec4 sampleUV=traceWindow(p,.057);
    float s=floor(sampleUV.x*.5+.5);
    if(sampleUV.w>0.){
      float key=cos(sampleUV.y*7.21+s+sampleUV.x*4.4);
      vec3 hue=mix(vec3(.087,.367,.364),vec3(1.28,.678,.179),smoothstep(-.65,.64,key));
      float ribs=.31+.69*smoothstep(-.64,.38,sin(sampleUV.x*44.+2.4*cos(sampleUV.y*19.))+.284*cos(sampleUV.y*57.));
      beam+=sampleUV.w*ribs*mix(hue,vec3(1.047,.692,.334),.43+.351*sin(sampleUV.y*12.+s));
    }
  }
  return .051*dl*beam;
}
`,vI=qd+id+`
vec3 lanternFill(vec3 p,vec3 n,out vec3 direct){
  direct=vec3(1.);
  if(hallActive<=.001)return vec3(0.);
  vec3 local=p-hallBounds.xyz;
  float r=length(local.xz),R=hallBounds.w;
  if(r>R-.19||local.y<.35||local.y>hallInfo.w+.12)return vec3(0.);
  float v=hallActive*smoothstep(.19,.78,R-r);
  float bays=hallInfo.y,h=hallInfo.z;
  float level=floor((local.y-.48)/h);
  float y=local.y-.738-h*level;
  float a=atan(local.x,local.z)-hallInfo.x;
  float slot=a*bays/6.2831853;
  float opening=fract(slot+.5)-.5;
  float arc=6.2831853*r/bays;
  vec3 radial=vec3(local.x,0.,local.z)/max(r,.01);
  float faces=.61+.39*dot(n,radial);
  // Soft sky admitted through the splayed arch, attenuated at both sills.
  float d=R-.79-r;
  float o=opening*arc;
  float window=exp(-.52*abs(d)-.37*o*o-.36*abs(y-2.16));
  vec3 sky=vec3(.151,.196,.24)*window*(.74+.32*faces);
  // Amber pools from every third wall bracket.
  float slotIndex=mod(floor(slot),bays);
  float lit=1.-step(.5,mod(slotIndex+level,3.));
  vec3 L=vec3((fract(slot)-.5)*arc,y-2.557,d-.61);
  float d2=dot(L,L);
  vec3 lamp=vec3(.626,.281,.074)*lit/(.396+d2)*(1.-smoothstep(2.,4.4,d2));
  float outerAO=smoothstep(.0,.69,abs(d));
  float innerAO=smoothstep(.0,.52,abs(r-hallShaft.x));
  float floorAO=smoothstep(.0,.48,abs(y));
  float occlusion=.47+.53*max(min(innerAO,outerAO),floorAO);
  float stair=1.-smoothstep(hallShaft.y-.4,hallShaft.y+.4,r);
  vec3 fill=mix(vec3(.121,.122,.131),vec3(.22,.201,.173),stair);
  fill*=.79+.21*n.y+.15*faces;
  // Bounce from the pale threshold onto the landing and its floor tablet.
  vec3 tablet=vec3(sin(a)*r,y-1.66,cos(a)*r-hallShaft.x);
  fill+=vec3(.47,.356,.226)*exp(-1.27*dot(tablet,tablet));
  vec3 dust=vec3(0.);
  vec3 ray=normalize(vec3(.866,.477,.152));
  vec4 rayPane=traceWindow(local,.012);
  if(rayPane.z>.001){
    vec3 dye=roseDye(rayPane.xy,.0065);
    direct=mix(vec3(1.),dye*1.37,rayPane.z*v);
    float inclination=max(0.,dot(n,ray));
    float grain=sin(rayPane.x*83.+2.*sin(rayPane.y*52.))*cos(rayPane.y*151.+1.4*sin(rayPane.x*129.));
    float refraction=.935+.361*grain+.264*sin(rayPane.y*21.+sin(rayPane.x*42.));
    dust=rayPane.w*(dye*(.452+13.71*inclination)*refraction+.053*sqrt(dye));
  }
  return (fill+sky+lamp+dust)*occlusion*v;
}`,Td=`
precision highp sampler3D;
uniform sampler3D weather;
uniform vec3 sun;
uniform float time;
uniform float cloudClock;
uniform vec4 cloudPuff,cloudWisp;
uniform float cloudStride;
uniform sampler2D shade;
uniform mat4 lightMatrix;
uniform float sprayActive;

float sat(float x){return clamp(x,0.,1.);}
vec4 field(vec3 p){return textureLod(weather,p,0.);}
float visibility(vec3 p){
    vec3 s=(lightMatrix * vec4(p,1.)).xyz;
    if(max(abs(s.x-.5),abs(s.y-.5))>.5 || s.z<0. || s.z>1.) return 1.;
    return step(s.z-.00025,unpackRGBAToDepth(textureLod(shade,s.xy,0.)));
}
float phase(float g,float c) {
  float f=max(0.001,1.+g*g-2.*g*c);
  return (1.-g*g)/(f*sqrt(f));
}

// A higher wind layer breaks the sunlight over the eastern bank.
// Projecting a point along the solar vector gives the same cloud shadow
// through every column of air, including in the river's reflected view.
vec2 highLayer(vec3 p){
  return p.xz+sun.xz*((518.-p.y)/sun.y)-vec2(.997,-.419)*(cloudClock-25.);
}
float highCover(vec2 x){
  vec3 p=vec3(x.x*.00143,.134,x.y*.00143);
  vec3 a=field(p).rgb;
  vec3 b=field(p*3.679+.032*a).rgb;
  float profile=.511*a.x+.301*a.y+.21*b.x+.11*b.y;
  // A sun break between the castle and the two high cirques.
  float wave=.051*sin(x.x*.018+x.y*.006)+.033*cos(.031*x.y-.005*x.x);
  return profile+wave;
}
vec3 sunScreen(vec3 light,vec3 ro,vec3 rd,float distance,float jitter){
  float align=dot(rd,sun);
  if(align<.261||distance<81.)return light;
  float lengthToBank=min(distance,421.);
  vec2 origin=highLayer(ro);
  vec2 stepPlane=(rd.xz-sun.xz*(rd.y/sun.y))*lengthToBank;
  float rays=0.;
  #ifdef LIVE_SAMPLES
    const int stages=13;
  #else
    const int stages=7;
  #endif
  for(int i=0;i<stages;i++){
    float u=.19+.81*(float(i)+jitter)/float(stages);
    float cover=highCover(origin+u*stepPlane);
    float beam=1.-smoothstep(.407,.537,cover);
    rays+=beam*(.64+.719*u);
  }
  rays/=float(stages);
  float farSun=smoothstep(.261,.917,align)*smoothstep(81.,344.,lengthToBank);
  float aureole=.122+.068*phase(.707,align);
  vec3 source=vec3(1.17,.947,.702)*aureole*rays;
  return light*(1.-.296*farSun)+farSun*source;
}
vec3 skyColor(vec3 rd){
  float elev=max(0.,rd.y);
  float facing=sat(dot(rd,sun));
  vec3 sky=mix(vec3(.284,.446,.601), vec3(.031,.093,.171),pow(1.-exp(-elev*6.36),.51));
  // Warm the far, sunward horizon while retaining the deep zenith.
  float band=exp(-abs(rd.y)*3.673);
  float rim=smoothstep(-.673,.906,dot(rd,sun));
  sky+=band*vec3(.382,.228,.091)*rim*rim;
  sky += vec3(.047,.032,.016)*phase(.833,facing);
  sky += vec3(.013,.008,.004)*phase(.971,facing);
  sky += vec3(70.,47.,22.)*smoothstep(.999951,.999980,facing);
  if(rd.y>0.023) {
    // wispy high-altitude ice, separate from the cumulus layer
    vec3 q=(eye + rd * ((4800.-eye.y)/rd.y))*.000018;
    q.x-=cloudClock*.00047;
    vec4 p=field(q*vec3(1.0,1.,2.4));
    vec4 f=field(vec3(6.*q.x,p.x*.10+q.y,15.*q.z+p.x*.32));
    float cirrus=smoothstep(.52,.91,p.x*.54+f.x*.32+f.y*.14)*.24*smoothstep(.023,.3,rd.y);
    sky=mix(sky,vec3(1.24,1.09,.952),cirrus);
    if(facing>.38&&rd.y>.129&&eye.y<516.){
      vec2 pos=highLayer(eye+rd*((518.-eye.y)/rd.y));
      float form=highCover(pos);
      float high=field(vec3(pos*.0142,.48)).x;
      form+=.073*(high-.5);
      float core=smoothstep(.467,.714,form);
      float thin=smoothstep(.462,.596,form)*(1.-core);
      float edge=1.-smoothstep(.0,.103,abs(.565-form));
      vec3 boundary=vec3(.22,.289,.354)*(.68+.561*high);
      boundary+=vec3(1.86,1.285,.717)*(.147+.387*edge+.239*thin)*(.36+.24*high+.077*phase(.726,facing));
      float cover=clamp(.881*core+1.03*thin,0.,.892);
      sky=mix(sky,boundary,cover*smoothstep(.38,.739,facing)*smoothstep(.129,.352,rd.y));
    }

  }
  return sky;
}
// Multi-scale erosion. A bank of small, fractured cumulus surrounds a clear central column.
// The base stratus deck is tens of metres below the keel, while distant convection
// reaches above the camera and can project long, self-shadowing cloud walls.
// A low bank sliding over the aqueducts and a thinner high veil.
// Extinction is integrated with the distant cumulus field, including
// self-shadowing and shadowing by the high city in the light ray march.
float veil(vec3 p,vec4 centre,vec3 extent,bool detail){
    if(centre.w<.0001)return 0.;
    vec3 delta=p-centre.xyz;
    vec3 q=delta/extent;
    float distance2=dot(q,q);
    if(distance2>=1.)return 0.;
    vec3 local=(delta-vec3(.47,.05,-.163)*cloudClock)*vec3(.0048,.0084,.0048);
    vec4 n=field(local+vec3(.213,.848,.502));
    float curl=.68*(n.r-.49)+.43*(n.g-.488)+.29*(n.b-.515);
    if(detail){
      vec4 ripples=field(local*3.46+.084*n.rgb+vec3(0.,.0015*cloudClock,.8));
      curl+=.204*(ripples.g-.48)+.171*(ripples.r-.53);
    }
    float shape=.457-.693*distance2+curl;
    return centre.w*smoothstep(-.18,.42,shape)*(1.-smoothstep(.74,1.,distance2));
}
float passingFog(vec3 p,bool detail){
    if(p.y<9.||p.y>126.)return 0.;
    float d=veil(p,cloudPuff,vec3(74.,33.,58.),detail);
    d+=veil(p,cloudWisp,vec3(62.,19.,52.),detail);
    return d*smoothstep(43.,74.,length(p.xz));
}
float cloudDensity(vec3 wp, bool highDetail) {
    // The clear core follows the castle. Each periodic noise field moves
    // independently through that fixed volume, with no wind reversal.
    vec3 p=wp;
    vec3 drift=vec3(1.237,.026,-.424)*(cloudClock-25.);
    vec3 air=p-drift;
    float r=length(p.xz);
    if(p.y>435. || (r<100. && p.y>-105.))return 0.;
    vec3 flow=(p-.766*drift)*vec3(.000392,.000521,.000392);
    vec4 macro=field(flow+vec3(.159,.675,.406));
    vec4 w=field((p-.92*drift)*.00101+vec3(.03,.09,.82));
    float base=mix(macro.r,macro.g,.27);
    float rim=1.-smoothstep(120.,315.,abs(r-357.));
    float skyWindow=1.-smoothstep(58.,196.,abs(p.x+.205*p.z));
    float opening=skyWindow*smoothstep(0.,240.,p.z);
    float updraft=clamp((base-.445)*2.6,0.,.90);
    float distanceBank=smoothstep(340.,810.,r);
    // A lower, broken bank leaves clear air to the glacial ranges.
    float altitude=-89.+469.*updraft*distanceBank;
    float columns=smoothstep(.301,.647,macro.g+.46*(w.b-.5));
    float pass=1.-smoothstep(375.,1029.,r);
    altitude-=(1.-pass)*mix(182.,36.,columns);
    altitude+=84.*(macro.b-.4);
    // Near billows allowed on both sides; the camera crosses a low bank during its ascent.
    float edges=max(smoothstep(.16,.7,abs(p.x)/max(r,1.)),smoothstep(0.,180.,-p.z));
    float gate=1.-smoothstep(0.,1.,length((p.xz-vec2(-135.,146.))/vec2(186.,135.)));
    float bankHeight=-104.+rim*(42.+136.*edges+98.*(base-.47)) - 145.*opening;
    bankHeight=mix(bankHeight,min(bankHeight,-88.),smoothstep(0.,.57,gate));
    float top=max(altitude,bankHeight)-23.;
    float global= min((top-p.y)*.0041,(p.y+357.)*.006);
    global=min(global,(r-179.)*.0045);
    // Large eroded fields; second and third bands modulate detail on the surface.
    vec4 n=field(air*.00238+vec3(.46,.25,.03)+.037*(w.rgb-.5));
    float shape = global + .42*(w.r-.49)+.23*(w.g-.52)+.34*(n.r-.47)+.24*(n.g-.43);
    shape=max(shape,(-176.-p.y)*.007 + (n.r-.50)*.42+(n.g-.40)*.24+.54*(w.r-.5));
    // The sunward approach cuts through a natural break in the updrafts.
    float clear=smoothstep(-60.,158.,p.z)*(1.-smoothstep(208.,372.,p.x))*smoothstep(-160.,-45.,p.x);
    float front=smoothstep(24.,180.,p.z)*(1.-smoothstep(145.,255.,abs(p.x+60.)));
    float cap=(-101.-p.y)*.008+.38*(n.r-.47)+.12*(n.g-.47)+.45*(macro.g-.52);
    shape=mix(shape,min(shape,cap),max(clear,front));
    // Islands of dense mist curl up through the cleft below the buttresses.
    shape=min(shape,(r-145.)*.012+max(0.,-112.-p.y)*.025);
    if(p.y<42. && p.z>3. && r<422.){
       float coldShelf=1.-length((p-vec3(-226.,-118.,215.))/vec3(78.,55.,84.));
       float prow=1.-length((p-vec3(-84.,-119.,134.))/vec3(54.,49.,52.));
       float crest=1.-length((p-vec3(169.,-73.,114.))/vec3(98.,65.,83.));
       float finger=1.-length((p-vec3(74.,-54.,147.))/vec3(54.,36.,46.));
       float baseCloud=max(max(crest,prow),max(coldShelf,finger));
       vec4 a=field(air*.00432+w.gba*.054);
       float swirl=.15*(a.r-.47)+.21*(a.g-.48)+.17*(n.g-.48)+.19*(n.r-.5);
       float curl=.32*baseCloud+swirl;
       shape=max(shape,curl);
    }
    // Low local cloud fingers. Turbulent wisps slip past the fractured
    // ends without filling the street, rooms or summit with opaque white.
    if(r>121.&&r<338.&&p.y<83.&&p.y>-134.) {
       float radius=1.-smoothstep(26.,86.,abs(r-185.));
       float flank=smoothstep(.14,.9,abs(p.x)/r);
       float windowZ=smoothstep(108.,184.,p.z)*(1.-smoothstep(28.,134.,abs(p.x)));
       float capY=-4.+flank*24.+(w.x-.5)*53.+(n.g-.5)*24.-18.*windowZ;
       float caul=min((capY-p.y)*.011,(p.y+102.)*.011);
       float voil=min(caul,(radius-.73)*.6);
       vec4 rolling=field((p-1.137*drift)*vec3(.0051,.00873,.0051)+n.gba*.041);
       float fold=.54*(w.g-.48)+.434*(n.r-.52)+.364*(rolling.r-.48)+.21*(rolling.g-.54);
       float shelf=min((r-133.)*.012,voil-.202+fold);
       shelf=min(shelf,(capY+12.-p.y)*.015);
       shape=max(shape,shelf);
    }
    // Orographic updrafts above the distant ridgeline. The lift is
    // stationary, while the rising air and small curls drift across it.
    // Separate cells leave gaps for shafts of light between summits.
    if(r>338.&&r<1360.&&p.y> -103.){
       vec3 cell=p;
       cell.x-=.162*max(0.,cell.y);
       cell.z+=.089*max(0.,cell.y);
       vec3 offset=vec3(w.g-.48,w.r-.51,w.b-.49)*87.+(macro.gbr-.5)*78.;
       cell+=offset;
       float polar=length((cell-vec3(-759.,116.,-667.))/vec3(247.,199.,231.));
       float west=length((cell-vec3(-1096.,95.,-323.))/vec3(224.,187.,264.));
       float peaks=length((cell-vec3(215.,128.,-711.))/vec3(178.,189.,159.));
       float steppe=length((cell-vec3(428.,141.,-908.))/vec3(209.,201.,221.));
       float cape=length((cell-vec3(638.,169.,-334.))/vec3(227.,237.,272.));
       float east=length((cell-vec3(766.,185.,-29.))/vec3(213.,224.,172.));
       float silver=length((cell-vec3(898.,108.,275.))/vec3(224.,173.,234.));
       float peak=min(min(min(polar,west),min(peaks,steppe)),min(min(cape,east),silver));
       float col=.666*(1.-peak)+.36*(w.r-.493)+.28*(w.g-.487)+.229*(n.g-.463)+.247*(n.r-.46);
       col=min(col,min((r-338.)*.007,(p.y+103.)*.007));
       shape=max(shape,min((431.-p.y)*.008,col));
    }
    if(shape<-.131)return 0.;
    shape+=.105*(n.b-.54)+.052*(n.a-.56);
    if(highDetail) {
        vec4 e=field(air*.00956+ vec3(0.,time*.00085,0.) + .028*(n.rgb-.5));
        shape+=.082*(e.r-.56)+.082*(e.g-.5)+.048*(e.b-.50)+.022*(e.a-.49);
        if(shape<.088)shape+=.049*(field(air*.0342+vec3(0.,-.003*time,0.)).g-.60);
    }
    return smoothstep(-.014,.173,shape);
}
vec3 illumination(vec3 p,float d,float c,float jitter){
    float tau=0.;
    float pos=1.6+jitter*2.;
    for(int i=0;i<LIGHT_STEPS;i++){
        float ds=pos*1.1;
        vec3 sampleP=p+sun*pos;
        tau+=ds*(cloudDensity(sampleP,false)+passingFog(sampleP,false));
        pos+=ds;
    }
    tau*=.176;
    // The orthographic atlas only spans the island. Let its projected
    // shadow lose definition across the distant, optically thick cloud deck.
    float occ=mix(visibility(p),1.,smoothstep(150.,330.,length(p-vec3(0.,34.,0.))));
    float sunward=smoothstep(-.926,.191,c);
    float silver=phase(.647,c)*.288+.183*phase(-.19,c)+.199;
    float scattered=exp(-tau*.39)*.078+exp(-tau*.137)*.021;
    float direct=silver*exp(-tau*1.42);
    // Large cast shadows modulate smaller lobes. The field is fixed to
    // the advected air mass so highlights do not follow the camera.
    vec3 airPos=p-vec3(1.237,.026,-.424)*(cloudClock-25.);
    vec3 driftSample=field(airPos*.000921+vec3(.481,.217,.796)).rgb;
    float blanket=smoothstep(.192,.736,.652*driftSample.x+.348*driftSample.y);
    float horizonGlow=smoothstep(-.639,.419,dot(normalize(airPos.xz+vec2(.001)),normalize(sun.xz)));
    float opening=(.043+.979*blanket)*(.205+.97*sunward)*(.36+1.284*horizonGlow);
    vec3 daylight=vec3(8.77,4.945,2.012)*(direct+scattered)*opening*mix(.11,1.,occ);
    float h=smoothstep(-230.,125.,p.y);
    vec3 ambient=mix(vec3(.017,.041,.082),vec3(.064,.135,.204),h);
    ambient *= (.692+.532*exp(-tau*.33))*(.759+.38*blanket);
    return daylight*(.67+.33*smoothstep(0.,.36,d)) + ambient;
}

// Fine aerosol from the broken race. Its centre follows the same ballistic path
// as the geometry but the outer mist slows and entrains the prevailing wind.
float sprayDensity(vec3 p) {
    if(sprayActive<.5||p.y>30.||p.x> -30.||p.z<72.||p.z>248.||p.x< -166.)return 0.;
    float a=sqrt((32.68-p.y)/4.905);
    a+=a*a*.01156;
    vec2 q=mat2(.79608,-.60519,.60519,.79608)*p.xz;
    q-=vec2(.37*a*a,166.5+a*5.65-a*a*.135);
    float dist=length(q/vec2(1.45,1.));
    float width=1.1+a*(1.1+.21*a);
    if(dist>width*2.4)return 0.;
    vec4 v=field(vec3(q*.014,(a-time)*.095));
    vec4 n=field(vec3(q*.039,(a-time)*.19)+v.gba*.09);
    float w=max(0.,1.-dist/(width*1.37)+.65*(v.r-.41)+.54*(v.g-.5)+.44*(n.b-.45));
    return w*w*.185*smoothstep(.42,3.6,a)*(1.-smoothstep(3.4,7.8,a));
}
vec4 cloudLayer(vec3 ro,vec3 rd,float limit,float jitter) {
    if(ro.y>434.&&rd.y>=0.)return vec4(0.,0.,0.,1.);
    float c=dot(rd,sun);
    float t=2.;
    vec3 sum=vec3(0.);
    float trans=1.;
    float cameraR=length(ro.xz);
    // Start at the first possible cloud if already inside the eye.
    float clearR=cloudWisp.w>.001?43.:cloudPuff.w>.001?54.:96.;
    if(cameraR<clearR && ro.y>-101.)t=max(t,min((ro.y+101.),clearR-cameraR));
    if(t>=limit)return vec4(0.,0.,0.,1.);
    for (int i=0;i<SKY_STEPS;i++){
        if(t>=limit || trans<.008)break;
        float dt=(3.1+.014*t)*STEP_SCALE*cloudStride;
        dt=min(dt,limit-t);
        vec3 p=ro+rd*(t+jitter*dt);
        if(p.y>435. && rd.y>0.) break;
        float d=cloudDensity(p,true)+sprayDensity(p)+passingFog(p,true)*smoothstep(4.,37.,t);
        if(d>.0001) {
            float a=1.-exp(-.098*d*dt);
            vec3 light=illumination(p,d,c,jitter);
            float air=1.-exp(-t*.000118);
            vec3 aerial=mix(vec3(.154,.269,.391),vec3(.963,.681,.444),pow(max(0.,c),2.));
            sum+=trans*a*mix(light,aerial,air);
            trans*=1.-a;
        }
        t+=dt;
    }
    return vec4(sum,trans);
}
`,{sin:os,cos:Cc,PI:Bs,min:gd,max:NS,floor:LI}=Math,vo=(n,t,e)=>[t*os(n),e,t*Cc(n)],ia=(n,t,e)=>n+(t-n)*e,Vd=(n,t,e)=>t.map((i,A)=>ia(i,e[A],n)),Aa=n=>.5-.5*Cc(Bs*n),Md=[[0,-26.18,74.4,126.28,-15,69.15,98.6,61.2,.28],[3.06,-11.68,84.72,116.73,-4.91,80.17,85.53,58,1.72],[5.66,1.2,92.19,104.26,-.36,89.76,59.61,56.68,.39],[7.5,4.12,92.86,92.21,-.11,90.48,48.15,57.7,-.97],[10.32,.66,86.34,72.54,-.05,84.83,46.96,61.53,-.74],[12.47,-1.9,82.23,58.16,.66,81.54,40.19,62.61,.66],[13.61,-1.72,81.92,51.25,.53,82.04,33.91,62.46,.72],[15,-.87,82.45,43.94,.48,87.12,25.22,65,.23]],Ud=[n=>{const t=ia(.047,.278,n),e=vo(t,134.29+.78*os(n*Bs),34.44+.91*n+1.23*n**3),i=vo(.344+.144*n,132.9-4.94*n,36.71+3.4*n);return[...e,...i,59-5.8*n,-1.28+1.9*n]},n=>{const t=ia(.212,.553,n);return[...vo(t,221+226*(1-(1-n)**1.54),87+58*n),...Vd(n,[14,62,52],[4,45,8]),52-6.2*n,-1.57*(1-n)]},n=>{const t=bn[0].first,e=-5.09+39.69*n,i=.5*(e+Math.sqrt(e*e+9)),A=Aa(NS(0,2*n-1)),s=t.a(e),o=t.bottom+26*i/t.length+2.31+.47*(1-Aa(n))+.95*A,r=Pe(s,t.R+.57*Cc(3.7*n),o),l=Pe(t.a(e+14),t.R-.49-10.77*A,41.76+24.58*n-6.04*A);return[...r,...l,61.8-.5*n,1.04*os(Bs*n)]},n=>{const t=ia(.534,1.293,n),e=14.12-.85*os(Bs*n),i=59.84+6.99*n*n;return[-43.92+e*os(t),i,94.09+e*Cc(t),-44.55,64.49+1.95*n,93.21,60+1.73*n,0]},n=>KS(n*7.5,Md).slice(1),n=>KS((1+n)*7.5,Md).slice(1),n=>{const t=vo(1.067-.361*n,32.23-5.23*n,82.11+1.18*n*n),e=Vd(Aa(n),[6.26,82.51,15.19],[.06,87.44,6.63]);return[...t,...e,58.9+1.31*n,-.7*os(Bs*n)]},n=>{const t=1-(1-n)**1.53,e=ia(3.114,3.441,t),i=vo(e,28.633-1.34*os(n*Bs),81.81+2.13*Aa(n)),A=vo(e-.824,20.037,82.32+10.7*Aa(n));return[...i,...A,54.5+4.6*n,-.37*os(Bs*n)]}];function DI(n,t=n){const e=NS(0,gd(Ud.length-1,LI(t/7.5+1e-6)));return Ud[e](NS(0,gd(1,n/7.5-e)))}function YI(n,t){const e=(i,A,s,o,r,l,c)=>{const a=(t+s)/A,p=a-Math.floor(a),u=o+Math.floor(a)*2.399963,S=(p-.5)*218,k=Ue.smoothstep(p,.07,.34)*(1-Ue.smoothstep(p,.68,.94));i.value.set(Math.sin(u)*r+Math.cos(u)*S,l+9*Math.sin(4.27*p+u),Math.cos(u)*r-Math.sin(u)*S,c*k)};e(n.cloudPuff,68,-22.69,-.228,128,52,.341),e(n.cloudWisp,89,42.75,1.07,92,92,.115)}const FI=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
`,bd=`
#include <packing>
varying vec2 st;
uniform vec2 pixel;
uniform float jitter;
uniform mat4 invProj, worldCam;
uniform vec3 eye;
uniform sampler2D rawColor,depthTex,mountain;
float hash(vec2 v){
  // Interleaved gradient noise, with a different low-discrepancy offset per subframe.
  #ifdef LIVE_SAMPLES
    return fract(52.982031*fract(dot(v,vec2(.06711056,.00583715)))+jitter);
  #else
    return fract(52.982031*fract(dot(v+vec2(jitter*8.3),vec2(.06711056,.00583715))));
  #endif
}
vec3 fromZ(vec2 u,float d) {
   vec4 p=invProj * vec4(u*2.-1.,d*2.-1.,1.);
   return p.xyz/p.w;
}
vec3 at(vec2 u){return fromZ(u,textureLod(depthTex,u,0.).r);}
`,zI=bd+`
void main(){
  float z=textureLod(depthTex,st,0.).r;
  if(z>=1.){gl_FragColor=vec4(1.,3000.,0.,1.);return;}
  vec3 p=fromZ(st,z);
  vec3 dx=at(st+vec2(pixel.x,0))-p;
  vec3 dx2=p-at(st-vec2(pixel.x,0));
  vec3 dy=at(st+vec2(0,pixel.y))-p;
  vec3 dy2=p-at(st-vec2(0,pixel.y));
  if(abs(dx.z)>abs(dx2.z))dx=dx2;
  if(abs(dy.z)>abs(dy2.z))dy=dy2;
  vec3 n=cross(dx,dy);
  vec3 normal=n*inversesqrt(max(dot(n,n),1e-18));
  float spin=6.2831853*hash(gl_FragCoord.xy);
  float offset=hash(gl_FragCoord.yx+3.);
  vec2 axis=vec2(cos(spin),sin(spin));
  // Paired, antipodal samples. One band catches mortar, stair lips and
  // foliage. The second follows the scale of vaults and building corners.
  float reach=clamp(.94-p.z*.033,1.09,6.8);
  float scale=1./max(.001,-2.*p.z*invProj[1][1]);
  float bias=.0013+abs(p.z)*.00031;
  vec2 spacing=vec2(pixel.x/pixel.y,1.);
  float ao=0.;
  for(int i=0;i<AO_STEPS;i++){
    float u=(float(i)+offset)/float(AO_STEPS);
    float radius=mix(reach*.31,reach,smoothstep(.14,.68,u));
    vec2 stepUV=axis*spacing*(1.55*pixel.y+min(.165,reach*scale)*u*u);
    for(int j=0;j<2;j++){
      vec2 coord=st+(j==0?stepUV:-stepUV);
      vec3 v=at(coord)-p;
      float len2=max(dot(v,v),.0000001);
      float cosine=(dot(normal,v)-bias)*inversesqrt(len2);
      float falloff=max(0.,1.-len2/(radius*radius));
      ao+=max(0.,cosine-.068)*falloff*falloff;
    }
    axis=mat2(-.737369,.67549,-.67549,-.737369)*axis;
  }
  float f=max(.129,exp2(-ao*(4.55/float(AO_STEPS))));
  gl_FragColor=vec4(f,-p.z,0.,1.);
}
`,XI=bd+Td+BI+ZI+PI+`
uniform sampler2D aoTex;
uniform float weight, debugMode;
float occlusion(float vz) {
  vec2 uv=st;
  float sum=.0,t=.0;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 d=vec2(x,y);
    vec2 v=textureLod(aoTex,uv+pixel*d,0.).rg;
    float dz=abs(v.g-vz)/(.024+.0068*vz);
    float s=exp2(-dz*dz-dot(d,d)*.59);
    sum+=v.r*s;
    t+=s;
  }
  return t>0.?sum/t:1.;
}
vec3 inAir(vec3 surface,vec3 rd,float limit,float u){
    // Integrate along the part of the ray near the island. The short path
    // outside the volume has its own analytic aerial perspective.
    float along=-dot(eye-vec3(0.,62.,0.),rd);
    float start=max(.0,along-192.);
    float finish=min(limit,along+192.);
    float path=max(.0,finish-start);
    vec3 skyTint=vec3(.22,.311,.469);
    float remote=max(.0,limit-path);
    if(limit>4000.)remote=0.;
    float transmission=1.;
    vec3 radiant=vec3(0.);
    vec3 wind=vec3(.171,-.032,-.065)*time;
    float mie=.367+.219*phase(.533,clamp(dot(rd,sun),-1.,1.));
    if(path>.15){
      float ds=path/float(AIR_STEPS);
      for(int i=0;i<AIR_STEPS;i++){
        vec3 p=eye+rd*(start+ds*(float(i)+u));
        float radius=length(p.xz);
        float envelope=(1.-smoothstep(139.,174.,radius))*smoothstep(4.,38.,p.y)*(1.-smoothstep(115.,165.,p.y));
        float extinction=.000091+.000176*(1.-smoothstep(-121.,-5.,p.y));
        float dust=0.;
        if(envelope>.001){
          vec3 q=(p-wind)*vec3(.018,.034,.018);
          vec4 n=field(q);
          float wisps=smoothstep(.25,.742,dot(n.rgb,vec3(.59,.293,.117)));
          float shelf=min(abs(p.y-34.),min(abs(p.y-60.),abs(p.y-83.)));
          float low=1.-smoothstep(.91,12.,shelf);
          float nearWard=1.-smoothstep(96.,158.,radius);
          float canopy=1.-smoothstep(24.,73.,radius);
          float inGrove=canopy*smoothstep(67.,83.,p.y);
          dust=envelope*(.00012+(.000571+.00094*low)*wisps)*(.43+.57*nearWard);
          dust+=inGrove*(.000698+.00437*wisps)*(.352+.648*smoothstep(17.,40.,radius));
          // Wind catches spray over each parapet. Keep the body of the
          // layer below the eye, with thin tongues climbing the buttresses.
          float reach=1.-smoothstep(8.,27.,min(abs(radius-88.),min(abs(radius-115.),abs(radius-138.))));
          float cloudlet=smoothstep(.382,.71,.64*n.g+.212*n.r+.148*n.b);
          float bank=reach*envelope*(.42+.58*cloudlet);
          float spray=(1.-smoothstep(.52,5.97,shelf))*bank;
          dust+=.000251*bank+.002149*spray*wisps;
          float glade=(1.-smoothstep(12.,44.,radius))*(1.-smoothstep(.6,7.45,abs(p.y-82.)));
          dust+=glade*.001463*(.29+1.06*wisps);
          dust*=mix(1.,.433+.567*smoothstep(8.,26.,length(eye-p)),inGrove);
        }
        extinction+=dust;
        // Single scattering with shadow-map visibility toward the sun.
        float alpha=1.-exp(-extinction*ds);
        float beam=visibility(p);
        vec3 fill=mix(vec3(.088,.154,.231),vec3(.136,.173,.21),dust/extinction);
        float canopy=1.-smoothstep(32.,84.,radius);
        vec3 beamColor=mix(vec3(1.34,1.148,.87),vec3(1.626,1.194,.742),canopy);
        vec3 source=fill+beamColor*mie*beam*(.236+.781*envelope+(2.072-1.527*(1.-smoothstep(7.,39.,radius)))*canopy);
        radiant+=transmission*alpha*source;
        transmission*=1.-alpha;
      }
    }
    return radiant+transmission*mix(skyTint,surface,exp(-remote*.000082));
}
void main(){
   vec4 color=textureLod(rawColor,st,0.);
   float z=textureLod(depthTex,st,0.).x;
   vec3 ray=fromZ(st,z);
   vec3 rd=normalize(mat3(worldCam)*ray);
   bool empty=z>=1.;
   float u=hash(gl_FragCoord.xy);
   float limit=empty?4200.:length(ray);
   vec3 col=color.rgb;
   if(empty){
      // The alpine horizon is farther away than the cloud deck. Keep it
      // in its own depth layer so near spray crossing a summit is still
      // in front of that deck, even when a cloud is completely opaque.
      vec4 ridge=textureLod(mountain,st,0.);
      if(ridge.a>1.)limit=ridge.a;
      col=ridge.a>1.?ridge.rgb:skyColor(rd);
   } else {
      if(color.a>2.022)col=reflectedPaving(col,ray,rd,color.a-2.);
      float ao=occlusion(-ray.z);
      col*=mix(vec3(.071,.086,.123),vec3(1.),ao);
    }
   vec4 cloud=cloudLayer(eye,rd,limit,u);
   if(empty){
     vec3 background=col*cloud.a+cloud.rgb;
     col=color.rgb+(1.-clamp(color.a,0.,1.))*background;
   }
   col=plungeSpray(col,rd,limit,u);
   col=inAir(col,rd,empty?4200.:limit,u);
   col+=glassMist(eye,rd,limit,u);
   vec3 rgb=sunScreen(empty?col:col*cloud.a+cloud.rgb,eye,rd,limit,u);
   if(debugMode==1.)rgb=vec3(occlusion(-ray.z));
   if(debugMode==2.)rgb=color.rgb;
   float marker=weight==1. && !empty && color.a<0.?color.a:weight;
   gl_FragColor=vec4(clamp(rgb,vec3(0.),vec3(32.))*weight,marker);
}
`,_I=`
varying vec2 st;
uniform sampler2D source;
uniform vec2 spacing;
uniform float threshold;
void main(){
  vec3 c=vec3(0.);
  float total=0.,meter=0.;
  for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){
     vec2 v=vec2(x,y);
     float w=exp(-.32*dot(v,v));
     vec4 tap=textureLod(source,st+v*spacing,0.);
     vec3 rgb=tap.rgb;
     float l=dot(rgb,vec3(.25,.65,.1));
     c+=w*rgb*mix(1.,smoothstep(.61,2.80,l),threshold);
     meter+=w*(threshold>.5?log2(max(l,.0039)):tap.a);
      total+=w;
  }
  gl_FragColor=vec4(c/total,meter/total);
}`,$I=`
varying vec2 st;
uniform sampler2D source,glowA,glowB,glowC;
uniform vec2 pixel;
uniform float t,exposure,grain,smoothing;
float filmLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 curve(vec3 v){
    // Soft-film toe, shoulder, slight desaturation of specular highlights.
    v=max(v,vec3(0.));
    // Gently compress very bright radiance by luminance before the
    // channel shoulder. This keeps honey-coloured backlight in the highlights.
    float peak=max(max(v.r,v.g),v.b);
    v/=1.+.079*max(0.,peak-1.68);
    vec3 rgb=(v*(2.51*v+.053))/(v*(2.43*v+.699)+.17);
    float y=filmLuma(rgb);
    rgb=mix(vec3(y),rgb,1.0-.067*smoothstep(.75,1.,y));
    return clamp(rgb*.993+.0015,0.,1.);
}
float noise(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yxz+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
void main(){
    vec3 rgb=texture2D(source,st).rgb;
    // Spatial mode uses the same pixel centres every frame. Filter along
    // the edge tangent, avoiding wide blends across a silhouette.
    if(smoothing!=.0){
      vec3 a=texture2D(source,st+vec2(pixel.x,0.)).rgb;
      vec3 b=texture2D(source,st-vec2(pixel.x,0.)).rgb;
      vec3 c=texture2D(source,st+vec2(0.,pixel.y)).rgb;
      vec3 d=texture2D(source,st-vec2(0.,pixel.y)).rgb;
      vec3 avg=(a+b+c+d)*.25;
      if(smoothing>0.){
        vec4 l=sqrt(max(vec4(filmLuma(a),filmLuma(b),filmLuma(c),filmLuma(d)),vec4(0.)));
        float y=sqrt(max(0.,filmLuma(rgb)));
        float lo=min(y,min(min(l.x,l.y),min(l.z,l.w)));
        float hi=max(y,max(max(l.x,l.y),max(l.z,l.w)));
        if(hi-lo>max(.024,.087*hi)){
          vec2 tangent=vec2(l.w-l.z,l.x-l.y);
          tangent/=max(.001,max(abs(tangent.x),abs(tangent.y)));
          vec2 v=pixel*tangent;
          vec3 pair=.5*(texture2D(source,st-.48*v).rgb+texture2D(source,st+.48*v).rgb);
          vec3 wide=.5*pair+.25*(texture2D(source,st-1.36*v).rgb+texture2D(source,st+1.36*v).rgb);
          float z=sqrt(max(0.,filmLuma(wide)));
          float subpixel=abs(y-dot(l,vec4(.25)))/(hi-lo);
          vec3 edge=z<lo||z>hi?pair:wide;
          rgb=mix(rgb,edge,.58);
          rgb=mix(rgb,avg,.39*smoothstep(.21,.88,subpixel));
        }
      }else{
        // Gentle detail recovery after temporal reconstruction. Never
        // push an edge beyond the luminance of its local neighbours.
        vec3 lo=min(rgb,min(min(a,b),min(c,d))),hi=max(rgb,max(max(a,b),max(c,d)));
        rgb=clamp(rgb+smoothing*(avg-rgb),lo,hi);
      }
    }
    vec2 q=st*2.-1.;
    float r2=dot(q,q);
    vec3 halo=.032*texture2D(glowA,st).rgb+.022*texture2D(glowB,st).rgb+.014*texture2D(glowC,st).rgb;
    // Re-use the bloom pyramid to meter the scene. A broad local
    // shoulder holds highlights while the eye adapts under ruined vaults.
    float local=.28*texture2D(glowB,st).a+.72*texture2D(glowC,st).a;
    float deep=1.-smoothstep(-6.38,-2.11,local);
    float penumbra=1.-smoothstep(.052,.672,filmLuma(rgb));
    // Deep covered walks retain indirect skylight even where the
    // bright sky on the other side of an opening dominates the exposure.
    float shadow=1.-smoothstep(.021,.069,filmLuma(rgb));
    float lift=1.+(.136+.702*deep)*penumbra+.313*deep*shadow;
    // Shape contrast in log brightness, preserving the colour ratios
    // in shadows. The narrow band keeps detail in distant silhouettes
    // without putting a bright halo around the tree against the sky.
    float middle=texture2D(glowA,st).a;
    float wide=texture2D(glowB,st).a;
    float level=log2(max(.0021,filmLuma(rgb)));
    float detail=clamp(level-middle,-1.24,1.24);
    float density=clamp(middle-wide,-1.18,1.18);
    float regional=clamp(wide-local,-1.23,1.23);
    float amount=smoothstep(-7.3,-4.42,level)*(1.-smoothstep(.25,2.37,level));
    float response=amount*(.151*detail+.098*density+.044*regional);
    float lowEnd=smoothstep(-6.77,-4.32,level)*(1.-smoothstep(-3.26,-1.19,level));
    rgb*=exp2(response-.173*lowEnd);
    rgb*=lift;
    rgb+=halo*vec3(1.37,1.247,.98);
    rgb*=exposure*max(.66,1.-.098*r2-.036*r2*r2);
    // Ivory, leaf gold, verdigris and blue-grey atmosphere.
    float y=filmLuma(rgb);
    rgb=mix(vec3(y),rgb,.981);
    float shade=1.-smoothstep(.018,.39,y);
    rgb=rgb*mix(vec3(1.134,1.024,.897),vec3(.951,1.014,1.027),shade);
    rgb+=vec3(.00043,.00127,.00218)*shade;
    rgb=curve(rgb);
    rgb=pow(rgb,vec3(1./2.2));
    float ng=noise(gl_FragCoord.xy+t*vec2(161.,87.))-.5;
    rgb+=ng*grain;
    gl_FragColor=vec4(rgb,1.);
}
`;function Lo(n,t,e=!1,i={}){const A=new Xn(n,t,{type:ri,depthBuffer:e,...i});return e&&(A.depthTexture=new ec(n,t,fA),A.depthTexture.minFilter=A.depthTexture.magFilter=We),A}function Oc(n,t){let e=0,i=1/t;for(;n>0;)e+=n%t*i,n=Math.floor(n/t),i/=t;return e}async function tR(n){const{renderer:t,light:e,camera:i,scene:A,time:s,sun:o,options:r}=n;let{width:l,height:c}=r;const{fps:a,quality:p,debug:u}=r,S=p==="live",k=p==="film",d=r.samples||1,f=Lo(l,c,!0),h=Lo(l,c,!1,{format:_a,minFilter:We,magFilter:We}),m=Lo(l,c),E=n.compact?.5:.8,J=Lo(Math.ceil(l*E),Math.ceil(c*E),!0,{minFilter:We,magFilter:We}),y=[4,16,48].map(kt=>Lo(Math.ceil(l/kt),Math.ceil(c/kt))),I=new Ee;I.setAttribute("position",new Xt([-1,-1,0,3,-1,0,-1,3,0],3));const R=new me(I);R.frustumCulled=!1;const T=new Uo(-1,1,1,-1,0,1),q=await fetch(window.AERO_FILES?.["cloud-volume.bin"]||"/assets/cloud-volume.bin"),x=new bl(new Uint8Array(await q.arrayBuffer()),128,128,128);x.format=on,x.minFilter=x.magFilter=In,x.wrapS=x.wrapR=x.wrapT=Fi,x.needsUpdate=!0;const g={...xd(n),pixel:{value:new Kt(1/l,1/c)},jitter:{value:0},eye:{value:i.position},cloudPuff:{value:new Je},cloudWisp:{value:new Je},time:s,cloudClock:{value:0},cloudStride:{value:1},sun:{value:o},worldCam:{value:i.matrixWorld},invProj:{value:i.projectionMatrixInverse},causeway:{value:null},hasCauseway:{value:0},toCauseway:{value:new te},mountain:{value:J.texture},rawColor:{value:f.texture},depthTex:{value:f.depthTexture},aoTex:{value:h.texture},basalt:{value:null},weather:{value:x},shade:{value:null},lightMatrix:{value:e.shadow.matrix},weight:{value:1/d},debugMode:{value:u==="ao"?1:u==="raw"?2:0},sprayActive:{value:r.only&&!r.only.includes("water")?0:1}},V=(kt,Y,ot={})=>new be({uniforms:Y,vertexShader:FI,fragmentShader:kt,depthTest:!1,depthWrite:!1,blending:qi,...ot}),M=V(zI,g,{defines:{LIVE_SAMPLES:S,AO_STEPS:S?n.compact?9:14:k?16:12}}),b=V(XI,g,{transparent:!0,blending:QA,premultipliedAlpha:!0,defines:{LIVE_SAMPLES:S,PLUME_STEPS:n.compact?6:11,MIRROR_STEPS:n.compact?15:27,SKY_STEPS:S?n.compact?118:205:k?222:148,STEP_SCALE:S?n.compact?"2.1":"1.21":k?"1.0":"1.6",LIGHT_STEPS:S?n.compact?5:6:k?6:5,AIR_STEPS:S?n.compact?14:42:k?40:20}}),j=V(_I,{source:{value:m.texture},spacing:{value:new Kt},threshold:{value:1}}),O=V($I,{smoothing:{value:0},source:{value:m.texture},glowA:{value:y[0].texture},glowB:{value:y[1].texture},glowC:{value:y[2].texture},t:{value:0},exposure:{value:.79},grain:{value:S?.0036:.008},pixel:g.pixel});function K(kt,Y,ot=!0){R.material=kt,t.setRenderTarget(Y),ot&&t.clear(),t.render(R,T)}const w=Array.from({length:d},(kt,Y)=>[Oc(Y+1,2)-.5,Oc(Y+1,3)-.5,((Y+.5)/d-.5)*r.shutter/a]),N=w.reduce((kt,Y)=>kt+Y[0],0)/d,X=w.reduce((kt,Y)=>kt+Y[1],0)/d;let D=!1;t.autoClear=!1,t.setClearColor(0,0),t.info.autoReset=!1;const st=S?NI(n,m,f.depthTexture,g.pixel,V,Lo,K):null;let St=S;function nt(kt){St=S&&kt==="temporal",St?st?.reset():st?.release()}const at=new Z,v=new Ne;function $(kt,Y=!1,ot=!1){const Gt=ot?8:d,G=St&&Gt===1;G||st?.reset(),b.blending=Gt===1?qi:QA,O.uniforms.smoothing.value=S&&!ot?G?-.401:1:0,g.weight.value=1/Gt,t.info.reset();for(let ft=0;ft<Gt;ft++){const[ht,Ft,xt]=ot?[Oc(ft+1,2)-.5,Oc(ft+1,3)-.5,0]:w[ft],jt=kt+xt;s.value=jt,g.cloudClock.value=jt,YI(g,jt),Y?i.updateProjectionMatrix():PS(i,jt,r.pose||(n.tour==="woodland"?DI(jt,kt):null));const ue=G?st.begin(jt):0;if(Gt>1){const W=i.projectionMatrix;W.elements[8]+=(ht-N)*2/l,W.elements[9]+=(Ft-X)*2/c,i.projectionMatrixInverse.copy(W).invert()}if(k&&d>1){const W=2.39996323*ft,U=1.88*Math.sqrt((ft+.5)/d),z=new Z().crossVectors(o,new Z(0,1,0)).normalize();z.applyAxisAngle(o,W).multiplyScalar(U),e.position.copy(e.target.position).addScaledVector(o,390).add(z),t.shadowMap.needsUpdate=!0}const ke=g.cloudStride.value;if(G&&D){const W=1-Math.min(1,Math.abs(i.quaternion.dot(v))),U=at.distanceToSquared(i.position),z=W>.009||U>16?0:Math.max(Ue.smoothstep(W,6e-6,137e-6),Ue.smoothstep(U,.003,.189));g.cloudStride.value=ke*(1+.244*z)}at.copy(i.position),v.copy(i.quaternion);for(const W of n.updates)W(jt,i);n.reflect?.(),t.setRenderTarget(J),t.clear(),n.skyline&&t.render(n.skyline,i),t.setRenderTarget(f),t.clear(),t.render(A,i),g.basalt.value=n.dustPattern||null,g.shade.value=e.shadow.map?.texture||null,g.jitter.value=G?ue:ft*.6180339887%1,K(M,h),K(b,m,Gt>1&&ft===0),g.cloudStride.value=ke}const bt=G?st.resolve():m;O.uniforms.source.value=bt.texture;let dt=bt;for(const ft of y)j.uniforms.source.value=dt.texture,j.uniforms.spacing.value.set(1.19/dt.width,1.19/dt.height),j.uniforms.threshold.value=dt===bt?1:0,K(j,ft),dt=ft;O.uniforms.exposure.value=.832+.146*(Y?1-Ue.smoothstep(i.position.length(),115,175):Ue.smoothstep(kt,48,56)),O.uniforms.t.value=S?0:kt,K(O,null),D||(D=!0,console.log("Rendered "+JSON.stringify(t.info.render)+" / "+JSON.stringify(t.info.memory)))}function ut(kt,Y){if(!(kt===l&&Y===c)){st?.resize(kt,Y),l=kt,c=Y,t.setSize(l,c,!1),i.aspect=l/c,i.updateProjectionMatrix(),J.setSize(Math.ceil(l*E),Math.ceil(c*E));for(const ot of[f,h,m])ot.setSize(l,c);y.forEach((ot,Gt)=>{const G=[4,16,48][Gt];ot.setSize(Math.ceil(l/G),Math.ceil(c/G))}),g.pixel.value.set(1/l,1/c)}}return{draw:$,resize:ut,setAntialias:nt,resetHistory:()=>st?.reset(),uniforms:g,grade:O.uniforms}}function eR(){const i=se(105642),A=new Uint8Array(512*512*4),s=new Float32Array(512*512*2),o=Float32Array.from({length:512},(a,p)=>Math.cos(2*Math.PI*p/512));for(let a=0;a<73;a++){const p=3.5*2**(a/13.66),u=i(-Math.PI,Math.PI),S=Math.floor(i(0,512)),k=Math.round(p*.734*Math.sin(u)),d=Math.round(p*Math.cos(u)),f=.0717*i(.46,1.39)/p**.32,h=f*k/p,m=f*d/p;for(let E=0;E<512;E++){const J=S+E*d;for(let y=0;y<512;y++){const I=o[J+y*k&511],R=(E*512+y)*2;s[R]+=I*h,s[R+1]+=I*m}}}const r=Float32Array.from({length:256*2},()=>i(.071,.929)),l=a=>Math.round(255*Math.min(1,Math.max(0,a)));for(let a=0;a<512*512;a++){const p=(a%512+.5)*16/512,u=(Math.floor(a/512)+.5)*16/512,S=Math.floor(p),k=Math.floor(u);let d=8,f=8;for(let h=k-1;h<=k+1;h++)for(let m=S-1;m<=S+1;m++){const E=((m+16)%16+(h+16)%16*16)*2,J=p-m-r[E],y=u-h-r[E+1],I=J*J+y*y;I<d?(f=d,d=I):I<f&&(f=I)}A[4*a]=l(.5+s[a*2]*.962),A[4*a+1]=l(.5+s[a*2+1]*.962),A[4*a+2]=l(Math.sqrt(d)),A[4*a+3]=l(Math.sqrt(f)-Math.sqrt(d))}const c=new Xi(A,512,512);return c.magFilter=In,c.minFilter=Ti,c.wrapT=c.wrapS=Fi,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}const nR=`
  varying vec3 wp;
  varying vec2 lane;
  varying vec2 current;
  attribute vec2 stream;
  void main(){
    wp=position;
    lane=uv;
    current=stream;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }
`,iR=`
  #include <packing>
  varying vec3 wp;
  varying vec2 lane;
  varying vec2 current;
  uniform vec3 eye;
  uniform sampler2D reflection;
  uniform sampler2D shallows,gravel,bedRock;
  uniform float hasMirror;
  uniform mat4 toMirror;
  #ifdef POOL
  uniform vec2 sources[3];
  #else
  uniform vec2 sources[${oA.length+Qs.length}];
  #endif
  #ifdef POOL
    uniform sampler2D submerged;
    uniform vec2 pixel;
    uniform mat4 projectionMatrix;
  #endif
`+Td+`
  // Normal field of capillary waves advected by the bend of the current.
  vec2 wave(vec2 p,vec2 v,float t){
    vec2 a=p*vec2(.137,.143)-v*t*.0377;
    vec2 b=vec2(dot(p,vec2(.72,.69)),dot(p,vec2(-.69,.72)))*.284+v*t*.063;
    vec2 c=vec2(p.y*.674,p.x*.816)-v.yx*t*.117;
    vec2 breeze=texture2D(shallows,a).xy-.5;
    vec2 shear=texture2D(shallows,b+.047*breeze).yx-.5;
    vec2 ripple=texture2D(shallows,c+.087*shear).xy-.5;
    return .963*breeze+.613*shear+.336*ripple;
  }
  float lit(vec3 w){
    vec3 q=(lightMatrix*vec4(w,1.)).xyz;
    vec2 dx=1./vec2(textureSize(shade,0));
    float k=0.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      k+=step(q.z-.00026,unpackRGBAToDepth(textureLod(shade,q.xy+vec2(x,y)*dx,0.)));
    }
    return k/9.;
  }
  void main(){
    vec3 V=normalize(cameraPosition-wp);
    float dist=length(cameraPosition-wp);
    vec2 v=normalize(current);
    vec2 p=wp.xz;
    vec2 flow=wave(p,v,time);
    float froth=0.;
    #ifdef POOL
      // Shelter from the prevailing wind. Separate spreading rings from drops
      // arriving at slightly different intervals beneath the canopy.
      flow*=.426;
      for(int j=0;j<3;j++){
        vec2 d=p-sources[j];
        float rr=length(d);
        float age=mod(time*.87+float(j)*1.533,3.74);
        float wavefront=rr-1.56*age;
        flow+=.084*cos(wavefront*18.)*normalize(d+.001)
          *exp(-wavefront*wavefront*3.8-rr*.24)*smoothstep(.0,.18,age)*(1.-smoothstep(2.9,3.74,age));
      }
    #else
    float spark=0.,outerRim=0.;
    vec2 churn=vec2(0.);
    for(int j=0;j<${oA.length+Qs.length};j++){
      vec2 d=p-sources[j];
      if(dot(d,d)>93.)continue;
      vec2 outwards=normalize(sources[j]);
      vec2 tangent=vec2(outwards.y,-outwards.x);
      float s=dot(tangent,d),largeFall=1.-step(3.,float(j));
      vec2 origin=d-clamp(s,-2.51,2.51)*tangent*largeFall;
      float rr=length(origin);
      vec2 dir=origin/max(.016,rr);
      // The current pulls the foam downstream. Slow swirl distorts
      // each advancing crest differently from the filaments inside it.
      vec4 twist=field(vec3(.059*d-.018*v*time,time*.047+.137*float(j)));
      float turbulence=(twist.r-.5)*1.61+.83*(twist.g-.5)+.53*(twist.b-.5);
      float front=rr+.618*flow.x+.473*flow.y+.094*sin(s*9.+3.83*time);
      front+=turbulence*smoothstep(.017,1.391,rr)+.13*dot(v,d);
      float reach=1.-smoothstep(.94,6.43,front);
      float breakUp=sin(6.781*front-time*4.91)+.39*cos(9.51*front-time*6.32+flow.y);
      flow+=dir*reach*(.151*breakUp+.097*cos(14.15*front-6.73*time));
      flow+=.547*flow*reach;
      spark+=1.-smoothstep(.21,1.231+.397*largeFall,front);
      froth+=reach;
      outerRim+=smoothstep(.48,1.29,breakUp)*reach*(.441+.931*twist.g);
      churn+=dir*reach;
    }
    #endif
    float bank=min(lane.x,lane.y);
    float depth=smoothstep(-.35,2.25,bank+flow.x*.42);
    float sunlit=lit(wp);
    vec3 N=normalize(vec3(flow.x*.252,1.,flow.y*.247));
    vec3 dir=reflect(-V,N);
    float F=.024+.976*pow(1.-clamp(dot(N,V),0.,1.),5.);
    vec3 skyRay=normalize(vec3(dir.x,max(.007,dir.y),dir.z));
    vec3 skyLight=skyColor(skyRay);
    vec4 rc=toMirror*vec4(wp,1.);
    vec2 uv=rc.xy/max(.00001,rc.w)*.5+.5;
    // The small perturbation is in reflected camera space. Fade distortion
    // at the waterline to avoid dragging the bank silhouette into the river.
    vec3 perturb=mat3(toMirror)*vec3(N.x,0.,N.z);
    uv+=perturb.xy*(.21+.28*depth)*.33*min(1.,18./dist);
    float frame=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    vec4 image=texture2D(reflection,clamp(uv,.002,.998));
    float solid=hasMirror*smoothstep(0.,.024,frame)*smoothstep(0.,.1,rc.w);
    vec3 air=skyLight;
    if(image.a*solid<.99){
      vec4 cloud=cloudLayer(wp,skyRay,3050.,.49);
      air=sunScreen(skyLight*cloud.a+cloud.rgb,wp,skyRay,3050.,.5);
      // Capillary slope variance broadens the specular lobe. Account for
      // the masking of bright grazing rays by the neighbouring wavelets.
      float micro=clamp(.071+.77*length(flow)+.083*froth,0.,.423);
      air*=1.-micro*(.48+.52*F);
      air/=1.+.057*max(0.,dot(air,vec3(.23,.66,.11))-1.12);
    }
    vec3 mirror=mix(air, image.rgb+(1.-clamp(image.a,0.,1.))*air,solid);
    vec2 causticUV=(p+flow*.213)*.239;
    float focusA=texture2D(shallows,causticUV+.039*v*time).a;
    float focusB=texture2D(shallows,causticUV*.971-.023*v.yx*time).a;
    float caustic=1.-smoothstep(.013,.157,.61*focusA+.39*focusB);
    #ifdef POOL
    // Refract the colour already drawn beneath the surface. The optical
    // thickness follows the cross-section used to generate the pool floor.
    float h=.27*clamp(bank,0.,1.)+1.96*smoothstep(.1,6.,bank);
    vec3 R=refract(-V,N,.7502);
    float trail=h/max(.25,-R.y);
    vec3 offset=R*trail;
    vec3 delta=mat3(viewMatrix)*(offset+V*dot(V,offset));
    vec2 frag=gl_FragCoord.xy*pixel;
    vec2 bend=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*delta.xy*.29/max(1.,dist+trail);
    float rim=min(min(frag.x,frag.y),min(1.-frag.x,1.-frag.y));
    vec2 st=frag+(bend+flow*.0135)*smoothstep(.0,.079,rim)*smoothstep(.0,.3,h);
    vec3 floorLight=texture2D(submerged,clamp(st,.002,.998)).rgb;
    vec3 absorption=exp(-vec3(.88,.646,.575)*trail);
    vec3 pond=vec3(.044,.083,.071)*(.52+sunlit*.85);
    vec3 transmitted=mix(pond,floorLight*(1.+sunlit*caustic*.56),absorption);
    vec3 color=mix(transmitted,mirror,mix(.075,.985,F));
    float highlight=pow(max(0.,dot(dir,sun)),1080.)+.037*pow(max(0.,dot(dir,sun)),77.);
    color+=vec3(8.5,7.1,4.25)*sunlit*highlight;
    #else
    // Window into the shingle bed where the water is thin. The sight line
    // bends through the wave normal, then loses red light along the path.
    vec3 refracted=refract(-V,N,.7502);
    float trail=(.134+1.493*depth)/max(.22,-refracted.y);
    vec2 bottom=p+refracted.xz*trail+.183*flow;
    vec3 rock=texture2D(gravel,bottom*.608).rgb;
    vec3 algae=texture2D(bedRock,bottom*.326).rgb;
    vec3 bed=mix(rock*vec3(1.183,1.296,1.08),algae*vec3(.259,.408,.289),.418+.29*flow.x);
    bed*=.394+sunlit*(1.26+2.7*caustic);
    vec3 transmittance=exp(-vec3(1.52,.948,.768)*trail);
    vec3 tint=vec3(.022,.055,.056)*(.627+.601*sunlit);
    vec3 base=mix(tint,bed,transmittance);
    float visibility=mix(.084,.938,F);
    vec3 color=mix(base,mirror,visibility);
    // A narrow solar core and a wider, rough corona respond independently.
    float reflectedSun=max(0.,dot(dir,sun));
    float highlight=pow(reflectedSun,1283.)+pow(reflectedSun,117.)*.048;
    color+=vec3(19.,12.4,5.19)*highlight*sunlit;
    float edgeWash=1.-smoothstep(.012,.426,bank+flow.x*.376);
    if(froth+edgeWash>.009){
      vec2 lace=p*.184-.037*time*v-.279*churn+flow*.062;
      vec4 eddy=texture2D(shallows,lace);
      vec4 small=texture2D(shallows,lace*2.71+eddy.xy*.075+.143*time*v);
      float web=(1.-smoothstep(.004,.154,eddy.a))*(.538+.67*small.b);
      float fine=(1.-smoothstep(.009,.157,small.a))*(.215+.84*eddy.b);
      float rim=(.39+.577*outerRim+.461*froth+edgeWash*.66);
      float foam=clamp(spark*(.595+.55*small.b)+rim*(.747*web+.598*fine)+.309*outerRim,0.,.993);
      foam*=smoothstep(.014,.339,froth+edgeWash);
      vec3 bubbles=mix(vec3(.384,.471,.541),vec3(1.74,1.617,1.455),sunlit);
      color=mix(color,bubbles*(.73+.469*small.g),foam);
    }
    #endif
    // A silt-darkened meniscus and shallow contact band along the quay.
    color*=.582+.418*smoothstep(.0,.461,bank);
    color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,.79);
    gl_FragColor=vec4(color,1.);
  }
`;function AR(n=No){const t=new Ee,e=[],i=[],A=[],s=[],{cos:o,sin:r,PI:l}=Math;function c(a,p){for(let u=0;u<=a;u++){const[S,k,d,f,h,m=0,E=!1]=p(u/a),J=e.length/3;for(const y of[k,d]){const I=E?y:0,R=E?m:y;e.push(I*o(S)+R*r(S),n,-I*r(S)+R*o(S)),i.push(y-k,d-y),A.push(f,h)}u<a&&s.push(J,J+1,J+2,J+2,J+1,J+3)}}return c(1040,a=>{const p=a*2*l;return[p,ss(p)-.13,$r(p)+.17,o(p),-r(p)]}),c(36,a=>[-.65,-2.61,2.61,-r(-.65),-o(-.65),139.23+a*27.33,!0]),t.setAttribute("position",new Xt(e,3)),t.setAttribute("uv",new Xt(i,2)),t.setAttribute("stream",new Xt(A,2)),t.setIndex(s),t}function sR(){const n=new Ee,t=[],e=[],i=[],A=[],s=544;for(let o=0;o<=s;o++){const r=o*Math.PI*2/s,l=Math.sin(r),c=Math.cos(r),a=sA(r),p=Le(r);for(const S of[a-.34,p+.42])t.push(l*S,Qo,c*S),e.push(S-a,p-S),i.push(-c*.42+.92,l*.42+.64);const u=2*o;o<s&&A.push(u,u+1,u+2,u+2,u+1,u+3)}return n.setAttribute("position",new Xt(t,3)),n.setAttribute("uv",new Xt(e,2)),n.setAttribute("stream",new Xt(i,2)),n.setIndex(A),n}async function jd(n,t,e){const i=e?Qo:No,{scene:A}=n,s=new Xn(768,432,{type:ri,depthBuffer:!0}),o=new te,r={...t,toMirror:{value:o},reflection:{value:s.texture},hasMirror:{value:0},sources:{value:e?bI.map(a=>new Kt(...a)):[...oA,...Qs.map(a=>a.end)].map(a=>new Kt(133.7*Math.sin(a),133.7*Math.cos(a)))},shallows:{value:n.waterField},gravel:{value:(await n.tex("brick")).map},bedRock:{value:(await n.tex("moss")).map}},l=new be({vertexShader:nR,fragmentShader:iR,uniforms:r,side:ce,defines:{POOL:e,SKY_STEPS:n.compact?64:115,LIGHT_STEPS:n.compact?4:6,STEP_SCALE:n.compact?"3.7":"2.06"}}),c=new me(e?sR():AR(),l);if(c.name=e?"Old oak • woodland pool":"Jade river • mirrored surface",e){let a;r.submerged={value:null},c.renderOrder=42,c.onBeforeRender=p=>{const u=p.getRenderTarget();if(!u)return;const{width:S,height:k}=u;(!a||a.image.width!==S||a.image.height!==k)&&(a?.dispose(),a=new nh(S,k),a.type=ri,a.magFilter=a.minFilter=In,r.submerged.value=a),p.copyFramebufferToTexture(a)}}return A.add(c),{water:c,reflect:Cd(n,t,i,e,r,o,s,!1),uniforms:r}}function Cd(n,t,e,i,A,s,o,r){const{camera:l,scene:c,renderer:a,light:p}=n,u=new Bn,S=new $i,k=new Je,d=new Je,f=new Z,h=new Z(0,1,0),m=new wr,E=new te,J=i?39:165,y=r?new zi(new Z(-4.93,81,31.14),new Z(4.93,81.32,87)):new zi(new Z(-J,e,-J),new Z(J,e+.1,J)),I=new te,R=new Z,T=new Ne;n.quality==="live"&&u.layers.set(1);let q=-10,x=0;function g(){t.shade.value=p.shadow.map?.texture||null;const V=l.position;l.updateMatrixWorld(!0);const M=a.domElement.width,b=a.domElement.height,j=r?Math.min(.757,1296/Math.max(M,b)):n.quality==="film"?1:Math.min(n.compact?.69:.836,(n.compact?960:1568)/Math.max(M,b)),O=Math.max(2,Math.round(M*j)),K=Math.max(2,Math.round(b*j));m.setFromProjectionMatrix(E.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));const w=Math.hypot(V.x,V.z),N=(nt,at)=>w<nt&&(V.y-at)*(146-w)<(nt-w)*(V.y-e),X=Math.abs(V.x)<5.58&&V.z>53&&V.y<81.71,D=w>87&&V.y<81.5||X,st=r?y.distanceToPoint(V)>36:i?D:N(85,80.7)||N(112,57.7);if(!n.reflections||st||V.y<e+.025||!m.intersectsBox(y)){A.hasMirror.value=0;return}if(A.hasMirror.value&&x===l.fov&&o.width===O&&o.height===K){const nt=Math.abs(n.time.value-q);if(nt<.1&&I.equals(l.matrixWorld))return;if(n.quality==="live"){const at=Math.max(0,r?y.distanceToPoint(V):Math.hypot(V.y-e,i?Math.max(0,w-38):Math.abs(w-134))),v=(r?.053:.078)+Math.min(3.82,.0126*at),$=Math.abs(l.quaternion.dot(T)),ut=Math.min(.107,.131*Math.tan(l.fov*Math.PI/360)*Math.min(1,l.aspect));if($>Math.cos(ut*.5)&&V.distanceToSquared(R)<v**2&&nt<(n.mirrorDrawn?.097:r?.051:.062))return}}R.copy(V),T.copy(l.quaternion),o.setSize(O,K),I.copy(l.matrixWorld),x=l.fov,q=n.time.value,u.position.copy(V),u.position.y=2*e-V.y,l.getWorldDirection(f),f.y*=-1,u.up.set(0,1,0).applyQuaternion(l.quaternion),u.up.y*=-1,u.lookAt(f.add(u.position)),u.updateMatrixWorld(!0),u.near=.06,u.far=l.far,u.fov=2*Ue.radToDeg(Math.atan(Math.tan(Ue.degToRad(l.fov)*.5)*(n.quality==="live"?1.163:1.09))),u.aspect=l.aspect,u.updateProjectionMatrix(),S.set(h,-e+(r?-.035:.018)).applyMatrix4(u.matrixWorldInverse),k.set(...S.normal.toArray(),S.constant);const St=u.projectionMatrix.elements;d.set((Math.sign(k.x)+St[8])/St[0],(Math.sign(k.y)+St[9])/St[5],-1,(1+St[10])/St[14]),k.multiplyScalar(2/k.dot(d)),St[2]=k.x,St[6]=k.y,St[10]=k.z+1,St[14]=k.w,u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),s.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a.setRenderTarget(o),a.clear(),a.render(c,u),n.mirrorDrawn=!0,a.setRenderTarget(null),A.hasMirror.value=1}return g}async function oR(n,t){n.waterField=eR();const e=[await jd(n,t,!1)];n.grove&&e.push(await jd(n,t,!0)),n.quality==="live"&&n.scene.traverse(A=>{A.userData.interiorDetail||A.userData.noBake||A.isMesh&&/petioles and terminal twigs|Interior leaf clusters|Ivy • hanging garlands .*Ward • bark|Roots • bastion gardens .*Ward • bark|Rain breaches .*Ward • bark|Grass \/ wildflowers/.test(A.name)||A.layers.enable(1)}),n.reflections=!0,n.waters=e;let i;if(n.grove&&!n.compact){const A=new Xn(2,2,{type:ri,depthBuffer:!0});t.causeway.value=A.texture,i=Cd(n,t,81.108,!1,{hasMirror:t.hasCauseway},t.toCauseway.value,A,!0)}n.reflect=()=>{for(const A of e)A.water.visible=!1;n.mirrorDrawn=!1;for(const A of e)A.reflect();i?.();for(const A of e)A.water.visible=!0;t.shade.value=n.light.shadow.map?.texture||null}}const{lerp:vs}=Ue,Cn=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let n=0;n<256;n++)Cn[256+n]=Cn[n];function BS(n){return n*n*n*(n*(n*6-15)+10)}function rs(n,t,e,i){const A=n&15,s=A<8?t:e,o=A<4?e:A==12||A==14?t:i;return((A&1)==0?s:-s)+((A&2)==0?o:-o)}class rR{noise(t,e,i){const A=Math.floor(t),s=Math.floor(e),o=Math.floor(i),r=A&255,l=s&255,c=o&255;t-=A,e-=s,i-=o;const a=t-1,p=e-1,u=i-1,S=BS(t),k=BS(e),d=BS(i),f=Cn[r]+l,h=Cn[f]+c,m=Cn[f+1]+c,E=Cn[r+1]+l,J=Cn[E]+c,y=Cn[E+1]+c;return vs(vs(vs(rs(Cn[h],t,e,i),rs(Cn[J],a,e,i),S),vs(rs(Cn[m],t,p,i),rs(Cn[y],a,p,i),S),k),vs(vs(rs(Cn[h+1],t,e,u),rs(Cn[J+1],a,e,u),S),vs(rs(Cn[m+1],t,p,u),rs(Cn[y+1],a,p,u),S),k),d)}}const{sin:Gc,cos:Wc,abs:vS,PI:aR}=Math;function lR(n){const t=new rR,e=(S,k,d)=>t.noise(S,k,d),i=new Ee,A=n.compact?1456:3072,s=n.compact?38:76,o=new Float32Array((s+1)*A*3),r=new Uint32Array(A*s*6),l=Ue.smoothstep;function c(S,k,d){let f=S/338,h=k/338;const m=e(f*.53,h*.53,21);f+=.32*m,h+=.233*e(f,h,32);const E=.724-.33*vS(e(f*.731,h*.731,1))+.33*m;let J=0,y=1;for(let q=0;q<7;q++){const x=e(f,h,14.321+q*3.202);J+=y*(.212-vS(x));const g=1.963*f+.617*h;h=1.963*h-.617*f,f=g,y*=.461}const I=vS(d+.106*m);return-244+(.742*(1-l(I,.026,.995))+.258*(1-Math.min(1,I)))*(E*671+J*229)}let a=0;for(let S=0;S<A;S++){const k=S*2*aR/A,d=Gc(k),f=Wc(k),h=1595+78*Gc(7*k)+74*Wc(11*k)+43*Gc(15*k),m=.423+.569*l(Gc(k*9+.723*Wc(k*3))+.42*Wc(15*k),-.85,.59);for(let E=0;E<=s;E++){const J=E/s*2-1,y=h+345*J,I=d*y,R=f*y,T=-194+(c(I,R,J)+194)*m,q=S*(s+1)+E;if(o[3*q]=I,o[3*q+1]=T,o[3*q+2]=R,E===s)continue;const x=(S+1)%A*(s+1)+E;r[a++]=q,r[a++]=q+1,r[a++]=x,r[a++]=q+1,r[a++]=x+1,r[a++]=x}}i.setAttribute("position",new Be(o,3)),i.setIndex(new Be(r,1));const p=new be({uniforms:{sun:{value:n.sun},frost:{value:n.dustPattern}},side:ce,vertexShader:`
      varying vec3 ridge;
      void main(){
        ridge=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ridge;
      uniform vec3 sun;
      uniform sampler2D frost;
      void main(){
        vec3 n=normalize(cross(dFdx(ridge),dFdy(ridge)));
        vec3 eyeDir=normalize(ridge-cameraPosition);
        float facing=max(0.,dot(eyeDir,sun));
        vec3 rock=texture2D(frost,(ridge.xz+vec2(.62,-.571)*ridge.y)*.011).rgb;
        float light=clamp(dot(n,sun)+.176*(rock.r-.5),0.,1.);
        float coverage=smoothstep(92.,214.,ridge.y+123.*(rock.g-.5)+26.*n.y);
        float snow=coverage*smoothstep(.237,.624,n.y+.28*(rock.r-.5));
        vec3 stone=mix(vec3(.106,.127,.154)*(.643+.61*rock.g),vec3(.782,.846,.918),snow);
        vec3 c=stone*(vec3(.136,.185,.276)+vec3(2.853,1.942,1.069)*light*light);
        float base=1.-smoothstep(-41.,257.,ridge.y);
        float path=length(ridge-cameraPosition);
        float trans=exp(-path*.000495)*(1.-.76*base);
        vec3 haze=mix(vec3(.118,.211,.361),vec3(.442,.572,.717),base);
        haze+=vec3(1.293,.708,.284)*(.152*facing+.922*pow(facing,6.));
        // Let the ranges recede into the sky before the far clipping plane.
        float horizon=smoothstep(2150.,2600.,path);
        vec3 col=mix(haze,c,trans*.738);
        col=mix(col,vec3(.312,.431,.63),horizon*.641);
        gl_FragColor=vec4(col,path);
      }`}),u=new me(i,p);u.name="Glacial ranges • outer horizon",u.userData.noBake=!0,u.renderOrder=24,n.skyline=new Xp,n.skyline.add(u)}const{sin:ee,cos:he,PI:Ls,min:sa,abs:ui,floor:LS}=Math,Od=`
  #include <uv_vertex>
  // Two by two transparent botanical plate. Each stem starts on the
  // same line. Inset the sampling area to protect neighbouring leaves.
  vMapUv=(vec2(mod(specimen.x,2.),1.-floor(specimen.x*.5))+
    vec2(.019+.962*uv.x,.019+.96*uv.y))*.5;
`;function cR(n){const t={map:n.botany,alphaTest:.322,side:ce},e=new tA({name:"Wood fern, dog rose and ivy",roughness:.69,...t}),i=new aS({depthPacking:Ep,...t});return i.onBeforeCompile=A=>{A.vertexShader=`attribute vec2 specimen;
`+A.vertexShader.replace("#include <uv_vertex>",Od)},e.customProgramCacheKey=()=>"understorey-botanical",e.onBeforeCompile=A=>{A.uniforms.gardenTime=n.time,A.vertexShader=`attribute vec2 specimen; uniform float gardenTime; varying vec3 stalk;
`+A.vertexShader.replace("#include <uv_vertex>",Od).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        stalk=vec3(uv.y,specimen.x,specimen.y);
        vec3 posG=instanceMatrix[3].xyz;
        float breeze=sin(dot(posG,vec3(.361,.167,.751))+gardenTime*1.365);
        float flutter=sin(posG.x*3.7-posG.z*2.4+gardenTime*2.114);
        transformed.x+=uv.y*uv.y*(.057*breeze+.019*flutter);
        transformed.z+=.042*flutter*uv.y;
      `),A.fragmentShader=`varying vec3 stalk;
`+A.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float baseAO=mix(.327,1.17,smoothstep(.02,.864,stalk.x));
        float pale=smoothstep(.136,.441,diffuseColor.b);
        vec3 pigment=mix(vec3(.506,.506,.393),vec3(1.),pale);
        float frost=1.-step(.1,abs(stalk.y-1.));
        diffuseColor.rgb*=mix(pigment*stalk.z,vec3(1.435,1.29,1.27),pale*frost)*baseAO;
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 upG=mat3(viewMatrix)*vec3(.0,1.,.0);
        float tiltG=stalk.y==2.?.26:.641;
        normal=normalize(normal*.74+tiltG*upG);
      `).replace("#include <lights_fragment_begin>",`
        #include <lights_fragment_begin>
        #if NUM_DIR_LIGHTS > 0
          float thinLeaf=pow(clamp(dot(-geometryViewDir,directLight.direction),0.,1.),3.);
          float reverseLeaf=max(.0,-dot(geometryNormal,directLight.direction));
          vec3 glow=directLight.color*material.diffuseColor*RECIPROCAL_PI;
          reflectedLight.directDiffuse+=glow*vec3(1.19,.986,.594)*(.034+.186*reverseLeaf+.405*thinLeaf);
        #endif
      `)},{leaves:e,shadow:i}}function pR(n){const{leaves:t,shadow:e}=cR(n),i=new $A(1,1,2,3),A=i.attributes.position;for(let p=0;p<A.count;p++){const u=A.getX(p),S=A.getY(p)+.5;A.setXYZ(p,u,S,.59*S*(S-1)+.061*(1-4*u*u)*ee(S*Ls))}i.computeVertexNormals();const s=new Map,o=se(843901),r=new te;let l=0;function c(p,u,S,k,d,f,h,m,E=1,J=1){if(n.compact&&o()<.33)return;const y=LS((u+190)/37)+"-"+LS((k+190)/37)+"-"+LS((S+6)/39);let I=s.get(y);I||(I={forms:[],kinds:[]},s.set(y,I));const R=he(h),T=ee(h),q=ee(m),x=he(m),g=E*d;r.set(R*f,T*q*d,T*x*g,u,0,x*d,-q*g,S,-T*f,R*q*d,R*x*g,k,0,0,0,1),r.toArray(I.forms,I.forms.length),I.kinds.push(p,J*o(.734,1.327)),l++}function a(){const p=new en;p.name="Windward gardens and fern understory";const u=new Cr([0,6,1,6,7,1,1,7,2,7,8,2,6,9,7,9,10,7,7,10,8,10,11,8],1),S=i.index,k=new Cr([0,6,2,6,8,2,6,9,8,9,11,8],1);for(const[d,{forms:f,kinds:h}]of s){const m=i.clone();m.setAttribute("specimen",new js(new Float32Array(h),2));const E=new _i(m,t,h.length/2);E.name="Understory "+d,E.instanceMatrix.array.set(f),E.instanceMatrix.needsUpdate=!0,E.receiveShadow=!0,E.castShadow=!n.compact,E.customDepthMaterial=e,E.userData.noBake=!0,E.computeBoundingSphere(),E.boundingSphere.radius+=.39,p.add(E)}n.quality==="live"&&n.updates.push((d,f)=>{const h=Math.max(.18,Math.tan(f.fov*Math.PI/360));for(const m of p.children){const E=m.boundingSphere,J=(f.position.distanceTo(E.center)-E.radius)*h;m.geometry.setIndex(J>81?k:J>46?u:S)}}),n.scene.add(p),console.log("Botanical instances: "+l+" in "+s.size+" cells")}return{add:c,finish:a}}function SR(n){const t=se(414832),{add:e,finish:i}=pR(n),A=(l,c,a,p,u=7)=>{const S=t(0,_);for(let k=0;k<u;k++){const d=k*2.4+S,f=p*t(.67,1.068),h=(k+t(0,1))/u;e(0,l+.026*ee(d),c-.025,a+.026*he(d),f,f*t(.38,.669),d,.197+1.061*h,1.64,.89)}};function s(l,c,a,p,u=!1,S=5){for(let k=0;k<S;k++){const d=k*2.4+t(-.35,.35),f=p*t(.45,1.14);e(3,l,c-.034,a,f,f*t(.625,1.052),d,t(.093,1.211),1.237,t(.58,.947))}if(u)for(let k=0;k<4;k++){const d=k*2.3999+t(-.34,.34),f=t(.71,1.24)*p;e(1,l+ee(d)*p*.174,c-.023,a+he(d)*p*.174,f*1.35,f*.805,d,t(.075,.697),.71)}}function o(l,c,a,p,u,S=1,k=1){const d=t(0,_),f=t(1.31,2.8),h=t(-.125,.125);for(let m=0,E=0;m<u;E++){const J=m/u,y=S*(.625-.301*J)*t(.712,1.142),I=ee(m*f+d)*.092*S+h*m,R=E%2?1:-1;e(2,l+he(p)*I,c-m,a-ee(p)*I,y,y*t(.717,1.19),p+R*t(.08,.891),Ls-t(.09,.451),.617,k),J<.673&&E%2===0&&e(3,l+he(p)*I,c-m,a-ee(p)*I,y*.76,y*.77,p+R*.844,Ls-t(.34,1.25),.441,k*.86),m+=y*t(.422,.893)}}const r=n.botanicalAnchors;for(const[l,c,a,p]of r.ferns)A(l,c,a,p*.847,9);for(const[l,c,a,p,u]of r.vines)e(2,l,c,a,u,u*t(.764,1.21),p+t(-.71,.71),Ls-t(.066,.923),.47,t(.775,1.347));for(const[l,c,a,p,u]of r.bushes){let S=Math.min(218,Math.ceil(23.7*p*(u+p)));for(let k=0;k<S;k++){const d=t(0,_),f=t(-.518,.986),h=p*Math.sqrt(1-f*f)*t(.663,.994),m=sa(1.57,p*.821)*t(.571,1.098);e(3,l+h*ee(d),c+f*u*.806,a+h*he(d),m,m*t(.769,1.177),d+t(-.65,.65),t(.716,1.58)-.74*f,1.26,.749+.449*f)}}for(const l of[-1,1]){for(let c=0;c<238;c++){const a=t(35,83.6);if(a>60.1&&a<66.35||a>73.4&&a<76.1)continue;const p=t(4.81,6.89),u=l*p;if(Mn(2,u,a,.27))continue;const S=81+(p<5.14?.149:.033),k=t(.25,.74)*(p<5.14?.747:1);c%3===0?A(u,S,a,k*1.33):s(u,S,a,k,c%4===0||ee(a*1.46)>.716)}for(const c of[34.4,44.6,56.327,68.852,80.841])for(let a=0;a<5;a++){const p=a*2.399;s(l*5.568+.484*ee(p),81.082,c+.484*he(p),t(.21,.491),a%2===0)}}for(let l=0;l<814;l++){const c=t(0,_),a=l%3===0?sA(c)-t(.21,2.02):Le(c)+t(.19,3.336),p=a*ee(c),u=a*he(c),S=nn(p,u,a,c)+81;a>27&&ui(c-2.61*Ls/8+.043)<.082||S<80.91||md(p,u,.72)<.82||u>24&&ui(p)<6.5||ee(c*17)+t(-1,1)<-.26||(l%3===1?s(p,S,u,t(.19,.711),l%5===1):A(p,S,u,t(.245,1.16)))}for(const l of n.halls){const{r:c,x:a,z:p,datum:u,rot:S,bays:k,H:d,damage:f}=l;for(let h=0;h<k;h++){const m=S+(h+.5)*_/k;if(!!!f&&t()<.64){const J=c+.634,y=u+d-.286,I=t(2.24,6.12);for(let R=0;R<3;R++){const T=m+R*.263/c,q=a+J*ee(T),x=p+J*he(T);o(q,y,x,T,I*t(.498,1.28),t(.93,1.29)),R===1&&s(q,y-.093,x,t(.313,.816),!0)}}if(h>0&&h<k-1&&!l.remote&&t()<.587){const J=a+(c+.814)*ee(m),y=p+(c+.814)*he(m);Mn(l.level,J,y,.498)||s(J,u+.15,y,t(.389,.92),t()<.436,7)}if(!(h===0||h===k-1))for(let J=0;J<l.floors;J++){if(t()>.39||f&&(J===l.floors-1||ui(dn(m,f.angle))<2.33*J/l.floors+.96))continue;const y=c-1.132,I=u+.738+(J+1)*l.rise-.653;o(a+y*ee(m),I,p+y*he(m),m+Ls,t(.475,2.463),.626,.935)}}}for(const l of n.wards){const{tier:c,r:a,top:p,offset:u,angle:S,count:k,turret:d}=l;for(let f=0;f<k;f++){const h=u+f*S,m=h+S*.5,E=(a+1.5)*ee(m),J=(a+1.5)*he(m),y=!c&&bc.some(q=>ui(dn(m,q))<.002),I=y?7.462:d+.31,R=y?35.92:p+.094;for(let q=0;q<35;q++){const x=m+t(-1.723,1.723);if(ee(7*x+J)+.63*t(-1,1)<-.401)continue;const g=E+I*ee(x),V=J+I*he(x),M=t(.314,.84);s(g-.328*ee(x),R-.119,V-.328*he(x),M,t()<.42),o(g,R,V,x,t(1.21,y?3.51:6.31),t(.713,1.364))}const T=S*a*.5-d-.245;for(let q=-T;q<T;q+=t(.389,.979)){const x=h+q/a;if(l.scars.some(j=>ui(dn(x,j.a))*a<l.bay*j.depth*.61)||Zs(c,x,2)||Ec(c,x,1.391)||UA(c,a,x,1.08)||c===2&&(ui(dn(x,le.a))<.067||ui(dn(x,0))<.095)||!c&&(ui(dn(x,-.65))<.068||As.gates.some(j=>ui(dn(x,j))<.036))||c===1&&oA.some(j=>ui(dn(x,j))*a<4.74))continue;const g=ee(.818*q+4*h)+.561*he(.321*q)+t(-.55,.55);if(g<-.569)continue;const V=ee(x),M=he(x),b=t(.314,.891)*(.914+.269*g);if(s(V*(a+.068),p+1.094,M*(a+.068),b,t()<.372),g>-.31&&o(V*(a+.652),p+1.183,M*(a+.652),x,t(1.29,4.72)*(.87+.573*g),t(.803,1.516),1.146),g>.82){const j=a+1.063;o(V*j,p-.497,M*j,x,t(3.173,9.938),t(1.12,1.72))}}}}for(let l=0;l<2;l++)for(let c=0;c<_;c+=t(.0019,.0065)){if(Hs(c)<3.79||ui(dn(c,-.65))<.039||ee(c*58)+.828*he(c*39+l)+t(-.8,.8)<-.23)continue;const a=l?$r(c)+t(.093,.58):ss(c)-t(0,.392),p=a*ee(c),u=a*he(c),S=l?33.037:33.085,k=t(.211,.667);t()<.35?A(p,S,u,k*1.47,5):s(p,S,u,k,t()<.443),!l&&t()>.476&&o((a+.27)*ee(c),S,(a+.27)*he(c),c,t(.16,.485),.636)}for(const{a:l,b:c,r:a,y:p}of iA)for(const u of[-1,1]){const S=a*ui(l-c);for(let k=.94;k<S-1;k+=t(.293,.916)){if(ee(k*1.92+u)<-.31)continue;const d=l+(c-l)*k/S,f=a+u*.854;s(f*ee(d),p+.251,f*he(d),t(.106,.326),t()<.469,4)}}bc.forEach((l,c)=>{if(c===1||c===3)return;const a=36.14+(c%3===1?9.3:7.12)+1.033;for(let p=0;p<51;p++){const u=l+_*p/51;if(he(6*u+3*l)+t(-.71,.71)<-.164)continue;const S=143.5*ee(l)+7.084*ee(u),k=143.5*he(l)+7.084*he(u);o(S,a,k,u,t(.571,2.978),t(.843,1.341)),s(S,a-.055,k,t(.282,.51),p%3===0)}});for(const{matrix:l,surface:c}of n.bastionGardens||[]){const a=new Z;for(let p=0;p<192;p++){const u=t(0,_),S=t(.048,.86),k=.55*ee(3.16*u+8*S)+.35*he(5.31*u-S*1.34)+t(0,.61);if(k<-.03)continue;a.fromArray(c(u,S)).applyMatrix4(l);const d=t(.43,1.06)*(.76+.41*k);p%4===1?A(a.x,a.y-.079,a.z,d,6):s(a.x,a.y-.1,a.z,d,p%5===0,4),S<.26&&o(a.x,a.y-.061,a.z,u+Math.atan2(l.elements[8],l.elements[10]),t(1.83,6.73),t(1.21,1.78),1.17)}}for(const l of n.halls){const{r:c,x:a,z:p,rot:u,bays:S,datum:k,rise:d,floors:f,hero:h,rim:m}=l,E=_/S;for(let J=0;J<S;J++){const y=u+(J+.5)*E;if(!h&&t()<.59)continue;const I=m?sa(m[J],m[(J+1)%S]):l.H;if(I<3.4)continue;const R=sa(I-.32,(f-1)*d+.514),T=ee(4.752*y+p),q=k+sa(R,t(5.6,h?16.47:11.61));for(const x of[-1,1]){if(!h&&t()<.45)continue;const g=y+x*(.339+.13*T)/c,V=c+(J%2===0||h?.445:.183),M=sa(q-k-.621,t(3.287,h?14.51:7.8));for(let b=0;b<(h?4:2);b++){const j=g+t(-.294,.283)/c;o(a+V*ee(j),q,p+V*he(j),j,M*t(.46,.99),t(.774,1.386),t(.761,1.31))}if(!l.damage&&f>2&&J%4===0&&!l.satellite){const b=u+J*E,j=k+.68+d+.684,O=c*E*.81;for(let K=0;K<6;K++){const w=x*O*t(.221,.498),N=a+(c+1.624)*ee(b)+w*he(b),X=p+(c+1.624)*he(b)-w*ee(b),D=j+(K%3===0?1.04:.095);o(N,D,X,b,t(.597,2.13),t(.66,1.197)),K%2&&s(N-.059*ee(b),D-.041,X-.059*he(b),t(.19,.398),K===3)}}}}}for(const l of[-1,1])for(let c=39;c<83.7;c+=t(.073,.261)){if(c>60&&c<66.54||c>73.1&&c<76)continue;const a=t(4.794,5.744),p=a*l;if(Mn(2,p,c,.34))continue;const u=.67+.23*ee(2.73*c)+t(0,.33),S=81+(a<5.083?.157:.096);t()<.344?A(p,S,c,t(.579,1.179)*u,8):s(p,S,c,t(.369,.857)*u,ee(c*2.33)>0,7)}for(const{r:l,top:c,h:a,angle:p,offset:u,count:S,bay:k,scars:d}of n.wards)for(let f=0;f<S;f++){const h=u+f*p;for(const m of[-1,1]){if(d.some(J=>J.i===f&&J.j===m&&J.depth>.87))continue;const E=h+m*.5*k/l;for(let J=0;J<9;J++){const y=E+t(-.93,.96)/l,I=c-a*.264+.309,R=l+2.316,T=t(.438,1.129);J%3===2?A(ee(y)*R,I+.314,he(y)*R,T*.712,5):he(m*1.9+12*h+J*.59)+t(-1,1)>.044&&o(ee(y)*R,I+.526,he(y)*R,y,t(.93,a*.229),T,t(.718,1.198))}}}for(const l of oA)for(const c of[-1,1])for(let a=0;a<57;a++){const p=t(.093,1),u=c*(3.795+t(-.17,.152)),S=116.16+p*7.81,k=ee(l)*S+he(l)*u,d=he(l)*S-ee(l)*u;if(a%5===1)A(k,54.552,d,t(.427,.973),6);else if(ee(11*p+l)+t(-1,1)>.03){const f=(.431+.569*ee(5.72*p)**2)*t(.49,6.4);o(k,54.554,d,l+c*Ls*.5,f,t(.629,1.063),1.275)}}i()}function uR(n){const t=new Ee,e=[],i=[],A=se(5241718);for(let r=0;r<1376;r++){e.push(A(-11,11),A(-11,11),A(-11,11));const l=A(4,16)*1e-6,c=2*(2140-1.2)*9.81*l**2/(9*181e-7);i.push(c,A(.53,1.18))}t.setAttribute("position",new Xt(e,3)),t.setAttribute("grain",new Xt(i,2));const s=new be({depthWrite:!1,transparent:!0,blending:QA,uniforms:{sunDepth:{value:null},sunMatrix:{value:n.light.shadow.matrix},seconds:n.time},vertexShader:`
      #include <packing>
      uniform float seconds;
      uniform sampler2D sunDepth;
      uniform mat4 sunMatrix;
      attribute vec2 grain;
      varying float energy;
      void main(){
        float phase=seconds*.63+dot(position,vec3(1.,.7,.31));
        vec3 p=position+vec3(.103,-grain.x/3.,-.051)*seconds+vec3(.22*sin(phase),.11*cos(phase*.483),.16*cos(phase));
        p=mod(p-cameraPosition+11.,22.)-11.;
        float d=length(p);
        p+=cameraPosition;
        vec3 sunP=(sunMatrix*vec4(p,1.)).xyz;
        float lit=step(sunP.z-.00014,unpackRGBAToDepth(textureLod(sunDepth,sunP.xy,0.)));
        float wind=(1.-smoothstep(118.,151.,length(p.xz)))*smoothstep(30.,37.,p.y)*(1.-smoothstep(106.,143.,p.y));
        energy=mix(.066,.561,lit)*wind*(1.-smoothstep(5.,10.8,d))*smoothstep(.34,1.76,d)*(.77+.23*cos(phase*2.));
        gl_PointSize=clamp((2.+260.*grain.x)*grain.y/max(d,1.),1.,3.8);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float energy;
      void main(){
        gl_FragColor=vec4(.943,1.154,1.363,energy*(1.-smoothstep(.068,.5,length(gl_PointCoord-.5))));
      }`}),o=new go(t,s);o.frustumCulled=!1,o.name="Daylight • airborne dust",o.userData.noBake=!0,o.onBeforeRender=()=>s.uniforms.sunDepth.value=n.light.shadow.map?.texture||null,n.scene.add(o)}const{floor:Do,abs:DS,min:Gd,max:Wd}=Math,hR=new Set(["Herb garden / cover","Ward • grass"]),wc=[32,58,81];function dR(n){const t=wc.map(()=>new Map),e=(i,A)=>i*512+A;return n.updateMatrixWorld(!0),n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh)return;const A=i.material?.name,s=hR.has(A);if(!s&&A!=="Foundation / paving")return;const{index:o,attributes:r}=i.geometry,l=r.position;if(!o)return;const c=i.matrixWorld.elements[13],a=o.array;for(let p=0;p<a.length;p+=3){const u=a[p],S=a[p+1],k=a[p+2],d=c+l.getY(u),f=d>78?2:d>56?1:0;if(d<wc[f]-.85||d>wc[f]+(f?2.34:2.79))continue;const h=l.getX(u),m=l.getZ(u),E=l.getX(S)-h,J=l.getZ(S)-m,y=l.getX(k)-h,I=l.getZ(k)-m,R=E*I-y*J;if(DS(R)<1e-8)continue;const T=l.getY(S)-l.getY(u),q=l.getY(k)-l.getY(u),x=(T*I-J*q)/R,g=(E*q-T*y)/R;if(DS(x)+DS(g)>2.05)continue;const V=Do(h+Gd(0,E,y)),M=Do(h+Wd(0,E,y)),b=Do(m+Gd(0,J,I)),j=Do(m+Wd(0,J,I));if((M-V+1)*(j-b+1)>60)continue;const O={x:h,y:d,z:m,a:I/R,b:-y/R,c:-J/R,d:E/R,dx:x,dz:g,soil:s},K=t[f];for(let w=V;w<=M;w++)for(let N=b;N<=j;N++){const X=e(w,N),D=K.get(X);D?D.push(O):K.set(X,[O])}}}),(i,A,s)=>{const o=t[i].get(e(Do(A),Do(s)));let r=!1,l=0,c=0,a=wc[i];const p=A*A+s*s;if(i===2&&p<45.7*45.7&&(a=77),i===2&&A*A+(s-36.6)**2<5.47**2&&(a=81.23),o)for(const u of o){const S=A-u.x,k=s-u.z,d=u.a*S+u.b*k;if(d<-1e-5||d>1.00001)continue;const f=u.c*S+u.d*k;if(f<-1e-5||f+d>1.00001)continue;const h=u.y+u.dx*S+u.dz*k;h<a||(a=h,l=u.dx,c=u.dz,r=u.soil)}return{y:a,dx:l,dz:c,soil:r}}}function kR(){const n=new Je(0,-1e3,0,0),t=n.clone();let e=!1;function i(A,s,o){const{x:r,y:l,z:c}=A;if(!o||s<=0){n.set(0,-1e3,0,0),t.copy(n),e=!1;return}const a=Math.hypot(r-n.x,c-n.z),p=e&&a<1.14?a/s:0,u=Ue.smoothstep(Oo(p),.06,2.31),S=Ue.damp(n.w,u,9,s);n.set(r,l-Vn,c,S),!e||a>1.14?t.copy(n):t.lerp(n,1-Math.exp(-6.4*s)),e=!0}return{foot:n,trail:t,update:i}}function fR(n,t,e){n.uniforms.treadFront={value:t.foot},n.uniforms.treadBack={value:t.trail};const i=e?`
    // Apply the displacement in world metres, converted back to local
    // coordinates to avoid correlated motion on randomly rotated clumps.
    vec3 size=vec3(length(m[0]),length(m[1]),length(m[2]));
    float pressure=max(0.,1.-smoothstep(.066,.581,d))*(1.-smoothstep(.38,.88,abs(rel.y)));
    float k=pressure*bladeUV.y*bladeUV.y*size.y;
    vec2 outwards=rel.xz/max(.102,d);
    vec3 deformation=k*vec3(.54*outwards.x,-.61,.54*outwards.y);
    transformed+=deformation*m/(size*size);
  `:`
    // The petiole stays on the stone. Only the tip flutters in the short
    // wake, returning to its resting pose when the walker slows.
    float lift=treadFront.w*(1.-smoothstep(.12,1.18,d))*(1.-smoothstep(.22,.6,abs(rel.y)));
    float flap=.46+.386*sin(dot(instanceMatrix[3].xz,vec2(32.1,13.7))+meadowClock*18.);
    float angle=lift*flap*(.6+.43*bladeUV.y);
    float s=sin(angle),c=cos(angle),pivot=transformed.z+.49;
    transformed.yz=vec2(transformed.y*c+pivot*s,pivot*c-transformed.y*s-.49);
  `;n.vertexShader=`uniform vec4 treadFront;uniform vec4 treadBack;
`+n.vertexShader.replace("#include <project_vertex>",`
    if(treadFront.y>-200.){
      vec3 rel=instanceMatrix[3].xyz-treadFront.xyz;
      vec3 lag=instanceMatrix[3].xyz-treadBack.xyz;
      float lagDistance=length(lag.xz);
      float d=length(rel.xz);
      if(lagDistance+.175<d){
        rel=lag;
        d=lagDistance+.175;
      }
      if(d<1.21){
        mat3 m=mat3(instanceMatrix);
        ${i}
      }
    }
    #include <project_vertex>
  `)}const{PI:Ds,abs:Qn,sin:Oe,cos:En,hypot:Ys,min:JR,max:ER,sqrt:mR,atan2:yR,floor:Fs}=Math,Ki=Ds*2,as=(n,t)=>t[Fs(n(0,t.length))],Kc=n=>n.map(t=>new wt(t)),wd=new Z(0,1,0),YS=Kc([7377976,6654260,8889158,7573294,8692284,7704651,5207080]),Kd=Kc([4352050,6856770,4355115,7377719,6194736,3765564,8890945]),FS=Kc([11036456,10047529,13929e3,14854962,13604392,9263146,9920826,12005907,13206297,12556092,10127927,7622705]),IR=Kc([6781991,8750380,11632413,9596972,7499825,5459736]);function Pd(){const n=[],t=[],e=[],i=[],A=[];function s(r,l,c,a,p,u,S){const k=n.length/3;return n.push(r,l,c),t.push(...a),e.push(...p),i.push(u,S),k}function o(){const r=new Ee;for(const[l,c,a]of[["position",n,3],["normal",t,3],["color",e,3],["uv",i,2]])r.setAttribute(l,new Xt(c,a));return r.setIndex(A),r.computeBoundingSphere(),r}return{vertex:s,index:A,finish:o}}function zS(n,t){const e=se(n),{vertex:i,index:A,finish:s}=Pd();for(let o=0;o<t;o++){const r=o*2.39996323+e(-.47,.47),l=Oe(r),c=En(r),a=e(.024,.155),p=a*l,u=a*c,S=e(.57,1.238)*(1-a*1.94),k=e(.032,.27)*(1+.9*a),d=e(.0063,.0142),f=e(.72,1.159),h=e(-.89,.89);let m;for(const[E,J,y,I,R]of[[0,0,-.123,1,.24],[1,.41,.42,.87,.73],[2,.76,.77,.54,1.07],[3,1,.89,0,1.44]]){const T=J*J*k,q=p+l*T,x=u+c*T,g=En(r+h*J),V=Oe(r+h*J),M=y*S,b=R*f,j=[b*(.72+.51*J*J),b,b*(.96-.37*J)],O=Sn([-.36*l+h*.4,.69+.31*J,-.36*c]),K=i(q-g*d*I,M,x+V*d*I,O,j,I?.08:.5,J);E===3?A.push(m,m+1,K):(i(q+g*d*I,M,x-V*d*I,Sn([O[0]+.46*g,O[1],O[2]-.46*V]),j,.92,J),E&&A.push(m,m+1,K+1,m,K+1,K)),m=K}}return s()}function XS(n){const{vertex:t,index:e,finish:i}=Pd(),A=8;for(let s=0;s<=A;s++){const o=s/A,r=.054*Oe(Ds*o)+.018*En(Ds*2.26*o)*o;for(let l=-2;l<=2;l++){const c=l*.25,a=c*(n?.91:.868),p=.009+.067*Qn(l*.51)*(.54+.46*Oe(Ds*o))+r*.429+.097*(o-.51)**2,u=n?.19:.29,S=Sn([-l*u*.61,1,.137*En(4.67*o)]),k=.978+.109*o-.081*Qn(l)+.067*Oe(2.1*s+l),d=t(a+.033*Oe(Ds*o),p,o-.5,S,[k,k,k],.5+c,o);s&&l>-2&&e.push(d-6,d-5,d,d-6,d,d-1)}}return i()}function Qd(n,t){const e=new tA({name:t?"Sward • lit blades":"Windfall • curled autumn leaves",vertexColors:!0,roughness:t?.881:.543,side:ce,...!t&&n.windfall?{map:n.windfall,alphaTest:.386}:{}});return e.customProgramCacheKey=()=>(t?"sward-4":"litter-4")+(n.walkField?"-walk":""),e.onBeforeCompile=i=>{i.uniforms.meadowClock=n.time,i.vertexShader=`varying vec2 bladeUV;
uniform float meadowClock;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bladeUV=uv;
      ${t?`
      // Bend in world space, leaving every root anchored.
      vec2 loc=instanceMatrix[3].xz;
      float w=sin(dot(loc,vec2(.51,.35))+meadowClock*1.91)+.56*sin(dot(loc,vec2(.79,1.31))-1.48*meadowClock);
      vec3 sway=vec3(.042*w,0.,.022*w+.016*sin(meadowClock*2.74+loc.x*.574));
      mat3 basis=mat3(instanceMatrix);
      float amp=uv.y*uv.y*min(1.,length(basis[1])/.41);
      transformed+=sway*basis*amp/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));`:""}
    `),!t&&n.windfall&&(i.vertexShader=i.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        float kind=mod(float(gl_InstanceID),4.);
        vMapUv=(vec2(mod(kind,2.),1.-floor(.5*kind))+.004+.992*uv)*.5;
      `)),n.walkField&&fR(i,n.walkField,t),i.fragmentShader=`varying vec2 bladeUV;
`+i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${t?"diffuseColor.rgb*=vec3(.569,.51,.496)*(.717+.467*bladeUV.y)*(.817+.204*smoothstep(.026,.129,abs(bladeUV.x-.5)));":`
        #ifdef USE_MAP
        // Preserve the veins and local pigment of the scan. The meadow
        // palette only influences variations in age and local hydration.
        vec3 localTint=sqrt(max(vColor.rgb,.001));
        diffuseColor.rgb=sampledDiffuseColor.rgb*(.741+.569*localTint);
        float lightVein=smoothstep(.28,.669,diffuseColor.g);
        diffuseColor.rgb*=vec3(1.035,.961,.927)*(.949+.138*lightVein);
        #endif
      `}
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      ${t?"normal=normalize(normal*.52+.48*mat3(viewMatrix)*vec3(0.,1.,0.));":""}
    `).replace("#include <lights_fragment_begin>",`
      #include <lights_fragment_begin>
      #if NUM_DIR_LIGHTS > 0
        ${t?`float reverseLight=clamp(-dot(geometryNormal,directLight.direction),0.,1.);
        reflectedLight.directDiffuse+=material.diffuseColor*directLight.color*RECIPROCAL_PI*
           (.043+.354*reverseLight)*(.42+.58*bladeUV.y);`:""}
      #endif
    `)},e}function RR(){const n=new $A(.731,1.08).rotateX(-Ds*.5).translate(.024,-.006,.011),t=new be({transparent:!0,depthWrite:!1,side:ce,forceSinglePass:!0,vertexShader:`
      varying vec2 v;
      void main(){
        v=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 v;
      void main(){
        vec2 p=v+vec2(.072,.024);
        float edge=dot(p,p);
        gl_FragColor=vec4(.006,.004,.003,.494*(1.-smoothstep(.11,.967,edge)));
      }
    `});return{g:n,material:t}}function Zd(n,t){const e=new Map,i=t?19:26,A=t?[zS(9741,12),zS(6321,13),zS(1752,11)]:[XS(0),XS(1)],s=Qd(n,t),o=t?null:RR(),r=new en;r.name=t?"Wild grass • instanced meadows":"Fallen leaves • stair, causeway and shore";const l=se(t?51272:715852),c=new Z,a=new Z,p=new Z,u=new Ne,S=new Ne,k=new te;let d=0;function f(m,E,J,y,I,R,T,q,x,g,V=1){const M=Fs(m/i),b=Fs(J/i),j=Fs((E+6)/21),O=t||l()<.73?0:1,K=M+b*100+j*1e4+O*1e5;let w=e.get(K);w||(w={i:M,j:b,variant:O,entries:[],low:E,high:E},e.set(K,w)),w.entries.push(m,E,J,y,I,R,T,q,x,g.r*V,g.g*V,g.b*V),w.low=JR(w.low,E),w.high=ER(w.high,E),d++}function h(){const m=[];for(const{i:R,j:T,variant:q,entries:x,low:g,high:V}of e.values()){const M=x.length/12,b=t?as(l,A):A[q],j=new _i(b,s,M);j.name=s.name+" / "+R+" "+T,j.receiveShadow=!0,j.userData.noBake=!0;const O=new wt;for(let N=0;N<M;N++){const X=Fs(l(N,M))*12,[D,st,St,nt,at,v,$,ut,kt,Y,ot,Gt]=x.slice(X,X+12);if(X!==N*12)for(let G=0;G<12;G++)x[X+G]=x[N*12+G];c.set(D,st,St),u.setFromUnitVectors(wd,p.set(-nt,1,-at).normalize()).multiply(S.setFromAxisAngle(wd,kt)),k.compose(c,u,a.set(v,$,ut)),j.setMatrixAt(N,k),j.setColorAt(N,O.setRGB(Y,ot,Gt))}const K=new Z((R+.5)*i,(g+V)*.5,(T+.5)*i);j.boundingSphere=new DA(K,Ys(i*.71,(V-g)*.5)+1.97);let w;o&&(w=new _i(o.g,o.material,0),w.name="Leaf contact",w.instanceMatrix=j.instanceMatrix,w.count=M,w.boundingSphere=j.boundingSphere,w.userData.noBake=!0,r.add(w)),m.push({mesh:j,count:M,center:K,imprint:w}),r.add(j)}e.clear(),n.scene.add(r);const E=t?20:31,J=t?114:108,y=n.quality==="live"?1:1.53,I=(R,T)=>{const q=T.position;for(const x of m){const g=q.distanceTo(x.center)/y,V=(1-.86*je(E,72,g))*(1-je(66,J,g));x.mesh.count=Math.round(x.count*V),x.mesh.visible=x.mesh.count>0,x.imprint&&(x.imprint.visible=g<45,x.imprint.count=x.mesh.count)}};return n.updates.push(I),{total:d,tiles:m,group:r}}return{add:f,finish:h}}function xR(n,t,e,i){const A=[[2,30,86.04,419e3],[1,90.2,113.4,242e3],[0,117.3,123.68,92e3],[2,26,46.21,128e3],[2,11,21,13400]];for(const[s,o,r,l]of A)for(let c=0;c<l;c++){const a=mR(i(o**2,r**2)),p=i(0,Ki),u=a*Oe(p),S=a*En(p);if(s===2&&((a<26?a>sA(p)+.25:a<Le(p)-.18)||S>24&&(Qn(u)<4.94||Ys(u,S-36.6)<5.74)||Ko(u,S,.43)||a>38&&n.rooms.some(b=>jA(b,u,S,.15)||(u-b.x)**2+(S-b.z)**2<(b.r+.8)**2))||s===1&&Ns.some(b=>jA(b,u,S,.17)||(u-b.x)**2+(S-b.z)**2<(b.r+.843)**2)||s===0&&Qn(dn(p,-.65))*a<6.33||Mn(s,u,S,.17)||UA(s,a,p,.18))continue;const k=t(s,u,S),{y:d,dx:f,dz:h}=k;if(s===2&&d<Qo-.023||s===0&&d>32.48||s===1&&d>58.7)continue;const m=s===2&&a<46.78,E=m&&a>25?je(.43,1.34,Ho(u,S,a,p)):1;if(m&&E<.12&&i()>.025)continue;const J=.51+.174*Oe(.54*u+.23*S)+.174*Oe(.74*S-.42*u)+.106*En(.92*u+.77*S),y=.117*Oe(u*2.19-S*.56)+.081*En(u*4.54+S*2.51),I=J+y,R=k.soil||m;if(!R&&(I<.676&&!(s===2&&a>78)||i()>.572||s===1&&Qn(a-102.48)<2.3||s===0&&Qn(a-119.4)<1.3)||R&&i()>.43+.78*I*E)continue;const T=m&&Qn(d-Qo)<.273&&Qn(a-Le(p))<.92,q=m&&a>27?.187+.813*je(.111,.227,Qn(p-2.61*Ds/8+.042)):1,x=i(.716,1.235)*(R?1:.74)*Math.sqrt(q),g=i(.227,.683)*(.58+I*.92)*(R?1:.57)*(T?1.787:1)*(.39+.61*E)*q,V=.37,M=as(i,m?Kd:YS);e.add(u,d-.0035,S,f*V,h*V,x,g,x,i(0,Ki),M,i(.71,1.29)*(.78+.52*J))}for(const{tier:s,a:o,b:r,r:l,y:c}of iA)for(let a=0;a<2048;a++){const p=i(o,r),u=l+(a%2?1:-1)*i(1.16,2.48),S=u*Oe(p),k=u*En(p);if(UA(s,u,p,.48)||Mn(s,S,k,.09)||Qn((p-o)/(r-o)-.47)*l*Qn(r-o)<2||n.halls.some(J=>J.level===s&&(Ys(J.x-S,J.z-k)<J.r+.81||jA(J,S,k,.53)))||n.fittings.some(J=>J.level===s&&Ys(J.x-S,J.z-k)<J.r+.04))continue;const{y:d,dx:f,dz:h}=t(s,S,k);if(d>c+.52||d<c-.1)continue;const m=i(.413,.913),E=i(.064,.244)*(1.24+.56*Oe(p*l*2));e.add(S,d-.006,k,f*.46,h*.46,m,E,m,p+i(-1,1),as(i,Kd),i(.815,1.398))}for(let s of[-1,1])for(let o=0;o<7200;o++){const r=i(33.2,85.36),l=s*i(4.93,8.61),{y:c,dx:a,dz:p}=t(2,l,r);if(c<80.97||Ys(l,r-36.6)<5.63)continue;const u=i(.57,1.09),S=i(.163,.48)*(1+.42*Oe(1.328*r));e.add(l,c-.012,r,a*.55,p*.55,u,S,u,i(0,Ki),as(i,YS),i(.71,1.38))}}function qR(n,t,e,i){const A=(o,r,l,c,a,p,u=1,S=0)=>{const k=i(.072,.197)*u;e.add(o,r+.0041+S,l,c,a,k*i(.844,1.157),k*i(.63,1.57),k,p,as(i,i()>.21?FS:IR),i(.71,1.49))};function s(o,r,l,c=0,a=1){const p=Ys(r,l),u=yR(r,l);if(o===2&&(p<Le(u)+.14||p>86.61||n.rooms.some(J=>(r-J.x)**2+(l-J.z)**2<(J.r+.736)**2))||o===1&&(p<90.37||p>113.94||Ns.some(J=>(r-J.x)**2+(l-J.z)**2<(J.r+.68)**2))||o===0&&(p<117.7||p>ss(u)-.48||Qn(dn(u,-.65))*p<5.6)||Mn(o,r,l,.11)||UA(o,p,u,.06))return;const{y:S,dx:k,dz:d,soil:f}=t(o,r,l);if(o===2&&S<80.925||o===0&&p>124&&S<32.49||f&&i()>.32)return;const h=Ys(r,l-36.6),m=o===2&&h<5.48&&([1.178,1.264,3.63,4.081,4.27,5.053,5.272].some(J=>Qn(J-h)<.089)||h<3.62)?.018:0,E=o===2&&l>30&&Qn(r)<4.32&&S<81.04?.091:0;A(r,S+m+E,l,k,d,i(0,Ki),a,c*.48)}for(const[o,r,l,c]of[[0,117.7,128.45,361],[1,90.37,113.9,585],[2,31,86.5,1122]])for(let a=0;a<c;a++){const p=i(0,Ki),u=i(r,l),S=u*Oe(p),k=u*En(p),d=.94+.78*Oe(p*6),f=i(.374,2.37),h=Fs(i(5,29));for(let m=0;m<h;m++){const E=i(-1,1)*f,J=i(-1,1)*f*.35;s(o,S+E*En(d)+J*Oe(d),k-E*Oe(d)+J*En(d),i(.001,.014))}for(let m=0;m<5;m++)s(o,S+i(-5,5),k+i(-5,5))}for(let o=0;o<3710;o++){const r=i(31.48,85.92),c=(i()>.5?1:-1)*(4.267-i()**2.28*4.24);s(2,c,r,i()**2*.018,1.2)}for(const o of bn)for(const r of o.parts)if(r.type==="stairs")for(const l of r.run){const c=Fs(i(1,l.deep?38:10));for(let a=0;a<c;a++){const p=r.a(i(l.from+.067,l.to-.072)),u=r.R+(i()<.5?1:-1)*(1.811-i()**2.87*1.799),[S,k,d]=Pe(p,u,l.y);A(S,k+8e-4,d,0,0,i(0,Ki),i(.714,1.02),i(0,.008))}}else for(let l=0;l<86;l++){const c=i(r.start,r.end),a=i(r.inner+.6,r.outer-.6),[p,u,S]=Pe(c,a,r.y);A(p,u+(r.exit?.056:.004),S,0,0,i(0,Ki))}for(const o of _r)for(let r=0;r<206;r++){const l=i(126.92,141.1),c=(i()>.5?1:-1)*(2.027-i()**2.47*2.01),a=(Bo(l+.015)-Bo(l-.015))/.03;A(l*Oe(o)+c*En(o),Bo(l)+.003,l*En(o)-c*Oe(o),Oe(o)*a,En(o)*a,i(0,Ki))}}function TR(n,t){const i=new _i(XS(0),Qd(n,!1),212);i.name="Falling leaves • oak and outer courts",i.receiveShadow=!0,i.frustumCulled=!1,i.userData.noBake=!0;const A=[];for(let l=0;l<212;l++){const c=t(0,Ki),a=l<134?t(17.4,78):t(91,128),p=a<32?Qo:a<88?81:a<115?58:32;A.push([Oe(c)*a,En(c)*a,p,t(0,47),t(.145,.227),t(12,21),t(.49,1.25)]),i.setColorAt(l,as(t,FS).clone().multiplyScalar(t(1.24,2.12)))}const s=new te,o=new $n,r=new Z;n.updates.push(l=>{for(let c=0;c<212;c++){const[a,p,u,S,k,d,f]=A[c],h=S+l*f,m=h%d/d,E=h*1.41,J=k*je(0,.042,m)*(1-je(.946,1,m));o.set(.63*Oe(E*1.49),.76*E,.59*E+.41*En(E)),s.makeRotationFromEuler(o).scale(r.setScalar(J)),s.setPosition(a+Oe(E)*.47+Oe(h*.67)-m*3.4,u+.08+(1-m)*d*.718+.11*En(E*1.73),p+.432*En(h*.823)+.57*Oe(E*.842)+m*2.3),i.setMatrixAt(c,s)}i.instanceMatrix.needsUpdate=!0}),n.scene.add(i)}function gR(n,t){const e=se(922713);for(const i of qc)for(let A=0;A<1220;A++){const s=e(142,i.end-1),[o,r]=Dr(i,s),l=A%2?o+e(.16,1.15):r-e(.16,1.15);if(Qn(l)<1.52)continue;const[c,a,p]=GS(i.a,l,s);if(A%4===1){const u=e(.076,.216);t.add(c,a+.012,p,0,0,u,u*.77,u,e(0,Ki),as(e,FS),.721)}else{const u=e(.36,.836);n.add(c,a-.01,p,0,0,u,e(.11,.46),u,e(0,Ki),as(e,YS),.726)}}}function VR(n){const t=performance.now();n.quality==="live"&&(n.walkField=kR());const e=n.soil=dR(n.scene),i=Zd(n,!0),A=Zd(n,!1);xR(n,e,i,se(12771193)),qR(n,e,A,se(940021)),gR(i,A),TR(n,se(231981)),n.light&&uR(n);const s=i.finish(),o=A.finish();n.scatter={grass:s,fallen:o},console.log("Scatter: "+s.total+" grass clumps in "+s.tiles.length+" tiles, "+o.total+" leaves, "+Math.round(performance.now()-t)+"ms")}function MR(n,t){return`
  vec3 sheet=worldP*vec3(.24,.201,.24);
  vec3 axisW=pow(abs(worldN),vec3(6.));
  axisW/=max(.001,dot(axisW,vec3(1.)));
  vec3 forging=texture2D(ormolu,sheet.xy).rgb*axisW.z+
               texture2D(ormolu,sheet.zy).rgb*axisW.x+
               texture2D(ormolu,sheet.xz).rgb*axisW.y;
  vec2 drift=worldP.xz+worldP.y*vec2(.678,.544);
  vec3 hammer=texture2D(dustPattern,drift*.612).rgb;
  vec3 pumice=texture2D(dustPattern,drift*6.236).rgb;
  float metalHue=(forging.g-forging.r)/(.025+forging.r);
  float bloomOx=smoothstep(-.439,.031,metalHue+.247*(hammer.r-.52)+.226*(silt.g-.54));
  float plating=smoothstep(.149,.461,forging.r+.26*(silt.r-.47)+.16*(hammer.g-.46));
  vec3 goldHue=mix(vec3(.426,.196,.062),vec3(.973,.587,.196),plating);
  vec3 cupric=mix(vec3(.052,.073,.063),vec3(.168,.346,.319),smoothstep(.043,.298,forging.g));
  float gilded=${n?"1.":t?".52":".34"};
  vec3 baseMetal=mix(goldHue*vec3(.627,.604,.655),goldHue,gilded);
  float coating=mix(1.,.694,gilded);
  float oxide=bloomOx*coating;
  vec3 leafPigment=mix(baseMetal,cupric,oxide)*(.58+.5*hammer.g+.329*pumice.r);
  diffuseColor.rgb=mix(diffuseColor.rgb,leafPigment,.793);
  metalnessFactor=mix(.833,.179,oxide);
  roughnessFactor=clamp(.37-.141*plating+.244*oxide+.21*(pumice.g-.51),.181,.867);
  // Rolled joints, then small dimples. Fade the narrow ridges at distance.
  float courseY=worldP.y*1.669+.008*hammer.r;
  float gapYe=fract(courseY+.5)-.5;
  float pixelY=max(.003,fwidth(courseY));
  float seamEdge=(1.-smoothstep(.009,.025+pixelY,abs(gapYe)))*(1.-smoothstep(.024,.169,pixelY));
  float edgeMask=seamEdge*(1.-smoothstep(.74,.992,abs(worldN.y)));
  diffuseColor.rgb*=1.-.478*edgeMask;
  vec3 relief=(hammer.gbr-.5)*.108+(pumice-.5)*.077;
  relief.y+=.166*edgeMask*sign(gapYe);
  normal=mat3(viewMatrix)*normalize(worldN+relief);
  totalEmissiveRadiance*=.193+.543*plating;
  `}const UR=`
    uniform sampler2D riverFocus;
    uniform vec3 sunBeam;
    vec3 returnWater(vec3 p,vec3 n,float sky){
      float river=step(length(p.xz),166.)*step(99.,length(p.xz));
      float grove=1.-step(43.,length(p.xz));
      if(river+grove<.5)return vec3(0.);
      float h=p.y-mix(80.89,32.66,river);
      if(h<.0||h>21.)return vec3(.0);
      float uphill=1./max(.14,sunBeam.y);
      vec2 q=p.xz+h*sunBeam.xz*uphill;
      float r=length(q);
      float bank=mix(abs(r-23.94)-4.35,abs(r-134.)-5.46,river);
      float cone=.261+.311*h;
      float spread=1.-smoothstep(-cone,cone+.65,bank);
      float dist=abs(length(p.xz)-mix(23.94,134.,river));
      float indirect=(1.-smoothstep(2.,18.,dist))*(1.-smoothstep(1.4,15.,h));
      vec3 L=sunBeam*vec3(1.,-1.,1.);
      float incidence=max(0.,dot(L,n));
      float pulse=0.;
      if(spread>.001&&incidence>.001){
        vec2 uv=q*.082;
        float level=clamp(.115*h+log2(1.+length(p-cameraPosition)*.044)-.38,.0,4.);
        vec4 a=textureLod(riverFocus,uv+vec2(.021,-.014)*pondClock,level);
        vec4 b=textureLod(riverFocus,uv.yx*1.28+vec2(-.027,.014)*pondClock+.049*(a.rg-.5),level);
        float lobe=1.-smoothstep(.011,.191,.592*a.a+.408*b.a);
        pulse=spread*incidence*(.29+lobe*lobe*(1.32+.33*a.r))*(1.-smoothstep(.18,15.8,h));
      }
      return (vec3(.046,.106,.113)*indirect*(1.-n.y*.66)+vec3(.76,.591,.345)*pulse)*(.39+.731*sky);
    }
`,bR="void main(){gl_Position=vec4(position.xy,0.,1.);}",Hd=`
  const int D=GRID;
  const float S=352./float(GRID);
  ivec3 cell(){
    ivec2 p=ivec2(gl_FragCoord.xy);
    return ivec3(p.x%D,p.y%D,p.x/D+(p.y/D)*16);
  }
  ivec2 at(ivec3 p){
    return p.xy+ivec2(p.z%16,p.z/16)*D;
  }
  bool outside(ivec3 p){return any(lessThan(p,ivec3(0)))||any(greaterThanEqual(p,ivec3(D)));}
`,jR=Hd+`
  uniform sampler2D field;
  uniform mat4 images[VIEWS];
  void main(){
    vec3 p=(vec3(cell())+.5)*S-vec3(176.,143.,176.);
    vec3 sum=vec3(0.);
    float w=0.;
    for(int i=0;i<VIEWS;i++){
      vec3 u=(images[i]*vec4(p,1.)).xyz;
      vec2 clip=abs(u.xy*vec2(COLS,ROWS)-vec2(float(i%COLS),float(i/COLS))-.5);
      if(max(clip.x,clip.y)>.499)continue;
      vec4 reach=textureLod(field,u.xy,0.);
      float dist=abs(reach.a-u.z)*SPAN;
      if(reach.a<=.0||dist>S*.82)continue;
      float k=1.-smoothstep(.21,.82,dist/S);
      w+=k;
      sum+=min(reach.rgb,vec3(2.8))*k;
    }
    gl_FragColor=vec4(sum/max(.001,w),smoothstep(.015,.6,w));
  }
`,CR=Hd+`
  uniform sampler2D voxels;
  uniform vec3 axis[RAYS];
  void main(){
    ivec3 q=cell();
    vec3 sum=vec3(0.);
    for(int i=0;i<RAYS;i++){
      vec3 delta=axis[i];
      vec3 x=vec3(q)+.5;
      float transmission=1.;
      for(int k=1;k<=15;k++){
        x+=delta;
        ivec3 p=ivec3(floor(x));
        if(outside(p))break;
        vec4 hit=texelFetch(voxels,at(p),0);
        sum+=transmission*hit.a*hit.rgb/(1.+float(k*k)*.004);
        transmission*=1.-hit.a;
        if(transmission<.03)break;
      }
    }
    gl_FragColor=vec4(sum/float(RAYS),1.);
  }
`;function OR(n,t,e,i,A,s){const{renderer:o}=n,r=matchMedia("(pointer:coarse)").matches,l=r?64:128,c=r?16:36,a={GRID:l,VIEWS:e.length,COLS:i,ROWS:A,SPAN:s.toFixed(1),RAYS:c},p=new $A(2,2),u=new Uo(-1,1,1,-1,0,1);function S(h,m){const E=new Xn(l*16,l*l/16,{type:ri,depthBuffer:!1}),J=Object.fromEntries(Object.entries(m).map(([R,T])=>[R,{value:T}])),y=new be({defines:a,uniforms:J,vertexShader:bR,fragmentShader:h,depthTest:!1,depthWrite:!1}),I=new me(p,y);return I.frustumCulled=!1,o.setRenderTarget(E),o.render(I,u),o.setRenderTarget(null),y.dispose(),E}const k=S(jR,{field:t.texture,images:e}),d=Array.from({length:c},(h,m)=>{const E=2*(m+.5)/c-1,J=2.3999632*m,y=Math.sqrt(1-E*E);return new Z(y*Math.sin(J),E,y*Math.cos(J))}),f=S(CR,{voxels:k.texture,axis:d});return k.dispose(),p.dispose(),n.indirect={value:1},n.bounceVolume=f,console.log("Diffuse GI: "+l+"³ cells, "+c+" directions"),`
    uniform sampler2D scatterField;
    uniform float giStrength;
    const float fieldSize=${l}.;
    vec3 sliceAt(vec2 xy,float z){
      vec2 cell=vec2(mod(z,16.),floor(z/16.))+xy;
      return textureLod(scatterField,cell/vec2(16.,fieldSize/16.),0.).rgb;
    }
    vec3 indirectAt(vec3 p, vec3 normal){
      vec3 uv=(p+vec3(176.,143.,176.))/352.+normal*(.98/fieldSize);
      uv=clamp(uv,vec3(.51/fieldSize),vec3(1.-1.51/fieldSize));
      float z=uv.z*fieldSize-.5;
      return mix(sliceAt(uv.xy,floor(z)),sliceAt(uv.xy,floor(z)+1.),fract(z));
    }
  `}function GR(n){const t=new ph({color:n.color,vertexColors:n.vertexColors,map:n.map||null,side:n.side,alphaTest:n.alphaTest,shadowSide:n.shadowSide,emissive:n.emissive||0,emissiveIntensity:n.emissiveIntensity??1});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 lit=reflectedLight.directDiffuse+.26*reflectedLight.indirectDiffuse+totalEmissiveRadiance;
      gl_FragColor=vec4(lit,1.-gl_FragCoord.z);
    `)},t}const WR=`
  vec2 grainCoord=worldP.xz+worldP.y*vec2(.29,-.41);
  vec3 silt=texture2D(dustPattern,grainCoord*.151).rgb;
  float speck=texture2D(dustPattern,grainCoord*2.38).g;
  float radiusDust=length(worldP.xz);
  float puddle=(1.-smoothstep(31.,35.,radiusDust))*(1.-smoothstep(.14,1.3,worldP.y-80.89));
  puddle=max(puddle,(1.-smoothstep(4.97,7.51,abs(radiusDust-134.)))*(1.-smoothstep(.0,1.34,worldP.y-32.66)));
  if(radiusDust>79. && radiusDust<123. && worldP.y>57. && worldP.y<82.5){
    float angleDust=atan(worldP.x,worldP.z);
    ${iA.map(({r:n,a:t,b:e,y:i,lip:A})=>`
    {
      float canal=max(abs(radiusDust-${n.toFixed(2)}),max(0.,abs(angleDust-(${((t+e)*.5).toFixed(4)}))-${(Math.abs(t-e)*.5).toFixed(4)})*radiusDust);
      float chute=max(abs(angleDust-(${e.toFixed(4)}))*radiusDust,max(${n.toFixed(2)}-radiusDust,radiusDust-${A.toFixed(2)}));
      puddle=max(puddle,(1.-smoothstep(.88,1.54,min(canal,chute)))*(1.-smoothstep(.25,.91,abs(worldP.y-${i}.))));
    }`).join("")}
  }
  // An angle of repose near 35 degrees, broadened by the normal map.
  float upwardDust=max(worldN.y,0.);
  float settle=upwardDust*smoothstep(.596,.946,upwardDust);
  float exposure=clamp(openSky.g,0.,1.);
  float scoured=max(0.,dot(worldN,vec3(-.931,.0,.365)));
  float supply=settle*(.14+.85*smoothstep(.32,.734,silt.g*.72+silt.r*.28))*(1.-puddle);
  float removal=.334+exposure*(.86+scoured*1.41)+.47*exposure*exposure;
  float dustCover=supply/(supply+removal)*(.341+.357*speck)*(1.-.84*metalnessFactor);
  vec3 dustPigment=vec3(.317,.353,.384)*(.74+.55*speck+.196*(silt.b-.5));
  diffuseColor.rgb=mix(diffuseColor.rgb,dustPigment,dustCover);
  roughnessFactor=mix(roughnessFactor,.987,dustCover);
  metalnessFactor*=1.-dustCover;
`,wR=`
  // Capillary moisture around watercourses, and sheltered plinths at grade.
  float distanceToGrade=min(abs(worldP.y-33.),min(abs(worldP.y-58.),abs(worldP.y-81.)));
  float dampBase=(1.-smoothstep(.12,1.58,distanceToGrade))*(1.-smoothstep(.14,.68,exposure));
  float habitat=max(puddle,.708*dampBase)*smoothstep(-.44,.19,worldN.y);
  vec3 nap=texture2D(mossFiber,(worldP.xz+worldP.y*vec2(.43,.88))*.587).rgb;
  float patchiness=smoothstep(.53,.692,.48*silt.r+.22*silt.b+.18*speck+.33*habitat);
  float matCover=habitat*patchiness;
  diffuseColor.rgb=mix(diffuseColor.rgb,nap*vec3(.67,.971,.53),matCover*.881);
  roughnessFactor=mix(roughnessFactor,.929,matCover);
`;function KR(n){const{renderer:t,scene:e,options:i}=n;if(i.debug==="flat")return;const A=i.quality==="live",s=A?4:8,o=A&&n.compact?4:6,r=s*o,l=A?n.compact?640:768:i.quality==="film"?1024:768,c=208,a=30,p=a+2*c,u=performance.now(),S=new Xn(l*s,l*o,{type:ri,format:on,minFilter:We,magFilter:We,generateMipmaps:!1,depthBuffer:!0}),k=new Map,d=new Map,f=x=>(k.has(x)||k.set(x,GR(x)),k.get(x)),h=[],m=new Set;e.traverse(x=>{if(x.isPoints&&x.visible){h.push(x),x.visible=!1;return}if(!x.isMesh)return;const g=Array.isArray(x.material)?x.material:[x.material];for(const V of g)V.isMeshStandardMaterial&&m.add(V);x.visible&&(x.userData.noBake||g.every(V=>V.transparent||V.isShaderMaterial))?(h.push(x),x.visible=!1):x.visible&&(d.set(x,x.material),x.material=Array.isArray(x.material)?g.map(f):f(x.material))});const E=new Uo(-c,c,c,-c,a,p),J=new Z(0,33,0);t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0,t.autoClear=!1,t.setClearColor(0,0),t.setRenderTarget(S),t.clear();const y=[],I=[];for(let x=0;x<r;x++){const g=(x+.5)/r*2-1,V=Math.sqrt(1-g**2),M=2.399963229728653*x,b=new Z(V*Math.sin(M),g,V*Math.cos(M));E.position.copy(J).addScaledVector(b,c+a),E.lookAt(J),E.updateMatrixWorld();const j=new te().multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),O=new te().set(.5/s,0,0,(x%s+.5)/s,0,.5/o,0,(Math.floor(x/s)+.5)/o,0,0,-.5,.5,0,0,0,1);y.push(O.multiply(j)),I.push(b),S.viewport.set(l*(x%s),l*Math.floor(x/s),l,l),t.setRenderTarget(S),t.render(e,E)}t.setRenderTarget(null),t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0;for(const[x,g]of d)x.material=g;for(const x of h)x.visible=!0;for(const x of k.values())x.dispose();const R=OR(n,S,y,s,o,c*2)+`
    uniform sampler2D skyVisibility;
    uniform float pondClock;
    // Secondary diffuse light returned from the pool and the far, sunlit
    // edge of the clearing. The volume's 2.75 m cells miss this thin layer.
    vec3 clearingBounce(vec3 p,vec3 n){
      float y=p.y-80.89;
      float radius=length(p.xz);
      if(y<-.64||y>47.||radius>64.)return vec3(0.);
      float v=(1.-smoothstep(35.,64.,radius))*(1.-smoothstep(4.,44.,y))*smoothstep(-.64,.28,y);
      vec3 rim=vec3(.133,.166,.179)*(.66+.24*n.y);
      float distance=abs(radius-24.5);
      float side=sign(24.5-radius);
      vec3 source=normalize(vec3(p.x*side,-.7*radius-y,p.z*side)+.01);
      float incidence=.21+.79*max(0.,dot(n,source));
      float light=incidence*(1.-smoothstep(0.,22.,distance))*(1.-smoothstep(.2,14.,y));
      float fan=sin(1.7*p.x+1.4*p.y+p.z+.55*pondClock)+sin(2.4*p.z-1.7*p.y-.76*pondClock);
      vec3 poolRay=vec3(-3.4,83.4,31.76)-p;
      float backlight=(.28+.72*max(0.,dot(n,normalize(poolRay))))*(1.-smoothstep(5.,17.,length(poolRay)));
      return v*(rim+vec3(.438,.391,.286)*backlight+vec3(.053,.237,.19)*light*(1.+.115*fan));
    }
    uniform mat4 skyProject[${r}];
    uniform vec3 skyVector[${r}];
    vec3 skyFill(vec3 P,vec3 N) {
      vec3 response=vec3(0.);
      float denom=0.;
      for(int i=0;i<${r};i++){
        vec3 L=skyVector[i];
        float cosine=dot(N,L);
        if(cosine<=0.)continue;
        vec3 point=(skyProject[i]*vec4(P,1.)).xyz;
        vec2 q=abs(point.xy*vec2(${s}.,${o}.)-vec2(float(i%${s}),float(i/${s}))-.5);
        float wall=max(q.x,q.y)>.499?0.:textureLod(skyVisibility,point.xy,0.).a;
        float separation=(wall-point.z)*${c*2}.;
        float bias=${(c*2/l).toFixed(5)} * (.68+(.92-cosine)*1.3);
        float unblocked=1.-smoothstep(bias,bias*1.78,separation);
        float sky=clamp(L.y*1.45+.45,0.,1.);
        vec3 skyRGB=mix(vec3(.73,.82,1.),vec3(.86,.96,1.16),sky);
        response+=mix(vec3(.059,.071,.094),skyRGB,unblocked)*cosine;
        denom+=cosine;
      }
      return response/max(denom,.001);
    }
  `,T=xd(n),q=$y(n);for(const x of m){const g=/Ashlar|limestone|Plinths|coping|paving|Bentwood|bronze|Lead \/|Hanging ivy|Oxidised|Seasoned oak|Dyed flax/.test(x.name),V=n.dustPattern&&n.mossFiber&&/Ward • (stone|cut|masonry|floor|cliff|pale)|Ashlar|limestone|Plinths|paving/.test(x.name),M=!!(V&&n.waterField),b=n.dustPattern&&/Ward • (stone|cut|masonry|floor|cliff|pale|bronze)|Ashlar|limestone|Plinths|paving|bronze|Lead \/|Oxidised|Seasoned oak|Worn gold|Night jade|Bentwood/.test(x.name),j=V&&x.normalMap&&x.roughnessMap?.userData.relief,O=b&&n.ormolu&&/bronze|Worn gold|Oxidised/.test(x.name),K=O?MR(/Worn gold/.test(x.name),/bronze/.test(x.name)):"",w=q&&(b||g||/Ancient roots|Herb garden|Wood fern|Windfall|Lichen|Ward • moss/.test(x.name)),N=x.onBeforeCompile,X=x.customProgramCacheKey();x.onBeforeCompile=function(D,st){N.call(this,D,st),D.uniforms.pondClock=n.time,D.uniforms.skyVisibility={value:S.texture},D.uniforms.scatterField={value:n.bounceVolume.texture},D.uniforms.giStrength=n.indirect,D.uniforms.skyProject={value:y},D.uniforms.skyVector={value:I},g&&Object.assign(D.uniforms,T),w&&Object.assign(D.uniforms,q),M&&Object.assign(D.uniforms,{riverFocus:{value:n.waterField},sunBeam:{value:n.sun}}),V&&(D.uniforms.mossFiber={value:n.mossFiber}),b&&(D.uniforms.dustPattern={value:n.dustPattern}),/rose glass|Ward • glass/.test(x.name)&&(D.uniforms.giltNoise={value:n.dustPattern}),O&&(D.uniforms.ormolu={value:n.ormolu}),D.fragmentShader=(O?`uniform sampler2D ormolu;
`:"")+(V?`uniform sampler2D mossFiber;
`:"")+(b?`uniform sampler2D dustPattern;
`:"")+R+(M?UR:"")+(w?tI:"")+(g?vI+`
`:"")+D.fragmentShader.replace("#include <lights_physical_fragment>",`
        vec3 worldP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 worldN=normalize((vec4(normal,0.)*viewMatrix).xyz);
        vec3 openSky=skyFill(worldP,worldN);
        ${b?WR:""}
        ${V?wR+QI:""}
        ${K}
        #include <lights_physical_fragment>
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=openSky;
        vec3 bounced=indirectAt(worldP,worldN);
        reflectedLight.indirectDiffuse+=material.diffuseColor*giStrength*
          (bounced*(1.416-.51*openSky.g)+clearingBounce(worldP,worldN)${M?"+returnWater(worldP,worldN,openSky.g)":""});
        ${g?"vec3 filterSun; reflectedLight.indirectDiffuse+=material.diffuseColor*lanternFill(worldP,worldN,filterSun); reflectedLight.directDiffuse*=filterSun; reflectedLight.directSpecular*=filterSun;":""}
        reflectedLight.indirectSpecular*=mix(vec3(.15),vec3(1.),openSky);
        ${V?"reflectedLight.indirectSpecular*=1.-.67*mirror;":""}
        ${w?"reflectedLight.indirectDiffuse+=nearbyLamps(worldP,worldN,diffuseColor.rgb,roughnessFactor,metalnessFactor);":""}
      `),j&&ny(D,j,n.compact),V&&(D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=mirror>.016?2.+mirror:1.;`))},x.customProgramCacheKey=()=>X+"/ambient"+r+(g?"room":"open")+(b?"dust":"")+(V?"moss":"")+(M?"caustic":"")+(j?"relief"+j:"")+(O?x.name:"")+(w?"cluster":""),x.needsUpdate=!0}n.lightField=S,console.log("Sky atlas: "+r+" directions, "+m.size+" materials ("+Math.round(performance.now()-u)+" ms)")}const Nd=Object.assign({"./life.js":()=>Promise.resolve().then(()=>dI),"./ramparts.js":()=>Promise.resolve().then(()=>h2),"./towers.js":()=>Promise.resolve().then(()=>hq),"./tree.js":()=>Promise.resolve().then(()=>Rq),"./water.js":()=>Promise.resolve().then(()=>Cq)}),PR=document.querySelector("#film");document.querySelector("#slate");function oa(n,t){document.querySelector("#status").textContent=n,document.querySelector("progress").value=t}function QR(n,t){const e=new Map,i=new lS;async function A(s,o){const r=o==="Rough"&&ey[s],l=s+"-"+(r?"Surface":o)+".jpg",c=await i.loadAsync(window.AERO_FILES?.[l]||"/assets/"+l);return c.wrapS=c.wrapT=Fi,c.anisotropy=Math.min(o==="Rough"?4:t?8:12,n.capabilities.getMaxAnisotropy()),r&&(c.userData.relief=r),o==="Diffuse"&&(c.colorSpace=wn),c}return async function(o,r=1,l=1){e.has(o)||e.set(o,Promise.all(["Diffuse","nor_gl","Rough"].map(u=>A(o,u))));const[c,a,p]=(await e.get(o)).map(u=>{const S=u.clone();return S.repeat.set(r,l),S});return{map:c,normalMap:a,roughnessMap:p}}}function ZR(n){const i=new Float32Array(524288),A=new Z,s=new wt(.177,.354,.654),o=new wt(.388,.342,.289);for(let l=0;l<256;l++)for(let c=0;c<512;c++){const a=Math.PI*((l+.5)/256-.5),p=2*Math.PI*((c+.5)/512-.5);A.set(Math.cos(a)*Math.cos(p),Math.sin(a),Math.cos(a)*Math.sin(p));const u=Math.max(0,A.dot(n)),S=1-Math.abs(A.y),k=(l*512+c)*4,d=o.clone().lerp(s,Ue.smoothstep(A.y,-.28,.67));d.addScalar(S*S*.36);const f=Math.pow(u,95)*2.35+Math.pow(u,2700)*24;i[k]=d.r+f,i[k+1]=d.g+f*.742,i[k+2]=d.b+f*.449,i[k+3]=1}const r=new Xi(i,512,256,on,Wn);return r.mapping=hr,r.colorSpace=NA,r.needsUpdate=!0,r}function HR(n){function t(e,i,A,s,o){const r=new me(new nc(e,i,s-A,80),new tA({color:o}));r.position.y=(s+A)*.5,r.castShadow=r.receiveShadow=!0,n.add(r)}t(142,142,0,32,8878179),t(115,115,32,58,9011832),t(88,88,58,81,7301470),t(142,86,-16,0,5129014),t(86,13,-104,-16,4602153),t(74,74,81,113,15326666),t(61,95,120,167,2182188)}async function NR(){const n=window.AEROLITH||{width:1600,height:900,fps:24,samples:1,shutter:0,quality:"live",seed:147},t=n.quality==="live",e=new _h({canvas:PR,alpha:!1,powerPreference:"high-performance",antialias:!1,preserveDrawingBuffer:!1});e.setSize(n.width,n.height,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Oa,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=e.getContext(),A=i.getExtension("WEBGL_debug_renderer_info");console.log("WebGL: "+(A?i.getParameter(A.UNMASKED_RENDERER_WEBGL):"WebGL 2")),e.debug.onShaderError=(q,x,g,V)=>{const M=[q.getProgramInfoLog(x),q.getShaderInfoLog(g),q.getShaderInfoLog(V)].filter(Boolean).join(`
`);throw window.aeroError=M,new Error("Shader link: "+M)};const s=new Bn(45,n.width/n.height,.45,2700);PS(s,0);const o=new Xp,r=new Z(.866,.477,.152).normalize(),l=new Eh(new wt(1,.769,.496),11.85);l.castShadow=!0;const c=new Z(0,34,0);l.target.position.copy(c),l.position.copy(r).multiplyScalar(390).add(c);const a=t&&(matchMedia("(pointer: coarse)").matches||e.capabilities.maxTextureSize<8192),p=a?4096:8192;l.shadow.mapSize.set(p,p),Object.assign(l.shadow.camera,{left:-204,right:204,bottom:-196,top:196,near:85,far:735}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=a?.055:.031,l.shadow.bias=a?-48e-6:-26e-6,l.shadow.radius=a?1.32:1.92,o.add(l,l.target),o.add(new kh(new wt(.518,.718,1.04),new wt(.607,.536,.47),.501)),o.environment=ZR(r),o.environmentIntensity=.533;const u={scene:o,camera:s,renderer:e,light:l,sun:r,options:n,quality:n.quality,seed:n.seed,compact:a,tour:n.tour||"classic",tex:QR(e,t),time:{value:0},updates:[]},S=new lS,k=Promise.all(["ormolu.jpg","botany.webp","frieze.jpg","windfall.webp"].map(async q=>{const x=await S.loadAsync(window.AERO_FILES?.[q]||"/assets/"+q);return x.wrapS=x.wrapT=kr,x.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),x.colorSpace=wn,x})),d=n.only?.split(",");d?.includes("block")&&HR(o),oa("绘制云海",13);const f=tR(u),[h,m,E,J]=await k;Object.assign(u,{ormolu:h,botany:m,frieze:E,windfall:J});const y=["ramparts","towers","tree","water","life"].filter(q=>!d||d.includes(q));let I=0;await Promise.all(y.map(async q=>{const x="./"+q+".js";if(!Nd[x]){console.log("No module: "+x);return}const g=await Nd[x](),V=performance.now(),M=g["build"+q[0].toUpperCase()+q.slice(1)],b=await M(u);typeof b=="function"&&u.updates.push(b),console.log("Geometry "+q+" ready after "+Math.round(performance.now()-V)+"ms"),oa("构筑城墙与庭院",16+Math.round(++I/y.length*63))})),d||lR(u),u.grove&&u.wards&&VR(u),u.botanicalAnchors&&u.wards&&SR(u);const R=await f;y.includes("water")&&await oR(u,R.uniforms),oa("计算日照与反弹光",84),KR(u),oa("生成水面倒影",94),e.shadowMap.needsUpdate=!0;const T=new Uint8Array(n.width*n.height*4);window.getFrame=async(q,x)=>{R.draw(q),i.readPixels(0,0,n.width,n.height,i.RGBA,i.UNSIGNED_BYTE,T);const g=i.getError();if(g||i.isContextLost())throw Error("WebGL error "+g+" on frame "+x);return T},window.aeroReady="Ready. "+o.children.length+" objects.",!window.AEROLITH&&(await new Promise(q=>requestAnimationFrame(q)),wI(u,R))}NR().catch(n=>{console.error(n),window.aeroError=n.stack||String(n),oa("无法加载场景，请检查浏览器的 WebGL 2 和硬件加速。"+n.message,0)});const Qe=Math.PI,ne=2*Qe,{sin:yt,cos:Pt,sqrt:Bd,abs:Zn,pow:Pc,min:Qc,max:aA,atan2:vd,floor:mn}=Math,Zc=(n=0,t=0,e=0)=>new Z(n,t,e),De=(n,t,e)=>[yt(n)*t,e,Pt(n)*t],ra=(n,t,e,i)=>[t*Pt(n)+i*yt(n),e,i*Pt(n)-t*yt(n)],An=(n,t=0,e=0,i=0)=>[n[0]+t,n[1]+e,n[2]+i],ei=(n,t,e)=>n+(t-n)*e,Ld=(n,t,e)=>[ei(n[0],t[0],e),ei(n[1],t[1],e),ei(n[2],t[2],e)],Pi=(n,t)=>typeof n=="number"?n*t:[n[0]*t,n[1]*t,n[2]*t],ls=n=>vd(yt(n),Pt(n)),_S=n=>aA(0,Qc(1,n)),Qi=n=>_S(n)**2*(3-2*_S(n));function $S(n){let t=n|0;return(e=0,i=1)=>(t^=t<<13,t^=t>>>17,t^=t<<5,ei(e,i,(t>>>0)/4294967296))}function BR(){const t=$S(19203),e=new Uint8Array(512*512*4),i=new Float32Array(512*512);for(let o=0;o<i.length;o++)i[o]=t();function A(o,r,l,c){const a=o*l/512,p=r*l/512,u=mn(a),S=mn(p),k=Qi(a-u),d=Qi(p-S),f=u&l-1,h=u+1&l-1,m=(S&l-1)*512+c,E=(S+1&l-1)*512+c;return ei(ei(i[m+f],i[m+h],k),ei(i[E+f],i[E+h],k),d)}for(let o=0,r=0;o<512;o++)for(let l=0;l<512;l++,r+=4){for(let c=0;c<3;c++){let a=0;for(let p=4,u=.36;p<=256;p*=2,u*=.71)a+=u*(A(l,o,p,29371*c)-.5);e[r+c]=255*_S(a*1.48+.5)}e[r+3]=255}const s=new Xi(e,512,512,on);return s.wrapS=s.wrapT=Fi,s.magFilter=In,s.minFilter=hu,s.generateMipmaps=!0,s.needsUpdate=!0,s}function vR(n,t,e){n.onBeforeCompile=i=>{i.uniforms.uWeatherWard={value:t},i.uniforms.uLichenWard={value:e};const A=`varying vec3 wardW; varying vec3 wardN;
`;i.vertexShader=A+i.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      #ifdef USE_INSTANCING
        vec2 wardOffset=fract(instanceMatrix[0].xz*vec2(15.32,11.26));
        vMapUv+=wardOffset;
        vNormalMapUv+=wardOffset;
        vRoughnessMapUv+=wardOffset;
      #endif
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 wardP=vec4(transformed,1.);
      wardN=normal;
      #ifdef USE_INSTANCING
        wardP=instanceMatrix*wardP;
        wardN=mat3(instanceMatrix)*wardN;
      #endif
      wardW=(modelMatrix*wardP).xyz;
      wardN=normalize(mat3(modelMatrix)*wardN);
    `),i.fragmentShader=`uniform sampler2D uWeatherWard; uniform sampler2D uLichenWard;
`+A+i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 projectionN=abs(wardN);
      projectionN*=projectionN;
      projectionN*=projectionN;
      projectionN/=max(.001,dot(projectionN,vec3(1.)));
      vec3 wardBase=texture2D(uWeatherWard,wardW.zy*.043).rgb*projectionN.x
                   +texture2D(uWeatherWard,wardW.xz*.043).rgb*projectionN.y
                   +texture2D(uWeatherWard,wardW.xy*.043).rgb*projectionN.z;
      vec3 wardFine=texture2D(uWeatherWard,wardW.zy*.197).rgb*projectionN.x
                   +texture2D(uWeatherWard,wardW.xz*.197).rgb*projectionN.y
                   +texture2D(uWeatherWard,wardW.xy*.197).rgb*projectionN.z;
      vec3 wardWash=texture2D(uWeatherWard,vec2(wardW.x*.218,wardW.z*.246)+wardW.y*.002+wardFine.rg*.014).rgb;
      float wardRain=smoothstep(.47,.81,wardWash.x*.81+wardBase.b*.29);
      float wardWet=.54*wardBase.r+.26*wardFine.g+.28*wardWash.g;
      float wardUp=clamp(wardN.y,0.,1.);
      // Damp vegetation descends from the three terrace rims in broken bands.
      float crownDist=min(abs(wardW.y-32.),min(abs(wardW.y-58.),abs(wardW.y-81.)));
      float garden=(1.-smoothstep(.3,6.7,crownDist))*smoothstep(.39,.66,wardBase.g*.61+wardWash.b*.44);
      float wardLichen=smoothstep(.562,.711,wardWet+wardUp*.105+garden*.229-.16*max(-wardN.y,0.));
      vec3 wardPlant=texture2D(uLichenWard,wardW.zy*.28).rgb*projectionN.x
                    +texture2D(uLichenWard,wardW.xz*.28).rgb*projectionN.y
                    +texture2D(uLichenWard,wardW.xy*.28).rgb*projectionN.z;
      diffuseColor.rgb *= ( .74+.48*wardBase.g+.16*(wardFine.b-.5) )
                        * mix(vec3(1.),vec3(.35,.40,.38),wardRain);
      diffuseColor.rgb *= mix(vec3(1.,1.,.97),vec3(.775,.778,.831),smoothstep(.37,.74,wardWet));
      diffuseColor.rgb = mix(diffuseColor.rgb, wardPlant*mix(vec3(.46,.62,.32),vec3(1.06,1.33,.69),wardFine.g), (.43+.23*garden)*wardLichen);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.95,1.07,.83),garden);
      // Lime, iron and blue shale are quarried in different wards.
      float course=sin(atan(wardW.x,wardW.z)*13.+floor(wardW.y/28.)*.61);
      diffuseColor.rgb*=mix(vec3(.901,.994,1.137),vec3(1.32,.999,.792),smoothstep(-.81,.8,course));
      float keelTint=1.-smoothstep(-26.,1.,wardW.y);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.59,.87,1.24),keelTint);
    `)},n.customProgramCacheKey=()=>"wardAge3"}async function LR({tex:n,time:t}){const e=["stone","cliff","brick","floor","moss","bark","grass","ivory"],i=Object.fromEntries(await Promise.all(e.map(async l=>[l,await n(l)]))),A=BR(),s={};function o(l,c,a,p,u,S=0,k={}){const d=new tA({name:"Ward • "+l,color:p,roughness:u,metalness:S,vertexColors:!0,shadowSide:ce,...a,...k});return d.userData.meters=c,s[l]=d,d}for(const[l,c,a,p,u]of[["stone",4.35,"stone",new wt(1.883,2.16,2.18),1.1],["cut",3.7,"stone",new wt(2.113,2.292,2.582),1.14],["masonry",3.5,"brick",new wt(1.34,1.56,1.74),1.15],["cliff",6.1,"cliff",new wt(.45,.84,1.62),1.93],["floor",3.2,"floor",new wt(1.12,1.26,1.37),1],["pale",3.4,"ivory",12169879,.85]]){const S=o(l,c,i[a],p,1);S.normalScale.setScalar(u),vR(S,A,i.moss.map)}o("moss",2.9,i.moss,8761189,1),o("grass",2.7,i.grass,9419906,1),o("bark",2.1,i.bark,new wt(1.11,1.23,1.27),1),o("bronze",1,{},9074274,.55,.62),o("shadow",1,{},988698,.86,.05),Ad(o("glass",1,{},16777215,.46,.047,{envMapIntensity:.23}),!0);const r=o("plants",1,{},16777215,.84,0,{side:ce});return r.onBeforeCompile=l=>{l.uniforms.wardT=t,l.uniforms.wardLeaves={value:A},l.vertexShader=`uniform float wardT;varying vec2 wardLeavesUV;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 pos=vec4(position,1.);
      #ifdef USE_INSTANCING
        pos=instanceMatrix*pos;
      #endif
      wardLeavesUV=vec2(pos.x+.62*pos.z,pos.y-.69*pos.z);
      float flutter=sin(dot(pos.xz,vec2(1.17,.88))+wardT*2.9+pos.y*1.6);
      float gust=sin(dot(pos.xz,vec2(.42,.17))+wardT*1.28+.4*flutter);
      transformed.xz+=uv.y*vec2(.035*gust,.018*flutter);
    `),l.fragmentShader=`varying vec2 wardLeavesUV;uniform sampler2D wardLeaves;
`+l.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 wardSelfShade=texture2D(wardLeaves,wardLeavesUV*.79).rgb;
      float wardTip=smoothstep(.31,.72,wardSelfShade.x*.61+wardSelfShade.z*.47);
      diffuseColor.rgb*=mix(vec3(.33,.37,.41),vec3(1.33,1.42,1.29),wardTip);
    `).replace("#include <opaque_fragment>",`
      outgoingLight+=diffuseColor.rgb*vec3(.11,.15,.068);
      #include <opaque_fragment>
    `)},r.defines={USE_UV:""},r.customProgramCacheKey=()=>"wardHerbs2",s}class DR{constructor(t){this.mat=t,this.scale=1/t.userData.meters,this.pos=[],this.uv=[],this.color=[],this.idx=[]}get count(){return this.pos.length/3}vert(t,e,i=0,A=0){const s=this.count;return this.pos.push(...t),this.uv.push(i*this.scale,A*this.scale),typeof e=="number"?this.color.push(e,e,e):this.color.push(...e),s}quad(t,e,i,A,s=1,o="xy",r=null){const l=this.count,c=o[0]==="x"?0:2,a=o[1]==="y"?1:2;this.vert(t,r?r[0]:s,t[c],t[a]),this.vert(e,r?r[1]:s,e[c],e[a]),this.vert(i,r?r[2]:s,i[c],i[a]),this.vert(A,r?r[3]:s,A[c],A[a]),this.idx.push(l,l+1,l+2,l,l+2,l+3)}triangle(t,e,i,A=1){const s=this.count;this.vert(t,A,t[0],t[1]),this.vert(e,A,e[0],e[1]),this.vert(i,A,i[0],i[1]),this.idx.push(s,s+1,s+2)}strip(t,e,i,A=!1){for(let s=0;s<i;s++){const o=t+s,r=e+s;A?this.idx.push(o,r,o+1,r,r+1,o+1):this.idx.push(o,o+1,r,r,o+1,r+1)}}transform(t,e){const i=this.pos;for(let A=3*t;A<i.length;A+=3){const s=e(i[A],i[A+1],i[A+2]);i[A]=s[0],i[A+1]=s[1],i[A+2]=s[2]}}box(t,e,i,A,s,o,r=1){const l=t-A/2,c=t+A/2,a=e-s/2,p=e+s/2,u=i+o/2,S=i-o/2;this.quad([l,a,u],[c,a,u],[c,p,u],[l,p,u],r),this.quad([c,a,S],[l,a,S],[l,p,S],[c,p,S],r),this.quad([c,a,u],[c,a,S],[c,p,S],[c,p,u],r,"zy"),this.quad([l,a,S],[l,a,u],[l,p,u],[l,p,S],r,"zy"),this.quad([l,p,u],[c,p,u],[c,p,S],[l,p,S],r,"xz"),this.quad([l,a,S],[c,a,S],[c,a,u],[l,a,u],r,"xz")}ring(t,e,i=0,A=ne,s=0,o=0){for(let r=1;r<t.length;r++){const[l,c,a=1]=t[r-1],[p,u,S=a]=t[r],k=this.count;for(const[d,f,h]of[[l,c,a],[p,u,S]])for(let m=0;m<=e;m++){const E=i+A*m/e,J=[s+yt(E)*d,f,o+Pt(E)*d];Zn(u-c)>.15*Zn(p-l)?this.vert(J,h,E*aA(l,p),f+Math.sign(u-c)*(d-l)*.21):this.vert(J,h,J[0],J[2])}this.strip(k,k+e+1,e)}}geometry(){const t=new Ee;return t.setAttribute("position",new Xt(this.pos,3)),t.setAttribute("uv",new Xt(this.uv,2)),t.setAttribute("color",new Xt(this.color,3)),t.setIndex(this.idx),t.computeVertexNormals(),t.computeBoundingSphere(),t}}class lA{constructor(t){this.batches=Object.keys(t).map(e=>this[e]=new DR(t[e]))}mark(){return this.batches.map(t=>t.count)}move(t,e=null){this.batches.forEach((i,A)=>i.transform(e?e[A]:0,t))}flush(t,e,i=null){if(!(i&&!i.length)){for(const A of this.batches)if(A.idx.length){const s=A.geometry(),o=A.mat,r=i?new _i(s,o,i.length):new me(s,o);i&&i.forEach(({matrix:l,col:c},a)=>{r.setMatrixAt(a,l),r.setColorAt(a,new wt(c,c,c))}),r.name=e+" | "+o.name,r.receiveShadow=r.castShadow=!0,t.add(r)}}}}function GA(n,t,e,i=1,A=0,s=1){const o=new te().makeRotationY(n+A);return o.scale(Zc(s,s,s)),o.setPosition(...De(n,t,e)),{matrix:o,col:i}}function aa(n,t,e,i,A,s=0,o=12){const r=(A*A-i*i)/(2*i),l=i+r+s,c=Math.acos(r/l),a=[[n-i-s,t]];for(let p=0;p<=o;p++){const u=c*p/o;a.push([n+r-l*Pt(u),e+l*yt(u)])}for(let p=o-1;p>=0;p--){const u=c*p/o;a.push([n-r+l*Pt(u),e+l*yt(u)])}return a.push([n+i+s,t]),a}function Dn(n,t,e,i=12){let A=null,s=0,o=0,r=0;for(const[l,c,a=1]of e){const p=aa(...t,l,i);if(A){const u=n.count,S=r+Math.hypot(c-s,l-o);for(const[k,d,f]of[[A,s,r],[p,c,S]]){let h=0;for(let m=0;m<k.length;m++){const[E,J]=k[m];m&&(h+=Math.hypot(E-k[m-1][0],J-k[m-1][1])),n.vert([E,J,d],a,f,h)}}n.strip(u,u+p.length,p.length-1),r=S}A=p,s=c,o=l}}function Zi(n,t,e,i=1,A=12){const s=aa(...t,0,A),o=n.count;for(const[r,l]of s)n.vert([r,l,e],i,(r-t[0])/(2*t[3]),(l-t[1])/(2*t[3]));for(let r=1;r<s.length-1;r++)n.idx.push(o,o+r+1,o+r)}function YR(n,t,e,i,A){const s=p=>p.map(([u,S])=>new Kt(u,S)),o=s(aa(...t)),r=e.map(p=>s(aa(...p,0,8))),l=ac.triangulateShape(o,r),c=[...o,...r.flat()],a=n.count;for(const{x:p,y:u}of c)n.vert([p,u,i],A,p,u);for(const[p,u,S]of l)n.idx.push(a+p,a+u,a+S)}function Hc(n,t,e,i,A,s,o=1){e>t&&A>i&&n.quad([t,i,s],[e,i,s],[e,A,s],[t,A,s],o)}function t1(n,t,e,i,A,s,o,r=1,l=12){const c=aa(...t,0,l);Hc(n,e,c[0][0],A,s,o,r),Hc(n,c.at(-1)[0],i,A,s,o,r),Hc(n,c[0][0],c.at(-1)[0],A,t[1],o,r);for(let a=1;a<c.length-2;a++){const[p,u]=c[a],[S,k]=c[a+1];n.quad([p,u,o],[S,k,o],[S,s,o],[p,s,o],r)}}function FR(n,t,e,i,A,s=1,o=20){const r=n.count;for(let l=0;l<o;l++){const c=ne*l/o;n.vert([t+Pt(c)*A,e+yt(c)*A,i],s,Pt(c)*A,yt(c)*A)}for(let l=1;l<o-1;l++)n.idx.push(r,r+l,r+l+1)}function la(n,t,e,i,A,s,o,r=1,l=28){const c=n.count;n.ring([[s,i-o,r],[s,i,r],[A,i,r],[A,i-o,r]],l),n.transform(c,(a,p,u)=>[t+a,e-u,p])}function Yo(n,t,e,i,A,s,o=1,r=9){n.ring([[1.58*s,e,.74*o],[1.6*s,e+s*.55,.95*o],[1.34*s,e+s*.82,o],[1.34*s,e+s*1.23,o],[s,e+s*1.42,.72*o],[s,A-s*1.7,o],[1.27*s,A-s*1.52,o],[1.29*s,A-s*1.2,o],[1.18*s,A-s*1.1,.8*o],[1.62*s,A-s*.38,.92*o],[1.62*s,A,o],[.01,A,o]],r,0,ne,t,i)}function zR(n,t,e,i,A,s,o,r,l=!1){const[c,,a,p,u]=t,S=(u*u-p*p)/(2*p),k=S+p;for(const d of[-1,1])for(let f=0;f<o;f++){let y=function(x,g,V){const M=Math.acos(S/(k+x))*g;return[c+d*((k+x)*Pt(M)-S),a+(k+x)*yt(M),V]};if(l&&(d<0&&f>o-4||d>0&&f===5))continue;const h=(f+.012)/o,m=(f+.988)/o,E=r(.76,1.08),J=r(-.032,.035)+(f===o-1?.1:0),I=(x,g)=>[y(e+x,h+x*.08,g),y(i-x,h+x*.08,g),y(i-x,m-x*.08,g),y(e+x,m-x*.08,g)],R=I(0,A),T=I(0,s-.055+J),q=I(.045,s+J);d<0&&(R.reverse(),T.reverse(),q.reverse()),n.quad(...q,E);for(let x=0;x<4;x++){const g=(x+1)%4;n.quad(T[x],T[g],q[g],q[x],E*.93),n.quad(R[x],R[g],T[g],T[x],E*.75)}}}function Dd(n,t,e,i,A,s=6){FR(n.glass,t,e,i,A,1,32),la(n.pale,t,e,i+.28,A*.92,A*1.12,.31,1,32),la(n.cut,t,e,i+.36,A*1.13,A*1.23,.24,1,32),la(n.bronze,t,e,i+.18,A*.21,A*.27,.17,1,16);for(let o=0;o<s;o++){const r=o*ne/s,l=.6*A,c=t+Pt(r)*l,a=e+yt(r)*l,p=l*yt(Qe/s);la(n.pale,c,a,i+.24,p*.84,p*1.055,.21,.87,12);const u=n.bronze.count;n.bronze.box(0,A*.6,i+.095,A*.048,A*.68,.1),n.bronze.transform(u,(S,k,d)=>[t+yt(r)*k+Pt(r)*S,e+Pt(r)*k-yt(r)*S,d])}}function XR(n,t,e,i,A,s,o=0){const r=[0,o,e,t,i];Dn(n.masonry,r,[[0,s,.27],[0,A,.78]]),Dn(n.cut,r,[[0,A-.14],[.08,A+.13,.76],[.18,A+.21,.93],[.32,A+.23,1.1],[.45,A+.11,.9],[.62,A+.13,.8],[.75,A,.72]]),Zi(n.shadow,r,s);for(let l=1;l<4;l++){const c=ei(A,s,l/4);Dn(n.cut,r,[[0,c-.24],[-.16,c-.12,.47],[-.16,c+.1,.56],[0,c+.22,.62]],8)}for(const l of[-1,1])Yo(n.cut,l*(t+.66),o,A+.05,e,.26,.9);n.floor.quad([-t,o,A],[t,o,A],[t,o,s],[-t,o,s],.45,"xz")}function _R(n,t,e,i){const A=n.mark(),{r:s,h:o,bay:r}=t,l=e==="sluice"||e==="entry",c=e==="breach",a=l?-.035:1.54,p=.344*r,u=p*1.73,S=o-4.62-u,k=[0,a,S,p,u],d=-2.05,{stone:f,cut:h,masonry:m,pale:E}=n;if(t1(f,k,-r/2,r/2,-.055,o-.55,0,1),Dn(m,k,[[0,c?-3.27:d,.64],[0,0,.79]]),l){const J=e==="sluice"?3.15:2.64,y=S*.51,I=J*1.36,R=[0,a,y,J,I],T=S+.005;t1(m,R,-p,p,a,T,d,.86),Zi(m,[0,S,S,p,u],d,.86),XR(n,J,y,I,d,d-15,a)}n.floor.quad([-p,a,.11],[p,a,.11],[p,a,d],[-p,a,d],.79,"xz"),Dn(h,k,[[0,-.28],[-.09,-.18,.72],[-.11,.03,.85],[-.04,.14,1.1],[.12,.18,1],[.26,.11,.98],[.38,.15,1],[.44,.26,.84],[.65,.26,.88],[.9,.14,.8],[1.02,.27,1],[1.15,.32,1.03],[1.26,.14,.97],[1.29,-.05,.87]]),Dn(h,k,[[0,-1.7],[-.13,-1.63,.67],[-.16,-1.43,.89],[0,-1.31,.65]],10),zR(h,k,.3,.97,.11,.39,11,i,c);for(const J of[-1,1]){const y=J*(p+.61);Yo(h,y,a,.23,S,.337,1),Yo(h,J*p,a,-.89,S,.21,.92,7),h.box(y,S-.22,.32,1.39,.27,.86,.95),h.box(y,S-.49,.31,1.21,.24,.74,.8),h.box(y,a+.42,.2,1.56,.9,1.24,.9)}if(c){const y=[0,S+u*.26,S+u*.46,.93,1.57];Zi(n.shadow,y,-2.63+.06,.81,8),Dn(h,y,[[0,-2.63-.43],[0,-2.63+.17,.82],[.21,-2.63+.21,.83],[.33,-2.63-.2,.65]],8);for(let R=-2;R<=2;R++){const T=R*p*.43,q=R===2?S-2.4:R===-2?S-5.1:i(.64,3.7),x=h.count;h.box(T,2.63+.5*q,-2.63+.73,.57,q,.77,.87),h.box(T,3.17,-2.63+.77,.82,.71,.97,.87);const g=i(-.065,.086);h.transform(x,(V,M,b)=>[V+(M-2.77)*g,M,b])}const I=[-p*.65,2.66,S-2.25,p*.24,p*.49];Zi(n.shadow,I,-2.63+.01,.74,9),Dn(m,I,[[0,-2.63],[0,-2.63+.47,.59],[.28,-2.63+.62,.83],[.48,-2.63-.19,.67]],9),Hc(m,-p,p,a,S,-2.63,.44),Zi(m,[0,S,S,p,u],-2.63,.52),n.floor.quad([-p,a,d],[p,a,d],[p,a,-3.2],[-p,a,-3.2],.7,"xz")}else if(l)Dd(n,0,S+u*.286,d+.02,p*.28,8);else{const J=e==="choir",y=[],I=J?2:3,R=p*(J?.89:.52),T=J?p*.392:p*.146,q=T*(J?1.74:1.96),x=J?a+2.4:S*.65;for(let g=0;g<I;g++){const V=(g-(I-1)/2)*R,M=J?S-.63:S+.4-(g%2?-.84:.1),b=[V,x,M,T,q];y.push(b),Zi(n.glass,b,d-.28,J?.81:.56,8),Zi(n.shadow,b,d-.71,.53,8),Dn(h,b,[[0,d-.72],[0,d+.23,.59],[.11,d+.38,.94],[.24,d+.36,.97],[.39,d-.015,.83]],8),h.box(V,x-.14,d-.31,T*2,.28,.84,.63),h.box(V,x-.139,d+.19,T*2+.88,.28,.71,.92),n.bronze.box(V,(M+x)/2,d-.16,.098,M-x,.18,.73);const j=J?4:1;for(let O=1;O<=j;O++)n.bronze.box(V,x+(M-x)*O/(j+1),d-.17,2*T,.091,.18,.67);if(J){for(const O of[-1,1]){const K=[V+O*T*.47,x+.04,M-.2,T*.4,q*.421];Dn(E,K,[[0,d+.08],[.03,d+.19,.73],[.12,d+.205,.78],[.16,d+.08,.65]],6)}la(E,V,M+q*.575,d+.23,T*.255,T*.33,.166,.78,16)}else{const O=[V,a+1.24,S*.36,.37,.74];Zi(n.shadow,O,d+.009,.7,5),Dn(h,O,[[0,d+.02],[.04,d+.23,.82],[.24,d+.22,.94],[.29,d,.62]],5),n.cut.box(V,a+1.11,d+.12,1.42,.26,.53,.85)}}if(YR(m,k,y,d,.79),J)Dd(n,0,S+u*.506,d+.015,p*.212,6);else{const g=[0,S+u*.4,S+u*.51,p*.113,p*.207];Zi(n.shadow,g,d+.025,.96,6),Dn(h,g,[[0,d+.02],[.05,d+.21,.64],[.26,d+.18,.92],[.35,d-.01,.79]],6)}}if(!l){const J=[[1.86,1.19,.18,.72],[2.6,.28,.39,.95],[2.87,.27,.26,.9]];for(const[y,I,R,T]of J)h.box(0,y,-1+R/2,p*2+.04,I,2+R,T);h.box(0,.78,.18,r,1.65,.78,.76),h.box(0,1.53,.31,r,.2,.78,.85)}n.move((J,y,I)=>{if(c){const R=Qi((y-S)/(o-S))*Qi((p-Zn(J+.71))/p);y-=R*.82,I-=R*.67}return De(J/s,s+I,y)},A)}function $R(n,t){const{h:e,r:i}=t,A=n.cut,s=[[0,2.56,3.47,.71],[1.56,2.56,3.47,.91],[2.18,2.21,3.08,1.05],[2.41,2.21,3.08,1],[2.64,1.87,2.83,.77],[e*.36,1.87,2.83,1],[e*.36+.28,2.07,2.97,.94],[e*.36+.54,2.07,2.97,1],[e*.36+1.43,1.68,2.16,.98],[e*.74,1.68,2.16,1],[e*.74+.41,1.89,2.32,.85],[e*.74+.68,1.89,2.32,1.08],[e*.74+1.55,1.38,1.46,.93],[e-2,1.38,1.46,.88],[e-1.48,1.54,1.72,.66],[e-1.17,1.54,1.72,.78],[e-.88,1.32,.76,.93],[e-.55,1.3,.74,.92]];for(let r=1;r<s.length;r++){const[l,c,a,p]=s[r-1],[u,S,k,d]=s[r],f=[-c/2,l,a],h=[-S/2,u,k],m=[c/2,l,a],E=[S/2,u,k];A.quad(f,m,E,h,p,Zn(k-a)>.64?"xz":"xy",[p,p,d,d]),A.quad([-c/2,l,-.12],f,h,[-S/2,u,-.12],p,"zy"),A.quad(m,[c/2,l,-.12],[S/2,u,-.12],E,p,"zy")}for(const r of[-.61,.61])Yo(A,r,2.6,2.72,e*.36+.03,.177,.9,6);const o=[0,e*.36+2.1,e*.74-1.73,.412,.86];Zi(n.masonry,o,2.179,.45,6),Dn(A,o,[[0,2.16],[.02,2.33,.9],[.17,2.338,.96],[.225,2.16,.89]],6),A.box(0,e*.36+2.02,2.26,1.47,.21,.41,.84),n.move((r,l,c)=>De(r/i,i+c,l))}function t2(n,t){const{h:e,turret:i,tier:A}=t,s=n.cut,o=i/7.05,r=10,l=ne*i/r,c=A===0?-3.8:-.12,a=A===0?-2.55:.04,p=e-1.3,u=[[.01,c,.43],[i*.83,c,.58],[i*.89,c+.31,.66],[i+.42,a+.31,.64],[i+.43,1.33,.9],[i+.53,1.48,.78],[i+.53,1.71,1],[i+.07,2.23,.92],[i+.08,2.52,1],[i-.24,2.57,.8]];s.ring(u,48),n.masonry.ring([[i-.59,2.26,.47],[i-.59,p+.12,.54]],60);const S=3;for(let d=0;d<r;d++){const f=ne*d/r,h=n.mark();for(let E=0;E<S;E++){const J=ei(2.36,p,E/S),y=ei(2.36,p,(E+1)/S),I=y-J,R=E===S-1,T=J+I*(R?.16:.24),q=J+I*.626,x=(R?.528:.34)*o,g=x*1.86,V=[0,T,q,x,g],M=n.stone;if(t1(M,V,-l/2,l/2,J,y,0,.98,5),Dn(s,V,[[0,-.47,.53],[0,.018,.83],[.086,.13,.99],[.28,.13,1.14],[.346,-.02,.89]],5),Zi(R?n.glass:n.shadow,V,-.431,.73,5),s.box(0,T-.115,.047,2*x+.74,.23,.56,.96),R){n.bronze.box(0,(q+T)/2,-.21,.089,q-T,.12,.61);for(const b of[.36,.74])n.bronze.box(0,ei(T,q,b),-.219,x*2,.074,.132,.58)}}const m=l*.5;s.box(m,1.55+p*.44,.094,.74*o,p*.9,.78*o,.86),Yo(s,m,2.22,.39*o,p+.27,.25*o,.93,8),s.box(m,p-.13,.25,.94*o,.53,.93*o,.92),n.move((E,J,y)=>De(E/i+f,i+y,J),h)}for(let d=1;d<S;d++){const f=ei(2.36,p,d/S);s.ring([[i-.063,f-.18,.76],[i+.12,f-.1,.81],[i+.131,f+.069,1],[i-.04,f+.13,.94]],50)}const k=[[i-.31,p-.46,.69],[i+.14,p-.43,.72],[i+.19,p-.12,.85],[i+.42,p+.16,.97],[i+.47,p+.48,1.07],[i+.69,p+.75,.8],[i+.76,p+1.05,.78],[i+.85,p+1.15,.91],[i+.87,p+1.43,1.04],[i+.63,p+1.64,.91],[i+.62,p+2.43,.84],[i+.73,p+2.54,.95],[i+.74,p+2.79,1.02],[i+.52,p+2.95,.98],[.01,p+2.96,.78]];s.ring(k,50);for(let d=0;d<20;d++){const f=s.count;s.box(0,p-.12,i+.112,.49*o,.96,.88,.84),s.box(0,p+.28,i+.28,.6*o,.59,.93,.99),s.box(0,p+.68,i+.39,.69*o,.33,.98,.91),s.transform(f,(h,m,E)=>ra(ne*d/20,h,m,E))}}function e2(n,t,e,i){const{turret:A}=t,s=60,o=10,r=A*(i?.481:.264),l=(p,u)=>{const S=Pt(u*Qe/2),k=yt(u*Qe/2),d=(A+.7)*S+.013,f=.29*yt(p*3+1.2)+.17*Pt(p*7+2*u)+.13*yt(p*11-4*u);return De(p,d+.18*f*S,1.67+k*r+S*(f-.2)+.09*S*yt(p*19+u*13))},c=n.moss;for(let p=0;p<=o;p++){const u=c.count;for(let S=0;S<=s;S++){const k=ne*S/s,d=p/o,f=l(k,d),h=(A+.7)*(1-d);c.vert(f,(.93+.21*yt(k*3-d*6))*e(.84,1.17),h*yt(k),h*Pt(k))}p&&c.strip(u-s-1,u,s)}const a=18;for(let p=0;p<a;p++){const u=p*ne/a;if(!i&&e()<.32)continue;const S=1.66+e(.2,i?.98:.5),k=ne/a*e(.49,.81),d=n.cut.count;n.cut.ring([[A+.62,1.45,.77],[A+.61,S-.12,.96],[A+.48,S,.95],[A-.31,S,.91],[A-.36,1.46,.83]],3,u-k/2,k);for(const f of[u-k/2,u+k/2]){const h=[De(f,A-.34,1.45),De(f,A+.62,1.45),De(f,A+.55,S),De(f,A-.34,S)];f>u&&h.reverse(),n.cut.quad(...h,.92,"zy")}if(S>2){const f=e(-.18,.18);n.cut.transform(d,(h,m,E)=>[h,m+f*(h*Pt(u)-E*yt(u)),E])}}for(let p=0;p<620;p++){const u=e(0,ne),S=Pc(e(),1.6)*.93,k=l(u,S);Bc(n.plants,An(k,0,-.045,0),e(.17,.61),e,5)}for(let p=0;p<8;p++){const u=e(0,ne),S=e(.21,.81);e1(n,An(l(u,S),0,-.16,0),e(.36,.9),e,4)}return l}const WA=[{r:142,low:0,h:32,count:14,turret:7.05,offset:.141,scars:[[1,-1,1.12],[2,0,.89],[4,1,.75],[6,-1,1.1],[8,1,1],[11,0,.82],[13,1,.74]]},{r:115,low:32,h:26,count:13,turret:6.15,offset:-.65,scars:[[2,1,1.23],[1,0,.72],[3,-1,.75],[4,0,.91],[6,-1,1.2],[7,1,.8],[10,1,1.05],[12,-1,.94]]},{r:88,low:58,h:23,count:12,turret:5.35,offset:0,scars:[[0,1,1.01],[1,1,.78],[2,-1,.9],[3,0,1.08],[5,-1,.86],[7,0,1.21],[10,1,.88]]}].map((n,t)=>{const e=ne/n.count,i=(e*n.r-2*(n.turret-.82))/3,A=n.scars.map(([s,o,r])=>({i:s,j:o,depth:r,a:n.offset+s*e+o*i/n.r}));return{...n,tier:t,angle:e,bay:i,top:n.low+n.h,scars:A}});function zs(n,t){let e=0;for(const i of n.scars){const A=Zn(ls(t-i.a))*n.r,s=n.bay*i.depth*.61;A<s&&(e=aA(e,i.depth*Qi((s-A)/(s*.75))))}return e}function n2(n,t,e,i,A){const{r:s,low:o,h:r,count:l,turret:c,angle:a,offset:p,tier:u,bay:S,top:k}=e,d=["Lower ward","Middle ward","Upper ward"][u],f={aisle:[],choir:[],breach:[],entry:[],sluice:[],spur:[],round:[],cap:[],tall:[]};for(let h=0;h<l;h++){const m=p+h*a;for(let J=-1;J<=1;J++){const I=e.scars.some(R=>R.i===h&&R.j===J&&R.depth>.82)?"breach":J?"aisle":h===0&&u===1?"sluice":h===0&&u===2?"entry":"choir";f[I].push(GA(m+J*S/s,0,o,i(.86,1.1)))}for(const J of[-1,1])f.spur.push(GA(m+J*.5*S/s,0,o,i(.8,1.02)));const E=m+a*.5;f.round.push(GA(E,s+1.5,o,i(.83,1.07))),(u!==0||![0,2,6,8,10,13].includes(h))&&f[h%3?"tall":"cap"].push(GA(E,s+1.5,k,i(.8,1.11),i(-Qe,Qe)))}for(const[h,m]of Object.entries(f)){if(!m.length)continue;const E=new lA(t);if(h==="spur")$R(E,e);else if(h==="round")t2(E,e);else if(h==="cap"||h==="tall"){const J=e2(E,e,i,h==="tall");for(const{matrix:y}of m)A.push({matrix:y,surface:J})}else _R(E,e,h,i);E.flush(n,d+" • "+h,m)}}function i2(n,t,e){const{r:i,top:A,low:s,tier:o}=t,r=t.count*36,l=o===0?0:t.offset+4.42/i,c=o===0?ne:ne-8.84/i;n.masonry.ring([[i-3.1,s-.12,.31],[i-3.1,A-.12,.31]],r,l,c);const a=[[i-.1,A-2.38,.72],[i+.14,A-2.14,.86],[i+.14,A-1.75,.84],[i+.38,A-1.54,.96],[i+.4,A-1.34,.91],[i+.85,A-.91,.88],[i+1.16,A-.87,.89],[i+1.17,A-.55,.95],[i+.92,A-.43,.91],[i+.93,A-.18,.96],[i+.77,A,1.04],[i-2.4,A,.82]];n.cut.ring(a,r),o<2&&n.floor.ring([[i-2.4,A,.89],[i-5.8,A,.99],[i-10.5,A,1.02],[i-20,A,1],[i-23.8,A,.82],[i-31,A,.68]],r);const p=o===0?-.65+.046:0,u=o===0?ne-.092:ne,S=[[i+.49,A-.025,.75],[i+.48,A+.73,.89],[i+.61,A+.78,.98],[i+.6,A+1.04,.93],[i+.45,A+1.14,.97],[i-.75,A+1.14,.83],[i-.91,A+1.03,.91],[i-.91,A+.76,.87],[i-.79,A+.71,.98],[i-.76,A-.015,.78]],k=n.stone.count;{const d=bn.filter(f=>f.level+1===o).map(f=>f.out);if(o===0&&d.push({angle:-.65,half:.046},...As.gates.map(f=>({angle:f,half:2.55/i}))),o===2&&d.push({angle:le.a,half:3.7/i}),o>0)for(const f of Qs)d.push({angle:o===2?f.spout:f.end,half:1.26/i});d.sort((f,h)=>f.angle-h.angle);for(let f=0;f<d.length;f++){const h=d[f],m=d[(f+1)%d.length],E=h.angle+h.half+.001,J=m.angle-m.half-.001+(f===d.length-1?ne:0);n.stone.ring(S,Math.ceil((J-E)*r/ne),E,J-E)}}n.stone.transform(k,(d,f,h)=>{const m=zs(t,vd(d,h));return[d,A+(f-A)*aA(.048,1-m*1.17),h]});for(const d of o===0?[p,p+u]:bn.filter(f=>f.level+1===o).flatMap(f=>[f.out.angle-f.out.half-.001,f.out.angle+f.out.half+.001])){const f=[De(d,i-.82,A),De(d,i+.5,A),De(d,i+.48,A+1.14),De(d,i-.82,A+1.14)];d>p&&f.reverse(),n.stone.quad(...f,.81,"zy")}for(let d=0;d<r;d++){const f=p+(d+.5)*u/r;if(zs(t,f)>.58)continue;const h=e(.62,1.08),m=n.cut.count;n.cut.box(0,A-1.75,i+.31,.44,h,.74,.83),n.cut.box(0,A-1.314,i+.45,.64,.38,.95,.96),n.cut.transform(m,(y,I,R)=>ra(f,y,I,R));const E=e(.89,.992)*u/r,J=A+e(1.2,1.31);if(!(zs(t,f)>.085||Zs(o,f,1.15)||Ec(o,f,1.02))&&(n.cut.ring([[i+.52,A+1.04,.87],[i+.51,J,.99],[i-.78,J,.99],[i-.79,A+1.04,.89]],1,f-E*.5,E),d%2===0&&e()<.28)){const y=n.cut.count;n.cut.box(0,A+1.32,i-.09,e(.56,1.18),e(.28,.69),1.13,.86),n.cut.transform(y,(I,R,T)=>ra(f,I,R,T))}}}function ni(n,t,e,i=1,A=6,s=0){const o=Zc(),r=Zc(),l=Zc();let c=0;for(let a=0;a<t.length;a++){const p=t[aA(a-1,0)],u=t[a],S=t[Qc(a+1,t.length-1)];a&&(c+=Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])),o.set(S[0]-p[0],S[1]-p[1],S[2]-p[2]).normalize(),a||r.set(Zn(o.x)<.79?1:0,Zn(o.x)<.79?0:1,0),l.crossVectors(o,r).normalize(),r.crossVectors(l,o).normalize();const k=n.count,d=typeof e=="number"?e:e[a];for(let f=0;f<=A;f++){const h=f*ne/A,m=d*(1+s*Pt(h*3+a*.78)+s*.58*yt(h*5-a*1.2)),E=m*Pt(h),J=m*yt(h),y=[u[0]+r.x*E+l.x*J,u[1]+r.y*E+l.y*J,u[2]+r.z*E+l.z*J];n.vert(y,i,h*(typeof e=="number"?e:e[0]),c)}a&&n.strip(k-A-1,k,A)}}function Nc(n,t,e,i,A,s=1,o=0){const r=A(-Qe,Qe),l=A(.025,.095)*e,c=s?10:6,a=[],p=[],u=A(-.17,.17);for(let S=0;S<=c;S++){const k=S/c,d=k*e;a.push(An(t,(u+o)*d+l*yt(k*6+r)*k,-d,.04*d*yt(r)+l*k*(yt(k*6.35+r*3)+.34*yt(k*16)))),p.push(i*Pc(1-.99*k,1.33)*A(.84,1.18))}if(ni(n,a,p,.73,s?6:4,.13),s)for(let S=1;S<=3;S++){const k=mn(A(1,c-2));Nc(n,a[k],e*A(.22,.61),p[k]*.47,A,s-1,A(-.32,.34))}}function ca(n,t,e=0){const i=Qe*.5*t,A=yt(i),s=Pt(i),o=yt(n*5+8*t)+.67*Pt(n*16-13*t)+.31*yt(n*34+11*t)+.18*Pt(n*89-29*t),r=.28*Pt(42*n)+.21*Pt(84*n),l=e+A*(o*.56+r+.21*yt(n*63+35*t)),c=-13.5-(87.6+l)*s;return De(n,(86.6+l)*A,c)}function A2(n,t){const A=n.cliff;for(let s=0;s<=76;s++){const o=A.count,r=.024+.976*s/76;for(let l=0;l<=504;l++){const c=ne*l/504,a=ca(c,r),p=(.85+.13*yt(21*c+r*8)+.16*yt(7*c+r*14)+.075*Pt(37*c-r*13))*t(.88,1.17),u=1-.52*Qi((r-.69)*3.22);A.vert(a,p*u,c*72,r*132)}s&&A.strip(o-504-1,o,504)}for(let s=0;s<42;s++){const o=s*ne/42,r=s%3===0,l=r?1.9:1.03,c=55,a=[[-1.02,-.43,.61],[-1.04,.29,.75],[-.72,.69,.97],[-.53,.7,.81],[-.36,.89,.92],[.36,.89,.99],[.53,.7,.84],[.72,.69,.94],[1.04,.29,.81],[1.02,-.43,.58]],p=n.masonry;for(let k=0;k<=c;k++){const d=p.count,f=.049+.938*k/c,h=.2+.8*Pc(f,.54),m=l*h/(86*yt(Qe*.5*f)),E=(.97+.12*yt(o*12+f*15))*(1-.49*Qi((f-.74)*4));for(const[J,y,I]of a){const R=ca(o+J*m,f,y*l*(.35+.65*f));p.vert(R,I*E,J*l,f*137)}k&&p.strip(d-a.length,d,a.length-1)}const u=[],S=[];for(let k=0;k<=40;k++){const d=.092+.845*k/40;u.push(ca(o,d,l*(.35+.65*d)*.95)),S.push(.12+.074*d)}r&&ni(n.bronze,u,S,.76,6)}for(const[s,o]of[[.157,.44],[.175,.22],[.555,.34],[.827,.63],[.853,.33]]){const r=[];for(let l=0;l<=504;l++)r.push(ca(ne*l/504,s,o*.25));ni(n.masonry,r,o,.95,8)}n.masonry.ring([[.01,-104,.83],[3.7,-103.87,.96],[5.04,-103.06,.84],[5.17,-102.44,.72],[7.38,-102.1,1.04],[7.63,-101.4,.81],[9.56,-101.2,1.04],[9.74,-100.37,.88],[8.7,-99.1,.83]],84),n.bronze.ring([[5.13,-102.72,.62],[5.45,-102.47,.91],[5.41,-102.27,.91],[5.01,-102.11,.75]],84),n.bronze.ring([[7.5,-101.66,.79],[7.78,-101.61,.88],[7.71,-101.28,.79]],84),n.stone.ring([[.01,-13.47,.45],[85.88,-13.48,.49],[88.6,-12.86,.55],[89.2,-11.95,.64],[92.5,-11.65,.75],[93.25,-9.6,.67],[95.8,-8.9,.61],[97,-6.75,.62],[137.25,-4.12,.79],[140.7,-3.87,.85],[141.4,-3.12,.89],[141.4,-2.18,.85],[142.18,-2.02,.83],[142.46,-1.55,1],[142.42,-1.18,.78],[141.91,-1.08,.77],[141.89,.07,.82]],504),n.masonry.ring([[83.5,-16.3,.44],[87.6,-15.6,.69],[88.34,-15.15,.74],[88.46,-12.83,.79],[88.03,-11.47,.61]],504),n.cut.ring([[131.7,-4.1,.7],[131.96,-6.2,.67],[133.7,-6.19,.91],[134.06,-3.8,.7]],336),n.cut.ring([[103.1,-5.9,.64],[104.11,-7.84,.91],[105.26,-7.84,.79],[105.25,-5.9,.56]],336);for(let s=0;s<168;s++){const o=n.cut.count,r=s*ne/168;n.cut.box(0,-3.17,141.1,.63,2.12,1.42,.73),n.cut.box(0,-3.92,140.4,.79,1.21,1.66,.85),n.cut.transform(o,(l,c,a)=>ra(r,l,c,a))}for(let s=0;s<156;s++){const o=ca(t(0,ne),t(.05,.96),-.28);Nc(n.bark,o,t(3.3,12.6),t(.12,.49),t,1)}for(let s=0;s<120;s++){const o=t(0,ne),r=t(106,140),l=De(o,r,-3.33-.067*(137-r));Nc(n.bark,l,t(3,20),t(.12,.51),t,1)}}function s2(n,t){const e=new lA(t),i=WA[0].offset+WA[0].angle*.5,A=Array.from({length:42},(a,p)=>GA(i+ne*p/42,0,0,.87+.11*Pt(p*17))),s=23,o=a=>{const p=a*1.32;return[0,-55+45*yt(p),74.5+67*(1-Pt(p))]},r=e.masonry,l=[[-2,-1.2,.56],[-2,-.72,.79],[-1.48,-.72,.72],[-1.48,.62,.85],[-1.93,.74,.92],[-1.95,1.09,.93],[1.95,1.09,.97],[1.93,.74,.86],[1.48,.62,.74],[1.48,-.72,.77],[2,-.72,.9],[2,-1.2,.84],[-2,-1.2,.73]];for(let a=0;a<=s;a++){const p=r.count,u=a/s,S=1.32*u,k=o(u);for(const[d,f,h]of l){const m=An(k,d*(1.4-u*.52),-f*2.41*yt(S),f*2.41*Pt(S));r.vert(m,h,d,u*79)}a&&r.strip(p-l.length,p,l.length-1)}for(let a=1;a<=5;a++){const p=.5+.099*a,u=o(p),S=-5.6+(u[2]-113)*.062;Yo(e.cut,0,u[1],u[2],S,1.11,.77,9),e.masonry.box(0,S-.62,u[2],4.68,2.46,5.43,.62),e.masonry.box(0,u[1]+1.6,u[2],3.73,1.18,4.14,.78)}const c=o(1);for(const a of[-1,1]){const p=[An(c,a*.88,.18,-.86),[a*1.22,-10.41,129.7],[a*1.62,-8.87,134.32],[a*1.64,-5.81,137.94],[a*1.46,-3.57,140.74]];ni(e.cut,p,[1.19,1.17,1.23,1.31,1.61],.93,7)}e.flush(n,"Keel • 42 flying ribs",A)}const Yd=[[.029,.067,.022],[.048,.096,.028],[.071,.121,.037],[.123,.152,.035],[.051,.116,.029],[.088,.123,.031]];function cs(n){return Yd[mn(n(0,Yd.length))]}function Bc(n,t,e,i,A=5){const s=cs(i);for(let o=0;o<A;o++){const r=i(0,ne),l=i(.1,.55)*e,c=e*i(.41,1.11),a=i(.03,.113)*e,p=t[0]+l*yt(r),u=t[2]+l*Pt(r),S=Pi(s,i(1,1.98)),k=n.count,d=Pi(S,.325);n.vert([p-a*Pt(r),t[1]-.05,u+a*yt(r)],d,0,0),n.vert([p+a*Pt(r),t[1]-.05,u-a*yt(r)],d,0,0),n.vert([p+yt(r)*c*.46,t[1]+c,u+Pt(r)*c*.46],S,0,c*2),n.idx.push(k,k+1,k+2)}}function Fo(n,t,e,i,A,s,o,r=!1){const l=yt(e),c=Pt(e),a=A*Pt(i),p=A*yt(i),u=n.count,S=(k,d,f,h)=>n.vert(An(t,d*l*a+k*s*c,d*p+f*A,d*c*a-k*s*l),Pi(o,h),0,d);S(0,0,0,.5),S(-1,.41,.16,.83),S(0,.46,.24,1),S(1,.39,.16,.9),S(0,1,-.14,1.3),n.idx.push(u,u+1,u+2,u,u+2,u+3,u+2,u+1,u+4,u+3,u+2,u+4),r&&(S(-1.28,.07,.075,1.01),S(1.28,.075,.09,.88),n.idx.push(u,u+5,u+1,u,u+3,u+6))}function vc(n,t,e,i,A,s=5){const l=i(-.29,.29);for(let c=0;c<=3;c++){const a=Qe*(c/3-.5),p=n.count;for(let u=0;u<=6;u++){const S=ne*u/6,k=e*Pt(a)*i(.31,.86);n.vert(An(t,yt(S)*k,yt(a)*e*.48+l*yt(S)*k,Pt(S)*k),Pi(A,i(.46,.81)*(.43+.47*c/3)),0,.2)}c&&n.strip(p-6-1,p,6)}for(let c=0;c<s+6;c++){const a=c*2.3999+i(-.44,.43),p=i(-.71,.97),u=e*Bd(1-p*p)*i(.29,.71),S=An(t,u*yt(a),p*e*.41+l*yt(a)*u,u*Pt(a)),k=e*i(.27,.77);Fo(n,S,a+i(-.77,.77),i(-.51,1.34),k,k*.36,Pi(A,i(.64,1.44)))}}function e1(n,t,e,i,A=6){const s=cs(i);for(let o=0;o<A;o++){const r=ne*o/A+i(-.35,.35),l=e*i(.41,.98),c=e*i(.26,.74),a=An(t,c*yt(r),l,c*Pt(r));ni(n.bark,[t,An(t,.43*c*yt(r),.65*l,.43*c*Pt(r)),a],[e*.089,e*.061,e*.02],.7,4),vc(n.plants,a,e*i(.42,.73),i,Pi(s,i(.74,1.37)),8)}}function o2(n,t,e){const i=e===0?4.68:e===1?3.71:5.41,A=[0,-.15,0],s=[t(-.25,.25),i*.32,t(-.21,.21)],o=[A,[.14,i*.163,-.09],s,An(s,-.24,i*.26,.21),[-.08,i*.76,.36]];ni(n.bark,o,[.34,.24,.21,.15,.047],1,7,.076);const r=cs(t),l=e===2?16:12;for(let c=0;c<l;c++){const a=c*2.3992,p=c/l,u=i*(.27+p*.44),S=(e===2?.93:2.29)*t(.55,1.17)*(1-.66*p),k=[.05,u,.04],d=An(k,yt(a)*S,i*t(.18,.31),Pt(a)*S);ni(n.bark,[k,An(k,yt(a)*S*.58,i*.065,Pt(a)*S*.58),d],[.142,.067,.024],.76,5);for(let f=0;f<3;f++){const h=a+f*2.094,m=(e===2?.59:1.02)*t(.47,.91)*(1-.36*p),E=An(d,.63*m*yt(h),m*t(-.42,.69),.63*m*Pt(h));vc(n.plants,E,m,t,Pi(r,t(.71,1.29)),18)}}}function r2(n,t,e){const A=cs(t),s=e===2?11:e===1?8:6;for(let o=0;o<s;o++){const r=(o-(s-1)/2)*.256,l=t(0,ne),c=t(-.18,.18),a=t(1.21,3.7)*(1+e*.83)*(.42+.57*Pt(r)),p=[],u=[];for(let k=0;k<=14;k++){const d=k/14,f=a*d;p.push([r+c*f+.21*yt(d*a*2+l),-.04-f,k===0?-.46:.14+.27*Pt(l+7*d)*yt(d*Qe)+.49*Qi((f-.68)*1.09)]),u.push(.064*(1-.93*d))}ni(n.bark,p,u,.67,4);const S=mn(a*6.3);for(let k=0;k<S;k++){const d=(k+t())/S,f=mn(d*14),h=Ld(p[f],p[f+1],d*14-f),m=(k%2?1:-1)*t(.55,1.81),E=t(.13,.36)*(1-.51*d);if(Fo(n.plants,h,m,t(-1.35,.14),E,E*.49,Pi(A,t(.72,1.67)),!0),k%3===0){const J=t(-.48,.48),y=E*.91;Fo(n.plants,h,J,t(-1.18,.22),y,y*.56,Pi(A,t(.61,1.49)))}}}}function zo(n,t){return t.tier===2&&Zn(ls(n-le.a))<.068||t.tier===0&&As.gates.some(e=>Zn(ls(n-e))<.033)||Zs(t.tier,n,1.84)||Ec(t.tier,n,1.84)?!0:t.tier===0?Zn(ls(n+.65))<.066:t.tier===2?Zn(ls(n))<.105:Zn(ls(n))<.056}function Fd(n,t,e=0){const i=(n-t.offset)/t.angle;return Zn(i-mn(i)-.5)*t.angle*t.r<t.turret+e}function a2(n,t,e){const{r:i,top:A,tier:s}=t,o=t.count*95,r=n.moss;for(let c=0;c<=o;c++){const a=r.count,p=ne*c/o,S=Ec(s,p,.63)||s===2&&Zn(ls(p-le.a))<.05||s===0&&As.gates.some(m=>Zn(ls(p-m))<.026)||Zs(s,p,1)?-2.65:zo(p,t)?-.46:-1.18*Qc(1,1.26*zs(t,p)),k=yt(17*p+s)+.74*yt(36*p+1.44)+.37*yt(91*p+2.51),d=A+1.28+k*.109+S+e(-.14,.21),f=.38+.21*k+e(-.11,.22),h=[[-.74,A+.89+S],[-.88,d-.18],[-.43,d+.117],[.19,d+.15],[.63,d+.012],[.7,A+.89-f+S],[.45,A+.82-f+S]];for(const[m,E]of h)r.vert(De(p,i+m,E),e(.81,1.26),p*i,E-A+.75-m);if(c&&r.strip(a-h.length,a,h.length-1),!(c===o||zo(p,t)||Fd(p,t)))for(let m=0;m<4;m++){const E=p+ne*m/(o*4);Bc(n.plants,De(E,i+e(-.64,.39),d-.01),e(.17,.43),e,5)}}if(s===2)return;const l=n.grass;for(let c=s===0?1:0;c<2;c++)for(let a=0;a<=o;a++){const p=l.count,u=ne*a/o,S=c?i-19.28:i-5.85,k=3.81+.63*yt(u*33+2.15*c)+e(-.36,.51),d=.21+.11*yt(14*u+1.67*c)+.093*Pt(41*u),f=zo(u,t)||UA(s,S,u,4.3);for(let h=0;h<=7;h++){const m=h/7,E=(m-.5)*2;let J=f?A-.27:A+yt(Qe*m)*(d+e(.04,.33))-.08;const y=S-E*k;Mn(s,yt(u)*y,Pt(u)*y,.91)&&(J=A-.29),s===1&&Ns.some(R=>jA(R,yt(u)*y,Pt(u)*y,.76))&&(J=A-.27);const I=De(u,y,J);l.vert(I,e(.83,1.14),I[0],I[2])}if(a&&l.strip(p-8,p,7,!0),!(f||a===o))for(let h=0;h<4;h++){const m=u+ne*h/(o*4),E=De(m,S+e(-k,k),A+.04);Mn(s,E[0],E[2],.44)||s===1&&Ns.some(J=>jA(J,E[0],E[2],.67))||Bc(n.plants,E,e(.27,.83),e,4)}}}function zd(n,t,e){const i=yt(n)*t,A=Pt(n)*t;return!Ns.some(s=>(i-s.x)**2+(A-s.z)**2<(s.r+e)**2||jA(s,i,A,e))}function l2(n,t,e){const i=[[],[],[]],A=[[],[],[]],s=[[],[],[]];for(const o of WA){const{r,top:l,tier:c,turret:a}=o;for(let p=0;p<mn(ne*r/3.5);p++){const u=e(0,ne);if(zo(u,o)||Fd(u,o,1.28)||zs(o,u)>.05)continue;const S=e()<.22?2:e()<.54?1:0;i[S].push(GA(u,r+.66,l+1.31,e(.86,1.55),0,e(.95,1.66)))}for(let p=0;p<o.count;p++){const u=o.offset+(p+.5)*o.angle,S=De(u,r+1.5,l);for(let k=0;k<6;k++){const d=u+e(-1.68,1.68),f=S[0]+yt(d)*(a+.76),h=S[2]+Pt(d)*(a+.76),m=mn(e(0,3)),E=GA(d,0,0,e(.74,1.21),0,e(.61,1.17));E.matrix.setPosition(f,l+1.84,h),i[m].push(E)}}if(c!==2){for(let p=0;p<mn(ne*r/2.59);p++){const u=e(0,ne);if(zo(u,o))continue;const S=c===0?20.62:e()<.59?5.27:18.91;if(UA(c,r-S,u,3.82))continue;const k=mn(e(0,3)),d=r-S+e(-2.75,2.58),f=GA(u,d,l+.04,e(.73,1.24),e(0,ne),e(.38,1.32));(c!==1||zd(u,d,1.88)&&!Mn(c,yt(u)*d,Pt(u)*d,.97))&&A[k].push(f)}for(let p=0;p<34;p++){const u=e(0,ne);if(zo(u,o))continue;const S=c===0?20.2:e()<.51?6.3:18.2;if(UA(c,r-S,u,4.31))continue;const k=mn(e(0,3)),d=r-S+e(-2.2,2.1),f=GA(u,d,l+.05,e(.76,1.33),e(0,ne),e(.65,1.23));(c!==1||zd(u,d,2.84)&&!Mn(c,yt(u)*d,Pt(u)*d,1.71))&&s[k].push(f)}}}for(let o=0;o<3;o++){const r=new lA(t),l=new lA(t),c=new lA(t);r2(r,e,o),e1(l,[0,0,0],1,e,5+o),o2(c,e,o),r.flush(n,"Ivy • hanging garlands "+o,i[o]),l.flush(n,"Gardens • herbaceous clumps "+o,A[o]),c.flush(n,"Gardens • saplings "+o,s[o])}}function n1(n,t,e,i,A,s,o,r=1,l=.2){const c=n.count,a=e/2,p=i/2,u=A/2,S=[],k=[[-.69,-1],[.73,-1],[1,-.68],[1,.75],[.71,1],[-.79,1],[-1,.64],[-1,-.71]];for(const[h,m]of[[-p,.9],[-p*.72,1],[p*.68,.97],[p,.87]]){const E=k.map(([J,y])=>[J*m*a*o(.89,1.13),h*o(.79,1.21),y*m*u*o(.89,1.15)]);S.push(E)}for(let h=0;h<3;h++){const m=S[h],E=S[h+1];for(let J=0;J<8;J++){const y=(J+1)%8;n.quad(m[y],m[J],E[J],E[y],r*o(.81,1.02),J===0||J===4?"xy":"zy")}}for(let h=1;h<7;h++){const m=S[3],E=S[0],J=n.count;for(const y of[m[0],m[h+1],m[h],E[0],E[h],E[h+1]])n.vert(y,r,y[0],y[2]);n.idx.push(J,J+1,J+2,J+3,J+4,J+5)}const d=o(-l,l),f=o(-l,l);n.transform(c,(h,m,E)=>{const J=h*Pt(d)+m*yt(d),y=m*Pt(d)-h*yt(d),I=ra(s,J,y*Pt(f)-E*yt(f),E*Pt(f)+y*yt(f));return An(t,...I)})}function Xd(n,t,e,i,A,s=1){const o=aA(6,mn(i/.5)),r=t(0,ne),l=[],c=[],a=t(-.26,.26);for(let S=0;S<=o;S++){const k=S/o,d=yt(k*Qe);l.push(An(e,k*i*a+A*(.37*yt(2*Qe*k+r)*d+.17*yt(16*k)*k),-i*k,A*(.43*yt(Qe*k)+.21*yt(12*k)*d)+k*t(-.165,.19))),c.push(.039*s*(1-.92*k))}ni(n.bark,l,c,.67,4);const p=mn(i*6.7),u=cs(t);for(let S=0;S<p;S++){const k=(S+t())/p,d=mn(k*o),f=Ld(l[d],l[d+1],k*o-d),h=(S%2?1:-1)*t(.6,1.78),m=t(.13,.32)*(.99-.37*k)*Bd(s);Fo(n.plants,f,h,t(-1.19,-.05),m,m*.51,Pi(u,t(.74,1.65)),!0),t()>.48&&Fo(n.plants,f,h*.18,t(-1.32,.12),m,m*.43,Pi(u,t(.56,1.27)))}}function c2(n,t,e,i){const{depth:A,a:s}=e,{top:o,r,h:l,bay:c}=t,a=n.mark(),p=A*c*.47;for(let u=0;u<28;u++){const S=i(-p,p),k=zs(t,s+S/r),d=[S,1.02*aA(.06,1-1.18*k),i(-1.43,.28)],f=i(.31,1.61);n1(i()<.27?n.moss:n.cut,d,f,f*i(.31,.69),f*i(.46,.86),i(-1.24,1.11),i,i(.7,.96),.58),Bc(n.plants,d,.66,i,8)}if(t.tier<2)for(let u=0;u<19;u++){const S=[i(-p*1.5,p*1.5),.09,i(-6.91,-1.99)],k=i(.31,1.26),d=s+S[0]/r;Mn(t.tier,yt(d)*(r+S[2]),Pt(d)*(r+S[2]),.71)&&(S[2]=-1.692),n1(u%2?n.masonry:n.moss,S,k,k*i(.41,.73),k*.81,i(-Qe,Qe),i,.85,.53)}if(A>.82){const u=l*.91*Qc(1,A);for(let S=0;S<7;S++){const k=[],d=[],h=(S-3)/3,m=i(-1.09,.73),E=u*i(.61,1.06),J=i(-Qe,Qe),y=i(.37,.82);for(let I=0;I<=23;I++){const R=I/23,T=E*R,q=Qi((T-3)/4),x=aA(0,T-1.5),g=m+(h*p*.6-m)*Qi(R*2.6)+.56*yt(R*9+J)+.26*Pt(R*17+J),V=ei(1.73,-1.91,q)+.43*yt(J+x*.71)+.59*yt(R*Qe)-3.68*(1-Qi(R*7.4));k.push([g,.84-T,V]),d.push(y*Pc(1.004-R,1.36)*i(.91,1.14))}ni(n.bark,k,d,i(.84,1.17),8,.18);for(let I=0;I<5;I++){const R=mn(i(3,17));Nc(n.bark,k[R],i(1.5,6.9),d[R]*.52,i,1,i(-.24,.24)),Xd(n,i,k[R],i(1.34,5.2),.71,1.14)}for(let I=0;I<7;I++){const R=mn(i(1,16)),T=k[R];vc(n.plants,T,i(.36,.89),i,cs(i),26)}}for(let S=0;S<13;S++){const k=[i(-c*.28,c*.28),-l+3.01,i(-1.61,-.08)],d=i(.31,1.25);n1(S%3?n.masonry:n.moss,k,d,d*.64,d*.87,i(-Qe,Qe),i,.81,.48)}}for(let u=0;u<19;u++){const S=i(-p,p),k=zs(t,s+S/r),d=[S,1.04*aA(.06,1-1.15*k)+i(-.13,.33),i(-.44,.22)];vc(n.plants,d,i(.29,.92),i,cs(i),30);const f=An(d,0,-.17,.42);Xd(n,i,f,i(1.82,9.17)*A,i(.49,1.33),i(.92,1.57))}n.move((u,S,k)=>De(s+u/r,r+k,o+S),a)}function p2(n,t,e){const i=new lA(t);for(const A of WA)for(const s of A.scars)c2(i,A,s,e);i.flush(n,"Rain breaches • rooted stone and fallen tracery")}async function S2(n){n.wards=WA;const t=await LR(n),e=new en,i=$S(21879+(n.seed||147));e.name="The three wards and the keel",n.bastionGardens=[];for(const A of WA)n2(e,t,A,i,n.bastionGardens);{const A=new lA(t);for(const s of WA)i2(A,s,i);A.flush(e,"Ambulatories")}{const A=new lA(t);A2(A,i),A.flush(e,"Keel • fluted hull, roots and pendant"),s2(e,t)}{const A=new lA(t);for(const o of WA)a2(A,o,i);A.flush(e,"Gardens • turf");const s=new lA(t);u2(s),s.flush(e,"Roots • bastion gardens"),l2(e,t,i),p2(e,t,i)}return n.scene.add(e),e}function u2(n){const t=$S(190343);for(const e of WA){const{top:i,angle:A,r:s,offset:o,count:r,turret:l,tier:c}=e;for(let a=0;a<r;a++){if(c===0&&[0,2,6,8,10,13].includes(a)||(a+c)%4===1)continue;const p=o+(a+.5)*A,u=De(p,s+1.5,i),S=(d,f,h)=>An(u,yt(d)*f,h,Pt(d)*f),k=t(.79,1.22);for(let d=0;d<8;d++){const f=p+t(-1.56,1.56),h=[],m=[],E=t(-.73,.73),J=k*t(6.8,e.h*.91),y=t(.35,.75);for(let R=0;R<=22;R++){const T=R/22,q=T*T,x=l+.46-(R<5?(5-R)**2*.24:0)+.19*Pt(13*T+d)+.12*yt(29*T),g=1.97+.56*aA(0,1-T*4)-q*J,V=S(f+E*(T-.1)+.066*yt(15*T+f),x,g);h.push(V),m.push((1-T*.935)*y*(1+.147*yt(T*16))),(R===4||R===7||R===9)&&e1(n,V,t(.35,1.28),t,4)}ni(n.bark,h,m,.93,8,.119);const I=h.slice(0,11).map((R,T)=>An(R,.13*yt(p),m[T]*.72,.13*Pt(p)));ni(n.moss,I,m.slice(0,11).map((R,T)=>R*(1.1-T*.074)),1.07,7,.15);for(let R=0;R<4;R++){const T=mn(t(6,17)),q=h[T],x=[],g=[],V=t(2.2,6.72);for(let M=0;M<=7;M++){const b=M/7,j=An(q,Pt(p)*yt(3*b+R)*b,-b*V,-yt(p)*yt(3*b+R)*b);if(x.push(j),g.push(.164*(1-.96*b)),M>0)for(const O of[-1,1])Fo(n.plants,j,f+O*1.04,t(-.91,.21),t(.16,.41),t(.09,.21),cs(t))}ni(n.bark,x,g,.79,5)}}}}}const h2=Object.freeze(Object.defineProperty({__proto__:null,buildRamparts:S2},Symbol.toStringTag,{value:"Module"})),{sin:Rn,cos:Hi,abs:pa,PI:Xs,hypot:_d}=Math;function d2(n,t,e,i,A,s){const o=(k,d,f)=>t(k*e,d*e,f*e),[r,l,c]=t(0,0,0),a=A(0,_),p=(k,d,f=1,h=8)=>At(k,r,c,d.map(([m,E])=>[l+m*e,E*e]),h,f,a,_+a,!1),u=(k,d,f,h,m=1)=>rt(k,o(...d),o(...f),h*e,h*e,m,5);p(n.dark,[[-.672,.196],[.04,.182],[.091,.156],[.096,.129],[.238,.108],[.266,.089],[.266,0]],.934),p(n.brass,[[.065,.166],[.081,.167],[.088,.134],[.104,.142],[.117,.127]],1.051),p(n.iron,[[.204,.083],[.306,.089],[.413,.047],[.766,.038],[.841,.073],[.939,.074]],1.46),p(n.gold,[[.26,.089],[.279,.108],[.298,.104],[.321,.081],[.352,.073]],.612),p(n.brass,[[.685,.054],[.747,.063],[.773,.056],[.831,.095],[.863,.11],[.884,.083],[.943,.111]],1.24),p(n.gold,[[.888,.091],[.897,.111],[.917,.114],[.921,.097]],.964);for(const k of[-1,1]){const d=h=>[k*(.037+.197*Rn(h*Xs)**1.21+.036*Rn(2*h*Xs)),.686+h*.985,.041*Rn(h*Xs*2)];for(let h=0;h<15;h++)u(h===5||h===10?n.gold:n.brass,d(h/15),d((h+1)/15),.016,1.439);for(const h of[-1,1]){const m=d(.4);u(n.brass,m,[.273*k,1.224,.079*h],.013),u(n.gold,[.273*k,1.224,.079*h],[.322*k,1.372,.091*h],.009)}const f=h=>[k*(.238-.081*Rn(4.85*h)*(1-.75*h)),1.39-.086*Hi(h*4.85)*(1-h*.75),0];for(let h=0;h<9;h++)u(n.brass,f(h/9),f((h+1)/9),.011,1.25)}p(n.brass,[[1.494,.012],[1.573,.089],[1.615,.061],[1.692,.034],[1.814,0]],1.239,6),p(n.gold,[[1.638,.057],[1.648,.063],[1.67,.044]],.85),p(n.prism,[[.935,0],[1.216,.125],[1.286,.094],[1.507,0]],1.35,7);for(let k=0;k<6;k++){const d=k*Xs/3,f=(h,m)=>[h*Hi(d),m,h*Rn(d)];u(n.gold,f(.01,.986),f(.13,1.216),.007),u(n.brass,f(.13,1.216),f(.009,1.484),.006)}p(n.aether,[[1.204,.132],[1.221,.131]],1.17);const S=o(0,1.221,0);s(...S,e*.86,i)}function Xo(n,t,e,i,A,s,o,r=34){const l=c=>{const a=Hi(c)*i,p=Rn(c)*i;return t(a*Hi(A)-p*Rn(s)*Rn(A),e+p*Hi(s),a*Rn(A)+p*Rn(s)*Hi(A))};for(let c=0;c<r;c++){const a=l(_*c/r),p=l(_*(c+1)/r);rt(c%6?n.brass:n.gold,a,p,o,o,1.16,5),c%9===0&&At(n.aether,a[0],a[2],[[a[1]-.048,0],[a[1],.036],[a[1]+.048,0]],5,.889)}}function k2(n,t,e,i,A){const[s,o,r]=t(0,0,0);At(n.dark,s,r,[[o-.435,.52],[o+.053,.486],[o+.117,.397],[o+.14,.386],[o+.173,0]],12,.71),At(n.trim,s,r,[[o+.099,.416],[o+.139,.458],[o+.182,.447],[o+.221,.316],[o+.524,.27],[o+.579,.394],[o+.625,.404],[o+.644,0]],8,.92),At(n.gold,s,r,[[o+.538,.318],[o+.558,.368],[o+.568,.368]],8,.85);const l=1.16;if(Xo(n,t,l,.579,0,0,.023,36),Xo(n,t,l,.483,.92,1.34,.014,27),Xo(n,t,l,.376,-.74,-.479,.011,27),e%2===0)At(n.prism,s,r,[[o+.823,.001],[o+1.26,.155],[o+1.421,0]],6,.986),At(n.aether,s,r,[[o+1.216,.145],[o+1.236,.15]],6,1.36);else{At(n.copper,s,r,Array.from({length:13},(c,a)=>[o+l-.221*Hi(Xs*a/12),.221*Rn(Xs*a/12)]),18,.913);for(let c=0;c<4;c++)Xo(n,t,l,.226,.34*c,1.535-.47*c,.008,18)}A(...t(0,1.23,0),.685,1);for(let c=0;c<5;c++){const a=c*_/5,p=t(.438*Rn(a),.13,.438*Hi(a));At(n.brass,p[0],p[2],[[p[1],.03],[p[1]+i(.12,.269),0]],5,1.46)}}function f2(n,t,e,i,A,s){const[o,r,l]=t(0,0,0),c=r+.243,a=34;At(n.dark,o,l,[[r-.437,e],[r+.05,e],[r+.115,e-.045],[r+.264,e-.037],[r+.272,e-.158],[r+.045,e-.164]],a,.79);for(let u=0;u<a;u++){const S=c+i(.047,.063);At(u%9===8?n.moss:n.trim,o,l,[[c-.073,e-.019],[S-.019,e+.006],[S,e-.016],[S,e-.163],[c-.083,e-.174]],2,i(.594,1.06),_*u/a,_*(u+.979)/a)}At(n.gold,o,l,[[c-.038,e+.003],[c-.023,e+.003]],a,.52),At(n.trim,o,l,[[r,.26],[r+.329,.298],[r+.36,.223],[r+.381,.221],[r+.69,.161],[r+.732,.226],[r+.811,.261],[r+.827,0]],10,1.084),At(n.brass,o,l,[[r+.719,.191],[r+.782,.275],[r+.814,.279],[r+.853,.167],[r+.857,0]],10,1.32);const p=1.391;for(let u=0;u<6;u++){const S=_*u/6,k=(d,f)=>t(d*Rn(S),f,d*Hi(S));rt(n.gold,k(.232,.766),k(.351,1.127),.044,.016,.962,6),rt(n.brass,k(.351,1.127),k(.082,1.689),.016,.007,1,6)}Xo(n,t,p,.437,0,.254,.019,36),Xo(n,t,p,.366,Xs/2,-.43,.013,27),At(n.prism,o,l,[[r+.974,0],[r+p,.154],[r+1.497,.136],[r+1.732,0]],6,1.344),At(n.aether,o,l,[[r+1.378,.157],[r+1.409,.168]],6,1.196),s.push({x:o,z:l,h:c,w:e-.152}),A(...t(0,p,0),1.21,0)}function J2(n,t,e,i){const A=new Ee;A.setAttribute("position",new Xt(e,3)),A.setAttribute("pulse",new Xt(i,3));const s=new be({transparent:!0,depthWrite:!1,blending:QA,uniforms:{clock:n.time,height:{value:720}},vertexShader:`
      attribute vec3 pulse;
      uniform float clock,height;
      varying float energy,kind;
      void main(){
        float u=sin(clock*1.28+pulse.y);
        vec4 p=modelViewMatrix*vec4(position,1.);
        p.y+=.017*u;
        p.xyz-=normalize(p.xyz)*pulse.x*.182;
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(height*pulse.x*projectionMatrix[1][1]*.553/max(.16,-p.z),1.,461.);
        kind=pulse.z;
        energy=(.891+.131*u)*(1.-smoothstep(76.,146.,-p.z));
      }`,fragmentShader:`
      varying float energy,kind;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float d=dot(q,q);
        float glint=.096*exp(-70.*min(abs(q.y),abs(q.x)))*exp(-d*17.);
        float v=.49*glint+.11*exp(-17.*d)+.319*exp(-d*74.)+1.794*exp(-194.*d);
        gl_FragColor=vec4(mix(vec3(.363,1.223,1.337),vec3(1.971,1.48,.679),kind),v*energy);
      }`}),o=new go(A,s);o.name="Crystal cores • moonlight and amber",o.renderOrder=5,o.userData.noBake=!0,o.onBeforeRender=r=>{s.uniforms.height.value=r.getRenderTarget()?.height||720},t.add(o)}function E2(n,t){const e=se(882100),i=[],A=[],s=(u,S,k,d,f)=>{i.push(u,S,k),A.push(d,e(0,_),f)},o=new en;o.name="The spring avenue • lamps, orreries and pools",t.flush();for(const u of Object.values(t))u.parent&&(u.parent=o);const r=n.fittings=[],l=n.ponds=[];let c=0,a=0;const p=(u,S,k,d,f,h,m=1)=>{const E=Ht(S,d,f),J=(I,R,T)=>E(I,k+R,T),y=(h===2?m:h===1?.506:.184*m)+.145;r.some(I=>I.level===u&&_d(S-I.x,d-I.z)<y+I.r+1.71)||(r.push({level:u,x:S,y:k,z:d,r:y,type:h}),h===0?d2(t,J,m,c++%5===4?1:0,e,s):h===1?k2(t,J,a++,e,s):f2(t,J,m,e,s,l))};for(const u of[-1,1]){for(const S of[78.43,72.583,65.64,59.67,52.55,46.49,41.297])p(2,u*3.967,81.087,S,.26*u,0,1.113);for(const S of[69.06,56.114,44.037])p(2,u*3.261,81.092,S,0,2,.952);for(const S of[62.55,49.56])p(2,u*3.549,81.092,S,.31*u,1)}for(const[u,S,k]of[[0,88,33.06],[1,70,58],[2,60,81]])for(let d=0;d<S;d++){const f=_*(d+.5)/S,h=u===2?77.928:u===1?97.283:ss(f)-.772,m=Rn(f)*h,E=Hi(f)*h;u===0&&(Hs(f)<3.4||pa(dn(f,-.65))<.063)||u===2&&(E>0&&pa(m)<10||Ko(m,E,2.5))||u>0&&(UA(u,h,f,2.05)||Zs(u,f,4.1)||Mn(u,m,E,1.03))||u===1&&pa(dn(f,-.57))<.14||n.halls.some(J=>J.level===u&&(_d(J.x-m,J.z-E)<J.r+3.48||jA(J,m,E,2.71)))||u===0&&d%23===4||p(u,m,k,E,f,u>0&&d%7===2?2:d%5===1?1:0,u>0&&d%7===2?1.431:e(1.027,1.256))}for(const{tier:u,a:S,b:k,r:d,y:f}of iA)for(let h=1;h<=4;h++){const m=S+(k-S)*h/5,E=d+1.334,J=E*Rn(m),y=E*Hi(m);n.halls.some(I=>I.level===u&&jA(I,J,y,1.33))||u===2&&pa(Rn(m*6))>.844||u===1&&pa(Rn((m+.65)*6.5))>.717||p(u,J,f,y,m,0,.858)}t.flush(),J2(n,o,i,A),n.scene.add(o),console.log("Civic gardens",c,"lamps,",a,"relics,",l.length,"fountains")}const{sin:_s,cos:Sa,abs:$d}=Math;function m2(n,t){const e=new en,i=se(731819);e.name="Water gardens",t.flush();for(const f of Object.values(t))f.parent&&(f.parent=e);const A=ge(4485944),s=ge(6918966),o=ge(4683338),r=[ge(15197652),ge(11909087),ge(14080458)],l=[0,0,0,1,1,1,1,0];let c=0,a=0,p=0;const u=(f,h,m,E,J,y,I)=>{const R=f(0,h,0),T=f(-E,h+J*.59+y,m*.47),q=f(E,h+J*.59+y,m*.47);t.foliage.face(R,T,f(0,h+J,m),q,I,l)},S=(f,h,m,E,J)=>{const y=r[J];for(let I=0;I<13;I++){const R=I*2.4,T=Ht(f,m,R),q=E*(1-I*.038);u(T,h,q,.244*E,E*(.463+.048*I),-.124*E,Dt(y,i(.87,1.1)))}At(t.aether,f,m,[[h,.007],[h+.697*E,.31*E],[h+.878*E,.001]],6,1.074),p++},k=(f,h,m,E,J)=>{const y=Ht(f,m,i(0,_)),I=y(0,h+.013,0),R=Dt(o,i(.71,1.39)),T=(q,x=1)=>y(E*_s(q*.498)*x,h+.017+.006*_s(q*2.17),E*Sa(q*.498)*x);for(let q=0;q<12;q+=2)t.foliage.face(I,T(q),T(q+1),T(q+2),Dt(R,i(.88,1.07)),l);J&&S(f,h+.026,m,E*.611,0),a++},d=(f,h,m,E,J)=>{const y=i(0,_);t.sprouts&&t.sprouts.ferns.push([f,h+.037,m,E*(J?1.11:1.46)]);for(let I=0;I<11;I++){const R=Ht(f,m,y+2.4*I),T=E*i(.029,.077);u(R,h,i(.23,.98)*E,T,i(.119,J?1.73:.618)*E,.23*E,Dt(I%2?A:s,i(.79,1.27)))}if(i()<.23){const I=h+1.07*E,R=Ht(f,m,y);t.foliage.face(R(-.008,h,0),R(-.004,I,0),R(.004,I,0),R(.008,h,0),A,l),S(f,I,m,E*.256,1+Math.floor(i(0,2)))}};for(const{a:f,b:h,r:m,y:E}of iA){const J=$d(f-h)*m;for(const y of[-1,1])for(let I=2.4;I<J-1.28;I+=i(.211,.715)){if($d(I-.47*J)<2.3||_s(I*1.744+m+y)+i(-1,1)<-.42)continue;const R=f+(h-f)*I/J,T=m+.808*y,q=T*_s(R),x=T*Sa(R),g=i(.094,.168),V=E+i(.293,.339);At(t.moss,q,x,[[E+.192,.407*g],[V-.068,g],[V-.015,g*.79],[V,.012]],7,i(.621,.99)),i()<.68&&d(q,V-.034,x,i(.094,.236),!1),c++}}for(let f=0;f<151;f++){const h=i(0,_);if(Hs(h)<6.4)continue;const m=f%3?1:-1;for(let E=0;E<10;E++){const J=h+i(-.018,.018),y=(m>0?ss(J):$r(J))+m*i(.18,1.53);E<4?d((y-m*.19)*_s(J),No-.081,(y-m*.19)*Sa(J),i(.26,.51),!0):k(y*_s(J),No,y*Sa(J),i(.096,.225),i()<.23)}}for(const{x:f,z:h,h:m,w:E}of n.ponds)for(const J of[0,2,3,5]){const y=_*J/6;for(let I=-1;I<=1;I++){const R=E*i(.683,.829),T=y+I*.192;k(f+R*_s(T),m,h+R*Sa(T),E*i(.072,.118),!I)}}t.flush(),n.scene.add(e),console.log("Water gardens",c,"moss cushions,",a,"lily pads,",p,"blooms")}const{sin:ps,cos:ua,min:i1,PI:y2}=Math,tk=[8280115,3297105,9990980,7232323,3496024,8414014].map(ge),Lc=ge(14534291),cA=[1.43,.945,.584],I2=[[[1.05,1.012,.956],[1.14,.98,.79]],[[.942,.998,1.075],[.714,.847,.83]],[[1.043,1.048,.994],[1.08,.951,.775]],[[1.116,.986,.85],[1.266,.928,.672]],[[1.045,1.005,.962],[.85,.911,.846]],[[1.103,1.036,.936],[1.279,.98,.728]]];function ek(n,t,e){const[i,A]=I2[(t.id*5+Math.floor(t.id/4))%6];n.shell.wash=e?i:null,n.trim.wash=e?i.map(s=>.68+.32*s):null,n.copper.wash=e?A:null,n.brass.wash=e?A.map(s=>.59+.41*s):null}function Se(n,t,e,i=0){const A=ps(i),s=ua(i);return(o,r,l)=>n(t+o*s+l*A,r,e-o*A+l*s)}function nk(n,t,e,i=1){const[A,,s]=t(0,0,0),r=[[0,.325],[.077,.34],[.303,.379],[.534,.389],[.763,.375],[.97,.34],[1.04,.324]].map(([l,c])=>[e+l*i,c*i]);At(n.oak,A,s,[...r,[e+i*1.04,.295*i],[e+i*1.015,.295*i],[e+i*1.015,0]],16,cA);for(const[l,c]of[[.045,.352],[.239,.387],[.76,.391],[.943,.36]])At(n.iron,A,s,[[e+i*l,i*(c-.018)],[e+i*(l+.012),i*c],[e+i*(l+.064),i*c],[e+i*(l+.073),i*(c-.019)]],16,1.32);for(let l=0;l<12;l++){const c=_*l/12;for(let a=1;a<r.length;a++){const p=u=>t(ps(c)*r[u][1],r[u][0],ua(c)*r[u][1]);rt(n.iron,p(a-1),p(a),.003*i,.004*i,.49,3)}}for(let l=-2;l<=2;l++){const c=.112*i*l,a=Math.sqrt(.085*i*i-c*c);rt(n.iron,t(-a,e+i*1.017,c),t(a,e+i*1.017,c),.004,.004,.51,3)}}function R2(n,t,e,i=1,A=!1){const s=(r,l,c)=>t(r*i,e+l*i,c*i),o=A?.52:.805;H(n.oak,s,0,.064,0,1.03,o-.084,.744,cA);for(const r of[-.389,.389]){for(let l=0;l<4;l++)H(n.oak,s,0,l*o/4,r,1.061,o/4-.009,.051,Dt(cA,.74+.31*ua(l*7.9+r)));for(const l of[-.456,.456])H(A?n.iron:n.oak,s,l,0,r*1.067,.087,o,.045,1.39);A?H(n.brass,s,0,o-.161,r*1.1,.092,.19,.044,1.52):rt(n.oak,s(-.44,.065,r*1.086),s(.44,o-.046,r*1.086),.049,.049,cA,4)}for(let r=0;r<6;r++)H(n.oak,s,0,o-.025,(r-2.5)*.135,1.09,.06,.129,Dt(cA,1.21+.28*ps(3*r)));if(A)for(const r of[-.456,.456])H(n.iron,s,r,o+.02,0,.086,.03,.821,1.5)}function A1(n,t,e,i){const[A,,s]=t(0,0,0),o=.7+.15*(i%4),r=[[0,.128],[.074,.152],[.283,.235],[.417,.197],[.491,.092],[.592,.09],[.608,.111],[.633,.108],[.641,.07],[.54,.064]];At(n.linen,A,s,r.map(([l,c])=>[e+l*o,c*o]),16,ge([10049083,6652288,12882016,7488825][i%4]));for(const l of[-1,1]){const c=a=>t(l*o*(.094+.132*ps(y2*a)),e+o*(.543-.183*a),0);for(let a=0;a<7;a++)rt(n.copper,c(a/7),c((a+1)/7),.017,.018,1.39,5)}At(n.brass,A,s,[[e+.264*o,.234*o],[e+.288*o,.239*o]],16,1.5)}function x2(n,t,e,i){if(i===4)nk(n,Se(t,-.55,0),e,.91),nk(n,Se(t,.21,.005),e,.77),A1(n,Se(t,.753,.027),e,1);else if(i===5){R2(n,Se(t,-.288,0),e,1.1,!0);for(let A=0;A<3;A++)A1(n,Se(t,.545+A*.132,.192-A*.228),e,A)}else if(i===6){for(const A of[-.917,.917])for(const s of[-.378,.378])H(n.oak,t,A,e,s,.084,A<0?.81:.56,.084,cA);H(n.oak,t,0,e+.189,0,1.87,.156,.85,cA),H(n.oak,t,-.91,e+.319,0,.075,.411,.787,cA),H(n.linen,t,0,e+.34,0,1.8,.117,.78,Lc,.978,0,.918),H(n.linen,t,-.676,e+.451,0,.369,.124,.578,Lc,.78,0,.88),H(n.linen,t,.297,e+.444,0,1.158,.052,.833,tk[1]),H(n.linen,t,.297,e+.168,-.413,1.158,.286,.045,tk[1]);for(const A of[-.207,-.149,.798])H(n.linen,t,A,e+.492,0,.024,.01,.84,Lc),H(n.linen,t,A,e+.173,-.437,.024,.323,.006,Lc)}else{for(const A of[-.76,.76])H(n.oak,t,A,e,0,.113,1.79,.45,cA);for(let A=0;A<3;A++){const s=e+A*.62+.075;H(n.oak,t,0,s,0,1.686,.069,.58,cA);for(let o=0;o<3;o++)A1(n,Se(t,(o-1)*.471,0),s+.069,(o+A)%3)}}}const q2=[4481580,5662256,7108145,8413478,10244908,3952944].map(ge);function T2(n,t){const e=se(6719+t.id*8121);let i=0;const{x:A,z:s,rot:o,r,bays:l,H:c}=t,a=(p,u,S)=>[A+(r+S)*ps(p),u,s+(r+S)*ua(p)];for(let p=1;p<l-1;p++){const u=t.rim?i1(t.rim[p],t.rim[(p+1)%l])-.34:c-.48;if(u<2.6||p%2===0&&p%3)continue;const S=i1(u,e(4.9,14.7)),k=o+_*(p+.5)/l;for(let d of[-1,1]){const f=e(0,5),h=(t.id+p)%4===1,m=Math.ceil(S/.21),E=y=>a(k+d*(.614+.124*ps(f+y*.72)+.07*ua(2.24*y))/r,y,.158+.084*ps(y*.9+f)+.295*(1-i1(y/3,1)));let J=E(.48);for(let y=1;y<=m;y++){const I=y/m,R=.48+(S-.48)*I,T=E(R);rt(n.bark,J,T,.035-.022*I,.034-.022*I,.66,3);for(let q=0;q<4;q++){const x=e(.058,.174),g=(q%2?1:-1)*e(.12,.43),V=k+(g+d*.637+.088*ps(f+R*.72))/r,M=e(.205,.443),b=R+e(-.128,.125),j=a(V,b,M),O=a(V+g*.41/r,b-x*1.29,M+x*.6),K=Dt(q2[h?2+y%3:[0,1,2,5][(y+q)%4]],e(.616,1.399));q===1&&n.sprouts&&y%2===0&&n.sprouts.vines.push([j[0],j[1]+t.datum,j[2],V,x*3.92]);const w=a(V-x*.86/r,b-x*.31,M+x*.13),N=a(V+x*.86/r,b-x*.36,M+x*.11),X=a(V+g*.18/r,b-x*.58,M+x*.62);n.foliage.tri(j,w,X,K,null,null,[.5,0,0,.35,.5,.71]),n.foliage.tri(w,O,X,K,null,null,[0,.35,.5,1,.5,.71]),n.foliage.tri(j,X,N,Dt(K,.77),null,null,[.5,0,.5,.71,1,.35]),n.foliage.tri(X,O,N,Dt(K,.77),null,null,[.5,.71,.5,1,1,.35]),(q===1||q===2)&&rt(n.bark,T,j,.011,.006,.79,3)}J=T}i++}}t.shoots=i}const s1=[4681787,4747580,5535552,8556612,6258224,3563065,7309101].map(ge),ik=[4352556,4545570,5273911,2839588,4616754,6980664].map(ge),g2=[14865836,14924882,11383511,12744526,15258820].map(ge),ha=Ht(0,0),_o=(n,t)=>t[Math.floor(n(0,t.length))];function Ak(n,t){const{position:e,scale:i}=n.parent;return[e.x+i.x*t[0],e.y+i.y*t[1],e.z+i.z*t[2]]}function $s(n,t,e,i,A,s,o,r){const l=Ct(e),c=vt(e),a=[t[0]+l*i,t[1]+A,t[2]+c*i],p=[t[0]+l*i*.42-s*c,t[1]+A*.45+.11*i,t[2]+c*i*.42+s*l],u=[t[0]+l*i*.49+s*c,t[1]+A*.53+.09*i,t[2]+c*i*.49-s*l];if(!r)n.face(t,p,a,u,o,[.5,0,0,.55,.5,1,1,.55]);else{const S=[t[0]+l*i*.54,t[1]+.59*A+.235*i,t[2]+c*i*.54];n.tri(t,p,S,o,null,null,[.5,0,0,.41,.5,.62]),n.tri(p,a,S,o,null,null,[0,.41,.5,1,.5,.62]),n.tri(a,u,S,o,null,null,[.5,1,1,.48,.5,.62]),n.tri(u,t,S,o,null,null,[1,.48,.5,0,.5,.62])}}function Dc(n,t,e,i,A,s,o,r=!1){n.sprouts&&e>.348&&n.sprouts.bushes.push([...Ak(n.crown,t),e*n.crown.parent.scale.x,i*n.crown.parent.scale.y]);const l=o?12:8,c=o?7:5,a=s(0,4),p=(S,k)=>{const d=Ct(k),f=vt(k),h=1+.163*Ct(5*S+a)*f+.093*vt(S*3-k*5)+.087*Ct(11*S+a-k*7)*f,m=Ct(S)*f,E=vt(S)*f;return{p:[t[0]+m*e*h,t[1]+d*i*h,t[2]+E*e*h],n:Sn([m,d*e/i,E]),y:d}};for(let S=0;S<(o?2:1);S++){let k;const d=gA(1,Math.round(e*_/1.132));for(let f=0;f<=c;f++){const h=[],m=pn(-1.565,1.565,f/c);for(let E=0;E<=l;E++){const J=p(E*_/l+S*1.183,m),y=S?.548:n.sprouts?.743:1;J.p=J.p.map((R,T)=>y*R+(1-y)*t[T]);const I=Dt(A,s(.427,.689)*(.746+.333*J.y)*(S?.667:1));if(h.push({...J,tint:I}),E&&f){const R=k[E-1],T=k[E],q=h[E-1],x=h[E],g=(E-1)/l*d,V=E/l*d,M=(f-1)/c*d*.56,b=f/c*d*.56;n.crown.face(R.p,T.p,x.p,q.p,1,[g,M,V,M,V,b,g,b],[R.n,T.n,x.n,q.n],[R.tint,T.tint,x.tint,q.tint])}}k=h}}const u=Math.round((o?274:64)*e*(e+i)*.73);for(let S=0;S<u;S++){const k=s(0,_),{p:d,y:f}=p(k,Math.asin(s(-.91,1))),h=s(.076,.174)*(o?.83:.921)*ze(1.24,e*.28+.611),m=s(.7,1.31),E=Dt(A,s(.528,1.227)*(.749+f*.411)),J=k+s(-1.31,1.31);if($s(n.foliage,d,J,h,h*(f*.73+s(-.51,.79)),h*.398,E,!1),o&&!r&&S%2===0&&$s(n.foliage,d,J+1.39,h*m,h*s(-.59,.41),h*.44,Dt(E,.81),!1),o&&e>.75&&!(S%103)){const y=[t[0]*.39+d[0]*.61,t[1]*.47+d[1]*.53-.161*e,t[2]*.448+d[2]*.552];rt(n.bark,t,y,.04*e,.021*e,.762,4),rt(n.bark,y,d,.021*e,.006*e,.83,4)}}}function o1(n,t,e,i,A,s,o=!1){if(!l1(n,t,i,1.27*A))return;const r=_o(s,s1),l=s(.7,1.248);Dc(n,[t,e+A*.26,i],A*.84,A*.76*l,r,s,o);for(let c=0;c<(o?6:3);c++){const a=s(0,_),p=A*s(.27,.64),u=s(.48,.84),S=Bt(t,i,A*u,a,e+A*s(.12,.76));Dc(n,S,p,p*s(.67,1.03),Dt(r,s(.69,1.38)),s,o,!0)}}function r1(n,t,e,i,A,s,o,r=null){if(!l1(n,t,e,A*1.24))return;const l=r||_o(s,s1),c=i*s(.026,.039),a=[t,-.066,e],p=[t+s(-.3,.3),i*.28,e+s(-.43,.43)],u=[t+s(-.68,.68),i*.553,e+s(-.46,.42)];rt(n.bark,a,p,c*1.35,c*.92,1,9),rt(n.bark,p,u,c*.934,c*.64,1,8);const S=o?12:8;for(let k=0;k<S;k++){const d=k*2.39996+s(-.281,.284),f=(k+.4)/S,h=A*(1-f)*s(.71,1.065),m=f>.48?u:p,E=Bt(t,e,h,d,i*(.489+f*.413)+s(-.3,.428)),J=Bt(t,e,h*.57,d+s(-.396,.38),m[1]+.398*(E[1]-m[1]));rt(n.bark,m,J,.46*c,.266*c,1,6),rt(n.bark,J,E,.269*c,.093*c,1,5);for(let y=0;y<3;y++){const I=s(.205,.42)*A,R=Bt(E[0],E[2],y===0?0:I*.791,d+s(-2.68,2.83),E[1]+(y===0?.051:.39)*I);y&&rt(n.bark,E,R,.096*c,.027*c,1,4),Dc(n,R,I,I*s(.75,1.218),Dt(l,s(.74,1.24)),s,o)}}}function Yn(n,t,e,i,A,s,o,r,l){const{x:c,z:a,r:p}=t,u=Math.ceil(s*(l?7.5:4.518)),S=_o(r,ik);for(let k=0;k<u;k++){const d=r(0,_),f=r(-.5,.5)*s,h=e+f/p,m=A*r(.48,1.16)*(1-.717*cn(2*f/s)),E=r(-.38,.36),J=Dt(S,r(.63,1.29)),y=Math.ceil(m/(l?.099:.157));let I;for(let R=0;R<=y;R++){const T=R/y,q=m*T,x=h+(Ct(q*3.63+d)*.064+E*T+.173*Ct(T*5.7+d))/p,g=p+o*(1-.478*ze(1,q*.462))+.071*vt(d+q*3.21),V=Bt(c,a,g,x,i-q);n.sprouts&&R%3===0&&n.sprouts.vines.push([...Ak(n.foliage,V),x,(.586-.224*T)*n.foliage.parent.scale.y]),I&&(k%3===0||l)&&rt(n.bark,I,V,.018*(1-.71*T),.018*(1-.714*T),.612,3);const M=r(.116,.284)*(1-.421*T)*(l?1:1.25),b=x+(R%2?-1:1)*r(.348,1.79),j=Dt(J,r(.61,1.5));$s(n.foliage,V,b,M,-M*r(.087,1.13),M*.561,j,l),R%2===0&&$s(n.foliage,V,b-1.968,M*.74,-M*r(-.34,.884),M*.49,Dt(j,.75),!1),I=V}}for(let k=0;k<s*1.8;k++){const d=r(-s/2,s/2),f=Bt(c,a,p+o-.09,e+d/p,i+r(-.366,.156)),h=r(.211,.507);Dc(n,f,h,h*r(.61,.937),Dt(S,r(.62,1.07)),r,l,!0)}}function V2(n,t,e,i){for(const A of t){const{hero:s,rot:o,H:r,r:l,bays:c,satellite:a}=A,p=s?7:a?2:4;for(let k=0;k<p;k++){const d=s&&k<5?o+e(-1.601,1.624):e(0,_),f=s&&i;Yn(n,A,d,r-.376,e(2.1,s?8:5.1),e(1.36,4.314),.602,e,f)}const u=r>=26.9?5:r>=21?4:r>=15?3:2,S=(r-(a?3.038:3.892)-.592)/(u-1);for(let k=0;k<c;k++){const d=o+_*k/c;if(!a&&k%4===0&&Yn(n,A,d,.592+S+1.618,e(1.377,k===0?2.24:4.26),e(1.323,3.068),1.61,e,s&&i),s&&Math.min(k,c-k)<4||e()<.236){const f=1+Math.floor(e(0,u-2)),h=.592+S*f+.923;Yn(n,A,d+e(-.038,.038),h,e(1.282,s?4.28:2.67),e(.529,1.73),.266,e,s&&i)}}if(s)for(const k of[-1,1]){const d=o+k*_*1.486/c;Yn(n,A,d,r*.738,e(8.479,11.993),e(1.646,2.727),.497,e,i)}}}function M2(n,t,e){const i=[12823758,9798317,9663382,11114690,14998476].map(ge);for(const A of t){if(!A.hero&&A.z<3)continue;const{x:s,z:o,r,rot:l,H:c,bays:a,hero:p}=A,u=c>=26.9?5:c>=21?4:c>=15?3:2,S=(c-.592-(A.satellite?3.038:3.892))/(u-1),k=p?6:2;for(let d=0;d<k;d++){const f=l+(d%2?-1:1)*_/a*(d>>1),h=d===0&&p,m=h?.592+S+1.644:.592+S*(1+d%gA(1,u-2))+1.017,E=h?r+1.674:r+.281,J=i[(d+1)%i.length];for(let y=0;y<(p?15:6);y++){const I=f+e(-1.34,1.34)/r,R=e(.42,1.699),T=Bt(s,o,E+e(-.048,.234),I,m+e(-.106,.25)),q=e(-.219,.224),x=Math.round(R/.068);let g=T;for(let V=0;V<=x;V++){const M=V/x,b=R*M,j=e(.083,.157)*(1-M*.558),O=[T[0]+Ct(6.8*b)*.045+q*M,T[1]-b,T[2]+.055*Ct(4*b)];V&&V%2===0&&rt(n.bark,g,O,.008,.007,.683,3),V%2||(g=O);for(let K=0;K<2;K++){const w=V*2.387+K*Math.PI,N=V<3?_o(e,ik):Dt(J,e(.597,1.263));$s(n.foliage,O,w,j,-.83*j,.509*j,N,!1),V>2&&$s(n.foliage,O,w+.447,j*.707,-.79*j,.449*j,Dt(N,1.38),!1)}}}}}}function a1(n,t,e,i,A,s,o,r){if(!l1(n,t,e,.65*ze(i,A)))return;const l=Ht(t,e,s),c=28,a=5,p=r(-1.116,1.113),u=r(0,_);let S;for(let k=0;k<=a;k++){const d=[],f=(k+.047)/(a+.047);for(let h=0;h<=c;h++){const m=h*_/c,E=f*(1+Ct(4*m+p)*.075+vt(7*m+u)*.047),J=(1-f*f)*o-.047+.056*Ct(m*4.18+k*1.39)*f,y=l(Ct(m)*E*i,J,vt(m)*E*A);d.push(y),k&&h&&n.bed.face(S[h-1],d[h-1],d[h],S[h],r(.85,1.14))}S=d}}function U2(n,t,e,i,A,s,o=!1){const r=_o(s,s1),l=Math.floor(s(4,10));for(let c=0;c<l;c++){const a=s(0,_),p=A*s(.55,1.31),u=p*s(.086,.743),S=p*s(.017,.053),k=Bt(t,i,s(0,.129),a,e),d=Bt(k[0],k[2],u,a,e+p*.91),f=Bt(k[0],k[2],u*.27,a,e+p*.57),h=[S*vt(a),0,-S*Ct(a)],m=ve(f,Xe(h,-.63)),E=ve(f,Xe(h,.64)),J=Dt(r,s(.82,1.603));n.grass.face(ve(k,Xe(h,-1)),m,E,ve(k,h),J,[0,0,0,.55,1,.55,1,0]),n.grass.tri(m,d,E,Dt(J,1.11),null,null,[0,.55,.5,1,1,.55])}if(o){const c=[t,e+A*1.418,i],a=_o(s,g2);rt(n.grass,[t,e,i],c,.008,.005,r,3);for(let p=0;p<5;p++)$s(n.grass,c,p*_/5,.061,s(.008,.052),.035,a,!1)}}function b2(n,t,e,i,A,s){const o=4+Math.floor(9*sk(t));for(let r=0;r<o;r++){const l=s(.077,.958),c=t+i*l,a=e+(r===0?s(-.28,.28):s(.244,.368)*(s()>.5?-1:1)),p=Ht(c,a,s(0,_)),u=s(.012,.048)*(1+.688*sk(c)),S=u*s(.41,.91),k=u*s(.35,.867),d=p(.12*u,A+k,.08*u),f=s(),h=f>.69?n.moss:f<.337?n.trim:n.dark,m=s(.497,1.113);let E=p(0,A-.006,S);for(let J=1;J<=6;J++){const y=J*_/6,I=p(u*Ct(y)*s(.81,1.17),A-.006,S*vt(y)*(J===6?1:s(.79,1.2)));h.tri(E,I,d,m*s(.73,1.144)),E=I}if(r===0&&cn(c)>3.11&&s()>.12){const J=p(-.03,A+.009,-.084),y=p(.01,A+.009,.076),I=p(.031,A+.007,.19);rt(n.bark,J,y,.011,.007,.672,4),rt(n.bark,y,I,.007,.003,.634,4),rt(n.bark,y,p(.117,A+.009,.123),.006,.002,.622,4)}}}function sk(n){return Math.min(1,cn(n)*.231)**4}function j2(n,t){const e=se(83043);At(n.terrace,0,0,[[-.66,87],[0,87],[0,45.7]],240,.863),H(n.dark,ha,0,-1.32,38.71,9.6,1.355,14.95,.82);for(let s of[-1,1])for(let o=7;o<52;o++){const r=23+(o+.5)*1.196;H(n.dark,ha,s*4.56,.017,r,.493,.111,1.164,t(1.24,1.74)),H(n.moss,ha,s*4.91,.014,r,.192,.166,1.173,t(.741,1.44)),t()>.11&&H(n.brass,ha,s*4.379,.126,r,.049,.019,1.082,t(.56,.73))}for(let s=12;s<83;s++){const o=22.25+(s+.5)*.751;let r=-4.301;for(;r<4.16;){const l=ze(4.301-r,t(1.02,2.125)),c=.072+t(-.018,.029);H(n.terrace,ha,r+l*.5,.015,o,l-.019,c,.724,t(1.11,1.68)),o>42&&l>.36&&b2(n,r,o,l,.015+c,e),r+=l}}const i=0,A=36.6;At(n.terrace,i,A,[[-1.11,5.578],[.138,5.578],[.227,5.471],[.227,0]],96,.931);for(let s of[1.178,1.264,3.63,4.081,4.27,5.053,5.272])At(n.brass,i,A,[[.226,s],[.25,s],[.25,s-.048],[.227,s-.048]],96,.851);for(let s=0;s<16;s++){const o=_*s/16,r=s%2===0?3.607:2.78,l=Bt(i,A,1.869,o,.245),c=Bt(i,A,1.318,o-.179,.245),a=Bt(i,A,r,o,.245),p=Bt(i,A,1.318,o+.179,.245);n.copper.tri(c,l,p,.91),n.brass.tri(c,a,l,1.07),n.brass.tri(l,a,p,.782);const u=Bt(i,A,4.671,o,0),S=Ht(u[0],u[2],o);H(n.brass,S,0,.226,0,.065,.028,.71,.89);for(let k of[-1,1])H(n.brass,S,k*.359,.226,0,.053,.028,.419,.77)}}function C2(n,t,e,i,A,s,o){At(n.dark,t,e,[[.04,1.47],[.278,1.47],[.319,1.26],[.58,1.262],[.626,1.046]],12,1.245),At(n.trim,t,e,[[.61,.919],[.89,1.01],[1.295,.746],[1.379,.847],[1.609,.774],[i-.994,.539],[i-.783,.793],[i-.647,.96],[i-.531,.917],[i-.401,.593],[i,.57]],8,.828,A,_+A,!1);for(const p of[1.312,1.658,i-.928,i-.482]){const u=p<1.5?.854:p<2?.79:p<i-.6?.718:.829;At(n.brass,t,e,[[p-.021,u],[p+.07,u]],8,1.1,A,_+A,!1)}const r=Bt(t,e,0,0,i+1.097),l=Sn([.237,1,-.366]);rt(n.brass,ve(r,Xe(l,-1.31)),ve(r,Xe(l,1.366)),.049,.042,1.12,8);for(let p=0;p<4;p++){const u=A+p*1.407,S=[.151,1.07,.838,1.548][p],k=1.153-p*.123,d=h=>ve(r,[k*(vt(h)*vt(u)-Ct(h)*Ct(u)*vt(S)),k*Ct(h)*Ct(S),k*(vt(h)*Ct(u)+Ct(h)*vt(u)*vt(S))]),f=56;for(let h=0;h<f;h++){if(s&&(h>24&&h<31&&p===0||h>36&&h<50&&p===1))continue;const m=d(_*h/f),E=d(_*(h+1)/f),J=p===0?.052:.035;rt(p%2===0?n.copper:n.brass,m,E,J,J,1,6),p===0&&!(h%4)&&rt(n.brass,m,ve(m,[0,.144,0]),.024,.024,.992,5)}}const c=r[1];At(n.brass,t,e,Array.from({length:13},(p,u)=>[c-.297*vt(u*Math.PI/12),.298*Ct(u*Math.PI/12)]),16,1.23),Yn(n,{x:t,z:e,r:.638},A+.274,i-.588,i-.76,1.162,.206,o,!0)}function O2(n,t,e){for(const A of[-1,1]){for(const s of[42.7,56.4,78.4])a1(n,A*9.918,s,4.78,s>70?A===1?1.68:5.127:5.822,0,.467,t);for(let s=0;s<43;s++){const o=t(33,84.17);if(o>60.11&&o<66.4)continue;const r=A*t(5.651,9.331);o1(n,r,.128,Mn(2,r,o,1.1)?o-4:o,t(.422,1.257),t,e)}for(let s=0;s<(e?924:341);s++){const o=t(33.41,84.48),r=A*t(4.61,7.002),l=cn(r)<5.1?.118:.067;U2(n,r,l,o,t(.153,.609),t,s%13===0)}C2(n,A*7.459,49.453,A<0?5.76:5.728,A*.734,A<0,t);for(const s of[34.4,44.6,56.327,68.852,80.841]){const o=A*5.568;At(n.dark,o,s,[[0,.466],[.272,.466],[.371,.362],[.82,.319],[.91,.408],[1.002,.307]],8,1.1),At(n.copper,o,s,[[1,.293],[1.16,.168],[1.269,.143],[2.462,.102],[2.506,.183]],8,.91),At(n.brass,o,s,[[2.452,.123],[2.567,.256],[2.631,.262],[2.723,.116]],8,.81),eA(n,o,2.719,s,1.243,A*.684)}}const i=[[-12.81,47.35,10.43,4.71,5337911],[12.623,54.448,9.894,4.88,8885061],[-10.522,75.345,7.616,3.826,8491834],[11.67,76.992,6.049,3.07,6651953],[22.692,43.543,8.368,4.415,5533493],[-24.382,56.49,12.336,5.183,6716728]];for(const[A,s,o,r,l]of i)r1(n,A,s,o,r,t,e,ge(l))}function G2(n,t,e,i){for(let A=0;A<42;A++){const s=e(.544,_-.488),o=e(49.87,61.2),r=o*Ct(s),l=o*vt(s);a1(n,r,l,e(3.483,8.243),e(1.926,5.558),s,e(.219,.779),e);for(let c=0;c<4;c++){const a=Bt(r,l,e(.624,4.258),e(0,_),.171);a[2]>24&&cn(a[0])<18.5||o1(n,a[0],a[1],a[2],e(.554,1.611),e,!1)}}for(let A=0;A<68;A++){const s=e(.212,_-.216),o=e(77.842,82.594);if(Zs(2,s,6.1)||Mn(2,Ct(s)*o,vt(s)*o,2.95))continue;const r=Ct(s)*o,l=vt(s)*o,c=l>24;a1(n,r,l,e(2.247,4.83),2.613,s,.658,e),o1(n,r,.34,l,e(1.09,3.483),e,!1),A%3===0&&r1(n,r,l,e(6.304,12.237),e(2.711,4.141),e,c&&i)}for(let A=0;A<37;A++){const s=e(.647,_-.569),o=e(48.5,59.783),r=o*Ct(s),l=o*vt(s);t.some(c=>Oi(c.x-r,c.z-l)<c.r+2.884)||r1(n,r,l,e(5.849,10.837),e(2.549,4.512),e,!1)}}function l1(n,t,e,i){if(Ko(t,e,i+.47))return!1;for(const A of n.halls){const s=t-A.x,o=e-A.z;if(s*s+o*o<(A.r+i)**2||Oi(s-Ct(A.rot)*(A.r+1.86),o-vt(A.rot)*(A.r+1.86))<i+1.58)return!1}return!0}function W2(n,t,e){const i=e!=="live";j2(n,se(4173389)),V2(n,t.filter(A=>!A.damage),se(45772),i),M2(n,t.filter(A=>!A.damage),se(88418)),n.flush(),O2(n,se(29143),i),n.flush(),G2(n,t,se(2345568),i)}const w2={0:[-.86,.47,1],1:[.33,.23,0],3:[1.37,.56,1],5:[2.33,.27,0],8:[3.82,.14,0],10:[4.32,.38,1],12:[5.67,.34,0],15:[-.62,.18,0],18:[2.22,.34,0]},K2={0:[-1.31,.53,1],2:[-.09,.12,0],3:[-.67,.32,1],5:[.47,.12,0],7:[.84,.31,0],8:[2.51,.46,1],10:[3.04,.24,0],12:[4.47,.21,0]};function ok(n,t){const e=(n===2?w2:K2)[t];return e?{angle:e[0],survival:e[1],copper:!!e[2],tier:n,seed:10311*n+97*t}:null}function Ye(n,t,e,i,A,s,o,r,l,c,a=.16){const p=()=>c(.035,.31),u=[[-1+p(),1],[1-p(),1],[1,1-p()],[1,-1+p()],[1-p(),-1],[-1+p(),-1],[-1,-1+p()],[-1,1-p()]],S=c(-a,a),k=c(-a,a),d=(y,I,R,T,q)=>t(e+I*s*y*.5,i+o*(T+k*I*.46+S*R*.52+q),A+R*r*y*.5),f=[],h=[],m=[];for(const[y,I]of u){const R=1+c(-a,a)*.47;f.push(d(R,y,I,0,-.015)),h.push(d(R,y,I,.87,c(-a,a)*.48)),m.push(d(R-c(.046,.132),y,I,1,c(-a,a)*.25))}const E=t(e,i+o,A),J=t(e,i,A);for(let y=0;y<8;y++){const I=(y+1)%8;n.face(f[y],f[I],h[I],h[y],Dt(l,c(.72,.96))),n.face(h[y],h[I],m[I],m[y],Dt(l,1.03));const R=T=>[T[0],T[2]];n.tri(m[y],m[I],E,l,null,null,[...R(m[y]),...R(m[I]),...R(E)]),n.tri(f[I],f[y],J,Dt(l,.42))}}function P2(n,t,e){const{x:i,z:A,r:s,damage:o}=t;if(o.remote)return;const r=o.angle,l=Ht(i,A,r),c=Math.min(6.7,s*.91),a=o.copper?3.79:5.1,p=(S,k)=>1.89*Math.max(0,1-((S/c)**2+((k-.26)/a)**2))**1.75;for(let S=0;S<370;S++){const k=e(-1.42,1.42)*c,d=1.05+e()**1.52*(a+1.78),[f,,h]=l(k,0,s+d),m=Oi(f,h);if(jA(t,f,h,.67)||o.tier===2&&(m>86.5||h>17&&cn(f)<5.95)||o.tier===1&&(m<89.2||m>113.7)||UA(o.tier,m,Math.atan2(f,h),.74))continue;const E=p(k,d),J=(S<120?e(.32,1.09):e(.051,.47))*(.77+E*.34),y=J*e(.33,.91),R=Mn(o.tier,f,h,J*.85)?(o.tier===2?84.43:112.96)/m:1,T=Ht(f*R,h*R,r+e(-1.5,1.5)),q=e()<.23?n.moss:e()<.47?n.trim:n.dark,x=S<120?-.096:gA(-.025,E*.6-y*.52),g=J*e(.61,1.64),V=o.tier===2&&n.trailScale?n.trailScale(f,h,.54*Oi(J,g)):1,M=V<1?nn(f,h)+ze(0,x)*V:x;Ye(q,T,0,M,0,J*V,(y+(S<120?E*.63:0))*V,g*V,e(.48,1.12),e,.34)}if(cn(Ke(o.angle-t.rot))*s<c+2.44)return;const u=Ht(i+(s+2.29)*Ct(r),A+(s+2.29)*vt(r),r-.28);Q2(n,u,e,ze(5.7,c*1.18))}function Q2(n,t,e,i){for(let A=0;A<6;A++){const s=(A+.48)/6,o=i*(s-.52),r=i/6-.042,l=e(-.1,.1),c=e(-.074,.124),a=.46+.18*s+c;Ye(n.dark,t,o,-.083,l,r*1.18,a-.096,.85,.73,e,.32);const p=(u,S)=>t(o+u,a+Ct(S)*.43,vt(S)*.43+l+.103*u);for(let u=0;u<10;u++){const S=_*u/10,k=_*(u+1)/10,d=-r*.5,f=r*.5,h=p(d,S),m=p(f,S),E=p(f,k),J=p(d,k);n.shell.face(h,m,E,J,.76),n.dark.tri(h,J,t(o+d,a,l-.103*r*.5),.73),n.dark.tri(E,m,t(o+f,a,l+.103*r*.5),.76)}}}function Z2(n,t,e,i,A){const{x:s,z:o,r,H:l}=t,c=r*.72,a=r+.59;for(let p=0;p<4;p++){const u=e+(i-e)*p/4,S=u+(i-e)*.25,k=3+Math.floor(A(0,7)),d=(h,m,E=0)=>{const J=m*.119,y=a*vt(J)+E+.035*Ct(h*11+m)*m;return Bt(s,o,y,h,l+c*Ct(J)+E+.026*m*vt(h*8+m*.47))};for(let h=0;h<k;h++){const m=d(u,h),E=d(u,h+1),J=d(S,h),y=d(S,h+1);n.copper.face(m,J,y,E,.85),n.iron.face(E,y,J,m,.51)}const f=k+(p%2===0?2:0);for(let h=0;h<f;h++)rt(n.gold,d(u,h,.045),d(u,h+1,.045),.084,.069,.91,5)}}function H2(n,t,e,i){const{x:A,z:s,H:o,r,rot:l,bays:c,damage:a}=t,p=se(a.seed),u=_*r/c,S=_/c,k=t.floors,d=t.rise,f=J=>cn(Ke(J-a.angle)),h=J=>{const y=Go((f(J)-.037)/(a.copper?1.24:2.64)),I=a.copper?1.145:.916;return o*(a.survival+(I-a.survival)*y*y*(3-2*y))+.69*Ct(11.4*J+t.x)+.44*vt(5.7*J+t.z)+.39*Ct(32*J+.35)},m=(J,y,I,R,T)=>At(J,A,s,y,6,I,R,T);At(n.dark,A,s,[[-.25,r+.844],[.22,r+.89],[.29,r+.76],[.56,r+.53],[.72,r+.19],[.72,r-.8],[.36,r-.8],[.36,0]],c*6,.86),At(n.trim,A,s,[[.327,r+.752],[.447,r+.68],[.541,r+.56]],c*6,.81);const E=t.rim=[];for(let J=0;J<c;J++){const y=l+J*S,I=y-S*.5,R=y+S*.5,T=Math.min(h(y),h(I)+.67,h(R)+.67),q=Go(Math.floor((T-.68)/d),J===0?1:0,k),x=.68+q*d;E.push(x);for(let O=0;O<q;O++){const K=.68+O*d,w=K+d,N=O===0&&J===0,X=O===k-1?"gallery":O===0?"crypt":O%2?"hall":"slit";e(n,t,{a:y,step:u,slot:J,base:K,top:w,door:N},X,p),N||m(n.trim,[[K+.38,r-.743],[K+.26,r-.885],[K+.064,r-.911],[K,r-.742]],.719,I,R);const D=Ht(A,s,R);H(n.bark,D,0,K,r-.821,.244,w-K,.328,.863),H(n.iron,D,0,w-.707,r-.841,.291,.13,.37,.63);for(const[st,St]of[[-1,I],[1,R]]){const nt=Ht(A,s,St);H(n.dark,nt,-st*.027,K-.012,r-.38,.08,w-K+.021,.76,.72)}O>0&&m(n.trim,[[K-.29,r-.044],[K-.23,r+.14],[K-.063,r+.143],[K+.058,r-.018]],.84,I,R)}if(q===k){m(n.trim,[[o-.546,r-.15],[o-.36,r+.54],[o-.29,r+.62],[o-.15,r+.62],[o,r+.72],[o,r-.69],[o-.565,r-.74]],.84,I,R),m(n.gold,[[o-.307,r+.626],[o-.129,r+.635]],.92,I,R),Z2(n,t,I,R,p);continue}const g=(O,K,w)=>Bt(A,s,r+w,y+O/r,K),V=Math.ceil((d+1.42)/.371);let M=[[-u*.5,u*.5]];const b=[];for(let O=0;O<V;O++){let K=-u*.5,w=!0;const N=x+O*.371,X=[];for(;K<u*.5-.018;){let D=ze(u*.5,K+(w&&O%2?.424:p(.535,.997)));D>u*.5-.258&&(D=u*.5);const st=(K+D)*.5,St=ze(o,h(y+st/r),x+d+.928),nt=N>x+1.1&&cn(st)<u*.171;let at=0;for(const[v,$]of M)at+=gA(0,ze(D,$)-gA(K,v));if(N<St&&!nt&&at>(D-K)*.613){X.push([K,D]);const v=p(-.028,.053);b.push({center:st,lo:N,side:v,width:D-K,row:O})}w=!1,K=D}if(M=X,!X.length)break}const j=[];for(const O of b){const{center:K,lo:w,side:N,width:X,row:D}=O,st=!b.some(v=>v.row===D+1&&cn(v.center-K)<v.width*.53),St=st&&p()<.22?n.moss:cn(K)>u*.32||p()<.632?n.shell:n.dark,nt=st?p(.269,.495):.392,at=X*(st?p(.91,1.079):1.026);if(Ye(St,g,K,w-.024,-.366+N,at,nt,.856,p(.52,.817),p,st?.331:.11),!!st){j.push({center:K,lo:w+nt-.047,width:X});for(let v=0;v<3;v++){const $=p(.08,.46);Ye(p()<.48?n.moss:n.dark,g,K+p(-.226,.226)*X,w+nt-.091,p(-.53,-.22),X*$,p(.071,.274),p(.15,.413),.781,p,.36)}}}if(j.length&&p()<.78){const{center:O,lo:K,width:w}=j[Math.floor(p(0,j.length))],N=ze(K-.36,p(1.37,5.66));N>.32&&Yn(n,t,y+O/r,K-.026,N,w*1.34,.247,p,!0)}if(j.length&&p()<.32&&x>3.71){const{center:O,lo:K,width:w}=j[0],N={x:A,z:s,r:r-.86},X=ze(K-.42,p(1.6,4.71));Yn(n,N,y+O/r,K-.14,X,w,.043,p,!1)}}for(let J=0;J<c;J++){const y=ze(E[J],E[(J+1)%c])-.35;y>3.3&&i(n,t,l+(J+.5)*S,y,y>10&&J%3===0)}P2(n,t,p)}const{sin:xn,cos:Ni,hypot:N2,min:rk,max:ak}=Math;function to(n,t,e,i,A,s,o,r,l=[1,1],c=13){const a=(i*i+A*A)/(2*i),p=Math.acos((a-i)/a);for(const u of[-1,1]){const S=(d,f,h)=>t(u*(i-a+(a+f)*Ni(d)),e+(a+f)*xn(d),u*h),k=Math.round(c*l[u===1?1:0]);for(let d=0;d<k;d++){const f=d%4===0?n.dark:n.trim,h=p*d/c,m=p*(d+.985)/c,E=s*r(.98,1.044),J=o*r(.488,.527),y=r(.62,.932),I=j=>[S(h,0,j),S(h,E,j),S(m,E,j),S(m,0,j)],[R,T,q,x]=I(J),[g,V,M,b]=I(-J);f.face(R,T,q,x,y),f.face(b,M,V,g,y*.78),f.face(g,V,T,R,y*.51),f.face(T,V,M,q,y*.77),f.face(R,x,b,g,y*.67),f.face(x,q,M,b,y*.81);for(const j of[-1,1]){if(rt(n.trim,S(h,E*.114,j*J),S(m,E*.114,j*J),E*.146,E*.148,.773,7),E>.29){const O=(a+.51*s)/(1.727*s),K=j*(J+.018),w=S(h,E*.264,K),N=S(h,E*.838,K),X=S(m,E*.838,K),D=S(m,E*.264,K),st=h*O,St=m*O;j>0?n.frieze.face(w,N,X,D,1.072,[st,0,st,1,St,1,St,0]):n.frieze.face(D,X,N,w,.844,[St,0,St,1,st,1,st,0]),rt(n.trim,S(h,E*.89,j*J),S(m,E*.89,j*J),E*.092,E*.089,.78,8),d%3!==1&&rt(n.gold,S(h,E*.275,K),S(m,E*.275,K),E*.021,E*.026,.814,6)}d%11!==8&&rt(n.gold,S(h,E*.844,j*J),S(m,E*.844,j*J),E*.046,E*.05,.844,5)}if(d===k-1&&k<c){const[j,O,K]=S(m,E*.55,0);Ye(n.moss,Ht(j,K),0,O-.24,0,E*.88,E*.73,o,.683,r,.291)}}}l[0]===1&&l[1]===1&&H(n.trim,t,0,e+A-.098,0,s*.86,s*1.371,o*1.24,.82,1.61)}function eo(n,t,e,i,A,s,o=!1){const[r,,l]=t(0,0,0),c=e+i,a=c-.86*A,p=(u,S,k)=>At(u,r,l,S,12,k);H(n.dark,t,0,e,0,2.63*A,A*.416,2.63*A,.79),p(n.trim,[[e+A*.36,A*1.39],[e+A*.711,A*1.27],[e+A*.851,A],[e+1.07*A,A],[e+1.28*A,.88*A]],.911),p(n.dark,[[e+A,A*.74],[a,A*.64],[a,0]],.798);for(let u=0;u<8;u++){const S=_*u/8,k=t(A*.649*xn(S),0,A*.649*Ni(S));At(u%2?n.trim:n.shell,k[0],k[2],[[e+A,A*.295],[e+1.41*A,A*.241],[a,A*.215],[a+.06,0]],8,s(.65,.941))}if(!o)p(n.trim,[[a-.14*A,A*.89],[a,A*.944],[a+.24*A,A*1.154],[a+.46*A,A*1.29],[a+.62*A,A*1.21]],.87),p(n.gold,[[a+.215*A,A*1.172],[a+.33*A,A*1.245]],.804),H(n.trim,t,0,c-.31*A,0,A*2.65,.31*A,A*2.65,.91);else for(let u=0;u<9;u++){const S=u*2.4;Ye(u%4?n.trim:n.moss,t,xn(S)*A*.47,a-.23,Ni(S)*A*.47,A*.726,A*s(.85,1.86),A*.84,.74,s,.36)}for(const u of[.21,.735]){const S=e+i*u;S<e+1.6*A||S>a-.23||(p(n.trim,[[S-.108,A*.836],[S,A*.992],[S+.122,A*.994],[S+.186,A*.875]],.751),p(n.gold,[[S+.033,A*1.004],[S+.098,A*1.004]],.68))}}function da(n,t,e,i,A=!1){const s=(o,r,l,c,a,p,u=24)=>{const S=k=>t(o+l*xn(_*k/u),e+r+l*Ni(_*k/u),a);for(let k=0;k<u;k++)(!A||k/u<.124||k/u>.342)&&rt(p,S(k),S(k+1),c,c,.823,6)};s(0,0,i,i*.119,0,n.trim,32),s(0,0,i*.879,i*.041,.101,n.gold,32);for(let o=0;o<6;o++){const r=_*o/6;if(A&&o===1)continue;const l=i*.557*xn(r),c=i*.557*Ni(r);if(s(l,c,i*.291,i*.051,.028,n.trim,16),A&&(o===2||o===4))continue;const a=(S,k)=>t(l+xn(S)*k*i,e+c+Ni(S)*k*i,.043),p=(S,k)=>[2+k*xn(S),.339+k*Ni(S)],u=a(r,0);for(let S=0;S<24;S++){const k=S*_/24,d=(S+1)*_/24;if(A&&o===3&&S<11)continue;const f=a(k,.274),h=a(d,.274);n.glass.tri(u,h,f,.94,null,null,[...p(r,0),...p(d,.373),...p(k,.373)]),S%6===0&&rt(n.gold,u,f,i*.012,i*.006,.811,5)}i>.82&&s(l,c,i*.237,i*.014,.078,n.gold,16)}s(0,0,i*.253,i*.071,.063,n.gold,16)}function ka(n,t,e,i,A){const s=(p,u)=>t[p].map((S,k)=>{const d=t[ak(0,p-1)][k],f=t[p+1][k],h=t[rk(p+2,t.length-1)][k];return S+.5*u*(f-d+u*(2*d-5*S+4*f-h+u*(3*S-d-3*f+h)))}),o=[t[0]],r=e>.58?32:11;for(let p=0;p<t.length-1;p++)for(let u=1;u<=8;u++)o.push(s(p,u/8));let l=[.71,.14,.53],c,a=0;for(let p=0;p<o.length;p++){const u=o[p],S=p/(o.length-1),k=e*(.049+.951*(1-S)**.88)*(.955+.079*xn(i+S*18)),d=Sn(ci(o[rk(o.length-1,p+1)],o[ak(p-1,0)])),f=Sn(VA(d,l));l=Sn(VA(f,d));const h=c,m=a;p>0&&(a+=N2(...ci(u,o[p-1]))*.63),c=[];for(let E=0;E<=r;E++){const J=_*E/r,y=J+xn(S*8.1+i)*.31,I=ve(Xe(l,Ni(y)),Xe(f,xn(y))),R=.92+.116*xn(4*J+i+S*5)+.082*xn(3*J+S*8.8)+.037*Ni(10*J+S*13.2+i)+.027*xn(8*J+S*18.71),T=.76*I[1]+.173*xn(J*3+S*21.4+i)+.131*Ni(S*43+i);if(c.push({x:ve(u,Xe(I,k*R)),n:I,c:[.951,.871+.421*T,.792]}),!p||!E)continue;const q=h[E-1],x=h[E],g=c[E],V=c[E-1];if(e>.57){if(E%7===2&&S<.93&&p>2){const X=.067+.061*xn(8.133*S+i+.84*E),D=k*(.047+X);rt(n.bark,x.x,g.x,D*1.079,D,.791,7)}const w=g.x,N=I[1];if(n.sprouts&&w[1]>.049&&N>.17&&p%3===1&&xn(E*34+p*7+i*5)>.76){const[X,D,st]=w;n.sprouts.ferns.push([X,D+n.rootwood.parent.position.y-.009,st,(.186+.282*N)*(.665+.69*k)])}}const M=e*4.8/r,b=M*(E-1),j=M*E,O=[b,m,j,m,j,a,b,a];n.rootwood.face(q.x,x.x,g.x,V.x,1,O,[q.n,x.n,g.n,V.n],[q.c,x.c,g.c,V.c])}if(p>8&&p%8===3){const[E,J,y]=u;rt(n.bark,u,[E+A(-.27,.28),J-.67,y+.287],k*.274,.021,.614,5)}}}function no(n,t,e,i,A,s,o,r){const[l,,c]=t(e,0,A),[a,,p]=t(e,0,A+1),u=Math.atan2(a-l,p-c);Yn(n,{x:l-9*xn(u),z:c-9*Ni(u),r:9},u,i,s,o,.021,r,!0)}const lk=`
uniform sampler2D tear;
vec4 waterfall(vec2 uv,float t,float layer,float width,vec3 eyeRay,vec3 sunVector,float light){
  vec2 flow=vec2(uv.x*width,uv.y)+vec2(layer*.817,layer*.379);
  float lengthening=smoothstep(.02,.921,t);
  vec3 broad=texture2D(tear,flow*vec2(.455,.084)).rgb;
  vec2 eddy=flow;
  eddy.x+=.19*(broad.r-.49)+.067*sin(2.9*uv.y+uv.x*8.4+layer);
  vec3 side=texture2D(tear,eddy*vec2(.834,.151)).rgb;
  eddy.x+=.046*(side.r-.5);
  vec3 grain=texture2D(tear,eddy*vec2(2.748,.461)).rgb;
  vec3 spray=texture2D(tear,eddy*vec2(5.53,1.278)).rgb;
  float stream=.49*broad.r+.33*side.r+.18*grain.r;
  float ribbon=.362*side.r+.352*grain.r+.286*spray.r;
  float drape=smoothstep(.277,.692,stream-.086*lengthening+.045*grain.g);
  float split=smoothstep(.276,.783,ribbon+.035*lengthening);
  float seam=abs(eddy.x*7.84-floor(eddy.x*7.84+.5));
  float blur=clamp(fwidth(eddy.x)*7.84,.01,.941);
  float edge=(1.-smoothstep(.045,.143+blur,seam))*(1.-.789*blur);
  float tail=smoothstep(.54,.965,abs(uv.x));
  float breakup=smoothstep(.34,.687,stream+.23*(spray.g-.5)+.078*lengthening);
  float curtain=(.125+.526*drape+.093*split)*(1.-.62*tail);
  float strands=(.128+.78*split)*breakup+.331*edge;
  float opacity=mix(curtain,strands,.331+.431*lengthening+.182*tail);
  // Larger persistent air gaps between jets, independent of the fine
  // ripples. This also keeps the high-frequency strands apart at distance.
  float divide=flow.x*4.16+.228*sin(flow.x*6.83+.94*uv.y)+.265*broad.g;
  float holes=smoothstep(.123,.572,abs(fract(divide)-.5)+.114*side.g);
  float torn=mix(.062,.936,holes);
  opacity*=mix(.53,.96,torn)*(.274+.713*breakup);
  float glint=smoothstep(.564,.832,.54*grain.r+.46*spray.g);
  float against=pow(clamp(dot(-eyeRay,sunVector),.0,1.),3.);
  float back=.152+.93*against;
  vec3 clear=mix(vec3(.066,.104,.119),vec3(.364,.408,.414),broad.g);
  vec3 lace=mix(vec3(.326,.427,.563),vec3(.847,.947,.982),light);
  vec3 drops=mix(clear,lace,clamp(.063+.473*split+.166*lengthening+.428*edge,0.,1.));
  drops*=(.223+.763*spray.r)*(.42+.591*torn);
  drops+=vec3(1.72,1.31,.724)*(glint*.587+edge*(.096+.718*grain.r))*(.057+.312*light+.619*back);
  return vec4(drops,clamp(opacity+.137*glint*torn,0.,.915));
}
`;function B2(n,t,e,i,A){const s=[];for(const p of e){const u=Math.sqrt(2*(p.y+.164-p.level)/i),S=(p.target-p.lip)/u,k=t.compact?517:1541;for(let d=0;d<k;d++){const f=A()<.5?-1:1;s.push(Math.sin(p.b),Math.cos(p.b),p.lip,p.y+.164,u,S,A(),f*A(.12,.613),A(-.113,.394),A(-.197,.221),A(-.215,.239),A(.29,1))}}const o=new n.InstancedBufferGeometry,r=new n.OctahedronGeometry(1);o.setAttribute("position",r.attributes.position);const l=new n.InstancedInterleavedBuffer(new Float32Array(s),12,1);o.instanceCount=s.length/12;for(const[p,u]of[["spring",0],["launch",4],["wind",8]])o.setAttribute(p,new n.InterleavedBufferAttribute(l,4,u));const c=new n.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{seconds:t.time,sun:{value:t.sun}},vertexShader:`
      uniform vec3 sun;
      uniform float seconds;
      attribute vec4 spring,launch,wind;
      varying vec2 shine;
      void main(){
        vec2 right=vec2(spring.y,-spring.x);
        float t=fract(seconds/launch.x+launch.z);
        float age=t*launch.x,side=sign(launch.w);
        float spread=launch.w+wind.x*side*t*t+.044*sin(17.*t+launch.z*49.);
        vec2 xz=spring.xy*(spring.z+age*(launch.y+wind.y))+right*spread;
        float h=spring.w+wind.z*age-.5*${i.toFixed(6)}*age*age;
        vec3 p=vec3(xz.x,h,xz.y);
        float size=.004+.011*wind.w;
        vec3 velocity=vec3(spring.x*launch.y,-${i.toFixed(6)}*age,spring.y*launch.y);
        p+=size*(position+position.y*velocity*.662);
        float focus=pow(max(0.,dot(normalize(p-cameraPosition),sun)),5.);
        shine=vec2(.24+.67*wind.w+focus*1.71,smoothstep(.07,.38,t)*(.13+.34*wind.w));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 shine;
      void main(){gl_FragColor=vec4(mix(vec3(.58,.76,.91),vec3(2.332,1.946,1.441),shine.x*.69),shine.y);}`}),a=new n.Mesh(o,c);return a.frustumCulled=!1,a.renderOrder=5,a}const{sin:pA,cos:Ss,abs:c1,min:p1,max:S1,PI:u1}=Math,$o=(n,t)=>Ht(t*pA(n),t*Ss(n),n),v2=(n,t,e)=>{const{y:i,r:A,a:s,b:o,lip:r,tier:l}=t,c=Math.sign(o-s),a=$o(o,0),p=$o(s,A),u=Math.ceil(c1(o-s)*A/.98),S=s+c*(l===2?.35:1.65)/A,k=o-c*.65/A;for(let h=0;h<u;h++){const m=S+(k-S)*h/u,E=S+(k-S)*(h+.992)/u;for(const J of[-1,1]){const y=A+.827*J,I=i+e(.248,.298);At(h%19===3?n.moss:n.trim,0,0,[[i-.09,y+.14],[I-.058,y+.14],[I,y+.096],[I,y-.094],[I-.035,y-.14],[i-.04,y-.14]],2,e(.58,.931),p1(m,E),S1(m,E))}c1(h-Math.floor(u*.47))<=1&&At(n.terrace,0,0,[[i+.249,A+1.06],[i+.348,A+1.06],[i+.348,A-1.06],[i+.237,A-1.06]],4,.934,p1(m,E),S1(m,E))}if(l===2){const h=$o(s,A),m=(E,J,y)=>h(c*y,J,-c*E);H(n.dark,m,0,i-.15,-.286,2.341,2.096,.61,.734),H(n.trim,m,0,i+1.89,-.281,2.411,.23,.84,.814),to(n,m,i+1.17,.67,1.09,.262,.592,e);for(const E of[-1,1])H(n.trim,m,E*.852,i-.05,0,.384,1.294,.72,.861),H(n.trim,m,E*.866,i+1.156,0,.463,.157,.82,1.156);for(let E=0;E<12;E++){const J=E*u1/6;rt(n.brass,m(.266*pA(J),i+1.251+.266*Ss(J),.082),m(.303*pA(J),i+1.251+.303*Ss(J),.143),.074,.021,.82,6)}H(n.dark,m,0,i+.365,.207,1.42,.538,.66,.538),H(n.iron,m,0,i+.198,.562,1.27,.286,.159,.438)}else{const h=c*u1/2,[m,,E]=p(0,0,0);for(let J=0;J<18;J++){const y=s+h+.41+(_-.82)*J/18,I=y+(_-.82)*.0549;At(J%7===1?n.moss:n.trim,m,E,[[i-.09,2.041],[i+.365,2.02],[i+.426,1.94],[i+.426,1.696],[i+.32,1.63],[i-.09,1.63]],4,e(.593,.864),y,I)}}At(n.dark,0,0,[[i+.052,A+.725],[i+.052,A-.725]],64,.436,p1(s,o),S1(s,o)),H(n.dark,a,0,i-.36,A+(r-A)*.5,2.29,.396,r-A+.11,.667),H(n.trim,a,0,i-.11,A-.836,1.951,.398,.298,.762),H(n.trim,a,c*.822,i-.077,A-.26,.334,.358,1.119,.738);const d=r-A-.648,f=Math.ceil(d/.871);for(const h of[-1,1]){for(let E=0;E<f;E++)H(n.trim,a,h*.843,i-.172,A+.648+(E+.5)*d/f,.292,e(.447,.503),d/f-.013,e(.6,.936));const m=l===2?88:115;H(n.dark,a,h*1.289,i-.15,m,.614,1.359,2.265,.771),H(n.trim,a,h*1.289,i+1.151,m,.721,.181,2.39,.881),H(n.trim,a,h*.858,i-1.07,r-1.99,.676,.759,3.98,.864),rt(n.dark,a(h*.848,i-4.85,m),a(h*.848,i-.847,r-.436),.62,.432,.811,8),H(n.dark,a,h*.878,i-.513,r-.352,.601,1.138,.75,.896),H(n.trim,a,h*.878,i+.59,r-.381,.642,.184,.84,.904),H(n.brass,a,h*.878,i-.193,r-.344,.628,.132,.795,.814)}},ck=`
attribute float cascade;
attribute float spout;
varying float jet;
uniform float seconds;
varying vec2 lane;
varying float fall;
varying vec3 wp;
void main(){
  wp=position;lane=uv;fall=cascade;jet=spout;
  float a=uv.y-seconds;
  float wave=sin(a*11.7+uv.x*4.1)+.52*sin(a*21.35-uv.x*6.24);
  wp.y+=wave*mix(.012,.003,jet);
  wp.xz+=vec2(.074,.062)*smoothstep(.0,.85,fall)*wave*mix(1.,.047,jet);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,pk=`
#include <packing>
uniform float seconds;
uniform sampler2D ripple,shadowAtlas,riverbed,wavefield;
uniform mat4 sunMatrix;
uniform vec3 sun;
varying vec2 lane;
varying float fall;
varying vec3 wp;
varying float jet;
${lk}
void main(){
  vec2 p=vec2(lane.x,lane.y-seconds);
  vec3 q=texture2D(ripple,p*vec2(.84,.413)).rgb-.5;
  vec3 v=texture2D(ripple,p*vec2(1.84,.732)+q.gr*.18+vec2(.039,.15)*seconds).rgb-.5;
  vec3 N=normalize(cross(dFdx(wp),dFdy(wp))+vec3(.000000025));
  vec3 V=normalize(cameraPosition-wp);
  if(dot(N,V)<0.)N=-N;
  N=normalize(N+vec3(q.r+v.g,.07*v.r,q.g+v.r)*.737);
  vec3 R=reflect(-V,N);
  vec3 xyz=(sunMatrix*vec4(wp,1.)).xyz;
  float light=step(xyz.z-.00036,unpackRGBAToDepth(textureLod(shadowAtlas,xyz.xy,0.)));
  float fresnel=.053+.881*pow(1.-max(.0,dot(N,V)),4.);
  float edge=smoothstep(.73,1.,abs(lane.x));
  float fingers=sin(34.*p.x+6.*v.g+sin(p.y*7.))*sin(p.x*15.-p.y*3.5);
  float foam=smoothstep(.061,.371,q.r+v.g+edge*.17+fall*.121+fingers*fall*.136);
  vec3 water=mix(vec3(.022,.064,.069),vec3(.143,.236,.208),.5+q.g+v.g);
  vec3 sky=mix(vec3(.17,.212,.223),vec3(.822,1.09,1.352),smoothstep(-.22,.74,R.y));
  // The reflected ray meets the end of the narrow stone curb before
  // reaching the sky at grazing angles across the rill.
  float wall=smoothstep(.5,.93,abs(lane.x)+q.r*.53+.16*fresnel);
  vec3 col=mix(water,sky,fresnel*(.742+.213*v.g));
  col=mix(col,vec3(.135,.149,.127),wall*.7*(1.-fall));
  col*=.94+.17*sin(13.*p.y+4.*q.x+2.7*sin(7.*p.x+3.71*p.y))*(1.-fall);
  col+=vec3(.138,.162,.157)*smoothstep(.51,.83,q.r+v.x+.13*fingers);
  col=mix(col,vec3(.42,.602,.642),smoothstep(.0,.58,fall)*(.651+.29*fingers));
  col=mix(col,vec3(.944,1.063,1.073),foam*(.3+edge*.29+fall*.39));
  col*=mix(vec3(.447,.518,.573),vec3(1.19,1.11,1.),light);
  col+=light*vec3(3.27,2.71,1.92)*pow(max(dot(R,sun),0.),156.);
  #ifdef CASCADE
    vec4 lace=waterfall(p,fall,.0,mix(.661,.092,jet),V,sun,light);
    float broken=smoothstep(.0,.262,fall);
    float soft=1.-smoothstep(.76,1.,abs(lane.x));
    float coverage=mix(.871,lace.a*mix(.484,.881,soft),broken);
    if(jet>.5)coverage=.42+lace.a*.37;
    gl_FragColor=vec4(mix(col,lace.rgb,broken),coverage);
  #else
    // Refracted cobbles and a dark algal meniscus beneath the racing
    // water. Advect the short waves faster than the longer undulations.
    vec4 a=texture2D(wavefield,p*vec2(.214,.243));
    vec4 b=texture2D(wavefield,p*vec2(.719,.641)+.13*a.xy+vec2(.041,.115)*seconds);
    vec2 rippleN=(a.xy-.5)+.547*(b.yx-.5);
    vec3 n=normalize(vec3(.316*rippleN.x+.078*N.x,1.,.291*rippleN.y+.08*N.z));
    vec3 route=reflect(-V,n);
    float depth=.348-.231*edge+.035*b.z;
    vec3 ray=refract(-V,n,.7502);
    vec2 offset=depth*ray.xz/max(.241,-ray.y);
    vec2 uvBed=wp.xz+offset+.167*rippleN;
    vec3 cobbles=texture2D(riverbed,uvBed*.419).rgb;
    float algae=smoothstep(.46,.972,abs(lane.x)+.193*q.r);
    float lens=1.-smoothstep(.018,.136,a.a*.497+b.a*.503);
    float front=1.-clamp(dot(n,V),0.,1.);
    float shine=.031+.969*pow(front,5.);
    vec3 bed=cobbles*mix(vec3(2.19,2.36,2.14),vec3(.419,.588,.24),algae);
    vec3 floorLight=bed*(.49+light*(.679+1.51*lens));
    vec3 wet=mix(floorLight,vec3(.028,.061,.062),.412+.234*front);
    vec3 horizon=mix(vec3(.155,.229,.27),vec3(.463,.629,.808),smoothstep(.0,.54,route.y));
    float highlight=pow(max(.0,dot(route,sun)),641.)+.037*pow(max(.0,dot(route,sun)),61.);
    vec3 current=mix(wet,horizon,shine*(.92-.451*edge))+vec3(9.24,6.92,3.73)*highlight*light;
    float curls=(1.-smoothstep(.007,.158,b.a))*(.26+.74*a.b);
    float spume=smoothstep(.64,.988,abs(lane.x)+.319*q.r);
    float bubbles=curls*(.041+.779*spume)*(1.-smoothstep(.676,.989,a.z));
    current=mix(current,vec3(.87,.914,.919)*(.44+.718*light),bubbles);
    vec2 slopes=floor((clamp(n.xz*3.393,-1.,1.)*.5+.5)*31.+.5);
    // The [4,8) interval in a half float has exactly 1024 values.
    // Store two five-bit slopes to steer the screen-space reflection.
    gl_FragColor=vec4(current,4.+dot(slopes,vec2(1.,32.))/256.);
  #endif
}`;function L2(n,t){t.flush();const e=new en,i=se(181041);e.name="The spring courts • two descending races";for(const R of Object.values(t))R.parent&&(R.parent=e);n.scene.add(e);const A=[],s=[],o=[],r=[],l=[],c=[],a=[],p=[];let u=0;function S(R,T,q=12){for(let x=0;x<=R;x++)for(let g=0;g<=q;g++){const V=l.length,[M,b,j=0]=T(x/R,g/q*2-1);o.push(...M),r.push(g/q*2-1,b),l.push(j),p.push(u),x&&g&&(j>0?s:A).push(V-q-2,V-1,V,V,V-q-1,V-q-2)}}for(const R of iA){v2(t,R,i);const{a:T,b:q,r:x,y:g,tier:V,level:M,target:b,lip:j}=R,O=$o(q,0),K=$o(T,x),w=c1(q-T)*x/1.623,N=g+.164;S(74,(nt,at)=>[$o(T+(q-T)*nt,x)(0,N,.722*at),nt*w]),V===1?S(32,(nt,at)=>[K(1.739*(at+1)*.5*pA(nt*_),N+.021,1.739*(at+1)*.5*Ss(nt*_)),at*.741+.058*pA(nt*_)]):S(7,(nt,at)=>[K(Math.sign(q-T)*(.61+nt*.295),N+.234*(1-nt*nt),at*.551),nt*.216,.36]);const X=es,D=Math.sqrt(2*(N-M)/X),st=(b-j)/D,St=(j-x+.7)/st;S(26,(nt,at)=>[O(at*(.722-.119*nt*nt),N+.006,x-.7+nt*(j-x+.7)),w+nt*St]),S(61,(nt,at)=>{const v=nt*D,$=.606-.158*nt+.241*nt**4,ut=N+.006-.5*X*v*v-.087*nt;return[O($*at,ut,j+st*v+.187*at*at*nt),w+St+v,nt]});for(const nt of[-1,1])for(let at=0;at<6;at++){const v=i(.16,.68),$=i(-.149,.178),ut=i(.412,.571),kt=i(0,.27),Y=i(.006,.019);S(32,(ot,Gt)=>{const G=D*ot,bt=nt*(ut+ot*ot*v+Y*Gt)+.039*pA(ot*11+at);return[O(bt,N-X*.5*G*G,j+st*G+$*ot*2.63),w+St+G+kt,ot]},1)}for(let nt=0;nt<474;nt++){const at=i(0,_),v=i(.09,.762);c.push(...O(pA(at)*v,M-.02,b+v*Ss(at))),a.push(pA(at)*i(.17,1.83),i(.527,2.28),Ss(at)*i(.17,1.87),i())}}t.flush();function k(R,T){R.name=T,R.userData.noBake=!0,e.add(R)}u=1;for(const{x:R,z:T,h:q,w:x}of n.ponds||[]){const g=Ht(R,T);S(53,(V,M)=>[g(.5*x*(1+M)*pA(V*_),q,.5*x*(1+M)*Ss(V*_)),M*.96+.054*Ss(V*6*_)],10);for(let V=0;V<6;V++){const M=_*(V+.5)/6,b=Ht(R,T,M),j=.666,O=(j+Math.sqrt(j*j+2*es*.572))/es;S(19,(K,w)=>{const N=K*O;return[b(w*(.018+.009*pA(K*u1)),q+.572+j*N-.5*es*N**2,.227+(x*.78-.227)*K),N,.67]},3);for(let K=0;K<12;K++)c.push(...b(i(-.022,.022),q-.016,x*.78+i(-.026,.026))),a.push(i(-.226,.226),i(.269,.724),i(-.226,.226),i())}}const d=new Ee;d.setAttribute("position",new Xt(o,3)),d.setAttribute("uv",new Xt(r,2)),d.setAttribute("cascade",new Xt(l,1)),d.setAttribute("spout",new Xt(p,1)),d.setIndex(A);const f=new be({side:ce,vertexShader:ck,fragmentShader:pk,uniforms:{sun:{value:n.sun||new Z(0,1,0)},seconds:n.time,riverbed:{value:t.dark.material.map},wavefield:{value:null},tear:{value:n.dustPattern},ripple:{value:t.terrace.material.normalMap},sunMatrix:{value:n.light?.shadow.matrix||new te},shadowAtlas:{value:null}}}),h=new me(d,f);h.onBeforeRender=()=>{f.uniforms.wavefield.value=n.waterField||t.terrace.material.normalMap,f.uniforms.shadowAtlas.value=n.light?.shadow.map?.texture||null},k(h,"Terrace flumes • gravity-driven flow");const m=new Ee;for(const[R,T]of Object.entries(d.attributes))m.setAttribute(R,T);m.setIndex(s);const E=new be({transparent:!0,depthWrite:!1,side:ce,forceSinglePass:!0,uniforms:f.uniforms,defines:{CASCADE:!0},vertexShader:ck,fragmentShader:pk}),J=new me(m,E);J.onBeforeRender=h.onBeforeRender,J.renderOrder=3,k(J,"Cascades • translucent ribbons"),k(B2(ty,n,iA,es,se(72599)),"Aqueduct • ballistic droplets");const y=new Ee;y.setAttribute("position",new Xt(c,3)),y.setAttribute("launch",new Xt(a,4));const I=new be({transparent:!0,depthWrite:!1,uniforms:{seconds:n.time},vertexShader:`
      attribute vec4 launch;
      uniform float seconds;
      varying float opacity;
      void main(){
        float duration=2.*launch.y/${es.toFixed(5)};
        float f=fract(launch.w+seconds/duration);
        float age=duration*f;
        vec3 p=position+launch.xyz*age;
        p.y-=${(.5*es).toFixed(5)}*age*age;
        opacity=.448*(1.-f*f);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp((13.+37.*launch.w)/max(1.,-v.z),1.,8.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying float opacity;
      void main(){
        gl_FragColor=vec4(1.513,1.371,1.164,opacity*(1.-smoothstep(.07,.5,length(gl_PointCoord-.5))));
      }`});k(new go(y,I),"Spray • outflow and cistern")}function D2(n,t){if(!n.wards)return;const e=new en;e.name="Ward lamps • wrought coves and pierced string course",t.flush();for(const A of Object.values(t))A.parent&&(A.parent=e);const i=se(412067);for(const{tier:A,r:s,h:o,low:r,count:l,offset:c,angle:a,bay:p,scars:u}of n.wards){for(let S=0;S<l;S++){const k=c+S*a,d=u.some(E=>E.i===S&&E.depth>.848);for(const E of[-1,1]){const J=k+E*.5*p/s,y=Ht(0,0,J),I=s+2.173,R=r+o*.36+2.18,T=y(0,R,I+1.065),q=i(.71,1.06);H(t.brass,y,0,R+.021,I+.039,.421,1.993,.211,q,.63),H(t.gold,y,0,R+.05,I+.163,.092,1.708,.067,.748);const x=d&&E===1||i()<.094,g=x?.387:1.267;if(H(t.iron,y,0,R+.117,I+g*.5,.236,.177,g,.74),rt(t.brass,y(0,R+.204,I+g*.944),y(0,R+.992,I),.067,.107,.711,7),!x){H(t.brass,y,0,R+.274,I+1.065,.423,.161,.422,.872,.766);for(const V of[-1,1])rt(t.gold,y(.176*V,R+.223,I+.037),y(.165*V,R+.201,I+1.191),.023,.034,.713,6),rt(t.copper,y(V*.141,R+.24,I+.493),y(V*.342,R+.769,I+.345),.093,.011,.81,6);eA(t,T[0],R+.427,T[2],A===0?1.986:1.661,J)}}if(d||A>0&&S===0)continue;const f=r+2.512,h=10,m=p*.676;for(let E=0;E<h;E++){const J=k+m/s*((E+.5)/h-.5),y=Ht(0,0,J),I=m/h;Br(t,y,0,f-.276,s+.399,I+.001,.548,.989),H(t.brass,y,0,f+.271,s+.397,I+.012,.06,.067,.763)}}t.flush()}n.scene.add(e)}const{sin:fa,cos:Ja,PI:h1}=Math;function Y2(n){const t=se(848462),e=Ht(0,23.73,-.074),i=e(0,0,0),A=[1.87,1.85,1.69];n.trim.wash=A,n.dark.wash=[1.47,1.56,1.63],At(n.dark,i[0],i[2],[[-3.3,5.157],[-.67,4.852],[-.164,4.661],[.124,4.66],[.156,4.39],[.38,4.39],[.38,0]],36,.744);for(let r=0;r<9;r++){const l=.36-r*.187,c=3.22+r*.381;for(const a of[-2,-1,0,1,2])r>1&&a===2||r>=4&&a===-2||H(n.trim,e,a*1.104,l-.9,c,1.091,.911,.498,t(.598,.946))}At(n.trim,i[0],i[2],[[.131,4.667],[.19,4.667],[.257,4.421],[.35,4.421],[.409,4.287],[.409,3.638]],56,1.05),At(n.gold,i[0],i[2],[[.263,4.439],[.312,4.439]],64,.86),H(n.dark,e,0,.36,.04,3.07,.26,2.18,.821),H(n.trim,e,0,.597,.035,2.48,.233,1.84,.774),H(n.dark,e,0,.784,.14,1.798,.423,1.294,.721),H(n.trim,e,0,1.191,.14,1.914,.149,1.41,.918),H(n.trim,e,0,1.25,-.439,1.911,2.24,.379,.954,.833),H(n.dark,e,0,1.33,-.187,1.436,1.982,.17,.827,.847),H(n.gold,e,0,1.34,-.074,1.257,.079,.13,.71),to(n,Se(e,0,-.417),3.28,.658,1.066,.235,.399,t);for(let r=0;r<13;r++){const l=r*h1/12;rt(n.gold,e(.571*Ja(l),2.434+.57*fa(l),-.054),e(.717*Ja(l),2.434+1.15*fa(l),-.077),.036,.016,.94,6)}for(const r of[-1,1])H(n.trim,e,r*.937,.815,.254,.274,.994,1.23,.863),H(n.gold,e,r*.937,1.81,.254,.297,.064,1.235,.711),eo(n,Se(e,r*.824,-.419),.82,r>0?2.858:3.084,.174,t,r>0);da(n,Se(e,0,-.01),2.434,.519);const s=(r,l,c)=>e(l*fa(r*h1/6),2.434+l*Ja(r*h1/6),c);for(let r=0;r<12;r++){const l=s(r,.116,.151),c=s(r+1,.116,.151);n.gold.face(s(r,.149,.096),l,c,s(r+1,.149,.096),.89);const a=s(r+.5,.067,.212),p=s(r+1.5,.067,.212);n.prism.tri(l,a,c,r%3?.87:1.276),n.prism.tri(c,a,p,r%2?1.11:.58),n.aether.tri(a,e(0,2.434,.244),p,.72)}const o=Se(e,0,.465);for(const r of[-1,1]){eo(n,Se(o,r*3.144,0),-2.81,8.59,.692,t);for(let c=0;c<4;c++){const a=r*(4.36+1.183*c);Ye(c%3?n.trim:n.moss,o,a,-2.87,.068,1.344,t(2.89,3.57),2.076,.745,t,.171)}const l=Se(o,r*5.651,0);to(n,l,4.536,2.503,3.096,.449,1.056,t,r<0?[.377,.742]:[.557,.178]),eo(n,Se(o,r*8.16,0),-2.76,r<0?7.31:7.296,.568,t),eo(n,Se(e,r*5.52,3.32),-3.15,r<0?5.93:4.163,.527,t,!0);for(let c=0;c<3;c++){const a=Se(e,r*(9.84+c*2.531),-1.5-c*2.137);eo(n,a,-2.67,t(4.11,8.211),.587,t,!0)}no(n,o,r*3.16,5.814,.866,t(2.278,4.248),1.613,t),no(n,o,r*8.164,4.566,.691,t(1.39,3.35),1.21,t)}to(n,o,5.781,3.138,4.215,.628,1.46,t),da(n,Se(o,0,.085),8.47,1.209,!0);for(const r of[-1,1]){rt(n.trim,o(r*2.928,6.23,0),o(r*.924,7.71,.036),.163,.102,.833,9);const l=o(r*3.124,0,0);At(n.trim,l[0],l[2],[[5.776,.773],[6.374,.532],[6.453,.658],[6.644,.442],[7.314,.432],[7.49,.518],[8.93,.017]],8,.736),At(n.gold,l[0],l[2],[[7.4,.535],[7.5,.537],[7.68,.412]],8,.831)}no(n,o,-1.404,9.637,.814,2.844,1.24,t);for(const r of[-1,1]){const l=r*3.14;ka(n,[[r*2.7,9,4],e(r*5.46,6.871+r*.947,-8.05),e(l-.344,4.11,-3.56),e(l-r*.861,2.81+r*.533,.217),e(l-r*.51,1.873+r*.527,1.44),e(l+r*.931,.713,1.884),e(r*5.093,.282-r*.417,3.78),e(r*6.04,-.679,5.71)],1.074,r*8,t),ka(n,[[r,6,6],e(r*1.29,1.71,-4.41),e(r*1.187,1.086,.521),e(r*1.484,.611,2.18),e(r*.96+.387,.443,3.36),e(r*1.712+.686,-.376,5.66)],.589,r*2,t),ka(n,[[r*3,6.6,6],e(r*8.54,3.962,-6.45),e(r*7.414,2.252,-1.76),e(r*7.626,1.15,1.26),e(r*9.443,-.115,1.532),e(r*10.82,-.732,3.581)],1.176,r,t);for(let c=0;c<3;c++){const a=[e(l,5.214,-.264)];for(let p=0;p<=14;p++){const u=p*.549+c*1.624;a.push(e(l+.717*Ja(u),5.426-.338*p,.434+.746*fa(u)))}a.push(e(l+r*(1+c*.334),.46,2.51+c*.267),e(l+r*2,-.521,3.541+c*.267)),ka(n,a,.207-c*.034,c*3.43,t)}}for(const r of[1.48,2.97,4.62,5.21]){const l=Ht(20.82*fa(r),20.82*Ja(r),r);for(const c of[-1,1])eo(n,Se(l,c*3.611,0),-3.19,7.84,.611,t),no(n,l,c*3.61,4.62,.733,2.922,1.2,t);to(n,l,4.65,3.61,4.5,.53,1.38,t,r===2.97?[1,1]:[.36,.63]),r===2.97&&da(n,l,7.38,1.275),ka(n,[l(0,5.6,-16.3),l(-2,3.333,-6.6),l(-4.43,2.43,-.56),l(-3.251,1.33,.841),l(-1.231,-.514,2.911)],.873,r,t);for(let c=0;c<44;c++)Ye(c%3?n.dark:n.moss,l,t(-5.37,5.37),-2.62,t(-1.82,1.31),t(.42,1.286),t(2.06,3.24),1.164,.732,t,.279)}for(let r=0;r<174;r++){const l=t(2.42,10.66)*(r%2?1:-1),c=t(-.876,4.99);Ye(r%4?n.dark:n.moss,e,l,-2.69,c,t(.429,1.333),t(2.195,3.516),t(.732,1.831),t(.51,.932),t,.236)}n.trim.wash=n.dark.wash=null,n.flush()}const{cos:ii,sin:qn,abs:d1,PI:Ea}=Math;function F2(n,t){for(let i=0;i<728;i++){const A=(i+.5)*_/728,s=Ht(0,0,A),o=ss(A),r=$r(A),l=_/728,c=d1(dn(A,-.65))*134<3.55;if(!c){H(n.dark,s,0,31.94,(o+124.1)/2,o*l+.065,.73,o-124.1,.91);for(let a=0;a<3;a++)H(n.terrace,s,0,32.23+.27*a,(o+123.7+.63*a)/2,o*l+.04,.277,o-123.69-.63*a,t(.62,1.02));H(n.dark,s,0,31.76,o-.25,o*l+.048,.98,.56,.94),H(n.trim,s,0,32.87,o-.19,o*l-.019,.242,.63,t(.59,.91)),H(n.moss,s,0,32.76,o-.05,o*l,.125,.216,t(.42,.91)),H(n.dark,s,0,31.9,(r+141.9)/2,142*l+.03,1.12,141.9-r,.81),H(n.terrace,s,0,32.97,(r+141.6)/2,142*l-.01,.1,141.6-r,.92)}if(i%23===4&&!c&&Hs(A)>5.2){const a=s(0,0,o-.33);H(n.dark,s,0,33.02,o-.33,.72,.36,.75,.94,.87),H(n.trim,s,0,33.38,o-.33,.53,.9,.53,.83,.78),At(n.brass,a[0],a[2],[[34.16,.32],[34.34,.33],[34.43,.22]],8,.76),eA(n,a[0],34.4,a[2],1.13,A)}}for(const i of _r){const A=Ht(0,0,i);for(let s=0;s<34;s++){const o=126.7+s*.432,r=o+.432,l=Bo(o),c=Bo(r),a=(p,u,S)=>A(p,u+l+(c-l)*(S-o)/.432,S);H(n.dark,a,0,-.63,o+.216,4.7,.49,.445,t(.71,1.06)),H(n.terrace,a,0,-.157,o+.216,5,.161,.427,t(.76,1.15));for(const p of[-1,1])if(H(n.trim,a,p*2.34,-.45,o+.216,.44,.64,.413,t(.77,1.05)),H(n.trim,a,p*2.35,.312,o+.216,.259,.087,.435,.92),H(n.brass,a,p*2.35,.399,o+.216,.146,.017,.435),H(n.trim,a,p*2.35,.013,o+.216,.151,.317,.145,.99,.76),s===1||s===32){H(n.shell,a,p*2.35,.08,o+.216,.54,1.18,.56,.8),H(n.trim,a,p*2.35,1.26,o+.216,.64,.13,.66,.85);const u=a(p*2.35,1.39,o+.216);eA(n,u[0],u[1],u[2],1.18,i)}}for(const s of[127.75,140.1]){H(n.dark,A,0,31.73,s,4.72,1.48,1.21,.77);for(const o of[-1,1])H(n.trim,A,o*2.2,31.91,s,.74,1.47,1.3,.69,.83)}}}function z2(n,t){const e=ge(16771013),i=ge(15307399);for(let A=0;A<302;A++){const s=t(0,_);if(Hs(s)<3.1||d1(dn(s,-.65))<.055||oA.some(a=>d1(dn(s,a))<.036))continue;const o=t()<.41?1:-1,r=Ht(0,0,s),l=o===1?ss(s):$r(s),c=t()<.68;for(let a=0;a<(c?23:10);a++){const p=t(-1.42,1.42),u=l+o*t(.06,c?.61:1.72),S=ge([5865778,8557371,3568710,5737305][a%4]);if(c){const k=t(.32,1.12),d=t(.008,.031),f=t(-.39,.39),h=o*t(.06,.49),m=t(0,Ea),E=(J,y)=>{const I=y*d*(1-J*J*.96);return r(p+f*J*J+ii(m)*I,32.59+k*(J-.11*J*J*J),u+h*J*J+qn(m)*I)};for(let J=0;J<5;J++){const y=J/5,I=y+.2;n.foliage.face(E(y,-1),E(y,1),E(I,1),E(I,-1),S.map(R=>R*(.43+.51*I)),[0,y*.21,1,y*.21,1,I*.21,0,I*.21])}a%6===0&&(rt(n.moss,r(p,32.61,u),r(p+.07,32.77+k,u),.012,.009,.62,5),rt(n.bark,r(p+.07,32.75+k,u),r(p+.084,32.94+k,u),.023,.016,.74,7))}else{const k=t(.085,.238),d=No+.024+a*.002,f=r(p,d,u),h=m=>r(p+k*ii(m),d+.014*qn(3*m),u+k*qn(m));for(let m=0;m<11;m++)n.foliage.tri(f,h(m*.54),h((m+1)*.54),S,null,null,[0,.44,1,.41,.5,.56]);if(a%7===0)for(let m=0;m<10;m++){const E=m*2.4,J=.115-.003*m,y=r(p,d+.02,u),I=r(p+J*ii(E),d+.06+.012*m,u+J*qn(E)),R=T=>r(p+.61*J*ii(E+T*.54),d+.025+.009*m,u+.61*J*qn(E+T*.54));n.foliage.face(y,R(-1),I,R(1),m<5?i:e,[0,0,0,.42,1,.84,1,.35])}}}}}function X2(n,t,e,i){const A=Ht(0,0,e);H(t.dark,A,0,51.28,117.74,7.92,1.72,11.91,.78);for(let d=0;d<7;d++){const f=4.85+d*.96;H(t.dark,A,0,46.02+.79*d,112.26+f*.5,6.4+.29*d,.83,f,.81,1.016,.42,1.09),H(t.trim,A,0,46.64+.79*d,112.55+f*.5,6.54+.29*d,.17,f+.29,.61)}for(const d of[-1,1]){for(let f=0;f<11;f++){const h=f*Ea/21,m=(E,J,y)=>A(E,44.66-J*qn(h)-y*ii(h),123.44+J*ii(h)-y*qn(h));H(t.trim,m,d*3.29,-7.15,0,1.42,1.25,1.22,.68)}H(t.dark,A,d*3.26,44.62,115.47,1.55,6.42,2.52,.81),H(t.trim,A,d*3.26,44.26,115.65,1.84,.67,2.93,.82),H(t.dark,A,d*3.36,53.32,115.29,1.16,4.02,2.92,.76)}H(t.iron,A,0,53.31,115.12,6.11,3.72,2.42,.33);for(let d=-6;d<=6;d++)H(t.brass,A,d*.468,53.62,116.44,.086,2.88,.13,.71);H(t.trim,A,0,56.58,115.24,7.91,.78,3.77,.94),H(t.brass,A,0,56.44,115.48,8.12,.22,3.23,.87),H(t.trim,A,0,52.32,120,9.12,.73,8.6,.92),H(t.dark,A,0,53.05,120,6.3,.6,8.6,.78);for(const d of[-1,1]){H(t.trim,A,d*3.4,53.02,120,.69,1.56,8.53,.95),H(t.brass,A,d*3.4,54.55,120,.82,.12,8.68,.9),H(t.trim,A,d*3.4,54.36,123.66,.98,.9,1.11,.8,.71);const f=A(d*3.4,55.24,123.66);eA(t,f[0],f[1],f[2],1.6,e);for(let h=0;h<13;h++){const m=i(.69,4.25);rt(t.moss,A(d*3.82,54.18,117+h*.49),A(d*3.97,54.18-m,117+h*.49),.18,.028,i(.66,1.1),6)}}const s=[],o=[],r=[];for(let d=0;d<4;d++)for(let f=-32;f<=104;f++)for(let h=0;h<=78;h++){const m=f<0?f/34:f/104,E=(h-39)/39,J=s.length/3,y=2.17*m,I=Math.max(m,0),R=2.98-.534*qn(I*Ea)+(.37+d*.294)*I;s.push(...A(E*R,53.94-4.905*Math.max(0,y)**2-d*.11,124.26+4.52*y-d*.16)),o.push(E,m+d*3),f<104&&h<78&&r.push(J,J+79,J+1,J+1,J+79,J+80)}const l=new Ee;l.setIndex(r),l.setAttribute("position",new Xt(s,3)),l.setAttribute("uv",new Xt(o,2));const c=new be({transparent:!0,depthWrite:!1,side:ce,forceSinglePass:!0,uniforms:{clock:n.time,tear:{value:n.dustPattern},sun:{value:n.sun}},vertexShader:`
      varying vec3 positionW;
      varying vec2 q;
      uniform float clock;
      void main(){
        q=uv;
        vec3 p=position;
        float t=max(0.,mod(q.y+1.,3.)-1.);
        float age=q.y-clock*.461;
        float wind=sin(22.*q.x+23.*age)+.51*sin(39.*q.x+56.*age)+.33*cos(87.*q.x-26.*age);
        wind+=.8*sin(q.x*72.+age*5.)*pow(abs(q.x),3.);
        p.xz+=t*vec2(.23,.22)*wind+vec2(.113,.26)*sin(q.x*42.1+age*4.)*t;
        float lip=smoothstep(-.03,.331,t);
        float diverge=sin(11.73*q.x+floor((q.y+1.)/3.));
        p.xz+=vec2(diverge*.27,sin(2.2*diverge)*.398)*lip;
        p.y+=(.029+.079*t)*wind;
        positionW=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 q;
      uniform float clock;
      varying vec3 positionW;
      uniform vec3 sun;
      ${lk}
      void main(){
        float t=mod(q.y+1.,3.)-1.,l=floor((q.y+1.)/3.);
        vec3 eyeRay=normalize(cameraPosition-positionW);
        vec4 water=waterfall(vec2(q.x,(q.y-clock*.461)*2.17),t,l,2.93,eyeRay,sun,.738);
        float crest=smoothstep(-.024,.23,t);
        if(l>.5)water.a*=crest*.393;
        else {
          vec3 riffles=texture2D(tear,vec2(q.x*1.173,t*1.174-clock*.541)).rgb;
          vec3 cells=texture2D(tear,vec2(q.x*3.921,t*5.672-clock*2.615)+.091*riffles.rg).rgb;
          float spume=smoothstep(.558,.809,.331*riffles.r+.284*riffles.g+.385*cells.r+.17*pow(abs(q.x),4.));
          vec3 pool=mix(vec3(.022,.057,.068),vec3(.216,.317,.353),.58*riffles.g+.42*cells.r);
          pool+=spume*vec3(.374,.392,.395)*(.354+.646*riffles.b);
          water.rgb=mix(pool,water.rgb,crest);
          water.a=mix(.996,water.a,crest);
        }
        float stream=abs(q.x+.047*sin(q.x*8.9+t*4.1)+.027*cos(q.x*15.31-t*13.3));
        float fracture=.45+.31*sin(q.x*17.83+.172*t)+.24*sin(q.x*31.621-t*.46);
        float seam=mix(1.,smoothstep(.173,.61,fracture),crest*.855);
        water.a*=mix(1.,1.-smoothstep(.716,1.015,stream),crest)*seam;
        gl_FragColor=water;
      }`}),a=new me(l,c);a.name="Spillway • falling water",a.renderOrder=3,n.scene.add(a),ex(n,e,i);const p=[];for(let d=0;d<3200;d++)p.push(i(-2.78,2.78),i(0,1),i(-1,1));const u=new Ee;u.setAttribute("position",new Xt(p,3));const S=new be({depthWrite:!1,transparent:!0,uniforms:{clock:n.time},vertexShader:`
      uniform float clock;
      varying float alpha;
      void main(){
        float life=fract(position.y+clock*(.74+.19*position.z));
        vec3 p=vec3(position.x+life*position.z,32.69+life*(1.-life)*(3.9+3.1*position.z),133.48+life*(2.3*position.z+.64)+sin(position.x*27.)*.76);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((32.+99.*life)/(-mv.z),1.,58.);
        alpha=.27*(1.-life)*(1.-.67*position.z*position.z);
      }`,fragmentShader:`
      varying float alpha;
      void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.07,1.09,1.13,alpha*(1.-smoothstep(.0,.5,d)));}
    `}),k=new go(u,S);k.rotation.y=e,k.frustumCulled=!1,k.renderOrder=4,n.scene.add(k)}function _2(n,t,e,i){const A=se(42231);function s(o,r=0){t.flush();const l=new en;l.name=o,l.position.y=r,n.scene.add(l);for(const c of Object.values(t))c.parent&&(c.parent=l)}s("River walk • bridges, lilies and spillways"),F2(t,A),z2(t,A),bc.forEach((o,r)=>{tx(t,o,r,A);const l=se(1524+53*r);for(let c=0;c<4;c++){const a={x:143.5*qn(o),z:143.5*ii(o),r:6.76};Yn(t,a,o+c*1.31,35.97,l(2.1,5.3),l(.69,1.43),.52,l,!1),r!==1&&r!==3&&Yn(t,{...a,r:6.34},o+c*1.56,r===4?45.96:43.87,2.75,1.64,.367,l,!1)}n.porches.push({x:143.5*qn(o),z:143.5*ii(o),datum:36.14,a:o,index:r})});for(const o of oA)X2(n,t,o,A);s("Houses of the water keepers",58);for(const[o,r]of Ns.entries()){r.damage=ok(1,o);const l={...r,hero:!1,satellite:!0,color:A(.94,1.22),bays:Math.max(7,Math.round(_*r.r/3.84))};e(t,l,A)}s("The broken circuit"),$2(t,A,e,i),t.flush()}function $2(n,t,e,i){for(const[A,s,o,r,l]of[[-2.13,179,10,.123,20.5],[1.58,165,7,.116,12.8]]){const c=2*s*qn(r/2),a=s*ii(r/2);for(let p=0;p<=o;p++){const u=A+r*p,S=Ht(0,0,u),k=p===0||p===o,d=S(0,0,s),f=l-t(28,37),h=(p===3||p===7)&&!k,m=k?t(4,12):t(.92,3.9),E=h?l+.18:l+m,J=d[0],y=d[2];if(At(n.dark,J,y,[[f-6,.04],[f-3,1],[f,2.11],[f+.38,2.91],[f+1.06,2.91],[f+1.35,2.53],[l-.85,2.95],[l+.18,3.31],[E,2.6],[E+.55,0]],16,.97),At(n.trim,J,y,[[l-1,2.92],[l-.61,3.6],[l,3.64],[l+.21,3.1]],24,.83),h||At(n.moss,J,y,[[E-.35,2.58],[E+.18,2.84],[E+.7,2.15],[E+1.07,0]],16,1.14),p>0&&p<o&&(p%3===1||p===o-1)){const I=s-140;for(const T of[-1,1])rt(n.dark,S(T*1.5,-3,134),S(T*1.45,f+7,s),1.96,1.22,.83,9),rt(n.trim,S(T*1.45,-1,136),S(T*1.4,l-1.91,s),1.49,.84,.71,8),rt(n.brass,S(T*1.5,l-3,141),S(T*1.36,f+6,s),.52,.26,.58,7);i(n,(T,q,x)=>S(-x,q+f+8,140+I/2+T),I,0,4.6,I*.78,l-f-8,!1)}if(h){At(n.dark,J,y,[[l-7,2.9],[l-4,4.5],[l-2,5.2],[l-.59,6.38],[l+.15,6.47],[l+.15,0]],24,.74);const R=Object.values(n).filter(x=>x.parent);n.flush();const T=R[0].parent,q=new en;q.position.y=l,T.add(q);for(const x of R)x.parent=q;e(n,{x:J,z:y,r:5.7,H:p===3?14.4:18.7,bays:9,hero:!1,rot:u,dome:2,satellite:!0,color:.88,damage:p===7?{tier:0,angle:u+.76,remote:!0,seed:3942,survival:.33,copper:!1}:null},t),n.flush();for(const x of R)x.parent=T}if(p<o){const I=Ht(0,0,u+r/2),R=(T,q,x)=>I(T,q+l-24-(h||p+1<o&&(p===2||p===6)?.42:0),x+a);i(n,R,c+.05,0,3.67,c-4.45,24,!1),H(n.moss,R,0,24.12,1.93,c,.62,1.22,1.21,.96);for(let T=0;T<32;T++){const q=t(-c/2,c/2),x=t(.25,6.3);rt(n.moss,R(q,24.55,2.37),R(q+t(-.47,.46),24.52-x,2.31),t(.13,.47),.023,t(.64,1.26),5)}for(const T of[-1,1])rt(n.dark,R(-c*.5,-3,T),R(c*.5,-4,T),.49,.34,.85,8)}else for(let I=0;I<6;I++)H(n.dark,S,2.1+1.04*I,l-3.04-I*.127,s,1.12,3.05-I*.35,4.69-I*.51,.79)}}}function tx(n,t,e,i){const s=143.5*qn(t),o=143.5*ii(t),r=36.14,l=e%3===1?9.3:7.12;At(n.dark,s,o,[[32.25,7.2],[33.91,7.34],[34.31,7.41],[35.26,6.91],[35.58,7.37],[35.88,7.41],[36,7.12],[r,6.8],[r,0]],64,.92),At(n.trim,s,o,[[35.62,7.41],[35.75,7.49],[35.88,7.44]],64,.93);const c=e%3===0?n.gold:e%2?n.copper:n.brass,a=e===1||e===3;for(let S=0;S<12;S++){const k=t+S*_/12,d=Bt(s,o,5.63,k,r),f=d[0],h=d[2],m=Ht(f,h,k),E=r+l;if(a&&S>=2&&S<=7){const y=i(1.08,l*.73);At(n.trim,f,h,[[r-.02,.68],[r+.44,.68],[r+.61,.42],[r+y,.36],[r+y+.096,0]],12,.71),Ye(n.dark,m,0,r+y-.133,0,.64,.294,.65,.78,i,.32);for(let I=0;I<18;I++){const R=i(.18,.89);Ye(I%3?n.shell:n.moss,m,i(-1.53,1.41),r-.08,i(-3.34,.51),R,i(.16,.58),R*i(.67,1.51),i(.48,.83),i,.35)}continue}if(At(n.trim,f,h,[[r-.07,.68],[r+.36,.68],[r+.49,.55],[r+.62,.49],[r+.77,.39],[E-1.2,.32],[E-.96,.36],[E-.69,.57],[E-.57,.68],[E-.24,.76]],12,.82),At(n.brass,f,h,[[r+.56,.54],[r+.68,.55],[r+.73,.46]],12,.86),At(n.gold,f,h,[[E-1.29,.35],[E-1.12,.39],[E-.98,.38]],12,.88),H(n.trim,m,0,E-.36,0,1.68,.54,1.64,.87,1.18,0,1.18),Wo(n,f,h,.589,E-.679,.294,12,.916,0,_,.153),Wo(n,f,h,.689,r+.042,.289,12,.81),a&&S===1)continue;const J=Ht(s,o,k+Ea/12);for(let y=-3;y<=3;y++)H(n.trim,J,y*.392,r,5.53,.153,.82,.166,.84);if(H(n.trim,J,0,r+.82,5.53,3.08,.18,.35,.82),Br(n,J,0,r+.829,5.715,3.078,.163),S%2===0){const y=J(0,0,5.53);eA(n,y[0],r+1.01,y[2],1.44,k)}for(let y=0;y<10;y++){const I=(y+.5)*Ea/10,R=(T,q,x)=>J(T*qn(I)-q*ii(I)-1.36*ii(I),E-1.75+T*ii(I)+q*qn(I)+1.36*qn(I),5.46+x);H(n.shell,R,0,0,0,.57,.51,1.17,.89,1.17)}}const p=r+l;if(a){const S=t+8*_/12,k=t+13*_/12;At(n.trim,s,o,[[p-.38,4.94],[p-.38,6.44],[p+.21,6.72],[p+.69,6.88],[p+.76,4.67],[p-.38,4.94]],27,.81,S,k);for(let d=0;d<22;d++){const f=S+(k-S)*(d+.5)/22,h=Bt(s,o,5.86,f,p);Ye(d%5?n.dark:n.moss,Ht(h[0],h[2],f),0,p+.68,0,.67,i(.23,1.29),1.38,.94,i,.29),d%2===1&&rt(n.brass,h,Bt(s,o,i(1.3,4.27),f+.16,p+i(2.1,4.98)),.14,.074,.61,6)}return}At(n.trim,s,o,[[p-.29,0],[p-.29,6.17],[p-.15,6.54],[p+.09,6.71],[p+.44,6.68],[p+.77,7.11],[p+1.05,7.11],[p+1.17,6.91]],60,.87),At(n.brass,s,o,[[p+.37,6.74],[p+.59,6.99]],60,.99),Wo(n,s,o,6.729,p+.091,.297,60,.99),Wo(n,s,o,7.13,p+.784,.251,60,.915);const u=[[1.01,6.86],[1.23,7.17],[1.55,6.76],[1.94,6.42],[2.6,6.15],[3.26,5.81],[4.31,5.03],[5.22,4.01],[6,2.64],[6.58,1.54],[6.98,.7],[7.12,0]];At(c,s,o,u.map(([S,k])=>[p+S,k]),72,1.08);for(let S=0;S<24;S++){const k=t+S*_/24;for(let d=1;d<u.length;d++){const f=h=>Bt(s,o,u[h][1]+.043,k,p+u[h][0]+.028);rt(n.brass,f(d-1),f(d),.075,.071,S%2?.78:1.13,5)}}At(n.brass,s,o,[[p+6.91,.76],[p+7.17,.64],[p+7.26,.31],[p+7.73,.13],[p+8.1,.43],[p+8.51,.27],[p+9.68,0]],18,.88);for(let S=0;S<165;S++){const k=t+i(0,_),d=i(.52,4.2)*(.67+.44*qn(5*k)),f=Bt(s,o,7.43,k,35.96),h=Bt(s,o,7.57,k+.024*qn(k*12),36-d);rt(n.moss,f,h,i(.09,.26),.012,i(.68,1.22),5)}}function ex(n,t,e){const i=new SS,A=new Hr(1);i.setAttribute("position",A.getAttribute("position"));const s=7200,o=new Float32Array(s*4);for(let c=0;c<s;c++)o.set([e(-1,1),e(),e(-1,1),e()],c*4);i.instanceCount=s,i.setAttribute("seed",new js(o,4));const r=new be({depthWrite:!1,transparent:!0,uniforms:{time:n.time},vertexShader:`
      attribute vec4 seed;
      varying float opacity;
      uniform float time;
      void main(){
        float t=fract(time/2.104+seed.y);
        float age=t*2.104;
        float f=(.33+seed.w*seed.w*1.3)*t;
        float lane=seed.x*(2.94-.49*sin(3.14159*t)+.73*t)+.22*t*sin(seed.x*23.+seed.y*26.);
        vec3 p=vec3(lane+seed.z*.54*f,53.95-4.905*age*age+.21*f*seed.z,124.29+4.52*age+seed.z*f);
        float radius=.0036+.017*seed.w;
        p+=position*radius;
        p+=position.z*radius*vec3(0.,-age*6.2,2.7);
        float filaments=.48+.263*sin(seed.x*17.83+.172*t)+.257*sin(seed.x*31.621-t*.46);
        opacity=.326*smoothstep(.02,.253,t)*(.45+.55*seed.w)*(.26+.91*filaments);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float opacity;
      void main(){gl_FragColor=vec4(1.33,1.321,1.27,opacity);}
    `}),l=new me(i,r);l.frustumCulled=!1,l.renderOrder=4,l.rotation.y=t,l.name="Spillway • fine cascade droplets",n.scene.add(l)}const{sin:Yc,cos:k1,min:nx,max:Sk}=Math;function f1(n,t,e=0){return(i,A,s)=>Pe(n.a(t+i*n.dir),n.R+s,A+e)}function ix(n,t,e){for(const i of t.run){const{from:A,to:s,y:o,deep:r,i:l}=i,c=(A+s)*.5,a=s-A,p=f1(t,c),u=.22*Yc(3.14*l/5)+e(-.42,.42),S=l%2?[-2.24,u,2.24]:[-2.24,u*.74-.77,u*.71+.77,2.24];for(let k=1;k<S.length;k++){const d=S[k-1],f=S[k],h=(d+f)*.5,m=e()<.046,E=o-e(0,.006)-(m?.018:0),J=e(.72,1.02);H(n.dark,p,0,E-t.rise-.165,h,a+.008,t.rise+.096,f-d-.007,.98),H(n.terrace,p,.001*t.dir,E-.059,h,a-.003,.059,f-d-.009,J);const y=m?.21:0;H(n.trim,p,(-a/2+.003)*t.dir,E-.038,h+y/2,.023,.031,f-d-.013-y,J*.73,.83,.004*t.dir),r&&k===1&&H(n.brass,p,0,o+.002,0,.029,.006,3.25,.56)}for(const k of[-1,1]){const d=k*(t.half-.16),f=r?0:t.rise/a,h=(m,E,J)=>p(m,E+f*t.dir*m,J);if(H(n.dark,h,0,o-.64,d,a+.011,.72,.437,.98),H(n.trim,h,0,o+.067,d,a+.004,.119,.513,e(.66,.9)),H(n.trim,h,0,o+.322,d,a+.004,.076,.253,.86),H(n.brass,h,0,o+.398,d,a+.005,.019,.147,.72),l%TA===1||r){const[m,,E]=p(0,0,d);At(n.trim,m,E,[[o+.155,.099],[o+.199,.095],[o+.228,.054],[o+.278,.051],[o+.304,.089],[o+.337,.091]],8,.87)}if(l===1||l===t.run.length||r||l%(18*TA)===0){H(n.dark,p,0,o-.11,d,.58,.56,.628,.86,.83),H(n.shell,p,0,o+.32,d,.454,.78,.472,.84,.87),H(n.trim,p,0,o+1.044,d,.523,.172,.54,.93,1.09),H(n.brass,p,0,o+1.213,d,.35,.047,.38,.78);const[m,,E]=p(0,0,d);l===1||l===t.run.length||r?eA(n,m,o+1.26,E,1.29,t.a(c)):At(n.trim,m,E,[[o+1.22,.173],[o+1.31,.19],[o+1.46,.082],[o+1.54,0]],8,.81)}if(e()<.26/TA){const m=e(.19,1.24);rt(n.moss,p(0,o+.119,k*2.36),p(.13,o-m,k*2.45),.086,.01,.78,6)}}}}function Ax(n,t,e,i){const A=se(4832+Math.floor(t.R*584)+t.dir);for(let s=0;s<t.length/.76;s++){const o=A(1.21,t.length-.16),r=t.y(o)-.31;if(r-e<1.77||A()<.43)continue;const l=A()>.18?1:-1,c=t.R+l*2.08;Yn(n,{x:0,z:0,r:c},t.a(o),r,nx(r-e-.67,A(.52,3.14)),A(.4,1.29),.217*l,A,!1)}for(const{x:s,span:o,height:r,center:l}of t.bays){const c=f1(t,l,e);if(r){i(n,c,o+.018,0,3.75,o-1.83,r,!1);for(const a of[-1,1])H(n.moss,c,0,r-.18,a*2.083,o+.039,.13,.33,.836),H(n.dark,c,0,r+.344,a*2.097,o+.024,.21,.36,.97);for(const a of[-1,1])H(n.dark,c,o*.487,0,a*1.82,.986,r-.38,.51,.83,.74),H(n.trim,c,o*.487,.045,a*1.88,1.37,.92,.92,.66,.85)}for(let a=0;a<6;a++){const p=s+(a+.5)*o/6,u=Sk(t.y(p-o/12)-e-.198,.025),S=Sk(t.y(p+o/12)-e-.198,.025),k=f1(t,p,e),d=(f,h,m)=>k(f,r-.07+h*((u+S)*.5-r+.07+f*t.dir*(S-u)*6/o),m);H(n.dark,d,0,0,0,o/6+.014,1,3.98,.92);for(const f of[-1,1]){const h=(m,E,J)=>k(m,(u+S)*.5+E+m*t.dir*(S-u)*6/o,J);H(n.trim,h,0,-.6,f*1.99,o/6+.011,.215,.31,.65),H(n.moss,h,0,-.41,f*1.96,o/6+.009,.12,.29,.78)}}}}function J1(n,t,e,i,A){const[s,,o]=t;At(n.dark,s,o,[[e-.24,.42],[e+.21,.44],[e+.37,.29],[e+.83,.253],[e+1.01,.34]],8,.8),At(n.trim,s,o,[[e+.99,.31],[e+1.13,.424],[e+1.24,.409],[e+1.32,.295],[e+1.32,0]],8,.94),A&&eA(n,s,e+1.323,o,1.24,i)}function sx(n,t,e,i){const A=t.angle,s=(t.inner+t.outer)*.5,o=t.y,r=t.outer-t.inner,l=t.half*2*s,c=(S,k,d)=>Pe(A+S/s,s+d,k),a=t.exit?o+.054:o;H(n.dark,c,0,o-1.09,0,l+.06,1.04,r,.86);for(let S=0;S<3;S++)for(let k=0;k<8;k++)H(n.terrace,c,(S-1)*l/3,a-.135,((k+.5)/8-.5)*r,l/3-.013,.137,r/8-.013,i(.76,1.08));for(const S of[-1,1]){const k=S*(r/2-.184);if(!(S===-1&&t.exit)){H(n.dark,c,0,o-.78,k,l,.41,.74,.83),H(n.trim,c,0,a,k,l,.14,.43,.86),H(n.trim,c,0,a+.322,k,l,.09,.29,.91);for(let d=-4;d<=4;d++)H(n.shell,c,d*l/10,a+.089,k,.176,.253,.211,.96,.68);for(const d of[-1,1])J1(n,c(d*(l/2-.21),o,k),a,A,!0)}}for(let S=0;S<2;S++){const k=S===0?t.dir:-t.dir,d=k*(l/2-.16),f=t.exit?-r*.5+2.28:-r*.5,h=r*.5-(k===t.dir?0:4.38);if(!t.exit&&k===-t.dir)continue;const m=(f+h)/2;H(n.dark,c,d,a-.76,m,.62,.73,h-f,.84),H(n.trim,c,d,a,m,.455,.17,h-f,.93),H(n.trim,c,d,a+.322,m,.268,.077,h-f,.93),H(n.brass,c,d,a+.399,m,.163,.018,h-f,.82);for(let E=f+.19;E<h;E+=.49)H(n.trim,c,d,a+.16,E,.188,.176,.183,.87,.86);J1(n,c(d,o,f),a,A,!0),k!==t.dir&&J1(n,c(d,o,h),a,A,!1)}const p=o-.99;for(const S of[-1,1])for(const k of[-1,1]){const d=k*(r/2-.94);if(t.exit&&k<0)continue;const[f,,h]=c(S*(l*.5-.84),0,d);At(n.dark,f,h,[[e-.14,1.18],[e+.74,1.12],[e+.94,.91],[e+1.31,.75],[p-1.84,.65],[p-.48,1.12],[p,1.37]],10,.88),At(n.trim,f,h,[[e+.62,1.19],[e+.85,1.18],[e+1.05,.91]],10,.73),At(n.trim,f,h,[[p-1.32,.91],[p-1.1,1.12],[p-.55,1.26],[p-.39,1.17]],10,.68)}const u=c(0,a+.004,0);for(const S of[1.22,1.278,1.54])At(n.brass,u[0],u[2],[[a+.004,S],[a+.012,S],[a+.012,S-.041],[a,S-.041]],48,.83);for(let S=0;S<12;S++){const k=S*_/12;n.brass.tri(c(Yc(k-.19)*.28,a+.012,k1(k-.19)*.28),c(Yc(k+.19)*.28,a+.012,k1(k+.19)*.28),c(Yc(k)*(S%3?.73:1.11),a+.012,k1(k)*(S%3?.73:1.11)),.86)}}function ox(n,t,e){t.flush();const i=new en;i.name="The pilgrim stairs • stone flights and vaulted landings";for(const s of Object.values(t))s.parent&&(s.parent=i);const A=se(24881);for(const s of bn){const o=s.first.bottom;for(const r of s.parts)r.type==="stairs"?(Ax(t,r,o,e),ix(t,r,A)):sx(t,r,o,A);t.flush()}n.scene.add(i)}function rx(n,t){const e=new tA({vertexColors:!0,roughness:.94});return e.name="Willow bark • furrows, lichens and rain moss",e.customProgramCacheKey=()=>"oak-wood-v2",e.onBeforeCompile=i=>{Object.assign(i.uniforms,{oakBark:{value:n.map},oakRelief:{value:n.normalMap},oakMoss:{value:t.map},oakLichen:{value:t.normalMap}});const A=`varying vec3 vWoodP; varying vec3 vWoodN;
`;i.vertexShader=A+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWoodP=position;
      vWoodN=normal;
    `),i.fragmentShader=A+`
      uniform sampler2D oakBark;
      uniform sampler2D oakRelief;
      uniform sampler2D oakMoss;
      uniform sampler2D oakLichen;
      vec3 oakProject(sampler2D t,vec3 p,vec3 wt) {
        return texture2D(t,p.zy).rgb*wt.x+texture2D(t,p.xz).rgb*wt.y+texture2D(t,p.xy).rgb*wt.z;
      }
      vec3 oakBump(sampler2D t,vec3 p,vec3 wt) {
        vec2 a=texture2D(t,p.zy).xy*2.-1.;
        vec2 b=texture2D(t,p.xz).xy*2.-1.;
        vec2 c=texture2D(t,p.xy).xy*2.-1.;
        return vec3(0.,a.y,a.x)*wt.x+vec3(b.x,0.,b.y)*wt.y+vec3(c,0.)*wt.z;
      }
    `+i.fragmentShader.replace("#include <map_fragment>",`
          vec3 nOak=normalize(vWoodN);
          vec3 wtOak=pow(abs(nOak),vec3(4.));
          wtOak/=max(.001,wtOak.x+wtOak.y+wtOak.z);
          vec3 oakPosition=vWoodP+sin(vWoodP.xzy*.38+vWoodP.zyx*.25)*.48+sin(vWoodP.yzx*1.6)*.071;
          oakPosition.xz+=vec2(.38,-.33)*sin(.57*oakPosition.y);
          vec3 bp=oakPosition*vec3(.37,.29,.37);
          vec3 mp=oakPosition*.38;
          vec3 wood=oakProject(oakBark,bp,wtOak)*vec3(1.49,1.56,1.60);
          vec3 bryophyte=oakProject(oakMoss,mp,wtOak);
          float grove=texture2D(oakMoss,(vWoodP.xz+vWoodP.y*vec2(.52,.19))*.052).g;
          float stripe=texture2D(oakBark,vec2(vWoodP.x+vWoodP.z,vWoodP.y*.45)*.09).r;
          float humidity=clamp(.87-.07*vWoodP.y,0.,.87);
          float wetness=.54*nOak.y+.35*humidity+.12*nOak.z+1.55*grove+.7*stripe+.67*bryophyte.g;
          float mossAmount=smoothstep(.69,1.09,wetness);
          vec3 plant=bryophyte*vec3(.51,.696,.324)*(.73+1.37*grove);
          vec3 lichen=mix(vec3(1.),vec3(1.45,1.62,1.36),smoothstep(.19,.29,grove+stripe*.58));
          vec3 patina=oakProject(oakBark,bp*3.17,wtOak);
          vec3 flake=clamp(vec3(.67)+patina*vec3(5.8,7.1,9.2),vec3(.69),vec3(1.81));
          float bloom=smoothstep(.36,.49,grove+stripe*.43+bryophyte.g*.71)*.52;
          vec3 oldWood=mix(wood*lichen*flake,plant*vec3(1.21,.96,.98),bloom);
          float highWater=1.-smoothstep(.07,.47,vWoodP.y+.112*patina.g-.32*grove);
          mossAmount*=1.-.63*highWater;
          diffuseColor.rgb*=mix(oldWood,plant,mossAmount)*mix(vec3(1.),vec3(.39,.5,.52),highWater);
        `).replace("#include <normal_fragment_maps>",`
          roughnessFactor=mix(roughnessFactor,.326,highWater);
          vec3 bOak=oakBump(oakRelief,bp,wtOak)+.42*oakBump(oakRelief,bp*3.17,wtOak);
          vec3 mOak=oakBump(oakLichen,mp,wtOak);
          vec3 perturbOak=mix(bOak*1.3,mOak*.95,mossAmount);
          perturbOak-=nOak*dot(nOak,perturbOak);
          normal=normalize(normal+mat3(viewMatrix)*perturbOak);
        `)},e}const ax=`
  uniform float uTreeClock;
  varying vec2 vOakUV;
  float oakWave(float phase,float freq){return sin(phase+freq*uTreeClock)-sin(phase);}
`,lx=`
  #include <begin_vertex>
  vOakUV=uv;
  #ifdef USE_INSTANCING
    mat3 bOak=mat3(instanceMatrix);
    vec3 oPos=(instanceMatrix*vec4(position,1.)).xyz;
    float weight=smoothstep(0.,2.9,length(position));
    float small=smoothstep(.35,1.2,length(bOak[0]));
  #else
    vec3 oPos=position;
    float weight=uv.y;
    float small=1.;
  #endif
  float wLong=oakWave(.23*oPos.x+.31*oPos.z+.08*oPos.y,.97);
  float wLocal=oakWave(.94*oPos.z-.4*oPos.x+.33*oPos.y,2.31);
  float wLeaf=oakWave(5.3*oPos.x+.98*oPos.z+oPos.y,4.32+1.5*sin(oPos.z*.1));
  vec3 windOak=vec3(.088*wLong+.031*wLocal,.019*wLocal+.027*wLeaf*uv.y,.046*wLong-.017*wLocal);
  windOak*=weight*(.27+.73*small);
  #ifdef USE_INSTANCING
    transformed+=(windOak*bOak)/vec3(dot(bOak[0],bOak[0]),dot(bOak[1],bOak[1]),dot(bOak[2],bOak[2]));
  #else
    transformed+=windOak;
  #endif
`;function tr(n,t=!1,e=!1){const i=new tA({vertexColors:!0,side:t?Yi:ce,roughness:t?.94:e?.56:.69});return i.name=t?"Young twigs • gust response":e?"Ivy • lobed leaves":"Live oak • translucent folded leaves",i.customProgramCacheKey=()=>t?"oak-tip-v2":e?"oak-ivy-v2":"oak-leaf-v2",i.onBeforeCompile=A=>{A.uniforms.uTreeClock=n,A.vertexShader=ax+A.vertexShader.replace("#include <begin_vertex>",lx),e&&(A.defines.OAK_IVY=1,A.vertexShader=A.vertexShader.replace("float weight=uv.y;","float weight=uv.y*.095;")),!t&&(A.fragmentShader=`varying vec2 vOakUV;
`+A.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float pixLeaf=max(fwidth(vOakUV.x),.013);
        float vein=(1.-smoothstep(.005,.015+pixLeaf,abs(vOakUV.x-.5)))*(.018/pixLeaf);
        float skew=abs(vOakUV.x-.5);
        float cell=abs(fract(6.74*vOakUV.y-3.93*skew+.44)-.5);
        float branches=(1.-smoothstep(.027,.09+4.*pixLeaf,cell))*(1.-smoothstep(.076,.307,pixLeaf));
        float margin=smoothstep(.266,.478,skew+.162*abs(2.*vOakUV.y-1.));
        diffuseColor.rgb*=vec3(1.186,.914,.846)+.22*vein*vec3(.86,.93,.63)
          +(.143*branches+.12*margin)*vec3(1.09,.97,.58);
        #ifdef OAK_IVY
          float cu=abs(vOakUV.x-.5), cv=vOakUV.y;
          float deltaIvy=min(abs(cv-.07-.76*cu),min(abs(cv-.16-1.6*cu),abs(cv-.31-2.24*cu)));
          float smallIvy=(1.-smoothstep(.007,.024+pixLeaf*.59,deltaIvy))*(1.-smoothstep(.1,.5,cu));
          float ink=clamp((smallIvy*.76+vein)*(.054/pixLeaf),0.,.97);
          diffuseColor.rgb*=vec3(1.09,.91,.74)+ink*vec3(.41,.28,.14);
        #endif
      `).replace("#include <lights_fragment_begin>",`
        #include <lights_fragment_begin>
        #if NUM_DIR_LIGHTS > 0
          float backLeaf=clamp(-dot(geometryNormal,directLight.direction),0.,1.);
          float glowLeaf=pow(clamp(dot(-geometryViewDir,directLight.direction),0.,1.),4.);
          vec3 transLeaf=directLight.color*diffuseColor.rgb*vec3(1.56,1.154,.611)*RECIPROCAL_PI;
          reflectedLight.directDiffuse+=transLeaf*(.112+backLeaf*(.392+glowLeaf*.756));
        #endif
      `))},i}const{sin:On,cos:er,floor:Bi,min:hi,max:yn,sqrt:nr,abs:io,PI:cx}=Math,ir=Z,di=(n,t,e)=>n+(t-n)*e,Fc=n=>yn(0,hi(1,n)),E1=n=>n*n*(3-2*n);function us(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)*23283064365386963e-26}function SA(n,t,e){const i=Bi(n),A=Bi(t),s=Bi(e),o=i+173*A+31723*s;return n=E1(n-i),t=E1(t-A),e=E1(e-s),di(di(di(us(o),us(o+1),n),di(us(o+173),us(o+174),n),t),di(di(us(o+31723),us(o+31724),n),di(us(o+31896),us(o+31897),n),t),e)}function px(n,t,e){const i=n+.64*On(.49*e+.39*t)+.18*On(e*1.15+t*.78),A=e+.55*On(.19*t+.5*n)+.17*On(n*1.42-t*.92),s=io(SA(i*.84,.146*t,A*.84)-.5),o=io(SA(i*1.87,.29*t,A*1.87)-.5),r=On(n*1.3+e*.98+t*.28+On(n*.17+e*.42));return-.22*yn(0,1-s*7)-.12*yn(0,1-o*8)+r*.074}function uk(n,t,e){const i=nr(n*n+e*e),A=.026*t+.081*On(.28*t),s=n*er(A)+e*On(A),o=e*er(A)-n*On(A),r=Fc((24-i)*.09)*Fc((45-t)*.09),l=SA(.75*s,.18*t,.75*o),c=SA(.38*s,.065*t,.38*o),a=SA(1.9*s,.43*t,1.9*o),p=SA(1.27*n,.9*t,1.27*e),u=px(s,t,o);return[(.12+1.05*r)*(c-.5)+(.11+.44*r)*(l-.5)+(.072+.16*r)*(a-.5)+.13*(p-.5)+u*(r*.82+.09),.72+.25*l+.24*c+.2*a+u*.89+.12*p]}function m1(n,t=!1){const e=new Ee;return e.setIndex(n.i),e.setAttribute("position",new Xt(n.p,3)),e.setAttribute("color",new Xt(n.c,3)),n.uv&&e.setAttribute("uv",new Xt(n.uv,2)),t?e.setAttribute("normal",new Xt(n.n,3)):e.computeVertexNormals(),e}class Sx{constructor(t){this.step=t,this.origin=new ir(-33,-3,-33);const e=this.nx=Math.ceil(66/t)+1,i=this.ny=Math.ceil(64/t)+1;this.field=new Float32Array(e*i*e).fill(6)}skin(t,e){const{step:i,nx:A,ny:s,origin:o,field:r}=this,l=On(t),c=er(t),a=(e-o.y)/i,p=Bi(a),u=a-p,S=A*s,k=h=>{const m=(h*l-o.x)/i,E=(h*c-o.z)/i,J=Bi(m),y=Bi(E),I=m-J,R=E-y,T=J+p*A+y*S;function q(x){return di(di(r[x],r[x+1],I),di(r[x+A],r[x+A+1],I),u)}return di(q(T),q(T+S),R)};let d=2;for(;d<29&&k(d)<0;)d+=.25;let f=d-.25;for(let h=0;h<7;h++){const m=.5*(d+f);k(m)<0?f=m:d=m}return new ir(l*d,e,c*d)}epiphyte(t,e){const i=this.skin(t,e),[A]=uk(i.x,i.y,i.z);return i.x+=A*On(t),i.z+=A*er(t),i}wound(t,e,i,A,s){const o=this.skin(t,e),{step:r,nx:l,ny:c,field:a,origin:p}=this,u=On(t),S=er(t),k=A+i+1.35,d=Bi((o.x-p.x)/r),f=Bi((e-p.y)/r),h=Bi((o.z-p.z)/r),m=Math.ceil(k/r);for(let E=yn(0,h-m);E<hi(l,h+m);E++)for(let J=yn(0,f-m);J<hi(c,f+m);J++){const y=E*r+p.z-o.z,I=J*r+p.y-e;for(let R=yn(0,d-m);R<hi(l,d+m);R++){const T=R*r+p.x-o.x,q=R+l*(J+c*E),x=T*S-y*u-I*s,g=T*u+y*S+.24*I,V=.19*(SA(T*1.3,I*.85,y*1.3)-.5),M=nr(x*x+(i*I/A)**2)+V,b=nr((M-i*1.32)**2+g*g)-i*.39,j=nr(M*M+(.7*g-.18)**2)-i,O=i*.74,K=hi(a[q],b)-yn(0,O-io(a[q]-b))**2*.25/O;a[q]=yn(K,-j)+yn(0,O*.4-io(K+j))**2*.625/O}}}graft(t,e,i=.4){const{step:A,field:s,nx:o,ny:r,origin:l}=this,c=o*r;for(let a=1;a<t.length;a++){const p=t[a-1].clone().sub(l),u=t[a].clone().sub(l),S=e[a-1],k=e[a]-S,d=u.x-p.x,f=u.y-p.y,h=u.z-p.z,m=1/yn(1e-6,d*d+f*f+h*h),E=hi(i,.42*yn(e[a],S)),J=yn(S,e[a])+E+2*A,y=(M,b)=>yn(0,Bi((hi(M,b)-J)/A)),I=(M,b,j)=>hi(j-1,Math.ceil((yn(M,b)+J)/A)),R=y(p.x,u.x),T=I(p.x,u.x,o),q=y(p.y,u.y),x=I(p.y,u.y,r),g=y(p.z,u.z),V=I(p.z,u.z,o);for(let M=g;M<=V;M++){const b=M*A-p.z;for(let j=q;j<=x;j++){const O=j*A-p.y,K=O*f+b*h;let w=M*c+j*o+R;for(let N=R;N<=T;N++,w++){const X=N*A-p.x,D=yn(0,hi(1,(K+X*d)*m)),st=X-d*D,St=O-f*D,nt=b-h*D,at=nr(st*st+St*St+nt*nt)-S-k*D,v=s[w],$=yn(0,E-io(at-v));s[w]=hi(v,at)-$*$*.25/E}}}}}surface(){const{step:t,nx:e,ny:i,field:A,origin:s}=this,o=e*i,r=new Int32Array(2*o).fill(-1),l=[0,1,e,e+1,o,o+1,o+e,o+e+1],c=[];for(let f=0;f<8;f++)for(let h=1;h<=4;h*=2)f&h||c.push([f,f+h]);const a=Array.from({length:256},(f,h)=>c.filter(([m,E])=>(h>>m^h>>E)&1)),p=[],u=[],S=[],k=new Float32Array(8);function d(f,h,m,E,J){h<0||m<0||E<0||(J?S.push(f,E,m,m,h,f):S.push(f,h,m,m,E,f))}for(let f=0;f<e-1;f++){const h=(f&1)*o,m=o-h;r.fill(-1,h,h+o);for(let E=0;E<i-1;E++){let J=e*E,y=o*f+J;for(let I=0;I<e-1;I++,J++,y++){let R=0;if(A[y]<0&&(R=1),A[y+1]<0&&(R|=2),A[y+e]<0&&(R|=4),A[y+e+1]<0&&(R|=8),A[y+o]<0&&(R|=16),A[y+o+1]<0&&(R|=32),A[y+o+e]<0&&(R|=64),A[y+o+e+1]<0&&(R|=128),R===0||R===255)continue;for(let nt=0;nt<8;nt++)k[nt]=A[y+l[nt]];let T=0,q=0,x=0;const g=a[R];for(const[nt,at]of g){const v=k[nt]/(k[nt]-k[at]);T+=(nt&1)+(at-nt===1?v:0),q+=(nt>>1&1)+(at-nt===2?v:0),x+=(nt>>2&1)+(at-nt===4?v:0)}const V=1/g.length;T=s.x+t*(I+T*V),q=s.y+t*(E+q*V),x=s.z+t*(f+x*V);const M=k;let b=M[1]-M[0]+M[3]-M[2]+M[5]-M[4]+M[7]-M[6],j=M[2]-M[0]+M[3]-M[1]+M[6]-M[4]+M[7]-M[5],O=M[4]-M[0]+M[5]-M[1]+M[6]-M[2]+M[7]-M[3];const K=1/yn(1e-5,nr(b*b+j*j+O*O));b*=K,j*=K,O*=K;const[w,N]=uk(T,q,x);let X=1;for(let nt=1;nt<=3;nt++){const at=nt*nt*1.75,v=I+Math.round(at*b),$=E+Math.round(at*j),ut=f+Math.round(at*O);v>=0&&v<e&&$>=0&&$<i&&ut>=0&&ut<e&&(X*=.75+.25*Fc((A[v+$*e+ut*o]+t*.7)/(t*at)))}const D=N*(.47+.53*Fc(q*.72+.04))*X,st=p.length/3;r[h+J]=st,p.push(T+b*w,q+j*w,x+O*w),u.push(D,D*(.97+.06*N),D*(.94+.08*N));const St=!(R&1);E&&f&&(R^R>>1)&1&&d(st,r[h+J-e],r[m+J-e],r[m+J],St),f&&I&&(R^R>>2)&1&&d(st,r[m+J],r[m+J-1],r[h+J-1],St),I&&E&&(R^R>>4)&1&&d(st,r[h+J-1],r[h+J-1-e],r[h+J-e],St)}}}return this.field=null,m1({p,c:u,i:S})}}class ma{constructor(t=!1){this.p=[],this.c=[],this.i=[],this.close=t}tube(t,e,i,A=[1,1,1],s=.05,o=0){const r=this.p.length/3,l=new ir,c=new ir,a=new ir;for(let p=0;p<t.length;p++){const u=t[p];l.subVectors(t[hi(p+1,t.length-1)],t[yn(0,p-1)]).normalize(),p||c.set(0,io(l.y)>.9?0:1,io(l.y)>.9?1:0),a.crossVectors(l,c).normalize(),c.crossVectors(a,l).normalize();for(let S=0;S<i;S++){const k=2*cx*S/i,d=s*(.63*On(k*3+o+p*.11)+.48*On(k*5+p*.14-o)+.26*On(k*7-p*.19)),f=e[p]*(1+d),h=er(k)*f,m=On(k)*f;this.p.push(u.x+c.x*h+a.x*m,u.y+c.y*h+a.y*m,u.z+c.z*h+a.z*m);const E=(1+d)*(.87+.13*hi(1,p*.8));if(this.c.push(A[0]*E,A[1]*E,A[2]*E),p){const J=r+p*i+S,y=r+p*i+(S+1)%i;this.i.push(J-i,y-i,J,J,y-i,y)}}}if(this.close)for(const p of[0,t.length-1]){const u=t[p],S=e[p];if(S<.046)continue;const k=new ir().subVectors(u,t[p?p-1:1]).normalize();let d=r+p*i;if(S>.32){const m=this.p.length/3,E=u.clone().addScaledVector(k,S*.55);for(let J=0;J<i;J++){const y=(d+J)*3;this.p.push(E.x+.71*(this.p[y]-u.x),E.y+.71*(this.p[y+1]-u.y),E.z+.71*(this.p[y+2]-u.z)),this.c.push(...A);const I=(J+1)%i;p?this.i.push(d+J,d+I,m+J,m+J,d+I,m+I):this.i.push(d+J,m+J,d+I,m+J,m+I,d+I)}d=m}const f=this.p.length/3,h=u.clone().addScaledVector(k,S*.82);this.p.push(h.x,h.y,h.z),this.c.push(...A);for(let m=0;m<i;m++){const E=(m+1)%i;p?this.i.push(f,d+m,d+E):this.i.push(f,d+E,d+m)}}}finish(){return m1(this)}}function ki(n,t,e){const i=new sc(n),A=[],s=[],o=(n.length-1)*e;for(let r=0;r<o;r++){const l=Bi(r/e),c=r/e-l;A.push(i.getPoint(r/o)),s.push(di(t[l],t[l+1],c))}return A.push(n.at(-1)),s.push(t.at(-1)),[A,s]}const{sin:fi,cos:ux,sqrt:hk,min:hx,max:dk,PI:Ji}=Math,Fn=Z,Ei=new Fn(0,1,0),ya=Ji*(3-hk(5)),vi=(n,t,e)=>new Fn(fi(n)*t,e,ux(n)*t),Ia=(n,t)=>vi(n,hk(dk(0,1-t*t)),t),kk=n=>dk(0,hx(1,n)),hs=["#386438","#4a672d","#306044","#407442","#657e34","#385d39","#5e7132","#667f37"].map(n=>new wt(n));class Ra{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}add(t,e,i,A,s,o,r=1,l=.25,c=1){const a=this.p.length/3;e.normalize();const p=new Fn().crossVectors(i,e).normalize(),u=new Fn().crossVectors(e,p).normalize(),S=t.clone().addScaledVector(e,.45*A).addScaledVector(u,-l*s*.5),k=t.clone().addScaledVector(e,A),d=S.clone().addScaledVector(p,s*.5),f=S.clone().addScaledVector(p,-s*.5),h=(m,E,J,y,I)=>{this.p.push(m.x,m.y,m.z),this.n.push(E.x,E.y,E.z);const R=r*J;this.c.push(o.r*R,o.g*R,o.b*R),this.uv.push(y,I*c)};h(t,u.clone().addScaledVector(e,.12).normalize(),.73,.5,0),h(k,u.clone().addScaledVector(e,-.23).normalize(),1.18,.5,1),h(d,u.clone().addScaledVector(p,l).normalize(),.99,1,.45),h(f,u.clone().addScaledVector(p,-l).normalize(),1.03,0,.45),this.i.push(a,a+1,a+2,a,a+3,a+1)}helix(t,e,i,A,s,o,r,l){const c=this.p.length/3;e.normalize();const a=new Fn().crossVectors(i,e).normalize(),p=new Fn().crossVectors(e,a).normalize(),u=(d,f)=>{const h=d*(1+l*.2),m=t.clone().addScaledVector(e,f*A).addScaledVector(a,(h+l*f*f*.24)*s);m.addScaledVector(p,s*(.089*fi(Ji*f)-.13*d*d-.28*f*f+.22*d*l));const E=p.clone().addScaledVector(e,.61*f-.18).addScaledVector(a,.35*d-.16*l).normalize(),J=r*(.81+.28*f+.19*Math.abs(d));this.p.push(m.x,m.y,m.z),this.n.push(E.x,E.y,E.z),this.c.push(o.r*J*(1+.23*f),o.g*J,o.b*J),this.uv.push(.5+d*.85,f)};u(0,.25);const S=[[0,0],[-.17,-.083],[-.36,-.024],[-.39,.102],[-.33,.186],[-.57,.467],[-.36,.435],[-.19,.396],[-.12,.719],[0,1],[.163,.634],[.21,.388],[.381,.43],[.56,.48],[.32,.178],[.39,.058],[.336,-.056],[.153,-.083]];for(const[d,f]of S)u(d,f);const k=S.length;for(let d=0;d<k;d++)this.i.push(c,c+d+1,c+(d+1)%k+1)}finish(){return m1(this,!0)}}function dx(n,t){const e=new Ra,i=new ma,A=n(0,2*Ji),s=[new Fn,vi(A,.1,.91),vi(A-.83,.32,1.94),vi(A,.28,2.86)],o=[.086,.062,.026];i.tube(s,[.042,.033,.019,.006],3,o);const r=t?7:8;for(let c=0;c<r;c++){const a=c/(r-1),p=A+ya*c+n(-.21,.22),u=s[0].clone().lerp(s[2],a*.86+.095),S=.47*a+n(-.26,.39);let k=u.clone().addScaledVector(Ia(p,S),n(1.61,2.22)*(1-a*.21));c===r-1?k=s[3]:i.tube([u,k],[.026,.007],3,o);const d=k.clone().sub(u).normalize(),f=new Fn().crossVectors(d,Ei).normalize(),h=new Fn().crossVectors(f,d).normalize(),m=t?13:16;for(let E=0;E<m;E++){const J=(E+.51)/m,y=u.clone().lerp(k,J);let I=f.clone().multiplyScalar((E%2===0?-1:1)*n(.61,1.18));I.addScaledVector(h,n(-.79,.7)).addScaledVector(d,n(.12,.81)+.46*J);const R=h.clone().addScaledVector(f,n(-.58,.62)).addScaledVector(d,n(-.46,.37)),T=n(.56,.93)*(t?1.094:1)*(.81+.21*fi(J*Ji)),q=T*n(.43,.64),x=E/m,g=new wt(n(.8,1.28)+.16*x,n(.87,1.1),n(.8,1.17)-.07*x);e.add(y,I,R,T,q,g,n(.69,1.24),n(.16,.38))}}const l=i.finish();return l.setAttribute("uv",new Be(new Float32Array(l.attributes.position.count*2),2)),[e.finish(),l]}function zc(n,t,e,i,A,s,o){const r=o(new _i(t,e,i.length),A);for(let l=0;l<i.length;l++)r.setMatrixAt(l,i[l][0]),s&&r.setColorAt(l,i[l][1]);r.computeBoundingSphere(),n.add(r)}function kx(n,t,e,i,A,s,o,r){const l=Array.from({length:5},()=>[]);for(const{point:c,reach:a,small:p}of n){const u=s(0,2*Ji),S=s(.96,1.36)*(p||1),k=hs[Math.floor(s(0,hs.length))],d=kk((c.y-40)/49),f=kk(.491+.00469*c.x+.00189*c.z),h=(.534+.563*d+.32*SA(c.x*.068,c.y*.074,c.z*.077))*(.719+.47*f);for(let m=0;m<4;m++){const E=u+m*ya+s(-.31,.31),y=Ia(E,m===3?s(.76,.97):s(-.1,.48)),I=c.clone().addScaledVector(y,s(2.28,3.88)*S).addScaledVector(a,.31),R=c.clone().lerp(I,.56).add(vi(E+1.2,.28,-.27));t.tube([c,R,I],[.156,.111,.049],4,[.77,.76,.72],.067,E);const T=k.clone().lerp(hs[Math.floor(s(0,hs.length))],.29);T.multiplyScalar(h*s(.756,1.219)),T.r*=.668+.521*f,T.b*=1.21-.529*f;const q=p||r?3:4;for(let x=0;x<q;x++){const g=Ia(E+x*ya,s(-.69,.79)).addScaledVector(y,.51).addScaledVector(Ei,.21).normalize(),V=new Ne().setFromUnitVectors(Ei,g).multiply(new Ne().setFromAxisAngle(Ei,s(0,2*Ji))),M=S*(r?1.12:1),b=new Fn(s(.84,1.14),s(.83,1.21),s(.82,1.19)).multiplyScalar(M),j=new te().compose(I,V,b),O=T.clone().multiplyScalar(s(.82,1.18));l[Math.floor(s(0,l.length))].push([j,O])}}}for(let c=0;c<l.length;c++){const[a,p]=dx(s,r);zc(e,a,i,l[c],"Crown • folded evergreen leaves "+(c+1),!0,o),zc(e,p,A,l[c],"Crown • petioles and terminal twigs "+(c+1),!1,o)}}function fx(n,t,e,i,A,s,o){const r=new Ra,l=new ma;l.uv=[];const c=["#748053","#69784f","#81885d","#4f723e","#5d823e"].map(a=>new wt(a));for(const{point:a,size:p,close:u}of n){if(!u&&A()<(o?.36:.26))continue;const S=u?A(3.64,10.13):A(1.35,7.79),k=Math.floor(u?A(5,11):A(3,8)),d=c[Math.floor(A(0,c.length))];for(let f=0;f<k;f++){const h=S*A(.51,1.33),m=A(0,Ji*2),E=A(.16,.78)*p,J=a.clone().add(vi(m,E*.69,-.37*p)),y=Math.ceil(h*1.13)+2,I=[],R=[];let T;for(let q=0;q<=y;q++){const x=q/y,g=J.clone().add(vi(m+x*8,.18*fi(x*8+f)*x,-h*x));g.x-=x*x*.46,g.z+=fi(m)*x*1.13,I.push(g),R.push((u?.035:.022)*(1.1-.88*x));for(let V=0;V<3;V++)l.uv.push(.5,x);if(T)for(let V=0;V<(o?u?4:2:u?5:2);V++){const M=T.clone().lerp(g,A()),b=vi(A(0,2*Ji),A(.32,.95),A(-1.43,-.54)),j=A(.14,.48)*(u?1.32:1);r.add(M,b,Ei,j,j*A(.18,.46),d,A(.74,1.28),.2,x)}T=g}l.tube(I,R,3,[.089,.113,.035])}}t.add(s(new me(l.finish(),i),"Tillandsia • tendrils")),t.add(s(new me(r.finish(),e),"Tillandsia • pendent leaves"))}function Jx(n,t,e,i,A,s,o){const r=new Ra;for(let l=0;l<18;l++){const c=ya*l+A(-.19,.18),a=A()<.54?-1:1,p=A(4.5,10),u=p+A(6.11,19.26),S=A(.42,1.08),k=o?3:6;for(let d=0;d<k;d++){const f=p+A(-.96,3.6),h=u-f,m=c+A(-.18,.18)*d/k,E=Math.ceil(h*A(2.6,4.1)),J=[],y=[],I=hs[Math.floor(A(0,hs.length))].clone().multiplyScalar(A(.91,1.56)),R=d===0?.18:.068,T=A(0,4);for(let q=0;q<=E;q++){const x=q/E,g=f+h*x,V=m+(.11+.26*S)*fi(x*2.95)*a+.058*fi(g*1.1+c)+.019*fi(g*2.39+T),M=n.epiphyte(V,g),b=Ia(V,0),j=Ia(V+Ji/2,0);if(q&&J.at(-1).distanceTo(M)>1.58)break;M.addScaledVector(b,.044),q||M.addScaledVector(b,-.31);const O=R*(1-x*.79)*S;if(J.push(M),y.push(O),!q||A()<.16+.27*(fi(x*18+c)*.5+.5))continue;const K=o?2:5;for(let w=0;w<K;w++){const N=A(.115,.423)*S,X=j.clone().multiplyScalar(A(-.74,.74)).addScaledVector(b,A(.17,1.23)).addScaledVector(Ei,A(-1.24,.36)),D=b.clone().multiplyScalar(.44).addScaledVector(Ei,1).addScaledVector(j,A(-.7,.7)),st=M.clone().lerp(J.at(-2),A()),St=N*A(.61,.87),nt=A(.53,1.09);o?r.add(st,X,D,N,St,I,nt,.38,.29):w<4&&r.helix(st,X,D,N,St,I,nt,fi(q+l*.86+w*2.47))}}if(J.length>2){const q=J.at(-1);J.push(q.clone().add(new Fn(-q.x*.052,.12,-q.z*.052))),y.push(.008),e.tube(J,y,d===0?8:5,[.69,.89,.62],.117,c)}}}t.add(s(new me(r.finish(),i),"Epiphytes • climbing ivy"))}function fk(n){const t=new Ra,e=new ma,i=9;for(let s=0;s<i;s++){const o=s*ya+n(-.29,.23),r=n(.47,.87),l=n(.43,.91),c=vi(o,1,0),a=vi(o+Ji/2,1,0),p=[],u=[],S=n(-.32,.48),k=new wt(n(.76,1.29),n(.81,1.29),n(.64,1.03));for(let d=0;d<=10;d++){const f=d*.1,h=vi(o+f*S,r*(.4*f+.6*f*f),l*fi(f*2.32));if(d){const m=.174*(1.15-f)*(.69+.62*fi(Ji*f));for(const E of[-1,1]){const J=h.clone().lerp(p[d-1],E<0?.28:.69),y=a.clone().multiplyScalar(E).addScaledVector(c,.43+f*.27).addScaledVector(Ei,.31-f*.45);t.add(J,y,Ei,m,m*.44,k,.79+.38*f,.27)}}p.push(h),u.push(.011*(1.05-f))}e.tube(p.filter((d,f)=>f%2===0),u.filter((d,f)=>f%2===0),3,[.12,.17,.038])}const A=e.finish();return A.setAttribute("uv",new Be(new Float32Array(A.attributes.position.count*2),2)),[t.finish(),A]}function Ex(n,t,e,i,A,s,o){const r=n.attributes.position,l=n.attributes.normal,c=[];for(let u=0;u<5500&&c.length<(o?67:193);u++){const S=Math.floor(A(0,r.count)),k=new Fn().fromBufferAttribute(r,S),d=new Fn().fromBufferAttribute(l,S);if(k.y<.02||k.y>19.4||d.y<.56||SA(k.x*.18,.24*k.y,k.z*.18)<.42||k.z<0&&A()<.66)continue;const f=d.clone().lerp(Ei,.46).normalize(),h=new Ne().setFromUnitVectors(Ei,f).multiply(new Ne().setFromAxisAngle(Ei,A(0,Ji*2))),m=new Fn(A(.71,1.28),A(.69,1.2),A(.7,1.3)).multiplyScalar(A(.39,1.46));k.addScaledVector(d,-.026);const E=hs[Math.floor(A(0,hs.length))].clone().multiplyScalar(A(1.1,1.67));c.push([new te().compose(k,h,m),E])}const[a,p]=fk(A);zc(t,a,e,c,"Epiphytes • fern banks",!0,s),zc(t,p,i,c,"Epiphytes • rachises",!1,s)}const{sin:ds,cos:ks,PI:Jk,abs:xa,hypot:mx,max:yx,floor:Ix}=Math,Ek=new Z(0,1,0),Ao=[0,1,0],Xc=(n,t)=>t[Ix(n(0,t.length))],Rx=[7704889,5538869,7905860,4486448,5600567,9741372].map(ge),mk=[6915887,5010985,7771699,4680753,9937210].map(ge),xx=[3830328,7311419,7704894,9083714].map(ge),qx=[16773595,16771804,16243415,15128793].map(ge),Tx=[0,0,1,.23,1,.99,0,.96];function yk(n,t,e,i,A,s){const o=A(0,_),r=Ht(t,e,o),l=Dt(Xc(A,Rx),A(.757,1.33)),c=Wi+A(.011,.025),a=r(0,c,0);let p;for(let d=0;d<=26;d++){const f=.154+d*(_-.308)/26,h=i*(.928+.086*ds(5*f+.317*o)+.057*ks(9*f+o)),m=.14*i*yx(0,ks(f*2-.32))**3,E=r(ds(f)*h,c+m+A(-.007,.006),ks(f)*h*1.033),J=r(ds(f)*h*.637,c+.007+m*.32,ks(f)*h*.671);if(p){const y=Dt(l,d%2?.917:1);n.grass.tri(a,p.k,J,y,[Ao,Ao,Ao],[Dt(y,.846),y,y],[0,.07,1,.67,0,.67]),n.grass.face(p.k,p.q,E,J,y,Tx,[Ao,Ao,Ao,Ao]),d%3===0&&rt(n.grass,a,ve(J,[0,.004,0]),.005,.001,Dt(y,1.42),3)}p={q:E,k:J}}if(!s)return;const u=Bt(t,e,i*.39,o,c+.059);rt(n.grass,[t,c-.13,e],u,.022,.015,mk[3],4);const S=Xc(A,qx),k=A(.116,.173);for(let d=0;d<23;d++){const f=d*2.39996,h=d/23,m=k*(1-.74*h),E=k*(.43+.51*h),J=Ht(u[0],u[2],f),y=J(0,u[1]-.012,0),I=J(0,u[1]+E,m),R=J(-k*.223,u[1]+E*.28,m*.625),T=J(0,u[1]+E*.157,m*.59),q=J(k*.223,u[1]+E*.28,m*.625),x=Dt(S,A(1.11,1.92));n.grass.tri(y,R,T,x,null,null,[.5,0,0,.63,.5,.55]),n.grass.tri(R,I,T,x,null,null,[0,.63,.5,1,.5,.55]),n.grass.tri(y,T,q,x,null,null,[.5,0,.5,.55,1,.56]),n.grass.tri(T,I,q,x,null,null,[.5,.55,.5,1,1,.56])}for(let d=0;d<15;d++){const f=Bt(u[0],u[2],A(.009,.031),d*2.39996,u[1]+k*A(.49,.93));rt(n.grass,u,f,.011,.006,ge(16758306),3)}}function gx(n,t){const e=[],i=se(711962);for(const[s,o,r]of[[-2.62,29.64,1.16],[2.156,29.343,.913],[3.73,30.11,.684]])for(let l=0;l<28;l++){const c=s+i(-1,1)*r,a=o+i(-.71,.71)*r,p=i(.104,.305);nn(c,a)>Wi-.23||xa(c)<1.03||a<28.89||e.some(u=>(u.x-c)**2+(u.z-a)**2<(.93*(p+u.r))**2)||(e.push({x:c,z:a,r:p}),yk(n,c,a,p,i,i()<.291&&p>.149))}const A=[[-.338,2.48],[.24,1.73],[.711,2.87],[1.153,3.42],[1.863,1.32],[2.712,1.82],[3.36,2.37],[3.62,3.03],[3.98,2.37],[4.78,1.98],[5.06,3.96],[5.67,3.74]];for(const[s,o]of A){const r=Le(s)-o;for(let l=0;l<t(21,46);l++){const[c,,a]=Bt(r*ds(s),r*ks(s),t(.22,2.93),t(0,_),0),p=t(.126,.348);nn(c,a)>Wi-.23||a>26&&xa(c)<5.9||e.some(u=>(u.x-c)**2+(u.z-a)**2<(.85*(p+u.r))**2)||(e.push({x:c,z:a,r:p}),yk(n,c,a,p,t,t()<.215&&p>.179))}}}function Vx(n,t,e,i){const A=Math.atan2(t[0],t[2]),s=xa(A-2.61*Jk/8+.041),o=.197+.803*Ue.smoothstep(s,.086,.205),r=o*e(.536,1.27),l=Xc(e,xx);for(let c=0;c<9;c++){const a=c*2.399963+e(-.29,.27),p=Ht(t[0],t[2],a),u=Dt(l,e(.741,1.216)),S=e(.56,1.32)*r,k=e(.19,.89),d=k*e(.42,.924);let f;for(let h=0;h<5;h++){const m=h/4,E=.013+.012*o+r*.007,J=.042*ds(m*3-a),y=E*(1-m**2.02),I=.052+S*k*m**1.72,R=t[1]+S*(m-d*m**2.71),T=p(J-y,R,I),q=p(J+y,R,I);f&&n.grass.face(f.L,f.R,q,T,u,[0,m-.25,1,m-.25,1,m,0,m]),f={L:T,R:q}}}if(i){const c=[t[0]+.11,t[1]+1.29*r,t[2]+.054],a=ve(c,[.03,.195*o,.011]);rt(n.bark,t,c,.011,.009,[.78,1.37,.39],4),rt(n.bark,c,a,.028*o,.023*o,[1.49,.72,.36],10),rt(n.bark,a,ve(a,[.01,.055,0]),.011,.004,1.74,4)}}function Mx(n,t,e,i){const A=[],s=[],o=(l,c,a)=>{const p=nn(l,c);if(p<Wi+.036||c>24&&xa(l)<5.53||Ho(l,c)<1.26||mx(l,c)>46)return;const u=new Z(nn(l-.3,c)-nn(l+.3,c),.921,nn(l,c-.3)-nn(l,c+.3)).normalize(),S=new Ne().setFromUnitVectors(Ek,u).multiply(new Ne().setFromAxisAngle(Ek,i(0,_))),k=new Z(a,a*i(.75,1.396),a*i(.77,1.16));A.push(new te().compose(new Z(l,p-.062,c),S,k)),s.push(new wt(...Xc(i,mk)).multiplyScalar(i(1.14,1.84)))};for(const{x:l,z:c,r:a}of e.solids)if(a>.35)for(let p=0;p<4;p++){const u=i(0,_),S=a+i(.14,.83);o(l+ds(u)*S,c+ks(u)*S,i(.65,1.48))}for(let l=0;l<480;l++){const c=i(0,_),a=Le(c)+i(.09,11.31);o(a*ds(c),a*ks(c),i(.53,1.38))}if(n.botanicalAnchors){const l=new Z,c=new Z;for(const a of A)l.setFromMatrixPosition(a),c.setFromMatrixScale(a),n.botanicalAnchors.ferns.push([l.x,l.y+81,l.z,c.x*1.147*(.29+.71*Ue.smoothstep(xa(Math.atan2(l.x,l.z)-2.61*Jk/8+.043),.066,.168))]);return}const r=fk(i);for(let l=0;l<2;l++){const c=new _i(r[l],tr(n.time,!!l),A.length);for(let a=0;a<A.length;a++)c.setMatrixAt(a,A[a]),l||c.setColorAt(a,s[a]);c.name=l?"Wood fern • stems":"Wood fern • pinnate leaves",c.castShadow=!l,c.receiveShadow=!0,c.userData.noBake=!0,c.computeBoundingSphere(),t.add(c)}}function Ux(n,t,e,i){const A=se(5492734);gx(t,A);for(let s=0;s<133;s++){const o=A(.243,_-.23),l=s%6===0?sA(o):Le(o);for(let c=0;c<A(5,22);c++){const[a,,p]=Bt(l*ds(o),l*ks(o),A(.15,1.35),A(0,_),0),u=nn(a,p);u<Wi-.366||u>Wi+.35||Vx(t,[a,u-.035,p],A,s%5===0&&A()>.57)}}Mx(n,e,i,A)}const{PI:y1,sin:Li,cos:Ar,min:qa,max:Ik,hypot:_c,abs:bx,floor:Rk}=Math,uA=y1*2,I1=2.39996323,wA=Z,sr=new wA(0,1,0),R1=(n,t)=>t[Rk(n(0,t.length))],xk=[{name:"Alder",range:[5211448,4551476,4618562,3761453,6917433],radius:.024,reach:.345},{name:"Birch",range:[9022783,8624689,6068279,8891221],radius:.015,reach:.223},{name:"Willow",range:[6261827,7708740,6522936,6917171],radius:.039,reach:.436},{name:"Maple",range:[12606492,12212e3,13140258,14261543,12670756],radius:.026,reach:.401}];function x1(n,t,e,i,A,s=7){let o,r=0;const l=A(0,uA);let c=[1,0,0];for(let a=0;a<t.length;a++){const p=t[a],u=e[a],S=o;o=[];const k=Sn(ci(t[qa(a+1,t.length-1)],t[Ik(0,a-1)])),d=Sn(VA(c,k));c=Sn(VA(k,d));const f=a?_c(...ci(p,t[a-1])):0,h=uA*.5*(e[0]+e[qa(1,e.length-1)]);for(let m=0;m<=s;m++){const E=m*uA/s,J=1+.128*Li(E*3+l-.23*a)+.082*Ar(E*7+.4*a),y=ve(Xe(c,Li(E)),Xe(d,Ar(E))),I=ve(p,Xe(y,u*J)),R=Dt(i,J*(.75+.235*je(-.02,.69,I[1])));if(o.push({m:I,norm:y,c:R}),m&&a){const T=[S[m-1],S[m],o[m],o[m-1]],q=(m-1)*h/s,x=m*h/s;n.face(...T.map(g=>g.m),1,[q,r,x,r,x,r+f,q,r+f],T.map(g=>g.norm),T.map(g=>g.c))}}r+=f}}function jx(n,t,e=!1){const i=new Ra,A=new ma,s=n(0,uA),o=[.103,.068,.025],r=e?1:t===1?7:9;e||A.tube([new wA,new wA(0,.7,0)],[.033,.012],4,o);for(let c=0;c<r;c++){const a=s+I1*c,p=n(.83,1.21),u=new wA(Li(a),0,Ar(a)),S=new wA(Ar(a),0,-Li(a)),k=new wA(0,e?0:(c+.21)/r*.71,0),d=e?-2.19:t===2?n(-.5,.33):n(-.083,.53),f=J=>k.clone().addScaledVector(u,p*J*(e?.225:1)).addScaledVector(S,.126*Li(2.04*J)).addScaledVector(sr,d*J+(e?.172:.21)*Li(y1*J)),h=e?6:3,m=Array.from({length:h+1},(J,y)=>f(y/h));A.tube(m,m.map((J,y)=>.016*(1.18-y/h)),3,o);const E=e?21:t===1?11:13;for(let J=0;J<E;J++){const y=(J+n(.21,.74))/E,I=f(y),R=S.clone().multiplyScalar((J%2?-1:1)*n(.55,1.16)).addScaledVector(u,n(.16,.83)+.39*y).addScaledVector(sr,e?n(-2.22,-.76):t===2?n(-1.14,-.13):n(-.61,.33)),T=sr.clone().addScaledVector(u,n(-.72,.61)).addScaledVector(S,n(-.7,.7)),q=n(.174,.354)*(t===2?1.23:t===1?.852:1)*(1-.255*y),x=q*(t===2?.26:n(.49,.74)),g=new wt(n(.83,1.26),n(.944,1.2),n(.76,1.22));i.add(I,R,T,q,x,g,n(.67,1.33)*(.9+.41*y),n(.17,.354))}}const l=A.finish();return l.setAttribute("uv",new Be(new Float32Array(l.attributes.position.count*2),2)),[i.finish(),l]}function Cx(n,t,e,i){const{x:A,z:s,y:o,h:r,type:l,a:c}=t,a=xk[l],p=l===2,u=l===1?n.birch:n.bark,S=a.radius*r*i(.82,1.19),k=p?i(.13,.302):i(.03,.148),d=p?c+y1+i(-.52,.52):i(0,uA),f=i(.871,1.47),h=[],m=[];let E=0;for(const q of[-.026,.028,.133,.285,.416,.548,.646,.721,.84,.923]){const x=Bt(A,s,r*Ik(0,q)*(k+.043*Li(q*6.2)),d+.34*Li(10*q),o+q*r);E>1&&(x[2]+=i(-.009,.009)*r,x[0]+=i(-.009,.009)*r),h.push(x),m.push(S*[1.92,1.34,1,.92,.815,.739,.628,.446,.31,.061][E++])}x1(u,h,m,f,i,r>9?11:7),t.r=S;for(let q=0;q<(p?9:5);q++){const x=q*I1+i(-.23,.23),g=S*i(3.46,6.55),V=[h[1]];for(const M of[.29,.61,1]){const b=Bt(A,s,M*g,x+.27*Li(M*4),0);b[1]=nn(b[0],b[2])+S*(.53-.91*M),V.push(b)}x1(n.bark,V,[.77*S,.494*S,.275*S,.028*S],f,i,6)}const J=new wt(R1(i,a.range)),y=r<6?7:l===1?13:16,I=r*a.reach,R=i(0,uA),T=(q,x,g,V,M=!1)=>{const b=M?sr:new wA(...x).normalize(),j=new Ne().setFromUnitVectors(sr,b).multiply(new Ne().setFromAxisAngle(sr,i(0,uA))),O=new wA(i(.82,1.25),M?i(.6,1.73):i(.62,1.03),i(.82,1.21)).multiplyScalar(g),K=new te().compose(new wA(...q),j,O);e[M?4:l].push([K,V.clone().multiplyScalar(i(.75,1.28))])};for(let q=0;q<y;q++){const x=q/(y-1),g=R+q*I1+i(-.39,.39),V=qa(8,3+Rk(5.63*x)),M=h[V],b=I*(1-x*.632)*i(.69,1.16),j=Bt(M[0],M[2],b,g,o+r*(.53+.438*x+i(-.08,.04))),O=Bt(M[0],M[2],b*.43,g+i(-.41,.41),M[1]+(j[1]-M[1])*.44),K=Bt(M[0],M[2],b*.755,g+i(-.22,.22),j[1]-(p?-.46:.19)),w=m[V]*i(.291,.536);x1(u,[M,O,K,j],[w,.71*w,.47*w,.114*w],f,i,5);const N=r<6?3:4,X=J.clone().multiplyScalar((.91+.41*x)*i(.85,1.207));for(let D=0;D<N;D++){const st=D?g+i(.56,1.64)*(D%2?1:-1):g,St=D===1?O:K,nt=D?Bt(St[0],St[2],I*i(.18,.415),st,St[1]+I*i(-.08,.29)):j;D&&rt(u,St,nt,w*.45,w*.067,f,4);const at=(.216+qa(.91,.053*r))*i(.87,1.21),v=[Li(st)*.56,i(.45,.93),Ar(st)*.56];if(T(nt,v,at,X),p&&D<3)for(let $=0;$<i(2,5);$++){const ut=Bt(nt[0],nt[2],i(.08,.84),i(0,uA),nt[1]+i(-.04,.42));rt(n.bark,nt,ut,.027,.009,f,3),T(ut,null,at*i(.85,1.46),X,!0)}}}T(h.at(-1),[.15,1,.13],qa(1.33,r*.124),J)}function Ox(n,t,e,i){const A=se(2658553),s=(l,c,a,p)=>{const u=c*Li(l),S=c*Ar(l),k=nn(u,S,c,l);return k<-.09||S>25&&bx(u)<7.7||Ho(u,S,c,l)<1.51||n.rooms.some(d=>_c(d.x-u,d.z-S)<d.r+(a>8?2.87:1.9))||i.trees.some(d=>_c(d.x-u,d.z-S)<.15*(a+d.h)+.48)||i.solids.some(d=>_c(d.x-u,d.z-S)<d.r*.78)?!1:(i.trees.push({x:u,y:k,z:S,h:a,a:l,type:p}),!0)};for(const l of[.52,1.59,2.86,3.63,4.97,5.87])for(let c=0;c<24;c++){const a=l+A(-.113,.115);if(s(a,Le(a)+A(.18,1.83),A(9.6,14.08),2))break}for(let l=0;l<680&&i.trees.length<108;l++){const c=A(.208,uA-.212),a=l%3===0,p=a?Le(c)+A(.41,2.635):A(38.9,50.83),u=R1(A,[0,0,0,1,1,1,1,1,3]),S=(a?A(5.04,12.2):A(8.27,19.47))*(u===3?.782:1);s(c,p,S,u)}for(let l=0;l<320&&i.trees.length<180;l++){const c=A(.233,uA-.243),a=l%2?Le(c)+A(.84,10.68):A(38,54);s(c,a,A(2.73,6.8),R1(A,[0,0,1,1,3]))}const o=Array.from({length:5},()=>[]);for(const l of i.trees)Cx(t,l,o,A),i.solids.push({x:l.x,z:l.z,r:l.r*1.48+.265});const r=[tr(n.time),tr(n.time,!0)];for(const[l,c]of o.entries()){if(!c.length)continue;const a=jx(A,l===4?2:l,l===4);for(let p=0;p<2;p++){const u=new _i(a[p],r[p],c.length);u.name=(l===4?"Willow skirts":xk[l].name)+(p?" • twigs":" • leaf sprays");for(const[S,[k,d]]of c.entries())u.setMatrixAt(S,k),p||u.setColorAt(S,d);u.castShadow=!p,u.receiveShadow=!0,u.userData.noBake=!!p,u.computeBoundingSphere(),e.add(u)}}console.log("Pool grove: "+i.trees.length+" trees • "+o.map(l=>l.length).join("/")+" shoots")}const q1=(n,t,e)=>n.map((i,A)=>pn(i,t[A],e));function Gx(n){let i;for(let A=0;A<=136;A++){const s=[];for(let o=0;o<=480;o++){const r=_*o/480,l=47.45*A/136,c=l*Ct(r),a=l*vt(r),p=nn(c,a,l,r),u=[c,p,a],S=Sn([nn(c-.16,a)-nn(c+.16,a),.32,nn(c,a-.16)-nn(c,a+.16)]),k=1-je(-.28,.28,p),d=1-je(.52,1.27,Ho(c,a,l,r)+.18*Ct(3*c+1.4*a)),m=Dt(q1(q1([.99,1.12,.994],[1.64,.856,.714],d),[.67,.926,1.131],k),.94+.16*Ct(c*1.73+a)*vt(c*.47-a*.78));if(s.push({p:u,norm:S,tint:m}),!i||!o)continue;const E=[i[o-1],s[o-1],s[o],i[o]];(p<-.18?n.dark:n.bed).face(...E.map(y=>y.p),1,null,E.map(y=>y.norm),E.map(y=>y.tint))}i=s}}function qk(n,t,e,i,A,s,o,r=!1,l=1,c=!1,a=1){const p=A>.66?10:A>.23?7:5,u=o(0,_),S=Ht(t,i,u),k=o(.54,.98),d=o(-.18,.18),f=Array.from({length:p},(J,y)=>[_*(y+o(-.16,.16))/p,o(.84,1.16),o(-.085,.08)]),h=c?[[-.4,.79],[.15,1],[.43,.91],[.49,.52],[.48,0]]:A>.203?[[-.74,.87],[-.08,1],[.57,.86],[.919,.526],[1,0]]:[[-.51,.87],[.41,1],[.86,.59],[.98,0]];A*=a,s*=a;let m;const E=Dt([.77,.82,.888],l*o(.65,1.34));for(const[J,y]of h){const I=f.map(([R,T,q])=>{const x=Ct(R)*T*y*o(.935,1.063),g=vt(R)*T*y,V=S(A*(x+J*d),e+s*(J+(c?.29:1)*y*(q+d*g)),A*k*g),M=Sn([Ct(u+R)*y,J*1.34,vt(u+R)*y]);return{p:V,norm:M}});if(m)for(let R=0;R<p;R++){const T=(R+1)%p,q=[m[R],m[T],I[T],I[R]],x=r&&(J>.89||J>.53&&o()<.3),g=x?n.moss:n.dark,V=Sn(VA(ci(q[1].p,q[0].p),ci(q[3].p,q[0].p))),M=Dt(x?[.83,1.248,.514]:E,o(.846,1.08)),b=q.map(j=>Dt(M,.53+.47*je(Wi-.149,Wi+.31,j.p[1])));if(A>.143){const j=A>.65?4:A>.31?3:2;Xy(n.schist,q,j,[M[0],r?1:0,M[2]])}else g.face(...q.map(j=>j.p),1,null,q.map(j=>Sn(q1(j.norm,V,.434))),b)}m=I}}function Wx(n,t,e){for(let i=0;i<158;i++){const A=e(0,_),s=e()<.33,o=e(.26,1.98)**1.25,r=(s?sA(A):Le(A))+e(-1.87,1.29),l=r*Ct(A),c=r*vt(A);if(!(c>25&&cn(l)<7.7))for(let a=0;a<e(5,12);a++){const p=a===0?o:o*e(.119,.59),u=e(0,_),S=a?o*e(.48,1.85):0,k=l+S*Ct(u),d=c+S*vt(u);if(d>24&&cn(k)<6.3||Ho(k,d)<1.066)continue;const f=p*e(.446,1.15),h=nn(k,d),m=n.trailScale?.(k,d,p*1.27)??1;qk(n,k,h-.09*f*m,d,p,f,e,p>.46&&e()<.635,1,!1,m),f>.673&&h+f>.71&&t.solids.push({x:k,z:d,r:p*.83+.25,walkRadius:m*f>.54?p*m*.83+.25:0})}}for(let i=0;i<5100;i++){const A=e(0,_),s=i%5===0?sA(A)+e(-.46,4.74):Le(A)+e(-5.61,5.33),o=s*Ct(A),r=s*vt(A);if(r>21&&cn(o)<6.34)continue;const l=e(.018,1)**2.5*.21+.038;qk(n,o,nn(o,r),r,l,l*e(.526,.954),e,!1,e(1,2.7))}}function wx(n,t,e){const i=n.grove={solids:[],trees:[]};if(Gx(t),Wx(t,i,se(341199)),Ox(n,t,e,i),Ux(n,t,e,i),t.trailScale){for(const A of i.solids)A.r=A.walkRadius??A.r;i.solids=i.solids.filter(A=>A.r>0)}t.flush()}const{sin:fs,cos:or,min:Kx,abs:T1,PI:g1}=Math,Px=.82,rr=(n,t,e)=>Ht(n.x+e*fs(t),n.z+e*or(t),t),Qx=[.89,.69,.55];function Ta(n,t,e,i,A,s,o,r,l,c=!1){const a=t(e,A,o),p=t(e,s,o),u=t(i,A,o),S=t(i,s,o),k=t(e,A,o-r),d=t(e,s,o-r),f=t(i,A,o-r),h=t(i,s,o-r),m=(i-e)*s,E=J=>Dt(l,J);n.face(a,p,S,u,l,c?[0,A,0,s,m,s,m,A]:null,null,[E(.72),l,l,E(.72)]),n.face(k,f,h,d,E(.56)),n.face(p,d,h,S,E(.78)),n.face(u,f,k,a,E(.51)),n.face(a,k,d,p,E(.85)),n.face(S,h,f,u,E(.68))}function Tk(n,t,e){const{x:i,z:A,hub:s,outer:o,steps:r,rise:l,floors:c,rot:a,H:p,r:u}=t,S=(m,E,J)=>Bt(i,A,E,a+m,J),k=s+.015,d=o+.009,f=bA+(c-1)*l,h=t.damage?f+1.49:p+.15;At(n.dark,i,A,[[.23,k+.1],[1.02,k+.1],[1.17,k],[h,k],[h+.06,0]],20,.72);for(let m=0;m<c;m++){const E=bA+l*m,J=(I,R,T,q,x,g)=>At(I,i,t.z,[[T,R],[T+x,R],[T+x,R-q]],56,g),y=t.bays*5;for(let I=0;I<y;I++){const R=_*I/y,T=_*(I+1)/y,q=m&&t.damage&&T1(Ke(a+R-t.damage.angle))<1.21,x=u-.66,g=m?o:s;if(q)for(let V=0;V<3;V++){const M=R+(T-R)*V/3;Ta(n.bark,S,M,M+(T-R)/3-.001,g,x-e(.016,.244),E-e(0,.02),.17,Dt(Qx,e(.93,1.63)),!0)}else Ta(n.terrace,S,R,T,g,x,E-e(0,.008),.289,e(.76,1.041));if(m&&I%2===0){const V=Ht(i,A,a+R);H(n.bark,V,0,E-.518,(x+g)*.5,.19,.287,x-g+.11,.86),H(n.iron,V,0,E-.53,g+.115,.217,.312,.094,.64)}}if(m){for(let I=0;I<12;I++)Ta(n.terrace,S,-Jn+2*Jn*I/12,-Jn+2*Jn*(I+1)/12,s,o,E,.26,.91);J(n.dark,d+.03,E-.35,.105,.335,.69),At(n.trim,i,A,[[E-.098,o-.028],[E+.01,o-.034],[E+.016,o+.12]],56,.83)}for(const I of[0,1]){const R=E+(I?.23:.038);At(I?n.brass:n.trim,i,A,[[R,k],[R+.033,k+.107],[R+.108,k+.091],[R+.137,k]],24,.78)}if(m||c>1){for(let I=0;I<30;I++){const R=Jn+Po*I/30,T=R+Po/30,q=o+.057,x=I%5===0;rt(n.iron,S(R,q,E),S(R,q,E+.985),x?.048:.026,x?.048:.024,Px,4),rt(n.bark,S(R,q,E+.994),S(T,q,E+.994),.067,.067,1.09,6),I%5===0&&rt(n.brass,S(R,q,E+.82),S(R,q,E+.91),.069,.069,.84,6)}rt(n.iron,S(-Jn,d,E),S(-Jn,d,E+1.036),.056,.056,.83,6)}if(m===c-1){t.damage?(At(n.trim,i,A,[[h-.42,s+.057],[h-.211,s+.2],[h+.1,s+.18],[h+.115,0]],20,.89),At(n.moss,i,A,[[h+.088,s+.15],[h+.17,s+.06],[h+.196,0]],20,.93)):(At(n.dark,i,A,[[p-.08,s],[p-.075,u-.39],[p+.04,u+.04]],48,.86),J(n.trim,u-.91,p-.38,.28,.29,.72));continue}for(let I=0;I<r;I++){const R=Jn+Po*I/r,T=R+Po/r,q=E+l*(I+1)/r;Ta(n.trim,S,R-.003,T+.002,s-.016,d,q,.337,e(.64,.92)),Ta(n.dark,S,R-.005,R+.005,s+.017,d+.01,q+.008,.057,.85),I%12===0&&rt(n.dark,S(R,s-.006,q-.863),S(R,o-.47,q-.241),.152,.107,.83,5),I%6===0&&rt(n.iron,S(R,o-.06,q-.05),S(R,o-.06,q+.857),.035,.029,.73,5),rt(n.brass,S(R,o-.06,q+.842),S(T,o-.06,q+.842+l/r),.046,.046,.86,6)}}}function Zx(n,t,e,i){const A=rr(t,t.rot,t.hub+.015),s=i+1.577,o=t.hub<1?.78:1,r=(S,k,d)=>A(S*o,s+k*o,d),l=(S,k,d)=>r(k*or(S),k*fs(S),d);for(let S=0;S<16;S++){const k=_*(S+.5)/16,d=k+_/16;n.iron.tri(r(0,0,.051),l(k,.368,.051),l(d,.368,.051),.9);for(const[f,h,m,E,J,y]of[[n.brass,.287,.305,.049,.073,1.34],[n.brass,.305,.318,.073,.058,.92],[n.copper,.318,.391,.058,.067,.83],[n.brass,.391,.41,.067,.035,1.09],[n.dark,.41,.414,.035,-.129,.82]])f.face(l(k,h,E),l(k,m,J),l(d,m,J),l(d,h,E),y);if(!(S%2)){const f=l(k+g1/16,.357,.064);rt(n.brass,f,l(k+g1/16,.357,.091),.022,.004,1.1,5)}}const c=["I","II","III","IV","V","VI"][e],a=(S,k,d,f,h=.013)=>rt(n.brass,r(S,k,.068),r(d,f,.068),h,h,1.94,6),p=(S,k)=>a(S-.042,k,S+.042,k,.009);let u=-[...c].reduce((S,k)=>S+(k==="I"?.116:.231),0)*.5;for(const S of c)S==="I"?(u+=.058,a(u,-.133,u,.133,.018),p(u,.133),p(u,-.133),u+=.058):(u+=.1155,a(u-.093,.133,u,-.139,.019),a(u+.096,.133,u,-.139),p(u-.093,.133),p(u+.096,.133),u+=.1155)}function Hx(n,t,e,i){const{x:A,z:s,r:o,bays:r,rot:l,rise:c,outer:a,H:p,damage:u,floors:S}=t,k=bA+e*c,d=k+c-.28,f=(h,m,E)=>Bt(A,s,m,h,E);for(let h=0;h<r;h++){const m=l+_*(h+.5)/r,E=rr(t,m,o-.82),J=c-.38,y=u&&(e===S-1||T1(Ke(m-u.angle))<2.33*e/S+.96);if(y&&e<S-1){const I=rr(t,m,o-1.106),R=d-.165;H(n.bark,I,0,k,0,.238,R-k+.13,.236,.98),H(n.trim,I,0,k,0,.342,.231,.364,.633);for(const T of[k+.223,R-.19])H(n.iron,I,0,T,0,.272,.081,.272,.88);for(const T of[-1,1])rt(n.bark,I(0,R-.914,0),I(T*.94,R+.136,-.097),.098,.083,.97,4);rt(n.bark,I(0,R-1.22,0),I(0,R+.084,-Kx(1.72,o-a-1.15)),.137,.12,.96,4),h%2===1&&Yn(n,{x:A,z:s,r:o-1.113},m,R,1.66,.56,-.093,i,!1)}if(y){if(e){const I=o-.66-.143,R=m+_/r;for(let T=0;T<4;T++){const q=m+_/r*T/4;rt(n.bark,f(q,I,k),f(q,I,k+i(.318,.419)),.033,.023,.77,5)}rt(n.bark,f(m,I,k+.347),f(R,I,k+.347),.036,.029,.85,5)}}else{const I=E(0,0,0),R=k+J-.68;if(At(n.trim,I[0],I[2],[[k,.273],[k+.172,.27],[k+.276,.184],[k+.39,.152],[R,.152],[R+.125,.222],[R+.27,.232],[R+.312,.289],[R+.469,.31]],8,i(.69,.85),m,m+_,!1),H(n.dark,E,0,R+.451,0,.643,.205,.66,.919),o>5.9){let T=f(m,o-.904,d-1.72);for(let q=1;q<=8;q++){const x=q*g1/16,g=f(m,o-.904-(o-a-1.08)*(1-or(x)),d-1.72+1.65*fs(x));rt(n.trim,T,g,.147,.14,.72,6),T=g}}if((h+e)%3===0){const T=E(0,0,-.56);rt(n.iron,E(0,k+2.173,-.081),E(0,k+2.309,-.56),.045,.041,.89),eA(n,T[0],k+2.309,T[2],.75,m)}}}if(!u)for(let h=0;h<r;h++){const m=l+_*(h+.5)/r,E=Ht(A,s,m);H(n.bark,E,0,d-.29,(o+a-.74)*.5,.182,.29,o-a-.72,.84)}}const gk=[6892839,3360581,9721901,3161426,7168827,4859941].map(ge);function Nx(n,t,e,i){for(const s of[-1,1])H(n.bark,t,s*.783,e,0,.082,2.23,.446,.8);H(n.bark,t,0,e,.209,1.52,2.21,.054,.63),H(n.trim,t,0,e+.035,.004,1.78,.133,.548,.63);for(let s=0;s<5;s++){const o=e+.175+s*.494;if(H(n.bark,t,0,o,0,1.52+.14,.066,.491,1.2),s===4)break;let r=-.732;for(;r<.596;){const l=i(.063,.142),c=i(.192,.392),a=i(-.175,-.109),p=gk[Math.floor(i(0,gk.length))];i()>.15&&(H(n.iron,t,r+l*.5,o+.065,a+.125,l-.006,c,.261,Dt(p,7.4)),i()<.73&&H(n.brass,t,r+l*.5,o+c*.76,a-.008,l*.94,.022,.016,.74)),r+=l}}}function Bx(n,t,e,i,A){if(A>3)return x2(n,t,e,A);if(A===0)return Nx(n,t,e,i);if(A===1){const l=t(0,e,0);At(n.dark,l[0],l[2],[[e,.43],[e+.18,.42],[e+.25,.23],[e+.84,.205],[e+.919,.403],[e+1.036,.42],[e+1.037,0]],10,.861);const c=e+1.52;for(let a=0;a<3;a++){const p=u=>t(.49*or(u),c+.49*fs(u)*or(a*1.13),.49*fs(u)*fs(a*1.13));for(let u=0;u<24;u++)rt(a===1?n.copper:n.brass,p(_*u/24),p(_*(u+1)/24),.023,.023,1.1,4)}At(n.brass,l[0],l[2],[[c-.149,0],[c-.11,.103],[c,.146],[c+.11,.106],[c+.148,0]],10,.79);return}const s=A===2?.492:.839;for(const l of[-.73,.73])H(n.bark,t,l,e,0,.123,s,.411,.73,.83),H(n.dark,t,l,e,0,.209,.136,.531,.63);H(n.bark,t,0,e+.171,.079,1.56,.119,.091,.84);for(const l of[-1,1])H(n.bark,t,0,e+s,l*.159,1.92,.091,.313,1.09);if(A===2)return;for(let l=0;l<3;l++){const c=e+s+.091+l*.084,a=i(-.12,.04);H(n.bark,t,-.28,c,a,.49,.08,.32,Dt([1.13,.67,.29],i(.87,1.74))),H(n.trim,t,-.28,c+.016,a-.009,.45,.049,.312,.81)}const o=t(.51,0,0),r=e+s+.093;At(n.copper,o[0],o[2],[[r,.071],[r+.041,.139],[r+.211,.162],[r+.322,.081],[r+.385,.073],[r+.414,.096],[r+.42,.061],[r+.36,.061]],14,.93)}const Vk=[5338677,8558645,4346664,7426594].map(ge);function Mk(n,t,e,i,A){if(n.sprouts){const[s,,o]=t(0,e,0);n.sprouts.ferns.push([s,e+n.foliage.parent.position.y,o,A])}for(let s=0;s<8;s++){const o=2.4*s,r=i(.48,1.16)*A,l=A*i(.47,.96),c=fs(o),a=or(o),p=(S,k)=>t(c*S*l+k*a,e+r*S*(1.98-1.39*S),a*S*l-k*c),u=Dt(Vk[s%3],i(.88,1.68));if(!n.sprouts)for(let S=0;S<7;S++){const k=(S+.75)/8,d=p(k,0),f=p(k+.12,0),h=(1-k*k)*.176*A;for(const m of[-1,1]){const E=p(k+.24,m*h),J=p(k+.095,m*h*.68);n.foliage.face(d,J,E,f,Dt(u,.57+k*.78),[0,0,.33,.63,.5,1,1,.11])}}}}function vx(n,t,e,i){const{x:A,z:s,bays:o,rot:r,r:l,outer:c,damage:a}=t,p=bA+t.rise*e,u=l-.79-c;for(let S=1;S<o;S++){const k=r+_*S/o,d=a&&T1(Ke(k-a.angle))<2.29,f=S%3===0&&u>2.57&&(!a||!d);if(f){const y=(t.id+e+Math.floor(S/3))%8,I=t.id===13&&e===1?y%4:y,R=rr(t,k,l-1.347);Bx(n,R,p,i,I),t.props.push({floor:e,angle:k,inner:l-2.02,width:1.24})}if(n.sprouts&&!f&&(!a||t.id===13&&e===1)&&u>2.42&&t.r>6.75){const y=k+.241*_/o,I=rr(t,y,l-1.206);for(const R of[-1,1]){const[T,,q]=I(R*.229,p,0),x=.729+.226*fs(.78*k+R*4+e*27);n.sprouts.ferns.push([T,n.foliage.parent.position.y+p-.014,q,x])}}if(!d&&i()>.24)continue;const h=k+(i()<.5?-1:1)*.235*_/o,m=l-(u>2.86?1.46:1.14),E=rr(t,h,m);if(!f&&((!a||e===0||e<t.floors-2)&&Yn(n,{x:A,z:s,r:l-.863},h,p+t.rise-.322,i(1.066,t.rise-.64),i(.58,1.08),u<2.22?-.071:-.27,i,!1),Mk(n,E,p,i,i(.63,u<2.22?.84:1.17)),d))for(let y=0;y<3;y++){const I=E(i(-.91,.93),0,i(-.31,.19));Mk(n,Ht(I[0],I[2],k+y*1.25),p,i,i(.4,.82))}const J=d?31:7;for(let y=0;y<J;y++){const I=d&&u>2.85?.94:.51,R=i(.064,.53)*I,T=R*i(.25,.87),q=i(-1.05,1.05),x=i(-.66,.45)*I,g=E(q,0,x),V=Math.abs(Math.hypot(g[0]-A,g[2]-s)-(c+t.radius)*.5),M=Ht(g[0],g[2],k+i(-2,2)),b=d&&y<5?I*.27:0;Ye(y%4?n.dark:n.moss,M,0,p-.032,0,R,V<.72?Math.min(.137,T+b):T+b,R*i(.63,1.7),i(.56,1.09),i,.32)}for(let y=0;y<31;y++){const I=i(-1.5,1.5),R=i(-Math.min(2.83,u-.42),.37),T=E(I,0,R),q=Ht(T[0],T[2],i(0,_)),x=i(.021,.065),g=p+.01,V=Dt(Vk[y%4],i(.64,1.36));n.foliage.face(q(0,g,-x*1.53),q(-x,g+.012,.04),q(0,g+.034,x*1.86),q(x,g+.018,0),V,[0,0,.33,.51,.5,.82,1,0])}}}function Lx(n,t){const e=se(67321+t.id*71);t.props=[],t.damage&&Tk(n,t,e),n.flush();const i=n.trim.parent,A=i.children.length;t.damage||Tk(n,t,e);for(let s=0;s<t.floors;s++)(!t.damage||s<t.floors-1)&&Zx(n,t,s,bA+s*t.rise),Hx(n,t,s,e),vx(n,t,s,e);n.flush(),t.furnishings=i.children.slice(A);for(const s of t.furnishings)s.userData.interiorDetail=!0}const{sin:Dx,cos:Yx,abs:Uk,ceil:bk,hypot:ga,atan2:jk}=Math;function $c(n,t,e,i,A){const[s,,o]=t;Yn(n,{x:0,z:0,r:ga(s,o)},jk(s,o),t[1],e,i,.055,A,!0)}function Fx(n,t,e){const{a:i,points:A,end:s}=t,o=Ht(0,0,i),r=c=>-1.03-1.27*(1-Uk(c-148)/19);function l(c,a){const[p,,u]=c,[S,,k]=a,d=ga(p-S,u-k),f=r(ga(p,u)),h=r(ga(S,k));n.dark.face([p,f,u],[S,h,k],a,c,.65);const m=bk(d/.63);for(let E=0;E<m;E++){const J=(E+.5)/m,y=f+(h-f)*J,I=p+(S-p)*J,R=u+(k-u)*J,T=Ht(I,R,jk(u-k,S-p)),q=4;for(let x=0;x<q;x++){const g=d/m*e(.94,1.33),V=e(.67,1.19)*(-y/q),M=y*(1-x/q);Ye(x===3&&e()<.34?n.moss:n.dark,T,0,M,-.067,g,V,.77,e(.59,1.04),e,.373)}if(e()<.26&&ga(I,R)>149.5){$c(n,[I,-.16,R],e(2.6,11.4),e(.47,1.36),e);let g=T(0,-1.04,0);for(let V=1;V<=7;V++){const M=T(.28*Dx(1.3*V),-1.04-V*.81,.45+.38*Yx(.92*V));rt(n.bark,g,M,.034*(8-V),.034*(7.1-V),.711,6),g=M}}}}for(let c=1;c<A.length;c++){const[a,p,u]=A[c-1],[S,k,d]=A[c],f=o(p,0,a),h=o(u,0,a),m=o(k,0,S),E=o(d,0,S),J=Math.max(1,bk((S-a)/1.44));for(let y=0;y<J;y++){const I=g=>{const V=a+(S-a)*g;return[o(p+(k-p)*g,0,V),o(u+(d-u)*g,0,V)]},[R,T]=I(y/J),[q,x]=I((y+1)/J);n.terrace.face(R,q,x,T,e(.603,.845),[p,a,k,S,d,S,u,a])}n.dark.face(o(p,r(a),a),o(u,r(a),a),o(d,r(S),S),o(k,r(S),S),.59),l(f,m),l(E,h),c===A.length-1&&l(m,E)}for(const c of[-1,1]){rt(n.dark,o(c*1.22,-16.35,138.1),o(c*1.15,-1.45,s-3.37),1.64,.877,.86,9),rt(n.brass,o(c*1.36,-14.37,138.52),o(c*1.12,-1.54,s-3.362),.258,.178,1.08,7);for(let a=0;a<6;a++){const p=141+a*.825;if(a>2&&c===1)break;H(n.dark,o,c*2.28,-.3,p,.487,.661,.85,.843),Ye(n.trim,o,c*2.28,.321,p,.541,e(.12,.67),.83,.845,e,.271)}}for(let c=0;c<530;c++){const a=e(144,s-1),[p,u]=Dr(t,a),S=e(p+.24,u-.24),k=Uk(S)>2.04&&a>148,d=k?e(.106,.875):e(.028,.135),[f,,h]=o(S,0,a),m=Ht(f,h,e(0,_));Ye(k&&c%4===1?n.moss:c%4?n.dark:n.trim,m,0,-d*.16,0,d,d*e(.333,k?.971:.438),d*e(.636,1.425),e(.421,.961),e,.259)}for(let c=0;c<32;c++){const a=e(143,s-3.67);let p=e(-2,2);for(let u=0;u<11;u++){const S=a+u*.199,[k,d]=Dr(t,S),f=.023*(1.04-u/12),h=p+e(-.233,.233);if(h<k+.38||h>d-.38)break;n.linen.face(o(p-f,.008,S),o(p+f,.008,S),o(h+f,.008,S+.199),o(h-f,.008,S+.199),[.051,.044,.026]),p=h}}}const{sin:V1,cos:M1}=Math;function tp(n,t,e,i,A,s,o){const r=i*3.55,[l,,c]=t(r,0,e);o.push({x:l,z:c,r:1.28});const a=A?6.84:2.71;for(let p=0;p<Math.ceil(a/.482);p++){const u=p===0?2.11:p<3?1.781:1.45;for(const S of[-1,1]){const k=p*.482;Ye(p%6===1?n.trim:n.dark,t,r+S*u*.242,k-.036,e,u*.504,.532,1.791,s(.61,.98),s,.091)}}for(const p of[-1,1]){const u=t(r+p*.467,0,e+.89);At(n.trim,u[0],u[2],[[0,.31],[.74,.272],[.88,.184],[a,.182],[a+.14,.243],[a+.247,.285]],9,.77),At(n.gold,u[0],u[2],[[.78,.287],[.85,.279],[.874,.21]],12,.88)}if(A){H(n.trim,t,r,a+.06,e,1.95,.437,2.27,.792),H(n.gold,t,r,a+.34,e,1.984,.095,2.31,.82);const p=i===1?4:7;for(let u=0;u<p;u++){const S=u*.133+.066,k=(f,h,m)=>t(i*((3.55+h)*M1(S)-f*V1(S)),a+.51+(3.55+h)*V1(S)+f*M1(S),e+m),d=(f,h,m)=>k(f,h,-i*m);Ye(u%3?n.trim:n.dark,d,0,-.731,0,.511,1.43,1.741,s(.65,1),s,u===p-1?.32:.089)}$c(n,t(r,a+.35,e+1.16),s(4.3,6.77),2.04,s)}else{for(let p=0;p<8;p++)Ye(p%4?n.dark:n.moss,t,r+s(-.47,.47),a+.058,e+s(-.57,.57),.76,s(.35,1.047),.69,.711,s,.32);$c(n,t(r,a+.41,e+.95),2.4,1.47,s)}}function U1(n,t,e,i,A,s,o){const r=Ht(0,0,t),l=-8.81;rt(n.dark,r(0,-20.14,137),r(0,l-1,e),1.89,1.321,.654,9),rt(n.trim,r(.08,-4.56,139),r(.08,l-.315,e),1.246,.93,.721,9);const[c,,a]=r(0,0,e);At(n.dark,c,a,[[l-6.42,0],[l-5.86,1.3],[l-2.46,1.88],[l,2.11],[l+.34,2.84],[l+.67,2.69],[l+.71,0]],12,.763),At(n.gold,c,a,[[l-2.77,1.916],[l-2.48,1.962]],12,.66);for(let p=0;p<i;p++){const u=t+s*(p+.5)*.018,S=l-A*(p/i)**2,k=Ht(V1(u)*e,M1(u)*e,u);Ye(p%5?n.dark:n.trim,k,0,S-1.56,0,.0195*e,1.956,2.27,o(.58,.85),o,p===i-1?.34:.093),p%3===1&&(rt(n.brass,k(0,S,0),k(0,S-.27,o(1.411,3.147)),.14,.07,.99),p+3<i&&rt(n.dark,k(0,S-.81,0),k(0,S-8.91,139-e),.659,.87,.69,7)),p%2===0&&$c(n,k(0,S+.21,1.12),o(2.84,10.54),1.432,o)}}function zx(n,t){const e=se(474703);n.streetObjects=[];for(const[i,A]of qc.entries()){const s=Ht(0,0,A.a);Fx(t,A,e),i===0&&(tp(t,s,151.7,-1,!0,e,n.streetObjects),tp(t,s,151.7,1,!0,e,n.streetObjects),tp(t,s,157.8,-1,!1,e,n.streetObjects)),i===2&&tp(t,s,153.25,-1,!1,e,n.streetObjects),i!==1&&U1(t,A.a,A.end-4.5,i?5:9,1.63,i?-1:1,e),t.flush()}U1(t,.419,161.33,6,2.04,-1,e),U1(t,.946,154.74,4,.65,1,e)}const{sin:Hn,cos:Ai,PI:KA,abs:Ck}=Math,Xx=(n,t=0)=>Ht(Hn(n)*t,Ai(n)*t,n),ar=Gi(0,le.r),mi=Ht(ar[0],ar[2],le.a);function _x(n,t){const[e,,i]=ar;function A(l,c,a,p,u=1,S=192){At(l,e,i,[[p,c],[p,c-a]],S,u)}A(n.dark,26.49,26.49,-.024,.424);for(let l=0;l<12;l++){const c=26.45-2.215*l,a=Math.max(7,Math.round(c*2.26));for(let p=0;p<a;p++){const u=(p+l*.437)*_/a,S=t(-.007,.004);At(l<4&&p%17===0?n.moss:n.relic,e,i,[[S,c],[S,Math.max(0,c-2.176)]],4,t(.513,1.074),u,u+_/a-.026/c)}}for(const[l,c]of[[26.56,.53],[23.17,.64],[21.35,2.323],[18.02,1.151],[13.36,.541],[4.45,.84],[2.03,.61]])A(n.enamel,l,c,.013,.604),A(n.gold,l,.097,.019,1.31),A(n.gold,l-c+.063,.076,.018,1.234);for(const l of[26.18,22.88,21.07,19.33,17.2,13.04,4.028,1.729])A(n.aether,l,.041,.021,.93);const s=(l,c,a)=>mi(c*Hn(l),a,c*Ai(l)),o=(l,c,a,p,u,S,k,d,f=1)=>{const h=Math.atan2(u-a,S-p),m=Ai(h)*k*.5,E=-Hn(h)*k*.5;l.face(c(a-m,d,p-E),c(u-m,d,S-E),c(u+m,d,S+E),c(a+m,d,p+E),f)},r=(l,c,a,p,u,S,k,d=1)=>l.face(c(a-u,k,p),c(a,k,p+S),c(a+u,k,p),c(a,k,p-S),d);for(let l=0;l<12;l++){const c=l*_/12,a=Se(mi,0,0,c),p=l%3===0,u=p?16.8:12.63;for(const k of[-1,1]){const d=(E,J=0)=>k*(1.891*Hn(KA*E)**.87*(.59+.551*E)+J),f=E=>3.975+E*(u-3.975);for(let E=0;E<28;E++){const J=E/28,y=(E+1)/28;n.enamel.face(a(0,.024,f(J)),a(d(J),.024,f(J)),a(d(y),.024,f(y)),a(0,.024,f(y)),k<0?.232:.94),o(n.gold,a,d(J),f(J),d(y),f(y),.114,.031,1.39),o(n.aether,a,d(J)*.826,f(J),d(y)*.826,f(y),.034,.033)}const h=E=>{const J=.28+E*1.71*KA,y=.833*(1-E)+.081;return[k*(1.963-y*Ai(J)),10.19+y*Hn(J)]};for(let E=0;E<20;E++)o(n.gold,a,...h(E/20),...h((E+1)/20),.07,.034,1.18);const m=p?7.98:7.19;n.gold.tri(a(0,.036,4.19),a(k*.826,.036,m),a(0,.036,u-.292),k>0?1.67:.691)}r(n.enamel,a,0,7.823,.474,1.773,.039,1.66),r(n.aether,a,0,7.823,.257,1.209,.042);const S=Se(mi,0,0,c+KA/12);r(n.gold,S,0,14.84,1.308,1.927,.028),r(n.enamel,S,0,14.84,.991,1.645,.032),r(n.aether,S,0,14.84,.333,1.076,.036);for(let k=0;k<4;k++){const d=c+_*k/48,f=Se(mi,0,0,d),h=k%2?.71:1;o(n.gold,f,-1.176,20.016,0,20.93,.079,.032),o(n.gold,f,0,20.93,1.176,20.016,.079,.032),o(n.gold,f,-1.176,20.016,0,19.34,.079,.032),o(n.gold,f,0,19.34,1.176,20.016,.079,.032),r(n.aether,f,0,20.064,.27*h,.534*h,.035),r(n.gold,f,0,22.03,.26*h,.411*h,.028),r(n.gold,f,0,18.48,.193,.347,.024);for(let m=0;m<5;m++){const E=d+_*(m+.5)/240,J=Se(mi,0,0,E);o(n.gold,J,0,17.41,0,17.41+(m===2?.396:.225),.056,.027,1.23)}}}for(let l=0;l<24;l++){const c=Se(mi,0,0,_*l/24);r(n.gold,c,0,2.68,.27,.861,.029,1.42),r(n.aether,c,0,2.68,.084,.563,.033)}A(n.gold,1.471,1.471,.034,1.37,96),A(n.enamel,1.17,1.17,.037,.636,96);for(let l=0;l<8;l++){const c=l*_/8,a=l%2?.621:1.18;n.aether.tri(s(c-.43,.227,.043),s(c,a,.043),s(c+.43,.227,.043),1)}A(n.aether,.25,.25,.045,1,40);for(let l=0;l<96;l++){const c=le.a+l*_/96;At(n.trim,e,i,[[.014,25.899],[.014,23.204]],2,t(.653,1.019),c,c+_/96-.0011),l%4===0&&r(n.gold,Se(mi,0,0,l*_/96),0,24.585,.518,1.145,.023)}}function $x(n,t){const[e,,i]=ar,A=[[-15.44,.01],[-14.25,3.91],[-11.26,6.73],[-9,12],[-7.61,16.72],[-6.34,19.84],[-4.81,22.45],[-3.41,24.85],[-3.07,25.91],[-2.69,26.24],[-1.23,26.61],[-.41,26.81],[-.19,27],[0,27],[0,26.16]];At(n.dark,e,i,A,144,.688);for(let s=0;s<24;s++){const o=Se(mi,0,0,_*s/24),r=o(0,0,24.472);At(n.trim,r[0],r[2],[[-8.4,.086],[-5.62,.638],[-5.04,1.071],[-4.51,.86],[-3.28,1.519],[-2.71,1.343]],8,t(.482,.81));let l;for(const[c,a]of A.slice(1,10)){const p=o(0,c-.334,a+.066);l&&rt(n.trim,l,p,.447,.471,.735,8),l=p}for(let c=0;c<3;c++){const a=Se(o,(c-1)*2.132,26.01);Ye(c===1?n.trim:n.dark,a,0,-2.77,0,2.252,t(2.3,2.643),1.374,t(.493,.916),t,.118)}s%3!==0&&no(n,o,0,-.56,26.838,t(3.57,10.35),t(1.84,4.26),t)}for(const[s,o]of[[-9.46,11.77],[-3.45,25.34],[-.68,26.95]])At(n.trim,e,i,[[s-.28,o-.58],[s,o+.28],[s+.29,o+.28],[s+.52,o-.13]],112,.646);_x({...n,enamel:n.relic,gold:n.brass,aether:n.gold},t);for(let s=0;s<44;s++){const o=Se(mi,0,0,t(0,_)),r=t(9,26),l=t(.024,.145);let c=t(-1,1);for(let u=0;u<16;u++){const S=r-.418*u,k=l*(1-u/16),d=c+t(-.264,.264);n.linen.face(o(c-k,.062,S),o(c+k,.062,S),o(d+k,.062,S-.435),o(d-k,.062,S-.435),[.044,.039,.027]),c=d}const a=s*_/44;if(Ai(a)<-.85)continue;const p=Se(mi,0,0,a);for(let u=0;u<21;u++){const S=t(22.62,26.67),k=t(.131,.785)*(Math.abs(Hn(a))<.091?.274:1);Ye(u%3?n.dark:n.moss,p,t(-1.42,1.42),-.073,S,k,k*t(.34,.89),k*.834,.633,t,.323)}}}function tq(n,t){const e=Se(mi,0,0,t),i=Se(e,0,24.68),[A,,s]=i(0,0,0),o=Ck(Ai(t))<.32?5.64:4.21;At(n.trim,A,s,[[0,1.274],[.274,1.263],[.332,1.061],[.627,1.086],[.72,.79],[1.165,.622],[1.417,.526],[1.84,.494],[2.12,.729],[2.243,.866],[2.391,.881],[2.492,0]],12,.904),At(n.enamel,A,s,[[.683,.898],[1.179,.693],[1.566,.592],[1.956,.641]],12,1.376);for(const[c,a]of[[.3,1.168],[.66,.941],[1.41,.634],[1.941,.723],[2.196,.906]])At(n.gold,A,s,[[c,a-.095],[c+.071,a],[c+.141,a],[c+.175,a-.147]],24,1.213);for(let c=0;c<8;c++){const a=Se(i,0,0,_*c/8);rt(n.gold,a(0,.722,.856),a(0,1.57,.584),.049,.042,1.138),rt(n.gold,a(0,1.57,.584),a(0,2.237,.877),.042,.067,1.256),rt(n.gold,a(0,2.29,.824),a(0,2.864,.693),.112,.005,1.296)}const r=(c,a,p)=>i(a*Hn(c*KA/3),p,a*Ai(c*KA/3));for(let c=0;c<6;c++){const a=r(c,.564,o+.297),p=r(c+1,.564,o+.297),u=r(c,.453,o-.354),S=r(c+1,.453,o-.354);n.prism.tri(a,p,i(0,o+1.916,0),c%2?.726:1.154),n.prism.face(u,S,p,a,c%3?.34:.983),n.prism.tri(S,u,i(0,o-1.244,0),c%2?.526:.92)}const l=(c,a,p,u)=>{const S=k=>{const d=c*Hn(k),f=c*Ai(k)*Ai(a);return i(d*Ai(p)+f*Hn(p),o+c*Ai(k)*Hn(a),f*Ai(p)-d*Hn(p))};for(let k=0;k<68;k++){const d=S(k*_/68);rt(n.gold,d,S((k+1)*_/68),u,u,1.646,6),k%17===0&&At(n.aether,d[0],d[2],[[d[1]-.137,0],[d[1],.124],[d[1]+.137,0]],8,1.37)}};l(1.225,1.16,.333,.063),l(1.39,-.47,1.61,.043),l(1.09,.034,.16,.033);for(const c of[-1,1]){const a=p=>i(c*(.662+1.098*Hn(p*KA*.939)),2.34+p*(o-.194),-.021+Hn(KA*p)*.17);for(let p=0;p<26;p++)rt(n.gold,a(p/26),a((p+1)/26),.184-p*.00692,.184-(p+1)*.00692,1.14,7)}}function eq(n,t){const e=Xx(le.a);for(const s of[-1,1]){const o=Se(e,s*4.31,110.73),r=Se(e,s*4.31,98.879,-KA/2);eo(n,o,-27.264,8.245,1.232,t),to(n,r,-19.02,11.851,14.211,1.36,1.97,t,[1,1],24);for(const l of[-1,1]){const c=l*11.851;for(let a=0;a<12;a++){const p=(a+.5)/12,u=c*(1-p),S=14.449,k=-19.02+Math.sqrt(Math.max(0,S*S-(Ck(u)+S-11.851)**2)),d=l<0?-.89-2.389*(1-p):-1.608-4.635*(1-p);d>k&&H(n.dark,r,u,k,0,1.011,d-k,1.61,.679)}}for(const l of[-1,1]){const c=Se(r,l*8.97,1.003*s);da(n,c,-7.47,2.346,l===s),no(n,c,0,-4.26,.211,t(4.59,9.89),2.55,t)}for(let l=0;l<5;l++){const c=89+l*2.28;rt(n.trim,e(s*4.323,-5.24,c),e(s*2.892,-.464+OS(c)-85,c),.393,.418,.664,7)}rt(n.dark,e(s*4.31,-18.99,110.7),e(s*8.85,-3.92,117.4),1.049,.77,.75,9),rt(n.trim,e(s*4.31,-19.3,110.7),e(s*3.76,-5.13,119.83),1.052,.933,.769,8),no(n,o,0,-4.21,1.31,11.46,2.41,t)}const i=Se(e,0,110.73);to(n,i,-19.02,4.31,6.41,.957,1.993,t),da(n,Se(i,0,.433),-15.218,1.666);for(const s of[-1,1])rt(n.trim,i(s*4.31,-18.822,0),i(0,-7.631,1.162),.631,1.122,.714,8);H(n.dark,e,0,-6.731,93.28,6.92,2.483,13.7,.718);const A=(s,o,r)=>e(s,o+OS(r)-85,r);for(let s=0;s<38;s++){const o=80+(s+.5)*.5;H(n.dark,A,0,-3.61,o,6.611,3.281,.515,.81),H(n.terrace,A,0,-.376,o,7.2,.378,.497,t(.78,.956));for(const r of[-1,1])if(H(n.dark,A,r*3.278,-1.05,o,.461,1.187,.516,1.45),H(n.trim,A,r*3.302,1.036,o,.147,.109,.516,1.29),H(n.trim,A,r*2.811,.008,o,.082,.007,.498,1.08),s%4===0&&H(n.trim,A,r*3.302,0,o,.217,1.128,.211,1.12,.67),s%4===0){const l=(c,a)=>A(r*(3.332+Hn(c*KA/2)*.158),a,o+c);rt(n.brass,l(0,.865),l(1,.194),.048,.048,1.204,6),rt(n.brass,l(1,.194),l(2,.865),.048,.048,1.204,6)}}}function nq(n,t){const i=new Ee,A=se(56531),s=[];for(let l=0;l<94;l++){const c=Tc[l%Tc.length],a=A(23.263,25.94),p=c+A(-.057,.057);s.push(...mi(a*Hn(p),A(0,1),a*Ai(p)))}i.setAttribute("position",new Xt(s,3)),i.computeBoundingSphere(),i.boundingSphere.radius+=10;const o=new be({uniforms:{seconds:n.time},blending:QA,depthWrite:!1,transparent:!0,vertexShader:`
    uniform float seconds;
    varying float pulse;
    void main(){
      float f=fract(position.y+.134*seconds);
      vec3 p=position;
      p.y=1.43+6.8*f;
      p.x+=.35*sin(2.16*p.z+.713*seconds);
      p.z+=.28*cos(2.28*p.x+.611*seconds);
      vec4 v=modelViewMatrix*vec4(p,1.);
      pulse=sin(3.14159*f)*(.54+.424*sin(position.x*7.+2.*seconds))*(1.-smoothstep(40.,115.,-v.z));
      gl_PointSize=clamp(143./max(1.,-v.z),1.,17.);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying float pulse;
    void main(){
      float d=length(gl_PointCoord-.5);
      gl_FragColor=vec4(vec3(2.6,1.83,.77),pulse*(exp(-d*d*96.)+.24*exp(-d*d*16.)));
    }`}),r=new go(i,o);r.name="Pollen of the astrolabe",r.userData.noBake=!0,t.add(r)}function iq(n,t){const e=(s,o)=>{t.flush();const r=new en;r.name=s,r.position.y=o;for(const l of Object.values(t))l.parent&&(l.parent=r);return n.scene.add(r),r};e("Lost market • fracture line",As.y),zx(n,t),e("Flying buttresses and the ribbed approach",le.y);const i=se(871233);eq(t,i);const A=e("Stone astrolabe and fractured courses",le.y);A.scale.setScalar(le.scale),A.position.set(ar[0]*(1-le.scale),le.y,ar[2]*(1-le.scale)),$x(t,i);for(const s of Tc)tq({...t,enamel:t.dark,gold:t.brass},s);t.flush(),nq(n,A)}const Aq=[[16,69.1,10,25,1],[42,61.8,9.2,28.1,2],[62.5,73.2,7.5,16.9,0],[87,65,10.7,23.4,0],[112,70.5,8,20,1],[138.3,61,10,27.7,2],[164,71.5,8.1,20,0],[191,65.5,11.2,26.8,1],[217,71,7.4,18.4,2],[243,64.8,10.5,26.3,0],[268.5,70,9.4,20.4,1],[291.5,61.8,9.7,26,2],[314,72,8.6,21.8,0],[344.2,66.1,9.1,28.2,1],...Ed],sq=[3621450,2108209,3425613,2108726,2505279,3422510].map(ge),oq=[8409641,1194567,5780527,1722174,4207903].map(ge);function lr(n,t,e,i,A,s){const o=(i*i-1)*.5,r=1+o,l=Math.acos(o/r),c=[[n-A,t]];for(let a=0;a<=2*s;a++){const p=a<=s?a/s:(2*s-a)/s;c.push([n+(a<=s?-1:1)*A*(r*vt(p*l)-o),e+A*r*Ct(p*l)])}return c.push([n+A,t]),c}function Va(n,t,e,i,A,s,o,r,l=0){let c;for(const[a,p,u]of r){const k=lr(l,e,i,s,A+a,o).map(([d,f])=>t(d,f,p));if(c)for(let d=1;d<k.length;d++)n.face(c[d-1],c[d],k[d],k[d-1],u);c=k}}function b1(n,t,e,i,A,s,o,r,l=1){const[c,a]=r[0],p=A/2,u=(S,k,d,f,h,m,E=1,J=1)=>{if(k-S<1e-5||h<=d&&m<=f)return;const y=e(S),I=e(k);n.face(t(S,d,0),t(k,f,0),t(k,m,0),t(S,h,0),1,[i+S,d,i+k,f,i+k,m,i+S,h],[y,I,I,y],[E*l,E*l,J*l,J*l])};for(let S=0;S<2;S++){const k=pn(-p,c,S*.5),d=pn(-p,c,(S+1)*.5);u(k,d,s,s,o,o,.91,.88),u(-d,-k,s,s,o,o,.91,.88);const f=pn(c,-c,S*.5),h=pn(c,-c,(S+1)*.5);u(f,h,s,s,a,a,.93,.513)}for(let S=2;S<r.length-1;S++){const[k,d]=r[S-1],[f,h]=r[S];u(k,f,d,h,o,o,.99,.71)}}function Js(n,t,e,i,A,s,o,r,l=1){const c=r*.5/Oi(s-i,A-e),a=(i-s)*c,p=(A-e)*c;n.face(t(e-a,i-p,o),t(A-a,s-p,o),t(A+a,s+p,o),t(e+a,i+p,o),l)}function rq(n,t,e,i,A,s,o,r){const l=(a,p,u)=>t(e+vt(a)*p,i+Ct(a)*p,u),c=[[A*.71,s-.035],[A*.75,s+.012],[A*.82,o],[A,o],[A*1.07,s-.025]];for(let a=0;a<r;a++){const p=a*_/r,u=(a+1)*_/r;for(let S=1;S<c.length;S++){const[k,d]=c[S-1],[f,h]=c[S];n.trim.face(l(p,k,d),l(p,f,h),l(u,f,h),l(u,k,d),.91)}a%2===0&&n.glass.tri(t(e,i,s-.049),l(p,.73*A,s-.049),l(u,.73*A,s-.049),oq[a%5])}for(let a=0;a<3;a++){const p=a*_/6,u=vt(p)*A*.76,S=Ct(p)*A*.76;Js(n.brass,t,e-u,i-S,e+u,i+S,s,.017)}}function aq(n,t,e,i,A,s,o,r,l,c,a){const p=i/2,u=[1,1,1],S=n.glass,k=lr(0,A,s,o,p+.03,r);for(let f=2;f<k.length-1;f++){const[h,m]=k[f-1],[E,J]=k[f];S.face(t(h,A,-.473),t(E,A,-.473),t(E,J,-.473),t(h,m,-.473),u,[a+h/i,0,a+E/i,0,a+E/i,(J-A)/i,a+h/i,(m-A)/i])}if(!(s-A<1.5))for(let f=A+.89;f<s+.15;f+=.86)Js(n.iron,t,-p,f,p,f,-.39,.038,.72);if(!l){if(Js(n.iron,t,0,A,0,s+p*o,-.389,.042,.87),c)for(let f of[-1,1])Js(n.iron,t,f*p*.51,A,f*p*.51,s+p*.94,-.39,.023,.85);return}for(const f of[-1,1]){const h=f*.5*p;Va(n.trim,t,A,s,p*.424,1.39,c?5:3,[[0,-.409,.51],[.026,-.248,.75],[.058,-.215,.95],[.072,-.38,.68]],h),Js(n.iron,t,h,A,h,s+.571*p,-.39,.028,.77)}H(n.trim,e,0,A,-.289,.11,s-A+.166,.229,.85),c&&rq(n,t,0,s+.976*p,.269*p,-.37,-.24,12)}function Ok(n,t,e,i,A){const{x:s,z:o,r,hero:l,satellite:c}=t,{a,step:p,slot:u,base:S,top:k,door:d}=e,f=i==="gallery",h=(i==="hall"||i==="library")&&!d,m=d?ze(p*.673,2.47):f?ze(1.25,p*.34):h?ze(2.04,p*.47):ze(1.1,p*.259),E=m*.5,J=d?1.22:f?1.29:1.48,y=d?S+.02:S+(f?.294:h?.347:.395),I=f?.179:d?.36:.248,R=gA(y+(d?1.84:.5),k-(f?.47:.85)-(E+I)*J),T=l||h&&!c,q=T?6:4,x=(K,w,N)=>Bt(s,o,r+N,a+K/r,w),g=K=>[Ct(a+K/r),0,vt(a+K/r)],V=Ht(s+r*Ct(a),o+r*vt(a),a);b1(n.shell,x,g,u*p,p,S,k,lr(0,y,R,J,E+I,q),t.color);const M=T||d?[[0,-.52,.29],[.032,-.37,.47],[.046,-.23,.64],[.07,-.16,.72],[.07,-.026,.73],[I*.53,.066,.9],[I*.55,.139,1.03],[I*.82,.139,1.07],[I,.084,.93],[I,0,.82]]:[[0,-.51,.29],[.062,-.09,.71],[.09,.105,.96],[I,.105,1.02],[I,0,.82]];if(Va(n.trim,x,y,R,E,J,q,M),d||l||f&&t.id%3===1){const K=T||d?.145:.113;Va(n.gold,x,y,R,E,J,q,[[I*.56,K,.912],[I*.648,K+.026,1.144],[I*.812,K,1.146]]);for(const w of[-1,1]){const N=w*(E+I*.691);H(n.gold,V,N,R-.092,.151,.281,.139,.232,1.221)}}if(d||T){const K=I+.014,w=K+(d?.258:.139),N=d?.112:.076,X=(v,$)=>lr(0,y,R,J,E+v,q).map(([ut,kt])=>x(ut,kt,$)),D=X(K,N),st=X(w,N),St=X(K,-.016),nt=X(w,-.016);let at=0;for(let v=1;v<st.length;v++){const $=D[v-1],ut=D[v],kt=st[v],Y=st[v-1],ot=at+Oi($[0]-ut[0],$[1]-ut[1],$[2]-ut[2])/(3*(w-K));n.frieze.face($,ut,kt,Y,d?.954:.88,[at,0,ot,0,ot,1,at,1]),n.trim.face(St[v-1],St[v],ut,$,.69),n.trim.face(Y,kt,nt[v],nt[v-1],.829),at=ot}}const b=.24+(.5*m+I)**2/(2*r);if(H(n.trim,V,0,y-.107,-b*.48,m+I*2+.16,.145,b+.47,.92),d){const K=4*TA;for(let w=0;w<K;w++){const N=w/K,X=1.988-N*1.67;H(n.terrace,V,0,.728*N,(X-.486)/2,m+1.19-.89*N,.728/K+.004,X+.486,.971)}for(const w of[-1,1]){const N=w*(E+.357);H(n.trim,V,N,.26,.09,.41,.65,.78,.83),H(n.trim,V,N,.9,.092,.301,R-.91,.55,1),H(n.trim,V,N,R-.22,.114,.445,.245,.74,.85)}}else if(T){H(n.trim,V,0,y-.237,.03,m+.41,.145,.303,.82,1.14,.053,1.29),H(n.trim,V,0,R+(E+I*.48)*J,.16,.248,.38,.254,1.051,1.56,.033,1.26);for(const K of[-1,1])H(n.trim,V,K*(E+.132),R-.085,.062,.274,.132,.279,.96)}const j=t.damage&&!d&&(u===0||Ct(u*14.743+S*2.731+s*.99)<-.124),O=2*((u+Math.floor(S+Math.abs(t.x)))%5);if(!j&&!d){aq(n,x,V,m,y,R,J,q,h,T,O);const K=Math.round((S-.68)/t.rise);t.panes[K*t.bays+u]=[m,y-.738-K*t.rise,R-y,O+J*.5]}{const K=(D,st,St)=>Bt(s,o,r-.756-St,a-D/r,st),w=D=>[-Ct(a-D/r),0,-vt(a-D/r)],N=I*.72;b1(n.dark,K,w,u*p,p,S,k,lr(0,y,R,J,E+N,q),.794),Va(n.trim,K,y,R,E,J,q,[[0,-.298,.52],[.032,-.17,.76],[.065,.04,.88],[N,.052,.86],[N,0,.72]]);const X=Ht(s+(r-.755)*Ct(a),o+(r-.755)*vt(a),a+Math.PI);if(H(n.trim,X,0,y-.096,.001,m+N*2+.123,.128,.842,.716),j){const D=Ct(u+S),st=(nt,at,v)=>{const $=[nt,at,v],ut=$.map(([kt,Y])=>x(kt,Y,-.476));n.glass.tri(...ut,1,null,null,$.flatMap(([kt,Y])=>[O+kt/m,(Y-y)/m]))};for(const nt of[-1,1]){const at=E*nt,v=6;for(let $=0;$<v;$++){const ut=pn(y,R,$/v),kt=pn(y,R,($+1)/v),Y=.91+.074*Ct(nt*3.87+$*2.1+S);$!==3&&st([at,ut],[at,kt],[at*($===0?.56:Y),pn(ut,kt,.47+.38*vt($+S))])}st([at*.42,y],[at,y],[at*.764,y+.227+.123*D]),Js(n.iron,x,at,y+.224,at*(.67+nt*.133*D),y+.138,-.46,.033,.76)}const St=R+E*J;st([0,St],[.34*E,St-.61*E],[D*E*.108,St-.48*E]),Js(n.iron,x,0,St,.037*D,St-E*.41,-.47,.03,.88),Js(n.iron,x,.037*D,St-E*.41,-.154*D,St-E*.68,-.47,.022,.8)}}if(d)for(const K of[-1,1]){const w=(st,St,nt)=>V(K*(E+.037+st+.21*nt),St,nt);for(let st=0;st<7;st++)H(n.bark,w,0,y,.113+st*.146,.088,2.34-.024*st,.143,.84+.09*Ct(st));for(let st=0;st<3;st++)H(n.iron,w,-.057,y+.16+st*.87,.545,.041,.107,1.053);const N=K*(E+.397),X=y+2.723;H(n.iron,V,N,X,.38,.138,.365,.144),rt(n.iron,V(N,X+.114,.319),V(N,X+.494,.981),.045,.036,1,6),rt(n.brass,V(N,X+.38,.365),V(N,X+.452,1.088),.031,.028,.94,5);const D=V(N,X+.438,.943);eA(n,D[0],X-.166,D[2],.83,a)}}function j1(n,t,e,i,A,s,o=!0){H(n.trim,t,0,e,i,A,.154,.32,.9);const r=Math.max(2,Math.round(A/(o?.5:1.25)));for(let l=0;l<=r;l++){const c=pn(-A*.5,A*.5,l/r);l===0||l===r||l%4===0?(H(n.trim,t,c,e+.122,i,.226,s-.213,.243,.97,.77),H(n.trim,t,c,e+s-.188,i,.251,.084,.272,.9,1.18)):H(n.iron,t,c,e+.13,i,.047,s-.182,.048,1)}H(n.trim,t,0,e+s-.11,i,A+.22,.176,.361,.99),o&&Br(n,t,0,e+s-.109,i+.187,A+.22,.168,.827),H(n.brass,t,0,e+s+.054,i,A+.21,.023,.218,.61)}function lq(n,t,e,i,A){const{x:s,z:o,r}=t,l=Ht(s+r*Ct(e),o+r*vt(e),e);for(const c of[-1,1])H(n.trim,l,c*A*.31,i-1.02,.151,.37,.82,.62,.75,1.35,.408,2.22),H(n.trim,l,c*A*.31,i-.33,.53,.58,.169,1.53,.94);H(n.trim,l,0,i-.206,.597,A+.22,.248,1.995,.93),Br(n,l,0,i-.2,1.606,A+.217,.235,.78),j1(n,l,i,1.445,A,.985);for(const c of[-1,1]){const a=(p,u,S)=>l(c*A/2+S,u,.617+p);j1(n,(p,u,S)=>a(-p,u,S),i,0,1.614,.985)}}function Gk(n,t,e,i,A){const{x:s,z:o,r}=t,l=Ht(s+r*Ct(e),o+r*vt(e),e);if(H(n.dark,l,0,.17,.246,1.133,2.2,1.672,1,.855,-.13,.75),H(n.trim,l,0,2.37,.197,1.033,.234,1.317,.917,.812,-.086,.79),H(n.shell,l,0,2.604,.165,.844,i-2.92,1.005,.882,.75,-.121,.58),H(n.trim,l,0,i-.338,.112,.752,.361,.652,.94,1.37,.014,1.42),H(n.trim,l,0,i,.13,1.088,.155,.989,.97),A){const c=l(0,0,.49),a=i-.397;At(n.trim,c[0],c[2],[[2.49,.19],[2.69,.211],[2.9,.143],[a-.22,.123],[a,.206],[a+.11,.265]],8,.78),At(n.brass,c[0],c[2],[[2.94,.148],[3.018,.148]],8,.82);for(let p=5.5;p<a-.7;p+=5.23)H(n.trim,l,0,p,.112,.852,.164,.918,.939)}}function cq(n,t,e){const{x:i,z:A,r:s,H:o,dome:r,bays:l,satellite:c}=t,a=l*6,p=s+.644,u=r===2?s*.98:r===1?s*.723:s*.56,k=[[0,1],[.043,1.023],[.093,.983],[.154,.957],[.246,.945],[.391,.895],[.528,.813],[.661,.703],[.774,.569],[.87,.426],[.94,.296],[1,.111]].map(([J,y])=>[o+u*J,p*y]),d=t.hero||r===2&&t.id%3!==1||t.id===4;At(d?n.gold:n.copper,i,A,k,a,e(.87,1.16)),At(n.gold,i,A,[[o+.029,p+.011],[o+.041*u,p*1.027],[o+.052*u,p*1.026],[o+.06*u,p]],a,.74);const f=t.hero?.053:.061;for(let J=0;J<l*2;J++){const y=_*J/(l*2);for(let I=1;I<k.length;I++){const[R,T]=k[I-1],[q,x]=k[I],g=Bt(i,A,T,y,R+.026),V=Bt(i,A,x,y,q+.026);rt(J%4&&!d?n.copper:n.gold,g,V,f,f,J%4?.83:.73,4)}}for(let J=3;J<k.length-1;J+=3){const[y,I]=k[J];At(n.copper,i,A,[[y-.058,I+.027],[y,I+.065],[y+.049,I+.026]],a,.73)}const h=o+u,m=s*.118;At(n.brass,i,A,[[h-.09,m*1.57],[h+.18,m*1.34],[h+.27,m*.87]],a/2,.91);let E=h+.31;if(r===1&&!c){At(n.trim,i,A,[[h-.38,.92],[h+.13,1.464],[h+.37,1.566],[h+.49,1.526],[h+.53,1.13]],32,.82),At(n.glass,i,A,[[h+.44,.979],[h+2.34,.979]],16,sq[2]);for(let y=0;y<8;y++){const I=_*y/8,R=Bt(i,A,1.31,I,h+.447);At(n.trim,R[0],R[2],[[h+.4,.19],[h+.79,.121],[h+2.03,.121],[h+2.26,.215]],8,.94)}At(n.trim,i,A,[[h+2.19,.955],[h+2.28,1.498],[h+2.43,1.614]],32,.94),At(n.copper,i,A,[[h+2.42,1.674],[h+2.61,1.4],[h+2.99,1.01],[h+3.68,.547],[h+4.21,.14]],32,.91),E=h+4.154}At(n.gold,i,A,[[E-.156,m*.92],[E+.138,m*.48],[E+.389,.113],[E+.58,.253],[E+.78,.202],[E+.861,.087],[E+(r===0?.946:1.815),0]],12,.977)}function Wk(n,t,e){const{halls:i}=n,A=i.length,s=n.shell.parent.position.y;if(qI(t,s===81?2:s===58?1:0,s,A),t.remote=t.level===0&&s<30,t.panes=[],ek(n,t,!0),i.push(t),t.damage?H2(n,t,Ok,Gk):pq(n,t,e),t.remote){const o=Ht(t.x,t.z,t.rot);H(n.dark,o,0,-.59,t.r+.916,4.88,.74,3.57,.79);for(const r of[-1,1])H(n.trim,o,1.97*r,.123,t.r+1.27,.29,.81,2.61,.8);H(n.trim,o,0,.123,t.r+2.61,4.21,.83,.28,.8)}ek(n,t,!1),T2(n,t),Lx(n,t)}function pq(n,t,e){const{x:i,z:A,r:s,H:o,bays:r,rot:l,satellite:c,hero:a}=t,p=r*6,u=_*s/r;At(n.dark,i,A,[[-.25,s+.92,.56],[.17,s+.91,.72],[.23,s+.78],[.36,s+.73],[.48,s+.45],[.631,s+.18]],p,.96,l-u/(2*s),l-u/(2*s)+_),At(n.trim,i,A,[[.456,s+.47],[.505,s+.478],[.577,s+.337],[.648,s+.237],[.683,s-.026,.73]],p,.85);const S=t.floors,k=Array.from({length:S+1},(f,h)=>.68+t.rise*h),d=k[S-1];for(let f=0;f<S;f++){const h=k[f],m=k[f+1],E=f===S-1;if(f>0){const J=E?.261:.149;At(n.trim,i,A,[[h-.254,s-.05,.79],[h-.227,s+J*.655,.84],[h-.167,s+J,.968],[h-.029,s+J,.997],[h+.074,s+.057,.89],[h+.112,s-.057,.69]],p,.962),!c&&!E&&(At(n.trim,i,A,[[h-.49,s-.036,.56],[h-.433,s+.135,.75],[h-.17,s+.144]],p,.804),Wo(n,i,A,s+.148,h-.429,.253,p,.821)),E&&At(n.gold,i,A,[[h-.184,s+J+.007],[h-.073,s+J+.007]],p,.69)}for(let J=0;J<r;J++){const y=l+J*_/r,I=J===0&&f===0,R=E?"gallery":f===0?"crypt":f===1||J%2===0?"hall":"slit";Ok(n,t,{a:y,step:u,slot:J,base:h,top:m,door:I},R),!c&&!E&&f===1&&J%4===0&&lq(n,t,y,h+.684,u*.81)}}for(let f=0;f<r;f++){const h=l+(f+.5)*_/r;(f%2===0||a)&&Gk(n,t,h,d-.204,a||!c&&f%4===0);const m=Ht(i+s*Ct(h),A+s*vt(h),h);if(H(n.trim,m,0,o-1.85,.089,.466,.973,.37,.788,1.477,.151,2.45),H(n.trim,m,0,o-1.03,.229,.74,.288,1.03,.923,1.282,.044,1.15),!c){const E=m(0,0,.632);At(n.trim,E[0],E[2],[[o-1.16,.094],[o-.941,.167],[o-.76,.193]],8,.87)}}At(n.trim,i,A,[[o-.85,s-.064,.538],[o-.747,s+.535,.703],[o-.694,s+.619,.95],[o-.585,s+.627],[o-.54,s+.532],[o-.24,s+.532,.93],[o-.191,s+.68],[o-.046,s+.72],[o+.031,s+.62]],p,.948),At(n.gold,i,A,[[o-.569,s+.548],[o-.464,s+.548]],p,1.04),Wo(n,i,A,s+.553,o-.46,.221,p,.996);for(let f=0;f<r*3;f++){const h=l+_*f/(r*3),m=Ht(i+s*Ct(h),A+s*vt(h),h),E=o-.354,J=.582;n.gold.face(m(-.267,E,J),m(0,E-.103,J),m(.267,E,J),m(0,E+.116,J),.994),f%3===1&&H(n.gold,m,0,o-1.094,.725,.676,.209,.064,1.067)}cq(n,t,e)}function C1(n,t,e,i,A,s,o,r){const c=s*.5,a=.29,p=o-(c+a)*1.236-1.153;for(const u of[-1,1]){const S=(E,J,y)=>t(u*E,J,u*(A*.5+y)),k=S(0,0,0),d=S(0,0,1),f=()=>[d[0]-k[0],0,d[2]-k[2]],h=lr(0,i,p,1.236,c+a,7);b1(n.shell,S,f,0,e,i,o,h,.865),Va(n.trim,S,i,p,c,1.236,7,[[0,-A*.5,.38],[0,-.39,.58],[.07,-.268,.73],[.07,-.095,.829],[.146,.112,.995],[.238,.121,.922],[a,0,.816]]);const m=e/2-.088;H(n.trim,S,m,.02,.042,.641,.507,.617,.77,.86),H(n.trim,S,m,.541,.031,.443,p-.701,.459,.875),H(n.trim,S,m,p-.244,.089,.689,.31,.672,.957,1.28),H(n.trim,S,0,o-.382,.021,e,.359,.486,.892),Br(n,S,0,o-.379,.275,e,.341),r?(H(n.trim,S,0,o-1.479,.109,.345,.853,.554,.893,1.83),j1(n,S,o+.066,.109,e,.966)):H(n.trim,S,0,o,.059,e,.846,.423,.85)}H(n.terrace,t,0,o-.107,0,e,.191,A+.312,.96)}function Sq(n,t,e){for(let i=0;i<13;i++){const A=t[i],s=t[i+1],o=s.x-A.x,r=s.z-A.z,l=Oi(o,r),c=Math.atan2(-r,o),a=Ht(A.x,A.z,c),p=l-(A.r+s.r)+1.59;if(p<2.5)continue;const u=Math.ceil(p/8.1),S=p/u,k=e(7.4,10.13),d=3.228;for(let f=0;f<u;f++){const h=A.r-.795+(f+.5)*S;C1(n,(E,J,y)=>a(h+E,J,y),S,-.04,d,S-1.34,k,i%3!==1)}}}async function uq(n){const t=new en;t.name="The high city · cloisters, gatehouses & gardens",t.position.y=81;const e=await rI(n,t);n.quality==="live"&&(e.trailScale=md),n.halls=e.halls=[],n.porches=[];const i=se(931264),A=Aq.map(([s,o,r,l,c],a)=>{const p=s*_/360,u=o*Ct(p),S=o*vt(p),k=a===0||a===13,d=a>=14,f=k?Math.atan2(-u,63-S):p+Math.PI+(d?.86:0);return{x:u,z:S,r,H:l,dome:c,a:p,rot:f,hero:k,satellite:d,damage:ok(2,a),color:i(.88,1.113),bays:Math.round(_*r/(d?3.745:4.521))}});n.rooms=A;for(let s=0;s<A.length;s++)Wk(e,A[s],i),(s===3||s===9||s===13)&&e.flush();Sq(e,A,i),e.flush(),W2(e,A,n.quality),e.flush(),wx(n,e,t),e.flush();for(const s of Object.values(e))s.parent&&(s.parent=t);return Y2(e),e.flush(),n.scene.add(t),_2(n,e,Wk,C1),ox(n,e,C1),E2(n,e),L2(n,e),iq(n,e),lI(n,e),m2(n,e),D2(n,e),n.updates.push((s,o)=>{const r=o.position;for(const l of n.halls){const a=(l.x-r.x)**2+(l.z-r.z)**2+(l.datum+l.H*.5-r.y)**2<(l.r+(l.damage?41:68))**2;for(const p of l.furnishings)p.visible=a}}),t}const hq=Object.freeze(Object.defineProperty({__proto__:null,buildTowers:uq},Symbol.toStringTag,{value:"Module"})),yi=Z,{PI:Ma,sin:sn,cos:ep,sqrt:Ua,max:so,min:cr,abs:O1,atan2:ba}=Math,np=Ma*(3-Ua(5)),Ve=(n,t,e)=>new yi(sn(n)*t,e,ep(n)*t),ip=n=>so(0,cr(1,n));function hA(n){return(t=0,e=1)=>{n|=0,n=n+1831565813|0;let i=Math.imul(n^n>>>15,1|n);return i=i+Math.imul(i^i>>>7,61|i)^i,t+(e-t)*(((i^i>>>14)>>>0)/4294967296)}}function dq(n,t,e,i){const A=[[0,-4,0,13.1],[-.5,1,-.3,11.45],[-1.35,5,-.5,9.45],[-1.55,10,.02,8.75],[-.86,15,.77,8.4],[.57,20,1.42,8.05],[1.62,24,1.05,7.94],[1.77,28,.23,7.61],[1.46,32,-.76,6.8],[.78,36,-1.44,5.87],[-.18,40,-1.31,5.11],[-1.4,44,-.56,3.54],[-2.8,47,.16,.9]];n.graft(A.map(o=>new yi(...o)),A.map(o=>o[3]),1.02);function s(o,r,l){const c=Ve(o,r,l);c.z>19&&O1(c.x)<5.1&&(c.x+=(c.x<0?-1:1)*(5.1-O1(c.x))*ip((c.z-19)/7));const a=1.135*c.x,p=1.095*c.z,u=Math.hypot(a,p),S=ba(a,p);return c.y-=(2.45+.42*sn(4*o))*je(sA(S)-1.3,sA(S)+7.5,u)*(1-je(Le(S)-.7,Le(S)+5,u)),c.y-=1.69*je(17.4,22.5,p)*(1-je(28,31,p))*(1-je(1.4,4.75,O1(a))),c}for(let o=0;o<19;o++){const r=o*np+.14+e(-.116,.116),l=e(.7,1.15),c=e(.13,.53)*(e()<.79?1:-1),a=e(-.2,.2),p=e(-.26,.25),u=e(8.7,16.8),S=e(32,45),k=[s(r-c*1.75,5.9,u+6),s(r-c*1.52,7.1,u),s(r-c*.94,8.2,7.2+e(-1.7,1.15)),s(r-c*.54,10.2,5.4+e(-.8,1)),s(r-c*.38,13.1,3.72+e(-.7,.8)),s(r-c*.16,15.8,1.79+e(-.5,.67)),s(r,18.35,e(.64,1.4)),s(r+a*.45,21,e(.23,1.12)),s(r+a,23.9,e(-.22,1.1)),s(r+a+p*.61,26.25,e(-.28,.62)),s(r+a+p,29.2,e(-.32,.7)),s(r+a+p*.85,S*.93,e(-.3,.25)),s(r+a+p+e(-.13,.13),S,-.64)],d=[1.7,2.21,2.76,3.33,2.94,2.35,1.99,1.5,1.15,.94,.65,.36,.08].map(h=>h*l);n.graft(...ki(k.slice(0,10),d.slice(0,10),2),.73);const f=d.slice(8);f[0]*=.8,t.tube(...ki(k.slice(8),f,4),i?8:12,[.88,.9,.81],.12,r);for(let h=0;h<5;h++){const m=5+h%5,E=k[m],J=Math.hypot(E.x,E.z),y=ba(E.x,E.z),I=e(.13,.53)*(h%2?-1:1),R=e(7,14),T=d[m]*e(.24,.54),q=[E],x=[T];for(let g=1;g<6;g++){const V=g*.2,M=y+I*V+sn(V*7)*I*.26+e(-.06,.06),b=g===5?-.39:(1-V)**3*E.y+e(-.25,.59)+.15*sn(9*V+r);q.push(s(M,J+V*R,b)),x.push(T*(1.02-V)**1.2)}if(t.tube(...ki(q,x,3),i?5:8,[.85,.91,.8],.14,h+r),!(h>2))for(let g=1;g<=3;g++){const V=q[g],M=ba(V.x,V.z),b=e(.04,.2)*(e()<.5?1:-1),j=Math.hypot(V.x,V.z),O=[V,s(M+b*.49,j+.71,e(.05,.36)),s(M+b,j+e(1.2,2.6),e(.02,.14)),s(M+b*1.37,j+e(3,5),-.21)];t.tube(...ki(O,[x[g]*.42,x[g]*.31,.07,.012],2),5,[.8,.83,.72],.08,h)}}}for(let o=0;o<16;o++){const r=o*np+e(-.13,.13),l=e(-.48,1.06),c=e(.7,1.52),a=[],p=[];for(let u=2;u<A.length-1;u++){const[S,k,d,f]=A[u],h=u/A.length,m=r-l*h+.17*sn(k*.28+r),E=(.75+.42*sn(k*.37+o)+.2*e())*c;a.push(Ve(m,f-.31+sn(r+k*.42)*.47,k).add(new yi(S,0,d))),p.push(u===2||u===A.length-2?.26:E)}n.graft(a,p,.91)}}function kq(n,t,e,i){for(let A=0;A<74;A++){const s=A*np+e(-.18,.18),o=e(-.23,.23),r=e(0,Ma*2),l=e(5.9,15.2),c=e(.157,.483),a=[],p=[],u=18;for(let m=0;m<=u;m++){const E=m/u,J=s+o*E+.041*sn(E*9+r)+.017*sn(14*E+r*2),y=l*(1-E)+.174,I=n.epiphyte(J,y),R=c*(.78+.214*sn(Ma*E)+.077*ep(17*E)),T=m?a.at(-1):null;if(T){const q=I.clone().sub(T);q.length()>2.48&&I.copy(T).addScaledVector(q,2.48/q.length())}I.addScaledVector(Ve(J,1,0),R*(.323-.85*(1-ip(E*5)))),a.push(I),p.push(R*(.62+.39*ip(E*6)))}const S=a.at(-1),k=Math.hypot(S.x,S.z),d=ba(S.x,S.z),f=e(-.24,.24);for(let m=0;m<5;m++){const E=(m+1)*.2,J=k+E*(1.63+4*c);a.push(Ve(d+f*E+.023*sn(7*E),J,.175+.36*sn(5*E)-1.47*E)),p.push(.73*c*(1.01-E))}const h=e(.55,.89);t.tube(...ki(a,p,2),i?7:10,[h,h*.89,h*.82],.145,r);for(let m=0;m<4;m++){const E=9+Math.floor(e(0,10)),J=(m%2?1:-1)*e(.03,.12),y=[],I=[];for(let R=0;R<=6;R++){const T=R/6,q=a[E],x=ba(q.x,q.z)+J*T,g=q.y-T*e(1.7,2.22),V=n.epiphyte(x,so(.01,g));V.y=g,R?V.lerp(y[R-1],.34):V.copy(q),y.push(V),I.push(c*.4*(1.014-T))}t.tube(...ki(y,I,2),5,[.61,.61,.53],.127,r+m)}}}function fq(n,t){const e=[];for(const[i,A,s,o,r,l]of[[9,.085,39,47,49,76],[7,.443,56,39,68,68],[4,.91,73,24,88,27]])for(let c=0;c<i;c++){const a=A+(c+t(-.255,.255))*2*Ma/i,p=t(.24,.98)*(t()<.69?-1:1),u=t(-.26,.26),S=i===9,k=i===4,d=S?t(13,23):k?t(30,37):t(23,31),f=s+t(-3.7,4.3),h=o*t(.88,1.1),m=t(.78,1.17),E=k?0:1,J=[Ve(a+p*1.55,2.8,d),Ve(a+p*1.37,6.9,d+(f-d)*.22),Ve(a+p*1.02,k?7.7:11,d+(f-d)*.46+E*1.88),Ve(a+p*.72,k?9.7:15.5,d+(f-d)*.56+E*2.24),Ve(a+p*.52+u*.22,k?10.55:20.8,d+(f-d)*.71+2.72*E),Ve(a+p*.32+u*.42,h*.63,f*.83+2.9*E),Ve(a+p*.19+u*.71,h*.74,f*.91+t(-1.8,1.6)),Ve(a+p*.069+u*.45,h*.88,f-.7+t(-1.2,1.25)),Ve(a,h,f)];for(const R of J)Math.hypot(R.x,R.z)>41&&(R.y=so(R.y,37));const y=k?2:i===7?3:4,I=[4.19,4.35,3.72,3.44,2.98,2.64,2.11,1.87,1.67].map(R=>R*m);n.graft(...ki(J.slice(0,y+1),I.slice(0,y+1),2),1.1),J.splice(0,y-1),I.splice(0,y-1),I[0]*=.78,e.push({path:J,rs:I,focus:Ve(a,l,r+t(-2,2)),buds:[],angle:a,low:S})}return e}function Jq(n,t,e){const i=[[9,5,7.65],[1,13,5.35],[14,21,5.7],[-2,-4,4.8],[-12,34,8.24],[-4,43,5.3]],A=e||new yi(.866,.477,.152);for(const[s,o,r]of[[327,.002,0],[187,.46,1],[105,.81,2]])for(let l=0;l<s;l++){const c=(l+r*.25)*np+t(-.038,.038),a=Ua(o*o+(1-o*o)*(l+.5)/s),p=96+6.8*ep(3*c)+6.26*sn(5*c+.12)+4.25*sn(11*c-.71)+2.13*sn(16*c),u=a*p,S=Ve(c,u,0),k=(SA(S.x*.035,r,S.z*.035)-.5)*16.6,d=.068*S.x+3.96*ep(4*c+a*2)*a+1.88*sn(11*c+a*3.4)*a,f=10.4*ip(.5+.45*sn(3*c-.72)+.23*sn(9*c+a*4)),h=92.2-28.4*a**1.71+k+d+sn(5*c+3)*a*4.37,m=60.5-14.5*a+f+k*.683+sn(7*c-.5)*4.662+.58*d;S.y=(r===0?h:r===1?m:(h+m)*.5)+t(-2.4,2.95),S.x+=7.48*(1-a),S.y=so(40.7,S.y);let E=!1;for(const[I,R,T]of i){const q=(S.y-10)*1.064/A.y;Math.hypot(S.x-I-A.x*q/1.135,S.z-R-A.z*q/1.095)<T&&(E=!0)}if(E)continue;let J=1/0,y;for(const I of n){const R=S.distanceToSquared(I.focus)+(S.y-I.focus.y)**2*1.17;R<J&&(y=I,J=R)}y.buds.push(S)}}const wk=n=>n.reduce((t,e)=>t.add(e),new yi).multiplyScalar(1/n.length);function Eq(n){const t=wk(n);let e=new yi(1,.47,.77);for(let A=0;A<3;A++){const s=new yi;for(const o of n){const r=o.clone().sub(t);s.addScaledVector(r,r.dot(e))}e=s.normalize()}n.sort((A,s)=>A.dot(e)-s.dot(e));const i=Math.floor(n.length/2);return[n.slice(0,i),n.slice(i)]}function mq(n,t,e,i){const A=[],s=[];function o(r,l,c,a,p){if(c.length)for(const u of c.length>1?Eq(c):[c]){const S=u.length,k=wk(u);let d;S===1?(d=k.clone(),d.y-=1.9):(d=r.clone().lerp(k,e(.28,.54)+.034*p),d.y-=cr(3,.21*d.distanceTo(r))),Math.hypot(d.x,d.z)>49&&(d.y=so(d.y,40.18));const f=d.distanceTo(r),h=l.clone().normalize().multiplyScalar(cr(f*.25,3.3)),m=Ve(e(0,2*Ma),cr(f*.17,2.64),cr(f*.18,2.7)*e(-1,1)),E=r.clone().lerp(d,.2).add(h).addScaledVector(m,.77),J=r.clone().lerp(d,.69).addScaledVector(m,e(-1.24,.52)),y=.252*Ua(S)*e(.92,1.19),I=[r,E,J,d],R=[so(y*1.16,a*Ua(S/c.length)*1.03),y*1.04,y*.97,y],T=S>10?12:S>3?9:S>1?7:5,q=S>5?4:S>1?3:2,[x,g]=ki(I,R,i?2:q);t.tube(x,g,i?cr(10,T):T,[.86,.9,.84],.095,e(0,6));const V=x[Math.floor(x.length*.59)].clone();V.y<56&&V.y>31&&S>1&&f>3.6&&s.push({point:V,size:y}),S>1?o(d,d.clone().sub(J),u,y,p+1):A.push({point:d,reach:d.clone().sub(J).normalize()})}}for(const{path:r,rs:l,buds:c}of n){if(!c.length)continue;const a=r.at(-1);l[l.length-1]=so(.93,.274*Ua(c.length));const[p,u]=ki(r,l,i?3:6);t.tube(p,u,i?19:27,[.96,.94,.9],.16,e(0,6));for(let S=7;S<p.length-1;S+=5)p[S].y<54&&s.push({point:p[S],size:u[S]});o(a,a.clone().sub(r.at(-2)),c,l.at(-1),0)}return{tips:A,hang:s}}function yq(n,t,e,i,A,s){const o=[];for(const{path:r,rs:l,angle:c,low:a}of n){if(!a)continue;const p=new sc(r);for(let u=0;u<3;u++){const S=.08+.27*u+A(-.042,.04),k=p.getPoint(S),d=(u%2===0?-1:1)*A(.46,1.26),f=c+d,h=A(.81,1.12),m=k.clone().add(Ve(f-.26*d,5.2,A(-2.15,2.4))),E=m.clone().add(Ve(f,6.4*h,A(-2.1,3.1))),J=E.clone().add(Ve(f+.42*d,4.8*h,A(.55,4.93))),y=J.clone().add(Ve(f+.33*d,3.1*h,A(1.4,3.2))),I=[k,m,E,J,y],R=l[Math.round(S*(l.length-1))]*.46,[T,q]=ki(I,[R,R*.82,R*.61,R*.34,.21],4);t.tube(T,q,s?7:11,[.86,.94,.79],.15,f),o.push({point:E,size:R*.61}),i.push({point:m,size:R*.82,close:!0},{point:E,size:R*.61,close:!0}),A()>.34?e.push({point:y,reach:y.clone().sub(J).normalize(),small:.74}):t.tube([y,y.clone().add(Ve(f,1.43,1.4)),y.clone().add(Ve(f+.34,2.5,2.28))],[.22,.13,.028],6,[.7,.66,.63]);for(let x=0;x<3;x++){const g=T[5+x*3],V=f+(x%2===0?-1:1)*A(.58,1.7),M=Ve(V,A(5.4,10),A(1.87,5.81)),b=g.clone().addScaledVector(M,.44).add(Ve(V+.9,1.24,-1)),j=g.clone().add(M),O=[g,b,j.clone().lerp(b,.41).addScaledVector(new yi(0,1,0),A(-1.4,1.4)),j];if(t.tube(...ki(O,[.46,.37,.21,.106],2),6,[.82,.87,.84],.11,V),x===1&&A()>.33)e.push({point:j,reach:M.normalize(),small:.6});else for(let K=0;K<3;K++){const w=K===2?O[2]:j,N=Ve(V+A(-1.1,1.1),A(2.15,4),A(-.2,2.86));t.tube([w,w.clone().addScaledVector(N,.56).add(Ve(V+1.7,.59,.26)),w.clone().add(N)],[.125,.07,.011],4,[.82,.8,.74])}}}}for(const r of[new yi(36,32,15),new yi(39,33,18),new yi(42,35,14),new yi(34,34,16)]){const c=o.slice().sort((p,u)=>p.point.distanceToSquared(r)-u.point.distanceToSquared(r))[0].point,a=c.clone().lerp(r,.42).add(Ve(1.7,1.67,-1.2));t.tube(...ki([c,a,r],[.39,.25,.116],3),7,[.77,.78,.69]),e.push({point:r,reach:r.clone().sub(a).normalize(),small:.47})}}function pr(n,t){return n.name=t,n.castShadow=!0,n.receiveShadow=!0,n}async function Iq({scene:n,tex:t,time:e,quality:i,sun:A}){const s=i==="live",[o,r]=await Promise.all([t("bark"),t("moss")]),l=new en;l.name="Quercus • the sanctuary oak",l.position.y=81,l.scale.set(1.135,1.064,1.095);const c=rx(o,r),a=tr(e),p=tr(e,!0),u=new Sx(s?.4:.242),S=new ma(!0);dq(u,S,hA(12607),s);const k=fq(u,hA(3192));for(const m of[[-.49,14.9,.79,1.31,.12],[.73,17,.58,1.16,-.25],[1.38,9.6,.84,1.21,.08],[-2.8,14.5,1.25,1.52,-.34]])u.wound(...m);Jx(u,l,S,tr(e,!1,!0),hA(71475),pr,s),kq(u,S,hA(2257),s);const d=u.surface();l.add(pr(new me(d,c),"Bole • fluted buttresses and grafts")),Jq(k,hA(622),A);const{tips:f,hang:h}=mq(k,S,hA(2802),s);return yq(k,S,f,h,hA(88541),s),kx(f,S,l,a,p,hA(72407),pr,s),fx(h,l,a,p,hA(4811),pr,s),Ex(d,l,a,p,hA(2067),pr,s),l.add(pr(new me(S.finish(),c),"Scaffolds • branch forks and surface roots")),n.add(l),l}const Rq=Object.freeze(Object.defineProperty({__proto__:null,buildTree:Iq},Symbol.toStringTag,{value:"Module"}));function xq(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),A=new Set(Object.keys(n[0].morphAttributes)),s={},o={},r=n[0].morphTargetsRelative,l=new Ee;let c=0;for(let a=0;a<n.length;++a){const p=n[a];let u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in p.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;s[S]===void 0&&(s[S]=[]),s[S].push(p.attributes[S]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". Make sure all geometries have the same number of attributes."),null;if(r!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in p.morphAttributes){if(!A.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+".  .morphAttributes must be consistent throughout all geometries."),null;o[S]===void 0&&(o[S]=[]),o[S].push(p.morphAttributes[S])}if(t){let S;if(e)S=p.index.count;else if(p.attributes.position!==void 0)S=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,S,a),c+=S}}if(e){let a=0;const p=[];for(let u=0;u<n.length;++u){const S=n[u].index;for(let k=0;k<S.count;++k)p.push(S.getX(k)+a);a+=n[u].attributes.position.count}l.setIndex(p)}for(const a in s){const p=Kk(s[a]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;l.setAttribute(a,p)}for(const a in o){const p=o[a][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[a]=[];for(let u=0;u<p;++u){const S=[];for(let d=0;d<o[a].length;++d)S.push(o[a][d][u]);const k=Kk(S);if(!k)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;l.morphAttributes[a].push(k)}}return l}function Kk(n){let t,e,i,A=-1,s=0;for(let c=0;c<n.length;++c){const a=n[c];if(t===void 0&&(t=a.array.constructor),t!==a.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=a.itemSize),e!==a.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=a.normalized),i!==a.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(A===-1&&(A=a.gpuType),A!==a.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=a.count*e}const o=new t(s),r=new Be(o,e,i);let l=0;for(let c=0;c<n.length;++c){const a=n[c];if(a.isInterleavedBufferAttribute){const p=l/e;for(let u=0,S=a.count;u<S;u++)for(let k=0;k<e;k++){const d=a.getComponent(u,k);r.setComponent(u+p,k,d)}}else o.set(a.array,l);l+=a.count*e}return A!==void 0&&(r.gpuType=A),r}const ja=new Z;function Ii(n,t,e,i,A,s){const o=2*Math.PI*A/4,r=Math.max(s-2*A,0),l=Math.PI/4;ja.copy(t),ja[i]=0,ja.normalize();const c=.5*o/(o+r),a=1-ja.angleTo(n)/l;return Math.sign(ja[e])===1?a*c:r/(o+r)+c+c*(1-a)}class Ap extends bs{constructor(t=1,e=1,i=1,A=2,s=.1){const o=A*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:A,radius:s},o===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const l=new Z,c=new Z,a=new Z(t,e,i).divideScalar(2).subScalar(s),p=this.attributes.position.array,u=this.attributes.normal.array,S=this.attributes.uv.array,k=p.length/6,d=new Z,f=.5/o;for(let h=0,m=0;h<p.length;h+=3,m+=2)switch(l.fromArray(p,h),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),p[h+0]=a.x*Math.sign(l.x)+c.x*s,p[h+1]=a.y*Math.sign(l.y)+c.y*s,p[h+2]=a.z*Math.sign(l.z)+c.z*s,u[h+0]=c.x,u[h+1]=c.y,u[h+2]=c.z,Math.floor(h/k)){case 0:d.set(1,0,0),S[m+0]=Ii(d,c,"z","y",s,i),S[m+1]=1-Ii(d,c,"y","z",s,e);break;case 1:d.set(-1,0,0),S[m+0]=1-Ii(d,c,"z","y",s,i),S[m+1]=1-Ii(d,c,"y","z",s,e);break;case 2:d.set(0,1,0),S[m+0]=1-Ii(d,c,"x","z",s,t),S[m+1]=Ii(d,c,"z","x",s,i);break;case 3:d.set(0,-1,0),S[m+0]=1-Ii(d,c,"x","z",s,t),S[m+1]=1-Ii(d,c,"z","x",s,i);break;case 4:d.set(0,0,1),S[m+0]=1-Ii(d,c,"x","y",s,t),S[m+1]=1-Ii(d,c,"y","x",s,e);break;case 5:d.set(0,0,-1),S[m+0]=Ii(d,c,"x","y",s,t),S[m+1]=1-Ii(d,c,"y","x",s,e);break}}static fromJSON(t){return new Ap(t.width,t.height,t.depth,t.segments,t.radius)}}const qq=-.65,{sin:Sr,cos:sp,PI:Tq}=Math,Es=(n,t,e)=>new Z(n,t,e);let op=225;function _e(){return op=Math.imul(1664525,op)+1013904223|0,(op>>>0)/4294967296}function gq(n,t,e,i,A,s){const o=new Map;function r(a,p,u=1){const S=a.getAttribute("position"),k=a.getAttribute("normal"),d=new Float32Array(S.count*3),f=new Float32Array(S.count*2),h=_e()*2,m=_e()*2;for(let E=0;E<S.count;E++){const J=S.getX(E),y=S.getY(E),I=S.getZ(E),R=1-.22*_e()*.08-.09*Sr(I*.63+J)+.024*sp(J*18+y),T=Ue.smoothstep(y,31.1,33.6),q=R*u*(y>30?.75+.25*T:.84);d.set([q*.93,q*.96,q],E*3);const x=Math.abs(k.getY(E))>.65,g=Math.abs(k.getX(E))>.62;f.set([h+(g?I:J)*.34,m+(x?I:y)*.34],E*2)}a.setAttribute("color",new Be(d,3)),a.setAttribute("uv",new Be(f,2)),o.has(p)||o.set(p,[]),o.get(p).push(a.index?a.toNonIndexed():a)}function l(a,p,u,S,k,d,f,h=.03,m=0,E=1){const J=new Ap(S,k,d,1,h);J.rotateX(m),J.translate(a,p,u),r(J,f,E)}function c(a,p,u,S,k,d=1){const f=p.clone().sub(a),h=a.clone().lerp(p,.5),m=new Ap(u,S,f.length()+.01,1,.05);m.applyQuaternion(new Ne().setFromUnitVectors(Es(0,0,1),f.normalize())),m.translate(...h.toArray()),r(m,k,d)}l(0,30.87,152.9,6.93,1.12,26.9,t,.13),l(0,31.57,140.5,5.84,.76,52,i,.06);for(const a of[-1,1]){const p=a*3.08;l(p,32.61,121.85,1,1.6,13.6,e,.12),l(p,32.61,152.41,1,1.6,25.1,e,.12);for(let S=0;S<32;S++){const k=115.9+S*1.58;if(k>128.6&&k<140.3)continue;const d=S>27;if(d&&_e()<.23)continue;const f=d?_e()*.31:0,h=d?_e()*.45:.03*_e();l(p+a*f,33.44-h,k,1.3,.36,1.57,_e()<.25?A:t,.064,h*.3,1.02+_e()*.24)}for(let S=0;S<8;S++){const k=117.3+S*6.25;k>128.6&&k<140.3||(l(p,33.21,k,1.62,2.48,1.48,t,.09),l(p,34.4,k,1.9,.25,1.76,i,.04),l(p,34.75,k,1.51,.58,1.34,_e()<.46?A:t,.13),l(p,35.11,k,.89,.33,.92,s,.15))}l(a*3.33,31.27,153.16,.7,.57,26.1,t,.05),l(a*3.25,30.12,152.88,.59,.41,25.3,i,.045),l(a*2.46,18.81,143.35,3.66,25.61,5.58,e,.14),l(a*2.39,8.4,143,4.1,1.45,6.2,t,.13),c(Es(a*2.44,-1.03,137),Es(a*2.44,8.2,143.5),3.84,4.91,t);const u=Es(a*2.55,10.55,165.35);for(let S=0;S<22;S++){const k=(S+.5)/22*Tq*.503,d=19.09;l(u.x,u.y+Sr(k)*d,u.z-sp(k)*d,2.14,1.41,1.58,t,.035,-k,1.06+_e()*.4);const f=Es(u.x,u.y+Sr(k)*(d-.73),u.z-sp(k)*(d-.73)),h=Es(u.x,u.y+Sr(k+.072)*(d-.73),u.z-sp(k+.072)*(d-.73));c(h,f,2.38,.42,i,1.13)}for(let S=0;S<10;S++){const k=146.1+S*1.59,d=30.75-(10.55+Math.sqrt(Math.max(0,19**2-(k-165.35)**2)));l(u.x,30.7-.5*d,k,1.51,d,1.39,e,.06)}for(let S=0;S<4;S++)l(u.x,10+S*5.9,143.29,4.02,.29,5.98,s,.021)}for(let a=0;a<42;a++){const p=_e()<.5?1:-1,u=140.8+_e()*23.2,S=p*(3.36+_e()*.18);let k=Es(S,33.51,u);const d=1+_e()**2*7;for(let f=1;f<9;f++){let h=Es(S+p*.28*Sr(f*.42),33.56-f*d/8,u+.2*Sr(2*f+u));c(k,h,.14+_e()*.19,.24,A,.73+_e()*.4),k=h}}for(const[a,p]of o){const u=new me(xq(p),a);u.castShadow=u.receiveShadow=!0,n.add(u);for(const S of p)S.dispose()}}const Pk=`
uniform float time;
float h(float f){return fract(sin(f*54.711)*8512.64);}
vec3 dropPath(float age,float lane,float s,float e,float scatter){
    float a=max(age,0.);
    float u=a*a;
    float wind=.37*u;
    float dw=lane*lane;
    float lateral=wind + .30*a*sin(2.1*age+2.*lane+s) + a*scatter*(s-.5);
    float downstream=age*5.65 - u*.22 + .21*u*e + a*scatter*(e-.5) - a*.39*dw;
    float vertical=32.68-4.905*u/(1.+a*.023) - .045*a*scatter;
    return vec3(lane*2.54+lateral,vertical,166.5+downstream);
}`,Vq=Pk+`
varying vec3 wp;
varying vec3 param;
varying float turn;
void main(){
    float lane=position.x;
    float a=position.y;
    float s=position.z;
    float packet=a-time;
    float turbulence=sin(packet*5.22+lane*3.21+s*12.)*.51 + sin(packet*14.2-lane*9.7+s*7.)*.26 + sin(packet*31.11+lane*37.4)*.12;
    float stream=smoothstep(0.,.67,a);
    float whitewater=smoothstep(-.32,.71,a);
    vec3 p=dropPath(a,lane,.4*sin(8.*lane+s*12.)+.4,.21*sin(13.*lane+s*19.)+.4,0.);
    float v=turbulence*(.028+.055*whitewater+stream*(a*.18));
    p.y+=v*(1.-stream*.51)+.022*sin(lane*14.41+time*6.1)+.031*cos(24.*lane+packet*3.7);
    p.z+=v*stream+stream*(s-.48)*a*1.32;
    p.x+=v*stream*1.11+(s-.5)*.15+stream*a*.15*sin(lane*11.+packet*2.2+6.*s);
    p.y-=s*.10;
    wp=(modelMatrix*vec4(p,1.)).xyz;
    param=vec3(lane,a,s);
    turn=turbulence;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Mq=`
varying vec3 param;
varying vec3 wp;
varying float turn;
uniform float time;
uniform vec3 sun;
float r(vec2 p) {
    vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+19.19);
    return fract((q.x+q.y)*q.z);
}
float vnoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(r(i),r(i+vec2(1.,0.)),f.x),mix(r(i+vec2(0.,1.)),r(i+1.),f.x),f.y);
}
void main(){
    float a=param.y, s=param.z;
    vec2 v=vec2(param.x*17.+.82*turn,(a-time)*2.65)+s*89.;
    float n=.47*vnoise(v)+.29*vnoise(v*2.44)+.16*vnoise(v*6.32)+.08*vnoise(v*14.71);
    vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
    vec3 V=normalize(cameraPosition-wp);
    float rim=pow(1.-abs(dot(N,V)),3.);
    float glint=pow(max(0.,dot(sun,reflect(-V,N))),91.);
    vec3 deep=vec3(.061,.097,.102);
    vec3 refl=vec3(.514,.617,.746);
    vec3 c=mix(deep,refl,clamp(.15+rim*.85,0.,1.));
    float aeration=smoothstep(.26,.86,n+.4*smoothstep(-.16,1.6,a)+turn*.15);
    float turbulent=smoothstep(-.5,.6,a);
    vec3 foam=vec3(.55,.70,.93)*(.52+n*.91+.38*max(0.,dot(N,sun)));
    c=mix(c,foam,max(aeration*turbulent,smoothstep(.61,.82,n)*.75));
    float fade=1.-smoothstep(.91,6.44,a);
    float cover=1.-smoothstep(.52,1.,abs(param.x))*.32;
    float alpha=mix(.92,.54,turbulent)*cover*fade;
    alpha*=mix(1.,smoothstep(.25,.75,n+.18*turn),smoothstep(.6,2.9,a));
    if(s>.2)alpha*=.48*smoothstep(.03,1.3,a);
    gl_FragColor=vec4(c+5.*glint,alpha);
}`;function Uq(n,t,e){const i=[],A=[];function s(c,a,p,u){for(const k of u){const d=i.length/3;for(let f=0;f<=p;f++){const h=c+f*(a-c)/p;for(let m=0;m<49;m++){if(i.push(m/48*2-1,h,k),f===p||m===48)continue;const E=d+f*49+m;A.push(E,E+49,E+1,E+49,E+49+1,E+1)}}}}s(-9.4,-6.53,76,[0]),s(0,7.4,272,[.68,.92,.32,0]);const o=new Ee;o.setAttribute("position",new Xt(i,3)),o.setIndex(A);const r=new be({uniforms:{time:t,sun:{value:e}},vertexShader:Vq,fragmentShader:Mq,side:ce,transparent:!0,depthWrite:!1,forceSinglePass:!0}),l=new me(o,r);l.frustumCulled=!1,l.renderOrder=1,n.add(l)}function bq(n,t,e){const i=new SS,A=new Hr(1,0);i.setAttribute("position",A.getAttribute("position"));const s=e?6500:36e3,o=new Float32Array(s*4);for(let c=0;c<s;c++)o.set([_e(),_e(),_e(),_e()],4*c);i.setAttribute("seed",new js(o,4)),i.instanceCount=s;const r=new be({uniforms:{time:t},transparent:!0,depthWrite:!1,vertexShader:Pk+`
    attribute vec4 seed;
    varying float glow;
    varying float fade;
    void main(){
      float age=mod(time+seed.x*7.2,7.2);
      float t=age-time;
      float a=seed.y*2.-1.;
      float factor=pow(fract(seed.z*443.722),3.)*4.+.38;
      float radius=.006+.030*fract(seed.w*54.74)+.002*age;
      vec3 p=dropPath(age,a,seed.z,seed.w,factor);
      p.x+=.17*sin(a*8.+t*5.2)*age;
      p.y+=.14*sin(seed.w*24.+age*3.)+seed.y*age*.83;
      p.z+=.06*cos(a*31.+age*7.9)*age;
      p+=position*radius*vec3(1.,1.+.46*age,1.);
      fade=(1.-smoothstep(1.,6.5,age))*.39;
      glow=.42+seed.y*.17+seed.w*.52;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying float glow;
    varying float fade;
    void main(){gl_FragColor=vec4(glow*vec3(.81,.97,1.12),fade);}
  `}),l=new me(i,r);l.frustumCulled=!1,l.renderOrder=2,n.add(l)}async function jq(n){const t=new en;t.name="The fractured aqueduct",t.rotation.y=qq,op=225;const[e,i,A,s]=await Promise.all(["stone","brick","floor","moss"].map(async r=>new tA({...await n.tex(r),vertexColors:!0,color:r==="moss"?7508801:16777215,roughness:.86}))),o=new tA({color:3820867,metalness:.72,roughness:.49,vertexColors:!0});gq(t,e,i,A,s,o),Uq(t,n.time,n.sun),bq(t,n.time,n.quality==="live"),n.scene.add(t)}const Cq=Object.freeze(Object.defineProperty({__proto__:null,buildWater:jq},Symbol.toStringTag,{value:"Module"}))})();
