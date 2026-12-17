(function(){"use strict";const Ks={ROTATE:0,DOLLY:1,PAN:2},Os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},s1=0,Qu=1,r1=2,Ul=1,o1=2,Di=3,zi=0,Gn=1,Se=2,Xi=0,$A=1,ts=2,Nu=3,Pu=4,a1=5,es=100,l1=101,c1=102,p1=103,u1=104,h1=200,S1=201,d1=202,k1=203,jl=204,Wl=205,E1=206,J1=207,m1=208,y1=209,f1=210,I1=211,R1=212,x1=213,T1=214,Gl=0,Kl=1,Ol=2,ws=3,wl=4,Zl=5,Ql=6,Nl=7,Pl=0,g1=1,M1=2,fA=0,q1=1,b1=2,V1=3,C1=4,U1=5,j1=6,W1=7,Lu=300,Zs=301,Qs=302,sa=303,Ll=304,ra=306,IA=1e3,ns=1001,Bl=1002,Be=1003,G1=1004,oa=1005,Mn=1006,vl=1007,_i=1008,K1=1008,ji=1009,Bu=1010,vu=1011,Fr=1012,Hl=1013,RA=1014,$n=1015,Wi=1016,Yl=1017,Fl=1018,Dr=1020,Hu=35902,Yu=35899,Fu=1021,Du=1022,Jn=1023,zr=1026,Xr=1027,Dl=1028,zl=1029,Xl=1030,_l=1031,$l=1033,aa=33776,la=33777,ca=33778,pa=33779,tc=35840,ec=35841,nc=35842,ic=35843,Ac=36196,sc=37492,rc=37496,oc=37808,ac=37809,lc=37810,cc=37811,pc=37812,uc=37813,hc=37814,Sc=37815,dc=37816,kc=37817,Ec=37818,Jc=37819,mc=37820,yc=37821,fc=36492,Ic=36494,Rc=36495,xc=36283,Tc=36284,gc=36285,Mc=36286,O1=3200,w1=3201,qc=0,Z1=1,xA="",Pn="srgb",is="srgb-linear",ua="linear",me="srgb",Ns=7680,zu=519,Q1=512,N1=513,P1=514,Xu=515,L1=516,B1=517,v1=518,H1=519,bc=35044,_u=35048,$u="300 es",Gi=2e3,ha=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const A=i[t];if(A!==void 0){const s=A.indexOf(e);s!==-1&&A.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const A=i.slice(0);for(let s=0,r=A.length;s<r;s++)A[s].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let th=1234567;const _r=Math.PI/180,$r=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function Vc(n,t){return(n%t+t)%t}function Y1(n,t,e,i,A){return i+(n-t)*(A-i)/(e-t)}function F1(n,t,e){return n!==t?(e-n)/(t-n):0}function to(n,t,e){return(1-e)*n+e*t}function D1(n,t,e,i){return to(n,t,1-Math.exp(-e*i))}function z1(n,t=1){return t-Math.abs(Vc(n,t*2)-t)}function X1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function tk(n,t){return n+Math.random()*(t-n)}function ek(n){return n*(.5-Math.random())}function nk(n){n!==void 0&&(th=n);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ik(n){return n*_r}function Ak(n){return n*$r}function sk(n){return(n&n-1)===0&&n!==0}function rk(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ok(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ak(n,t,e,i,A){const s=Math.cos,r=Math.sin,o=s(e/2),c=r(e/2),p=s((t+i)/2),a=r((t+i)/2),l=s((t-i)/2),u=r((t-i)/2),h=s((i-t)/2),k=r((i-t)/2);switch(A){case"XYX":n.set(o*a,c*l,c*u,o*p);break;case"YZY":n.set(c*u,o*a,c*l,o*p);break;case"ZXZ":n.set(c*l,c*u,o*a,o*p);break;case"XZX":n.set(o*a,c*k,c*h,o*p);break;case"YXY":n.set(c*h,o*a,c*k,o*p);break;case"ZYZ":n.set(c*k,c*h,o*a,o*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+A)}}function ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const De={DEG2RAD:_r,RAD2DEG:$r,generateUUID:$i,clamp:Ae,euclideanModulo:Vc,mapLinear:Y1,inverseLerp:F1,lerp:to,damp:D1,pingpong:z1,smoothstep:X1,smootherstep:_1,randInt:$1,randFloat:tk,randFloatSpread:ek,seededRandom:nk,degToRad:ik,radToDeg:Ak,isPowerOfTwo:sk,ceilPowerOfTwo:rk,floorPowerOfTwo:ok,setQuaternionFromProperEuler:ak,normalize:Ee,denormalize:ki};class Qt{constructor(t=0,e=0){Qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,A=t.elements;return this.x=A[0]*e+A[3]*i+A[6],this.y=A[1]*e+A[4]*i+A[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),A=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*A+t.x,this.y=s*A+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t=0,e=0,i=0,A=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=A}static slerpFlat(t,e,i,A,s,r,o){let c=i[A+0],p=i[A+1],a=i[A+2],l=i[A+3];const u=s[r+0],h=s[r+1],k=s[r+2],d=s[r+3];if(o===0){t[e+0]=c,t[e+1]=p,t[e+2]=a,t[e+3]=l;return}if(o===1){t[e+0]=u,t[e+1]=h,t[e+2]=k,t[e+3]=d;return}if(l!==d||c!==u||p!==h||a!==k){let E=1-o;const S=c*u+p*h+a*k+l*d,y=S>=0?1:-1,J=1-S*S;if(J>Number.EPSILON){const f=Math.sqrt(J),I=Math.atan2(f,S*y);E=Math.sin(E*I)/f,o=Math.sin(o*I)/f}const m=o*y;if(c=c*E+u*m,p=p*E+h*m,a=a*E+k*m,l=l*E+d*m,E===1-o){const f=1/Math.sqrt(c*c+p*p+a*a+l*l);c*=f,p*=f,a*=f,l*=f}}t[e]=c,t[e+1]=p,t[e+2]=a,t[e+3]=l}static multiplyQuaternionsFlat(t,e,i,A,s,r){const o=i[A],c=i[A+1],p=i[A+2],a=i[A+3],l=s[r],u=s[r+1],h=s[r+2],k=s[r+3];return t[e]=o*k+a*l+c*h-p*u,t[e+1]=c*k+a*u+p*l-o*h,t[e+2]=p*k+a*h+o*u-c*l,t[e+3]=a*k-o*l-c*u-p*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,A){return this._x=t,this._y=e,this._z=i,this._w=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,A=t._y,s=t._z,r=t._order,o=Math.cos,c=Math.sin,p=o(i/2),a=o(A/2),l=o(s/2),u=c(i/2),h=c(A/2),k=c(s/2);switch(r){case"XYZ":this._x=u*a*l+p*h*k,this._y=p*h*l-u*a*k,this._z=p*a*k+u*h*l,this._w=p*a*l-u*h*k;break;case"YXZ":this._x=u*a*l+p*h*k,this._y=p*h*l-u*a*k,this._z=p*a*k-u*h*l,this._w=p*a*l+u*h*k;break;case"ZXY":this._x=u*a*l-p*h*k,this._y=p*h*l+u*a*k,this._z=p*a*k+u*h*l,this._w=p*a*l-u*h*k;break;case"ZYX":this._x=u*a*l-p*h*k,this._y=p*h*l+u*a*k,this._z=p*a*k-u*h*l,this._w=p*a*l+u*h*k;break;case"YZX":this._x=u*a*l+p*h*k,this._y=p*h*l+u*a*k,this._z=p*a*k-u*h*l,this._w=p*a*l-u*h*k;break;case"XZY":this._x=u*a*l-p*h*k,this._y=p*h*l-u*a*k,this._z=p*a*k+u*h*l,this._w=p*a*l+u*h*k;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,A=Math.sin(i);return this._x=t.x*A,this._y=t.y*A,this._z=t.z*A,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],A=e[4],s=e[8],r=e[1],o=e[5],c=e[9],p=e[2],a=e[6],l=e[10],u=i+o+l;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(a-c)*h,this._y=(s-p)*h,this._z=(r-A)*h}else if(i>o&&i>l){const h=2*Math.sqrt(1+i-o-l);this._w=(a-c)/h,this._x=.25*h,this._y=(A+r)/h,this._z=(s+p)/h}else if(o>l){const h=2*Math.sqrt(1+o-i-l);this._w=(s-p)/h,this._x=(A+r)/h,this._y=.25*h,this._z=(c+a)/h}else{const h=2*Math.sqrt(1+l-i-o);this._w=(r-A)/h,this._x=(s+p)/h,this._y=(c+a)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const A=Math.min(1,e/i);return this.slerp(t,A),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,A=t._y,s=t._z,r=t._w,o=e._x,c=e._y,p=e._z,a=e._w;return this._x=i*a+r*o+A*p-s*c,this._y=A*a+r*c+s*o-i*p,this._z=s*a+r*p+i*c-A*o,this._w=r*a-i*o-A*c-s*p,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,A=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+A*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=A,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*i+e*this._x,this._y=h*A+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const p=Math.sqrt(c),a=Math.atan2(p,o),l=Math.sin((1-e)*a)/p,u=Math.sin(e*a)/p;return this._w=r*l+this._w*u,this._x=i*l+this._x*u,this._y=A*l+this._y*u,this._z=s*l+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),A=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(A*Math.sin(t),A*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(t=0,e=0,i=0){Q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,A=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*A,this.y=s[1]*e+s[4]*i+s[7]*A,this.z=s[2]*e+s[5]*i+s[8]*A,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,A=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*A+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*A+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*A+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*A+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,A=this.z,s=t.x,r=t.y,o=t.z,c=t.w,p=2*(r*A-o*i),a=2*(o*e-s*A),l=2*(s*i-r*e);return this.x=e+c*p+r*l-o*a,this.y=i+c*a+o*p-s*l,this.z=A+c*l+s*a-r*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,A=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*A,this.y=s[1]*e+s[5]*i+s[9]*A,this.z=s[2]*e+s[6]*i+s[10]*A,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,A=t.y,s=t.z,r=e.x,o=e.y,c=e.z;return this.x=A*c-s*o,this.y=s*r-i*c,this.z=i*o-A*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,A=this.z-t.z;return e*e+i*i+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const A=Math.sin(e)*t;return this.x=A*Math.sin(i),this.y=Math.cos(e)*t,this.z=A*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),A=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=A,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cc=new Q,eh=new ve;class ne{constructor(t,e,i,A,s,r,o,c,p){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,A,s,r,o,c,p)}set(t,e,i,A,s,r,o,c,p){const a=this.elements;return a[0]=t,a[1]=A,a[2]=o,a[3]=e,a[4]=s,a[5]=c,a[6]=i,a[7]=r,a[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,A=e.elements,s=this.elements,r=i[0],o=i[3],c=i[6],p=i[1],a=i[4],l=i[7],u=i[2],h=i[5],k=i[8],d=A[0],E=A[3],S=A[6],y=A[1],J=A[4],m=A[7],f=A[2],I=A[5],x=A[8];return s[0]=r*d+o*y+c*f,s[3]=r*E+o*J+c*I,s[6]=r*S+o*m+c*x,s[1]=p*d+a*y+l*f,s[4]=p*E+a*J+l*I,s[7]=p*S+a*m+l*x,s[2]=u*d+h*y+k*f,s[5]=u*E+h*J+k*I,s[8]=u*S+h*m+k*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],r=t[4],o=t[5],c=t[6],p=t[7],a=t[8];return e*r*a-e*o*p-i*s*a+i*o*c+A*s*p-A*r*c}invert(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],r=t[4],o=t[5],c=t[6],p=t[7],a=t[8],l=a*r-o*p,u=o*c-a*s,h=p*s-r*c,k=e*l+i*u+A*h;if(k===0)return this.set(0,0,0,0,0,0,0,0,0);const d=1/k;return t[0]=l*d,t[1]=(A*p-a*i)*d,t[2]=(o*i-A*r)*d,t[3]=u*d,t[4]=(a*e-A*c)*d,t[5]=(A*s-o*e)*d,t[6]=h*d,t[7]=(i*c-p*e)*d,t[8]=(r*e-i*s)*d,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,A,s,r,o){const c=Math.cos(s),p=Math.sin(s);return this.set(i*c,i*p,-i*(c*r+p*o)+r+t,-A*p,A*c,-A*(-p*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let A=0;A<9;A++)if(e[A]!==i[A])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uc=new ne;function nh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lk(){const n=eo("canvas");return n.style.display="block",n}const ih={};function no(n){n in ih||(ih[n]=!0,console.warn(n))}function ck(n,t,e){return new Promise(function(i,A){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:A();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Ah=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pk(){const n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(A,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===me&&(A.r=tA(A.r),A.g=tA(A.g),A.b=tA(A.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(A.applyMatrix3(this.spaces[s].toXYZ),A.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===me&&(A.r=Ps(A.r),A.g=Ps(A.g),A.b=Ps(A.b))),A},workingToColorSpace:function(A,s){return this.convert(A,this.workingColorSpace,s)},colorSpaceToWorking:function(A,s){return this.convert(A,s,this.workingColorSpace)},getPrimaries:function(A){return this.spaces[A].primaries},getTransfer:function(A){return A===xA?ua:this.spaces[A].transfer},getToneMappingMode:function(A){return this.spaces[A].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(A,s=this.workingColorSpace){return A.fromArray(this.spaces[s].luminanceCoefficients)},define:function(A){Object.assign(this.spaces,A)},_getMatrix:function(A,s,r){return A.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(A){return this.spaces[A].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(A=this.workingColorSpace){return this.spaces[A].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(A,s){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(A,s)},toWorkingColorSpace:function(A,s){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(A,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:Ah,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Ah,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}const ue=pk();function tA(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class uk{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=eo("canvas")),Ls.width=t.width,Ls.height=t.height;const A=Ls.getContext("2d");t instanceof ImageData?A.putImageData(t,0,0):A.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const A=i.getImageData(0,0,t.width,t.height),s=A.data;for(let r=0;r<s.length;r++)s[r]=tA(s[r]/255)*255;return i.putImageData(A,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(tA(e[i]/255)*255):e[i]=tA(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hk=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hk++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},A=this.data;if(A!==null){let s;if(Array.isArray(A)){s=[];for(let r=0,o=A.length;r<o;r++)A[r].isDataTexture?s.push(Wc(A[r].image)):s.push(Wc(A[r]))}else s=Wc(A);i.url=s}return e||(t.images[this.uuid]=i),i}}function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uk.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sk=0;const Gc=new Q;class pn extends As{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,i=ns,A=ns,s=Mn,r=_i,o=Jn,c=ji,p=pn.DEFAULT_ANISOTROPY,a=xA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sk++}),this.uuid=$i(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=A,this.magFilter=s,this.minFilter=r,this.anisotropy=p,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const A=this[e];if(A===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}A&&i&&A.isVector2&&i.isVector2||A&&i&&A.isVector3&&i.isVector3||A&&i&&A.isMatrix3&&i.isMatrix3?A.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case IA:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case IA:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null,pn.DEFAULT_MAPPING=Lu,pn.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,A=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=A}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,A){return this.x=t,this.y=e,this.z=i,this.w=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,A=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*A+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*A+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*A+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*A+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,A,s;const c=t.elements,p=c[0],a=c[4],l=c[8],u=c[1],h=c[5],k=c[9],d=c[2],E=c[6],S=c[10];if(Math.abs(a-u)<.01&&Math.abs(l-d)<.01&&Math.abs(k-E)<.01){if(Math.abs(a+u)<.1&&Math.abs(l+d)<.1&&Math.abs(k+E)<.1&&Math.abs(p+h+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const J=(p+1)/2,m=(h+1)/2,f=(S+1)/2,I=(a+u)/4,x=(l+d)/4,g=(k+E)/4;return J>m&&J>f?J<.01?(i=0,A=.707106781,s=.707106781):(i=Math.sqrt(J),A=I/i,s=x/i):m>f?m<.01?(i=.707106781,A=0,s=.707106781):(A=Math.sqrt(m),i=I/A,s=g/A):f<.01?(i=.707106781,A=.707106781,s=0):(s=Math.sqrt(f),i=x/s,A=g/s),this.set(i,A,s,e),this}let y=Math.sqrt((E-k)*(E-k)+(l-d)*(l-d)+(u-a)*(u-a));return Math.abs(y)<.001&&(y=1),this.x=(E-k)/y,this.y=(l-d)/y,this.z=(u-a)/y,this.w=Math.acos((p+h+S-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dk extends As{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const A={width:t,height:e,depth:i.depth},s=new pn(A);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let A=0,s=this.textures.length;A<s;A++)this.textures[A].image.width=t,this.textures[A].image.height=e,this.textures[A].image.depth=i,this.textures[A].isArrayTexture=this.textures[A].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const A=Object.assign({},t.textures[e].image);this.textures[e].source=new jc(A)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends dk{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class rh extends pn{constructor(t=null,e=1,i=1,A=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:A},this.magFilter=Be,this.minFilter=Be,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class oh extends pn{constructor(t=null,e=1,i=1,A=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:A},this.magFilter=Be,this.minFilter=Be,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class TA{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ji):Ji.fromBufferAttribute(s,r),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}const A=t.children;for(let s=0,r=A.length;s<r;s++)this.expandByObject(A[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),da.subVectors(this.max,io),Bs.subVectors(t.a,io),vs.subVectors(t.b,io),Hs.subVectors(t.c,io),gA.subVectors(vs,Bs),MA.subVectors(Hs,vs),ss.subVectors(Bs,Hs);let e=[0,-gA.z,gA.y,0,-MA.z,MA.y,0,-ss.z,ss.y,gA.z,0,-gA.x,MA.z,0,-MA.x,ss.z,0,-ss.x,-gA.y,gA.x,0,-MA.y,MA.x,0,-ss.y,ss.x,0];return!Kc(e,Bs,vs,Hs,da)||(e=[1,0,0,0,1,0,0,0,1],!Kc(e,Bs,vs,Hs,da))?!1:(ka.crossVectors(gA,MA),e=[ka.x,ka.y,ka.z],Kc(e,Bs,vs,Hs,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(eA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),eA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),eA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),eA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),eA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),eA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),eA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),eA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(eA),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const eA=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ji=new Q,Sa=new TA,Bs=new Q,vs=new Q,Hs=new Q,gA=new Q,MA=new Q,ss=new Q,io=new Q,da=new Q,ka=new Q,rs=new Q;function Kc(n,t,e,i,A){for(let s=0,r=n.length-3;s<=r;s+=3){rs.fromArray(n,s);const o=A.x*Math.abs(rs.x)+A.y*Math.abs(rs.y)+A.z*Math.abs(rs.z),c=t.dot(rs),p=e.dot(rs),a=i.dot(rs);if(Math.max(-Math.max(c,p,a),Math.min(c,p,a))>o)return!1}return!0}const kk=new TA,Ao=new Q,Oc=new Q;class os{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):kk.setFromPoints(t).getCenter(i);let A=0;for(let s=0,r=t.length;s<r;s++)A=Math.max(A,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(A),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const e=Ao.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),A=(i-this.radius)*.5;this.center.addScaledVector(Ao,A/i),this.radius+=A}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(Oc)),this.expandByPoint(Ao.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const nA=new Q,wc=new Q,Ea=new Q,qA=new Q,Zc=new Q,Ja=new Q,Qc=new Q;class Nc{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nA)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=nA.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nA.copy(this.origin).addScaledVector(this.direction,e),nA.distanceToSquared(t))}distanceSqToSegment(t,e,i,A){wc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),qA.copy(this.origin).sub(wc);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Ea),o=qA.dot(this.direction),c=-qA.dot(Ea),p=qA.lengthSq(),a=Math.abs(1-r*r);let l,u,h,k;if(a>0)if(l=r*c-o,u=r*o-c,k=s*a,l>=0)if(u>=-k)if(u<=k){const d=1/a;l*=d,u*=d,h=l*(l+r*u+2*o)+u*(r*l+u+2*c)+p}else u=s,l=Math.max(0,-(r*u+o)),h=-l*l+u*(u+2*c)+p;else u=-s,l=Math.max(0,-(r*u+o)),h=-l*l+u*(u+2*c)+p;else u<=-k?(l=Math.max(0,-(-r*s+o)),u=l>0?-s:Math.min(Math.max(-s,-c),s),h=-l*l+u*(u+2*c)+p):u<=k?(l=0,u=Math.min(Math.max(-s,-c),s),h=u*(u+2*c)+p):(l=Math.max(0,-(r*s+o)),u=l>0?s:Math.min(Math.max(-s,-c),s),h=-l*l+u*(u+2*c)+p);else u=r>0?-s:s,l=Math.max(0,-(r*u+o)),h=-l*l+u*(u+2*c)+p;return i&&i.copy(this.origin).addScaledVector(this.direction,l),A&&A.copy(wc).addScaledVector(Ea,u),h}intersectSphere(t,e){nA.subVectors(t.center,this.origin);const i=nA.dot(this.direction),A=nA.dot(nA)-i*i,s=t.radius*t.radius;if(A>s)return null;const r=Math.sqrt(s-A),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,A,s,r,o,c;const p=1/this.direction.x,a=1/this.direction.y,l=1/this.direction.z,u=this.origin;return p>=0?(i=(t.min.x-u.x)*p,A=(t.max.x-u.x)*p):(i=(t.max.x-u.x)*p,A=(t.min.x-u.x)*p),a>=0?(s=(t.min.y-u.y)*a,r=(t.max.y-u.y)*a):(s=(t.max.y-u.y)*a,r=(t.min.y-u.y)*a),i>r||s>A||((s>i||isNaN(i))&&(i=s),(r<A||isNaN(A))&&(A=r),l>=0?(o=(t.min.z-u.z)*l,c=(t.max.z-u.z)*l):(o=(t.max.z-u.z)*l,c=(t.min.z-u.z)*l),i>c||o>A)||((o>i||i!==i)&&(i=o),(c<A||A!==A)&&(A=c),A<0)?null:this.at(i>=0?i:A,e)}intersectsBox(t){return this.intersectBox(t,nA)!==null}intersectTriangle(t,e,i,A,s){Zc.subVectors(e,t),Ja.subVectors(i,t),Qc.crossVectors(Zc,Ja);let r=this.direction.dot(Qc),o;if(r>0){if(A)return null;o=1}else if(r<0)o=-1,r=-r;else return null;qA.subVectors(this.origin,t);const c=o*this.direction.dot(Ja.crossVectors(qA,Ja));if(c<0)return null;const p=o*this.direction.dot(Zc.cross(qA));if(p<0||c+p>r)return null;const a=-o*qA.dot(Qc);return a<0?null:this.at(a/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,i,A,s,r,o,c,p,a,l,u,h,k,d,E){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,A,s,r,o,c,p,a,l,u,h,k,d,E)}set(t,e,i,A,s,r,o,c,p,a,l,u,h,k,d,E){const S=this.elements;return S[0]=t,S[4]=e,S[8]=i,S[12]=A,S[1]=s,S[5]=r,S[9]=o,S[13]=c,S[2]=p,S[6]=a,S[10]=l,S[14]=u,S[3]=h,S[7]=k,S[11]=d,S[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,A=1/Ys.setFromMatrixColumn(t,0).length(),s=1/Ys.setFromMatrixColumn(t,1).length(),r=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*A,e[1]=i[1]*A,e[2]=i[2]*A,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,A=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(A),p=Math.sin(A),a=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){const u=r*a,h=r*l,k=o*a,d=o*l;e[0]=c*a,e[4]=-c*l,e[8]=p,e[1]=h+k*p,e[5]=u-d*p,e[9]=-o*c,e[2]=d-u*p,e[6]=k+h*p,e[10]=r*c}else if(t.order==="YXZ"){const u=c*a,h=c*l,k=p*a,d=p*l;e[0]=u+d*o,e[4]=k*o-h,e[8]=r*p,e[1]=r*l,e[5]=r*a,e[9]=-o,e[2]=h*o-k,e[6]=d+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*a,h=c*l,k=p*a,d=p*l;e[0]=u-d*o,e[4]=-r*l,e[8]=k+h*o,e[1]=h+k*o,e[5]=r*a,e[9]=d-u*o,e[2]=-r*p,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*a,h=r*l,k=o*a,d=o*l;e[0]=c*a,e[4]=k*p-h,e[8]=u*p+d,e[1]=c*l,e[5]=d*p+u,e[9]=h*p-k,e[2]=-p,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,h=r*p,k=o*c,d=o*p;e[0]=c*a,e[4]=d-u*l,e[8]=k*l+h,e[1]=l,e[5]=r*a,e[9]=-o*a,e[2]=-p*a,e[6]=h*l+k,e[10]=u-d*l}else if(t.order==="XZY"){const u=r*c,h=r*p,k=o*c,d=o*p;e[0]=c*a,e[4]=-l,e[8]=p*a,e[1]=u*l+d,e[5]=r*a,e[9]=h*l-k,e[2]=k*l-h,e[6]=o*a,e[10]=d*l+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ek,t,Jk)}lookAt(t,e,i){const A=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),bA.crossVectors(i,Ln),bA.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),bA.crossVectors(i,Ln)),bA.normalize(),ma.crossVectors(Ln,bA),A[0]=bA.x,A[4]=ma.x,A[8]=Ln.x,A[1]=bA.y,A[5]=ma.y,A[9]=Ln.y,A[2]=bA.z,A[6]=ma.z,A[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,A=e.elements,s=this.elements,r=i[0],o=i[4],c=i[8],p=i[12],a=i[1],l=i[5],u=i[9],h=i[13],k=i[2],d=i[6],E=i[10],S=i[14],y=i[3],J=i[7],m=i[11],f=i[15],I=A[0],x=A[4],g=A[8],R=A[12],T=A[1],q=A[5],b=A[9],V=A[13],U=A[2],j=A[6],w=A[10],Z=A[14],O=A[3],P=A[7],z=A[11],et=A[15];return s[0]=r*I+o*T+c*U+p*O,s[4]=r*x+o*q+c*j+p*P,s[8]=r*g+o*b+c*w+p*z,s[12]=r*R+o*V+c*Z+p*et,s[1]=a*I+l*T+u*U+h*O,s[5]=a*x+l*q+u*j+h*P,s[9]=a*g+l*b+u*w+h*z,s[13]=a*R+l*V+u*Z+h*et,s[2]=k*I+d*T+E*U+S*O,s[6]=k*x+d*q+E*j+S*P,s[10]=k*g+d*b+E*w+S*z,s[14]=k*R+d*V+E*Z+S*et,s[3]=y*I+J*T+m*U+f*O,s[7]=y*x+J*q+m*j+f*P,s[11]=y*g+J*b+m*w+f*z,s[15]=y*R+J*V+m*Z+f*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],A=t[8],s=t[12],r=t[1],o=t[5],c=t[9],p=t[13],a=t[2],l=t[6],u=t[10],h=t[14],k=t[3],d=t[7],E=t[11],S=t[15];return k*(+s*c*l-A*p*l-s*o*u+i*p*u+A*o*h-i*c*h)+d*(+e*c*h-e*p*u+s*r*u-A*r*h+A*p*a-s*c*a)+E*(+e*p*l-e*o*h-s*r*l+i*r*h+s*o*a-i*p*a)+S*(-A*o*a-e*c*l+e*o*u+A*r*l-i*r*u+i*c*a)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const A=this.elements;return t.isVector3?(A[12]=t.x,A[13]=t.y,A[14]=t.z):(A[12]=t,A[13]=e,A[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],r=t[4],o=t[5],c=t[6],p=t[7],a=t[8],l=t[9],u=t[10],h=t[11],k=t[12],d=t[13],E=t[14],S=t[15],y=l*E*p-d*u*p+d*c*h-o*E*h-l*c*S+o*u*S,J=k*u*p-a*E*p-k*c*h+r*E*h+a*c*S-r*u*S,m=a*d*p-k*l*p+k*o*h-r*d*h-a*o*S+r*l*S,f=k*l*c-a*d*c-k*o*u+r*d*u+a*o*E-r*l*E,I=e*y+i*J+A*m+s*f;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const x=1/I;return t[0]=y*x,t[1]=(d*u*s-l*E*s-d*A*h+i*E*h+l*A*S-i*u*S)*x,t[2]=(o*E*s-d*c*s+d*A*p-i*E*p-o*A*S+i*c*S)*x,t[3]=(l*c*s-o*u*s-l*A*p+i*u*p+o*A*h-i*c*h)*x,t[4]=J*x,t[5]=(a*E*s-k*u*s+k*A*h-e*E*h-a*A*S+e*u*S)*x,t[6]=(k*c*s-r*E*s-k*A*p+e*E*p+r*A*S-e*c*S)*x,t[7]=(r*u*s-a*c*s+a*A*p-e*u*p-r*A*h+e*c*h)*x,t[8]=m*x,t[9]=(k*l*s-a*d*s-k*i*h+e*d*h+a*i*S-e*l*S)*x,t[10]=(r*d*s-k*o*s+k*i*p-e*d*p-r*i*S+e*o*S)*x,t[11]=(a*o*s-r*l*s-a*i*p+e*l*p+r*i*h-e*o*h)*x,t[12]=f*x,t[13]=(a*d*A-k*l*A+k*i*u-e*d*u-a*i*E+e*l*E)*x,t[14]=(k*o*A-r*d*A-k*i*c+e*d*c+r*i*E-e*o*E)*x,t[15]=(r*l*A-a*o*A+a*i*c-e*l*c-r*i*u+e*o*u)*x,this}scale(t){const e=this.elements,i=t.x,A=t.y,s=t.z;return e[0]*=i,e[4]*=A,e[8]*=s,e[1]*=i,e[5]*=A,e[9]*=s,e[2]*=i,e[6]*=A,e[10]*=s,e[3]*=i,e[7]*=A,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],A=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,A))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),A=Math.sin(e),s=1-i,r=t.x,o=t.y,c=t.z,p=s*r,a=s*o;return this.set(p*r+i,p*o-A*c,p*c+A*o,0,p*o+A*c,a*o+i,a*c-A*r,0,p*c-A*o,a*c+A*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,A,s,r){return this.set(1,i,s,0,t,1,r,0,e,A,1,0,0,0,0,1),this}compose(t,e,i){const A=this.elements,s=e._x,r=e._y,o=e._z,c=e._w,p=s+s,a=r+r,l=o+o,u=s*p,h=s*a,k=s*l,d=r*a,E=r*l,S=o*l,y=c*p,J=c*a,m=c*l,f=i.x,I=i.y,x=i.z;return A[0]=(1-(d+S))*f,A[1]=(h+m)*f,A[2]=(k-J)*f,A[3]=0,A[4]=(h-m)*I,A[5]=(1-(u+S))*I,A[6]=(E+y)*I,A[7]=0,A[8]=(k+J)*x,A[9]=(E-y)*x,A[10]=(1-(u+d))*x,A[11]=0,A[12]=t.x,A[13]=t.y,A[14]=t.z,A[15]=1,this}decompose(t,e,i){const A=this.elements;let s=Ys.set(A[0],A[1],A[2]).length();const r=Ys.set(A[4],A[5],A[6]).length(),o=Ys.set(A[8],A[9],A[10]).length();this.determinant()<0&&(s=-s),t.x=A[12],t.y=A[13],t.z=A[14],mi.copy(this);const p=1/s,a=1/r,l=1/o;return mi.elements[0]*=p,mi.elements[1]*=p,mi.elements[2]*=p,mi.elements[4]*=a,mi.elements[5]*=a,mi.elements[6]*=a,mi.elements[8]*=l,mi.elements[9]*=l,mi.elements[10]*=l,e.setFromRotationMatrix(mi),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,A,s,r,o=Gi,c=!1){const p=this.elements,a=2*s/(e-t),l=2*s/(i-A),u=(e+t)/(e-t),h=(i+A)/(i-A);let k,d;if(c)k=s/(r-s),d=r*s/(r-s);else if(o===Gi)k=-(r+s)/(r-s),d=-2*r*s/(r-s);else if(o===ha)k=-r/(r-s),d=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return p[0]=a,p[4]=0,p[8]=u,p[12]=0,p[1]=0,p[5]=l,p[9]=h,p[13]=0,p[2]=0,p[6]=0,p[10]=k,p[14]=d,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,i,A,s,r,o=Gi,c=!1){const p=this.elements,a=2/(e-t),l=2/(i-A),u=-(e+t)/(e-t),h=-(i+A)/(i-A);let k,d;if(c)k=1/(r-s),d=r/(r-s);else if(o===Gi)k=-2/(r-s),d=-(r+s)/(r-s);else if(o===ha)k=-1/(r-s),d=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return p[0]=a,p[4]=0,p[8]=0,p[12]=u,p[1]=0,p[5]=l,p[9]=0,p[13]=h,p[2]=0,p[6]=0,p[10]=k,p[14]=d,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let A=0;A<16;A++)if(e[A]!==i[A])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ys=new Q,mi=new re,Ek=new Q(0,0,0),Jk=new Q(1,1,1),bA=new Q,ma=new Q,Ln=new Q,ah=new re,lh=new ve;class ti{constructor(t=0,e=0,i=0,A=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=A}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,A=this._order){return this._x=t,this._y=e,this._z=i,this._order=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const A=t.elements,s=A[0],r=A[4],o=A[8],c=A[1],p=A[5],a=A[9],l=A[2],u=A[6],h=A[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-a,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,p)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,h),this._z=Math.atan2(-r,p)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,p));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,p),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,p),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-a,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mk=0;const ph=new Q,Fs=new ve,iA=new re,ya=new Q,so=new Q,yk=new Q,fk=new ve,uh=new Q(1,0,0),hh=new Q(0,1,0),Sh=new Q(0,0,1),dh={type:"added"},Ik={type:"removed"},Ds={type:"childadded",child:null},Pc={type:"childremoved",child:null};class ze extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mk++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new Q,e=new ti,i=new ve,A=new Q(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:A},modelViewMatrix:{value:new re},normalMatrix:{value:new ne}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(iA.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);const A=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?iA.lookAt(so,ya,this.up):iA.lookAt(ya,so,this.up),this.quaternion.setFromRotationMatrix(iA),A&&(iA.extractRotation(A.matrixWorld),Fs.setFromRotationMatrix(iA),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ik),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),iA.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),iA.multiply(t.parent.matrixWorld)),t.applyMatrix4(iA),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,A=this.children.length;i<A;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const A=this.children;for(let s=0,r=A.length;s<r;s++)A[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,yk),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,fk,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const A=this.children;for(let s=0,r=A.length;s<r;s++)A[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const A={};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.castShadow===!0&&(A.castShadow=!0),this.receiveShadow===!0&&(A.receiveShadow=!0),this.visible===!1&&(A.visible=!1),this.frustumCulled===!1&&(A.frustumCulled=!1),this.renderOrder!==0&&(A.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(A.userData=this.userData),A.layers=this.layers.mask,A.matrix=this.matrix.toArray(),A.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(A.matrixAutoUpdate=!1),this.isInstancedMesh&&(A.type="InstancedMesh",A.count=this.count,A.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(A.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(A.type="BatchedMesh",A.perObjectFrustumCulled=this.perObjectFrustumCulled,A.sortObjects=this.sortObjects,A.drawRanges=this._drawRanges,A.reservedRanges=this._reservedRanges,A.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),A.instanceInfo=this._instanceInfo.map(o=>({...o})),A.availableInstanceIds=this._availableInstanceIds.slice(),A.availableGeometryIds=this._availableGeometryIds.slice(),A.nextIndexStart=this._nextIndexStart,A.nextVertexStart=this._nextVertexStart,A.geometryCount=this._geometryCount,A.maxInstanceCount=this._maxInstanceCount,A.maxVertexCount=this._maxVertexCount,A.maxIndexCount=this._maxIndexCount,A.geometryInitialized=this._geometryInitialized,A.matricesTexture=this._matricesTexture.toJSON(t),A.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(A.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(A.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(A.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?A.background=this.background.toJSON():this.background.isTexture&&(A.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(A.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){A.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let p=0,a=c.length;p<a;p++){const l=c[p];s(t.shapes,l)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(A.bindMode=this.bindMode,A.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),A.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,p=this.material.length;c<p;c++)o.push(s(t.materials,this.material[c]));A.material=o}else A.material=s(t.materials,this.material);if(this.children.length>0){A.children=[];for(let o=0;o<this.children.length;o++)A.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){A.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];A.animations.push(s(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),p=r(t.textures),a=r(t.images),l=r(t.shapes),u=r(t.skeletons),h=r(t.animations),k=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),p.length>0&&(i.textures=p),a.length>0&&(i.images=a),l.length>0&&(i.shapes=l),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),k.length>0&&(i.nodes=k)}return i.object=A,i;function r(o){const c=[];for(const p in o){const a=o[p];delete a.metadata,c.push(a)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const A=t.children[i];this.add(A.clone())}return this}}ze.DEFAULT_UP=new Q(0,1,0),ze.DEFAULT_MATRIX_AUTO_UPDATE=!0,ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new Q,AA=new Q,Lc=new Q,sA=new Q,zs=new Q,Xs=new Q,kh=new Q,Bc=new Q,vc=new Q,Hc=new Q,Yc=new de,Fc=new de,Dc=new de;class fi{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,A){A.subVectors(i,e),yi.subVectors(t,e),A.cross(yi);const s=A.lengthSq();return s>0?A.multiplyScalar(1/Math.sqrt(s)):A.set(0,0,0)}static getBarycoord(t,e,i,A,s){yi.subVectors(A,e),AA.subVectors(i,e),Lc.subVectors(t,e);const r=yi.dot(yi),o=yi.dot(AA),c=yi.dot(Lc),p=AA.dot(AA),a=AA.dot(Lc),l=r*p-o*o;if(l===0)return s.set(0,0,0),null;const u=1/l,h=(p*c-o*a)*u,k=(r*a-o*c)*u;return s.set(1-h-k,k,h)}static containsPoint(t,e,i,A){return this.getBarycoord(t,e,i,A,sA)===null?!1:sA.x>=0&&sA.y>=0&&sA.x+sA.y<=1}static getInterpolation(t,e,i,A,s,r,o,c){return this.getBarycoord(t,e,i,A,sA)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,sA.x),c.addScaledVector(r,sA.y),c.addScaledVector(o,sA.z),c)}static getInterpolatedAttribute(t,e,i,A,s,r){return Yc.setScalar(0),Fc.setScalar(0),Dc.setScalar(0),Yc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,i),Dc.fromBufferAttribute(t,A),r.setScalar(0),r.addScaledVector(Yc,s.x),r.addScaledVector(Fc,s.y),r.addScaledVector(Dc,s.z),r}static isFrontFacing(t,e,i,A){return yi.subVectors(i,e),AA.subVectors(t,e),yi.cross(AA).dot(A)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,A){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[A]),this}setFromAttributeAndIndices(t,e,i,A){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,A),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),AA.subVectors(this.a,this.b),yi.cross(AA).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,A,s){return fi.getInterpolation(t,this.a,this.b,this.c,e,i,A,s)}containsPoint(t){return fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,A=this.b,s=this.c;let r,o;zs.subVectors(A,i),Xs.subVectors(s,i),Bc.subVectors(t,i);const c=zs.dot(Bc),p=Xs.dot(Bc);if(c<=0&&p<=0)return e.copy(i);vc.subVectors(t,A);const a=zs.dot(vc),l=Xs.dot(vc);if(a>=0&&l<=a)return e.copy(A);const u=c*l-a*p;if(u<=0&&c>=0&&a<=0)return r=c/(c-a),e.copy(i).addScaledVector(zs,r);Hc.subVectors(t,s);const h=zs.dot(Hc),k=Xs.dot(Hc);if(k>=0&&h<=k)return e.copy(s);const d=h*p-c*k;if(d<=0&&p>=0&&k<=0)return o=p/(p-k),e.copy(i).addScaledVector(Xs,o);const E=a*k-h*l;if(E<=0&&l-a>=0&&h-k>=0)return kh.subVectors(s,A),o=(l-a)/(l-a+(h-k)),e.copy(A).addScaledVector(kh,o);const S=1/(E+d+u);return r=d*S,o=u*S,e.copy(i).addScaledVector(zs,r).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},VA={h:0,s:0,l:0},fa={h:0,s:0,l:0};function zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const A=t;A&&A.isColor?this.copy(A):typeof A=="number"?this.setHex(A):typeof A=="string"&&this.setStyle(A)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,A=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,A),this}setHSL(t,e,i,A=ue.workingColorSpace){if(t=Vc(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=zc(r,s,t+1/3),this.g=zc(r,s,t),this.b=zc(r,s,t-1/3)}return ue.colorSpaceToWorking(this,A),this}setStyle(t,e=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let A;if(A=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=A[1],o=A[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(A=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=A[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){const i=Eh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tA(t.r),this.g=tA(t.g),this.b=tA(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return ue.workingToColorSpace(yn.copy(this),t),Math.round(Ae(yn.r*255,0,255))*65536+Math.round(Ae(yn.g*255,0,255))*256+Math.round(Ae(yn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(yn.copy(this),e);const i=yn.r,A=yn.g,s=yn.b,r=Math.max(i,A,s),o=Math.min(i,A,s);let c,p;const a=(o+r)/2;if(o===r)c=0,p=0;else{const l=r-o;switch(p=a<=.5?l/(r+o):l/(2-r-o),r){case i:c=(A-s)/l+(A<s?6:0);break;case A:c=(s-i)/l+2;break;case s:c=(i-A)/l+4;break}c/=6}return t.h=c,t.s=p,t.l=a,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Pn){ue.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,A=yn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${A.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(A*255)})`}offsetHSL(t,e,i){return this.getHSL(VA),this.setHSL(VA.h+t,VA.s+e,VA.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(VA),t.getHSL(fa);const i=to(VA.h,fa.h,e),A=to(VA.s,fa.s,e),s=to(VA.l,fa.l,e);return this.setHSL(i,A,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,A=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*A,this.g=s[1]*e+s[4]*i+s[7]*A,this.b=s[2]*e+s[5]*i+s[8]*A,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new wt;wt.NAMES=Eh;let Rk=0;class as extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rk++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=$A,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Wl,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const A=this[e];if(A===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}A&&A.isColor?A.set(i):A&&A.isVector3&&i&&i.isVector3?A.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$A&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function A(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(e){const s=A(t.textures),r=A(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const A=e.length;i=new Array(A);for(let s=0;s!==A;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jh extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new Q,Ia=new Qt;let xk=0;class Xe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xk++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let A=0,s=this.itemSize;A<s;A++)this.array[t+A]=e.array[i+A];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,A){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),A=Ee(A,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=A,this}setXYZW(t,e,i,A,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),A=Ee(A,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=A,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}}class mh extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class yh extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class $t extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Tk=0;const ei=new re,Xc=new ze,_s=new Q,Bn=new TA,ro=new TA,sn=new Q;class ye extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tk++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?yh:mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ne().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const A=this.attributes.tangent;return A!==void 0&&(A.transformDirection(t),A.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let A=0,s=t.length;A<s;A++){const r=t[A];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(i,3))}else{const i=Math.min(t.length,e.count);for(let A=0;A<i;A++){const s=t[A];e.setXYZ(A,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new TA);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,A=e.length;i<A;i++){const s=e[i];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Bn.min,ro.min),Bn.expandByPoint(sn),sn.addVectors(Bn.max,ro.max),Bn.expandByPoint(sn)):(Bn.expandByPoint(ro.min),Bn.expandByPoint(ro.max))}Bn.getCenter(i);let A=0;for(let s=0,r=t.count;s<r;s++)sn.fromBufferAttribute(t,s),A=Math.max(A,i.distanceToSquared(sn));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],c=this.morphTargetsRelative;for(let p=0,a=o.count;p<a;p++)sn.fromBufferAttribute(o,p),c&&(_s.fromBufferAttribute(t,p),sn.add(_s)),A=Math.max(A,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(A),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,A=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let g=0;g<i.count;g++)o[g]=new Q,c[g]=new Q;const p=new Q,a=new Q,l=new Q,u=new Qt,h=new Qt,k=new Qt,d=new Q,E=new Q;function S(g,R,T){p.fromBufferAttribute(i,g),a.fromBufferAttribute(i,R),l.fromBufferAttribute(i,T),u.fromBufferAttribute(s,g),h.fromBufferAttribute(s,R),k.fromBufferAttribute(s,T),a.sub(p),l.sub(p),h.sub(u),k.sub(u);const q=1/(h.x*k.y-k.x*h.y);isFinite(q)&&(d.copy(a).multiplyScalar(k.y).addScaledVector(l,-h.y).multiplyScalar(q),E.copy(l).multiplyScalar(h.x).addScaledVector(a,-k.x).multiplyScalar(q),o[g].add(d),o[R].add(d),o[T].add(d),c[g].add(E),c[R].add(E),c[T].add(E))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let g=0,R=y.length;g<R;++g){const T=y[g],q=T.start,b=T.count;for(let V=q,U=q+b;V<U;V+=3)S(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const J=new Q,m=new Q,f=new Q,I=new Q;function x(g){f.fromBufferAttribute(A,g),I.copy(f);const R=o[g];J.copy(R),J.sub(f.multiplyScalar(f.dot(R))).normalize(),m.crossVectors(I,R);const q=m.dot(c[g])<0?-1:1;r.setXYZW(g,J.x,J.y,J.z,q)}for(let g=0,R=y.length;g<R;++g){const T=y[g],q=T.start,b=T.count;for(let V=q,U=q+b;V<U;V+=3)x(t.getX(V+0)),x(t.getX(V+1)),x(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const A=new Q,s=new Q,r=new Q,o=new Q,c=new Q,p=new Q,a=new Q,l=new Q;if(t)for(let u=0,h=t.count;u<h;u+=3){const k=t.getX(u+0),d=t.getX(u+1),E=t.getX(u+2);A.fromBufferAttribute(e,k),s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,E),a.subVectors(r,s),l.subVectors(A,s),a.cross(l),o.fromBufferAttribute(i,k),c.fromBufferAttribute(i,d),p.fromBufferAttribute(i,E),o.add(a),c.add(a),p.add(a),i.setXYZ(k,o.x,o.y,o.z),i.setXYZ(d,c.x,c.y,c.z),i.setXYZ(E,p.x,p.y,p.z)}else for(let u=0,h=e.count;u<h;u+=3)A.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),a.subVectors(r,s),l.subVectors(A,s),a.cross(l),i.setXYZ(u+0,a.x,a.y,a.z),i.setXYZ(u+1,a.x,a.y,a.z),i.setXYZ(u+2,a.x,a.y,a.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,c){const p=o.array,a=o.itemSize,l=o.normalized,u=new p.constructor(c.length*a);let h=0,k=0;for(let d=0,E=c.length;d<E;d++){o.isInterleavedBufferAttribute?h=c[d]*o.data.stride+o.offset:h=c[d]*a;for(let S=0;S<a;S++)u[k++]=p[h++]}return new Xe(u,a,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,i=this.index.array,A=this.attributes;for(const o in A){const c=A[o],p=t(c,i);e.setAttribute(o,p)}const s=this.morphAttributes;for(const o in s){const c=[],p=s[o];for(let a=0,l=p.length;a<l;a++){const u=p[a],h=t(u,i);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const p=r[o];e.addGroup(p.start,p.count,p.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const p in c)c[p]!==void 0&&(t[p]=c[p]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const p=i[c];t.data.attributes[c]=p.toJSON(t.data)}const A={};let s=!1;for(const c in this.morphAttributes){const p=this.morphAttributes[c],a=[];for(let l=0,u=p.length;l<u;l++){const h=p[l];a.push(h.toJSON(t.data))}a.length>0&&(A[c]=a,s=!0)}s&&(t.data.morphAttributes=A,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const A=t.attributes;for(const p in A){const a=A[p];this.setAttribute(p,a.clone(e))}const s=t.morphAttributes;for(const p in s){const a=[],l=s[p];for(let u=0,h=l.length;u<h;u++)a.push(l[u].clone(e));this.morphAttributes[p]=a}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let p=0,a=r.length;p<a;p++){const l=r[p];this.addGroup(l.start,l.count,l.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fh=new re,ls=new Nc,Ra=new os,Ih=new Q,xa=new Q,Ta=new Q,ga=new Q,_c=new Q,Ma=new Q,Rh=new Q,qa=new Q;class fe extends ze{constructor(t=new ye,e=new Jh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const A=e[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=A.length;s<r;s++){const o=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,A=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(A,t);const o=this.morphTargetInfluences;if(s&&o){Ma.set(0,0,0);for(let c=0,p=s.length;c<p;c++){const a=o[c],l=s[c];a!==0&&(_c.fromBufferAttribute(l,t),r?Ma.addScaledVector(_c,a):Ma.addScaledVector(_c.sub(e),a))}e.add(Ma)}return e}raycast(t,e){const i=this.geometry,A=this.material,s=this.matrixWorld;A!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(s),ls.copy(t.ray).recast(t.near),!(Ra.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ra,Ih)===null||ls.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(fh.copy(s).invert(),ls.copy(t.ray).applyMatrix4(fh),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let A;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,p=s.attributes.uv,a=s.attributes.uv1,l=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let k=0,d=u.length;k<d;k++){const E=u[k],S=r[E.materialIndex],y=Math.max(E.start,h.start),J=Math.min(o.count,Math.min(E.start+E.count,h.start+h.count));for(let m=y,f=J;m<f;m+=3){const I=o.getX(m),x=o.getX(m+1),g=o.getX(m+2);A=ba(this,S,t,i,p,a,l,I,x,g),A&&(A.faceIndex=Math.floor(m/3),A.face.materialIndex=E.materialIndex,e.push(A))}}else{const k=Math.max(0,h.start),d=Math.min(o.count,h.start+h.count);for(let E=k,S=d;E<S;E+=3){const y=o.getX(E),J=o.getX(E+1),m=o.getX(E+2);A=ba(this,r,t,i,p,a,l,y,J,m),A&&(A.faceIndex=Math.floor(E/3),e.push(A))}}else if(c!==void 0)if(Array.isArray(r))for(let k=0,d=u.length;k<d;k++){const E=u[k],S=r[E.materialIndex],y=Math.max(E.start,h.start),J=Math.min(c.count,Math.min(E.start+E.count,h.start+h.count));for(let m=y,f=J;m<f;m+=3){const I=m,x=m+1,g=m+2;A=ba(this,S,t,i,p,a,l,I,x,g),A&&(A.faceIndex=Math.floor(m/3),A.face.materialIndex=E.materialIndex,e.push(A))}}else{const k=Math.max(0,h.start),d=Math.min(c.count,h.start+h.count);for(let E=k,S=d;E<S;E+=3){const y=E,J=E+1,m=E+2;A=ba(this,r,t,i,p,a,l,y,J,m),A&&(A.faceIndex=Math.floor(E/3),e.push(A))}}}}function gk(n,t,e,i,A,s,r,o){let c;if(t.side===Gn?c=i.intersectTriangle(r,s,A,!0,o):c=i.intersectTriangle(A,s,r,t.side===zi,o),c===null)return null;qa.copy(o),qa.applyMatrix4(n.matrixWorld);const p=e.ray.origin.distanceTo(qa);return p<e.near||p>e.far?null:{distance:p,point:qa.clone(),object:n}}function ba(n,t,e,i,A,s,r,o,c,p){n.getVertexPosition(o,xa),n.getVertexPosition(c,Ta),n.getVertexPosition(p,ga);const a=gk(n,t,e,i,xa,Ta,ga,Rh);if(a){const l=new Q;fi.getBarycoord(Rh,xa,Ta,ga,l),A&&(a.uv=fi.getInterpolatedAttribute(A,o,c,p,l,new Qt)),s&&(a.uv1=fi.getInterpolatedAttribute(s,o,c,p,l,new Qt)),r&&(a.normal=fi.getInterpolatedAttribute(r,o,c,p,l,new Q),a.normal.dot(i.direction)>0&&a.normal.multiplyScalar(-1));const u={a:o,b:c,c:p,normal:new Q,materialIndex:0};fi.getNormal(xa,Ta,ga,u.normal),a.face=u,a.barycoord=l}return a}class $s extends ye{constructor(t=1,e=1,i=1,A=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:A,heightSegments:s,depthSegments:r};const o=this;A=Math.floor(A),s=Math.floor(s),r=Math.floor(r);const c=[],p=[],a=[],l=[];let u=0,h=0;k("z","y","x",-1,-1,i,e,t,r,s,0),k("z","y","x",1,-1,i,e,-t,r,s,1),k("x","z","y",1,1,t,i,e,A,r,2),k("x","z","y",1,-1,t,i,-e,A,r,3),k("x","y","z",1,-1,t,e,i,A,s,4),k("x","y","z",-1,-1,t,e,-i,A,s,5),this.setIndex(c),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2));function k(d,E,S,y,J,m,f,I,x,g,R){const T=m/x,q=f/g,b=m/2,V=f/2,U=I/2,j=x+1,w=g+1;let Z=0,O=0;const P=new Q;for(let z=0;z<w;z++){const et=z*q-V;for(let it=0;it<j;it++){const mt=it*T-b;P[d]=mt*y,P[E]=et*J,P[S]=U,p.push(P.x,P.y,P.z),P[d]=0,P[E]=0,P[S]=I>0?1:-1,a.push(P.x,P.y,P.z),l.push(it/x),l.push(1-z/g),Z+=1}}for(let z=0;z<g;z++)for(let et=0;et<x;et++){const it=u+et+j*z,mt=u+et+j*(z+1),ct=u+(et+1)+j*(z+1),ft=u+(et+1)+j*z;c.push(it,mt,ft),c.push(mt,ct,ft),O+=6}o.addGroup(h,O,R),h+=O,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function tr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const A=n[e][i];A&&(A.isColor||A.isMatrix3||A.isMatrix4||A.isVector2||A.isVector3||A.isVector4||A.isTexture||A.isQuaternion)?A.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=A.clone():Array.isArray(A)?t[e][i]=A.slice():t[e][i]=A}}return t}function qn(n){const t={};for(let e=0;e<n.length;e++){const i=tr(n[e]);for(const A in i)t[A]=i[A]}return t}function Mk(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const qk={clone:tr,merge:qn};var bk=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vk=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bk,this.fragmentShader=Vk,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Mk(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const A in this.uniforms){const r=this.uniforms[A].value;r&&r.isTexture?e.uniforms[A]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[A]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[A]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[A]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[A]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[A]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[A]={type:"m4",value:r.toArray()}:e.uniforms[A]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const A in this.extensions)this.extensions[A]===!0&&(i[A]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Th extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const CA=new Q,gh=new Qt,Mh=new Qt;class vn extends Th{constructor(t=50,e=1,i=.1,A=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=A,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){CA.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(CA.x,CA.y).multiplyScalar(-t/CA.z),CA.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(CA.x,CA.y).multiplyScalar(-t/CA.z)}getViewSize(t,e){return this.getViewBounds(t,gh,Mh),e.subVectors(Mh,gh)}setViewOffset(t,e,i,A,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,i=2*e,A=this.aspect*i,s=-.5*A;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,p=r.fullHeight;s+=r.offsetX*A/c,e-=r.offsetY*i/p,A*=r.width/c,i*=r.height/p}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+A,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const er=-90,nr=1;class Ck extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const A=new vn(er,nr,t,e);A.layers=this.layers,this.add(A);const s=new vn(er,nr,t,e);s.layers=this.layers,this.add(s);const r=new vn(er,nr,t,e);r.layers=this.layers,this.add(r);const o=new vn(er,nr,t,e);o.layers=this.layers,this.add(o);const c=new vn(er,nr,t,e);c.layers=this.layers,this.add(c);const p=new vn(er,nr,t,e);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,A,s,r,o,c]=e;for(const p of e)this.remove(p);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),A.up.set(0,1,0),A.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),A.up.set(0,-1,0),A.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of e)this.add(p),p.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:A}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,p,a]=this.children,l=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),k=t.xr.enabled;t.xr.enabled=!1;const d=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,A),t.render(e,s),t.setRenderTarget(i,1,A),t.render(e,r),t.setRenderTarget(i,2,A),t.render(e,o),t.setRenderTarget(i,3,A),t.render(e,c),t.setRenderTarget(i,4,A),t.render(e,p),i.texture.generateMipmaps=d,t.setRenderTarget(i,5,A),t.render(e,a),t.setRenderTarget(l,u,h),t.xr.enabled=k,i.texture.needsPMREMUpdate=!0}}class qh extends pn{constructor(t=[],e=Zs,i,A,s,r,o,c,p,a){super(t,e,i,A,s,r,o,c,p,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uk extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},A=[i,i,i,i,i,i];this.texture=new qh(A),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},A=new $s(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Xi});s.uniforms.tEquirect.value=e;const r=new fe(A,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Mn),new Ck(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,A=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,A);t.setRenderTarget(s)}}class un extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jk={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let A=null,s=null,r=null;const o=this._targetRay,c=this._grip,p=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(p&&t.hand){r=!0;for(const d of t.hand.values()){const E=e.getJointPose(d,i),S=this._getHandJoint(p,d);E!==null&&(S.matrix.fromArray(E.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=E.radius),S.visible=E!==null}const a=p.joints["index-finger-tip"],l=p.joints["thumb-tip"],u=a.position.distanceTo(l.position),h=.02,k=.005;p.inputState.pinching&&u>h+k?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&u<=h-k&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(A=e.getPose(t.targetRaySpace,i),A===null&&s!==null&&(A=s),A!==null&&(o.matrix.fromArray(A.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,A.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(A.linearVelocity)):o.hasLinearVelocity=!1,A.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(A.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jk)))}return o!==null&&(o.visible=A!==null),c!==null&&(c.visible=s!==null),p!==null&&(p.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Wk extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gk{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let A=0,s=this.stride;A<s;A++)this.array[t+A]=e.array[i+A];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new Q;class tp{constructor(t,e,i,A=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=A}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ki(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,A){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),A=Ee(A,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=A,this}setXYZW(t,e,i,A,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),A=Ee(A,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=A,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const A=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[A+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tp(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const A=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[A+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ir extends pn{constructor(t=null,e=1,i=1,A,s,r,o,c,p=Be,a=Be,l,u){super(null,r,o,c,p,a,A,s,l,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oo extends Xe{constructor(t,e,i,A=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=A}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ar=new re,bh=new re,Va=[],Vh=new TA,Kk=new re,ao=new fe,lo=new os;class UA extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let A=0;A<i;A++)this.setMatrixAt(A,Kk)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new TA),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),Vh.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),lo.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,A=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=A[r+o]}raycast(t,e){const i=this.matrixWorld,A=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),t.ray.intersectsSphere(lo)!==!1))for(let s=0;s<A;s++){this.getMatrixAt(s,Ar),bh.multiplyMatrices(i,Ar),ao.matrixWorld=bh,ao.raycast(t,Va);for(let r=0,o=Va.length;r<o;r++){const c=Va[r];c.instanceId=s,c.object=this,e.push(c)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,A=i.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(A*this.count),A,this.count,Dl,$n));const s=this.morphTexture.source.data.data;let r=0;for(let p=0;p<i.length;p++)r+=i[p];const o=this.geometry.morphTargetsRelative?1:1-r,c=A*t;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ep=new Q,Ok=new Q,wk=new ne;class rA{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,A){return this.normal.set(t,e,i),this.constant=A,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const A=ep.subVectors(i,e).cross(Ok.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(A,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ep),A=this.normal.dot(i);if(A===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/A;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||wk.getNormalMatrix(t),A=this.coplanarPoint(ep).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-A.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new os,Zk=new Qt(.5,.5),Ca=new Q;class Ua{constructor(t=new rA,e=new rA,i=new rA,A=new rA,s=new rA,r=new rA){this.planes=[t,e,i,A,s,r]}set(t,e,i,A,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(A),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){const A=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],p=s[3],a=s[4],l=s[5],u=s[6],h=s[7],k=s[8],d=s[9],E=s[10],S=s[11],y=s[12],J=s[13],m=s[14],f=s[15];if(A[0].setComponents(p-r,h-a,S-k,f-y).normalize(),A[1].setComponents(p+r,h+a,S+k,f+y).normalize(),A[2].setComponents(p+o,h+l,S+d,f+J).normalize(),A[3].setComponents(p-o,h-l,S-d,f-J).normalize(),i)A[4].setComponents(c,u,E,m).normalize(),A[5].setComponents(p-c,h-u,S-E,f-m).normalize();else if(A[4].setComponents(p-c,h-u,S-E,f-m).normalize(),e===Gi)A[5].setComponents(p+c,h+u,S+E,f+m).normalize();else if(e===ha)A[5].setComponents(c,u,E,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);const e=Zk.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,i=t.center,A=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<A)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const A=e[i];if(Ca.x=A.normal.x>0?t.max.x:t.min.x,Ca.y=A.normal.y>0?t.max.y:t.min.y,Ca.z=A.normal.z>0?t.max.z:t.min.z,A.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qk extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ch=new re,np=new Nc,ja=new os,Wa=new Q;class co extends ze{constructor(t=new ye,e=new Qk){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,A=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(A),ja.radius+=s,t.ray.intersectsSphere(ja)===!1)return;Ch.copy(A).invert(),np.copy(t.ray).applyMatrix4(Ch);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,p=i.index,l=i.attributes.position;if(p!==null){const u=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let k=u,d=h;k<d;k++){const E=p.getX(k);Wa.fromBufferAttribute(l,E),Uh(Wa,E,c,A,t,e,this)}}else{const u=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let k=u,d=h;k<d;k++)Wa.fromBufferAttribute(l,k),Uh(Wa,k,c,A,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const A=e[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=A.length;s<r;s++){const o=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Uh(n,t,e,i,A,s,r){const o=np.distanceSqToPoint(n);if(o<e){const c=new Q;np.closestPointToPoint(n,c),c.applyMatrix4(i);const p=A.ray.origin.distanceTo(c);if(p<A.near||p>A.far)return;s.push({distance:p,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Nk extends pn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Be,this.minFilter=Be,this.generateMipmaps=!1,this.needsUpdate=!0}}class ip extends pn{constructor(t,e,i=RA,A,s,r,o=Be,c=Be,p,a=zr,l=1){if(a!==zr&&a!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:l};super(u,A,s,r,o,c,a,i,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jh extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ap extends ye{constructor(t=1,e=1,i=1,A=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:A,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};const p=this;A=Math.floor(A),s=Math.floor(s);const a=[],l=[],u=[],h=[];let k=0;const d=[],E=i/2;let S=0;y(),r===!1&&(t>0&&J(!0),e>0&&J(!1)),this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function y(){const m=new Q,f=new Q;let I=0;const x=(e-t)/i;for(let g=0;g<=s;g++){const R=[],T=g/s,q=T*(e-t)+t;for(let b=0;b<=A;b++){const V=b/A,U=V*c+o,j=Math.sin(U),w=Math.cos(U);f.x=q*j,f.y=-T*i+E,f.z=q*w,l.push(f.x,f.y,f.z),m.set(j,x,w).normalize(),u.push(m.x,m.y,m.z),h.push(V,1-T),R.push(k++)}d.push(R)}for(let g=0;g<A;g++)for(let R=0;R<s;R++){const T=d[R][g],q=d[R+1][g],b=d[R+1][g+1],V=d[R][g+1];(t>0||R!==0)&&(a.push(T,q,V),I+=3),(e>0||R!==s-1)&&(a.push(q,b,V),I+=3)}p.addGroup(S,I,0),S+=I}function J(m){const f=k,I=new Qt,x=new Q;let g=0;const R=m===!0?t:e,T=m===!0?1:-1;for(let b=1;b<=A;b++)l.push(0,E*T,0),u.push(0,T,0),h.push(.5,.5),k++;const q=k;for(let b=0;b<=A;b++){const U=b/A*c+o,j=Math.cos(U),w=Math.sin(U);x.x=R*w,x.y=E*T,x.z=R*j,l.push(x.x,x.y,x.z),u.push(0,T,0),I.x=j*.5+.5,I.y=w*.5*T+.5,h.push(I.x,I.y),k++}for(let b=0;b<A;b++){const V=f+b,U=q+b;m===!0?a.push(U,U+1,V):a.push(U+1,U,V),g+=3}p.addGroup(S,g,m===!0?1:2),S+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ap(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sp extends ye{constructor(t=[],e=[],i=1,A=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:A};const s=[],r=[];o(A),p(i),a(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(r,2)),A===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const J=new Q,m=new Q,f=new Q;for(let I=0;I<e.length;I+=3)h(e[I+0],J),h(e[I+1],m),h(e[I+2],f),c(J,m,f,y)}function c(y,J,m,f){const I=f+1,x=[];for(let g=0;g<=I;g++){x[g]=[];const R=y.clone().lerp(m,g/I),T=J.clone().lerp(m,g/I),q=I-g;for(let b=0;b<=q;b++)b===0&&g===I?x[g][b]=R:x[g][b]=R.clone().lerp(T,b/q)}for(let g=0;g<I;g++)for(let R=0;R<2*(I-g)-1;R++){const T=Math.floor(R/2);R%2===0?(u(x[g][T+1]),u(x[g+1][T]),u(x[g][T])):(u(x[g][T+1]),u(x[g+1][T+1]),u(x[g+1][T]))}}function p(y){const J=new Q;for(let m=0;m<s.length;m+=3)J.x=s[m+0],J.y=s[m+1],J.z=s[m+2],J.normalize().multiplyScalar(y),s[m+0]=J.x,s[m+1]=J.y,s[m+2]=J.z}function a(){const y=new Q;for(let J=0;J<s.length;J+=3){y.x=s[J+0],y.y=s[J+1],y.z=s[J+2];const m=E(y)/2/Math.PI+.5,f=S(y)/Math.PI+.5;r.push(m,1-f)}k(),l()}function l(){for(let y=0;y<r.length;y+=6){const J=r[y+0],m=r[y+2],f=r[y+4],I=Math.max(J,m,f),x=Math.min(J,m,f);I>.9&&x<.1&&(J<.2&&(r[y+0]+=1),m<.2&&(r[y+2]+=1),f<.2&&(r[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function h(y,J){const m=y*3;J.x=t[m+0],J.y=t[m+1],J.z=t[m+2]}function k(){const y=new Q,J=new Q,m=new Q,f=new Q,I=new Qt,x=new Qt,g=new Qt;for(let R=0,T=0;R<s.length;R+=9,T+=6){y.set(s[R+0],s[R+1],s[R+2]),J.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),I.set(r[T+0],r[T+1]),x.set(r[T+2],r[T+3]),g.set(r[T+4],r[T+5]),f.copy(y).add(J).add(m).divideScalar(3);const q=E(f);d(I,T+0,y,q),d(x,T+2,J,q),d(g,T+4,m,q)}}function d(y,J,m,f){f<0&&y.x===1&&(r[J]=y.x-1),m.x===0&&m.z===0&&(r[J]=f/2/Math.PI+.5)}function E(y){return Math.atan2(y.z,-y.x)}function S(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sp(t.vertices,t.indices,t.radius,t.details)}}class Pk{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,A=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(A),e.push(s),A=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let A=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,c=s-1,p;for(;o<=c;)if(A=Math.floor(o+(c-o)/2),p=i[A]-r,p<0)o=A+1;else if(p>0)c=A-1;else{c=A;break}if(A=c,i[A]===r)return A/(s-1);const a=i[A],u=i[A+1]-a,h=(r-a)/u;return(A+h)/(s-1)}getTangent(t,e){let A=t-1e-4,s=t+1e-4;A<0&&(A=0),s>1&&(s=1);const r=this.getPoint(A),o=this.getPoint(s),c=e||(r.isVector2?new Qt:new Q);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new Q,A=[],s=[],r=[],o=new Q,c=new re;for(let h=0;h<=t;h++){const k=h/t;A[h]=this.getTangentAt(k,new Q)}s[0]=new Q,r[0]=new Q;let p=Number.MAX_VALUE;const a=Math.abs(A[0].x),l=Math.abs(A[0].y),u=Math.abs(A[0].z);a<=p&&(p=a,i.set(1,0,0)),l<=p&&(p=l,i.set(0,1,0)),u<=p&&i.set(0,0,1),o.crossVectors(A[0],i).normalize(),s[0].crossVectors(A[0],o),r[0].crossVectors(A[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(A[h-1],A[h]),o.length()>Number.EPSILON){o.normalize();const k=Math.acos(Ae(A[h-1].dot(A[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(o,k))}r[h].crossVectors(A[h],s[h])}if(e===!0){let h=Math.acos(Ae(s[0].dot(s[t]),-1,1));h/=t,A[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let k=1;k<=t;k++)s[k].applyMatrix4(c.makeRotationAxis(A[k],h*k)),r[k].crossVectors(A[k],s[k])}return{tangents:A,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function rp(){let n=0,t=0,e=0,i=0;function A(s,r,o,c){n=s,t=o,e=-3*s+3*r-2*o-c,i=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,p){A(r,o,p*(o-s),p*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,p,a,l){let u=(r-s)/p-(o-s)/(p+a)+(o-r)/a,h=(o-r)/a-(c-r)/(a+l)+(c-o)/l;u*=a,h*=a,A(r,o,u,h)},calc:function(s){const r=s*s,o=r*s;return n+t*s+e*r+i*o}}}const Ga=new Q,op=new rp,ap=new rp,lp=new rp;class cp extends Pk{constructor(t=[],e=!1,i="centripetal",A=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=A}getPoint(t,e=new Q){const i=e,A=this.points,s=A.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let p,a;this.closed||o>0?p=A[(o-1)%s]:(Ga.subVectors(A[0],A[1]).add(A[0]),p=Ga);const l=A[o%s],u=A[(o+1)%s];if(this.closed||o+2<s?a=A[(o+2)%s]:(Ga.subVectors(A[s-1],A[s-2]).add(A[s-1]),a=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let k=Math.pow(p.distanceToSquared(l),h),d=Math.pow(l.distanceToSquared(u),h),E=Math.pow(u.distanceToSquared(a),h);d<1e-4&&(d=1),k<1e-4&&(k=d),E<1e-4&&(E=d),op.initNonuniformCatmullRom(p.x,l.x,u.x,a.x,k,d,E),ap.initNonuniformCatmullRom(p.y,l.y,u.y,a.y,k,d,E),lp.initNonuniformCatmullRom(p.z,l.z,u.z,a.z,k,d,E)}else this.curveType==="catmullrom"&&(op.initCatmullRom(p.x,l.x,u.x,a.x,this.tension),ap.initCatmullRom(p.y,l.y,u.y,a.y,this.tension),lp.initCatmullRom(p.z,l.z,u.z,a.z,this.tension));return i.set(op.calc(c),ap.calc(c),lp.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const A=t.points[e];this.points.push(A.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const A=this.points[e];t.points.push(A.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const A=t.points[e];this.points.push(new Q().fromArray(A))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lk(n,t,e=2){const i=t&&t.length,A=i?t[0]*e:n.length;let s=Wh(n,0,A,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,c,p;if(i&&(s=Fk(n,t,s,e)),n.length>80*e){o=1/0,c=1/0;let a=-1/0,l=-1/0;for(let u=e;u<A;u+=e){const h=n[u],k=n[u+1];h<o&&(o=h),k<c&&(c=k),h>a&&(a=h),k>l&&(l=k)}p=Math.max(a-o,l-c),p=p!==0?32767/p:0}return po(s,r,e,o,c,p,0),r}function Wh(n,t,e,i,A){let s;if(A===s0(n,t,e,i)>0)for(let r=t;r<e;r+=i)s=wh(r/i|0,n[r],n[r+1],s);else for(let r=e-i;r>=t;r-=i)s=wh(r/i|0,n[r],n[r+1],s);return s&&sr(s,s.next)&&(So(s),s=s.next),s}function ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(sr(e,e.next)||je(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function po(n,t,e,i,A,s,r){if(!n)return;!r&&s&&$k(n,i,A,s);let o=n;for(;n.prev!==n.next;){const c=n.prev,p=n.next;if(s?vk(n,i,A,s):Bk(n)){t.push(c.i,n.i,p.i),So(n),n=p.next,o=p.next;continue}if(n=p,n===o){r?r===1?(n=Hk(ps(n),t),po(n,t,e,i,A,s,2)):r===2&&Yk(n,t,e,i,A,s):po(ps(n),t,e,i,A,s,1);break}}}function Bk(n){const t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;const A=t.x,s=e.x,r=i.x,o=t.y,c=e.y,p=i.y,a=Math.min(A,s,r),l=Math.min(o,c,p),u=Math.max(A,s,r),h=Math.max(o,c,p);let k=i.next;for(;k!==t;){if(k.x>=a&&k.x<=u&&k.y>=l&&k.y<=h&&uo(A,o,s,c,r,p,k.x,k.y)&&je(k.prev,k,k.next)>=0)return!1;k=k.next}return!0}function vk(n,t,e,i){const A=n.prev,s=n,r=n.next;if(je(A,s,r)>=0)return!1;const o=A.x,c=s.x,p=r.x,a=A.y,l=s.y,u=r.y,h=Math.min(o,c,p),k=Math.min(a,l,u),d=Math.max(o,c,p),E=Math.max(a,l,u),S=pp(h,k,t,e,i),y=pp(d,E,t,e,i);let J=n.prevZ,m=n.nextZ;for(;J&&J.z>=S&&m&&m.z<=y;){if(J.x>=h&&J.x<=d&&J.y>=k&&J.y<=E&&J!==A&&J!==r&&uo(o,a,c,l,p,u,J.x,J.y)&&je(J.prev,J,J.next)>=0||(J=J.prevZ,m.x>=h&&m.x<=d&&m.y>=k&&m.y<=E&&m!==A&&m!==r&&uo(o,a,c,l,p,u,m.x,m.y)&&je(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;J&&J.z>=S;){if(J.x>=h&&J.x<=d&&J.y>=k&&J.y<=E&&J!==A&&J!==r&&uo(o,a,c,l,p,u,J.x,J.y)&&je(J.prev,J,J.next)>=0)return!1;J=J.prevZ}for(;m&&m.z<=y;){if(m.x>=h&&m.x<=d&&m.y>=k&&m.y<=E&&m!==A&&m!==r&&uo(o,a,c,l,p,u,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Hk(n,t){let e=n;do{const i=e.prev,A=e.next.next;!sr(i,A)&&Kh(i,e,e.next,A)&&ho(i,A)&&ho(A,i)&&(t.push(i.i,e.i,A.i),So(e),So(e.next),e=n=A),e=e.next}while(e!==n);return ps(e)}function Yk(n,t,e,i,A,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&n0(r,o)){let c=Oh(r,o);r=ps(r,r.next),c=ps(c,c.next),po(r,t,e,i,A,s,0),po(c,t,e,i,A,s,0);return}o=o.next}r=r.next}while(r!==n)}function Fk(n,t,e,i){const A=[];for(let s=0,r=t.length;s<r;s++){const o=t[s]*i,c=s<r-1?t[s+1]*i:n.length,p=Wh(n,o,c,i,!1);p===p.next&&(p.steiner=!0),A.push(e0(p))}A.sort(Dk);for(let s=0;s<A.length;s++)e=zk(A[s],e);return e}function Dk(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),A=(t.next.y-t.y)/(t.next.x-t.x);e=i-A}return e}function zk(n,t){const e=Xk(n,t);if(!e)return t;const i=Oh(e,n);return ps(i,i.next),ps(e,e.next)}function Xk(n,t){let e=t;const i=n.x,A=n.y;let s=-1/0,r;if(sr(n,e))return e;do{if(sr(n,e.next))return e.next;if(A<=e.y&&A>=e.next.y&&e.next.y!==e.y){const l=e.x+(A-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=i&&l>s&&(s=l,r=e.x<e.next.x?e:e.next,l===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,c=r.x,p=r.y;let a=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Gh(A<p?i:s,A,c,p,A<p?s:i,A,e.x,e.y)){const l=Math.abs(A-e.y)/(i-e.x);ho(e,n)&&(l<a||l===a&&(e.x>r.x||e.x===r.x&&_k(r,e)))&&(r=e,a=l)}e=e.next}while(e!==o);return r}function _k(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function $k(n,t,e,i){let A=n;do A.z===0&&(A.z=pp(A.x,A.y,t,e,i)),A.prevZ=A.prev,A.nextZ=A.next,A=A.next;while(A!==n);A.prevZ.nextZ=null,A.prevZ=null,t0(A)}function t0(n){let t,e=1;do{let i=n,A;n=null;let s=null;for(t=0;i;){t++;let r=i,o=0;for(let p=0;p<e&&(o++,r=r.nextZ,!!r);p++);let c=e;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||i.z<=r.z)?(A=i,i=i.nextZ,o--):(A=r,r=r.nextZ,c--),s?s.nextZ=A:n=A,A.prevZ=s,s=A;i=r}s.nextZ=null,e*=2}while(t>1);return n}function pp(n,t,e,i,A){return n=(n-e)*A|0,t=(t-i)*A|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function e0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gh(n,t,e,i,A,s,r,o){return(A-r)*(t-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(A-r)*(i-o)}function uo(n,t,e,i,A,s,r,o){return!(n===r&&t===o)&&Gh(n,t,e,i,A,s,r,o)}function n0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!i0(n,t)&&(ho(n,t)&&ho(t,n)&&A0(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||sr(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function sr(n,t){return n.x===t.x&&n.y===t.y}function Kh(n,t,e,i){const A=Oa(je(n,t,e)),s=Oa(je(n,t,i)),r=Oa(je(e,i,n)),o=Oa(je(e,i,t));return!!(A!==s&&r!==o||A===0&&Ka(n,e,t)||s===0&&Ka(n,i,t)||r===0&&Ka(e,n,i)||o===0&&Ka(e,t,i))}function Ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oa(n){return n>0?1:n<0?-1:0}function i0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ho(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function A0(n,t){let e=n,i=!1;const A=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&A<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Oh(n,t){const e=up(n.i,n.x,n.y),i=up(t.i,t.x,t.y),A=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=A,A.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function wh(n,t,e,i){const A=up(n,t,e);return i?(A.next=i.next,A.prev=i,i.next.prev=A,i.next=A):(A.prev=A,A.next=A),A}function So(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function up(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s0(n,t,e,i){let A=0;for(let s=t,r=e-i;s<e;s+=i)A+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return A}class r0{static triangulate(t,e,i=2){return Lk(t,e,i)}}class hp{static area(t){const e=t.length;let i=0;for(let A=e-1,s=0;s<e;A=s++)i+=t[A].x*t[s].y-t[s].x*t[A].y;return i*.5}static isClockWise(t){return hp.area(t)<0}static triangulateShape(t,e){const i=[],A=[],s=[];Zh(t),Qh(i,t);let r=t.length;e.forEach(Zh);for(let c=0;c<e.length;c++)A.push(r),r+=e[c].length,Qh(i,e[c]);const o=r0.triangulate(i,A);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function Zh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class wa extends sp{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],A=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,A,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wa(t.radius,t.detail)}}class rr extends ye{constructor(t=1,e=1,i=1,A=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:A};const s=t/2,r=e/2,o=Math.floor(i),c=Math.floor(A),p=o+1,a=c+1,l=t/o,u=e/c,h=[],k=[],d=[],E=[];for(let S=0;S<a;S++){const y=S*u-r;for(let J=0;J<p;J++){const m=J*l-s;k.push(m,-y,0),d.push(0,0,1),E.push(J/o),E.push(1-S/c)}}for(let S=0;S<c;S++)for(let y=0;y<o;y++){const J=y+p*S,m=y+p*(S+1),f=y+1+p*(S+1),I=y+1+p*S;h.push(J,m,I),h.push(m,f,I)}this.setIndex(h),this.setAttribute("position",new $t(k,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.widthSegments,t.heightSegments)}}class jA extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class o0 extends as{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class a0 extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l0 extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sp={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class c0{constructor(t,e,i){const A=this;let s=!1,r=0,o=0,c;const p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(a){o++,s===!1&&A.onStart!==void 0&&A.onStart(a,r,o),s=!0},this.itemEnd=function(a){r++,A.onProgress!==void 0&&A.onProgress(a,r,o),r===o&&(s=!1,A.onLoad!==void 0&&A.onLoad())},this.itemError=function(a){A.onError!==void 0&&A.onError(a)},this.resolveURL=function(a){return c?c(a):a},this.setURLModifier=function(a){return c=a,this},this.addHandler=function(a,l){return p.push(a,l),this},this.removeHandler=function(a){const l=p.indexOf(a);return l!==-1&&p.splice(l,2),this},this.getHandler=function(a){for(let l=0,u=p.length;l<u;l+=2){const h=p[l],k=p[l+1];if(h.global&&(h.lastIndex=0),h.test(a))return k}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const p0=new c0;class dp{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(A,s){i.load(t,A,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}dp.DEFAULT_MATERIAL_NAME="__DEFAULT";const or=new WeakMap;class u0 extends dp{constructor(t){super(t)}load(t,e,i,A){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Sp.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let l=or.get(r);l===void 0&&(l=[],or.set(r,l)),l.push({onLoad:e,onError:A})}return r}const o=eo("img");function c(){a(),e&&e(this);const l=or.get(this)||[];for(let u=0;u<l.length;u++){const h=l[u];h.onLoad&&h.onLoad(this)}or.delete(this),s.manager.itemEnd(t)}function p(l){a(),A&&A(l),Sp.remove(`image:${t}`);const u=or.get(this)||[];for(let h=0;h<u.length;h++){const k=u[h];k.onError&&k.onError(l)}or.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function a(){o.removeEventListener("load",c,!1),o.removeEventListener("error",p,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",p,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class h0 extends dp{constructor(t){super(t)}load(t,e,i,A){const s=new pn,r=new u0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,A),s}}class Nh extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class S0 extends Nh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kp=new re,Ph=new Q,Lh=new Q;class d0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=ji,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),kp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ko extends Th{constructor(t=-1,e=1,i=1,A=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=A,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,A,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,A=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=A+e,c=A-e;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=p*this.view.offsetX,r=s+p*this.view.width,o-=a*this.view.offsetY,c=o-a*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class k0 extends d0{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class E0 extends Nh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new k0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bh extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class J0 extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class vh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class m0 extends As{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Hh(n,t,e,i){const A=y0(i);switch(e){case Fu:return n*t;case Dl:return n*t/A.components*A.byteLength;case zl:return n*t/A.components*A.byteLength;case Xl:return n*t*2/A.components*A.byteLength;case _l:return n*t*2/A.components*A.byteLength;case Du:return n*t*3/A.components*A.byteLength;case Jn:return n*t*4/A.components*A.byteLength;case $l:return n*t*4/A.components*A.byteLength;case aa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fc:case Ic:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xc:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(n){switch(n){case ji:case Bu:return{byteLength:1,components:1};case Fr:case vu:case Wi:return{byteLength:2,components:1};case Yl:case Fl:return{byteLength:2,components:4};case RA:case Hl:case $n:return{byteLength:4,components:1};case Hu:case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yh(){let n=null,t=!1,e=null,i=null;function A(s,r){e(s,r),i=n.requestAnimationFrame(A)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(A),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function f0(n){const t=new WeakMap;function e(o,c){const p=o.array,a=o.usage,l=p.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,p,a),o.onUploadCallback();let h;if(p instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)h=n.HALF_FLOAT;else if(p instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)h=n.SHORT;else if(p instanceof Uint32Array)h=n.UNSIGNED_INT;else if(p instanceof Int32Array)h=n.INT;else if(p instanceof Int8Array)h=n.BYTE;else if(p instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:u,type:h,bytesPerElement:p.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,c,p){const a=c.array,l=c.updateRanges;if(n.bindBuffer(p,o),l.length===0)n.bufferSubData(p,0,a);else{l.sort((h,k)=>h.start-k.start);let u=0;for(let h=1;h<l.length;h++){const k=l[u],d=l[h];d.start<=k.start+k.count+1?k.count=Math.max(k.count,d.start+d.count-k.start):(++u,l[u]=d)}l.length=u+1;for(let h=0,k=l.length;h<k;h++){const d=l[h];n.bufferSubData(p,d.start*a.BYTES_PER_ELEMENT,a,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function A(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const a=t.get(o);(!a||a.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const p=t.get(o);if(p===void 0)t.set(o,e(o,c));else if(p.version<o.version){if(p.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,o,c),p.version=o.version}}return{get:A,remove:s,update:r}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tE=`#ifdef USE_ENVMAP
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
#endif`,eE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nE=`#ifdef USE_ENVMAP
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
#endif`,iE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AE=`#ifdef USE_ENVMAP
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
#endif`,sE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lE=`#ifdef USE_GRADIENTMAP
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
}`,cE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hE=`uniform bool receiveShadow;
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
#endif`,SE=`#ifdef USE_ENVMAP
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
#endif`,dE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mE=`PhysicalMaterial material;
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
#endif`,yE=`struct PhysicalMaterial {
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
}`,fE=`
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
#endif`,IE=`#if defined( RE_IndirectDiffuse )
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
#endif`,RE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ME=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CE=`#if defined( USE_POINTS_UV )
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
#endif`,UE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`#ifdef USE_MORPHTARGETS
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
#endif`,wE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,BE=`#ifdef USE_NORMALMAP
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
#endif`,vE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_E=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$E=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tJ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eJ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nJ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sJ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rJ=`float getShadowMask() {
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
}`,oJ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aJ=`#ifdef USE_SKINNING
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
#endif`,lJ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cJ=`#ifdef USE_SKINNING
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
#endif`,pJ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uJ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hJ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SJ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dJ=`#ifdef USE_TRANSMISSION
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
#endif`,kJ=`#ifdef USE_TRANSMISSION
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
#endif`,EJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yJ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const se={alphahash_fragment:I0,alphahash_pars_fragment:R0,alphamap_fragment:x0,alphamap_pars_fragment:T0,alphatest_fragment:g0,alphatest_pars_fragment:M0,aomap_fragment:q0,aomap_pars_fragment:b0,batching_pars_vertex:V0,batching_vertex:C0,begin_vertex:U0,beginnormal_vertex:j0,bsdfs:W0,iridescence_fragment:G0,bumpmap_pars_fragment:K0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:Q0,color_fragment:N0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:B0,common:v0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:F0,displacementmap_vertex:D0,emissivemap_fragment:z0,emissivemap_pars_fragment:X0,colorspace_fragment:_0,colorspace_pars_fragment:$0,envmap_fragment:tE,envmap_common_pars_fragment:eE,envmap_pars_fragment:nE,envmap_pars_vertex:iE,envmap_physical_pars_fragment:SE,envmap_vertex:AE,fog_vertex:sE,fog_pars_vertex:rE,fog_fragment:oE,fog_pars_fragment:aE,gradientmap_pars_fragment:lE,lightmap_pars_fragment:cE,lights_lambert_fragment:pE,lights_lambert_pars_fragment:uE,lights_pars_begin:hE,lights_toon_fragment:dE,lights_toon_pars_fragment:kE,lights_phong_fragment:EE,lights_phong_pars_fragment:JE,lights_physical_fragment:mE,lights_physical_pars_fragment:yE,lights_fragment_begin:fE,lights_fragment_maps:IE,lights_fragment_end:RE,logdepthbuf_fragment:xE,logdepthbuf_pars_fragment:TE,logdepthbuf_pars_vertex:gE,logdepthbuf_vertex:ME,map_fragment:qE,map_pars_fragment:bE,map_particle_fragment:VE,map_particle_pars_fragment:CE,metalnessmap_fragment:UE,metalnessmap_pars_fragment:jE,morphinstance_vertex:WE,morphcolor_vertex:GE,morphnormal_vertex:KE,morphtarget_pars_vertex:OE,morphtarget_vertex:wE,normal_fragment_begin:ZE,normal_fragment_maps:QE,normal_pars_fragment:NE,normal_pars_vertex:PE,normal_vertex:LE,normalmap_pars_fragment:BE,clearcoat_normal_fragment_begin:vE,clearcoat_normal_fragment_maps:HE,clearcoat_pars_fragment:YE,iridescence_pars_fragment:FE,opaque_fragment:DE,packing:zE,premultiplied_alpha_fragment:XE,project_vertex:_E,dithering_fragment:$E,dithering_pars_fragment:tJ,roughnessmap_fragment:eJ,roughnessmap_pars_fragment:nJ,shadowmap_pars_fragment:iJ,shadowmap_pars_vertex:AJ,shadowmap_vertex:sJ,shadowmask_pars_fragment:rJ,skinbase_vertex:oJ,skinning_pars_vertex:aJ,skinning_vertex:lJ,skinnormal_vertex:cJ,specularmap_fragment:pJ,specularmap_pars_fragment:uJ,tonemapping_fragment:hJ,tonemapping_pars_fragment:SJ,transmission_fragment:dJ,transmission_pars_fragment:kJ,uv_pars_fragment:EJ,uv_pars_vertex:JJ,uv_vertex:mJ,worldpos_vertex:yJ,background_vert:`varying vec2 vUv;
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
}`},Rt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:qn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new wt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:qn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:qn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:qn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new wt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:qn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:qn([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:qn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:qn([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:qn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:qn([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:qn([Rt.common,Rt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:qn([Rt.lights,Rt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Za={r:0,b:0,g:0},us=new ti,fJ=new re;function IJ(n,t,e,i,A,s,r){const o=new wt(0);let c=s===!0?0:1,p,a,l=null,u=0,h=null;function k(J){let m=J.isScene===!0?J.background:null;return m&&m.isTexture&&(m=(J.backgroundBlurriness>0?e:t).get(m)),m}function d(J){let m=!1;const f=k(J);f===null?S(o,c):f&&f.isColor&&(S(f,1),m=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(J,m){const f=k(m);f&&(f.isCubeTexture||f.mapping===ra)?(a===void 0&&(a=new fe(new $s(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:tr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(I,x,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),A.update(a)),us.copy(m.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),a.material.uniforms.envMap.value=f,a.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(fJ.makeRotationFromEuler(us)),a.material.toneMapped=ue.getTransfer(f.colorSpace)!==me,(l!==f||u!==f.version||h!==n.toneMapping)&&(a.material.needsUpdate=!0,l=f,u=f.version,h=n.toneMapping),a.layers.enableAll(),J.unshift(a,a.geometry,a.material,0,0,null)):f&&f.isTexture&&(p===void 0&&(p=new fe(new rr(2,2),new Ue({name:"BackgroundMaterial",uniforms:tr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),A.update(p)),p.material.uniforms.t2D.value=f,p.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,p.material.toneMapped=ue.getTransfer(f.colorSpace)!==me,f.matrixAutoUpdate===!0&&f.updateMatrix(),p.material.uniforms.uvTransform.value.copy(f.matrix),(l!==f||u!==f.version||h!==n.toneMapping)&&(p.material.needsUpdate=!0,l=f,u=f.version,h=n.toneMapping),p.layers.enableAll(),J.unshift(p,p.geometry,p.material,0,0,null))}function S(J,m){J.getRGB(Za,xh(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,m,r)}function y(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return o},setClearColor:function(J,m=1){o.set(J),c=m,S(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(J){c=J,S(o,c)},render:d,addToRenderList:E,dispose:y}}function RJ(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},A=u(null);let s=A,r=!1;function o(T,q,b,V,U){let j=!1;const w=l(V,b,q);s!==w&&(s=w,p(s.object)),j=h(T,V,b,U),j&&k(T,V,b,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,m(T,q,b,V),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function p(T){return n.bindVertexArray(T)}function a(T){return n.deleteVertexArray(T)}function l(T,q,b){const V=b.wireframe===!0;let U=i[T.id];U===void 0&&(U={},i[T.id]=U);let j=U[q.id];j===void 0&&(j={},U[q.id]=j);let w=j[V];return w===void 0&&(w=u(c()),j[V]=w),w}function u(T){const q=[],b=[],V=[];for(let U=0;U<e;U++)q[U]=0,b[U]=0,V[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:b,attributeDivisors:V,object:T,attributes:{},index:null}}function h(T,q,b,V){const U=s.attributes,j=q.attributes;let w=0;const Z=b.getAttributes();for(const O in Z)if(Z[O].location>=0){const z=U[O];let et=j[O];if(et===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(et=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(et=T.instanceColor)),z===void 0||z.attribute!==et||et&&z.data!==et.data)return!0;w++}return s.attributesNum!==w||s.index!==V}function k(T,q,b,V){const U={},j=q.attributes;let w=0;const Z=b.getAttributes();for(const O in Z)if(Z[O].location>=0){let z=j[O];z===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const et={};et.attribute=z,z&&z.data&&(et.data=z.data),U[O]=et,w++}s.attributes=U,s.attributesNum=w,s.index=V}function d(){const T=s.newAttributes;for(let q=0,b=T.length;q<b;q++)T[q]=0}function E(T){S(T,0)}function S(T,q){const b=s.newAttributes,V=s.enabledAttributes,U=s.attributeDivisors;b[T]=1,V[T]===0&&(n.enableVertexAttribArray(T),V[T]=1),U[T]!==q&&(n.vertexAttribDivisor(T,q),U[T]=q)}function y(){const T=s.newAttributes,q=s.enabledAttributes;for(let b=0,V=q.length;b<V;b++)q[b]!==T[b]&&(n.disableVertexAttribArray(b),q[b]=0)}function J(T,q,b,V,U,j,w){w===!0?n.vertexAttribIPointer(T,q,b,U,j):n.vertexAttribPointer(T,q,b,V,U,j)}function m(T,q,b,V){d();const U=V.attributes,j=b.getAttributes(),w=q.defaultAttributeValues;for(const Z in j){const O=j[Z];if(O.location>=0){let P=U[Z];if(P===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(P=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(P=T.instanceColor)),P!==void 0){const z=P.normalized,et=P.itemSize,it=t.get(P);if(it===void 0)continue;const mt=it.buffer,ct=it.type,ft=it.bytesPerElement,H=ct===n.INT||ct===n.UNSIGNED_INT||P.gpuType===Hl;if(P.isInterleavedBufferAttribute){const Y=P.data,at=Y.stride,xt=P.offset;if(Y.isInstancedInterleavedBuffer){for(let F=0;F<O.locationSize;F++)S(O.location+F,Y.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let F=0;F<O.locationSize;F++)E(O.location+F);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let F=0;F<O.locationSize;F++)J(O.location+F,et/O.locationSize,ct,z,at*ft,(xt+et/O.locationSize*F)*ft,H)}else{if(P.isInstancedBufferAttribute){for(let Y=0;Y<O.locationSize;Y++)S(O.location+Y,P.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Y=0;Y<O.locationSize;Y++)E(O.location+Y);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Y=0;Y<O.locationSize;Y++)J(O.location+Y,et/O.locationSize,ct,z,et*ft,et/O.locationSize*Y*ft,H)}}else if(w!==void 0){const z=w[Z];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(O.location,z);break;case 3:n.vertexAttrib3fv(O.location,z);break;case 4:n.vertexAttrib4fv(O.location,z);break;default:n.vertexAttrib1fv(O.location,z)}}}}y()}function f(){g();for(const T in i){const q=i[T];for(const b in q){const V=q[b];for(const U in V)a(V[U].object),delete V[U];delete q[b]}delete i[T]}}function I(T){if(i[T.id]===void 0)return;const q=i[T.id];for(const b in q){const V=q[b];for(const U in V)a(V[U].object),delete V[U];delete q[b]}delete i[T.id]}function x(T){for(const q in i){const b=i[q];if(b[T.id]===void 0)continue;const V=b[T.id];for(const U in V)a(V[U].object),delete V[U];delete b[T.id]}}function g(){R(),r=!0,s!==A&&(s=A,p(s.object))}function R(){A.geometry=null,A.program=null,A.wireframe=!1}return{setup:o,reset:g,resetDefaultState:R,dispose:f,releaseStatesOfGeometry:I,releaseStatesOfProgram:x,initAttributes:d,enableAttribute:E,disableUnusedAttributes:y}}function xJ(n,t,e){let i;function A(p){i=p}function s(p,a){n.drawArrays(i,p,a),e.update(a,i,1)}function r(p,a,l){l!==0&&(n.drawArraysInstanced(i,p,a,l),e.update(a,i,l))}function o(p,a,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,a,0,l);let h=0;for(let k=0;k<l;k++)h+=a[k];e.update(h,i,1)}function c(p,a,l,u){if(l===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let k=0;k<p.length;k++)r(p[k],a[k],u[k]);else{h.multiDrawArraysInstancedWEBGL(i,p,0,a,0,u,0,l);let k=0;for(let d=0;d<l;d++)k+=a[d]*u[d];e.update(k,i,1)}}this.setMode=A,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function TJ(n,t,e,i){let A;function s(){if(A!==void 0)return A;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");A=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else A=0;return A}function r(x){return!(x!==Jn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const g=x===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ji&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==$n&&!g)}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=e.precision!==void 0?e.precision:"highp";const a=c(p);a!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",a,"instead."),p=a);const l=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),k=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),E=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),J=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),f=k>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:p,logarithmicDepthBuffer:l,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:k,maxTextureSize:d,maxCubemapSize:E,maxAttributes:S,maxVertexUniforms:y,maxVaryings:J,maxFragmentUniforms:m,vertexTextures:f,maxSamples:I}}function gJ(n){const t=this;let e=null,i=0,A=!1,s=!1;const r=new rA,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const h=l.length!==0||u||i!==0||A;return A=u,i=l.length,h},this.beginShadows=function(){s=!0,a(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,u){e=a(l,u,0)},this.setState=function(l,u,h){const k=l.clippingPlanes,d=l.clipIntersection,E=l.clipShadows,S=n.get(l);if(!A||k===null||k.length===0||s&&!E)s?a(null):p();else{const y=s?0:i,J=y*4;let m=S.clippingState||null;c.value=m,m=a(k,u,J,h);for(let f=0;f!==J;++f)m[f]=e[f];S.clippingState=m,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=y}};function p(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function a(l,u,h,k){const d=l!==null?l.length:0;let E=null;if(d!==0){if(E=c.value,k!==!0||E===null){const S=h+d*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(E===null||E.length<S)&&(E=new Float32Array(S));for(let J=0,m=h;J!==d;++J,m+=4)r.copy(l[J]).applyMatrix4(y,o),r.normal.toArray(E,m),E[m+3]=r.constant}c.value=E,c.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,E}}function MJ(n){let t=new WeakMap;function e(r,o){return o===sa?r.mapping=Zs:o===Ll&&(r.mapping=Qs),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===sa||o===Ll)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const p=new Uk(c.height);return p.fromEquirectangularTexture(n,r),t.set(r,p),r.addEventListener("dispose",A),e(p.texture,r.mapping)}else return null}}return r}function A(r){const o=r.target;o.removeEventListener("dispose",A);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const ar=4,Fh=[.125,.215,.35,.446,.526,.582],hs=20,Ep=new ko,Dh=new wt;let Jp=null,mp=0,yp=0,fp=!1;const Ss=(1+Math.sqrt(5))/2,lr=1/Ss,zh=[new Q(-Ss,lr,0),new Q(Ss,lr,0),new Q(-lr,0,Ss),new Q(lr,0,Ss),new Q(0,Ss,-lr),new Q(0,Ss,lr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],qJ=new Q;class Xh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,A=100,s={}){const{size:r=256,position:o=qJ}=s;Jp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),yp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,A,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jp,mp,yp),this._renderer.xr.enabled=fp,t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),yp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Wi,format:Jn,colorSpace:is,depthBuffer:!1},A=_h(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bJ(s)),this._blurMaterial=VJ(s,t,e)}return A}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Ep)}_sceneToCubeUV(t,e,i,A,s){const c=new vn(90,1,e,i),p=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(Dh),l.toneMapping=fA,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(A),l.clearDepth(),l.setRenderTarget(null));const d=new Jh({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),E=new fe(new $s,d);let S=!1;const y=t.background;y?y.isColor&&(d.color.copy(y),t.background=null,S=!0):(d.color.copy(Dh),S=!0);for(let J=0;J<6;J++){const m=J%3;m===0?(c.up.set(0,p[J],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+a[J],s.y,s.z)):m===1?(c.up.set(0,0,p[J]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+a[J],s.z)):(c.up.set(0,p[J],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+a[J]));const f=this._cubeSize;Qa(A,m*f,J>2?f:0,f,f),l.setRenderTarget(A),S&&l.render(E,c),l.render(t,c)}E.geometry.dispose(),E.material.dispose(),l.toneMapping=h,l.autoClear=u,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,A=t.mapping===Zs||t.mapping===Qs;A?(this._cubemapMaterial===null&&(this._cubemapMaterial=tS()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const s=A?this._cubemapMaterial:this._equirectMaterial,r=new fe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Qa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Ep)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const A=this._lodPlanes.length;for(let s=1;s<A;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zh[(A-s-1)%zh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,A,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,A,"latitudinal",s),this._halfBlur(r,t,i,i,A,"longitudinal",s)}_halfBlur(t,e,i,A,s,r,o){const c=this._renderer,p=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const a=3,l=new fe(this._lodPlanes[A],p),u=p.uniforms,h=this._sizeLods[i]-1,k=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*hs-1),d=s/k,E=isFinite(s)?1+Math.floor(a*d):hs;E>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${hs}`);const S=[];let y=0;for(let x=0;x<hs;++x){const g=x/d,R=Math.exp(-g*g/2);S.push(R),x===0?y+=R:x<E&&(y+=2*R)}for(let x=0;x<S.length;x++)S[x]=S[x]/y;u.envMap.value=t.texture,u.samples.value=E,u.weights.value=S,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:J}=this;u.dTheta.value=k,u.mipInt.value=J-i;const m=this._sizeLods[A],f=3*m*(A>J-ar?A-J+ar:0),I=4*(this._cubeSize-m);Qa(e,f,I,3*m,2*m),c.setRenderTarget(e),c.render(l,Ep)}}function bJ(n){const t=[],e=[],i=[];let A=n;const s=n-ar+1+Fh.length;for(let r=0;r<s;r++){const o=Math.pow(2,A);e.push(o);let c=1/o;r>n-ar?c=Fh[r-n+ar-1]:r===0&&(c=0),i.push(c);const p=1/(o-2),a=-p,l=1+p,u=[a,a,l,a,l,l,a,a,l,l,a,l],h=6,k=6,d=3,E=2,S=1,y=new Float32Array(d*k*h),J=new Float32Array(E*k*h),m=new Float32Array(S*k*h);for(let I=0;I<h;I++){const x=I%3*2/3-1,g=I>2?0:-1,R=[x,g,0,x+2/3,g,0,x+2/3,g+1,0,x,g,0,x+2/3,g+1,0,x,g+1,0];y.set(R,d*k*I),J.set(u,E*k*I);const T=[I,I,I,I,I,I];m.set(T,S*k*I)}const f=new ye;f.setAttribute("position",new Xe(y,d)),f.setAttribute("uv",new Xe(J,E)),f.setAttribute("faceIndex",new Xe(m,S)),t.push(f),A>ar&&A--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _h(n,t,e){const i=new Ei(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qa(n,t,e,i,A){n.viewport.set(t,e,i,A),n.scissor.set(t,e,i,A)}function VJ(n,t,e){const i=new Float32Array(hs),A=new Q(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:A}},vertexShader:Ip(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function $h(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ip(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function tS(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ip(){return`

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
	`}function CJ(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,p=c===sa||c===Ll,a=c===Zs||c===Qs;if(p||a){let l=t.get(o);const u=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xh(n)),l=p?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{const h=o.image;return p&&h&&h.height>0||a&&h&&A(h)?(e===null&&(e=new Xh(n)),l=p?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function A(o){let c=0;const p=6;for(let a=0;a<p;a++)o[a]!==void 0&&c++;return c===p}function s(o){const c=o.target;c.removeEventListener("dispose",s);const p=t.get(c);p!==void 0&&(t.delete(c),p.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function UJ(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let A;switch(i){case"WEBGL_depth_texture":A=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":A=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":A=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":A=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:A=n.getExtension(i)}return t[i]=A,A}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const A=e(i);return A===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),A}}}function jJ(n,t,e,i){const A={},s=new WeakMap;function r(l){const u=l.target;u.index!==null&&t.remove(u.index);for(const k in u.attributes)t.remove(u.attributes[k]);u.removeEventListener("dispose",r),delete A[u.id];const h=s.get(u);h&&(t.remove(h),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(l,u){return A[u.id]===!0||(u.addEventListener("dispose",r),A[u.id]=!0,e.memory.geometries++),u}function c(l){const u=l.attributes;for(const h in u)t.update(u[h],n.ARRAY_BUFFER)}function p(l){const u=[],h=l.index,k=l.attributes.position;let d=0;if(h!==null){const y=h.array;d=h.version;for(let J=0,m=y.length;J<m;J+=3){const f=y[J+0],I=y[J+1],x=y[J+2];u.push(f,I,I,x,x,f)}}else if(k!==void 0){const y=k.array;d=k.version;for(let J=0,m=y.length/3-1;J<m;J+=3){const f=J+0,I=J+1,x=J+2;u.push(f,I,I,x,x,f)}}else return;const E=new(nh(u)?yh:mh)(u,1);E.version=d;const S=s.get(l);S&&t.remove(S),s.set(l,E)}function a(l){const u=s.get(l);if(u){const h=l.index;h!==null&&u.version<h.version&&p(l)}else p(l);return s.get(l)}return{get:o,update:c,getWireframeAttribute:a}}function WJ(n,t,e){let i;function A(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function c(u,h){n.drawElements(i,h,s,u*r),e.update(h,i,1)}function p(u,h,k){k!==0&&(n.drawElementsInstanced(i,h,s,u*r,k),e.update(h,i,k))}function a(u,h,k){if(k===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,k);let E=0;for(let S=0;S<k;S++)E+=h[S];e.update(E,i,1)}function l(u,h,k,d){if(k===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let S=0;S<u.length;S++)p(u[S]/r,h[S],d[S]);else{E.multiDrawElementsInstancedWEBGL(i,h,0,s,u,0,d,0,k);let S=0;for(let y=0;y<k;y++)S+=h[y]*d[y];e.update(S,i,1)}}this.setMode=A,this.setIndex=o,this.render=c,this.renderInstances=p,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function GJ(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function A(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:A,update:i}}function KJ(n,t,e){const i=new WeakMap,A=new de;function s(r,o,c){const p=r.morphTargetInfluences,a=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=a!==void 0?a.length:0;let u=i.get(o);if(u===void 0||u.count!==l){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const h=o.morphAttributes.position!==void 0,k=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let J=0;h===!0&&(J=1),k===!0&&(J=2),d===!0&&(J=3);let m=o.attributes.position.count*J,f=1;m>t.maxTextureSize&&(f=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);const I=new Float32Array(m*f*4*l),x=new rh(I,m,f,l);x.type=$n,x.needsUpdate=!0;const g=J*4;for(let T=0;T<l;T++){const q=E[T],b=S[T],V=y[T],U=m*f*4*T;for(let j=0;j<q.count;j++){const w=j*g;h===!0&&(A.fromBufferAttribute(q,j),I[U+w+0]=A.x,I[U+w+1]=A.y,I[U+w+2]=A.z,I[U+w+3]=0),k===!0&&(A.fromBufferAttribute(b,j),I[U+w+4]=A.x,I[U+w+5]=A.y,I[U+w+6]=A.z,I[U+w+7]=0),d===!0&&(A.fromBufferAttribute(V,j),I[U+w+8]=A.x,I[U+w+9]=A.y,I[U+w+10]=A.z,I[U+w+11]=V.itemSize===4?A.w:1)}}u={count:l,texture:x,size:new Qt(m,f)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let h=0;for(let d=0;d<p.length;d++)h+=p[d];const k=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",k),c.getUniforms().setValue(n,"morphTargetInfluences",p)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function OJ(n,t,e,i){let A=new WeakMap;function s(c){const p=i.render.frame,a=c.geometry,l=t.get(c,a);if(A.get(l)!==p&&(t.update(l),A.set(l,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),A.get(c)!==p&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),A.set(c,p))),c.isSkinnedMesh){const u=c.skeleton;A.get(u)!==p&&(u.update(),A.set(u,p))}return l}function r(){A=new WeakMap}function o(c){const p=c.target;p.removeEventListener("dispose",o),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:s,dispose:r}}const eS=new pn,nS=new ip(1,1),iS=new rh,AS=new oh,sS=new qh,rS=[],oS=[],aS=new Float32Array(16),lS=new Float32Array(9),cS=new Float32Array(4);function cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const A=t*e;let s=rS[A];if(s===void 0&&(s=new Float32Array(A),rS[A]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function _e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=oS[t];e===void 0&&(e=new Int32Array(t),oS[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wJ(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ZJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function QJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function NJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function PJ(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(_e(e,i))return;cS.set(i),n.uniformMatrix2fv(this.addr,!1,cS),$e(e,i)}}function LJ(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(_e(e,i))return;lS.set(i),n.uniformMatrix3fv(this.addr,!1,lS),$e(e,i)}}function BJ(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(_e(e,i))return;aS.set(i),n.uniformMatrix4fv(this.addr,!1,aS),$e(e,i)}}function vJ(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function HJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function YJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function FJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function DJ(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function XJ(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function _J(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function $J(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A);let s;this.type===n.SAMPLER_2D_SHADOW?(nS.compareFunction=Xu,s=nS):s=eS,e.setTexture2D(t||s,A)}function tm(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTexture3D(t||AS,A)}function em(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTextureCube(t||sS,A)}function nm(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTexture2DArray(t||iS,A)}function im(n){switch(n){case 5126:return wJ;case 35664:return ZJ;case 35665:return QJ;case 35666:return NJ;case 35674:return PJ;case 35675:return LJ;case 35676:return BJ;case 5124:case 35670:return vJ;case 35667:case 35671:return HJ;case 35668:case 35672:return YJ;case 35669:case 35673:return FJ;case 5125:return DJ;case 36294:return zJ;case 36295:return XJ;case 36296:return _J;case 35678:case 36198:case 36298:case 36306:case 35682:return $J;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}function Am(n,t){n.uniform1fv(this.addr,t)}function sm(n,t){const e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function rm(n,t){const e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function om(n,t){const e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function am(n,t){const e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lm(n,t){const e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cm(n,t){const e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function pm(n,t){n.uniform1iv(this.addr,t)}function um(n,t){n.uniform2iv(this.addr,t)}function hm(n,t){n.uniform3iv(this.addr,t)}function Sm(n,t){n.uniform4iv(this.addr,t)}function dm(n,t){n.uniform1uiv(this.addr,t)}function km(n,t){n.uniform2uiv(this.addr,t)}function Em(n,t){n.uniform3uiv(this.addr,t)}function Jm(n,t){n.uniform4uiv(this.addr,t)}function mm(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTexture2D(t[r]||eS,s[r])}function ym(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTexture3D(t[r]||AS,s[r])}function fm(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTextureCube(t[r]||sS,s[r])}function Im(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTexture2DArray(t[r]||iS,s[r])}function Rm(n){switch(n){case 5126:return Am;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return pm;case 35667:case 35671:return um;case 35668:case 35672:return hm;case 35669:case 35673:return Sm;case 5125:return dm;case 36294:return km;case 36295:return Em;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return Im}}class xm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=im(e.type)}}class Tm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rm(e.type)}}class gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const A=this.seq;for(let s=0,r=A.length;s!==r;++s){const o=A[s];o.setValue(t,e[o.id],i)}}}const Rp=/(\w+)(\])?(\[|\.)?/g;function pS(n,t){n.seq.push(t),n.map[t.id]=t}function Mm(n,t,e){const i=n.name,A=i.length;for(Rp.lastIndex=0;;){const s=Rp.exec(i),r=Rp.lastIndex;let o=s[1];const c=s[2]==="]",p=s[3];if(c&&(o=o|0),p===void 0||p==="["&&r+2===A){pS(e,p===void 0?new xm(o,n,t):new Tm(o,n,t));break}else{let l=e.map[o];l===void 0&&(l=new gm(o),pS(e,l)),e=l}}}class Pa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let A=0;A<i;++A){const s=t.getActiveUniform(e,A),r=t.getUniformLocation(e,s.name);Mm(s,r,this)}}setValue(t,e,i,A){const s=this.map[e];s!==void 0&&s.setValue(t,i,A)}setOptional(t,e,i){const A=e[i];A!==void 0&&this.setValue(t,i,A)}static upload(t,e,i,A){for(let s=0,r=e.length;s!==r;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,A)}}static seqWithValue(t,e){const i=[];for(let A=0,s=t.length;A!==s;++A){const r=t[A];r.id in e&&i.push(r)}return i}}function uS(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const qm=37297;let bm=0;function Vm(n,t){const e=n.split(`
`),i=[],A=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=A;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const hS=new ne;function Cm(n){ue._getMatrix(hS,ue.workingColorSpace,n);const t=`mat3( ${hS.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function SS(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Vm(n.getShaderSource(t),o)}else return s}function Um(n,t){const e=Cm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jm(n,t){let e;switch(t){case q1:e="Linear";break;case b1:e="Reinhard";break;case V1:e="Cineon";break;case C1:e="ACESFilmic";break;case j1:e="AgX";break;case W1:e="Neutral";break;case U1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new Q;function Wm(){ue.getLuminanceCoefficients(La);const n=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function Km(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Om(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let A=0;A<i;A++){const s=n.getActiveAttrib(t,A),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Eo(n){return n!==""}function dS(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kS(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(n){return n.replace(wm,Qm)}const Zm=new Map;function Qm(n,t){let e=se[t];if(e===void 0){const i=Zm.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xp(e)}const Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ES(n){return n.replace(Nm,Pm)}function Pm(n,t,e,i){let A="";for(let s=parseInt(t);s<parseInt(e);s++)A+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return A}function JS(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Lm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===o1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function Bm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Qs:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vm(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function Hm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case g1:t="ENVMAP_BLENDING_MIX";break;case M1:t="ENVMAP_BLENDING_ADD";break}return t}function Ym(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Fm(n,t,e,i){const A=n.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Lm(e),p=Bm(e),a=vm(e),l=Hm(e),u=Ym(e),h=Gm(e),k=Km(s),d=A.createProgram();let E,S,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k].filter(Eo).join(`
`),E.length>0&&(E+=`
`),S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k].filter(Eo).join(`
`),S.length>0&&(S+=`
`)):(E=[JS(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),S=[JS(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.envMap?"#define "+a:"",e.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fA?"#define TONE_MAPPING":"",e.toneMapping!==fA?se.tonemapping_pars_fragment:"",e.toneMapping!==fA?jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Um("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),r=xp(r),r=dS(r,e),r=kS(r,e),o=xp(o),o=dS(o,e),o=kS(o,e),r=ES(r),o=ES(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,E=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,S=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const J=y+E+r,m=y+S+o,f=uS(A,A.VERTEX_SHADER,J),I=uS(A,A.FRAGMENT_SHADER,m);A.attachShader(d,f),A.attachShader(d,I),e.index0AttributeName!==void 0?A.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&A.bindAttribLocation(d,0,"position"),A.linkProgram(d);function x(q){if(n.debug.checkShaderErrors){const b=A.getProgramInfoLog(d)||"",V=A.getShaderInfoLog(f)||"",U=A.getShaderInfoLog(I)||"",j=b.trim(),w=V.trim(),Z=U.trim();let O=!0,P=!0;if(A.getProgramParameter(d,A.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(A,d,f,I);else{const z=SS(A,f,"vertex"),et=SS(A,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+A.getError()+" - VALIDATE_STATUS "+A.getProgramParameter(d,A.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+j+`
`+z+`
`+et)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(w===""||Z==="")&&(P=!1);P&&(q.diagnostics={runnable:O,programLog:j,vertexShader:{log:w,prefix:E},fragmentShader:{log:Z,prefix:S}})}A.deleteShader(f),A.deleteShader(I),g=new Pa(A,d),R=Om(A,d)}let g;this.getUniforms=function(){return g===void 0&&x(this),g};let R;this.getAttributes=function(){return R===void 0&&x(this),R};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=A.getProgramParameter(d,qm)),T},this.destroy=function(){i.releaseStatesOfProgram(this),A.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bm++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=f,this.fragmentShader=I,this}let Dm=0;class zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,A=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(A)===!1&&(r.add(A),A.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Xm(t),e.set(t,i)),i}}class Xm{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}}function _m(n,t,e,i,A,s,r){const o=new ch,c=new zm,p=new Set,a=[],l=A.logarithmicDepthBuffer,u=A.vertexTextures;let h=A.precision;const k={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(R){return p.add(R),R===0?"uv":`uv${R}`}function E(R,T,q,b,V){const U=b.fog,j=V.geometry,w=R.isMeshStandardMaterial?b.environment:null,Z=(R.isMeshStandardMaterial?e:t).get(R.envMap||w),O=Z&&Z.mapping===ra?Z.image.height:null,P=k[R.type];R.precision!==null&&(h=A.getMaxPrecision(R.precision),h!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",h,"instead."));const z=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,et=z!==void 0?z.length:0;let it=0;j.morphAttributes.position!==void 0&&(it=1),j.morphAttributes.normal!==void 0&&(it=2),j.morphAttributes.color!==void 0&&(it=3);let mt,ct,ft,H;if(P){const ke=Ki[P];mt=ke.vertexShader,ct=ke.fragmentShader}else mt=R.vertexShader,ct=R.fragmentShader,c.update(R),ft=c.getVertexShaderID(R),H=c.getFragmentShaderID(R);const Y=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),xt=V.isInstancedMesh===!0,F=V.isBatchedMesh===!0,rt=!!R.map,Tt=!!R.matcap,W=!!Z,Vt=!!R.aoMap,It=!!R.lightMap,Jt=!!R.bumpMap,ot=!!R.normalMap,Bt=!!R.displacementMap,Et=!!R.emissiveMap,Gt=!!R.metalnessMap,pe=!!R.roughnessMap,Je=R.anisotropy>0,K=R.clearcoat>0,M=R.dispersion>0,G=R.iridescence>0,D=R.sheen>0,nt=R.transmission>0,X=Je&&!!R.anisotropyMap,Mt=K&&!!R.clearcoatMap,pt=K&&!!R.clearcoatNormalMap,Zt=K&&!!R.clearcoatRoughnessMap,Nt=G&&!!R.iridescenceMap,dt=G&&!!R.iridescenceThicknessMap,bt=D&&!!R.sheenColorMap,zt=D&&!!R.sheenRoughnessMap,Pt=!!R.specularMap,gt=!!R.specularColorMap,ie=!!R.specularIntensityMap,L=nt&&!!R.transmissionMap,kt=nt&&!!R.thicknessMap,yt=!!R.gradientMap,Ut=!!R.alphaMap,ut=R.alphaTest>0,st=!!R.alphaHash,Ot=!!R.extensions;let ee=fA;R.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ee=n.toneMapping);const Me={shaderID:P,shaderType:R.type,shaderName:R.name,vertexShader:mt,fragmentShader:ct,defines:R.defines,customVertexShaderID:ft,customFragmentShaderID:H,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:h,batching:F,batchingColor:F&&V._colorsTexture!==null,instancing:xt,instancingColor:xt&&V.instanceColor!==null,instancingMorph:xt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:is,alphaToCoverage:!!R.alphaToCoverage,map:rt,matcap:Tt,envMap:W,envMapMode:W&&Z.mapping,envMapCubeUVHeight:O,aoMap:Vt,lightMap:It,bumpMap:Jt,normalMap:ot,displacementMap:u&&Bt,emissiveMap:Et,normalMapObjectSpace:ot&&R.normalMapType===Z1,normalMapTangentSpace:ot&&R.normalMapType===qc,metalnessMap:Gt,roughnessMap:pe,anisotropy:Je,anisotropyMap:X,clearcoat:K,clearcoatMap:Mt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Zt,dispersion:M,iridescence:G,iridescenceMap:Nt,iridescenceThicknessMap:dt,sheen:D,sheenColorMap:bt,sheenRoughnessMap:zt,specularMap:Pt,specularColorMap:gt,specularIntensityMap:ie,transmission:nt,transmissionMap:L,thicknessMap:kt,gradientMap:yt,opaque:R.transparent===!1&&R.blending===$A&&R.alphaToCoverage===!1,alphaMap:Ut,alphaTest:ut,alphaHash:st,combine:R.combine,mapUv:rt&&d(R.map.channel),aoMapUv:Vt&&d(R.aoMap.channel),lightMapUv:It&&d(R.lightMap.channel),bumpMapUv:Jt&&d(R.bumpMap.channel),normalMapUv:ot&&d(R.normalMap.channel),displacementMapUv:Bt&&d(R.displacementMap.channel),emissiveMapUv:Et&&d(R.emissiveMap.channel),metalnessMapUv:Gt&&d(R.metalnessMap.channel),roughnessMapUv:pe&&d(R.roughnessMap.channel),anisotropyMapUv:X&&d(R.anisotropyMap.channel),clearcoatMapUv:Mt&&d(R.clearcoatMap.channel),clearcoatNormalMapUv:pt&&d(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&d(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&d(R.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(R.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(R.sheenColorMap.channel),sheenRoughnessMapUv:zt&&d(R.sheenRoughnessMap.channel),specularMapUv:Pt&&d(R.specularMap.channel),specularColorMapUv:gt&&d(R.specularColorMap.channel),specularIntensityMapUv:ie&&d(R.specularIntensityMap.channel),transmissionMapUv:L&&d(R.transmissionMap.channel),thicknessMapUv:kt&&d(R.thicknessMap.channel),alphaMapUv:Ut&&d(R.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ot||Je),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!j.attributes.uv&&(rt||Ut),fog:!!U,useFog:R.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:at,skinning:V.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:it,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:R.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:ee,decodeVideoTexture:rt&&R.map.isVideoTexture===!0&&ue.getTransfer(R.map.colorSpace)===me,decodeVideoTextureEmissive:Et&&R.emissiveMap.isVideoTexture===!0&&ue.getTransfer(R.emissiveMap.colorSpace)===me,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Se,flipSided:R.side===Gn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ot&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&R.extensions.multiDraw===!0||F)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Me.vertexUv1s=p.has(1),Me.vertexUv2s=p.has(2),Me.vertexUv3s=p.has(3),p.clear(),Me}function S(R){const T=[];if(R.shaderID?T.push(R.shaderID):(T.push(R.customVertexShaderID),T.push(R.customFragmentShaderID)),R.defines!==void 0)for(const q in R.defines)T.push(q),T.push(R.defines[q]);return R.isRawShaderMaterial===!1&&(y(T,R),J(T,R),T.push(n.outputColorSpace)),T.push(R.customProgramCacheKey),T.join()}function y(R,T){R.push(T.precision),R.push(T.outputColorSpace),R.push(T.envMapMode),R.push(T.envMapCubeUVHeight),R.push(T.mapUv),R.push(T.alphaMapUv),R.push(T.lightMapUv),R.push(T.aoMapUv),R.push(T.bumpMapUv),R.push(T.normalMapUv),R.push(T.displacementMapUv),R.push(T.emissiveMapUv),R.push(T.metalnessMapUv),R.push(T.roughnessMapUv),R.push(T.anisotropyMapUv),R.push(T.clearcoatMapUv),R.push(T.clearcoatNormalMapUv),R.push(T.clearcoatRoughnessMapUv),R.push(T.iridescenceMapUv),R.push(T.iridescenceThicknessMapUv),R.push(T.sheenColorMapUv),R.push(T.sheenRoughnessMapUv),R.push(T.specularMapUv),R.push(T.specularColorMapUv),R.push(T.specularIntensityMapUv),R.push(T.transmissionMapUv),R.push(T.thicknessMapUv),R.push(T.combine),R.push(T.fogExp2),R.push(T.sizeAttenuation),R.push(T.morphTargetsCount),R.push(T.morphAttributeCount),R.push(T.numDirLights),R.push(T.numPointLights),R.push(T.numSpotLights),R.push(T.numSpotLightMaps),R.push(T.numHemiLights),R.push(T.numRectAreaLights),R.push(T.numDirLightShadows),R.push(T.numPointLightShadows),R.push(T.numSpotLightShadows),R.push(T.numSpotLightShadowsWithMaps),R.push(T.numLightProbes),R.push(T.shadowMapType),R.push(T.toneMapping),R.push(T.numClippingPlanes),R.push(T.numClipIntersection),R.push(T.depthPacking)}function J(R,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),R.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),R.push(o.mask)}function m(R){const T=k[R.type];let q;if(T){const b=Ki[T];q=qk.clone(b.uniforms)}else q=R.uniforms;return q}function f(R,T){let q;for(let b=0,V=a.length;b<V;b++){const U=a[b];if(U.cacheKey===T){q=U,++q.usedTimes;break}}return q===void 0&&(q=new Fm(n,T,R,s),a.push(q)),q}function I(R){if(--R.usedTimes===0){const T=a.indexOf(R);a[T]=a[a.length-1],a.pop(),R.destroy()}}function x(R){c.remove(R)}function g(){c.dispose()}return{getParameters:E,getProgramCacheKey:S,getUniforms:m,acquireProgram:f,releaseProgram:I,releaseShaderCache:x,programs:a,dispose:g}}function $m(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function A(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:A,dispose:s}}function ty(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yS(){const n=[];let t=0;const e=[],i=[],A=[];function s(){t=0,e.length=0,i.length=0,A.length=0}function r(l,u,h,k,d,E){let S=n[t];return S===void 0?(S={id:l.id,object:l,geometry:u,material:h,groupOrder:k,renderOrder:l.renderOrder,z:d,group:E},n[t]=S):(S.id=l.id,S.object=l,S.geometry=u,S.material=h,S.groupOrder=k,S.renderOrder=l.renderOrder,S.z=d,S.group=E),t++,S}function o(l,u,h,k,d,E){const S=r(l,u,h,k,d,E);h.transmission>0?i.push(S):h.transparent===!0?A.push(S):e.push(S)}function c(l,u,h,k,d,E){const S=r(l,u,h,k,d,E);h.transmission>0?i.unshift(S):h.transparent===!0?A.unshift(S):e.unshift(S)}function p(l,u){e.length>1&&e.sort(l||ty),i.length>1&&i.sort(u||mS),A.length>1&&A.sort(u||mS)}function a(){for(let l=t,u=n.length;l<u;l++){const h=n[l];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:A,init:s,push:o,unshift:c,finish:a,sort:p}}function ey(){let n=new WeakMap;function t(i,A){const s=n.get(i);let r;return s===void 0?(r=new yS,n.set(i,[r])):A>=s.length?(r=new yS,s.push(r)):r=s[A],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function ny(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new wt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function iy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ay=0;function sy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ry(n){const t=new ny,e=iy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new Q);const A=new Q,s=new re,r=new re;function o(p){let a=0,l=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let h=0,k=0,d=0,E=0,S=0,y=0,J=0,m=0,f=0,I=0,x=0;p.sort(sy);for(let R=0,T=p.length;R<T;R++){const q=p[R],b=q.color,V=q.intensity,U=q.distance,j=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)a+=b.r*V,l+=b.g*V,u+=b.b*V;else if(q.isLightProbe){for(let w=0;w<9;w++)i.probe[w].addScaledVector(q.sh.coefficients[w],V);x++}else if(q.isDirectionalLight){const w=t.get(q);if(w.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const Z=q.shadow,O=e.get(q);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.directionalShadow[h]=O,i.directionalShadowMap[h]=j,i.directionalShadowMatrix[h]=q.shadow.matrix,y++}i.directional[h]=w,h++}else if(q.isSpotLight){const w=t.get(q);w.position.setFromMatrixPosition(q.matrixWorld),w.color.copy(b).multiplyScalar(V),w.distance=U,w.coneCos=Math.cos(q.angle),w.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),w.decay=q.decay,i.spot[d]=w;const Z=q.shadow;if(q.map&&(i.spotLightMap[f]=q.map,f++,Z.updateMatrices(q),q.castShadow&&I++),i.spotLightMatrix[d]=Z.matrix,q.castShadow){const O=e.get(q);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.spotShadow[d]=O,i.spotShadowMap[d]=j,m++}d++}else if(q.isRectAreaLight){const w=t.get(q);w.color.copy(b).multiplyScalar(V),w.halfWidth.set(q.width*.5,0,0),w.halfHeight.set(0,q.height*.5,0),i.rectArea[E]=w,E++}else if(q.isPointLight){const w=t.get(q);if(w.color.copy(q.color).multiplyScalar(q.intensity),w.distance=q.distance,w.decay=q.decay,q.castShadow){const Z=q.shadow,O=e.get(q);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,i.pointShadow[k]=O,i.pointShadowMap[k]=j,i.pointShadowMatrix[k]=q.shadow.matrix,J++}i.point[k]=w,k++}else if(q.isHemisphereLight){const w=t.get(q);w.skyColor.copy(q.color).multiplyScalar(V),w.groundColor.copy(q.groundColor).multiplyScalar(V),i.hemi[S]=w,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=l,i.ambient[2]=u;const g=i.hash;(g.directionalLength!==h||g.pointLength!==k||g.spotLength!==d||g.rectAreaLength!==E||g.hemiLength!==S||g.numDirectionalShadows!==y||g.numPointShadows!==J||g.numSpotShadows!==m||g.numSpotMaps!==f||g.numLightProbes!==x)&&(i.directional.length=h,i.spot.length=d,i.rectArea.length=E,i.point.length=k,i.hemi.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=J,i.pointShadowMap.length=J,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=J,i.spotLightMatrix.length=m+f-I,i.spotLightMap.length=f,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=x,g.directionalLength=h,g.pointLength=k,g.spotLength=d,g.rectAreaLength=E,g.hemiLength=S,g.numDirectionalShadows=y,g.numPointShadows=J,g.numSpotShadows=m,g.numSpotMaps=f,g.numLightProbes=x,i.version=Ay++)}function c(p,a){let l=0,u=0,h=0,k=0,d=0;const E=a.matrixWorldInverse;for(let S=0,y=p.length;S<y;S++){const J=p[S];if(J.isDirectionalLight){const m=i.directional[l];m.direction.setFromMatrixPosition(J.matrixWorld),A.setFromMatrixPosition(J.target.matrixWorld),m.direction.sub(A),m.direction.transformDirection(E),l++}else if(J.isSpotLight){const m=i.spot[h];m.position.setFromMatrixPosition(J.matrixWorld),m.position.applyMatrix4(E),m.direction.setFromMatrixPosition(J.matrixWorld),A.setFromMatrixPosition(J.target.matrixWorld),m.direction.sub(A),m.direction.transformDirection(E),h++}else if(J.isRectAreaLight){const m=i.rectArea[k];m.position.setFromMatrixPosition(J.matrixWorld),m.position.applyMatrix4(E),r.identity(),s.copy(J.matrixWorld),s.premultiply(E),r.extractRotation(s),m.halfWidth.set(J.width*.5,0,0),m.halfHeight.set(0,J.height*.5,0),m.halfWidth.applyMatrix4(r),m.halfHeight.applyMatrix4(r),k++}else if(J.isPointLight){const m=i.point[u];m.position.setFromMatrixPosition(J.matrixWorld),m.position.applyMatrix4(E),u++}else if(J.isHemisphereLight){const m=i.hemi[d];m.direction.setFromMatrixPosition(J.matrixWorld),m.direction.transformDirection(E),d++}}}return{setup:o,setupView:c,state:i}}function fS(n){const t=new ry(n),e=[],i=[];function A(a){p.camera=a,e.length=0,i.length=0}function s(a){e.push(a)}function r(a){i.push(a)}function o(){t.setup(e)}function c(a){t.setupView(e,a)}const p={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:A,state:p,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:r}}function oy(n){let t=new WeakMap;function e(A,s=0){const r=t.get(A);let o;return r===void 0?(o=new fS(n),t.set(A,[o])):s>=r.length?(o=new fS(n),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function cy(n,t,e){let i=new Ua;const A=new Qt,s=new Qt,r=new de,o=new a0({depthPacking:w1}),c=new l0,p={},a=e.maxTextureSize,l={[zi]:Gn,[Gn]:zi,[Se]:Se},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const k=new ye;k.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const d=new fe(k,u),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let S=this.type;this.render=function(I,x,g){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||I.length===0)return;const R=n.getRenderTarget(),T=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),b=n.state;b.setBlending(Xi),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const V=S!==Di&&this.type===Di,U=S===Di&&this.type!==Di;for(let j=0,w=I.length;j<w;j++){const Z=I[j],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;A.copy(O.mapSize);const P=O.getFrameExtents();if(A.multiply(P),s.copy(O.mapSize),(A.x>a||A.y>a)&&(A.x>a&&(s.x=Math.floor(a/P.x),A.x=s.x*P.x,O.mapSize.x=s.x),A.y>a&&(s.y=Math.floor(a/P.y),A.y=s.y*P.y,O.mapSize.y=s.y)),O.map===null||V===!0||U===!0){const et=this.type!==Di?{minFilter:Be,magFilter:Be}:{};O.map!==null&&O.map.dispose(),O.map=new Ei(A.x,A.y,et),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const z=O.getViewportCount();for(let et=0;et<z;et++){const it=O.getViewport(et);r.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),b.viewport(r),O.updateMatrices(Z,et),i=O.getFrustum(),m(x,g,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===Di&&y(O,g),O.needsUpdate=!1}S=this.type,E.needsUpdate=!1,n.setRenderTarget(R,T,q)};function y(I,x){const g=t.update(d);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,h.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ei(A.x,A.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(x,null,g,u,d,null),h.uniforms.shadow_pass.value=I.mapPass.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(x,null,g,h,d,null)}function J(I,x,g,R){let T=null;const q=g.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(q!==void 0)T=q;else if(T=g.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const b=T.uuid,V=x.uuid;let U=p[b];U===void 0&&(U={},p[b]=U);let j=U[V];j===void 0&&(j=T.clone(),U[V]=j,x.addEventListener("dispose",f)),T=j}if(T.visible=x.visible,T.wireframe=x.wireframe,R===Di?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:l[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,g.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const b=n.properties.get(T);b.light=g}return T}function m(I,x,g,R,T){if(I.visible===!1)return;if(I.layers.test(x.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===Di)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,I.matrixWorld);const V=t.update(I),U=I.material;if(Array.isArray(U)){const j=V.groups;for(let w=0,Z=j.length;w<Z;w++){const O=j[w],P=U[O.materialIndex];if(P&&P.visible){const z=J(I,P,R,T);I.onBeforeShadow(n,I,x,g,V,z,O),n.renderBufferDirect(g,null,V,z,I,O),I.onAfterShadow(n,I,x,g,V,z,O)}}}else if(U.visible){const j=J(I,U,R,T);I.onBeforeShadow(n,I,x,g,V,j,null),n.renderBufferDirect(g,null,V,j,I,null),I.onAfterShadow(n,I,x,g,V,j,null)}}const b=I.children;for(let V=0,U=b.length;V<U;V++)m(b[V],x,g,R,T)}function f(I){I.target.removeEventListener("dispose",f);for(const g in p){const R=p[g],T=I.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}const py={[Gl]:Kl,[Ol]:Ql,[wl]:Nl,[ws]:Zl,[Kl]:Gl,[Ql]:Ol,[Nl]:wl,[Zl]:ws};function uy(n,t){function e(){let L=!1;const kt=new de;let yt=null;const Ut=new de(0,0,0,0);return{setMask:function(ut){yt!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),yt=ut)},setLocked:function(ut){L=ut},setClear:function(ut,st,Ot,ee,Me){Me===!0&&(ut*=ee,st*=ee,Ot*=ee),kt.set(ut,st,Ot,ee),Ut.equals(kt)===!1&&(n.clearColor(ut,st,Ot,ee),Ut.copy(kt))},reset:function(){L=!1,yt=null,Ut.set(-1,0,0,0)}}}function i(){let L=!1,kt=!1,yt=null,Ut=null,ut=null;return{setReversed:function(st){if(kt!==st){const Ot=t.get("EXT_clip_control");st?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),kt=st;const ee=ut;ut=null,this.setClear(ee)}},getReversed:function(){return kt},setTest:function(st){st?Y(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(st){yt!==st&&!L&&(n.depthMask(st),yt=st)},setFunc:function(st){if(kt&&(st=py[st]),Ut!==st){switch(st){case Gl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case wl:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=st}},setLocked:function(st){L=st},setClear:function(st){ut!==st&&(kt&&(st=1-st),n.clearDepth(st),ut=st)},reset:function(){L=!1,yt=null,Ut=null,ut=null,kt=!1}}}function A(){let L=!1,kt=null,yt=null,Ut=null,ut=null,st=null,Ot=null,ee=null,Me=null;return{setTest:function(ke){L||(ke?Y(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ke){kt!==ke&&!L&&(n.stencilMask(ke),kt=ke)},setFunc:function(ke,yA,Fi){(yt!==ke||Ut!==yA||ut!==Fi)&&(n.stencilFunc(ke,yA,Fi),yt=ke,Ut=yA,ut=Fi)},setOp:function(ke,yA,Fi){(st!==ke||Ot!==yA||ee!==Fi)&&(n.stencilOp(ke,yA,Fi),st=ke,Ot=yA,ee=Fi)},setLocked:function(ke){L=ke},setClear:function(ke){Me!==ke&&(n.clearStencil(ke),Me=ke)},reset:function(){L=!1,kt=null,yt=null,Ut=null,ut=null,st=null,Ot=null,ee=null,Me=null}}}const s=new e,r=new i,o=new A,c=new WeakMap,p=new WeakMap;let a={},l={},u=new WeakMap,h=[],k=null,d=!1,E=null,S=null,y=null,J=null,m=null,f=null,I=null,x=new wt(0,0,0),g=0,R=!1,T=null,q=null,b=null,V=null,U=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,Z=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),w=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),w=Z>=2);let P=null,z={};const et=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),mt=new de().fromArray(et),ct=new de().fromArray(it);function ft(L,kt,yt,Ut){const ut=new Uint8Array(4),st=n.createTexture();n.bindTexture(L,st),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<yt;Ot++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(kt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(kt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return st}const H={};H[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),r.setFunc(ws),Jt(!1),ot(Qu),Y(n.CULL_FACE),Vt(Xi);function Y(L){a[L]!==!0&&(n.enable(L),a[L]=!0)}function at(L){a[L]!==!1&&(n.disable(L),a[L]=!1)}function xt(L,kt){return l[L]!==kt?(n.bindFramebuffer(L,kt),l[L]=kt,L===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=kt),L===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=kt),!0):!1}function F(L,kt){let yt=h,Ut=!1;if(L){yt=u.get(kt),yt===void 0&&(yt=[],u.set(kt,yt));const ut=L.textures;if(yt.length!==ut.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,Ot=ut.length;st<Ot;st++)yt[st]=n.COLOR_ATTACHMENT0+st;yt.length=ut.length,Ut=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(yt)}function rt(L){return k!==L?(n.useProgram(L),k=L,!0):!1}const Tt={[es]:n.FUNC_ADD,[l1]:n.FUNC_SUBTRACT,[c1]:n.FUNC_REVERSE_SUBTRACT};Tt[p1]=n.MIN,Tt[u1]=n.MAX;const W={[h1]:n.ZERO,[S1]:n.ONE,[d1]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[f1]:n.SRC_ALPHA_SATURATE,[m1]:n.DST_COLOR,[E1]:n.DST_ALPHA,[k1]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[y1]:n.ONE_MINUS_DST_COLOR,[J1]:n.ONE_MINUS_DST_ALPHA,[I1]:n.CONSTANT_COLOR,[R1]:n.ONE_MINUS_CONSTANT_COLOR,[x1]:n.CONSTANT_ALPHA,[T1]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(L,kt,yt,Ut,ut,st,Ot,ee,Me,ke){if(L===Xi){d===!0&&(at(n.BLEND),d=!1);return}if(d===!1&&(Y(n.BLEND),d=!0),L!==a1){if(L!==E||ke!==R){if((S!==es||m!==es)&&(n.blendEquation(n.FUNC_ADD),S=es,m=es),ke)switch(L){case $A:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ts:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case $A:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,J=null,f=null,I=null,x.set(0,0,0),g=0,E=L,R=ke}return}ut=ut||kt,st=st||yt,Ot=Ot||Ut,(kt!==S||ut!==m)&&(n.blendEquationSeparate(Tt[kt],Tt[ut]),S=kt,m=ut),(yt!==y||Ut!==J||st!==f||Ot!==I)&&(n.blendFuncSeparate(W[yt],W[Ut],W[st],W[Ot]),y=yt,J=Ut,f=st,I=Ot),(ee.equals(x)===!1||Me!==g)&&(n.blendColor(ee.r,ee.g,ee.b,Me),x.copy(ee),g=Me),E=L,R=!1}function It(L,kt){L.side===Se?at(n.CULL_FACE):Y(n.CULL_FACE);let yt=L.side===Gn;kt&&(yt=!yt),Jt(yt),L.blending===$A&&L.transparent===!1?Vt(Xi):Vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const Ut=L.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Et(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(L){T!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),T=L)}function ot(L){L!==s1?(Y(n.CULL_FACE),L!==q&&(L===Qu?n.cullFace(n.BACK):L===r1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),q=L}function Bt(L){L!==b&&(w&&n.lineWidth(L),b=L)}function Et(L,kt,yt){L?(Y(n.POLYGON_OFFSET_FILL),(V!==kt||U!==yt)&&(n.polygonOffset(kt,yt),V=kt,U=yt)):at(n.POLYGON_OFFSET_FILL)}function Gt(L){L?Y(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function pe(L){L===void 0&&(L=n.TEXTURE0+j-1),P!==L&&(n.activeTexture(L),P=L)}function Je(L,kt,yt){yt===void 0&&(P===null?yt=n.TEXTURE0+j-1:yt=P);let Ut=z[yt];Ut===void 0&&(Ut={type:void 0,texture:void 0},z[yt]=Ut),(Ut.type!==L||Ut.texture!==kt)&&(P!==yt&&(n.activeTexture(yt),P=yt),n.bindTexture(L,kt||H[L]),Ut.type=L,Ut.texture=kt)}function K(){const L=z[P];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function D(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Nt(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(L){mt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),mt.copy(L))}function zt(L){ct.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ct.copy(L))}function Pt(L,kt){let yt=p.get(kt);yt===void 0&&(yt=new WeakMap,p.set(kt,yt));let Ut=yt.get(L);Ut===void 0&&(Ut=n.getUniformBlockIndex(kt,L.name),yt.set(L,Ut))}function gt(L,kt){const Ut=p.get(kt).get(L);c.get(kt)!==Ut&&(n.uniformBlockBinding(kt,Ut,L.__bindingPointIndex),c.set(kt,Ut))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},P=null,z={},l={},u=new WeakMap,h=[],k=null,d=!1,E=null,S=null,y=null,J=null,m=null,f=null,I=null,x=new wt(0,0,0),g=0,R=!1,T=null,q=null,b=null,V=null,U=null,mt.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Y,disable:at,bindFramebuffer:xt,drawBuffers:F,useProgram:rt,setBlending:Vt,setMaterial:It,setFlipSided:Jt,setCullFace:ot,setLineWidth:Bt,setPolygonOffset:Et,setScissorTest:Gt,activeTexture:pe,bindTexture:Je,unbindTexture:K,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Nt,texImage3D:dt,updateUBOMapping:Pt,uniformBlockBinding:gt,texStorage2D:pt,texStorage3D:Zt,texSubImage2D:D,texSubImage3D:nt,compressedTexSubImage2D:X,compressedTexSubImage3D:Mt,scissor:bt,viewport:zt,reset:ie}}function hy(n,t,e,i,A,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Qt,a=new WeakMap;let l;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(K,M){return h?new OffscreenCanvas(K,M):eo("canvas")}function d(K,M,G){let D=1;const nt=Je(K);if((nt.width>G||nt.height>G)&&(D=G/Math.max(nt.width,nt.height)),D<1)if(typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&K instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&K instanceof ImageBitmap||typeof VideoFrame<"u"&&K instanceof VideoFrame){const X=Math.floor(D*nt.width),Mt=Math.floor(D*nt.height);l===void 0&&(l=k(X,Mt));const pt=M?k(X,Mt):l;return pt.width=X,pt.height=Mt,pt.getContext("2d").drawImage(K,0,0,X,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+X+"x"+Mt+")."),pt}else return"data"in K&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),K;return K}function E(K){return K.generateMipmaps}function S(K){n.generateMipmap(K)}function y(K){return K.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:K.isWebGL3DRenderTarget?n.TEXTURE_3D:K.isWebGLArrayRenderTarget||K.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function J(K,M,G,D,nt=!1){if(K!==null){if(n[K]!==void 0)return n[K];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+K+"'")}let X=M;if(M===n.RED&&(G===n.FLOAT&&(X=n.R32F),G===n.HALF_FLOAT&&(X=n.R16F),G===n.UNSIGNED_BYTE&&(X=n.R8)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.R8UI),G===n.UNSIGNED_SHORT&&(X=n.R16UI),G===n.UNSIGNED_INT&&(X=n.R32UI),G===n.BYTE&&(X=n.R8I),G===n.SHORT&&(X=n.R16I),G===n.INT&&(X=n.R32I)),M===n.RG&&(G===n.FLOAT&&(X=n.RG32F),G===n.HALF_FLOAT&&(X=n.RG16F),G===n.UNSIGNED_BYTE&&(X=n.RG8)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RG8UI),G===n.UNSIGNED_SHORT&&(X=n.RG16UI),G===n.UNSIGNED_INT&&(X=n.RG32UI),G===n.BYTE&&(X=n.RG8I),G===n.SHORT&&(X=n.RG16I),G===n.INT&&(X=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGB8UI),G===n.UNSIGNED_SHORT&&(X=n.RGB16UI),G===n.UNSIGNED_INT&&(X=n.RGB32UI),G===n.BYTE&&(X=n.RGB8I),G===n.SHORT&&(X=n.RGB16I),G===n.INT&&(X=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),G===n.UNSIGNED_INT&&(X=n.RGBA32UI),G===n.BYTE&&(X=n.RGBA8I),G===n.SHORT&&(X=n.RGBA16I),G===n.INT&&(X=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),M===n.RGBA){const Mt=nt?ua:ue.getTransfer(D);G===n.FLOAT&&(X=n.RGBA32F),G===n.HALF_FLOAT&&(X=n.RGBA16F),G===n.UNSIGNED_BYTE&&(X=Mt===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function m(K,M){let G;return K?M===null||M===RA||M===Dr?G=n.DEPTH24_STENCIL8:M===$n?G=n.DEPTH32F_STENCIL8:M===Fr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===RA||M===Dr?G=n.DEPTH_COMPONENT24:M===$n?G=n.DEPTH_COMPONENT32F:M===Fr&&(G=n.DEPTH_COMPONENT16),G}function f(K,M){return E(K)===!0||K.isFramebufferTexture&&K.minFilter!==Be&&K.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:K.mipmaps!==void 0&&K.mipmaps.length>0?K.mipmaps.length:K.isCompressedTexture&&Array.isArray(K.image)?M.mipmaps.length:1}function I(K){const M=K.target;M.removeEventListener("dispose",I),g(M),M.isVideoTexture&&a.delete(M)}function x(K){const M=K.target;M.removeEventListener("dispose",x),T(M)}function g(K){const M=i.get(K);if(M.__webglInit===void 0)return;const G=K.source,D=u.get(G);if(D){const nt=D[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&R(K),Object.keys(D).length===0&&u.delete(G)}i.remove(K)}function R(K){const M=i.get(K);n.deleteTexture(M.__webglTexture);const G=K.source,D=u.get(G);delete D[M.__cacheKey],r.memory.textures--}function T(K){const M=i.get(K);if(K.depthTexture&&(K.depthTexture.dispose(),i.remove(K.depthTexture)),K.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(M.__webglFramebuffer[D]))for(let nt=0;nt<M.__webglFramebuffer[D].length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[D][nt]);else n.deleteFramebuffer(M.__webglFramebuffer[D]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[D])}else{if(Array.isArray(M.__webglFramebuffer))for(let D=0;D<M.__webglFramebuffer.length;D++)n.deleteFramebuffer(M.__webglFramebuffer[D]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let D=0;D<M.__webglColorRenderbuffer.length;D++)M.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[D]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=K.textures;for(let D=0,nt=G.length;D<nt;D++){const X=i.get(G[D]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),i.remove(G[D])}i.remove(K)}let q=0;function b(){q=0}function V(){const K=q;return K>=A.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+K+" texture units while this GPU supports only "+A.maxTextures),q+=1,K}function U(K){const M=[];return M.push(K.wrapS),M.push(K.wrapT),M.push(K.wrapR||0),M.push(K.magFilter),M.push(K.minFilter),M.push(K.anisotropy),M.push(K.internalFormat),M.push(K.format),M.push(K.type),M.push(K.generateMipmaps),M.push(K.premultiplyAlpha),M.push(K.flipY),M.push(K.unpackAlignment),M.push(K.colorSpace),M.join()}function j(K,M){const G=i.get(K);if(K.isVideoTexture&&Gt(K),K.isRenderTargetTexture===!1&&K.isExternalTexture!==!0&&K.version>0&&G.__version!==K.version){const D=K.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,K,M);return}}else K.isExternalTexture&&(G.__webglTexture=K.sourceTexture?K.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function w(K,M){const G=i.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&G.__version!==K.version){H(G,K,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function Z(K,M){const G=i.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&G.__version!==K.version){H(G,K,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function O(K,M){const G=i.get(K);if(K.version>0&&G.__version!==K.version){Y(G,K,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}const P={[IA]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},z={[Be]:n.NEAREST,[G1]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},et={[Q1]:n.NEVER,[H1]:n.ALWAYS,[N1]:n.LESS,[Xu]:n.LEQUAL,[P1]:n.EQUAL,[v1]:n.GEQUAL,[L1]:n.GREATER,[B1]:n.NOTEQUAL};function it(K,M){if(M.type===$n&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===vl||M.magFilter===oa||M.magFilter===_i||M.minFilter===Mn||M.minFilter===vl||M.minFilter===oa||M.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(K,n.TEXTURE_WRAP_S,P[M.wrapS]),n.texParameteri(K,n.TEXTURE_WRAP_T,P[M.wrapT]),(K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY)&&n.texParameteri(K,n.TEXTURE_WRAP_R,P[M.wrapR]),n.texParameteri(K,n.TEXTURE_MAG_FILTER,z[M.magFilter]),n.texParameteri(K,n.TEXTURE_MIN_FILTER,z[M.minFilter]),M.compareFunction&&(n.texParameteri(K,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(K,n.TEXTURE_COMPARE_FUNC,et[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Be||M.minFilter!==oa&&M.minFilter!==_i||M.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(K,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,A.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function mt(K,M){let G=!1;K.__webglInit===void 0&&(K.__webglInit=!0,M.addEventListener("dispose",I));const D=M.source;let nt=u.get(D);nt===void 0&&(nt={},u.set(D,nt));const X=U(M);if(X!==K.__cacheKey){nt[X]===void 0&&(nt[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),nt[X].usedTimes++;const Mt=nt[K.__cacheKey];Mt!==void 0&&(nt[K.__cacheKey].usedTimes--,Mt.usedTimes===0&&R(M)),K.__cacheKey=X,K.__webglTexture=nt[X].texture}return G}function ct(K,M,G){return Math.floor(Math.floor(K/G)/M)}function ft(K,M,G,D){const X=K.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,D,M.data);else{X.sort((dt,bt)=>dt.start-bt.start);let Mt=0;for(let dt=1;dt<X.length;dt++){const bt=X[Mt],zt=X[dt],Pt=bt.start+bt.count,gt=ct(zt.start,M.width,4),ie=ct(bt.start,M.width,4);zt.start<=Pt+1&&gt===ie&&ct(zt.start+zt.count-1,M.width,4)===gt?bt.count=Math.max(bt.count,zt.start+zt.count-bt.start):(++Mt,X[Mt]=zt)}X.length=Mt+1;const pt=n.getParameter(n.UNPACK_ROW_LENGTH),Zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let dt=0,bt=X.length;dt<bt;dt++){const zt=X[dt],Pt=Math.floor(zt.start/4),gt=Math.ceil(zt.count/4),ie=Pt%M.width,L=Math.floor(Pt/M.width),kt=gt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),e.texSubImage2D(n.TEXTURE_2D,0,ie,L,kt,yt,G,D,M.data)}K.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function H(K,M,G){let D=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(D=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(D=n.TEXTURE_3D);const nt=mt(K,M),X=M.source;e.bindTexture(D,K.__webglTexture,n.TEXTURE0+G);const Mt=i.get(X);if(X.version!==Mt.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);const pt=ue.getPrimaries(ue.workingColorSpace),Zt=M.colorSpace===xA?null:ue.getPrimaries(M.colorSpace),Nt=M.colorSpace===xA||pt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let dt=d(M.image,!1,A.maxTextureSize);dt=pe(M,dt);const bt=s.convert(M.format,M.colorSpace),zt=s.convert(M.type);let Pt=J(M.internalFormat,bt,zt,M.colorSpace,M.isVideoTexture);it(D,M);let gt;const ie=M.mipmaps,L=M.isVideoTexture!==!0,kt=Mt.__version===void 0||nt===!0,yt=X.dataReady,Ut=f(M,dt);if(M.isDepthTexture)Pt=m(M.format===Xr,M.type),kt&&(L?e.texStorage2D(n.TEXTURE_2D,1,Pt,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,dt.width,dt.height,0,bt,zt,null));else if(M.isDataTexture)if(ie.length>0){L&&kt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ie[0].width,ie[0].height);for(let ut=0,st=ie.length;ut<st;ut++)gt=ie[ut],L?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,gt.width,gt.height,bt,zt,gt.data):e.texImage2D(n.TEXTURE_2D,ut,Pt,gt.width,gt.height,0,bt,zt,gt.data);M.generateMipmaps=!1}else L?(kt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,dt.width,dt.height),yt&&ft(M,dt,bt,zt)):e.texImage2D(n.TEXTURE_2D,0,Pt,dt.width,dt.height,0,bt,zt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Pt,ie[0].width,ie[0].height,dt.depth);for(let ut=0,st=ie.length;ut<st;ut++)if(gt=ie[ut],M.format!==Jn)if(bt!==null)if(L){if(yt)if(M.layerUpdates.size>0){const Ot=Hh(gt.width,gt.height,M.format,M.type);for(const ee of M.layerUpdates){const Me=gt.data.subarray(ee*Ot/gt.data.BYTES_PER_ELEMENT,(ee+1)*Ot/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,ee,gt.width,gt.height,1,bt,Me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,gt.width,gt.height,dt.depth,bt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Pt,gt.width,gt.height,dt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,gt.width,gt.height,dt.depth,bt,zt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Pt,gt.width,gt.height,dt.depth,0,bt,zt,gt.data)}else{L&&kt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ie[0].width,ie[0].height);for(let ut=0,st=ie.length;ut<st;ut++)gt=ie[ut],M.format!==Jn?bt!==null?L?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,gt.width,gt.height,bt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,gt.width,gt.height,bt,zt,gt.data):e.texImage2D(n.TEXTURE_2D,ut,Pt,gt.width,gt.height,0,bt,zt,gt.data)}else if(M.isDataArrayTexture)if(L){if(kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Pt,dt.width,dt.height,dt.depth),yt)if(M.layerUpdates.size>0){const ut=Hh(dt.width,dt.height,M.format,M.type);for(const st of M.layerUpdates){const Ot=dt.data.subarray(st*ut/dt.data.BYTES_PER_ELEMENT,(st+1)*ut/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,dt.width,dt.height,1,bt,zt,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,bt,zt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,dt.width,dt.height,dt.depth,0,bt,zt,dt.data);else if(M.isData3DTexture)L?(kt&&e.texStorage3D(n.TEXTURE_3D,Ut,Pt,dt.width,dt.height,dt.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,bt,zt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,dt.width,dt.height,dt.depth,0,bt,zt,dt.data);else if(M.isFramebufferTexture){if(kt)if(L)e.texStorage2D(n.TEXTURE_2D,Ut,Pt,dt.width,dt.height);else{let ut=dt.width,st=dt.height;for(let Ot=0;Ot<Ut;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Pt,ut,st,0,bt,zt,null),ut>>=1,st>>=1}}else if(ie.length>0){if(L&&kt){const ut=Je(ie[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ut.width,ut.height)}for(let ut=0,st=ie.length;ut<st;ut++)gt=ie[ut],L?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,bt,zt,gt):e.texImage2D(n.TEXTURE_2D,ut,Pt,bt,zt,gt);M.generateMipmaps=!1}else if(L){if(kt){const ut=Je(dt);e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ut.width,ut.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,zt,dt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,bt,zt,dt);E(M)&&S(D),Mt.__version=X.version,M.onUpdate&&M.onUpdate(M)}K.__version=M.version}function Y(K,M,G){if(M.image.length!==6)return;const D=mt(K,M),nt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+G);const X=i.get(nt);if(nt.version!==X.__version||D===!0){e.activeTexture(n.TEXTURE0+G);const Mt=ue.getPrimaries(ue.workingColorSpace),pt=M.colorSpace===xA?null:ue.getPrimaries(M.colorSpace),Zt=M.colorSpace===xA||Mt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const Nt=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,bt=[];for(let st=0;st<6;st++)!Nt&&!dt?bt[st]=d(M.image[st],!0,A.maxCubemapSize):bt[st]=dt?M.image[st].image:M.image[st],bt[st]=pe(M,bt[st]);const zt=bt[0],Pt=s.convert(M.format,M.colorSpace),gt=s.convert(M.type),ie=J(M.internalFormat,Pt,gt,M.colorSpace),L=M.isVideoTexture!==!0,kt=X.__version===void 0||D===!0,yt=nt.dataReady;let Ut=f(M,zt);it(n.TEXTURE_CUBE_MAP,M);let ut;if(Nt){L&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,ie,zt.width,zt.height);for(let st=0;st<6;st++){ut=bt[st].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const ee=ut[Ot];M.format!==Jn?Pt!==null?L?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot,0,0,ee.width,ee.height,Pt,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot,ie,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot,0,0,ee.width,ee.height,Pt,gt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot,ie,ee.width,ee.height,0,Pt,gt,ee.data)}}}else{if(ut=M.mipmaps,L&&kt){ut.length>0&&Ut++;const st=Je(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,ie,st.width,st.height)}for(let st=0;st<6;st++)if(dt){L?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,bt[st].width,bt[st].height,Pt,gt,bt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ie,bt[st].width,bt[st].height,0,Pt,gt,bt[st].data);for(let Ot=0;Ot<ut.length;Ot++){const Me=ut[Ot].image[st].image;L?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot+1,0,0,Me.width,Me.height,Pt,gt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot+1,ie,Me.width,Me.height,0,Pt,gt,Me.data)}}else{L?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Pt,gt,bt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ie,Pt,gt,bt[st]);for(let Ot=0;Ot<ut.length;Ot++){const ee=ut[Ot];L?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot+1,0,0,Pt,gt,ee.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot+1,ie,Pt,gt,ee.image[st])}}}E(M)&&S(n.TEXTURE_CUBE_MAP),X.__version=nt.version,M.onUpdate&&M.onUpdate(M)}K.__version=M.version}function at(K,M,G,D,nt,X){const Mt=s.convert(G.format,G.colorSpace),pt=s.convert(G.type),Zt=J(G.internalFormat,Mt,pt,G.colorSpace),Nt=i.get(M),dt=i.get(G);if(dt.__renderTarget=M,!Nt.__hasExternalTextures){const bt=Math.max(1,M.width>>X),zt=Math.max(1,M.height>>X);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,X,Zt,bt,zt,M.depth,0,Mt,pt,null):e.texImage2D(nt,X,Zt,bt,zt,0,Mt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,K),Et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,D,nt,dt.__webglTexture,0,Bt(M)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,D,nt,dt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(K,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,K),M.depthBuffer){const D=M.depthTexture,nt=D&&D.isDepthTexture?D.type:null,X=m(M.stencilBuffer,nt),Mt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=Bt(M);Et(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,X,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,X,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,X,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,K)}else{const D=M.textures;for(let nt=0;nt<D.length;nt++){const X=D[nt],Mt=s.convert(X.format,X.colorSpace),pt=s.convert(X.type),Zt=J(X.internalFormat,Mt,pt,X.colorSpace),Nt=Bt(M);G&&Et(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Zt,M.width,M.height):Et(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Zt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Zt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function F(K,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,K),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const D=i.get(M.depthTexture);D.__renderTarget=M,(!D.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const nt=D.__webglTexture,X=Bt(M);if(M.depthTexture.format===zr)Et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Xr)Et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function rt(K){const M=i.get(K),G=K.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==K.depthTexture){const D=K.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),D){const nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,D.removeEventListener("dispose",nt)};D.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=D}if(K.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const D=K.texture.mipmaps;D&&D.length>0?F(M.__webglFramebuffer[0],K):F(M.__webglFramebuffer,K)}else if(G){M.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[D]),M.__webglDepthbuffer[D]===void 0)M.__webglDepthbuffer[D]=n.createRenderbuffer(),xt(M.__webglDepthbuffer[D],K,!1);else{const nt=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[D];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,X)}}else{const D=K.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),xt(M.__webglDepthbuffer,K,!1);else{const nt=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(K,M,G){const D=i.get(K);M!==void 0&&at(D.__webglFramebuffer,K,K.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&rt(K)}function W(K){const M=K.texture,G=i.get(K),D=i.get(M);K.addEventListener("dispose",x);const nt=K.textures,X=K.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(D.__webglTexture===void 0&&(D.__webglTexture=n.createTexture()),D.__version=M.version,r.memory.textures++),X){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Zt=0;Zt<M.mipmaps.length;Zt++)G.__webglFramebuffer[pt][Zt]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let pt=0,Zt=nt.length;pt<Zt;pt++){const Nt=i.get(nt[pt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),r.memory.textures++)}if(K.samples>0&&Et(K)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const Zt=nt[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);const Nt=s.convert(Zt.format,Zt.colorSpace),dt=s.convert(Zt.type),bt=J(Zt.internalFormat,Nt,dt,Zt.colorSpace,K.isXRRenderTarget===!0),zt=Bt(K);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,bt,K.width,K.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),K.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(G.__webglDepthRenderbuffer,K,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture),it(n.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Zt=0;Zt<M.mipmaps.length;Zt++)at(G.__webglFramebuffer[pt][Zt],K,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt);else at(G.__webglFramebuffer[pt],K,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);E(M)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let pt=0,Zt=nt.length;pt<Zt;pt++){const Nt=nt[pt],dt=i.get(Nt);let bt=n.TEXTURE_2D;(K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(bt=K.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,dt.__webglTexture),it(bt,Nt),at(G.__webglFramebuffer,K,Nt,n.COLOR_ATTACHMENT0+pt,bt,0),E(Nt)&&S(bt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(pt=K.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,D.__webglTexture),it(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let Zt=0;Zt<M.mipmaps.length;Zt++)at(G.__webglFramebuffer[Zt],K,M,n.COLOR_ATTACHMENT0,pt,Zt);else at(G.__webglFramebuffer,K,M,n.COLOR_ATTACHMENT0,pt,0);E(M)&&S(pt),e.unbindTexture()}K.depthBuffer&&rt(K)}function Vt(K){const M=K.textures;for(let G=0,D=M.length;G<D;G++){const nt=M[G];if(E(nt)){const X=y(K),Mt=i.get(nt).__webglTexture;e.bindTexture(X,Mt),S(X),e.unbindTexture()}}}const It=[],Jt=[];function ot(K){if(K.samples>0){if(Et(K)===!1){const M=K.textures,G=K.width,D=K.height;let nt=n.COLOR_BUFFER_BIT;const X=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(K),pt=M.length>1;if(pt)for(let Nt=0;Nt<M.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const Zt=K.texture.mipmaps;Zt&&Zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Nt=0;Nt<M.length;Nt++){if(K.resolveDepthBuffer&&(K.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),K.stencilBuffer&&K.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[Nt]);const dt=i.get(M[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,G,D,0,0,G,D,nt,n.NEAREST),c===!0&&(It.length=0,Jt.length=0,It.push(n.COLOR_ATTACHMENT0+Nt),K.depthBuffer&&K.resolveDepthBuffer===!1&&(It.push(X),Jt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Jt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Nt=0;Nt<M.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[Nt]);const dt=i.get(M[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(K.depthBuffer&&K.resolveDepthBuffer===!1&&c){const M=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Bt(K){return Math.min(A.maxSamples,K.samples)}function Et(K){const M=i.get(K);return K.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(K){const M=r.render.frame;a.get(K)!==M&&(a.set(K,M),K.update())}function pe(K,M){const G=K.colorSpace,D=K.format,nt=K.type;return K.isCompressedTexture===!0||K.isVideoTexture===!0||G!==is&&G!==xA&&(ue.getTransfer(G)===me?(D!==Jn||nt!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Je(K){return typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement?(p.width=K.naturalWidth||K.width,p.height=K.naturalHeight||K.height):typeof VideoFrame<"u"&&K instanceof VideoFrame?(p.width=K.displayWidth,p.height=K.displayHeight):(p.width=K.width,p.height=K.height),p}this.allocateTextureUnit=V,this.resetTextureUnits=b,this.setTexture2D=j,this.setTexture2DArray=w,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=Tt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Et}function Sy(n,t){function e(i,A=xA){let s;const r=ue.getTransfer(A);if(i===ji)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bu)return n.BYTE;if(i===vu)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===RA)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===Fu)return n.ALPHA;if(i===Du)return n.RGB;if(i===Jn)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===Xl)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===pa)if(r===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===sc||i===rc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===sc)return r===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===pc||i===uc||i===hc||i===Sc||i===dc||i===kc||i===Ec||i===Jc||i===mc||i===yc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return r===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===Ic||i===Rc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===fc)return r===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===Tc||i===gc||i===Mc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===xc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`;class Ey{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new jh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ue({vertexShader:dy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jy extends As{constructor(t,e){super();const i=this;let A=null,s=1,r=null,o="local-floor",c=1,p=null,a=null,l=null,u=null,h=null,k=null;const d=typeof XRWebGLBinding<"u",E=new Ey,S={},y=e.getContextAttributes();let J=null,m=null;const f=[],I=[],x=new Qt;let g=null;const R=new vn;R.viewport=new de;const T=new vn;T.viewport=new de;const q=[R,T],b=new J0;let V=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=f[H];return Y===void 0&&(Y=new $c,f[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=f[H];return Y===void 0&&(Y=new $c,f[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=f[H];return Y===void 0&&(Y=new $c,f[H]=Y),Y.getHandSpace()};function j(H){const Y=I.indexOf(H.inputSource);if(Y===-1)return;const at=f[Y];at!==void 0&&(at.update(H.inputSource,H.frame,p||r),at.dispatchEvent({type:H.type,data:H.inputSource}))}function w(){A.removeEventListener("select",j),A.removeEventListener("selectstart",j),A.removeEventListener("selectend",j),A.removeEventListener("squeeze",j),A.removeEventListener("squeezestart",j),A.removeEventListener("squeezeend",j),A.removeEventListener("end",w),A.removeEventListener("inputsourceschange",Z);for(let H=0;H<f.length;H++){const Y=I[H];Y!==null&&(I[H]=null,f[H].disconnect(Y))}V=null,U=null,E.reset();for(const H in S)delete S[H];t.setRenderTarget(J),h=null,u=null,l=null,A=null,m=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||r},this.setReferenceSpace=function(H){p=H},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return l===null&&d&&(l=new XRWebGLBinding(A,e)),l},this.getFrame=function(){return k},this.getSession=function(){return A},this.setSession=async function(H){if(A=H,A!==null){if(J=t.getRenderTarget(),A.addEventListener("select",j),A.addEventListener("selectstart",j),A.addEventListener("selectend",j),A.addEventListener("squeeze",j),A.addEventListener("squeezestart",j),A.addEventListener("squeezeend",j),A.addEventListener("end",w),A.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(x),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,xt=null,F=null;y.depth&&(F=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?Xr:zr,xt=y.stencil?Dr:RA);const rt={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:s};l=this.getBinding(),u=l.createProjectionLayer(rt),A.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),m=new Ei(u.textureWidth,u.textureHeight,{format:Jn,type:ji,depthTexture:new ip(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const at={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(A,e,at),A.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),m=new Ei(h.framebufferWidth,h.framebufferHeight,{format:Jn,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(c),p=null,r=await A.requestReferenceSpace(o),ft.setContext(A),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(A!==null)return A.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function Z(H){for(let Y=0;Y<H.removed.length;Y++){const at=H.removed[Y],xt=I.indexOf(at);xt>=0&&(I[xt]=null,f[xt].disconnect(at))}for(let Y=0;Y<H.added.length;Y++){const at=H.added[Y];let xt=I.indexOf(at);if(xt===-1){for(let rt=0;rt<f.length;rt++)if(rt>=I.length){I.push(at),xt=rt;break}else if(I[rt]===null){I[rt]=at,xt=rt;break}if(xt===-1)break}const F=f[xt];F&&F.connect(at)}}const O=new Q,P=new Q;function z(H,Y,at){O.setFromMatrixPosition(Y.matrixWorld),P.setFromMatrixPosition(at.matrixWorld);const xt=O.distanceTo(P),F=Y.projectionMatrix.elements,rt=at.projectionMatrix.elements,Tt=F[14]/(F[10]-1),W=F[14]/(F[10]+1),Vt=(F[9]+1)/F[5],It=(F[9]-1)/F[5],Jt=(F[8]-1)/F[0],ot=(rt[8]+1)/rt[0],Bt=Tt*Jt,Et=Tt*ot,Gt=xt/(-Jt+ot),pe=Gt*-Jt;if(Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(pe),H.translateZ(Gt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),F[10]===-1)H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Je=Tt+Gt,K=W+Gt,M=Bt-pe,G=Et+(xt-pe),D=Vt*W/K*Je,nt=It*W/K*Je;H.projectionMatrix.makePerspective(M,G,D,nt,Je,K),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function et(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(A===null)return;let Y=H.near,at=H.far;E.texture!==null&&(E.depthNear>0&&(Y=E.depthNear),E.depthFar>0&&(at=E.depthFar)),b.near=T.near=R.near=Y,b.far=T.far=R.far=at,(V!==b.near||U!==b.far)&&(A.updateRenderState({depthNear:b.near,depthFar:b.far}),V=b.near,U=b.far),b.layers.mask=H.layers.mask|6,R.layers.mask=b.layers.mask&3,T.layers.mask=b.layers.mask&5;const xt=H.parent,F=b.cameras;et(b,xt);for(let rt=0;rt<F.length;rt++)et(F[rt],xt);F.length===2?z(b,R,T):b.projectionMatrix.copy(R.projectionMatrix),it(H,b,xt)};function it(H,Y,at){at===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(at.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=$r*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(b)},this.getCameraTexture=function(H){return S[H]};let mt=null;function ct(H,Y){if(a=Y.getViewerPose(p||r),k=Y,a!==null){const at=a.views;h!==null&&(t.setRenderTargetFramebuffer(m,h.framebuffer),t.setRenderTarget(m));let xt=!1;at.length!==b.cameras.length&&(b.cameras.length=0,xt=!0);for(let W=0;W<at.length;W++){const Vt=at[W];let It=null;if(h!==null)It=h.getViewport(Vt);else{const ot=l.getViewSubImage(u,Vt);It=ot.viewport,W===0&&(t.setRenderTargetTextures(m,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(m))}let Jt=q[W];Jt===void 0&&(Jt=new vn,Jt.layers.enable(W),Jt.viewport=new de,q[W]=Jt),Jt.matrix.fromArray(Vt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Vt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(It.x,It.y,It.width,It.height),W===0&&(b.matrix.copy(Jt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xt===!0&&b.cameras.push(Jt)}const F=A.enabledFeatures;if(F&&F.includes("depth-sensing")&&A.depthUsage=="gpu-optimized"&&d){l=i.getBinding();const W=l.getDepthInformation(at[0]);W&&W.isValid&&W.texture&&E.init(W,A.renderState)}if(F&&F.includes("camera-access")&&d){t.state.unbindTexture(),l=i.getBinding();for(let W=0;W<at.length;W++){const Vt=at[W].camera;if(Vt){let It=S[Vt];It||(It=new jh,S[Vt]=It);const Jt=l.getCameraImage(Vt);It.sourceTexture=Jt}}}}for(let at=0;at<f.length;at++){const xt=I[at],F=f[at];xt!==null&&F!==void 0&&F.update(xt,Y,p||r)}mt&&mt(H,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),k=null}const ft=new Yh;ft.setAnimationLoop(ct),this.setAnimationLoop=function(H){mt=H},this.dispose=function(){}}}const ds=new ti,my=new re;function yy(n,t){function e(E,S){E.matrixAutoUpdate===!0&&E.updateMatrix(),S.value.copy(E.matrix)}function i(E,S){S.color.getRGB(E.fogColor.value,xh(n)),S.isFog?(E.fogNear.value=S.near,E.fogFar.value=S.far):S.isFogExp2&&(E.fogDensity.value=S.density)}function A(E,S,y,J,m){S.isMeshBasicMaterial||S.isMeshLambertMaterial?s(E,S):S.isMeshToonMaterial?(s(E,S),l(E,S)):S.isMeshPhongMaterial?(s(E,S),a(E,S)):S.isMeshStandardMaterial?(s(E,S),u(E,S),S.isMeshPhysicalMaterial&&h(E,S,m)):S.isMeshMatcapMaterial?(s(E,S),k(E,S)):S.isMeshDepthMaterial?s(E,S):S.isMeshDistanceMaterial?(s(E,S),d(E,S)):S.isMeshNormalMaterial?s(E,S):S.isLineBasicMaterial?(r(E,S),S.isLineDashedMaterial&&o(E,S)):S.isPointsMaterial?c(E,S,y,J):S.isSpriteMaterial?p(E,S):S.isShadowMaterial?(E.color.value.copy(S.color),E.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function s(E,S){E.opacity.value=S.opacity,S.color&&E.diffuse.value.copy(S.color),S.emissive&&E.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(E.map.value=S.map,e(S.map,E.mapTransform)),S.alphaMap&&(E.alphaMap.value=S.alphaMap,e(S.alphaMap,E.alphaMapTransform)),S.bumpMap&&(E.bumpMap.value=S.bumpMap,e(S.bumpMap,E.bumpMapTransform),E.bumpScale.value=S.bumpScale,S.side===Gn&&(E.bumpScale.value*=-1)),S.normalMap&&(E.normalMap.value=S.normalMap,e(S.normalMap,E.normalMapTransform),E.normalScale.value.copy(S.normalScale),S.side===Gn&&E.normalScale.value.negate()),S.displacementMap&&(E.displacementMap.value=S.displacementMap,e(S.displacementMap,E.displacementMapTransform),E.displacementScale.value=S.displacementScale,E.displacementBias.value=S.displacementBias),S.emissiveMap&&(E.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,E.emissiveMapTransform)),S.specularMap&&(E.specularMap.value=S.specularMap,e(S.specularMap,E.specularMapTransform)),S.alphaTest>0&&(E.alphaTest.value=S.alphaTest);const y=t.get(S),J=y.envMap,m=y.envMapRotation;J&&(E.envMap.value=J,ds.copy(m),ds.x*=-1,ds.y*=-1,ds.z*=-1,J.isCubeTexture&&J.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),E.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(ds)),E.flipEnvMap.value=J.isCubeTexture&&J.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=S.reflectivity,E.ior.value=S.ior,E.refractionRatio.value=S.refractionRatio),S.lightMap&&(E.lightMap.value=S.lightMap,E.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,E.lightMapTransform)),S.aoMap&&(E.aoMap.value=S.aoMap,E.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,E.aoMapTransform))}function r(E,S){E.diffuse.value.copy(S.color),E.opacity.value=S.opacity,S.map&&(E.map.value=S.map,e(S.map,E.mapTransform))}function o(E,S){E.dashSize.value=S.dashSize,E.totalSize.value=S.dashSize+S.gapSize,E.scale.value=S.scale}function c(E,S,y,J){E.diffuse.value.copy(S.color),E.opacity.value=S.opacity,E.size.value=S.size*y,E.scale.value=J*.5,S.map&&(E.map.value=S.map,e(S.map,E.uvTransform)),S.alphaMap&&(E.alphaMap.value=S.alphaMap,e(S.alphaMap,E.alphaMapTransform)),S.alphaTest>0&&(E.alphaTest.value=S.alphaTest)}function p(E,S){E.diffuse.value.copy(S.color),E.opacity.value=S.opacity,E.rotation.value=S.rotation,S.map&&(E.map.value=S.map,e(S.map,E.mapTransform)),S.alphaMap&&(E.alphaMap.value=S.alphaMap,e(S.alphaMap,E.alphaMapTransform)),S.alphaTest>0&&(E.alphaTest.value=S.alphaTest)}function a(E,S){E.specular.value.copy(S.specular),E.shininess.value=Math.max(S.shininess,1e-4)}function l(E,S){S.gradientMap&&(E.gradientMap.value=S.gradientMap)}function u(E,S){E.metalness.value=S.metalness,S.metalnessMap&&(E.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,E.metalnessMapTransform)),E.roughness.value=S.roughness,S.roughnessMap&&(E.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,E.roughnessMapTransform)),S.envMap&&(E.envMapIntensity.value=S.envMapIntensity)}function h(E,S,y){E.ior.value=S.ior,S.sheen>0&&(E.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),E.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(E.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,E.sheenColorMapTransform)),S.sheenRoughnessMap&&(E.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,E.sheenRoughnessMapTransform))),S.clearcoat>0&&(E.clearcoat.value=S.clearcoat,E.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(E.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,E.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(E.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Gn&&E.clearcoatNormalScale.value.negate())),S.dispersion>0&&(E.dispersion.value=S.dispersion),S.iridescence>0&&(E.iridescence.value=S.iridescence,E.iridescenceIOR.value=S.iridescenceIOR,E.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(E.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,E.iridescenceMapTransform)),S.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),S.transmission>0&&(E.transmission.value=S.transmission,E.transmissionSamplerMap.value=y.texture,E.transmissionSamplerSize.value.set(y.width,y.height),S.transmissionMap&&(E.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,E.transmissionMapTransform)),E.thickness.value=S.thickness,S.thicknessMap&&(E.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=S.attenuationDistance,E.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(E.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(E.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=S.specularIntensity,E.specularColor.value.copy(S.specularColor),S.specularColorMap&&(E.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,E.specularColorMapTransform)),S.specularIntensityMap&&(E.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,E.specularIntensityMapTransform))}function k(E,S){S.matcap&&(E.matcap.value=S.matcap)}function d(E,S){const y=t.get(S).light;E.referencePosition.value.setFromMatrixPosition(y.matrixWorld),E.nearDistance.value=y.shadow.camera.near,E.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:A}}function fy(n,t,e,i){let A={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,J){const m=J.program;i.uniformBlockBinding(y,m)}function p(y,J){let m=A[y.id];m===void 0&&(k(y),m=a(y),A[y.id]=m,y.addEventListener("dispose",E));const f=J.program;i.updateUBOMapping(y,f);const I=t.render.frame;s[y.id]!==I&&(u(y),s[y.id]=I)}function a(y){const J=l();y.__bindingPointIndex=J;const m=n.createBuffer(),f=y.__size,I=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,f,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,J,m),m}function l(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const J=A[y.id],m=y.uniforms,f=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,J);for(let I=0,x=m.length;I<x;I++){const g=Array.isArray(m[I])?m[I]:[m[I]];for(let R=0,T=g.length;R<T;R++){const q=g[R];if(h(q,I,R,f)===!0){const b=q.__offset,V=Array.isArray(q.value)?q.value:[q.value];let U=0;for(let j=0;j<V.length;j++){const w=V[j],Z=d(w);typeof w=="number"||typeof w=="boolean"?(q.__data[0]=w,n.bufferSubData(n.UNIFORM_BUFFER,b+U,q.__data)):w.isMatrix3?(q.__data[0]=w.elements[0],q.__data[1]=w.elements[1],q.__data[2]=w.elements[2],q.__data[3]=0,q.__data[4]=w.elements[3],q.__data[5]=w.elements[4],q.__data[6]=w.elements[5],q.__data[7]=0,q.__data[8]=w.elements[6],q.__data[9]=w.elements[7],q.__data[10]=w.elements[8],q.__data[11]=0):(w.toArray(q.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,q.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,J,m,f){const I=y.value,x=J+"_"+m;if(f[x]===void 0)return typeof I=="number"||typeof I=="boolean"?f[x]=I:f[x]=I.clone(),!0;{const g=f[x];if(typeof I=="number"||typeof I=="boolean"){if(g!==I)return f[x]=I,!0}else if(g.equals(I)===!1)return g.copy(I),!0}return!1}function k(y){const J=y.uniforms;let m=0;const f=16;for(let x=0,g=J.length;x<g;x++){const R=Array.isArray(J[x])?J[x]:[J[x]];for(let T=0,q=R.length;T<q;T++){const b=R[T],V=Array.isArray(b.value)?b.value:[b.value];for(let U=0,j=V.length;U<j;U++){const w=V[U],Z=d(w),O=m%f,P=O%Z.boundary,z=O+P;m+=P,z!==0&&f-z<Z.storage&&(m+=f-z),b.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=m,m+=Z.storage}}}const I=m%f;return I>0&&(m+=f-I),y.__size=m,y.__cache={},this}function d(y){const J={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(J.boundary=4,J.storage=4):y.isVector2?(J.boundary=8,J.storage=8):y.isVector3||y.isColor?(J.boundary=16,J.storage=12):y.isVector4?(J.boundary=16,J.storage=16):y.isMatrix3?(J.boundary=48,J.storage=48):y.isMatrix4?(J.boundary=64,J.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),J}function E(y){const J=y.target;J.removeEventListener("dispose",E);const m=r.indexOf(J.__bindingPointIndex);r.splice(m,1),n.deleteBuffer(A[J.id]),delete A[J.id],delete s[J.id]}function S(){for(const y in A)n.deleteBuffer(A[y]);r=[],A={},s={}}return{bind:c,update:p,dispose:S}}class Iy{constructor(t={}){const{canvas:e=lk(),context:i=null,depth:A=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:p=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;const k=new Uint32Array(4),d=new Int32Array(4);let E=null,S=null;const y=[],J=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fA,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const m=this;let f=!1;this._outputColorSpace=Pn;let I=0,x=0,g=null,R=-1,T=null;const q=new de,b=new de;let V=null;const U=new wt(0);let j=0,w=e.width,Z=e.height,O=1,P=null,z=null;const et=new de(0,0,w,Z),it=new de(0,0,w,Z);let mt=!1;const ct=new Ua;let ft=!1,H=!1;const Y=new re,at=new Q,xt=new de,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Tt(){return g===null?O:1}let W=i;function Vt(C,B){return e.getContext(C,B)}try{const C={alpha:!0,depth:A,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:p,powerPreference:a,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",ut,!1),W===null){const B="webgl2";if(W=Vt(B,C),W===null)throw Vt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let It,Jt,ot,Bt,Et,Gt,pe,Je,K,M,G,D,nt,X,Mt,pt,Zt,Nt,dt,bt,zt,Pt,gt,ie;function L(){It=new UJ(W),It.init(),Pt=new Sy(W,It),Jt=new TJ(W,It,t,Pt),ot=new uy(W,It),Jt.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Bt=new GJ(W),Et=new $m,Gt=new hy(W,It,ot,Et,Jt,Pt,Bt),pe=new MJ(m),Je=new CJ(m),K=new f0(W),gt=new RJ(W,K),M=new jJ(W,K,Bt,gt),G=new OJ(W,M,K,Bt),dt=new KJ(W,Jt,Gt),pt=new gJ(Et),D=new _m(m,pe,Je,It,Jt,gt,pt),nt=new yy(m,Et),X=new ey,Mt=new oy(It),Nt=new IJ(m,pe,Je,ot,G,h,c),Zt=new cy(m,G,Jt),ie=new fy(W,Bt,Jt,ot),bt=new xJ(W,It,Bt),zt=new WJ(W,It,Bt),Bt.programs=D.programs,m.capabilities=Jt,m.extensions=It,m.properties=Et,m.renderLists=X,m.shadowMap=Zt,m.state=ot,m.info=Bt}L();const kt=new Jy(m,W);this.xr=kt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=It.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=It.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(w,Z,!1))},this.getSize=function(C){return C.set(w,Z)},this.setSize=function(C,B,_=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=C,Z=B,e.width=Math.floor(C*O),e.height=Math.floor(B*O),_===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(w*O,Z*O).floor()},this.setDrawingBufferSize=function(C,B,_){w=C,Z=B,O=_,e.width=Math.floor(C*_),e.height=Math.floor(B*_),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,B,_,$){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,B,_,$),ot.viewport(q.copy(et).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(it)},this.setScissor=function(C,B,_,$){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,B,_,$),ot.scissor(b.copy(it).multiplyScalar(O).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(C){ot.setScissorTest(mt=C)},this.setOpaqueSort=function(C){P=C},this.setTransparentSort=function(C){z=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,_=!0){let $=0;if(C){let v=!1;if(g!==null){const ht=g.texture.format;v=ht===$l||ht===_l||ht===zl}if(v){const ht=g.texture.type,qt=ht===ji||ht===RA||ht===Fr||ht===Dr||ht===Yl||ht===Fl,Kt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Dt=Kt.r,_t=Kt.g,vt=Kt.b;qt?(k[0]=Dt,k[1]=_t,k[2]=vt,k[3]=Ct,W.clearBufferuiv(W.COLOR,0,k)):(d[0]=Dt,d[1]=_t,d[2]=vt,d[3]=Ct,W.clearBufferiv(W.COLOR,0,d))}else $|=W.COLOR_BUFFER_BIT}B&&($|=W.DEPTH_BUFFER_BIT),_&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),X.dispose(),Mt.dispose(),Et.dispose(),pe.dispose(),Je.dispose(),G.dispose(),gt.dispose(),ie.dispose(),D.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Fi),kt.removeEventListener("sessionend",$d),Ws.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),f=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),f=!1;const C=Bt.autoReset,B=Zt.enabled,_=Zt.autoUpdate,$=Zt.needsUpdate,v=Zt.type;L(),Bt.autoReset=C,Zt.enabled=B,Zt.autoUpdate=_,Zt.needsUpdate=$,Zt.type=v}function ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){const B=C.target;B.removeEventListener("dispose",st),Ot(B)}function Ot(C){ee(C),Et.remove(C)}function ee(C){const B=Et.get(C).programs;B!==void 0&&(B.forEach(function(_){D.releaseProgram(_)}),C.isShaderMaterial&&D.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,_,$,v,ht){B===null&&(B=F);const qt=v.isMesh&&v.matrixWorld.determinant()<0,Kt=O2(C,B,_,$,v);ot.setMaterial($,qt);let Ct=_.index,Dt=1;if($.wireframe===!0){if(Ct=M.getWireframeAttribute(_),Ct===void 0)return;Dt=2}const _t=_.drawRange,vt=_.attributes.position;let ae=_t.start*Dt,Re=(_t.start+_t.count)*Dt;ht!==null&&(ae=Math.max(ae,ht.start*Dt),Re=Math.min(Re,(ht.start+ht.count)*Dt)),Ct!==null?(ae=Math.max(ae,0),Re=Math.min(Re,Ct.count)):vt!=null&&(ae=Math.max(ae,0),Re=Math.min(Re,vt.count));const Ne=Re-ae;if(Ne<0||Ne===1/0)return;gt.setup(v,$,Kt,_,Ct);let Ce,ge=bt;if(Ct!==null&&(Ce=K.get(Ct),ge=zt,ge.setIndex(Ce)),v.isMesh)$.wireframe===!0?(ot.setLineWidth($.wireframeLinewidth*Tt()),ge.setMode(W.LINES)):ge.setMode(W.TRIANGLES);else if(v.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),ot.setLineWidth(Ft*Tt()),v.isLineSegments?ge.setMode(W.LINES):v.isLineLoop?ge.setMode(W.LINE_LOOP):ge.setMode(W.LINE_STRIP)}else v.isPoints?ge.setMode(W.POINTS):v.isSprite&&ge.setMode(W.TRIANGLES);if(v.isBatchedMesh)if(v._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount,v._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ge.renderMultiDraw(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount);else{const Ft=v._multiDrawStarts,Oe=v._multiDrawCounts,he=v._multiDrawCount,Xn=Ct?K.get(Ct).bytesPerElement:1,Yr=Et.get($).currentProgram.getUniforms();for(let _n=0;_n<he;_n++)Yr.setValue(W,"_gl_DrawID",_n),ge.render(Ft[_n]/Xn,Oe[_n])}else if(v.isInstancedMesh)ge.renderInstances(ae,Ne,v.count);else if(_.isInstancedBufferGeometry){const Ft=_._maxInstanceCount!==void 0?_._maxInstanceCount:1/0,Oe=Math.min(_.instanceCount,Ft);ge.renderInstances(ae,Ne,Oe)}else ge.render(ae,Ne)};function Me(C,B,_){C.transparent===!0&&C.side===Se&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,Cl(C,B,_),C.side=zi,C.needsUpdate=!0,Cl(C,B,_),C.side=Se):Cl(C,B,_)}this.compile=function(C,B,_=null){_===null&&(_=C),S=Mt.get(_),S.init(B),J.push(S),_.traverseVisible(function(v){v.isLight&&v.layers.test(B.layers)&&(S.pushLight(v),v.castShadow&&S.pushShadow(v))}),C!==_&&C.traverseVisible(function(v){v.isLight&&v.layers.test(B.layers)&&(S.pushLight(v),v.castShadow&&S.pushShadow(v))}),S.setupLights();const $=new Set;return C.traverse(function(v){if(!(v.isMesh||v.isPoints||v.isLine||v.isSprite))return;const ht=v.material;if(ht)if(Array.isArray(ht))for(let qt=0;qt<ht.length;qt++){const Kt=ht[qt];Me(Kt,_,v),$.add(Kt)}else Me(ht,_,v),$.add(ht)}),S=J.pop(),$},this.compileAsync=function(C,B,_=null){const $=this.compile(C,B,_);return new Promise(v=>{function ht(){if($.forEach(function(qt){Et.get(qt).currentProgram.isReady()&&$.delete(qt)}),$.size===0){v(C);return}setTimeout(ht,10)}It.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ke=null;function yA(C){ke&&ke(C)}function Fi(){Ws.stop()}function $d(){Ws.start()}const Ws=new Yh;Ws.setAnimationLoop(yA),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(C){ke=C,kt.setAnimationLoop(C),C===null?Ws.stop():Ws.start()},kt.addEventListener("sessionstart",Fi),kt.addEventListener("sessionend",$d),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(B),B=kt.getCamera()),C.isScene===!0&&C.onBeforeRender(m,C,B,g),S=Mt.get(C,J.length),S.init(B),J.push(S),Y.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ct.setFromProjectionMatrix(Y,Gi,B.reversedDepth),H=this.localClippingEnabled,ft=pt.init(this.clippingPlanes,H),E=X.get(C,y.length),E.init(),y.push(E),kt.enabled===!0&&kt.isPresenting===!0){const ht=m.xr.getDepthSensingMesh();ht!==null&&wu(ht,B,-1/0,m.sortObjects)}wu(C,B,0,m.sortObjects),E.finish(),m.sortObjects===!0&&E.sort(P,z),rt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,rt&&Nt.addToRenderList(E,C),this.info.render.frame++,ft===!0&&pt.beginShadows();const _=S.state.shadowsArray;Zt.render(_,C,B),ft===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=E.opaque,v=E.transmissive;if(S.setupLights(),B.isArrayCamera){const ht=B.cameras;if(v.length>0)for(let qt=0,Kt=ht.length;qt<Kt;qt++){const Ct=ht[qt];e1($,v,C,Ct)}rt&&Nt.render(C);for(let qt=0,Kt=ht.length;qt<Kt;qt++){const Ct=ht[qt];t1(E,C,Ct,Ct.viewport)}}else v.length>0&&e1($,v,C,B),rt&&Nt.render(C),t1(E,C,B);g!==null&&x===0&&(Gt.updateMultisampleRenderTarget(g),Gt.updateRenderTargetMipmap(g)),C.isScene===!0&&C.onAfterRender(m,C,B),gt.resetDefaultState(),R=-1,T=null,J.pop(),J.length>0?(S=J[J.length-1],ft===!0&&pt.setGlobalState(m.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null};function wu(C,B,_,$){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)_=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ct.intersectsSprite(C)){$&&xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Y);const qt=G.update(C),Kt=C.material;Kt.visible&&E.push(C,qt,Kt,_,xt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ct.intersectsObject(C))){const qt=G.update(C),Kt=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xt.copy(C.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),xt.copy(qt.boundingSphere.center)),xt.applyMatrix4(C.matrixWorld).applyMatrix4(Y)),Array.isArray(Kt)){const Ct=qt.groups;for(let Dt=0,_t=Ct.length;Dt<_t;Dt++){const vt=Ct[Dt],ae=Kt[vt.materialIndex];ae&&ae.visible&&E.push(C,qt,ae,_,xt.z,vt)}}else Kt.visible&&E.push(C,qt,Kt,_,xt.z,null)}}const ht=C.children;for(let qt=0,Kt=ht.length;qt<Kt;qt++)wu(ht[qt],B,_,$)}function t1(C,B,_,$){const v=C.opaque,ht=C.transmissive,qt=C.transparent;S.setupLightsView(_),ft===!0&&pt.setGlobalState(m.clippingPlanes,_),$&&ot.viewport(q.copy($)),v.length>0&&Vl(v,B,_),ht.length>0&&Vl(ht,B,_),qt.length>0&&Vl(qt,B,_),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function e1(C,B,_,$){if((_.isScene===!0?_.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[$.id]===void 0&&(S.state.transmissionRenderTarget[$.id]=new Ei(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?Wi:ji,minFilter:_i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ht=S.state.transmissionRenderTarget[$.id],qt=$.viewport||q;ht.setSize(qt.z*m.transmissionResolutionScale,qt.w*m.transmissionResolutionScale);const Kt=m.getRenderTarget(),Ct=m.getActiveCubeFace(),Dt=m.getActiveMipmapLevel();m.setRenderTarget(ht),m.getClearColor(U),j=m.getClearAlpha(),j<1&&m.setClearColor(16777215,.5),m.clear(),rt&&Nt.render(_);const _t=m.toneMapping;m.toneMapping=fA;const vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),ft===!0&&pt.setGlobalState(m.clippingPlanes,$),Vl(C,_,$),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),It.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Re=0,Ne=B.length;Re<Ne;Re++){const Ce=B[Re],ge=Ce.object,Ft=Ce.geometry,Oe=Ce.material,he=Ce.group;if(Oe.side===Se&&ge.layers.test($.layers)){const Xn=Oe.side;Oe.side=Gn,Oe.needsUpdate=!0,n1(ge,_,$,Ft,Oe,he),Oe.side=Xn,Oe.needsUpdate=!0,ae=!0}}ae===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}m.setRenderTarget(Kt,Ct,Dt),m.setClearColor(U,j),vt!==void 0&&($.viewport=vt),m.toneMapping=_t}function Vl(C,B,_){const $=B.isScene===!0?B.overrideMaterial:null;for(let v=0,ht=C.length;v<ht;v++){const qt=C[v],Kt=qt.object,Ct=qt.geometry,Dt=qt.group;let _t=qt.material;_t.allowOverride===!0&&$!==null&&(_t=$),Kt.layers.test(_.layers)&&n1(Kt,B,_,Ct,_t,Dt)}}function n1(C,B,_,$,v,ht){C.onBeforeRender(m,B,_,$,v,ht),C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),v.onBeforeRender(m,B,_,$,C,ht),v.transparent===!0&&v.side===Se&&v.forceSinglePass===!1?(v.side=Gn,v.needsUpdate=!0,m.renderBufferDirect(_,B,$,v,C,ht),v.side=zi,v.needsUpdate=!0,m.renderBufferDirect(_,B,$,v,C,ht),v.side=Se):m.renderBufferDirect(_,B,$,v,C,ht),C.onAfterRender(m,B,_,$,v,ht)}function Cl(C,B,_){B.isScene!==!0&&(B=F);const $=Et.get(C),v=S.state.lights,ht=S.state.shadowsArray,qt=v.state.version,Kt=D.getParameters(C,v.state,ht,B,_),Ct=D.getProgramCacheKey(Kt);let Dt=$.programs;$.environment=C.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(C.isMeshStandardMaterial?Je:pe).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Dt===void 0&&(C.addEventListener("dispose",st),Dt=new Map,$.programs=Dt);let _t=Dt.get(Ct);if(_t!==void 0){if($.currentProgram===_t&&$.lightsStateVersion===qt)return A1(C,Kt),_t}else Kt.uniforms=D.getUniforms(C),C.onBeforeCompile(Kt,m),_t=D.acquireProgram(Kt,Ct),Dt.set(Ct,_t),$.uniforms=Kt.uniforms;const vt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(vt.clippingPlanes=pt.uniform),A1(C,Kt),$.needsLights=Z2(C),$.lightsStateVersion=qt,$.needsLights&&(vt.ambientLightColor.value=v.state.ambient,vt.lightProbe.value=v.state.probe,vt.directionalLights.value=v.state.directional,vt.directionalLightShadows.value=v.state.directionalShadow,vt.spotLights.value=v.state.spot,vt.spotLightShadows.value=v.state.spotShadow,vt.rectAreaLights.value=v.state.rectArea,vt.ltc_1.value=v.state.rectAreaLTC1,vt.ltc_2.value=v.state.rectAreaLTC2,vt.pointLights.value=v.state.point,vt.pointLightShadows.value=v.state.pointShadow,vt.hemisphereLights.value=v.state.hemi,vt.directionalShadowMap.value=v.state.directionalShadowMap,vt.directionalShadowMatrix.value=v.state.directionalShadowMatrix,vt.spotShadowMap.value=v.state.spotShadowMap,vt.spotLightMatrix.value=v.state.spotLightMatrix,vt.spotLightMap.value=v.state.spotLightMap,vt.pointShadowMap.value=v.state.pointShadowMap,vt.pointShadowMatrix.value=v.state.pointShadowMatrix),$.currentProgram=_t,$.uniformsList=null,_t}function i1(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=Pa.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function A1(C,B){const _=Et.get(C);_.outputColorSpace=B.outputColorSpace,_.batching=B.batching,_.batchingColor=B.batchingColor,_.instancing=B.instancing,_.instancingColor=B.instancingColor,_.instancingMorph=B.instancingMorph,_.skinning=B.skinning,_.morphTargets=B.morphTargets,_.morphNormals=B.morphNormals,_.morphColors=B.morphColors,_.morphTargetsCount=B.morphTargetsCount,_.numClippingPlanes=B.numClippingPlanes,_.numIntersection=B.numClipIntersection,_.vertexAlphas=B.vertexAlphas,_.vertexTangents=B.vertexTangents,_.toneMapping=B.toneMapping}function O2(C,B,_,$,v){B.isScene!==!0&&(B=F),Gt.resetTextureUnits();const ht=B.fog,qt=$.isMeshStandardMaterial?B.environment:null,Kt=g===null?m.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:is,Ct=($.isMeshStandardMaterial?Je:pe).get($.envMap||qt),Dt=$.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,_t=!!_.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),vt=!!_.morphAttributes.position,ae=!!_.morphAttributes.normal,Re=!!_.morphAttributes.color;let Ne=fA;$.toneMapped&&(g===null||g.isXRRenderTarget===!0)&&(Ne=m.toneMapping);const Ce=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,ge=Ce!==void 0?Ce.length:0,Ft=Et.get($),Oe=S.state.lights;if(ft===!0&&(H===!0||C!==T)){const Wn=C===T&&$.id===R;pt.setState($,C,Wn)}let he=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Oe.state.version||Ft.outputColorSpace!==Kt||v.isBatchedMesh&&Ft.batching===!1||!v.isBatchedMesh&&Ft.batching===!0||v.isBatchedMesh&&Ft.batchingColor===!0&&v.colorTexture===null||v.isBatchedMesh&&Ft.batchingColor===!1&&v.colorTexture!==null||v.isInstancedMesh&&Ft.instancing===!1||!v.isInstancedMesh&&Ft.instancing===!0||v.isSkinnedMesh&&Ft.skinning===!1||!v.isSkinnedMesh&&Ft.skinning===!0||v.isInstancedMesh&&Ft.instancingColor===!0&&v.instanceColor===null||v.isInstancedMesh&&Ft.instancingColor===!1&&v.instanceColor!==null||v.isInstancedMesh&&Ft.instancingMorph===!0&&v.morphTexture===null||v.isInstancedMesh&&Ft.instancingMorph===!1&&v.morphTexture!==null||Ft.envMap!==Ct||$.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==pt.numPlanes||Ft.numIntersection!==pt.numIntersection)||Ft.vertexAlphas!==Dt||Ft.vertexTangents!==_t||Ft.morphTargets!==vt||Ft.morphNormals!==ae||Ft.morphColors!==Re||Ft.toneMapping!==Ne||Ft.morphTargetsCount!==ge)&&(he=!0):(he=!0,Ft.__version=$.version);let Xn=Ft.currentProgram;he===!0&&(Xn=Cl($,B,v));let Yr=!1,_n=!1,Aa=!1;const we=Xn.getUniforms(),Si=Ft.uniforms;if(ot.useProgram(Xn.program)&&(Yr=!0,_n=!0,Aa=!0),$.id!==R&&(R=$.id,_n=!0),Yr||T!==C){ot.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(W,"projectionMatrix",C.projectionMatrix),we.setValue(W,"viewMatrix",C.matrixWorldInverse);const Nn=we.map.cameraPosition;Nn!==void 0&&Nn.setValue(W,at.setFromMatrixPosition(C.matrixWorld)),Jt.logarithmicDepthBuffer&&we.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&we.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,_n=!0,Aa=!0)}if(v.isSkinnedMesh){we.setOptional(W,v,"bindMatrix"),we.setOptional(W,v,"bindMatrixInverse");const Wn=v.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),we.setValue(W,"boneTexture",Wn.boneTexture,Gt))}v.isBatchedMesh&&(we.setOptional(W,v,"batchingTexture"),we.setValue(W,"batchingTexture",v._matricesTexture,Gt),we.setOptional(W,v,"batchingIdTexture"),we.setValue(W,"batchingIdTexture",v._indirectTexture,Gt),we.setOptional(W,v,"batchingColorTexture"),v._colorsTexture!==null&&we.setValue(W,"batchingColorTexture",v._colorsTexture,Gt));const di=_.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&dt.update(v,_,Xn),(_n||Ft.receiveShadow!==v.receiveShadow)&&(Ft.receiveShadow=v.receiveShadow,we.setValue(W,"receiveShadow",v.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Si.envMap.value=Ct,Si.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(Si.envMapIntensity.value=B.environmentIntensity),_n&&(we.setValue(W,"toneMappingExposure",m.toneMappingExposure),Ft.needsLights&&w2(Si,Aa),ht&&$.fog===!0&&nt.refreshFogUniforms(Si,ht),nt.refreshMaterialUniforms(Si,$,O,Z,S.state.transmissionRenderTarget[C.id]),Pa.upload(W,i1(Ft),Si,Gt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Pa.upload(W,i1(Ft),Si,Gt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&we.setValue(W,"center",v.center),we.setValue(W,"modelViewMatrix",v.modelViewMatrix),we.setValue(W,"normalMatrix",v.normalMatrix),we.setValue(W,"modelMatrix",v.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Wn=$.uniformsGroups;for(let Nn=0,Zu=Wn.length;Nn<Zu;Nn++){const Gs=Wn[Nn];ie.update(Gs,Xn),ie.bind(Gs,Xn)}}return Xn}function w2(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Z2(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(C,B,_){const $=Et.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Et.get(C.texture).__webglTexture=B,Et.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:_,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){const _=Et.get(C);_.__webglFramebuffer=B,_.__useDefaultFramebuffer=B===void 0};const Q2=W.createFramebuffer();this.setRenderTarget=function(C,B=0,_=0){g=C,I=B,x=_;let $=!0,v=null,ht=!1,qt=!1;if(C){const Ct=Et.get(C);if(Ct.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(W.FRAMEBUFFER,null),$=!1;else if(Ct.__webglFramebuffer===void 0)Gt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)Gt.rebindTextures(C,Et.get(C.texture).__webglTexture,Et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const vt=C.depthTexture;if(Ct.__boundDepthTexture!==vt){if(vt!==null&&Et.has(vt)&&(C.width!==vt.image.width||C.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(C)}}const Dt=C.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(qt=!0);const _t=Et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(_t[B])?v=_t[B][_]:v=_t[B],ht=!0):C.samples>0&&Gt.useMultisampledRTT(C)===!1?v=Et.get(C).__webglMultisampledFramebuffer:Array.isArray(_t)?v=_t[_]:v=_t,q.copy(C.viewport),b.copy(C.scissor),V=C.scissorTest}else q.copy(et).multiplyScalar(O).floor(),b.copy(it).multiplyScalar(O).floor(),V=mt;if(_!==0&&(v=Q2),ot.bindFramebuffer(W.FRAMEBUFFER,v)&&$&&ot.drawBuffers(C,v),ot.viewport(q),ot.scissor(b),ot.setScissorTest(V),ht){const Ct=Et.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,_)}else if(qt){const Ct=B;for(let Dt=0;Dt<C.textures.length;Dt++){const _t=Et.get(C.textures[Dt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Dt,_t.__webglTexture,_,Ct)}}else if(C!==null&&_!==0){const Ct=Et.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ct.__webglTexture,_)}R=-1},this.readRenderTargetPixels=function(C,B,_,$,v,ht,qt,Kt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qt!==void 0&&(Ct=Ct[qt]),Ct){ot.bindFramebuffer(W.FRAMEBUFFER,Ct);try{const Dt=C.textures[Kt],_t=Dt.format,vt=Dt.type;if(!Jt.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-$&&_>=0&&_<=C.height-v&&(C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Kt),W.readPixels(B,_,$,v,Pt.convert(_t),Pt.convert(vt),ht))}finally{const Dt=g!==null?Et.get(g).__webglFramebuffer:null;ot.bindFramebuffer(W.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,B,_,$,v,ht,qt,Kt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qt!==void 0&&(Ct=Ct[qt]),Ct)if(B>=0&&B<=C.width-$&&_>=0&&_<=C.height-v){ot.bindFramebuffer(W.FRAMEBUFFER,Ct);const Dt=C.textures[Kt],_t=Dt.format,vt=Dt.type;if(!Jt.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ae),W.bufferData(W.PIXEL_PACK_BUFFER,ht.byteLength,W.STREAM_READ),C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Kt),W.readPixels(B,_,$,v,Pt.convert(_t),Pt.convert(vt),0);const Re=g!==null?Et.get(g).__webglFramebuffer:null;ot.bindFramebuffer(W.FRAMEBUFFER,Re);const Ne=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await ck(W,Ne,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ae),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ht),W.deleteBuffer(ae),W.deleteSync(Ne),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,_=0){const $=Math.pow(2,-_),v=Math.floor(C.image.width*$),ht=Math.floor(C.image.height*$),qt=B!==null?B.x:0,Kt=B!==null?B.y:0;Gt.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,_,0,0,qt,Kt,v,ht),ot.unbindTexture()};const N2=W.createFramebuffer(),P2=W.createFramebuffer();this.copyTextureToTexture=function(C,B,_=null,$=null,v=0,ht=null){ht===null&&(v!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=v,v=0):ht=0);let qt,Kt,Ct,Dt,_t,vt,ae,Re,Ne;const Ce=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(_!==null)qt=_.max.x-_.min.x,Kt=_.max.y-_.min.y,Ct=_.isBox3?_.max.z-_.min.z:1,Dt=_.min.x,_t=_.min.y,vt=_.isBox3?_.min.z:0;else{const di=Math.pow(2,-v);qt=Math.floor(Ce.width*di),Kt=Math.floor(Ce.height*di),C.isDataArrayTexture?Ct=Ce.depth:C.isData3DTexture?Ct=Math.floor(Ce.depth*di):Ct=1,Dt=0,_t=0,vt=0}$!==null?(ae=$.x,Re=$.y,Ne=$.z):(ae=0,Re=0,Ne=0);const ge=Pt.convert(B.format),Ft=Pt.convert(B.type);let Oe;B.isData3DTexture?(Gt.setTexture3D(B,0),Oe=W.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Gt.setTexture2DArray(B,0),Oe=W.TEXTURE_2D_ARRAY):(Gt.setTexture2D(B,0),Oe=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,B.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,B.unpackAlignment);const he=W.getParameter(W.UNPACK_ROW_LENGTH),Xn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Yr=W.getParameter(W.UNPACK_SKIP_PIXELS),_n=W.getParameter(W.UNPACK_SKIP_ROWS),Aa=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ce.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Dt),W.pixelStorei(W.UNPACK_SKIP_ROWS,_t),W.pixelStorei(W.UNPACK_SKIP_IMAGES,vt);const we=C.isDataArrayTexture||C.isData3DTexture,Si=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){const di=Et.get(C),Wn=Et.get(B),Nn=Et.get(di.__renderTarget),Zu=Et.get(Wn.__renderTarget);ot.bindFramebuffer(W.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,Zu.__webglFramebuffer);for(let Gs=0;Gs<Ct;Gs++)we&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.get(C).__webglTexture,v,vt+Gs),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,ht,Ne+Gs)),W.blitFramebuffer(Dt,_t,qt,Kt,ae,Re,qt,Kt,W.DEPTH_BUFFER_BIT,W.NEAREST);ot.bindFramebuffer(W.READ_FRAMEBUFFER,null),ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(v!==0||C.isRenderTargetTexture||Et.has(C)){const di=Et.get(C),Wn=Et.get(B);ot.bindFramebuffer(W.READ_FRAMEBUFFER,N2),ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,P2);for(let Nn=0;Nn<Ct;Nn++)we?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,di.__webglTexture,v,vt+Nn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,di.__webglTexture,v),Si?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wn.__webglTexture,ht,Ne+Nn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Wn.__webglTexture,ht),v!==0?W.blitFramebuffer(Dt,_t,qt,Kt,ae,Re,qt,Kt,W.COLOR_BUFFER_BIT,W.NEAREST):Si?W.copyTexSubImage3D(Oe,ht,ae,Re,Ne+Nn,Dt,_t,qt,Kt):W.copyTexSubImage2D(Oe,ht,ae,Re,Dt,_t,qt,Kt);ot.bindFramebuffer(W.READ_FRAMEBUFFER,null),ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Si?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Oe,ht,ae,Re,Ne,qt,Kt,Ct,ge,Ft,Ce.data):B.isCompressedArrayTexture?W.compressedTexSubImage3D(Oe,ht,ae,Re,Ne,qt,Kt,Ct,ge,Ce.data):W.texSubImage3D(Oe,ht,ae,Re,Ne,qt,Kt,Ct,ge,Ft,Ce):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ht,ae,Re,qt,Kt,ge,Ft,Ce.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ht,ae,Re,Ce.width,Ce.height,ge,Ce.data):W.texSubImage2D(W.TEXTURE_2D,ht,ae,Re,qt,Kt,ge,Ft,Ce);W.pixelStorei(W.UNPACK_ROW_LENGTH,he),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Xn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Yr),W.pixelStorei(W.UNPACK_SKIP_ROWS,_n),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Aa),ht===0&&B.generateMipmaps&&W.generateMipmap(Oe),ot.unbindTexture()},this.initRenderTarget=function(C){Et.get(C).__webglFramebuffer===void 0&&Gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Gt.setTextureCube(C,0):C.isData3DTexture?Gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Gt.setTexture2DArray(C,0):Gt.setTexture2D(C,0),ot.unbindTexture()},this.resetState=function(){I=0,x=0,g=null,ot.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Ry="./views/place-1.d8cd774d6909.jpg",xy="./views/place-2.ef961cf1d8fe.jpg",Ty="./views/place-3.24dfb2d07fff.jpg",gy="./views/place-4.99ecb1358d20.jpg",My="./views/place-5.5a373b674dea.jpg",qy="./views/place-6.ea61517a5ec9.jpg",by="./views/place-7.0cf415aee695.jpg",Vy="./views/place-8.fefe272ec6f8.jpg",Cy="./views/place-9.b769b34d23f6.jpg",Uy="./views/place-10.83116f172d28.jpg",jy="./views/place-11.28f632fb7ac4.jpg",Wy="./views/place-12.1e0e1476792c.jpg",Gy="./views/place-13.61bd06b30133.jpg",Ky="./views/place-14.716a5cb08205.jpg",Oy="./views/place-15.1f2b89d41b65.jpg",wy="./views/place-16.ad4d524f40c3.jpg",Zy="./views/place-17.8c35830300c8.jpg",Qy="./views/place-18.8b13d9b6da51.jpg",Ny="./views/place-19.ffa284f77f07.jpg",Py="./views/place-20.f62bf829bb31.jpg",Ly="./views/place-21.2ebd828fac03.jpg",By="./views/place-22.c02525062a00.jpg",vy="./views/place-23.58b4da0a22a2.jpg",Hy="./views/place-24.46664ed27f75.jpg",Yy="./views/place-25.4642fd1f2bc4.jpg",Fy="./views/place-26.3a0fae0a49ca.jpg",Dy="./views/place-27.84871b6319f5.jpg",zy="./views/place-28.50805b37d224.jpg",Xy="./views/place-29.25eabacf3cf2.jpg",_y="./views/place-30.73dadcb04623.jpg",$y="./views/place-31.cf90e8f8ccfe.jpg",tf="./views/place-32.2544779a1e22.jpg",IS={type:"change"},Tp={type:"start"},RS={type:"end"},Ba=new Nc,xS=new rA,ef=Math.cos(70*De.DEG2RAD),tn=new Q,Kn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gp=1e-6;class nf extends m0{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ks.ROTATE,MIDDLE:Ks.DOLLY,RIGHT:Ks.PAN},this.touches={ONE:Os.ROTATE,TWO:Os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new ve,this._lastTargetPosition=new Q,this._quat=new ve().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vh,this._sphericalDelta=new vh,this._scale=1,this._panOffset=new Q,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new Q,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sf.bind(this),this._onPointerDown=Af.bind(this),this._onPointerUp=rf.bind(this),this._onContextMenu=hf.bind(this),this._onMouseWheel=lf.bind(this),this._onKeyDown=cf.bind(this),this._onTouchStart=pf.bind(this),this._onTouchMove=uf.bind(this),this._onMouseDown=of.bind(this),this._onMouseMove=af.bind(this),this._interceptControlDown=Sf.bind(this),this._interceptControlUp=df.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(IS),this.update(),this.state=Ie.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,A=this.maxAzimuthAngle;isFinite(i)&&isFinite(A)&&(i<-Math.PI?i+=Kn:i>Math.PI&&(i-=Kn),A<-Math.PI?A+=Kn:A>Math.PI&&(A-=Kn),i<=A?this._spherical.theta=Math.max(i,Math.min(A,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+A)/2?Math.max(i,this._spherical.theta):Math.min(A,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=tn.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new Q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const p=new Q(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(o),this.object.updateMatrixWorld(),r=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<ef?this.object.lookAt(this.target):(xS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane(xS,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>gp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gp||this._lastTargetPosition.distanceToSquared(this.target)>gp?(this.dispatchEvent(IS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Kn/60*this.autoRotateSpeed*t:Kn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const A=this.object.position;tn.copy(A).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),A=t-i.left,s=e-i.top,r=i.width,o=i.height;this._mouse.x=A/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._rotateStart.set(i,A)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._panStart.set(i,A)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,A=t.pageY-e.y,s=Math.sqrt(i*i+A*A);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),A=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(A,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._panEnd.set(i,A)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,A=t.pageY-e.y,s=Math.sqrt(i*i+A*A);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Af(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function sf(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function rf(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(RS),this.state=Ie.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function of(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ie.DOLLY;break;case Ks.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}break;case Ks.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Tp)}function af(n){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function lf(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(n.preventDefault(),this.dispatchEvent(Tp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(RS))}function cf(n){this.enabled!==!1&&this._handleKeyDown(n)}function pf(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Os.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ie.TOUCH_ROTATE;break;case Os.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case Os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ie.TOUCH_DOLLY_PAN;break;case Os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Tp)}function uf(n){switch(this._trackPointer(n),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ie.NONE}}function hf(n){this.enabled!==!1&&n.preventDefault()}function Sf(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function df(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const kf="./media/Above-the-cloud-sea.8e042c8a0387.m4a",Mp=3,pr=n=>n*Mp,WA=n=>n/Mp,fn=WA(1.74),ks=WA(9.81),TS=WA(2.26),oA=Mp,Ef=.184,gS=`
vec3 roseDye(vec2 p,float w){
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
      vec3 ground=vec3(.024,.104,.124);
      vec3 flower=vec3(.276,.487,.451);
      vec3 honey=vec3(.698,.415,.102);
      vec3 pearl=vec3(.731,.663,.429);
      vec3 panel=mix(ground,vec3(.116,.261,.259),smoothstep(.14,.975,age));
      if(age>.956)panel=mix(honey,pearl,.52);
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
      panel=mix(mix(vec3(.008,.01,.011),panel,face),ground*.57+flower*.139+pearl*.089,smoothstep(.015,.086,w));
  return panel;
}
`;function MS(n,t=!1){n.customProgramCacheKey=()=>t?"cloister-rose":"lancet-rose",n.onBeforeCompile=e=>{e.vertexShader=`varying vec2 lightUV;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      lightUV=uv;
    `),e.fragmentShader=gS+`varying vec2 lightUV;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 panel=roseDye(lightUV,max(fwidth(lightUV.x),fwidth(lightUV.y)));
      diffuseColor.rgb=panel;
    `).replace("#include <opaque_fragment>",`
      outgoingLight=clamp(outgoingLight*.384+panel*.396,vec3(0.),vec3(.618,.547,.424));
      #include <opaque_fragment>
    `)}}const tt=Math.PI*2,{sin:jt,cos:Yt,sqrt:Jf,hypot:aA,abs:hn,max:GA,min:Sn}=Math,ur=(n,t=0,e=1)=>Sn(e,GA(t,n)),Vn=(n,t,e)=>n+(t-n)*e;function ce(n){let t=n>>>0;return(e=0,i=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,e+(i-e)*(t/4294967296))}const Ye=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],ni=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],en=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],lA=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],nn=n=>en(n,1/(aA(n[0],n[1],n[2])||1)),Ht=(n,t,e,i,A)=>[n+e*jt(i),A,t+e*Yt(i)];function Lt(n,t,e=0){const i=jt(e),A=Yt(e);return(s,r,o)=>[n+A*s+i*o,r,t-i*s+A*o]}const Xt=(n,t)=>typeof n=="number"?n*t:en(n,t),xe=n=>new wt(n).toArray(),qS=[0,1,0],mf=[0,-1,0],va=157286;class bS{constructor(t,e,i,A){this.parent=t,this.material=e,this.wash=null,this.cast=i,this.receive=A,this.v=this.i=0,this.data=new Float32Array(va*11),this.index=new Uint32Array(va*2)}flush(){if(!this.v)return;const t=new ye,e=new Gk(this.data.slice(0,this.v*11),11);for(const[A,s,r]of[["position",3,0],["normal",3,3],["uv",2,6],["color",3,8]])t.setAttribute(A,new tp(e,s,r));t.setIndex(new Xe(this.index.slice(0,this.i),1)),t.computeBoundingSphere();const i=new fe(t,this.material);i.castShadow=this.cast,i.receiveShadow=this.receive,i.name=this.material.name,this.parent.add(i),this.v=this.i=0}put(t,e,i,A,s){const r=this.v++*11,o=this.data;o[r]=t[0],o[r+1]=t[1],o[r+2]=t[2],o[r+3]=e[0],o[r+4]=e[1],o[r+5]=e[2],o[r+6]=i,o[r+7]=A,typeof s=="number"?o[r+8]=o[r+9]=o[r+10]=s:(o[r+8]=s[0],o[r+9]=s[1],o[r+10]=s[2]),this.wash&&(o[r+8]*=this.wash[0],o[r+9]*=this.wash[1],o[r+10]*=this.wash[2])}face(t,e,i,A,s=1,r=null,o=null,c=null){this.v+4>va&&this.flush();const p=o?o[0]:nn(lA(ni(e,t),ni(A,t)));if(!r){const h=hn(p[1])>.68,k=h||hn(p[0])<hn(p[2])?0:2,d=h?2:1;r=[t[k],t[d],e[k],e[d],i[k],i[d],A[k],A[d]]}const a=this.v,l=this.i,u=this.index;this.put(t,p,r[0],r[1],c?c[0]:s),this.put(e,o?o[1]:p,r[2],r[3],c?c[1]:s),this.put(i,o?o[2]:p,r[4],r[5],c?c[2]:s),this.put(A,o?o[3]:p,r[6],r[7],c?c[3]:s),u[l]=a,u[l+1]=a+1,u[l+2]=a+2,u[l+3]=a,u[l+4]=a+2,u[l+5]=a+3,this.i+=6}tri(t,e,i,A=1,s=null,r=null,o=null){this.v+3>va&&this.flush();const c=s?s[0]:nn(lA(ni(e,t),ni(i,t)));o||(o=[t[0],t[2],e[0],e[2],i[0],i[2]]);const p=this.v;this.put(t,c,o[0],o[1],r?r[0]:A),this.put(e,s?s[1]:c,o[2],o[3],r?r[1]:A),this.put(i,s?s[2]:c,o[4],o[5],r?r[2]:A),this.index[this.i++]=p,this.index[this.i++]=p+1,this.index[this.i++]=p+2}}function N(n,t,e,i,A,s,r,o,c=1,p=1,a=0,l=1){const u=e-s/2,h=e+s/2,k=A-o/2,d=A+o/2,E=e-s*p/2,S=e+s*p/2,y=A-o*l/2+a,J=A+o*l/2+a,m=t(u,i,d),f=t(h,i,d),I=t(h,i,k),x=t(u,i,k),g=t(E,i+r,J),R=t(S,i+r,J),T=t(S,i+r,y),q=t(E,i+r,y);n.face(m,f,R,g,c),n.face(f,I,T,R,c),n.face(I,x,q,T,c),n.face(x,m,g,q,c),n.face(g,R,T,q,Xt(c,1.035)),n.face(x,I,f,m,Xt(c,.74))}function At(n,t,e,i,A,s=1,r=0,o=tt,c=!0){let p=i[0][0];for(let a=1;a<i.length;a++){const[l,u,h=1]=i[a-1],[k,d,E=1]=i[a],S=d-u,y=k-l,J=aA(y,S);if(J<1e-6)continue;const m=y/J,f=-S/J,I=(u+d)/2,x=Xt(s,h),g=Xt(s,E),R=x===g?null:[x,x,g,g];for(let T=0;T<A;T++){const q=Vn(r,o,T/A),b=Vn(r,o,(T+1)/A),V=[jt(q)*m,f,Yt(q)*m],U=[jt(b)*m,f,Yt(b)*m];if(d<1e-4||u<1e-4)d<1e-4?n.tri(Ht(t,e,u,q,l),Ht(t,e,u,b,l),[t,k,e],x,[V,U,qS]):n.tri([t,l,e],Ht(t,e,d,b,k),Ht(t,e,d,q,k),g,[mf,U,V]);else{const j=q*I,w=b*I;n.face(Ht(t,e,u,q,l),Ht(t,e,u,b,l),Ht(t,e,d,b,k),Ht(t,e,d,q,k),x,[j,p,w,p,w,p+J,j,p+J],c?[V,U,U,V]:null,R)}}p+=J}}function lt(n,t,e,i,A=i,s=1,r=5){const o=nn(ni(e,t)),c=hn(o[1])>.997?[1,0,0]:qS,p=nn(lA(c,o)),a=lA(p,o),l=aA(...ni(e,t)),u=k=>Ye(en(p,jt(k)),en(a,Yt(k)));let h=u(0);for(let k=1;k<=r;k++){const d=u(tt*k/r);n.face(Ye(t,en(h,i)),Ye(t,en(d,i)),Ye(e,en(d,A)),Ye(e,en(h,A)),s,[0,0,i,0,i,l,0,l],[h,d,d,h]),h=d}}function cA(n,t,e,i,A=1,s=0){const r=(o,c,p)=>{const a=c.map(([l,u])=>[e+l*A,u*A]);At(o,t,i,a,6,p,s,tt+s,!1)};r(n.brass,[[0,.082],[.057,.158],[.096,.211],[.136,.198]],.916),r(n.lamp,[[.128,.179],[.546,.238]],1),r(n.iron,[[.536,.232],[.569,.296],[.604,.288]],1.097),r(n.copper,[[.599,.294],[.697,.128],[.754,.058]],1.026),r(n.brass,[[.732,.06],[.782,.092],[.845,0]],1.049);for(let o=0;o<6;o++){const c=s+tt*o/6,p=(a,l)=>Ht(t,i,a*A,c,e+l*A);lt(n.iron,p(.193,.086),p(.249,.563),.017*A,.018*A,1,4),lt(n.brass,p(.295,.601),p(.068,.748),.011*A,.01*A,.942,4)}}function yf(){const t=ce(247196),e=new Uint8Array(256*256*4),i=[4,8,16,32,64,128,256].map(s=>{const r=Float32Array.from({length:s*s},()=>t(-1,1)),o=(c,p)=>r[c%s+p%s*s];return(c,p)=>{const a=c*s/256,l=p*s/256,u=a|0,h=l|0;let k=a-u,d=l-h;return k=k*k*(3-2*k),d=d*d*(3-2*d),Vn(Vn(o(u,h),o(u+1,h),k),Vn(o(u,h+1),o(u+1,h+1),k),d)}});for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(r+s*256)*4;let c=0,p=0;for(let a=0;a<i.length;a++){const l=i[a](r,s);c+=l*Math.pow(.68,a),p+=l*Math.pow(.82,6-a)}e[o]=255*ur(.5+.32*c),e[o+1]=255*ur(.5+.26*p),e[o+2]=Math.floor(255*t()),e[o+3]=255}const A=new ir(e,256,256);return A.minFilter=_i,A.magFilter=Mn,A.generateMipmaps=!0,A.wrapS=A.wrapT=IA,A.needsUpdate=!0,A}function ff(){const t=ce(783429),e=new Uint8Array(384*384*4),i=new Uint8Array(384*384*4);for(let s=0;s<895;s++){const r=t(0,384),o=t(0,384),c=t(0,tt),p=jt(c),a=Yt(c),l=t(.021,.046)*384,u=l*t(.317,.681),h=t(.457,1),k=t(.868,1.078),d=t(-.521,.541),E=t(-.386,.455);for(let S=Math.floor(o-l);S<o+l;S++)for(let y=Math.floor(r-l);y<r+l;y++){const J=y-r,m=S-o,f=(J*p+m*a)/l,I=(J*a-m*p)/u;if(Math.abs(f)**1.62+I*I>1)continue;const g=((y+384)%384+384*((S+384)%384))*4,R=ur(h*(.871+f*.15+(I>0?.102:0)+(hn(I)<.073?.12:0)));e[g]=255*ur(R*k),e[g+1]=255*R,e[g+2]=255*R*.913,e[g+3]=255;const T=d+(I>0?.263:-.263),q=E-.16*f,b=T*a+q*p,V=-T*p+q*a;i[g]=127.5*(1+b),i[g+1]=127.5*(1+V),i[g+2]=127.5*(1+Jf(GA(.001,1-b*b-V*V))),i[g+3]=255}}const A=s=>{const r=new ir(s,384,384);return r.wrapS=r.wrapT=IA,r.magFilter=Mn,r.minFilter=_i,r.generateMipmaps=!0,r.needsUpdate=!0,r};return{map:A(e),normalMap:A(i)}}async function If(n,t){const{tex:e,time:i}=n,[A,s,r,o,c,p]=await Promise.all([e("ivory",.303,.303),e("moss",.37,.37),e("stone",.31,.31),e("floor",.48,.48),e("grass",.32,.32),e("bark",.8,.8)]);n.mossFiber=s.map;const a=n.dustPattern=yf();function l(d,E,S="",y=!0,J=!0){const m=new jA({name:d,vertexColors:!0,...E});return S==="leadglass"?MS(m):S&&S!=="leaf"&&S!=="crown"?(m.onBeforeCompile=f=>{f.uniforms.stainMap={value:a},f.vertexShader=`varying vec3 vPriory;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPriory=position;`);const I=`
          vec2 wall = vec2(vPriory.x * .89 + vPriory.z * .31, vPriory.y);
          vec2 side = vec2(vPriory.z * .93 - vPriory.x * .35, vPriory.y);
          float rain = texture2D(stainMap, wall * vec2(.227,.023)).r
                     * texture2D(stainMap, side * vec2(.3,.010)).r;
          float grains = texture2D(stainMap, wall * .73 + side*.38).g;
          float grime = texture2D(stainMap, vPriory.xz * .112 + vPriory.y * vec2(.05,.028)).r;
        `,x=S==="jadeStone"?`
          vec2 slate=vPriory.xz+vPriory.y*vec2(.83,.25);
          vec3 dust=texture2D(stainMap,slate*.578).rgb;
          vec3 grain=texture2D(stainMap,slate*2.148).rgb;
          vec2 veinUV=slate*.162+.066*(dust.rg-.45)+.017*(grain.br-.47);
          float seam=abs(texture2D(stainMap,veinUV).x-.474);
          float quartz=1.-smoothstep(.006,.059,seam);
          diffuseColor.rgb*=.436+.584*dust.g+.322*grains+.324*grain.x;
          diffuseColor.rgb+=vec3(.046,.077,.072)*quartz*quartz*(.51+.6*dust.r);
        `:S==="leafGold"?`
          // Broken sheets of gold over a dark ochre bole. Hairline joints
          // and pitting leave small patches of substrate exposed.
          vec2 uvG=vec2(wall.x+side.x*.374,vPriory.y+.221*side.x);
          vec3 wear=texture2D(stainMap,uvG*1.573).rgb;
          vec2 seam=abs(fract(uvG*2.71+wear.r*.034)-.5);
          float leaf=1.-.31*smoothstep(.487,.5,max(seam.x,seam.y));
          float worn=smoothstep(.37,.818,.41*grime+.28*grains+.65*wear.x+.27*rain);
          vec3 foil=vec3(1.,.671,.212)*(.876+.523*wear.z);
          diffuseColor.rgb*=leaf*mix(foil,vec3(.289,.149,.046),worn*worn);
        `:S==="oldbrass"?`
          float bloom=smoothstep(.36,.75,.37*grains+.46*grime+.56*rain);
          diffuseColor.rgb *= mix(vec3(.63,.47,.31),vec3(.32,.48,.49),bloom*.69)*(.78+.4*grains);
        `:S==="copper"?`
          vec3 copperFine=texture2D(stainMap, vPriory.xz*.913 + vPriory.y*vec2(.84,.519)).rgb;
          vec3 copperPits=texture2D(stainMap, vPriory.xz*.231 + side*.48).rgb;
          float sea=smoothstep(.22,.718,copperFine.y*.29+copperPits.x*.41+rain*.667);
          float ox=smoothstep(.225,.698,.41*grime+.26*grains+.282*rain+.25*sea);
          vec3 rawMetal=mix(vec3(.076,.063,.043),vec3(.34,.226,.149),copperPits.x);
          vec3 green=mix(vec3(.079,.083,.076),vec3(.228,.267,.231),sea);
          diffuseColor.rgb *= mix(rawMetal,green,ox*.49)*(.643+.62*grains+.28*copperFine.z);
        `:S==="ground"?`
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
        `;f.fragmentShader=`uniform sampler2D stainMap;
varying vec3 vPriory;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+I+x)},m.customProgramCacheKey=()=>"upper-city-v2-"+S):(S==="leaf"||S==="crown")&&(m.onBeforeCompile=f=>{f.uniforms.tBreeze=i,f.vertexShader=`uniform float tBreeze;
`+f.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float w = sin(position.z*1.47 + position.x*.37 + tBreeze*1.51);
          transformed.xz += vec2(.032,.016) * sin(position.y*1.73+position.z*.42+tBreeze*2.32+w) * min(position.y,.93);
        `),S==="leaf"&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            diffuseColor.rgb *= .723 + .487 * vPrioryLeaf;
          `),f.vertexShader=`varying float vPrioryLeaf;
`+f.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vPrioryLeaf=uv.y;`),f.fragmentShader=`varying float vPrioryLeaf;
`+f.fragmentShader)},m.customProgramCacheKey=()=>"upper-city-"+S),new bS(t,m,y,J)}const u=(d,E,S)=>new wt().setRGB(d,E,S),h={gold:l("Worn gold leaf / burnished edge",{color:16775132,roughness:.293,metalness:.637,envMapIntensity:1.21,emissive:7947014,emissiveIntensity:.33,side:Se},"leafGold"),relic:l("Fractured limestone / incised dial",{...r,normalScale:new Qt(.77,.77),color:u(1.74,1.839,1.804),side:Se,roughness:.96},"ground"),enamel:l("Night jade / cloisonné",{color:2638918,metalness:.247,roughness:.472,side:Se},"jadeStone"),aether:l("Sunstone / inlaid pearl",{color:16772533,emissive:16767118,emissiveIntensity:.71,metalness:.26,roughness:.29,side:Se},"",!1),prism:l("Aquamarine / sacred crystal",{color:9883344,emissive:7587529,emissiveIntensity:.436,roughness:.143,metalness:.42,envMapIntensity:1.56,side:Se},"",!1),linen:l("Dyed flax / banners",{side:Se,roughness:.93}),oak:l("Seasoned oak / joinery",{...p,color:u(1.84,1.58,1.3),roughness:.85}),shell:l("Ashlar / high hall",{...A,normalScale:new Qt(.73,.73),color:u(1.63,1.66,1.94)},"walls"),trim:l("Dressed limestone / reveals",{...A,color:u(1.49,1.46,1.71),normalScale:new Qt(.43,.43)},"walls"),terrace:l("Foundation / paving",{...o,color:u(1.76,2.05,2.19)},"ground"),dark:l("Plinths / shaded courses",{...r,color:u(1.95,2.13,2.41)},"walls"),moss:l("Lichen / coping",{...s,color:u(1.04,1.35,.69)},"ground"),bed:l("Herb garden / cover",{...c,color:u(.49,.77,.42)},"ground",!1),birch:l("Silver birch / papery bark",{...p,normalScale:new Qt(.51,.38),roughness:.95}),rootwood:l("Ancient roots / wet heartwood",{...p,color:u(.736,.693,.554),roughness:.938}),bark:l("Bentwood and bark",{...p,color:u(1.1,1.1,.85)}),copper:l("Oxidised metal / domes",{color:12632756,roughness:.578,metalness:.39},"copper"),brass:l("Cast bronze / gilded edges",{color:10323814,side:Se,roughness:.68,metalness:.46},"oldbrass"),iron:l("Lead / wrought fittings",{color:3747363,roughness:.5,metalness:.48}),glass:l("Leaded rose glass",{roughness:.39,side:Se,metalness:.036,envMapIntensity:.28},"leadglass",!1),lamp:l("Amber lanterns",{color:16764272,emissive:16755019,emissiveIntensity:1.26,roughness:.188},"",!1),crown:l("Interior leaf clusters",{side:Se,roughness:.843,alphaTest:.503,...ff()},"crown"),foliage:l("Hanging ivy / grove",{side:Se,roughness:.84},"leaf"),grass:l("Grass / wildflowers",{side:Se,roughness:.85},"leaf",!1)};h.rootwood.material.onBeforeCompile=d=>{d.uniforms.colony={value:a},d.uniforms.poolMoss={value:s.map},d.vertexShader=`varying vec2 rootUv;
`+d.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 rootUv=uv;`),d.fragmentShader=`varying vec2 rootUv;uniform sampler2D colony,poolMoss;
`+d.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float ridge=texture2D(colony,rootUv*.372).r;
      vec3 velvet=texture2D(poolMoss,rootUv*.613).rgb;
      float mossEdge=smoothstep(.782,1.04,ridge*.65+vColor.g*.563);
      diffuseColor.rgb=mix(diffuseColor.rgb,velvet*vec3(.368,.567,.382),mossEdge);
    `)},h.rootwood.material.customProgramCacheKey=()=>"rooted-abbey",h.aether.material.onBeforeCompile=d=>{d.uniforms.solarPulse=i,d.vertexShader=`varying float glint;uniform float solarPulse;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      glint=.893+.277*sin(.924*solarPulse+.211*position.x+.116*position.z);
    `),d.fragmentShader=`varying float glint;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=glint;
    `)},h.aether.material.customProgramCacheKey=()=>"inlaid-sunstone",h.prism.material.onBeforeCompile=d=>{d.uniforms.driftTime=i,d.vertexShader=`uniform float driftTime;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float lift=.836*driftTime+.163*position.x+.113*position.z;
      transformed.y+=.114*sin(lift);
    `),d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=.081+1.28*vColor.rgb;
    `)},h.prism.material.customProgramCacheKey=()=>"faceted-crystal";const k=h.birch.material;return k.customProgramCacheKey=()=>"woodland-birch",k.onBeforeCompile=d=>{d.uniforms.scars={value:a},d.fragmentShader=`uniform sampler2D scars;
`+d.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 barkUV = vMapUv * vec2(.48, 1.86);
      float knot = texture2D(scars,barkUV*vec2(1.3,.51)).g;
      float stripe = texture2D(scars,barkUV*vec2(1.63,4.2)+.09*knot).r;
      float flakes = smoothstep(.64,.82,stripe*.79+knot*.3);
      vec3 silver = vec3(.48,.456,.377)*(.66+knot*.78);
      diffuseColor.rgb = mix(silver+.56*diffuseColor.rgb, diffuseColor.rgb*.69, flakes);
    `)},h.flush=()=>{for(const d of Object.values(h))d instanceof bS&&d.flush()},h}const{cos:qp,sin:hr,atan2:Rf}=Math;function xf(n,t){n.nests=[];const e=new un;e.name="Cornice rookeries",n.scene.add(e),t.flush();for(const A of Object.values(t))A.parent&&(A.parent=e);const i=ce(971632);for(const A of[13,2,4,6,7,9,11,24,26,29,31,32]){const s=n.halls[A],r=Rf(s.x,s.z)+.047*hr(A),o=s.datum+s.H+.079,c=s.x+(s.r+1.286)*hr(r),p=s.z+(s.r+1.286)*qp(r),a=Lt(c,p,r),l=i(.317,.404);N(t.trim,a,0,o-.208,-.414,1.21,.179,1.971,.813,.91),N(t.dark,a,0,o-.292,-.39,1.034,.109,1.747,.727);for(const u of[-1,1]){lt(t.trim,a(.336*u,o-1.79,-1.385),a(.336*u,o-.24,.267),.136,.114,.649,7),N(t.trim,a,u*.52,o-.134,-.337,.126,.184,1.83,.784),N(t.gold,a,u*.52,o-.069,.583,.137,.037,.072,.926);for(let h=0;h<5;h++){const k=i(.168,.682);lt(t.moss,a(u*.507,o,.426-h*.154),a(u*.605,o-k,.667-h*.178),.039,.008,.569,5)}}At(t.moss,c,p,[[o-.062,l*.86],[o+.04,l],[o+.087,l*.896],[o+.055,l*.665],[o+.048,0]],23,.72);for(let u=0;u<115;u++){const h=u*2.399964,k=i(.012,.171),d=(.768+k)*l+i(-.046,.053),E=x=>a((d+.014*hr(x*3))*hr(h+x),o+k+.021*hr(u+x*2.2),d*qp(h+x)),S=i(.443,1.28),y=i(.009,.019),J=u%4?t.oak:t.bark,m=E(i(-.889,-.467)),f=E(0),I=E(i(.36,1.16));lt(J,m,f,y*.66,y,S,4),lt(J,f,I,y,y*.273,S,4),u%4===0&&lt(J,f,a(l*1.297*hr(h+.421),o+k+.047,l*1.185*qp(h+.421)),y*.58,.001,S,4)}for(let u=0;u<3;u++){const[h,k,d]=a(-.089+u*.063,o+.081,-.079-.046*(u%2));At(t.shell,h,d,[[k-.033,.011],[k-.019,.032],[k+.006,.037],[k+.029,.031],[k+.052,0]],10,[1.17,1.67,1.93])}n.nests.push({id:A,x:c,y:o+.116,z:p,a:r})}t.flush()}function Tf(n){const t=Lt(n.x,n.z,n.a);return[t(-.917,n.y+.568,.857),t(.031,n.y+.091,.02)]}const{sin:qe,cos:dn,max:VS,PI:Sr,atan2:gf}=Math,{smoothstep:Es}=De,bp=Q;function Mf(){const n=[],t=[],e=[],i=[];function a(k,d,E,S,y=0){return n.push(k,d,E),t.push(...new wt(S).toArray()),e.push(y),e.length-1}function l(k,d,E,S,y,J,m,f=0,I=8,x=0){for(let R=0;R<=6;R++)for(let T=0;T<=I;T++){const q=tt*T/I,b=Sr*R/6,V=qe(b)*(1-x*dn(b)),U=a(k+S*dn(q)*V,d+y*qe(q)*V,E+J*dn(b),m,f);T&&R&&i.push(U-I-2,U-1,U,U,U-I-1,U-I-2)}}function u(k,d,E,S,y,J=1){const m=a(...k,y,J);for(const f of[d,E,S])a(...f,y,J);i.push(m,m+1,m+2,m,m+2,m+3)}l(0,0,0,.161,.168,.452,15657693,0,12,.26),l(0,.071,-.062,.17,.118,.374,10333885,0,12),l(0,.085,.265,.115,.136,.183,16777203,2,10),l(0,.165,.388,.128,.132,.157,16777203,2,12),l(0,.141,.564,.063,.048,.164,13802063,2,8,.41),l(0,.123,.682,.026,.021,.057,9787186,2,6,.33);for(const k of[-1,1]){l(.113*k,.189,.425,.018,.021,.023,1385784,2),l(.126*k,.195,.436,.006,.006,.006,16777203,2),l(.073*k,-.172,-.064,.013,.147,.018,13802063,3,5),l(.071*k,-.314,-.021,.038,.013,.091,13802063,3,5);const d=(y,J,m)=>[y*k,J,m],E=y=>[.085+1.236*y,.095+.079*qe(y*Sr),.227+.151*qe(y*3.8)-.332*y*y],S=(y,J,m)=>{const[f,I,x]=E(y);return d(f+m+J*(.031+.136*y),I-J*.071,x-J*(.414*(1-y*y)+.108))};for(let y=0;y<19;y++){const J=y/19,m=(y+1)/19,f=y>13?2701642:y%2?11648971:10333885;u(S(J,0,0),S(m,0,0),S(m,.73,0),S(J,.73,0),f),u(S(J,.6,0),S(m,.6,0),S(m,1,-.013),S(J,1.036,.011),y>11?1385784:y%2?15657693:10333885),y>15&&u(S(J,.76,0),S(m,.76,0),S(m,.84,0),S(J,.85,0),15657693)}for(let y=0;y<5;y++){const J=.037*y;u(d(.014,.02,-.301),d(.092,.02,-.291),d(J+.047,.005,-.682+.072*y/5),d(J,.005,-.707+.072*y/5),y%2?16777203:10333885,0)}}const h=new ye;return h.setAttribute("position",new $t(n,3)),h.setAttribute("color",new $t(t,3)),h.setAttribute("part",new $t(e,1)),h.setIndex(i),h}function qf(){return new Ue({side:Se,vertexColors:!0,vertexShader:`
    attribute float part;
    attribute vec4 motion;
    varying vec3 pigment,wp;
    void main(){
      vec3 p=position;
      float phase=motion.x,fold=motion.z;
      if(part==1.){
        float wing=sign(p.x),span=abs(p.x);
        float flap=.154+motion.y*.744*sin(phase);
        float fore=flap+.24+.33*motion.y*sin(phase-.88);
        float wrist=max(0.,span-.654);
        float elbow=span-wrist;
        p.x=wing*(cos(flap)*elbow+cos(fore)*wrist);
        p.y+=sin(flap)*elbow+sin(fore)*wrist;
        vec3 rest=vec3(wing*(.122+.058*sin(2.64*span)-.057*wrist),.087-.09*span+.09*p.z,.08-.532*span+.381*p.z);
        p=mix(p,rest,fold);
      }else if(part==2.){
        float turn=fold*(.418*sin(phase*.164)+.309*cos(.105*phase));
        p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*(p.xz-vec2(0.,.257))+vec2(0.,.257);
        p.y+=fold*(.052+.023*sin(.324*phase));
      }else if(part==3.){
        p.yz=mix(vec2(-.056+p.y*.22,-.231+p.y*.53),p.yz,smoothstep(.0,.67,fold));
      }
      pigment=color*motion.w;
      wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`
    varying vec3 pigment,wp;
    void main(){
      vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
      float l=max(0.,dot(n,vec3(.753,.58,.365)));
      vec3 light=vec3(.34,.396,.467)*(.883+.22*n.y)+vec3(1.87,1.61,1.33)*l;
      gl_FragColor=vec4(light*pigment,1.);
    }`})}const Vp=[[158,108,21,.095,.051],[202,67,17,.79,-.042],[118,131,16,-.62,.066],[173,91,18,2.61,-.058],[217,26,15,-1.05,.042],[138,119,14,-2.12,.058]];function CS(n,t){const e=t%2?1:-1,i=[[0,0,0],[.17,1.22,4.2],[1.1,4.6,10],[11,10,22],[21,18,38],[20,21,58],[1,23,69],[-20,19,54],[-20,16,37],[-8,11,20],[-.71,3.19,8],[0,.53,2.55],[0,0,0]],A=new cp(i.map(([l,u,h])=>new bp(n.x+dn(n.a)*l*e+qe(n.a)*h,n.y+.101+u,n.z-qe(n.a)*l*e+dn(n.a)*h))),s=39+t%5*5.327,r=10+t%3*2.514,o=new bp,c=new bp,p=A.points[0],a={p:o};return l=>{const u=((l-24.7+t*18.91)%s+s)%s,h=VS(0,(u-r)/(s-r)),k=.079,E=(h<k?h*h/(2*k):h>1-k?1-k-(1-h)**2/(2*k):h-k/2)/(1-k);u<=r?o.copy(p):A.getPointAt(E,o),A.getTangentAt(E,c);const S=u<r?1-Es(u,r-.64,r):Es(h,.933,.999);return a.yaw=u<r?n.a+Sr*(1-Es(u,.88,r-.89)):gf(c.x,c.z),a.pitch=u<r?0:-Math.asin(c.y)*(1-S)*.77-.28*S*(1-S),a.bank=e*qe(Sr*h)*.42,a.fold=S,a.activity=u<r?1-S:VS(.57+.402*qe(l*1.22+t),1-Es(h,.11,.28),Es(h,.83,.96)),a.perched=u<r-.64,a}}function Cp(n){const[t,e,,i,A]=Vp[0],s=n-25.5,r=i+A*s,o=e+3.3*qe(.27*s),c=t+3.22*qe(.13*s);return[[(c+8)*qe(r-.143),o+3.72,(c+8)*dn(r-.143)],[(c-4)*qe(r-.038),o-1.16,(c-4)*dn(r-.038)]]}async function bf(n){const t=ce(77131),e=Mf(),i=new oo(new Float32Array(640),4);i.setUsage(_u),e.setAttribute("motion",i);const A=new UA(e,qf(),160);A.name="Ivory kites • thermal flocks and returning parents",A.instanceMatrix.setUsage(_u),A.frustumCulled=!1,A.userData.noBake=!0,n.scene.add(A);const s=[];Vp.forEach(([a,l,u,h,k],d)=>{for(let E=0;E<u;E++){const S=Math.floor((E+1)/2),y=E%2?1:-1;s.push({r:a+y*S*2.254+t(-.56,.56),a:h-Math.sign(k)*S*3.13/a+t(-.004,.004),speed:k,y:l+.31*S+t(-1.58,1.58),i:E,size:t(.852,1.28),seed:t(0,tt),group:d})}});const r=new ze,o=[];let c=0;const p=(a,l,u,h,k,d,E,S,y,J,m)=>{r.position.set(a,l,u),r.rotation.set(k,h,d,"YXZ"),r.scale.setScalar(WA(E)),r.updateMatrix(),A.setMatrixAt(c,r.matrix),i.setXYZW(c++,S,y,J,m)};n.updates.push(a=>{!o.length&&n.nests&&n.nests.forEach((u,h)=>o.push(CS(u,h))),c=0;const l=a-25.5;for(const u of s){const h=.341*l+u.seed,k=u.a+l*u.speed+.009*qe(.74*h),d=u.r+3.22*qe(.13*l+u.group)+.83*dn(h),E=u.y+3.3*qe(.27*l+u.group)+1.18*dn(h*.917),S=.154*qe(2*h)+Math.sign(u.speed)*.192;p(d*qe(k),E,d*dn(k),k+Math.sign(u.speed)*Sr*.5,.084*dn(h),S,u.size,10.21*a/u.size+u.seed,.067+.891*Es(qe(h*2.4),-.16,.74),0,.839)}for(let u=0;u<3;u++){const h=.56*l+u*2.27,k=.095+l*.051-[.114,.089,.103][u]+.004*qe(h),d=158+3.22*qe(.13*l)+[4.08,5.83,.13][u]+.62*dn(h),E=108+3.3*qe(.27*l)+[2.16,1.34,2.22][u]+.377*qe(h);p(d*qe(k),E,d*dn(k),k+Sr*.5+.059*dn(h),-.063*qe(h),.237*dn(h),1.357-u*.097,10.178*a+u,.07+.743*Es(dn(h),-.28,.77),0,.733)}o.forEach((u,h)=>{const{p:k,yaw:d,pitch:E,bank:S,activity:y,fold:J}=u(a);if(p(k.x,k.y,k.z,d,E,S,.944,12.22*a+h,y,J,.93),h%3===0){const m=n.nests[h];p(m.x+dn(m.a)*.207,m.y+.066,m.z-qe(m.a)*.207,m.a-1.44,0,0,.71,9.17*a,0,1,.687)}}),A.count=c,A.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0})}const Vf=Object.freeze(Object.defineProperty({__proto__:null,buildLife:bf,colonyRoute:CS,flockView:Cp,groups:Vp},Symbol.toStringTag,{value:"Module"})),dr=[{start:.106,spout:.417,end:.181,middle:111.16},{start:1.414,spout:.993,end:1.141,middle:108.49},{start:2.477,spout:2.127,end:2.367,middle:110.71},{start:-1.203,spout:-1.469,end:-1.745,middle:111.08},{start:-2.386,spout:-2.737,end:-3.016,middle:108.26}],KA=dr.flatMap(n=>[{tier:2,y:81,a:n.start,b:n.spout,r:82.25,lip:93.84,target:n.middle,level:58.164},{tier:1,y:58,a:n.spout,b:n.end,r:n.middle,lip:119.83,target:133.7,level:32.66}]);function Up(n,t,e=0){return n>0&&dr.some(i=>Math.abs(Math.atan2(Math.sin(t-(n===2?i.spout:i.end)),Math.cos(t-(n===2?i.spout:i.end))))*(n===2?88:115)<1.32+e)}function Hn(n,t,e,i=0){if(!n)return!1;const A=Math.hypot(t,e);if(A<(n===2?81:107)-2-i)return!1;const s=Math.atan2(t,e);for(const{tier:r,a:o,b:c,r:p,lip:a}of KA)if(n===r&&(Math.abs(p-A)<1.04+i&&s>=Math.min(o,c)&&s<=Math.max(o,c)||Math.hypot((s-o)*p,A-p)<(r===2?1.1:2.08)+i||Math.abs(s-c)*A<1.2+i&&A>=p-1.2-i&&A<a+i))return!0;return!1}const{sin:Ha,cos:Ya,atan2:Fa,abs:In,hypot:Da,min:Cf,max:Uf,floor:jf,PI:US}=Math,Jo=(n,t,e)=>Uf(t,Cf(n,e)),We=n=>Fa(Ha(n),Ya(n)),Ge=(n,t,e)=>[t*Ha(n),e,t*Ya(n)],jS=[0,US/2];function jp(n,t,e,i,A,s,r,o,c){s*=oA,o*=oA,r/=oA;const p=[0],a=[i],l=[],u=(A-i)/s;let h=0;for(let S=1;S<=s;S++){const y=i+u*S,J=S!==s&&S%o===0,m=r+(J?c:0);l.push({from:h,to:h+m,y,i:S,deep:J}),h+=m,p.push(h),a.push(y)}const k=S=>We(S-n)*e*t,d=S=>n+S/e*t,E=(S,y=!0)=>{const J=Jo(S,0,h);let m=0,f=s;for(;f-m>1;){const x=jf((m+f)*.5);p[x]>J?f=x:m=x}if(!y)return a[f];const I=(J-p[m])/r;return a[m]+u*Math.min(1,I)};return{type:"stairs",start:n,end:d(h),R:e,dir:t,bottom:i,top:A,rise:u,length:h,run:l,half:2.26,s:k,a:d,y:E}}function Wp(n,t,e,i,A,s=!1){return{type:"platform",start:n,end:t,dir:Math.sign(t-n),angle:(n+t)*.5,half:In(t-n)*.5,inner:e,outer:i,y:A,exit:s}}function Wf(n,t){const e=n.run.length>100*oA?6:3,i=n.length/e;return Array.from({length:e},(A,s)=>{const r=s*i,o=n.y(r)-t-1.16;return{x:r,span:i,center:r+.5*i,height:o>5.6?o:0,clear:.5*i-1.411}})}function WS(n){const t=n===0?1:-1,e=-.65+(n===0?1:5)*US*2/13,i=jp(e-t*.17,t,121.44,32,58,144,.248,36,1.04),A=Wp(i.end,i.end+t*4.52/i.R,112.6,i.R+i.half,58,!0);return{id:"river"+n,wing:n,level:0,first:i,out:A,parts:[i,A]}}function GS(n){const i=n===0?jS[0]+.17510839574300355-.21183849884039635:jS[n]+.006,A=jp(i,-1,101.48,58,69.5,64,.26,32,1.13),s=jp(A.end,1,94.86,69.5,81,64,.26,32,1.13),r=Wp(A.end,A.end-.044,s.R-s.half,A.R+A.half,69.5),o=Wp(s.end,s.end+4.65/s.R,85.4,s.R+s.half,81,!0);return{id:"crown"+n,wing:n,level:1,first:A,out:o,parts:[A,r,s,o]}}const Rn=[WS(0),GS(0),WS(1),GS(1)];for(const n of Rn)for(const t of n.parts)t.type==="stairs"&&(t.bays=Wf(t,n.first.bottom));function kr(n,t,e=0){return n>0&&Rn.some(({level:i,out:A})=>i+1===n&&In(We(t-A.angle))<A.half+e/(n===1?115:88))}function OA(n,t,e,i=0){for(const A of Rn){if(n===A.level+1&&t>A.out.inner-i&&kr(n,e,i))return!0;if(n===A.level){for(const s of A.parts)if(s.type==="stairs"){const r=s.s(e);if(In(t-s.R)<s.half+i&&r>-i&&r<s.length+i)return!0}else if(t>s.inner-i&&t<s.outer+i&&In(We(e-s.angle))<s.half+i/t)return!0}}return!1}function Gp(n=0,t=2.6){const e=Rn[n].first;return Ge(e.a(-t),e.R,e.bottom+fn)}function KS(n,t,e){let i;for(let A=0;A<n.parts.length;A++){const s=n.parts[A];let r,o,c;if(s.type==="stairs"){const a=Jo(s.s(e),0,s.length);r=s.a(a),o=Jo(t,s.R-s.half+.6,s.R+s.half-.6),c=s.y(a)}else{const a=s.half-.55/((s.outer+s.inner)*.5);let l=We(e-s.angle)*s.dir;const u=n.parts.some(h=>h.type==="stairs"&&In(t-h.R)<h.half-.59&&(In(h.start-s.start)<1e-4||In(h.end-s.start)<1e-4));r=s.angle+s.dir*Jo(l,u?-s.half:-a,a),o=Jo(t,s.inner+(s.exit?0:.59),s.outer-.59),c=s.y}const p=Da(o-t,t*We(r-e));(!i||p<i.distance)&&(i={route:n,p:s,index:A,distance:p,y:c,a:r,r:o})}return i}function Kp(n,t,e=1/0){const i=Da(n,t),A=Fa(n,t);for(const s of Rn){const r=KS(s,i,A);if(r.distance<.62&&e>=r.y-1.6)return r}}function Gf(){let n=null,t=null;function e(s=null){t=s,n=s?.route||null}function i(s,r){const o=Fa(s.x,s.z),c=Da(s.x,s.z);if(!n){for(const l of Rn){const{first:u,out:h}=l;r===l.level&&In(c-u.R)<u.half-.48&&u.s(o)>=0&&u.s(o)<.32&&(n=l),r===l.level+1&&In(We(o-h.angle))<h.half-.48/h.inner&&c>=h.inner&&c<h.inner+.38&&(n=l)}if(!n)return r}const p=n.first,a=n.out;return p.s(o)<0&&p.s(o)>-1&&In(c-p.R)<p.half-.38?(r=n.level,e(),r):c<a.inner&&c>a.inner-1&&In(We(o-a.angle))<a.half?(r=n.level+1,e(),r):(t=KS(n,c,o),s.x=t.r*Ha(t.a),s.z=t.r*Ya(t.a),n.level+ +(t.y>=(a.y+p.bottom)*.5))}function A(s,r){if(n||r===2)return;let o=Fa(s.x,s.z),c=Da(s.x,s.z);for(const p of Rn)if(p.level===r)for(const a of p.parts){if(a.type!=="stairs")continue;const l=a.s(o),u=a.half+.29;if(l<-.24||l>=a.length||In(c-a.R)>=u||l<.04&&In(c-a.R)<a.half-.48)continue;const h=a.bays.find(d=>l>=d.x&&l<d.x+d.span),k=u-In(c-a.R);if(h?.height){const d=l-h.center;if(In(d)<=h.clear)continue;if(In(d)-h.clear<k){o=a.a(h.center+Math.sign(d)*h.clear);continue}}l<.01||l<k?o=a.a(-.25):c=a.R+(c>=a.R?u:-u)}s.x=Ha(o)*c,s.z=Ya(o)*c}return{get contact(){return t},reset:e,move:i,wall:A}}const{sin:wA,cos:ZA,hypot:Op,min:OS,max:Kf,abs:mo,PI:Of}=Math,za=(n,t,e)=>Kf(t,OS(e,n)),Js={y:33.08,gates:[0,.73,1.34]},oe={a:-.57,r:112,radius:13.5,y:85,scale:.5},Ii=(n,t,e=oe.y)=>[t*wA(oe.a)+n*ZA(oe.a),e,t*ZA(oe.a)-n*wA(oe.a)],wp=(n,t)=>[n*ZA(oe.a)-t*wA(oe.a),n*wA(oe.a)+t*ZA(oe.a)],Zp=n=>81+4*za((n-80)/18,0,1);function Er(n,t,e=0){const[i,A]=wp(n,t);return A>=79.8-e&&A<=oe.r&&mo(i)<3.55+e||Op(i,A-oe.r)<oe.radius+e}const Xa=[[[139.7,-2.46,2.46],[146,-2.48,2.44],[148.2,-3,2.51],[149,-5.76,4.8],[152,-7.81,5.12],[153,-6.9,6.88],[154.6,-7.23,6.63],[155,-4.16,6.72],[156.3,-3.7,5.21],[157,-5.12,5.77],[159,-5.24,4.91],[160.6,-4.3,2.17],[162,-2.2,2.41],[163,-1.8,1.65],[164.2,-.32,1.31]],[[139.7,-2.46,2.46],[144.5,-2.41,2.31],[145.7,-3.45,2.49],[147,-3.83,3.88],[148,-2.97,4.62],[149.1,-2.75,3.54],[150,-3.1,2.69],[150.91,-2.13,2.36],[152.6,-.88,1.49]],[[139.7,-2.46,2.46],[145,-2.57,2.46],[148.2,-2.34,2.32],[149,-2.45,4.62],[150.5,-4.41,5.21],[151.4,-4.2,4.37],[153,-5.13,4.49],[154,-5.5,2.13],[155.3,-3.25,2.03],[156.2,-3.18,2.44],[157.7,-1.87,1.56],[158.6,-.9,.86]]].map((n,t)=>({points:n,a:Js.gates[t],end:n.at(-1)[0]})),Qp=(n,t,e,i=Js.y)=>[e*wA(n)+t*ZA(n),i,e*ZA(n)-t*wA(n)],yo=(n,t)=>{const e=n.points;let i=1;for(;i<e.length-1&&t>e[i][0];)i++;const A=e[i-1],s=e[i],r=za((t-A[0])/(s[0]-A[0]),0,1);return[A[1]+(s[1]-A[1])*r,A[2]+(s[2]-A[2])*r]};function wS(n,t,e=0){for(const i of Xa){const{a:A,end:s}=i,r=n*ZA(A)-t*wA(A),o=n*wA(A)+t*ZA(A);if(o<139.72||o>s+e||mo(r)>8+e)continue;const[c,p]=yo(i,o);if(r>=c-e&&r<=p+e)return{ledge:i,u:r,v:o}}}const ZS=(n,t)=>!!wS(n,t);function QS(n){if(Op(n.x,n.z)<=139.9)return!1;const t=wS(n.x,n.z,.61);if(!t)return!1;const{ledge:e,u:i,v:A}=t,s=OS(A,e.end-1.33),[r,o]=yo(e,s),[c,,p]=Qp(e.a,za(i,r+.72,o-.72),s);return n.x=c,n.z=p,!0}const _a=[1,2,3,5,7,9,10,11].map(n=>n*Of/6),wf=[["南市断崖","步行",[.6,33.66,159.1],[-2.4,41,137.2],77,0],["天穹星盘","步行",Ii(3.44,121.65,85.58),Ii(-2,93,88.34),76,2],["南郭遗址","飞行",[119,94,235],[49,38,89],58],["圣光礼堂","步行",null],["星盘上空","飞行",Ii(16,132,105),Ii(0,111,84),58],["星盘飞扶壁","飞行",Ii(28,132,69),Ii(0,107,75),62],["双阶水瀑","飞行",Ge(.218,172,82),Ge(.284,112,53),59],["上城水渠","步行",Ge(.283,81.29,81.58),Ge(.413,82.25,80.93),73,2],["沉没王庭","飞行",[-4.79,85.54,33.698],[0,85.71,23.63],68],["主阶门廊","步行",Ge(0,95,81.58),[0,87.29,37],68,2],["二层引水庭","步行",Ge(1.063,107.24,58.58),Ge(.992,108.49,60.39),78,1],["星泉御道","步行",[1.713,81.68,71.26],[2.739,81.96,68.92],72,2],["金檐鸟巢","飞行",null],["伴鸟翱翔","飞行",null],["西侧水苑","飞行",Ge(-1.622,145,78),Ge(-1.537,107,59),61]];function NS(n){let[t,e]=wp(n.x,n.z);const i=Op(t,e-oe.r);if(e<80||e<99.32&&mo(t)>6.2)return!1;if(e<99.32&&mo(t)<6.21){if(mo(t)>3.11&&e<86.32)return!1;t=za(t,-3.08,3.08)}else if(i>oe.radius-.61){if(i>oe.radius+3.44)return!1;const r=(oe.radius-.61)/i;t*=r,e=oe.r+(e-oe.r)*r}const[A,,s]=Ii(t,e);return n.x=A,n.z=s,!0}const{sin:$a,cos:Np,hypot:tl,atan2:Zf,min:fo,max:Pp,abs:An,PI:Io,round:Ro}=Math,xn=2*Io,On=(n,t,e)=>fo(e,Pp(t,n)),rn=.72,Jr=xn-2*rn,pA=.738;function Qf(n,t,e,i){const{r:A,H:s}=n,r=Math.max(2,Ro((s-.78)/4.86)),o=(s-.78)/r,c=fo(3.35,A-2.19),p=c-1.55,a=Math.ceil(o/Ef)*oA,l=["藏书阁","星象厅","修道院","钟楼","礼拜堂","庭阁"][i%6];return Object.assign(n,{id:i,level:t,datum:e,floors:r,rise:o,outer:c,hub:p,steps:a,mid:c-.765,radius:A-1.12,zone:A+1.97,label:(n.damage?"残破的":"")+l}),n}const Nf=(n,t)=>{const e=On(t/xn,0,n.floors-1),i=Math.floor(e);return pA+n.rise*(i+On(((e-i)*xn-rn)/Jr,0,1))};function uA(n,t,e,i=0){const A=t-n.x,s=e-n.z,r=A*$a(n.rot)+s*Np(n.rot);return r>n.r-1.76-i&&r<n.r+3.22+i&&An(A*Np(n.rot)-s*$a(n.rot))<1.39+i}function Pf(n){const t=n.halls||[],e=n.porches||[];let i=null,A=0,s=null,r=null,o=0,c=0,p=null;const a=(f,I)=>[We(Zf(I.x-f.x,I.z-f.z)-f.rot),tl(I.x-f.x,I.z-f.z)],l=(f,I,x)=>{o=We(I),c=x,f.x=i.x+$a(i.rot+I)*x,f.z=i.z+Np(i.rot+I)*x};function u(){i=r=s=p=null,A=o=c=0}function h(f,I,x=0,g=0,R=f.mid){return u(),i=f,A=On(x,0,f.floors-1),l(I,g,R),R<f.outer&&An(o)>rn?l(I,g,f.outer+.23):R<f.outer&&(s=A*xn+o),f.level}function k(f,I,x=f.x,g=f.z){return u(),p=f,I.x=x,I.z=g,0}function d(f,I){if(i||p)return!0;for(const x of t){if(I!==x.level||x.remote)continue;const g=f.x-x.x,R=f.z-x.z,T=x.zone-.08;if(g*g+R*R>T*T)continue;const[q,b]=a(x,f);if(An(q)<.86/x.r&&b>x.r+.21)return h(x,f,0,q,b),!0}return!1}function E(f){if(p){const b=tl(f.x-p.x,f.z-p.z);return b>4.55&&(f.x=p.x+(f.x-p.x)*4.55/b,f.z=p.z+(f.z-p.z)*4.55/b),0}if(!i)return 0;const I=i,x=o;let[g,R]=a(I,f);const T=I.r*An($a(g)),q=A===0&&An(g)<.42&&T<.87;if(s!==null){s+=We(g-o);const b=(I.floors-1)*xn;s=On(s,-rn+.12,b+rn-.12),A=Ro(s/xn),g=We(s),R=Pp(I.hub+.29,R),An(g)>rn-.09&&(R=fo(R,I.outer-.21)),R>=I.outer&&An(g)<=rn-.09&&(s=null)}else R<I.outer+.24&&(An(g)<=rn-.09&&R<I.outer?s=A*xn+g:An(g)>rn-.09&&(R=Pp(R,I.outer+.24)));if(s===null){if(!q){if(!I.remote&&A===0&&R>I.r+1.405)return u(),0;if(c>I.radius+.02&&A===0&&An(o)<.42)g=On(g,-.855/I.r,.855/I.r);else{const b=An(We(g*I.bays-Io))*I.r/I.bays,V=An(g)<.36||I.r<5.45?I.radius:I.radius-.22*On((.78-b)/.27,0,1);R=fo(R,V);for(const U of I.props){if(U.floor!==A||R<U.inner)continue;const j=U.width/U.inner;An(We(g-U.angle))>=j||(c>U.inner+.002&&An(We(o-U.angle))>=j-.002?g=We(U.angle+Math.sign(We(o-U.angle))*(j+1e-4)):R=U.inner)}}}if(R>=I.zone&&q){if(!I.remote)return u(),0;R=I.zone}}return l(f,g,R),s!==null&&An(g)>.07?We(g-x):0}function S(){if(p)return p.datum;if(!i)return 0;const f=i;if(s!==null)return f.datum+Nf(f,s);const I=f.remote?.15:0;return f.datum+(A?pA+f.rise*A:I+(pA-I)*On((f.zone-c)/1.49,0,1))}function y(f){if(!i)return;const I=i,x=I.floors-1,g=s===null?A:s/xn,R=f===0?0:f===1?Math.floor(g+.114)+1:Math.ceil(g-.114)-1;if(R<0||R>x)return;const T=s!==null?"turn":An(o)>.02?"ring":R===A?"out":"in";r={dir:f,to:R,phase:T}}function J(f,I){if(!r||!i)return;const x=r,g=i,R=I*WA(5.88),T=(j,w,Z)=>j+On(w-j,-Z,Z);let q=o,b=c,V=0,U=0;if(x.phase==="ring")V=q-Math.sign(q)*Io/2,b=T(b,(g.outer+g.radius)*.5,R),q=T(q,0,R/b),q||(x.phase=x.to===A?"out":"in");else if(x.phase==="in"){q=0,b=T(b,g.mid,R);const j=On(1-(b-g.mid)/2.15,0,1);V=Io-x.dir*1.12*j*j,U=x.dir*.163*j,b===g.mid&&(s=A*xn,x.phase="turn")}else if(x.phase==="turn"){b=T(b,g.mid,R);const j=Math.sign(x.to*xn-s),w=fo(1.39,WA(5.27)/b);s=T(s,x.to*xn,w*I),q=We(s),A=Ro(s/xn);const Z=On(1-An(x.to*xn-s)/.72,0,1);V=q+j*(Io*.5+.35)*(1-Z),U=(j*.37-.115)*(1-Z),s===x.to*xn&&(s=null,x.phase="out")}else{q=0;const j=x.dir===0?g.zone:g.radius-.77;if(b=T(b,j,R),b===j&&(r=null,!x.dir&&!g.remote))return l(f,q,b),u(),{heading:g.rot,pitch:0}}return l(f,q,b),{heading:g.rot+V,pitch:U}}function m(f){const I=t.find(g=>tl(f.x-g.x,f.z-g.z)<g.r+.34&&f.y>g.datum-2&&f.y<g.datum+g.H+5);if(I){const[g,R]=a(I,f),T=(f.y-fn-I.datum-pA)/I.rise,q=On(Ro(T),0,I.floors-1);if(R<I.outer&&R>I.hub){const b=g<0?g+xn:g,V=On((b-rn)/Jr,0,1),U=Ro(T-V);if(U>=0&&U<I.floors-1&&An(U+V-T)<.33)return h(I,f,U),s=U*xn+b,l(f,g,On(R,I.hub+.32,I.outer-.23)),I.level}return h(I,f,q,g,On(R,I.outer+.27,I.radius-.1))}const x=e.find(g=>tl(f.x-g.x,f.z-g.z)<5.9&&An(f.y-g.datum)<11);if(x)return k(x,f,f.x,f.z)}return{reset:u,enter:h,port:k,latch:d,move:E,height:S,go:y,assist:J,land:m,interrupt:()=>{r=null},get current(){return i},get floor(){return A},get theta(){return s},get active(){return!!(i||p)},get guiding(){return!!r},get porch(){return p}}}const Lf=[[0,-102,-131,68,-37,-64,53,56,-5],[3,-130,-107,115,-49,-62,32,52,-3],[6,-169,-83,196,-42,-31,18,50,-1.6],[10,-188,-61,302,-32,7,9,48,0],[14,-153,-40,393,-22,33,6,46,.35],[18,-68,-18,461,-7,38,0,43,0],[21,7,-3,478,4,36,0,41,0],[24,87,11,463,7,38,0,41,-.65],[27,156,19,415,9,41,0,42,-2.1],[30,199,23,340,10,43,6,44,-3.6],[33,205,23,254,16,43,19,46,-4.3],[36,179,25,180,37,42,60,49,-3],[38,149,32,146,49,43,88,51,-1.25],[40,115,42,126,40,53,98,53,1.2],[42,82,57,117,18,70,84,54,2.1],[44,51,76,112,4,88,70,55,2],[46,26,90,107,-4,100,54,56,1.1],[48,9,97,98,-3,99,45,57,-1],[50,1,97,85,-2,96,34,58,-1.9],[52,-1,94,71,2,94,24,58,-.6],[54,0,90.5,58,4,94,17,58,.6],[56,3,88,46,6,97,11,57,1.4],[58,5,87,36,9,102,6,58,1],[60,6,87.4,29,13,110,1,58,0]];function Lp(n,t=Lf){let e=0;for(;e<t.length-2&&t[e+1][0]<n;)e++;const i=t[Math.max(0,e-1)],A=t[e],s=t[e+1],r=t[Math.min(t.length-1,e+2)],o=s[0]-A[0],c=(n-A[0])/o;return A.map((p,a)=>{const l=(s[a]-i[a])/(s[0]-i[0])*o,u=(r[a]-A[a])/(r[0]-A[0])*o;return A[a]+c*(l+c*(3*(s[a]-A[a])-2*l-u+c*(2*(A[a]-s[a])+l+u)))})}function Bp(n,t,e){const[i,A,s,r,o,c,p,a]=e||Lp(t).slice(1);n.position.set(i,A,s),n.up.set(0,1,0),n.lookAt(r,o,c),n.rotateZ(De.degToRad(a||0)),n.fov=p||46,n.updateProjectionMatrix(),n.updateMatrixWorld(!0)}const{hypot:el,sin:ii,cos:Oi,atan2:nl,abs:vp,min:hA,max:xo}=Math,PS=[[57.8,47.6,5.1,13.4,0],[96.4,45.8,5.9,17.4,1],[155,48.8,5.8,14.2,0],[229,47.1,5.3,15.8,1],[282,46.5,5,12.9,0],[326.7,50.3,6.7,16.7,0]],Bf=PS.map(([n,t,e])=>{const i=n*Math.PI/180,A=i+Math.PI+.86,s=t*ii(i),r=t*Oi(i);return{x:s,z:r,r:e,px:s+(e+1.83)*ii(A),pz:r+(e+1.83)*Oi(A)}}),mr=80.89,wi=mr-81;function be(n,t,e){const i=xo(0,hA(1,(e-n)/(t-n)));return i*i*(3-2*i)}function Pe(n){return 32.43+2.22*ii(3*n-.3)+1.68*Oi(5*n+.49)-1.26*ii(8*n+1.3)+.47*ii(16*n-.3)+.21*Oi(27*n)}function SA(n){return 15.46-1.9*Oi(n)+1.76*Oi(4*n-.47)+.72*ii(7*n+1.37)+.52*ii(13*n)+.32*Oi(17*n+.9)}const yr=n=>hA(37.65,Pe(n)+4.08+.51*ii(5*n+1.1));function fr(n,t,e=el(n,t),i=nl(n,t)){return vp(e-yr(i))}function vf(n,t,e){const i=el(n,t);if(i>39+e||i<28-e)return 1;const A=nl(n,t),s=.008;let r=1/0,o,c;for(let p=-15;p<=15;p++){const a=A+s*p,l=yr(a),u=l*ii(a)-n,h=l*Oi(a)-t;if(p>-15){const k=u-o,d=h-c,E=xo(0,hA(1,-(o*k+c*d)/(k*k+d*d)));r=hA(r,(o+E*k)**2+(c+E*d)**2)}o=u,c=h}return hA(1,xo(.055,(Math.sqrt(r)-.86)/e))}function on(n,t,e=el(n,t),i=nl(n,t)){if(e>=47.45)return-.049;const A=e-Pe(i),s=SA(i)-e,r=xo(A,s),o=ii(.75*n+.57*t)+.62*ii(.45*t-.534*n)+.34*Oi(n*1.53-t*.81)+.144*ii(n*2.81+3.34*t);if(r<0){const l=-r;return wi-.27*hA(1,l)-1.96*be(.1,6,l)+.13*o*be(.2,3,l)}if(s>0)return wi+.29*hA(1,r)+(.56+.23*o)*be(.3,2.8,r);const c=be(.68,1.76,fr(n,t,e,i)),p=(.65+.31*o+.26*Oi(.41*n-.28*t))*be(.27,3.3,r)*(.15+.85*c);let a=wi+.29*hA(1,r)+p;if(a*=1-be(40.9,46.8,e),e>35)for(const l of Bf){const u=(n-l.x)**2+(t-l.z)**2;u>(l.r+7.5)**2||(a*=be(l.r+.85,l.r+3.47,Math.sqrt(u))*be(1.85,4.5,el(n-l.px,t-l.pz)))}return t>26&&(a*=xo(1-be(0,.61,r),be(4.7,7.7,vp(n)))),a-.049*be(46,47.45,e)}function Hf(n,t){const e=Pe(nl(n,t))+.46;return t>24&&vp(n)<5.45?hA(e,31.43+.103*n*n):e}const Yf=[[8.27,21.65],[-21.58,1.43],[14.8,-20.6]],To=[0,.73,1.34,2.15,3.08,3.91,4.63,5.27],go=32.66,Ir=[-.65+4*Math.PI/13,-.65+12*Math.PI/13,-.65+22*Math.PI/13],Zi=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),Rr=n=>Math.min(...To.map(t=>Math.abs(Zi(n,t))))*134,ms=n=>128.92+.67*Math.sin(8*n+.33)+.45*Math.cos(17*n),il=n=>139.82+.47*Math.sin(14*n+.42),xr=n=>33.08+1.63*Math.max(0,1-((n-134)/7.35)**2),Ff=[0,.48,1.24,1.2,-.86,.94,0,1.17,.75,.75,.32,.68,.28],ys=[[-1.02,103.2,6.3,19.8,2],[-.87,103,4.4,11.5,0],[-.44,104,5.9,15.5,1],[.16,101.5,5.4,14.7,0],[.53,103.2,6.5,21.7,2],[.68,102.6,4.5,12.1,1],[1.19,102,5.4,17.4,1],[1.72,103.8,5.7,14.6,2],[2.62,102.8,7,20.9,2],[2.8,103.1,5.3,14.5,0],[3.68,102,5.9,18.4,1],[4.29,103,6.2,19.8,2],[4.99,102,5.2,14.9,0]].map(([n,t,e,i,A],s)=>({a:n,rot:n+Ff[s],x:t*Math.sin(n),z:t*Math.cos(n),r:e,H:i,dome:A})),LS=[0,2,6,8,10,13].map(n=>.141+(n+.5)*(2*Math.PI)/14),{sin:Qi,cos:Ri,hypot:Ai,atan2:Mo,PI:qo}=Math,{clamp:dA,damp:Hp,smoothstep:bo}=De,Yp=2.61*qo/8,BS=[["云海全景","飞行",null],["悬空水道","飞行",[-148,49,162],[-83,24,117],58],["镜河石桥","步行",[0,34.71+fn,134],[46,36,124],71,0],["中层城墙","步行",[102,58+fn,0],[95,62,-38],70,1],["双塔大门","步行",[0,81+fn,79],[0,97,24],76,2],["古树灵池","步行",[0,81+fn,34.18],[0,94.2,0],76,2],["树冠之上","飞行",[-117,233,272],[0,66,0],60],["云下仰望","飞行",[114,-45,391],[1,40,0],49],["瀑布河湾","飞行",[10.1,34.9,135.1],[41,36.3,122.1],64],["断环长桥","飞行",[-240,96,160],[-128,28,50],59],["登城长阶","步行",Gp(),Ge(Rn[0].first.a(10),121.44,39.6),67,0],["林冠折梯","步行",Gp(1),Ge(Rn[1].first.a(9),101.48,65.5),67,1],["残塔花园","步行",[-34,58+fn,103],[-44,64,92],67,1],["林间浅湾","步行",Ge(Yp,Pe(Yp)+1.6,83),Ge(Yp-.59,16,83.47),68,2],["残塔入口","步行",null],["破窗眺台","步行",null],["彩窗回廊","步行",null],...wf],vS=BS.map(([n,t])=>({name:n,mode:t}));function Df(n,t){return n.map((e,i)=>{const A=[],s=(o,c,p)=>A.push({x:o,z:c,r:p}),r=n[i+1];if(r)for(let o=0;o<r.count;o++){const c=r.offset+(o+.5)*r.angle;s(Qi(c)*(r.r+1.5),Ri(c)*(r.r+1.5),r.turret+1.05)}else{for(const{x:o,z:c,r:p}of t)s(o,c,p+1.4);for(const o of[-1,1]){for(const c of[34.4,44.6,56.327,68.852,80.841])s(o*5.568,c,.87);s(o*7.459,49.453,2.03)}}if(i===2)for(const{tier:o,r:c,a:p}of KA)o===2&&s(Qi(p)*c,Ri(p)*c,1.27);if(i===1)for(const o of[-1,1]){const[c,,p]=Ii(o*4.31,110.73);s(c,p,1.82)}if(i===1)for(const o of ys)s(o.x,o.z,o.r+1.22);if(i===0)for(let o=116;o<=142;o+=2)s(Qi(-.65)*o,Ri(-.65)*o,5.9);return{objects:A,low:r?r.r+2.4:22,high:e.r-1.65,y:e.top}})}function zf(n){const{camera:t,wards:e,rooms:i}=n,A=Df(e,i),s=[...n.streetObjects||[]],r=_a.map(F=>{const rt=12.34*Qi(F),Tt=oe.r+12.34*Ri(F),W=.908,[Vt,,It]=Ii(rt,Tt);return{x:Vt,z:It,r:W}});function o(F){for(let rt=0;rt<3;rt++){let Tt=!1;for(const W of F){const Vt=a.x-W.x,It=a.z-W.z,Jt=Vt*Vt+It*It;if(Jt>=W.r*W.r)continue;const ot=W.r/(Math.sqrt(Jt)||1);a.x=W.x+(Jt===0?W.r:Vt*ot),a.z=W.z+It*ot,Tt=!0}if(!Tt)break}}for(const F of n.fittings||[])A[F.level].objects.push(F);n.grove&&A[2].objects.push(...n.grove.solids);const c=Pf(n),p=Gf(),a=t.position,l=new Q,u=new Q,h=new Q,k=new Set;let d=0,E=0,S=-1,y=0,J=0,m=1,f=1,I=1,x=!1,g=0,R=0,T=0,q=58,b=!1,V=!1;function U(){c.interrupt(),k.clear(),l.set(0,0,0),g=R=T=0,x=!1}function j(){t.rotation.set(E,d,0,"YXZ"),t.updateMatrixWorld(!0)}function w(){t.getWorldDirection(h),d=Mo(-h.x,-h.z),E=Math.asin(dA(h.y,-.9998,.9998)),t.up.set(0,1,0),j()}function Z(){if(!p.contact&&c.latch(a,S)){d+=c.move(a);return}if(S=p.move(a,S),p.contact)return;if(S===0&&QS(a)){o(s),QS(a);return}if(S===2&&NS(a)){o(r),NS(a);return}const{objects:F,low:rt,high:Tt}=A[S];if(S===0){const W=Mo(a.x,a.z),Vt=Ai(a.x,a.z),It=ms(W)-.54;if(Vt>It)if(Rr(W)<2.52){const Jt=To.find(Bt=>Math.abs(Zi(W,Bt))<.018880597014925372),ot=Jt+dA(Zi(W,Jt),-1.69/134,1.69/134);a.x=Qi(ot)*Vt,a.z=Ri(ot)*Vt}else a.x*=It/Vt,a.z*=It/Vt}for(let W=0;W<4;W++){let Vt=!1;for(const{x:ot,z:Bt,r:Et}of F){const Gt=a.x-ot,pe=a.z-Bt,Je=Gt*Gt+pe*pe;if(Je>=Et*Et)continue;const K=Math.sqrt(Je);K<1e-5?a.x=ot+Et:(a.x=ot+Gt*Et/K,a.z=Bt+pe*Et/K),Vt=!0}p.wall(a,S);const It=Ai(a.x,a.z),Jt=S===2?Hf(a.x,a.z):rt;if(It<.001)a.z=Jt;else if(It<Jt||It>Tt){const ot=dA(It,Jt,Tt)/It;a.x*=ot,a.z*=ot}else if(!Vt)break}}function O(){if(c.active)return c.height()+fn;if(p.contact)return p.contact.y+fn;if(S===2&&Er(a.x,a.z))return Zp(wp(a.x,a.z)[1])+fn;const F=n.soil?.(S,a.x,a.z),rt=F?.soil?Math.min(.71,F.y-A[S].y):0;if(S===0){const Vt=Ai(a.x,a.z),It=Mo(a.x,a.z);if(Vt>141.35)return Js.y+fn;const Jt=32+1.06*bo(Vt,123.4,125.34),ot=Rr(It)<2.31?xr(Vt):0;return Math.max(Jt,ot,32+rt)+fn}const Tt=S===2?Math.max(on(a.x,a.z),.23*(1-bo(Ai(a.x,a.z-36.6),5.2,5.98))):0,W=S===2&&a.z>31&&a.z<85&&Math.abs(a.x)<4.31?.091:0;return A[S].y+fn+Math.max(rt,Tt,W,Hn(S,a.x,a.z,.14)?.258:0)}function P(F,rt="door",Tt=0,W=0){U(),y=J=0,p.reset(),b=!1,q=74,t.near=.033;let Vt=F.rot+W;if(rt==="porch")S=c.port(F,a),Vt=F.a+qo;else{let Jt=F.zone-.09;rt==="door"&&(Vt=F.rot+qo),rt==="view"&&(Jt=Math.max(F.outer+.32,F.radius-.955)),rt==="prism"&&(Jt=F.radius-1.235),rt==="room"&&(Jt=F.radius-.49,Vt+=qo+(W===0?0:.91)),S=c.enter(F,a,Tt,W,Jt)}a.y=O();const It=rt==="view"?-.058:rt==="porch"?.19:.126;return rt==="prism"?t.lookAt(F.x+5.926,a.y+.14,F.z+2.021):t.lookAt(a.x+Qi(Vt),a.y+It,a.z+Ri(Vt)),t.fov=q,w(),"walk"}function z(F){if(V=!1,c.reset(),F===20)return P(n.halls[13],"prism",1,-1.41);if(F===14)return P(n.halls[22]);if(F===15)return P(n.halls[0],"view",3,0);if(F===16)return P(n.halls[13],"room",1,-1.37);let[,,rt,Tt,W,Vt=-1]=BS[F];return F===29&&([rt,Tt]=Tf(n.nests[0]),W=54),F===30&&(V=!0,[rt,Tt]=Cp(n.time.value),W=61),U(),y=J=0,p.reset(),S=Vt,b=!rt,q=W||49.2,b?Bp(t,25.5,[179,148,448,11,43,19,49.2,0]):(a.fromArray(rt),F===26&&p.reset(Kp(a.x,a.z,a.y)),S>=0&&(Z(),a.y=O()),t.lookAt(...Tt)),t.near=S>=0?.04:F===29?.022:.117,t.fov=b?et():W,w(),S>=0?"walk":"fly"}function et(){return dA(2*De.radToDeg(Math.atan(.457*Math.max(1,1.12/t.aspect))),49.2,108)}function it(F){if(V=!1,c.reset(),U(),y=J=0,S=-1,p.reset(),w(),F==="walk"){const rt=Ai(a.x,a.z),Tt=c.land(a);if(Tt!==void 0)return S=Tt,b=!1,q=74,a.y=O(),t.near=.033,F;if(Er(a.x,a.z)&&a.y>78)return S=2,b=!1,q=73,Z(),a.y=O(),F;if(rt>142&&!ZS(a.x,a.z)||a.y<0)return z(4);if(rt<20)return z(5);S=rt>115?0:rt>88?1:2,p.reset(Kp(a.x,a.z,a.y)),Z(),a.y=O(),E=dA(E,-.25,.35),j()}return q=F==="walk"?71:De.clamp(t.fov,50,72),b=!1,F}function mt(F,rt){V=!1,c.reset();const Tt=n.halls?.find(ot=>Ai(F-ot.x,rt-ot.z)<ot.r+.38);if(Tt)return P(Tt);const W=n.porches?.find(ot=>Ai(F-ot.x,rt-ot.z)<6.6);if(W)return P(W,"porch");const Vt=Kp(F,rt),It=Rn.some((ot,Bt)=>{const[Et,,Gt]=Gp(Bt,1.5);return Ai(Et-F,Gt-rt)<3.18});if(Er(F,rt)&&!Vt&&!It)return U(),y=J=0,b=!1,S=2,q=74,p.reset(),a.set(F,85,rt),Z(),a.y=O(),t.lookAt(0,91,0),t.fov=q,w(),"walk";U(),y=J=0,b=!1;const Jt=Ai(F,rt);if(a.set(F,122,rt),p.reset(Vt),Jt>e[0].r&&!ZS(F,rt))S=-1,q=62,t.lookAt(0,78,0);else{S=Jt>e[1].r?0:Jt>e[2].r?1:2;const ot=Mo(F,rt),Bt=S===2&&Math.abs(Jt-yr(ot))<1.76;if(Jt<4&&a.set(0,81+fn,34.18),Bt&&a.fromArray(Ge(ot,yr(ot),81+fn)),Z(),a.y=O(),q=71,p.contact){const{p:Et,a:Gt}=p.contact;Et.type==="stairs"?t.lookAt(...Ge(Gt+Et.dir*.06,Et.R,a.y+2.7)):t.lookAt(0,a.y,0)}else if(Bt){const Et=ot+.192;t.lookAt(...Ge(Et,yr(Et),a.y-.39))}else Jt>142?t.lookAt(0,71,0):S===2?t.lookAt(0,Jt<45?87:92,0):t.lookAt(a.x*.94+a.z*.32,a.y+3,a.z*.94-a.x*.32)}return t.fov=q,w(),S===-1?"fly":"walk"}function ct(F,rt,Tt=!1){(F||rt)&&(V=!1);const W=(Tt?.0042:.00225)*I;d-=F*W,E=dA(E-rt*W,-1.557,1.557),j()}function ft(){if(c.current)return(c.theta===null?TS:WA(1.57))*f*(x?2.23:1);if(S>=0)return TS*f*(x?3.04:1);const F=Ai(a.x,a.z),rt=Ai(Math.max(0,F-142),Math.max(0,a.y-137,-95-a.y));return(8+24*bo(rt,4,138))*m*(x?3:1)}const H=F=>Number(k.has(F));function Y(F){const rt=H("ArrowRight")-H("ArrowLeft"),Tt=H("ArrowDown")-H("ArrowUp");(rt||Tt)&&ct(rt*F*720,Tt*F*660);const W=H("KeyD")-H("KeyA")+g,Vt=H("KeyW")-H("KeyS")+R,It=S>=0?0:Math.max(H("KeyE"),H("Space"))-H("KeyQ")+T;if((W||It||Vt||rt||Tt)&&(V=!1),V){const[Gt,pe]=Cp(n.time.value);a.fromArray(Gt),t.lookAt(...pe),w();return}if((W||Vt||rt||Tt)&&c.interrupt(),c.guiding){l.set(0,0,0),y=J=0;const{heading:Gt,pitch:pe}=c.assist(a,F);a.y=O();const Je=qo+Gt-d;d+=Mo(Qi(Je),Ri(Je))*(1-Math.exp(-8.3*F)),E=Hp(E,pe,6,F),t.fov=Hp(t.fov,75,5,F),j();return}x=k.has("ShiftLeft")||k.has("ShiftRight");const Jt=S<0?E:0;u.set(Ri(d)*W-Qi(d)*Vt*Ri(Jt),It+Qi(Jt)*Vt,-Qi(d)*W-Ri(d)*Vt*Ri(Jt)),u.multiplyScalar(ft()/Math.max(1,u.length()));const ot=Math.ceil(F*100)||1,Bt=F/ot;for(let Gt=0;Gt<ot;Gt++)if(l.lerp(u,1-Math.exp(-(S>=0?17:11)*Bt)),a.addScaledVector(l,Bt),S>=0)Z(),J-=ks*Bt,y=Math.max(0,y+J*Bt),y||(J=0),a.y=O()+y;else{const pe=Ai(a.x,a.z);pe>1050&&(a.x*=1050/pe,a.z*=1050/pe),a.y=dA(a.y,-160,730)}l.lengthSq()<1e-5&&l.set(0,0,0),c.active&&j(),t.near=c.active?.031:S>=0?.04:De.lerp(.029,.44,bo(a.length(),180,360));const Et=b?De.lerp(Math.max(65,et()*.82),et(),bo(a.length(),175,370)):q;t.fov=Hp(t.fov,Et,6,F),Math.abs(Et-t.fov)<.01&&(t.fov=Et),t.updateMatrixWorld(!0)}function at(){S>=0&&y===0&&(J=WA(3.46))}function xt(F){return S<0?m=dA(m*F,.125,4):f=dA(f*F,.45,1.6),S<0?m:f}return{inside:c,visit:P,stop:U,change:it,locate:z,arrive:mt,tick:Y,look:ct,hop:at,adjust:xt,keys:k,speed:ft,get level(){return S},get stair(){return p.contact},get multiplier(){return S<0?m:f},set sensitivity(F){I=F},stick(F,rt){g=F,R=rt},elevate(F){T=F}}}function Xf(n,t){const e=J=>document.getElementById(J),i=e("map"),A=e("plan"),s=e("coords"),r=["#33464b","#495a55","#636c58"],o="#efdcad",c=(J,m,f,I,x="none",g=.85)=>'<circle cx="'+J+'" cy="'+m+'" r="'+f+'" fill="'+I+'" stroke="'+x+'" stroke-width="'+g+'"/>',p=(J,m,f,I=11,x=o)=>'<text x="'+J+'" y="'+m+'" fill="'+x+'" font-size="'+I+'" stroke="none" text-anchor="middle">'+f+"</text>",a=(J,m)=>[J*Math.sin(m),J*Math.cos(m)];let l=c(0,0,208,"#111f2a","#82939a",.6);for(let J=0;J<72;J++){const m=J*Math.PI/36;if(J%18===0)continue;const[f,I]=a(207,m),[x,g]=a(J%3?203:199,m);l+='<path d="M'+f+" "+I+"L"+x+" "+g+'" stroke="#adbbc2" stroke-width=".75"/>'}l+=p(0,-189,"N",12)+p(195,1,"E")+p(0,204,"S",10)+p(-196,4,"W");for(const{r:J,tier:m,count:f,angle:I,offset:x,turret:g}of n.wards){l+=c(0,0,J,r[m],o,1.3),l+=c(0,0,J-3,"none","#adad8c",.75);for(let R=0;R<f;R++){const[T,q]=a(J+1.5,x+(R+.5)*I);l+=c(T,q,g,"#7b8268",o)}}l+='<path d="M-70 91l-31 41" stroke="#84cee3" stroke-width="6"/><path d="M0 86V32" stroke="#ded2ae" stroke-width="8"/>',l+=c(0,0,134,"none","#53a4af",9.7);for(const J of To){const[m,f]=a(126,J),[I,x]=a(141,J);l+='<path d="M'+m+" "+f+"L"+I+" "+x+'" stroke="#ffe7b6" stroke-width="4"/>'}for(const J of Ir){const[m,f]=a(114,J),[I,x]=a(134,J);l+='<path d="M'+m+" "+f+"L"+I+" "+x+'" stroke="#9ce7f5" stroke-width="4"/>'}for(const J of LS){const[m,f]=a(144,J);l+=c(m,f,6,"#ac7b41",o)}const u=(J,m,f,I="none",x="")=>'<path d="M'+J.map(g=>g.map(R=>R.toFixed(2)).join(" ")).join("L")+'" stroke="'+m+'" stroke-width="'+f+'" fill="'+I+'" '+x+"/>";for(const{a:J,points:m}of Xa){const f=I=>m.map(x=>{const[g,,R]=Qp(J,x[I],x[0]);return[g,R]});l+=u([...f(1),...f(2).reverse(),f(1)[0]],o,1.13,"#93724a")}for(const{a:J,b:m,r:f,target:I}of KA){const x=Array.from({length:28},(g,R)=>a(f,J+(m-J)*R/27));l+=u(x,"#82c8ce",2.1)+u([a(f,m),a(I,m)],"#9edfeb",1.62,"none",'stroke-dasharray="3 1"')}const[h,,k]=Ii(0,oe.r);l+=u([a(83,oe.a),a(oe.r-oe.radius+1,oe.a)],"#f3c887",6.5),l+=c(h,k,oe.radius,"#655e50",o,1.3)+c(h,k,9.5,"none",o,.75)+p(h,k+4,"✧",13);for(const{x:J,z:m}of n.grove?.trees||[])l+=c(J,m,2.51,"#315747");for(const{x:J,z:m,r:f,damage:I,rot:x}of n.halls)l+=c(J,m,f,I?"#754b36":"#273f44",o)+c(J,m,f*.56,I?"#d29369":"#8a997e");for(const{x:J,z:m,r:f,rot:I}of n.halls){const x=[f*.57,f+1.91].map(g=>[J+g*Math.sin(I),m+g*Math.cos(I)]);l+=u(x,"#f8cd7b",2.16)}for(const{parts:J}of Rn)for(const m of J)if(m.type==="stairs"){const f=Array.from({length:19},(I,x)=>a(m.R,m.a(x*m.length/18)));l+=u(f,"#352e21",6)+u(f,"#e7ba68",4.66);for(let I=0;I<m.length;I+=2.29)l+=u([a(m.R-2.23,m.a(I)),a(m.R+2.23,m.a(I))],"#63472b",.76)}else l+=u([a(m.inner,m.angle),a(m.outer,m.angle)],"#352e21",6),l+=u([a(m.inner,m.angle),a(m.outer,m.angle)],"#f3cc80",4.66);for(const J of[Pe,SA]){const m=Array.from({length:137},(f,I)=>I*Math.PI/68).map(f=>a(J(f),f));l+=u(m,J===Pe?"#8ac6c2":"#a1b470",.83,J===Pe?"#438b95":"#203f36")}l+=c(0,23.73,4.6,"#655a45",o,1.27)+u([[-9,24],[9,24]],o,1.02);for(const{x:J,z:m,type:f}of n.fittings||[])f===2&&(l+=c(J,m,1.718,"#67e3db",o,.515)),f===1&&(l+=c(J,m,.85,o,"none"));const d=Array.from({length:193},(J,m)=>{const f=m*Math.PI/96;return a(yr(f),f)});l+=u(d,"#223933",2.51),l+=u(d,"#f6e7b8",1.61,"none",'stroke-dasharray="2.35 1.94"'),l+=c(0,36.6,5.53,"#8b825e",o),l+='<use href="#tree" x="-13" y="-13" width="26" height="26" color="#ead9aa" stroke="currentColor"/>',l+='<g id="marker"><path d="M0 0 -17 -36 Q0 -43 17 -36Z" fill="#c9faff" fill-opacity=".34" stroke="none"/><circle r="10" fill="#10212f" stroke="#eaffff"/><path d="M0 -7 5 6 0 3 -5 6Z" stroke="none" fill="#9bf7f9"/></g>',A.innerHTML=l;const E=e("marker");function S(J){i.hidden=J!=="map",e("cards").hidden=J==="map",e("toMap").setAttribute("aria-pressed",String(!i.hidden)),e("toPlaces").setAttribute("aria-pressed",String(i.hidden))}e("toMap").onclick=()=>S("map"),e("toPlaces").onclick=()=>S("places"),A.addEventListener("click",J=>{const m=new DOMPoint(J.clientX,J.clientY).matrixTransform(A.getScreenCTM().inverse());t(m.x,m.y)});function y({x:J,y:m,z:f},I){if(i.hidden)return;const x=Math.hypot(J,f),g=Math.min(1,196/Math.max(1,x));E.setAttribute("transform","translate("+J*g+" "+f*g+") rotate("+I+")"),s.textContent="X  "+Math.round(pr(J))+"     Y  "+Math.round(pr(m))+"     Z  "+Math.round(pr(f))+" m",e("outside").hidden=x<=196}return S("places"),{display:S,update:y}}const _f=Object.assign({"./views/1.jpg":Ry,"./views/10.jpg":xy,"./views/11.jpg":Ty,"./views/12.jpg":gy,"./views/13.jpg":My,"./views/14.jpg":qy,"./views/15.jpg":by,"./views/16.jpg":Vy,"./views/17.jpg":Cy,"./views/18.jpg":Uy,"./views/19.jpg":jy,"./views/2.jpg":Wy,"./views/20.jpg":Gy,"./views/21.jpg":Ky,"./views/22.jpg":Oy,"./views/23.jpg":wy,"./views/24.jpg":Zy,"./views/25.jpg":Qy,"./views/26.jpg":Ny,"./views/27.jpg":Py,"./views/28.jpg":Ly,"./views/29.jpg":By,"./views/3.jpg":vy,"./views/30.jpg":Hy,"./views/31.jpg":Yy,"./views/32.jpg":Fy,"./views/4.jpg":Dy,"./views/5.jpg":zy,"./views/6.jpg":Xy,"./views/7.jpg":_y,"./views/8.jpg":$y,"./views/9.jpg":tf});function $f(n,t){const{camera:e,renderer:i}=n,A=i.domElement,s=M=>document.getElementById(M),r=document.body,o=s("hud"),c=document.querySelector("time"),p=matchMedia("(pointer:coarse)").matches,a=zf(n),l=new nf(e,A);l.enabled=!1,l.enableDamping=!0,l.dampingFactor=.105,l.maxDistance=1e3,l.minDistance=1.5,l.zoomSpeed=1.25;const u=new Audio(kf);u.preload="none",u.volume=.67;let h="fly",k=25.5,d=0,E=!1,S=!1,y=0,J=0,m,f,I=null,x="",g=-1,R=!0;const T=()=>h==="fly"||h==="walk",q=()=>document.pointerLockElement===A,b=new Q,V=Xf(n,(M,G)=>Tt("map",void 0,[M,G]));function U(M,G,D,nt=""){const X=s(M);X.querySelector("use").setAttribute("href","#"+G),X.setAttribute("aria-label",D),X.title=D+(nt?" ("+nt+")":"")}function j(M,G=1700){clearTimeout(m),s("notice").textContent=M,s("notice").classList.add("show"),m=setTimeout(()=>s("notice").classList.remove("show"),G)}function w(){r.classList.remove("watching"),clearTimeout(f),h==="movie"&&E&&!x&&(f=setTimeout(()=>r.classList.add("watching"),3e3))}function Z(){a.stop(),I=null,s("stick").firstElementChild.style.transform=""}function O(){q()&&document.exitPointerLock()}function P(M=""){x=M;for(const[G,D]of[["atlas","places"],["guide","help"]])s(G).hidden=M!==G,s(D).setAttribute("aria-expanded",String(M===G));M&&(O(),Z(),r.classList.remove("clear")),w()}function z(M=!1){u.loop=h!=="movie",!S||document.hidden||h==="movie"&&!E?u.pause():(M&&(u.currentTime=d),u.play().catch(G=>{G.name!=="AbortError"&&(S=!1,U("sound","mute","开启音乐","M"),j("音乐暂时无法播放"))})),U("sound",S?"volume":"mute",S?"关闭音乐":"开启音乐","M")}let et=1600,it=0,mt=0,ct=0;function ft(M){if(s("quality").value!=="auto"||!M||x)return;if(ct>0){ct-=M;return}if(it+=M,mt++,it<.32||mt/it>52&&it<2.35)return;const G=mt/it,D=G<41?Math.max(704,et-(G<30?384:192)):G>52?Math.min(p?1152:1600,et+128):et;D!==et&&(et=D,H(),ct=G>52?2:.25),it=mt=0}function H(){const M=s("quality").value==="auto"?et:1600;t.uniforms.cloudStride.value=1+Math.max(0,1152-M)*.00143;const G=Math.max(1,innerWidth),D=Math.max(1,innerHeight),nt=Math.min(devicePixelRatio||1,(Number(s("quality").value)||et)/Math.max(G,D));t.resize(Math.max(2,Math.round(G*nt)),Math.max(2,Math.round(D*nt))),R=!0}p&&(et=960),H(),window.addEventListener("resize",H),s("quality").onchange=()=>{ct=.28,mt=it=0,H()},s("bounce").oninput=M=>{n.indirect.value=Number(M.target.value)*.01,R=!0},s("mirror").onchange=M=>{n.reflections=M.target.value==="on",R=!0},s("sense").oninput=M=>{a.sensitivity=Number(M.target.value)/100};function Y(){const M=h==="walk",G=s("pace");G.step="any",G.min=M?Math.log2(.45):-3,G.max=M?Math.log2(1.6):2,G.value=Math.log2(a.multiplier),G.disabled=!T()}s("pace").oninput=M=>{a.adjust(2**Number(M.target.value)/a.multiplier)};function at(){const M=p?{fly:["左侧移动","滑动环视","右侧升降"],walk:["左侧移动","滑动环视","右侧跳跃"],movie:["点按画面唤出控制栏"],orbit:["单指旋转","双指缩放和平移"]}:{fly:["WASD 移动","单击环视","E/Q 升降","Shift 加速","滚轮调速","Esc 释放鼠标"],walk:["WASD 移动","单击环视","空格跳跃","Shift 奔跑","V 飞行","Esc 释放鼠标"],movie:["Space 播放或暂停","←/→ 前后跳转","V 从此处飞行"],orbit:["左键旋转","右键平移","滚轮缩放","V 从此处飞行"]};s("hint").innerHTML=M[h].map(G=>"<span>"+G.replace(/^(WASD|E\/Q|Shift|Esc|Space|V|←\/→) /,"<kbd>$1</kbd>")+"</span>").join("")}n.tour=s("tour").value,s("tour").onchange=()=>{n.tour=s("tour").value,d=0,E=!0,z(!0),xt(),w(),R=!0,A.focus({preventScroll:!0})};function xt(){U("play",E?"pause":"start",E?"暂停":"播放","Space"),s("scrub").value=d,c.textContent=d>=60?"01:00":"00:"+String(Math.floor(d)).padStart(2,"0")}function F(){E=!E,E&&d>=60&&(d=0),xt(),z(!0),w()}function rt(M){d=Math.max(0,Math.min(60,M)),d===60&&(E=!1),xt(),z(!0),R=!0,w()}function Tt(M,G,D){if(G===void 0&&h===M&&M!=="movie"){P();return}Z();const nt=h==="movie";l.enabled=!1,E=!1,D?h=a.arrive(...D):G!==void 0?h=a.locate(G):(h=M,T()?a.change(M):h==="orbit"?(l.enabled=!0,l.reset(),l.target.set(0,37,0),e.position.set(140,111,392),e.fov=Math.min(110,56*Math.max(1,.99/e.aspect)),l.update()):(d=0,E=!0)),T()||(O(),a.inside.reset(),e.near=.45),nt&&(k=d),n.roaming=h!=="movie",r.dataset.mode=h;for(const X of document.querySelectorAll("[data-action]"))X.setAttribute("aria-pressed",String(X.dataset.action===h));P(),s("timeline").hidden=h!=="movie",xt(),z(h==="movie"),at(),Y(),R=!0,s("notice").classList.remove("show"),G!==void 0&&y?j(vS[G].name,1150):h==="walk"?j(["镜河岸边","中层城墙","上层庭院"][a.level]+" · 步行"):h==="fly"&&y&&j("自由飞行")}function W(){r.classList.remove("clear"),Tt("fly",0)}s("reset").onclick=W,s("play").onclick=F,s("scrub").oninput=M=>rt(Number(M.target.value)),s("scrub").onchange=()=>A.focus({preventScroll:!0});function Vt(M){if(x==="atlas"&&M==="map"==!s("map").hidden){P();return}V.display(M),P("atlas"),R=!0}s("places").onclick=()=>Vt("places"),s("instruments").onclick=()=>Vt("map"),s("help").onclick=()=>P(x==="guide"?"":"guide");for(const M of document.querySelectorAll(".close"))M.onclick=()=>P();for(const M of document.querySelectorAll("[data-action]"))M.onclick=()=>Tt(M.dataset.action);for(const M of[0,28,29,30,31,25,18,21,22,23,24,27,26,17,20,19,14,15,16,5,10,11,12,13,2,8,4,3,1,9,6,7]){const G=vS[M],D=document.createElement("button");D.innerHTML="<b>"+(M<10?(M+1)%10:["T","Y","U","I","J","K","L","N","P","Z","C","⇧P","⇧1","⇧2","⇧3","⇧6","⇧Y","⇧4","⇧5","⇧7","⇧8","⇧9"][M-10])+"</b><span>"+G.name+"<small>"+G.mode+"</small></span>";const nt=_f["./views/"+(M+1)+".jpg"];nt&&(D.style.backgroundImage="url("+nt+")"),D.onclick=()=>Tt("",M),s("cards").appendChild(D)}s("sound").onclick=()=>{S=!S,z(!0)},document.fullscreenEnabled||(s("expand").hidden=!0),s("expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{j("请使用浏览器的全屏功能")}},document.addEventListener("fullscreenchange",()=>{U("expand",document.fullscreenElement?"exit":"full",document.fullscreenElement?"退出全屏":"全屏","F"),H()}),o.addEventListener("click",M=>{M.target.closest("button")&&M.detail&&A.focus({preventScroll:!0})});let It;o.addEventListener("touchstart",M=>{const G=M.target.closest("button");It=G&&!G.closest("#lifts")&&M.touches.length===1?{btn:G,x:M.touches[0].clientX,y:M.touches[0].clientY}:null},{passive:!0}),o.addEventListener("touchend",M=>{const G=M.changedTouches[0];It&&It.btn===M.target.closest("button")&&Math.hypot(G.clientX-It.x,G.clientY-It.y)<10&&M.cancelable&&(M.preventDefault(),It.btn.click()),It=null},{passive:!1});function Jt(){try{if(!A.requestPointerLock)throw Error();A.requestPointerLock()?.catch(()=>j("按住鼠标拖动环视"))}catch{j("按住鼠标拖动环视")}}document.addEventListener("pointerlockerror",()=>j("按住鼠标拖动环视")),document.addEventListener("pointerlockchange",()=>{I=null,r.classList.toggle("locked",q()),q()?j("移动鼠标环视 · Esc 释放鼠标",2500):(Z(),r.classList.remove("clear"),s("notice").classList.remove("show"))}),document.addEventListener("mousemove",M=>{q()&&T()&&a.look(M.movementX,M.movementY)}),A.addEventListener("contextmenu",M=>M.preventDefault()),A.addEventListener("pointerdown",M=>{if(x){P();return}!T()||q()||I||M.button===1||(A.focus({preventScroll:!0}),A.setPointerCapture(M.pointerId),I={id:M.pointerId,x:M.clientX,y:M.clientY,dist:0})}),A.addEventListener("pointermove",M=>{if(!I||I.id!==M.pointerId||q()||!T())return;const G=M.clientX-I.x,D=M.clientY-I.y;I.x=M.clientX,I.y=M.clientY,I.dist+=Math.abs(G)+Math.abs(D),a.look(G,D,M.pointerType==="touch")}),A.addEventListener("pointerup",M=>{if(!I||I.id!==M.pointerId)return;const G=I.dist<4&&M.pointerType==="mouse"&&M.button===0;I=null,G&&Jt()}),A.addEventListener("lostpointercapture",M=>{M.pointerId===I?.id&&(I=null)}),A.addEventListener("wheel",M=>{if(!T()||M.ctrlKey)return;M.preventDefault();const G=a.adjust(2**(-Math.sign(M.deltaY)*.25));Y(),j("移动速度 × "+Number(G.toFixed(2)),900)},{passive:!1});const ot=s("stick");function Bt(M,G,D,nt){let X=null;M.onpointerdown=Mt=>{X===null&&(X=Mt.pointerId,M.setPointerCapture(X),G(Mt))},M.onpointermove=Mt=>{X===Mt.pointerId&&D(Mt)},M.onlostpointercapture=Mt=>{X===Mt.pointerId&&(X=null,nt())}}function Et(M){const G=ot.getBoundingClientRect();let D=(M.clientX-G.left-G.width*.5)/32,nt=(M.clientY-G.top-G.height*.5)/32;const X=Math.max(1,Math.hypot(D,nt));D/=X,nt/=X,a.stick(D,-nt),ot.firstElementChild.style.transform="translate("+32*D+"px,"+32*nt+"px)"}Bt(ot,Et,Et,()=>{a.stick(0,0),ot.firstElementChild.style.transform=""});for(const[M,G]of[["up",1],["down",-1]])Bt(s(M),()=>{h==="walk"?a.hop():a.elevate(G)},()=>{},()=>a.elevate(0));const Gt=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space"];window.addEventListener("keydown",M=>{if(M.metaKey||M.ctrlKey||M.altKey)return;const G=M.code;if(G==="Escape"){P(),r.classList.remove("clear"),O(),Z(),A.focus({preventScroll:!0});return}if(!(M.target.matches?.("select,input")&&(G.startsWith("Arrow")||G==="Space"))&&!(G==="Space"&&M.target.matches?.("button"))){if(Gt.includes(G)&&M.preventDefault(),!M.repeat){if(G==="KeyR")return W();if(G==="KeyM")return s("sound").click();if(G==="KeyF"&&!s("expand").hidden)return s("expand").click();if(G==="KeyG")return s("places").click();if(G==="KeyB")return s("instruments").click();if(G==="Slash")return s("help").click();if(G==="KeyH"){P(),r.classList.toggle("clear");return}if(G==="KeyO")return Tt(h==="orbit"?"fly":"orbit");if(G==="KeyV")return Tt(h==="fly"?"walk":"fly");if(G==="KeyJ")return Tt("",14);if(G==="KeyK")return Tt("",15);if(G==="KeyL")return Tt("",16);if(G==="KeyN")return Tt("",17);if(G==="KeyP")return Tt("",M.shiftKey?21:18);if(G==="KeyZ")return Tt("",19);if(G==="KeyC")return Tt("",20);if(h==="walk"&&a.inside.current&&["KeyE","KeyQ","KeyX"].includes(G)){a.inside.go(G==="KeyE"?1:G==="KeyQ"?-1:0);return}if(G==="KeyT")return Tt("",10);if(G==="KeyY")return Tt("",M.shiftKey?26:11);if(M.shiftKey&&/^Digit[1-9]$/.test(G))return Tt("",{Digit1:22,Digit2:23,Digit3:24,Digit4:27,Digit5:28,Digit6:25,Digit7:29,Digit8:30,Digit9:31}[G]);if(G==="KeyU")return Tt("",12);if(G==="KeyI")return Tt("",13);if(/^Digit[0-9]$/.test(G))return Tt("",(Number(G.at(-1))+9)%10)}if(!x){if(h==="movie"){G==="Space"&&!M.repeat&&F(),(G==="ArrowRight"||G==="ArrowLeft")&&rt(d+(G==="ArrowRight"?1:-1));return}T()&&Gt.includes(G)&&(G==="Space"&&!M.repeat&&a.hop(),a.keys.add(G))}}}),window.addEventListener("keyup",M=>a.keys.delete(M.code)),window.addEventListener("blur",Z),window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("pointerdown",w,{passive:!0}),document.addEventListener("visibilitychange",()=>{Z(),y=0,z(!0),document.hidden||(R=!0)});const pe=s("hallbar");for(const[M,G]of[["floorup",1],["floordown",-1],["doorway",0]])s(M).onclick=()=>a.inside.go(G);function Je(M){const{current:G,floor:D,guiding:nt}=a.inside;if(pe.hidden=h!=="walk"||!G,A.dataset.hall=G?G.id:"",A.dataset.floor=G?D+1:"",A.dataset.guiding=nt?"1":"",!pe.hidden){const pt=G.label+"　"+(D+1)+" / "+G.floors;s("hallname").textContent!==pt&&(s("hallname").textContent=pt),s("floorup").disabled=nt||D===G.floors-1&&a.inside.theta===null,s("floordown").disabled=nt||D===0&&a.inside.theta===null,s("doorway").disabled=nt}const X=e.position;e.getWorldDirection(b);const Mt=(Math.round(Math.atan2(b.x,-b.z)*180/Math.PI)+360)%360;if(g!==Mt){const pt=["北","东北","东","东南","南","西南","西","西北"];s("bearing").textContent=pt[Math.round(Mt/45)%8]+"　"+String(Mt).padStart(3,"0")+"°",s("needle").style.transform="rotate("+Mt+"deg)",g=Mt}s("height").textContent="高度  "+Math.round(pr(X.y))+" m",A.dataset.metres=X.toArray().map(pt=>pr(pt).toFixed(2)).join(","),A.dataset.position=X.toArray().map(pt=>pt.toFixed(3)).join(","),A.dataset.heading=String(Mt),A.dataset.stair=a.stair?.route.id||"",A.dataset.ward=String(a.level),x==="atlas"&&V.update(X,Mt),J=M}function K(M){if(!document.hidden){const G=y?Math.min((M-y)*.001,.1):0;y=M,ft(G),h==="movie"?(n.walkField?.update(e.position,G,!1),E&&(d=S&&!u.paused&&!u.seeking?u.currentTime:d+G,(d>=60||S&&u.ended)&&(d=60,E=!1,z(),w()),xt(),R=!0),R&&t.draw(d,!1,!E)):(k+=G,h==="orbit"?l.update():a.tick(G),n.walkField?.update(e.position,G,h==="walk"),t.draw(k,!0)),(M-J>80||R)&&Je(M),R=!1}requestAnimationFrame(K)}Tt("fly",0),K(performance.now()),o.hidden=!1,s("slate").hidden=!0}function HS(n){if(n.paneLight)return n.paneLight;const t=new Float32Array(256*4),e=new ir(t,32,8,Jn,$n);e.needsUpdate=!0;let i=null;const A=new de(0,0,0,-1),s=new de,r=new de,o={value:0};return n.updates.push((c,p)=>{const a=p.position;let l=18,u;for(const h of n.halls||[]){const k=Math.hypot(a.x-h.x,a.z-h.z)-h.r,d=Math.max(k,h.datum-a.y,a.y-h.datum-h.H);d<l&&(l=d,u=h)}o.value=u?1-De.smoothstep(l,2.25,17):0,u&&(i!==u&&(i=u,t.fill(0),u.panes.forEach((h,k)=>t.set(h,4*(k%u.bays+32*Math.floor(k/u.bays)))),e.needsUpdate=!0),A.set(u.x,u.datum,u.z,u.r),s.set(u.rot,u.bays,u.rise,u.H),r.set(u.hub,u.outer,u.damage?.angle||0,u.damage?1:0))}),n.paneLight={hallBays:{value:e},hallBounds:{value:A},hallInfo:{value:s},hallActive:o,hallShaft:{value:r}}}const YS=`
uniform vec4 hallBounds,hallInfo,hallShaft;
uniform float hallActive;
uniform highp sampler2D hallBays;
vec4 traceWindow(vec3 local,float blur){
  float h=hallInfo.z,bays=hallInfo.y,wall=hallBounds.w-.473;
  float level=floor((local.y-.47)/h);
  float y=local.y-.738-level*h;
  vec3 ray=normalize(vec3(.753,.58,.365));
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
`,tI=YS+`
vec3 glassMist(vec3 eyePoint,vec3 ray,float end,float noise){
  vec3 o=eyePoint-hallBounds.xyz;
  if(hallActive<.01||length(o.xz)>hallBounds.w-.53||o.y<.61||o.y>hallInfo.w)return vec3(0.);
  vec3 beam=vec3(0.);
  float dl=min(8.,end)/7.;
  // Stratify the airborne colour separately from the crisp image on stone.
  for(int i=0;i<7;i++){
    vec3 p=o+ray*dl*(float(i)+.28+.44*noise);
    if(length(p.xz)>hallBounds.w-.51)break;
    vec4 sampleUV=traceWindow(p,.118);
    float s=floor(sampleUV.x*.5+.5);
    if(sampleUV.w>0.){
      float key=cos(sampleUV.y*7.21+s+sampleUV.x*4.4);
      vec3 hue=mix(vec3(.281,.516,.519),vec3(.99,.739,.36),smoothstep(-.65,.64,key));
      beam+=sampleUV.w*mix(hue,vec3(.862,.783,.546),.46+.38*sin(sampleUV.y*12.+s));
    }
  }
  return .0199*dl*beam;
}
`,eI=YS+gS+`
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
  vec3 lamp=vec3(.77,.386,.129)*lit/(.47+d2)*(1.-smoothstep(2.,4.4,d2));
  float outerAO=smoothstep(.0,.69,abs(d));
  float innerAO=smoothstep(.0,.52,abs(r-hallShaft.x));
  float floorAO=smoothstep(.0,.48,abs(y));
  float occlusion=.47+.53*max(min(innerAO,outerAO),floorAO);
  float stair=1.-smoothstep(hallShaft.y-.4,hallShaft.y+.4,r);
  vec3 fill=mix(vec3(.145,.144,.155),vec3(.256,.218,.182),stair);
  fill*=.79+.21*n.y+.15*faces;
  // Bounce from the pale threshold onto the landing and its floor tablet.
  vec3 tablet=vec3(sin(a)*r,y-1.66,cos(a)*r-hallShaft.x);
  fill+=vec3(.47,.356,.226)*exp(-1.27*dot(tablet,tablet));
  vec3 dust=vec3(0.);
  vec3 ray=normalize(vec3(.753,.58,.365));
  vec4 rayPane=traceWindow(local,.012);
  if(rayPane.z>.001){
    vec3 dye=roseDye(rayPane.xy,.0065);
    direct=mix(vec3(1.),dye*1.19,rayPane.z*v);
    float inclination=max(0.,dot(n,ray));
    dust=rayPane.w*(dye*(.236+6.373*inclination)+.038*sqrt(dye));
  }
  return (fill+sky+lamp+dust)*occlusion*v;
}`,FS=`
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
vec3 skyColor(vec3 rd){
  float elev=max(0.,rd.y);
  float facing=sat(dot(rd,sun));
  vec3 sky=mix(vec3(.68,.99,1.24), vec3(.052,.185,.337),pow(1.-exp(-elev*4.38),.63));
  sky += vec3(.058,.041,.021)*phase(.82,facing);
  sky += vec3(.018,.015,.011)*phase(.965,facing);
  sky += vec3(70.,47.,22.)*smoothstep(.999951,.999980,facing);
  if(rd.y>0.023) {
    // wispy high-altitude ice, separate from the cumulus layer
    vec3 q=(eye + rd * ((4800.-eye.y)/rd.y))*.000018;
    q.x-=cloudClock*.00047;
    vec4 p=field(q*vec3(1.0,1.,2.4));
    vec4 f=field(vec3(6.*q.x,p.x*.10+q.y,15.*q.z+p.x*.32));
    float cirrus=smoothstep(.52,.91,p.x*.54+f.x*.32+f.y*.14)*.24*smoothstep(.023,.3,rd.y);
    sky=mix(sky,vec3(1.6,1.65,1.7),cirrus);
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
    vec3 flow=(p-.766*drift)*vec3(.00054,.00034,.00054);
    vec4 macro=field(flow+vec3(.139,.75,.342));
    vec4 w=field((p-.92*drift)*.00101+vec3(.03,.09,.82));
    float base=mix(macro.r,macro.g,.27);
    float rim=1.-smoothstep(120.,315.,abs(r-357.));
    float skyWindow=1.-smoothstep(58.,196.,abs(p.x+.205*p.z));
    float opening=skyWindow*smoothstep(0.,240.,p.z);
    float updraft=clamp((base-.445)*2.6,0.,.90);
    float distanceBank=smoothstep(340.,810.,r);
    float altitude=-125.+560.*updraft*distanceBank;
    altitude+=70.*(macro.b-.4);
    // Near billows allowed on both sides; the camera crosses a low bank during its ascent.
    float edges=max(smoothstep(.16,.7,abs(p.x)/max(r,1.)),smoothstep(0.,180.,-p.z));
    float gate=1.-smoothstep(0.,1.,length((p.xz-vec2(-135.,146.))/vec2(186.,135.)));
    float bankHeight=-104.+rim*(42.+154.*edges+106.*(base-.47)) - 145.*opening;
    bankHeight=mix(bankHeight,min(bankHeight,-88.),smoothstep(0.,.57,gate));
    float top=max(altitude,bankHeight)-19.;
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
    if(shape<-.09)return 0.;
    shape+=.105*(n.b-.54)+.052*(n.a-.56);
    if(highDetail) {
        vec4 e=field(air*.00956+ vec3(0.,time*.00085,0.) + .028*(n.rgb-.5));
        shape+=.061*(e.r-.56)+.062*(e.g-.5)+.034*(e.b-.50)+.015*(e.a-.49);
        if(shape<.088)shape+=.012*(field(air*.0342+vec3(0.,-.003*time,0.)).g-.60);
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
    float occ=visibility(p);
    float silver=phase(.66,c)*.17+.43*phase(-.21,c)+.32;
    float scattered=exp(-tau*.196)*.29+exp(-tau*.05)*.072;
    float direct=silver*exp(-tau*.89);
    vec3 daylight=vec3(2.25,1.92,1.69)*(direct+scattered)*mix(.12,1.,occ);
    float h=smoothstep(-230.,125.,p.y);
    vec3 ambient=mix(vec3(.077,.151,.226),vec3(.261,.414,.611),h);
    ambient *= (.492+.543*exp(-tau*.2));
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
            float air=1.-exp(-t*.00050);
            vec3 aerial=mix(vec3(.74,.957,1.21),vec3(1.35,1.42,1.51),max(0.,c)*.66);
            sum+=trans*a*mix(light,aerial,air);
            trans*=1.-a;
        }
        t+=dt;
    }
    return vec4(sum,trans);
}
`,{sin:QA,cos:Al,PI:fs,min:DS,max:Fp,floor:nI}=Math,Tr=(n,t,e)=>[t*QA(n),e,t*Al(n)],Vo=(n,t,e)=>n+(t-n)*e,zS=(n,t,e)=>t.map((i,A)=>Vo(i,e[A],n)),Co=n=>.5-.5*Al(fs*n),XS=[[0,-26.18,74.4,126.28,-15,69.15,98.6,61.2,.28],[3.06,-11.68,84.72,116.73,-4.91,80.17,85.53,58,1.72],[5.66,1.2,92.19,104.26,-.36,89.76,59.61,56.68,.39],[7.5,4.12,92.86,92.21,-.11,90.48,48.15,57.7,-.97],[10.32,.66,86.34,72.54,-.05,84.83,46.96,61.53,-.74],[12.47,-1.9,82.23,58.16,.66,81.54,40.19,62.61,.66],[13.61,-1.72,81.92,51.25,.53,82.04,33.91,62.46,.72],[15,-.87,82.45,43.94,.48,87.12,25.22,65,.23]],_S=[n=>{const t=Vo(.047,.278,n),e=Tr(t,134.29+.78*QA(n*fs),34.44+.91*n+1.23*n**3),i=Tr(.344+.144*n,132.9-4.94*n,36.71+3.4*n);return[...e,...i,59-5.8*n,-1.28+1.9*n]},n=>{const t=Vo(.212,.553,n);return[...Tr(t,221+226*(1-(1-n)**1.54),87+58*n),...zS(n,[14,62,52],[4,45,8]),52-6.2*n,-1.57*(1-n)]},n=>{const t=Rn[0].first,e=-5.09+39.69*n,i=.5*(e+Math.sqrt(e*e+9)),A=Co(Fp(0,2*n-1)),s=t.a(e),r=t.bottom+26*i/t.length+2.31+.47*(1-Co(n))+.95*A,o=Ge(s,t.R+.57*Al(3.7*n),r),c=Ge(t.a(e+14),t.R-.49-10.77*A,41.76+24.58*n-6.04*A);return[...o,...c,61.8-.5*n,1.04*QA(fs*n)]},n=>{const t=Vo(.534,1.293,n),e=14.12-.85*QA(fs*n),i=59.84+6.99*n*n;return[-43.92+e*QA(t),i,94.09+e*Al(t),-44.55,64.49+1.95*n,93.21,60+1.73*n,0]},n=>Lp(n*7.5,XS).slice(1),n=>Lp((1+n)*7.5,XS).slice(1),n=>{const t=Tr(1.067-.361*n,32.23-5.23*n,82.11+1.18*n*n),e=zS(Co(n),[6.26,82.51,15.19],[.06,87.44,6.63]);return[...t,...e,58.9+1.31*n,-.7*QA(fs*n)]},n=>{const t=1-(1-n)**1.53,e=Vo(3.114,3.441,t),i=Tr(e,28.633-1.34*QA(n*fs),81.81+2.13*Co(n)),A=Tr(e-.824,20.037,82.32+10.7*Co(n));return[...i,...A,54.5+4.6*n,-.37*QA(fs*n)]}];function iI(n,t=n){const e=Fp(0,DS(_S.length-1,nI(t/7.5+1e-6)));return _S[e](Fp(0,DS(1,n/7.5-e)))}function AI(n,t){const e=(i,A,s,r,o,c,p)=>{const a=(t+s)/A,l=a-Math.floor(a),u=r+Math.floor(a)*2.399963,h=(l-.5)*218,k=De.smoothstep(l,.07,.34)*(1-De.smoothstep(l,.68,.94));i.value.set(Math.sin(u)*o+Math.cos(u)*h,c+9*Math.sin(4.27*l+u),Math.cos(u)*o-Math.sin(u)*h,p*k)};e(n.cloudPuff,68,-22.69,-.228,128,52,.484),e(n.cloudWisp,89,42.75,1.07,92,92,.17)}const sI=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
`,$S=`
#include <packing>
varying vec2 st;
uniform vec2 pixel;
uniform float jitter;
uniform mat4 invProj, worldCam;
uniform vec3 eye;
uniform sampler2D rawColor,depthTex;
float hash(vec2 v){
  // Interleaved gradient noise, with a different low-discrepancy offset per subframe.
  return fract(52.982031*fract(dot(v+vec2(jitter*8.3),vec2(.06711056,.00583715))));
}
vec3 fromZ(vec2 u,float d) {
   vec4 p=invProj * vec4(u*2.-1.,d*2.-1.,1.);
   return p.xyz/p.w;
}
vec3 at(vec2 u){return fromZ(u,textureLod(depthTex,u,0.).r);}
`,rI=$S+`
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
  float f=max(.19,exp2(-ao*(2.91/float(AO_STEPS))));
  gl_FragColor=vec4(f,-p.z,0.,1.);
}
`,oI=$S+FS+tI+`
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
    vec3 skyTint=vec3(.397,.493,.612);
    float remote=max(.0,limit-path);
    if(limit>4000.)remote=0.;
    float transmission=1.;
    vec3 radiant=vec3(0.);
    vec3 wind=vec3(.171,-.032,-.065)*time;
    float mie=.471+.232*phase(.56,clamp(dot(rd,sun),-1.,1.));
    if(path>.15){
      float ds=path/float(AIR_STEPS);
      for(int i=0;i<AIR_STEPS;i++){
        vec3 p=eye+rd*(start+ds*(float(i)+u));
        float radius=length(p.xz);
        float envelope=(1.-smoothstep(124.,171.,radius))*smoothstep(4.,38.,p.y)*(1.-smoothstep(115.,165.,p.y));
        float extinction=.000176+.000216*(1.-smoothstep(-121.,-5.,p.y));
        float dust=0.;
        if(envelope>.001){
          vec3 q=(p-wind)*vec3(.018,.034,.018);
          vec4 n=field(q);
          float wisps=smoothstep(.25,.742,dot(n.rgb,vec3(.59,.293,.117)));
          float shelf=min(abs(p.y-34.),min(abs(p.y-60.),abs(p.y-83.)));
          float low=1.-smoothstep(.91,12.,shelf);
          float nearWard=1.-smoothstep(96.,158.,radius);
          dust=envelope*(.00046+(.00149+.00217*low)*wisps)*(.49+.51*nearWard);
        }
        extinction+=dust;
        // Single scattering with shadow-map visibility toward the sun.
        float alpha=1.-exp(-extinction*ds);
        float beam=visibility(p);
        vec3 fill=mix(vec3(.143,.219,.334),vec3(.174,.227,.311),dust/extinction);
        vec3 source=fill+vec3(.773,.886,1.01)*mie*beam*(.463+1.17*envelope);
        radiant+=transmission*alpha*source;
        transmission*=1.-alpha;
      }
    }
    return radiant+transmission*mix(skyTint,surface,exp(-remote*.000153));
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
      col+=skyColor(rd)*(1.-color.a);
   } else {
      float ao=occlusion(-ray.z);
      col*=mix(vec3(.163,.178,.21),vec3(1.),ao);
    }
   col=inAir(col,rd,limit,u);
   col+=glassMist(eye,rd,limit,u);
   vec4 cloud=cloudLayer(eye,rd,limit,u);
   vec3 rgb=col*cloud.a+cloud.rgb;
   if(empty && color.a>.001){
      // Particles and spray are concentrated on the island, in front of the far bank.
      float t=smoothstep(0.,.36,color.a)*.84;
      rgb=mix(rgb,color.rgb+(1.-color.a)*(skyColor(rd)*cloud.a+cloud.rgb),t);
   }
   if(debugMode==1.)rgb=vec3(occlusion(-ray.z));
   if(debugMode==2.)rgb=color.rgb;
   gl_FragColor=vec4(clamp(rgb,vec3(0.),vec3(32.))*weight,weight);
}
`,aI=`
varying vec2 st;
uniform sampler2D source;
uniform vec2 spacing;
uniform float threshold;
void main(){
  vec3 c=vec3(0.);
  float total=0.;
  for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){
     vec2 v=vec2(x,y);
     float w=exp(-.32*dot(v,v));
     vec3 rgb=textureLod(source,st+v*spacing,0.).rgb;
     float l=dot(rgb,vec3(.25,.65,.1));
     c+=w*rgb*mix(1.,smoothstep(.61,2.80,l),threshold);
     total+=w;
  }
  gl_FragColor=vec4(c/total,1.);
}`,lI=`
varying vec2 st;
uniform sampler2D source,glowA,glowB,glowC;
uniform vec2 pixel;
uniform float t,exposure,grain,smoothing;
float filmLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 curve(vec3 v){
    // Soft-film toe, shoulder, slight desaturation of specular highlights.
    v=max(v,vec3(0.));
    vec3 rgb=(v*(2.51*v+.038))/(v*(2.43*v+.65)+.155);
    float y=filmLuma(rgb);
    rgb=mix(vec3(y),rgb,1.0-.15*smoothstep(.75,1.,y));
    return clamp(rgb*.982+.003,0.,1.);
}
float noise(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yxz+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
void main(){
    vec3 rgb=texture2D(source,st).rgb;
    // A light spatial resolve while the viewpoint moves. Keep high contrast detail.
    if(smoothing>.0){
      vec3 a=texture2D(source,st+vec2(pixel.x,0.)).rgb;
      vec3 b=texture2D(source,st-vec2(pixel.x,0.)).rgb;
      vec3 c=texture2D(source,st+vec2(0.,pixel.y)).rgb;
      vec3 d=texture2D(source,st-vec2(0.,pixel.y)).rgb;
      vec3 avg=(a+b+c+d)*.25;
      float lum=filmLuma(rgb);
      float edge=abs(filmLuma(avg)-lum)/(.02+lum);
      rgb=mix(rgb,avg,smoothing*mix(.28,.52,smoothstep(.0,.19,edge)));
    }
    vec2 q=st*2.-1.;
    float r2=dot(q,q);
    vec3 halo=.019*texture2D(glowA,st).rgb+.023*texture2D(glowB,st).rgb+.025*texture2D(glowC,st).rgb;
    rgb+=halo*vec3(1.,.96,.86);
    rgb*=exposure*max(.66,1.-.098*r2-.036*r2*r2);
    // Ivory, leaf gold, verdigris and blue-grey atmosphere.
    float y=filmLuma(rgb);
    rgb=mix(vec3(y),rgb,.865);
    rgb+=vec3(.003,.006,.009)*(1.-smoothstep(.0,.34,y));
    rgb*=vec3(1.018,1.019,.989);
    rgb=curve(rgb);
    rgb=pow(rgb,vec3(1./2.2));
    float ng=noise(gl_FragCoord.xy+t*vec2(161.,87.))-.5;
    rgb+=ng*grain;
    gl_FragColor=vec4(rgb,1.);
}
`;function sl(n,t,e=!1,i={}){const A=new Ei(n,t,{type:Wi,depthBuffer:e,...i});return e&&(A.depthTexture=new ip(n,t,RA),A.depthTexture.minFilter=A.depthTexture.magFilter=Be),A}function gr(n,t){let e=0,i=1/t;for(;n>0;)e+=n%t*i,n=Math.floor(n/t),i/=t;return e}async function cI(n){const{renderer:t,light:e,camera:i,scene:A,time:s,sun:r,options:o}=n;let{width:c,height:p}=o;const{fps:a,quality:l,debug:u}=o,h=l==="live",k=l==="film",d=o.samples||1,E=sl(c,p,!0),S=sl(c,p,!1,{format:Xl,minFilter:Be,magFilter:Be}),y=sl(c,p),J=[4,16,48].map(Y=>sl(Math.ceil(c/Y),Math.ceil(p/Y))),m=new ye;m.setAttribute("position",new $t([-1,-1,0,3,-1,0,-1,3,0],3));const f=new fe(m);f.frustumCulled=!1;const I=new ko(-1,1,1,-1,0,1),x=await fetch(window.AERO_FILES?.["cloud-volume.bin"]||"/assets/cloud-volume.bin"),g=new oh(new Uint8Array(await x.arrayBuffer()),128,128,128);g.format=Jn,g.minFilter=g.magFilter=Mn,g.wrapS=g.wrapR=g.wrapT=IA,g.needsUpdate=!0;const R={...HS(n),pixel:{value:new Qt(1/c,1/p)},jitter:{value:0},eye:{value:i.position},cloudPuff:{value:new de},cloudWisp:{value:new de},time:s,cloudClock:{value:0},cloudStride:{value:1},sun:{value:r},worldCam:{value:i.matrixWorld},invProj:{value:i.projectionMatrixInverse},rawColor:{value:E.texture},depthTex:{value:E.depthTexture},aoTex:{value:S.texture},weather:{value:g},shade:{value:null},lightMatrix:{value:e.shadow.matrix},weight:{value:1/d},debugMode:{value:u==="ao"?1:u==="raw"?2:0},sprayActive:{value:o.only&&!o.only.includes("water")?0:1}},T=(Y,at,xt={})=>new Ue({uniforms:at,vertexShader:sI,fragmentShader:Y,depthTest:!1,depthWrite:!1,blending:Xi,...xt}),q=T(rI,R,{defines:{AO_STEPS:h?9:k?16:12}}),b=T(oI,R,{transparent:!0,blending:ts,premultipliedAlpha:!0,defines:{SKY_STEPS:h?118:k?222:148,STEP_SCALE:h?"2.1":k?"1.0":"1.6",LIGHT_STEPS:h?5:k?6:5,AIR_STEPS:h?14:k?40:20}}),V=T(aI,{source:{value:y.texture},spacing:{value:new Qt},threshold:{value:1}}),U=T(lI,{smoothing:{value:0},source:{value:y.texture},glowA:{value:J[0].texture},glowB:{value:J[1].texture},glowC:{value:J[2].texture},t:{value:0},exposure:{value:.79},grain:{value:.008},pixel:R.pixel});function j(Y,at,xt=!0){f.material=Y,t.setRenderTarget(at),xt&&t.clear(),t.render(f,I)}const w=Array.from({length:d},(Y,at)=>[gr(at+1,2)-.5,gr(at+1,3)-.5,((at+.5)/d-.5)*o.shutter/a]),Z=w.reduce((Y,at)=>Y+at[0],0)/d,O=w.reduce((Y,at)=>Y+at[1],0)/d;let P=!1;t.autoClear=!1,t.setClearColor(0,0),t.info.autoReset=!1;const z=new Q,et=new ve;let it=0,mt=-1,ct=0;function ft(Y,at=!1,xt=!1){const F=xt?8:d,rt=h&&at&&F===1;(!rt||i.position.distanceToSquared(z)>1e-9||1-Math.abs(i.quaternion.dot(et))>1e-10||Math.abs(i.fov-mt)>.001)&&(it=0),z.copy(i.position),et.copy(i.quaternion),mt=i.fov,b.blending=rt?$A:ts,U.uniforms.smoothing.value=h&&!xt?rt?1/Math.max(1,it):1:0,R.weight.value=rt?1/(it+1):1/F,t.info.reset();for(let W=0;W<F;W++){const[Vt,It,Jt]=xt?[gr(W+1,2)-.5,gr(W+1,3)-.5,0]:w[W],ot=Y+Jt;if(s.value=ot,R.cloudClock.value=ot,AI(R,ot),at?i.updateProjectionMatrix():Bp(i,ot,o.pose||(n.tour==="woodland"?iI(ot,Y):null)),rt&&it){ct=(ct+1)%32;const Bt=i.projectionMatrix;Bt.elements[8]+=2*(gr(ct+1,2)-.5)/c,Bt.elements[9]+=2*(gr(ct+1,3)-.5)/p,i.projectionMatrixInverse.copy(Bt).invert()}if(F>1){const Bt=i.projectionMatrix;Bt.elements[8]+=(Vt-Z)*2/c,Bt.elements[9]+=(It-O)*2/p,i.projectionMatrixInverse.copy(Bt).invert()}if(k&&d>1){const Bt=2.39996323*W,Et=1.88*Math.sqrt((W+.5)/d),Gt=new Q().crossVectors(r,new Q(0,1,0)).normalize();Gt.applyAxisAngle(r,Bt).multiplyScalar(Et),e.position.copy(e.target.position).addScaledVector(r,390).add(Gt),t.shadowMap.needsUpdate=!0}for(const Bt of n.updates)Bt(ot,i);n.reflect?.(),t.setRenderTarget(E),t.clear(),t.render(A,i),R.shade.value=e.shadow.map?.texture||null,R.jitter.value=(rt&&it?ct:W)*.6180339887%1,j(q,S),j(b,y,W===0&&!it),rt&&(it=Math.min(it+1,6))}let Tt=y;for(const W of J)V.uniforms.source.value=Tt.texture,V.uniforms.spacing.value.set(1.19/Tt.width,1.19/Tt.height),V.uniforms.threshold.value=Tt===y?1:0,j(V,W),Tt=W;U.uniforms.exposure.value=.827+.16*(at?1-De.smoothstep(i.position.length(),115,175):De.smoothstep(Y,48,56)),U.uniforms.t.value=Y,j(U,null),P||(P=!0,console.log("Rendered "+JSON.stringify(t.info.render)+" / "+JSON.stringify(t.info.memory)))}function H(Y,at){if(!(Y===c&&at===p)){it=0,c=Y,p=at,t.setSize(c,p,!1),i.aspect=c/p,i.updateProjectionMatrix();for(const xt of[E,S,y])xt.setSize(c,p);J.forEach((xt,F)=>{const rt=[4,16,48][F];xt.setSize(Math.ceil(c/rt),Math.ceil(p/rt))}),R.pixel.value.set(1/c,1/p)}}return{draw:ft,resize:H,uniforms:R,grade:U.uniforms}}const pI=`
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
`,uI=`
  #include <packing>
  varying vec3 wp;
  varying vec2 lane;
  varying vec2 current;
  uniform vec3 eye;
  uniform sampler2D reflection;
  uniform sampler2D shallows;
  uniform float hasMirror;
  uniform mat4 toMirror;
  #ifdef POOL
  uniform vec2 sources[3];
  #else
  uniform vec2 sources[${Ir.length+dr.length}];
  #endif
  #ifdef POOL
    uniform sampler2D submerged;
    uniform vec2 pixel;
    uniform mat4 projectionMatrix;
  #endif
`+FS+`
  // Normal field of capillary waves advected by the bend of the current.
  vec2 wave(vec2 p,vec2 v,float t){
    vec2 a=p*vec2(.23,.46)+v*t*.081;
    vec2 b=vec2(dot(p,vec2(.72,.69)),dot(p,vec2(-.69,.72)))*.84-v*t*.17;
    vec2 c=vec2(p.y*1.6,p.x*2.4)+v.yx*t*.71;
    vec2 ripple=.53*texture2D(shallows,a).xy+.29*texture2D(shallows,b).yx+.18*texture2D(shallows,c).xy;
    return (ripple-.5)*2.;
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
    #ifdef POOL
      // Shelter from the prevailing wind. Separate spreading rings from drops
      // arriving at slightly different intervals beneath the canopy.
      flow*=.46;
      for(int j=0;j<3;j++){
        vec2 d=p-sources[j];
        float rr=length(d);
        float age=mod(time*.87+float(j)*1.533,3.74);
        float wavefront=rr-1.56*age;
        flow+=.084*cos(wavefront*18.)*normalize(d+.001)
          *exp(-wavefront*wavefront*3.8-rr*.24)*smoothstep(.0,.18,age)*(1.-smoothstep(2.9,3.74,age));
      }
    #else
    float spark=0.;
    for(int j=0;j<${Ir.length+dr.length};j++){
      vec2 d=p-sources[j];
      float rr=length(d);
      flow+=.23*cos(10.*rr-time*8.3)*normalize(d+.001)*exp(-rr*.31);
      spark+=1.-smoothstep(.62,3.4,length(d*vec2(.93,1.06))+flow.x*2.2);
    }
    #endif
    float bank=min(lane.x,lane.y);
    float depth=smoothstep(-.35,2.25,bank+flow.x*.42);
    float sunlit=lit(wp);
    vec3 N=normalize(vec3(flow.x*.235,1.,flow.y*.208));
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
      air=skyLight*cloud.a+cloud.rgb;
    }
    vec3 mirror=mix(air, image.rgb+(1.-image.a)*air,solid);
    float caustic=pow(1.-sat(abs(flow.x+.51*flow.y)*6.),3.);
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
    vec3 bed=mix(vec3(.126,.151,.109),vec3(.048,.079,.077),depth);
    bed*=.41+sunlit*(.77+.37*caustic);
    vec3 transmittance=exp(-vec3(.78,.58,.45)*(.32+depth)/max(.18,V.y));
    vec3 base=bed*(.79+.48*transmittance)+vec3(.006,.009,.012);
    float visibility=mix(.109,.96,F);
    vec3 color=mix(base,mirror,visibility);
    float highlight=pow(max(0.,dot(dir,sun)),840.)+pow(max(0.,dot(dir,sun)),85.)*.055;
    color+=vec3(9.,7.7,4.4)*highlight*sunlit;
    float foam=1.-smoothstep(-.08,.25,bank+flow.x*.43);
    foam=max(foam*.57,spark)*(.54+flow.y*1.12);
    color=mix(color,vec3(.55,.72,.75)*(.74+.64*sunlit),sat(foam));
    #endif
    // A silt-darkened meniscus and shallow contact band along the quay.
    color*=.78+.22*smoothstep(.0,.61,bank);
    color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,.79);
    gl_FragColor=vec4(color,1.);
  }
`;function hI(n=go){const t=new ye,e=[],i=[],A=[],s=[],{cos:r,sin:o,PI:c}=Math;function p(a,l){for(let u=0;u<=a;u++){const[h,k,d,E,S,y=0,J=!1]=l(u/a),m=e.length/3;for(const f of[k,d]){const I=J?f:0,x=J?y:f;e.push(I*r(h)+x*o(h),n,-I*o(h)+x*r(h)),i.push(f-k,d-f),A.push(E,S)}u<a&&s.push(m,m+1,m+2,m+2,m+1,m+3)}}return p(1040,a=>{const l=a*2*c;return[l,ms(l)-.13,il(l)+.17,r(l),-o(l)]}),p(36,a=>[-.65,-2.61,2.61,-o(-.65),-r(-.65),139.23+a*27.33,!0]),t.setAttribute("position",new $t(e,3)),t.setAttribute("uv",new $t(i,2)),t.setAttribute("stream",new $t(A,2)),t.setIndex(s),t}function SI(){const n=new ye,t=[],e=[],i=[],A=[],s=544;for(let r=0;r<=s;r++){const o=r*Math.PI*2/s,c=Math.sin(o),p=Math.cos(o),a=SA(o),l=Pe(o);for(const h of[a-.34,l+.42])t.push(c*h,mr,p*h),e.push(h-a,l-h),i.push(-p*.42+.92,c*.42+.64);const u=2*r;r<s&&A.push(u,u+1,u+2,u+2,u+1,u+3)}return n.setAttribute("position",new $t(t,3)),n.setAttribute("uv",new $t(e,2)),n.setAttribute("stream",new $t(i,2)),n.setIndex(A),n}async function td(n,t,e){const i=e?mr:go,{camera:A,scene:s,renderer:r,light:o}=n,c=new Ei(768,432,{type:Wi,depthBuffer:!0}),p=new re,a=new vn,l={...t,toMirror:{value:p},reflection:{value:c.texture},hasMirror:{value:0},sources:{value:e?Yf.map(V=>new Qt(...V)):[...Ir,...dr.map(V=>V.end)].map(V=>new Qt(133.7*Math.sin(V),133.7*Math.cos(V)))},shallows:{value:(await n.tex("stone")).normalMap}},u=new Ue({vertexShader:pI,fragmentShader:uI,uniforms:l,side:Se,defines:{POOL:e,SKY_STEPS:64,LIGHT_STEPS:3,STEP_SCALE:"3.7"}}),h=new fe(e?SI():hI(),u);if(h.name=e?"Old oak • woodland pool":"Jade river • mirrored surface",e){let V;l.submerged={value:null},h.renderOrder=42,h.onBeforeRender=U=>{const j=U.getRenderTarget();if(!j)return;const{width:w,height:Z}=j;(!V||V.image.width!==w||V.image.height!==Z)&&(V?.dispose(),V=new Nk(w,Z),V.type=Wi,V.magFilter=V.minFilter=Mn,l.submerged.value=V),U.copyFramebufferToTexture(V)}}s.add(h);const k=new rA,d=new de,E=new de,S=new Q,y=new Q(0,1,0),J=new Ua,m=new re,f=e?39:165,I=new TA(new Q(-f,i,-f),new Q(f,i+.1,f)),x=new re,g=new Q,R=new ve;n.quality==="live"&&a.layers.set(1);let T=-10,q=0;function b(){t.shade.value=o.shadow.map?.texture||null;const V=A.position;A.updateMatrixWorld(!0);const U=r.domElement.width,j=r.domElement.height,w=n.quality==="film"?1:Math.min(.7,1088/Math.max(U,j))/Math.sqrt(t.cloudStride.value),Z=Math.max(2,Math.round(U*w)),O=Math.max(2,Math.round(j*w));J.setFromProjectionMatrix(m.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));const P=Math.hypot(V.x,V.z),z=(mt,ct)=>P<mt&&(V.y-ct)*(146-P)<(mt-P)*(V.y-i),et=e?P>87&&V.y<81.5:z(85,80.7)||z(112,57.7);if(!n.reflections||et||V.y<i+.025||!J.intersectsBox(I)){l.hasMirror.value=0;return}if(l.hasMirror.value&&q===A.fov&&c.width===Z&&c.height===O){if(n.quality==="live"&&P>214&&n.mirrorDrawn&&Math.abs(n.time.value-T)<.055&&Math.abs(A.quaternion.dot(R))>.99955&&g.distanceToSquared(V)<1.44)return;const mt=Math.abs(n.time.value-T);if(mt<.1&&x.equals(A.matrixWorld)||n.quality==="live"&&mt<.032&&V.distanceToSquared(g)<.009&&Math.abs(A.quaternion.dot(R))>.99986)return}g.copy(V),R.copy(A.quaternion),c.setSize(Z,O),x.copy(A.matrixWorld),q=A.fov,T=n.time.value,a.position.copy(V),a.position.y=2*i-V.y,A.getWorldDirection(S),S.y*=-1,a.up.set(0,1,0).applyQuaternion(A.quaternion),a.up.y*=-1,a.lookAt(S.add(a.position)),a.updateMatrixWorld(!0),a.near=.06,a.far=A.far,a.fov=2*De.radToDeg(Math.atan(Math.tan(De.degToRad(A.fov)*.5)*1.09)),a.aspect=A.aspect,a.updateProjectionMatrix(),k.set(y,-i+.018).applyMatrix4(a.matrixWorldInverse),d.set(...k.normal.toArray(),k.constant);const it=a.projectionMatrix.elements;E.set((Math.sign(d.x)+it[8])/it[0],(Math.sign(d.y)+it[9])/it[5],-1,(1+it[10])/it[14]),d.multiplyScalar(2/d.dot(E)),it[2]=d.x,it[6]=d.y,it[10]=d.z+1,it[14]=d.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),p.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.setRenderTarget(c),r.clear(),r.render(s,a),n.mirrorDrawn=!0,r.setRenderTarget(null),l.hasMirror.value=1}return{water:h,reflect:b,uniforms:l}}async function dI(n,t){const e=[await td(n,t,!1)];n.grove&&e.push(await td(n,t,!0)),n.quality==="live"&&n.scene.traverse(i=>{!i.userData.interiorDetail&&!i.userData.noBake&&i.layers.enable(1)}),n.reflections=!0,n.waters=e,n.reflect=()=>{for(const i of e)i.water.visible=!1;n.mirrorDrawn=!1;for(const i of e)i.reflect();for(const i of e)i.water.visible=!0;t.shade.value=n.light.shadow.map?.texture||null}}function kI(n){const t=new ye,e=[],i=[],A=ce(5241718);for(let o=0;o<1376;o++){e.push(A(-11,11),A(-11,11),A(-11,11));const c=A(4,16)*1e-6,p=2*(2140-1.2)*9.81*c**2/(9*181e-7);i.push(p,A(.53,1.18))}t.setAttribute("position",new $t(e,3)),t.setAttribute("grain",new $t(i,2));const s=new Ue({depthWrite:!1,transparent:!0,blending:ts,uniforms:{sunDepth:{value:null},sunMatrix:{value:n.light.shadow.matrix},seconds:n.time},vertexShader:`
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
      }`}),r=new co(t,s);r.frustumCulled=!1,r.name="Daylight • airborne dust",r.userData.noBake=!0,r.onBeforeRender=()=>s.uniforms.sunDepth.value=n.light.shadow.map?.texture||null,n.scene.add(r)}const{floor:Mr,abs:Dp,min:ed,max:nd}=Math,EI=new Set(["Herb garden / cover","Ward • grass"]),rl=[32,58,81];function JI(n){const t=rl.map(()=>new Map),e=(i,A)=>i*512+A;return n.updateMatrixWorld(!0),n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh)return;const A=i.material?.name,s=EI.has(A);if(!s&&A!=="Foundation / paving")return;const{index:r,attributes:o}=i.geometry,c=o.position;if(!r)return;const p=i.matrixWorld.elements[13],a=r.array;for(let l=0;l<a.length;l+=3){const u=a[l],h=a[l+1],k=a[l+2],d=p+c.getY(u),E=d>78?2:d>56?1:0;if(d<rl[E]-.85||d>rl[E]+(E?2.34:2.79))continue;const S=c.getX(u),y=c.getZ(u),J=c.getX(h)-S,m=c.getZ(h)-y,f=c.getX(k)-S,I=c.getZ(k)-y,x=J*I-f*m;if(Dp(x)<1e-8)continue;const g=c.getY(h)-c.getY(u),R=c.getY(k)-c.getY(u),T=(g*I-m*R)/x,q=(J*R-g*f)/x;if(Dp(T)+Dp(q)>2.05)continue;const b=Mr(S+ed(0,J,f)),V=Mr(S+nd(0,J,f)),U=Mr(y+ed(0,m,I)),j=Mr(y+nd(0,m,I));if((V-b+1)*(j-U+1)>60)continue;const w={x:S,y:d,z:y,a:I/x,b:-f/x,c:-m/x,d:J/x,dx:T,dz:q,soil:s},Z=t[E];for(let O=b;O<=V;O++)for(let P=U;P<=j;P++){const z=e(O,P),et=Z.get(z);et?et.push(w):Z.set(z,[w])}}}),(i,A,s)=>{const r=t[i].get(e(Mr(A),Mr(s)));let o=!1,c=0,p=0,a=rl[i];const l=A*A+s*s;if(i===2&&l<45.7*45.7&&(a=77),i===2&&A*A+(s-36.6)**2<5.47**2&&(a=81.23),r)for(const u of r){const h=A-u.x,k=s-u.z,d=u.a*h+u.b*k;if(d<-1e-5||d>1.00001)continue;const E=u.c*h+u.d*k;if(E<-1e-5||E+d>1.00001)continue;const S=u.y+u.dx*h+u.dz*k;S<a||(a=S,c=u.dx,p=u.dz,o=u.soil)}return{y:a,dx:c,dz:p,soil:o}}}function mI(){const n=new de(0,-1e3,0,0),t=n.clone();let e=!1;function i(A,s,r){const{x:o,y:c,z:p}=A;if(!r||s<=0){n.set(0,-1e3,0,0),t.copy(n),e=!1;return}const a=Math.hypot(o-n.x,p-n.z),l=e&&a<1.14?a/s:0,u=De.smoothstep(pr(l),.06,2.31),h=De.damp(n.w,u,9,s);n.set(o,c-fn,p,h),!e||a>1.14?t.copy(n):t.lerp(n,1-Math.exp(-6.4*s)),e=!0}return{foot:n,trail:t,update:i}}function yI(n,t,e){n.uniforms.treadFront={value:t.foot},n.uniforms.treadBack={value:t.trail};const i=e?`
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
  `)}const{PI:qr,abs:Cn,sin:Ve,cos:an,hypot:Is,min:fI,max:II,sqrt:RI,atan2:xI,floor:Rs}=Math,xi=qr*2,NA=(n,t)=>t[Rs(n(0,t.length))],ol=n=>n.map(t=>new wt(t)),id=new Q(0,1,0),zp=ol([7377976,6654260,8889158,7573294,8692284,7704651,5207080]),Ad=ol([4352050,6856770,4355115,7377719,6194736,3765564,8890945]),Xp=ol([11036456,10047529,13929e3,14854962,13604392,9263146,9920826,12005907,13206297,12556092,10127927,7622705]),TI=ol([6781991,8750380,11632413,9596972,7499825,5459736]);function sd(){const n=[],t=[],e=[],i=[],A=[];function s(o,c,p,a,l,u,h){const k=n.length/3;return n.push(o,c,p),t.push(...a),e.push(...l),i.push(u,h),k}function r(){const o=new ye;for(const[c,p,a]of[["position",n,3],["normal",t,3],["color",e,3],["uv",i,2]])o.setAttribute(c,new $t(p,a));return o.setIndex(A),o.computeBoundingSphere(),o}return{vertex:s,index:A,finish:r}}function _p(n,t){const e=ce(n),{vertex:i,index:A,finish:s}=sd();for(let r=0;r<t;r++){const o=r*2.39996323+e(-.47,.47),c=Ve(o),p=an(o),a=e(.024,.155),l=a*c,u=a*p,h=e(.57,1.238)*(1-a*1.94),k=e(.032,.27)*(1+.9*a),d=e(.0074,.0185),E=e(.72,1.159),S=e(-.89,.89);let y;for(const[J,m,f,I,x]of[[0,0,-.123,1,.24],[1,.41,.42,.87,.73],[2,.76,.77,.54,1.07],[3,1,.89,0,1.44]]){const g=m*m*k,R=l+c*g,T=u+p*g,q=an(o+S*m),b=Ve(o+S*m),V=f*h,U=x*E,j=[U*(.72+.51*m*m),U,U*(.96-.37*m)],w=nn([-.36*c+S*.4,.69+.31*m,-.36*p]),Z=i(R-q*d*I,V,T+b*d*I,w,j,I?.08:.5,m);J===3?A.push(y,y+1,Z):(i(R+q*d*I,V,T-b*d*I,nn([w[0]+.46*q,w[1],w[2]-.46*b]),j,.92,m),J&&A.push(y,y+1,Z+1,y,Z+1,Z)),y=Z}}return s()}function $p(n){const{vertex:t,index:e,finish:i}=sd(),A=n===0?[0,.092,.15,.107,.213,.225,.128,.241,.222,.143,.179,.131,.081,0]:[0,.094,.155,.201,.222,.196,.168,.108,.051,0];for(let r=0;r<A.length;r++){const o=r/(A.length-1),c=A[r],p=n?.76:1;for(let a=-1;a<=1;a++){const l=c*p*(a<0?.96:1.06),u=a*l,h=.026*Ve(qr*o)+.044*an(qr*2.21*o)*o*o,k=.009+.036*Cn(a)*Ve(qr*o)+h*.36+.084*(o-.47)**2,d=1+.18*o-.17*Cn(a)+.091*Ve(r*2+a),E=nn([a*-.28,1,.19*an(4.67*o)]),S=t(u+.037*Ve(qr*o*1.28),k,o-.5,E,[d,d*(.91-.13*Cn(a)),d*.69],.5+u,o);r>0&&a>-1&&e.push(S-4,S-1,S,S-4,S,S-3)}}const s=t(-.014,.023,-.47,[0,1,0],[.54,.41,.19],.49,0);return t(.014,.023,-.47,[0,1,0],[.54,.41,.19],.51,0),t(.016,.019,-.698,[0,1,0],[.65,.42,.23],.5,0),e.push(s,s+1,s+2),i()}function rd(n,t){const e=new jA({name:t?"Sward • lit blades":"Windfall • curled autumn leaves",vertexColors:!0,roughness:t?.881:.694,side:Se});return e.customProgramCacheKey=()=>(t?"sward-4":"litter-4")+(n.walkField?"-walk":""),e.onBeforeCompile=i=>{i.uniforms.meadowClock=n.time,i.vertexShader=`varying vec2 bladeUV;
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
    `),n.walkField&&yI(i,n.walkField,t),i.fragmentShader=`varying vec2 bladeUV;
`+i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${t?"diffuseColor.rgb*=vec3(.99,1.04,1.08);":`
        float u=abs(bladeUV.x-.5);
        float rib=1.-smoothstep(.004,.013+fwidth(u),u);
        float network=abs(fract(7.1*bladeUV.y-4.6*u+.41)-.5);
        float vein=(1.-smoothstep(.019,.062+fwidth(bladeUV.y)*7.,network))*(1.-smoothstep(.09,.18,u));
        diffuseColor.rgb*=1.+.26*rib+.165*vein;
      `}
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      ${t?"normal=normalize(normal*.52+.48*mat3(viewMatrix)*vec3(0.,1.,0.));":""}
    `).replace("#include <lights_fragment_begin>",`
      #include <lights_fragment_begin>
      #if NUM_DIR_LIGHTS > 0
        ${t?`float reverseLight=clamp(-dot(geometryNormal,directLight.direction),0.,1.);
        reflectedLight.directDiffuse+=material.diffuseColor*directLight.color*RECIPROCAL_PI*
           (.058+.47*reverseLight)*(.42+.58*bladeUV.y);`:""}
      #endif
    `)},e}function gI(){const n=new rr(.682,1.246).rotateX(-qr*.5).translate(.024,-.006,.011),t=new Ue({transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,vertexShader:`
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
    `});return{g:n,material:t}}function od(n,t){const e=new Map,i=t?19:26,A=t?[_p(9741,12),_p(6321,13),_p(1752,11)]:[$p(0),$p(1)],s=rd(n,t),r=t?null:gI(),o=new un;o.name=t?"Wild grass • instanced meadows":"Fallen leaves • stair, causeway and shore";const c=ce(t?51272:715852),p=new Q,a=new Q,l=new Q,u=new ve,h=new ve,k=new re;let d=0;function E(y,J,m,f,I,x,g,R,T,q,b=1){const V=Rs(y/i),U=Rs(m/i),j=Rs((J+6)/21),w=t||c()<.73?0:1,Z=V+U*100+j*1e4+w*1e5;let O=e.get(Z);O||(O={i:V,j:U,variant:w,entries:[],low:J,high:J},e.set(Z,O)),O.entries.push(y,J,m,f,I,x,g,R,T,q.r*b,q.g*b,q.b*b),O.low=fI(O.low,J),O.high=II(O.high,J),d++}function S(){const y=[];for(const{i:x,j:g,variant:R,entries:T,low:q,high:b}of e.values()){const V=T.length/12,U=t?NA(c,A):A[R],j=new UA(U,s,V);j.name=s.name+" / "+x+" "+g,j.receiveShadow=!0,j.userData.noBake=!0;const w=new wt;for(let P=0;P<V;P++){const z=Rs(c(P,V))*12,[et,it,mt,ct,ft,H,Y,at,xt,F,rt,Tt]=T.slice(z,z+12);if(z!==P*12)for(let W=0;W<12;W++)T[z+W]=T[P*12+W];p.set(et,it,mt),u.setFromUnitVectors(id,l.set(-ct,1,-ft).normalize()).multiply(h.setFromAxisAngle(id,xt)),k.compose(p,u,a.set(H,Y,at)),j.setMatrixAt(P,k),j.setColorAt(P,w.setRGB(F,rt,Tt))}const Z=new Q((x+.5)*i,(q+b)*.5,(g+.5)*i);j.boundingSphere=new os(Z,Is(i*.71,(b-q)*.5)+1.97);let O;r&&(O=new UA(r.g,r.material,0),O.name="Leaf contact",O.instanceMatrix=j.instanceMatrix,O.count=V,O.boundingSphere=j.boundingSphere,O.userData.noBake=!0,o.add(O)),y.push({mesh:j,count:V,center:Z,imprint:O}),o.add(j)}e.clear(),n.scene.add(o);const J=t?20:31,m=t?114:108,f=n.quality==="live"?1:1.53,I=(x,g)=>{const R=g.position;for(const T of y){const q=R.distanceTo(T.center)/f,b=(1-.86*be(J,72,q))*(1-be(66,m,q));T.mesh.count=Math.round(T.count*b),T.mesh.visible=T.mesh.count>0,T.imprint&&(T.imprint.visible=q<45,T.imprint.count=T.mesh.count)}};return n.updates.push(I),{total:d,tiles:y,group:o}}return{add:E,finish:S}}function MI(n,t,e,i){const A=[[2,30,86.04,419e3],[1,90.2,113.4,242e3],[0,117.3,123.68,92e3],[2,26,46.21,128e3],[2,11,21,13400]];for(const[s,r,o,c]of A)for(let p=0;p<c;p++){const a=RI(i(r**2,o**2)),l=i(0,xi),u=a*Ve(l),h=a*an(l);if(s===2&&((a<26?a>SA(l)+.25:a<Pe(l)-.18)||h>24&&(Cn(u)<4.94||Is(u,h-36.6)<5.74)||Er(u,h,.43)||a>38&&n.rooms.some(V=>uA(V,u,h,.15)||(u-V.x)**2+(h-V.z)**2<(V.r+.8)**2))||s===1&&ys.some(V=>uA(V,u,h,.17)||(u-V.x)**2+(h-V.z)**2<(V.r+.843)**2)||s===0&&Cn(Zi(l,-.65))*a<6.33||Hn(s,u,h,.17)||OA(s,a,l,.18))continue;const k=t(s,u,h),{y:d,dx:E,dz:S}=k;if(s===2&&d<mr-.023||s===0&&d>32.48||s===1&&d>58.7)continue;const y=s===2&&a<46.78,J=y&&a>25?be(.43,1.34,fr(u,h,a,l)):1;if(y&&J<.12&&i()>.025)continue;const m=.51+.174*Ve(.54*u+.23*h)+.174*Ve(.74*h-.42*u)+.106*an(.92*u+.77*h),f=.117*Ve(u*2.19-h*.56)+.081*an(u*4.54+h*2.51),I=m+f,x=k.soil||y;if(!x&&(I<.676&&!(s===2&&a>78)||i()>.572||s===1&&Cn(a-102.48)<2.3||s===0&&Cn(a-119.4)<1.3)||x&&i()>.43+.78*I*J)continue;const g=y&&Cn(d-mr)<.273&&Cn(a-Pe(l))<.92,R=i(.716,1.235)*(x?1:.74),T=i(.227,.683)*(.58+I*.92)*(x?1:.57)*(g?1.787:1)*(.39+.61*J),q=.37,b=NA(i,y?Ad:zp);e.add(u,d-.0035,h,E*q,S*q,R,T,R,i(0,xi),b,i(.71,1.29)*(.78+.52*m))}for(const{tier:s,a:r,b:o,r:c,y:p}of KA)for(let a=0;a<2048;a++){const l=i(r,o),u=c+(a%2?1:-1)*i(1.16,2.48),h=u*Ve(l),k=u*an(l);if(OA(s,u,l,.48)||Hn(s,h,k,.09)||Cn((l-r)/(o-r)-.47)*c*Cn(o-r)<2||n.halls.some(m=>m.level===s&&(Is(m.x-h,m.z-k)<m.r+.81||uA(m,h,k,.53)))||n.fittings.some(m=>m.level===s&&Is(m.x-h,m.z-k)<m.r+.04))continue;const{y:d,dx:E,dz:S}=t(s,h,k);if(d>p+.52||d<p-.1)continue;const y=i(.413,.913),J=i(.064,.244)*(1.24+.56*Ve(l*c*2));e.add(h,d-.006,k,E*.46,S*.46,y,J,y,l+i(-1,1),NA(i,Ad),i(.815,1.398))}for(let s of[-1,1])for(let r=0;r<7200;r++){const o=i(33.2,85.36),c=s*i(4.93,8.61),{y:p,dx:a,dz:l}=t(2,c,o);if(p<80.97||Is(c,o-36.6)<5.63)continue;const u=i(.57,1.09),h=i(.163,.48)*(1+.42*Ve(1.328*o));e.add(c,p-.012,o,a*.55,l*.55,u,h,u,i(0,xi),NA(i,zp),i(.71,1.38))}}function qI(n,t,e,i){const A=(r,o,c,p,a,l,u=1,h=0)=>{const k=i(.095,.217)*u;e.add(r,o+.0041+h,c,p,a,k*i(.83,1.51),k*i(.63,1.57),k,l,NA(i,i()>.21?Xp:TI),i(.71,1.49))};function s(r,o,c,p=0,a=1){const l=Is(o,c),u=xI(o,c);if(r===2&&(l<Pe(u)+.14||l>86.61||n.rooms.some(m=>(o-m.x)**2+(c-m.z)**2<(m.r+.736)**2))||r===1&&(l<90.37||l>113.94||ys.some(m=>(o-m.x)**2+(c-m.z)**2<(m.r+.68)**2))||r===0&&(l<117.7||l>ms(u)-.48||Cn(Zi(u,-.65))*l<5.6)||Hn(r,o,c,.11)||OA(r,l,u,.06))return;const{y:h,dx:k,dz:d,soil:E}=t(r,o,c);if(r===2&&h<80.925||r===0&&l>124&&h<32.49||E&&i()>.32)return;const S=Is(o,c-36.6),y=r===2&&S<5.48&&([1.178,1.264,3.63,4.081,4.27,5.053,5.272].some(m=>Cn(m-S)<.089)||S<3.62)?.018:0,J=r===2&&c>30&&Cn(o)<4.32&&h<81.04?.091:0;A(o,h+y+J,c,k,d,i(0,xi),a,p*.48)}for(const[r,o,c,p]of[[0,117.7,128.45,361],[1,90.37,113.9,585],[2,31,86.5,1122]])for(let a=0;a<p;a++){const l=i(0,xi),u=i(o,c),h=u*Ve(l),k=u*an(l),d=.94+.78*Ve(l*6),E=i(.374,2.37),S=Rs(i(5,29));for(let y=0;y<S;y++){const J=i(-1,1)*E,m=i(-1,1)*E*.35;s(r,h+J*an(d)+m*Ve(d),k-J*Ve(d)+m*an(d),i(.001,.014))}for(let y=0;y<5;y++)s(r,h+i(-5,5),k+i(-5,5))}for(let r=0;r<3710;r++){const o=i(31.48,85.92),p=(i()>.5?1:-1)*(4.267-i()**2.28*4.24);s(2,p,o,i()**2*.018,1.2)}for(const r of Rn)for(const o of r.parts)if(o.type==="stairs")for(const c of o.run){const p=Rs(i(1,c.deep?38:10));for(let a=0;a<p;a++){const l=o.a(i(c.from+.067,c.to-.072)),u=o.R+(i()<.5?1:-1)*(1.811-i()**2.87*1.799),[h,k,d]=Ge(l,u,c.y);A(h,k+8e-4,d,0,0,i(0,xi),i(.714,1.02),i(0,.008))}}else for(let c=0;c<86;c++){const p=i(o.start,o.end),a=i(o.inner+.6,o.outer-.6),[l,u,h]=Ge(p,a,o.y);A(l,u+(o.exit?.056:.004),h,0,0,i(0,xi))}for(const r of To)for(let o=0;o<206;o++){const c=i(126.92,141.1),p=(i()>.5?1:-1)*(2.027-i()**2.47*2.01),a=(xr(c+.015)-xr(c-.015))/.03;A(c*Ve(r)+p*an(r),xr(c)+.003,c*an(r)-p*Ve(r),Ve(r)*a,an(r)*a,i(0,xi))}}function bI(n,t){const i=new UA($p(0),rd(n,!1),212);i.name="Falling leaves • oak and outer courts",i.receiveShadow=!0,i.frustumCulled=!1,i.userData.noBake=!0;const A=[];for(let c=0;c<212;c++){const p=t(0,xi),a=c<134?t(17.4,78):t(91,128),l=a<32?mr:a<88?81:a<115?58:32;A.push([Ve(p)*a,an(p)*a,l,t(0,47),t(.145,.227),t(12,21),t(.49,1.25)]),i.setColorAt(c,NA(t,Xp).clone().multiplyScalar(t(1.24,2.12)))}const s=new re,r=new ti,o=new Q;n.updates.push(c=>{for(let p=0;p<212;p++){const[a,l,u,h,k,d,E]=A[p],S=h+c*E,y=S%d/d,J=S*1.41,m=k*be(0,.042,y)*(1-be(.946,1,y));r.set(.63*Ve(J*1.49),.76*J,.59*J+.41*an(J)),s.makeRotationFromEuler(r).scale(o.setScalar(m)),s.setPosition(a+Ve(J)*.47+Ve(S*.67)-y*3.4,u+.08+(1-y)*d*.718+.11*an(J*1.73),l+.432*an(S*.823)+.57*Ve(J*.842)+y*2.3),i.setMatrixAt(p,s)}i.instanceMatrix.needsUpdate=!0}),n.scene.add(i)}function VI(n,t){const e=ce(922713);for(const i of Xa)for(let A=0;A<1220;A++){const s=e(142,i.end-1),[r,o]=yo(i,s),c=A%2?r+e(.16,1.15):o-e(.16,1.15);if(Cn(c)<1.52)continue;const[p,a,l]=Qp(i.a,c,s);if(A%4===1){const u=e(.076,.216);t.add(p,a+.012,l,0,0,u,u*.77,u,e(0,xi),NA(e,Xp),.721)}else{const u=e(.36,.836);n.add(p,a-.01,l,0,0,u,e(.11,.46),u,e(0,xi),NA(e,zp),.726)}}}function CI(n){const t=performance.now();n.quality==="live"&&(n.walkField=mI());const e=n.soil=JI(n.scene),i=od(n,!0),A=od(n,!1);MI(n,e,i,ce(12771193)),qI(n,e,A,ce(940021)),VI(i,A),bI(n,ce(231981)),n.light&&kI(n);const s=i.finish(),r=A.finish();n.scatter={grass:s,fallen:r},console.log("Scatter: "+s.total+" grass clumps in "+s.tiles.length+" tiles, "+r.total+" leaves, "+Math.round(performance.now()-t)+"ms")}const UI="void main(){gl_Position=vec4(position.xy,0.,1.);}",ad=`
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
`,jI=ad+`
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
`,WI=ad+`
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
`;function GI(n,t,e,i,A,s){const{renderer:r}=n,o=matchMedia("(pointer:coarse)").matches,c=o?64:128,p=o?16:36,a={GRID:c,VIEWS:e.length,COLS:i,ROWS:A,SPAN:s.toFixed(1),RAYS:p},l=new rr(2,2),u=new ko(-1,1,1,-1,0,1);function h(S,y){const J=new Ei(c*16,c*c/16,{type:Wi,depthBuffer:!1}),m=Object.fromEntries(Object.entries(y).map(([x,g])=>[x,{value:g}])),f=new Ue({defines:a,uniforms:m,vertexShader:UI,fragmentShader:S,depthTest:!1,depthWrite:!1}),I=new fe(l,f);return I.frustumCulled=!1,r.setRenderTarget(J),r.render(I,u),r.setRenderTarget(null),f.dispose(),J}const k=h(jI,{field:t.texture,images:e}),d=Array.from({length:p},(S,y)=>{const J=2*(y+.5)/p-1,m=2.3999632*y,f=Math.sqrt(1-J*J);return new Q(f*Math.sin(m),J,f*Math.cos(m))}),E=h(WI,{voxels:k.texture,axis:d});return k.dispose(),l.dispose(),n.indirect={value:1},n.bounceVolume=E,console.log("Diffuse GI: "+c+"³ cells, "+p+" directions"),`
    uniform sampler2D scatterField;
    uniform float giStrength;
    const float fieldSize=${c}.;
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
  `}function KI(n){const t=new o0({color:n.color,vertexColors:n.vertexColors,map:n.map||null,side:n.side,alphaTest:n.alphaTest,shadowSide:n.shadowSide,emissive:n.emissive||0,emissiveIntensity:n.emissiveIntensity??1});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 lit=reflectedLight.directDiffuse+.26*reflectedLight.indirectDiffuse+totalEmissiveRadiance;
      gl_FragColor=vec4(lit,1.-gl_FragCoord.z);
    `)},t}const OI=`
  vec2 grainCoord=worldP.xz+worldP.y*vec2(.29,-.41);
  vec3 silt=texture2D(dustPattern,grainCoord*.151).rgb;
  float speck=texture2D(dustPattern,grainCoord*2.38).g;
  float radiusDust=length(worldP.xz);
  float puddle=(1.-smoothstep(31.,35.,radiusDust))*(1.-smoothstep(.14,1.3,worldP.y-80.89));
  puddle=max(puddle,(1.-smoothstep(4.97,7.51,abs(radiusDust-134.)))*(1.-smoothstep(.0,1.34,worldP.y-32.66)));
  if(radiusDust>79. && radiusDust<123. && worldP.y>57. && worldP.y<82.5){
    float angleDust=atan(worldP.x,worldP.z);
    ${KA.map(({r:n,a:t,b:e,y:i,lip:A})=>`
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
`,wI=`
  // Capillary moisture around watercourses, and sheltered plinths at grade.
  float distanceToGrade=min(abs(worldP.y-33.),min(abs(worldP.y-58.),abs(worldP.y-81.)));
  float dampBase=(1.-smoothstep(.12,1.58,distanceToGrade))*(1.-smoothstep(.14,.68,exposure));
  float habitat=max(puddle,.708*dampBase)*smoothstep(-.44,.19,worldN.y);
  vec3 nap=texture2D(mossFiber,(worldP.xz+worldP.y*vec2(.43,.88))*.587).rgb;
  float patchiness=smoothstep(.53,.692,.48*silt.r+.22*silt.b+.18*speck+.33*habitat);
  float matCover=habitat*patchiness;
  diffuseColor.rgb=mix(diffuseColor.rgb,nap*vec3(.67,.971,.53),matCover*.881);
  roughnessFactor=mix(roughnessFactor,.929,matCover);
`;function ZI(n){const{renderer:t,scene:e,options:i}=n;if(i.debug==="flat")return;const A=i.quality==="live",s=A?4:8,r=A?4:6,o=s*r,c=A?640:i.quality==="film"?1024:768,p=208,a=30,l=a+2*p,u=performance.now(),h=new Ei(c*s,c*r,{type:Wi,format:Jn,minFilter:Be,magFilter:Be,generateMipmaps:!1,depthBuffer:!0}),k=new Map,d=new Map,E=R=>(k.has(R)||k.set(R,KI(R)),k.get(R)),S=[],y=new Set;e.traverse(R=>{if(R.isPoints&&R.visible){S.push(R),R.visible=!1;return}if(!R.isMesh)return;const T=Array.isArray(R.material)?R.material:[R.material];for(const q of T)q.isMeshStandardMaterial&&y.add(q);R.visible&&(R.userData.noBake||T.every(q=>q.transparent||q.isShaderMaterial))?(S.push(R),R.visible=!1):R.visible&&(d.set(R,R.material),R.material=Array.isArray(R.material)?T.map(E):E(R.material))});const J=new ko(-p,p,p,-p,a,l),m=new Q(0,33,0);t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0,t.autoClear=!1,t.setClearColor(0,0),t.setRenderTarget(h),t.clear();const f=[],I=[];for(let R=0;R<o;R++){const T=(R+.5)/o*2-1,q=Math.sqrt(1-T**2),b=2.399963229728653*R,V=new Q(q*Math.sin(b),T,q*Math.cos(b));J.position.copy(m).addScaledVector(V,p+a),J.lookAt(m),J.updateMatrixWorld();const U=new re().multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),j=new re().set(.5/s,0,0,(R%s+.5)/s,0,.5/r,0,(Math.floor(R/s)+.5)/r,0,0,-.5,.5,0,0,0,1);f.push(j.multiply(U)),I.push(V),h.viewport.set(c*(R%s),c*Math.floor(R/s),c,c),t.setRenderTarget(h),t.render(e,J)}t.setRenderTarget(null),t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0;for(const[R,T]of d)R.material=T;for(const R of S)R.visible=!0;for(const R of k.values())R.dispose();const x=GI(n,h,f,s,r,p*2)+`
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
    uniform mat4 skyProject[${o}];
    uniform vec3 skyVector[${o}];
    vec3 skyFill(vec3 P,vec3 N) {
      vec3 response=vec3(0.);
      float denom=0.;
      for(int i=0;i<${o};i++){
        vec3 L=skyVector[i];
        float cosine=dot(N,L);
        if(cosine<=0.)continue;
        vec3 point=(skyProject[i]*vec4(P,1.)).xyz;
        vec2 q=abs(point.xy*vec2(${s}.,${r}.)-vec2(float(i%${s}),float(i/${s}))-.5);
        float wall=max(q.x,q.y)>.499?0.:textureLod(skyVisibility,point.xy,0.).a;
        float separation=(wall-point.z)*${p*2}.;
        float bias=${(p*2/c).toFixed(5)} * (.68+(.92-cosine)*1.3);
        float unblocked=1.-smoothstep(bias,bias*1.78,separation);
        float sky=clamp(L.y*1.45+.45,0.,1.);
        vec3 skyRGB=mix(vec3(.73,.82,1.),vec3(.86,.96,1.16),sky);
        response+=mix(vec3(.083,.095,.118),skyRGB,unblocked)*cosine;
        denom+=cosine;
      }
      return response/max(denom,.001);
    }
  `,g=HS(n);for(const R of y){const T=/Ashlar|limestone|Plinths|coping|paving|Bentwood|bronze|Lead \/|Hanging ivy|Oxidised|Seasoned oak|Dyed flax/.test(R.name),q=n.dustPattern&&n.mossFiber&&/Ward • (stone|cut|masonry|floor|cliff|pale)|Ashlar|limestone|Plinths|paving/.test(R.name),b=n.dustPattern&&/Ward • (stone|cut|masonry|floor|cliff|pale|bronze)|Ashlar|limestone|Plinths|paving|bronze|Lead \/|Oxidised|Seasoned oak|Worn gold|Night jade|Bentwood/.test(R.name),V=R.onBeforeCompile,U=R.customProgramCacheKey();R.onBeforeCompile=function(j,w){V.call(this,j,w),j.uniforms.pondClock=n.time,j.uniforms.skyVisibility={value:h.texture},j.uniforms.scatterField={value:n.bounceVolume.texture},j.uniforms.giStrength=n.indirect,j.uniforms.skyProject={value:f},j.uniforms.skyVector={value:I},T&&Object.assign(j.uniforms,g),q&&(j.uniforms.mossFiber={value:n.mossFiber}),b&&(j.uniforms.dustPattern={value:n.dustPattern}),j.fragmentShader=(q?`uniform sampler2D mossFiber;
`:"")+(b?`uniform sampler2D dustPattern;
`:"")+x+(T?eI+`
`:"")+j.fragmentShader.replace("#include <lights_physical_fragment>",`
        vec3 worldP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 worldN=normalize((vec4(normal,0.)*viewMatrix).xyz);
        vec3 openSky=skyFill(worldP,worldN);
        ${b?OI:""}
        ${q?wI:""}
        #include <lights_physical_fragment>
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=openSky;
        vec3 bounced=indirectAt(worldP,worldN);
        reflectedLight.indirectDiffuse+=material.diffuseColor*giStrength*
          (bounced*(1.62-.55*openSky.g)+clearingBounce(worldP,worldN));
        ${T?"vec3 filterSun; reflectedLight.indirectDiffuse+=material.diffuseColor*lanternFill(worldP,worldN,filterSun); reflectedLight.directDiffuse*=filterSun; reflectedLight.directSpecular*=filterSun;":""}
        reflectedLight.indirectSpecular*=mix(vec3(.15),vec3(1.),openSky);
      `)},R.customProgramCacheKey=()=>U+"/ambient"+o+(T?"room":"open")+(b?"dust":"")+(q?"moss":""),R.needsUpdate=!0}n.lightField=h,console.log("Sky atlas: "+o+" directions, "+y.size+" materials ("+Math.round(performance.now()-u)+" ms)")}const ld=Object.assign({"./life.js":()=>Promise.resolve().then(()=>Vf),"./ramparts.js":()=>Promise.resolve().then(()=>dR),"./towers.js":()=>Promise.resolve().then(()=>E2),"./tree.js":()=>Promise.resolve().then(()=>g2),"./water.js":()=>Promise.resolve().then(()=>K2)}),QI=document.querySelector("#film");document.querySelector("#slate");function Uo(n,t){document.querySelector("#status").textContent=n,document.querySelector("progress").value=t}function NI(n,t){const e=new Map,i=new h0;async function A(s,r){const o=s+"-"+r+".jpg",c=await i.loadAsync(window.AERO_FILES?.[o]||"/assets/"+o);return c.wrapS=c.wrapT=IA,c.anisotropy=Math.min(t?4:12,n.capabilities.getMaxAnisotropy()),r==="Diffuse"&&(c.colorSpace=Pn),c}return async function(r,o=1,c=1){e.has(r)||e.set(r,Promise.all(["Diffuse","nor_gl","Rough"].map(u=>A(r,u))));const[p,a,l]=(await e.get(r)).map(u=>{const h=u.clone();return h.repeat.set(o,c),h});return{map:p,normalMap:a,roughnessMap:l}}}function PI(n){const i=new Float32Array(524288),A=new Q,s=new wt(.25,.47,.87),r=new wt(.53,.49,.44);for(let c=0;c<256;c++)for(let p=0;p<512;p++){const a=Math.PI*((c+.5)/256-.5),l=2*Math.PI*((p+.5)/512-.5);A.set(Math.cos(a)*Math.cos(l),Math.sin(a),Math.cos(a)*Math.sin(l));const u=Math.max(0,A.dot(n)),h=1-Math.abs(A.y),k=(c*512+p)*4,d=r.clone().lerp(s,De.smoothstep(A.y,-.28,.67));d.addScalar(h*h*.36);const E=Math.pow(u,75)*1.8+Math.pow(u,3200)*14;i[k]=d.r+E,i[k+1]=d.g+E*.82,i[k+2]=d.b+E*.63,i[k+3]=1}const o=new ir(i,512,256,Jn,$n);return o.mapping=sa,o.colorSpace=is,o.needsUpdate=!0,o}function LI(n){function t(e,i,A,s,r){const o=new fe(new Ap(e,i,s-A,80),new jA({color:r}));o.position.y=(s+A)*.5,o.castShadow=o.receiveShadow=!0,n.add(o)}t(142,142,0,32,8878179),t(115,115,32,58,9011832),t(88,88,58,81,7301470),t(142,86,-16,0,5129014),t(86,13,-104,-16,4602153),t(74,74,81,113,15326666),t(61,95,120,167,2182188)}async function BI(){const n=window.AEROLITH||{width:1600,height:900,fps:24,samples:1,shutter:0,quality:"live",seed:147},t=n.quality==="live",e=new Iy({canvas:QI,alpha:!1,powerPreference:"high-performance",antialias:!1,preserveDrawingBuffer:!1});e.setSize(n.width,n.height,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Ul,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=e.getContext(),A=i.getExtension("WEBGL_debug_renderer_info");console.log("WebGL: "+(A?i.getParameter(A.UNMASKED_RENDERER_WEBGL):"WebGL 2")),e.debug.onShaderError=(y,J,m,f)=>{const I=[y.getProgramInfoLog(J),y.getShaderInfoLog(m),y.getShaderInfoLog(f)].filter(Boolean).join(`
`);throw window.aeroError=I,new Error("Shader link: "+I)};const s=new vn(45,n.width/n.height,.45,2700);Bp(s,0);const r=new Wk,o=new Q(.753,.58,.365).normalize(),c=new E0(new wt(1,.848,.635),8.8);c.castShadow=!0;const p=new Q(0,34,0);c.target.position.copy(p),c.position.copy(o).multiplyScalar(390).add(p);const a=t?4096:8192;c.shadow.mapSize.set(a,a),Object.assign(c.shadow.camera,{left:-204,right:204,bottom:-196,top:196,near:85,far:735}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.055,c.shadow.bias=-48e-6,c.shadow.radius=1.5,r.add(c,c.target),r.add(new S0(new wt(.6,.75,1),new wt(.54,.58,.75),.68)),r.environment=PI(o),r.environmentIntensity=.64;const l={scene:r,camera:s,renderer:e,light:c,sun:o,options:n,quality:n.quality,seed:n.seed,tour:n.tour||"classic",tex:NI(e,t),time:{value:0},updates:[]},u=n.only?.split(",");u?.includes("block")&&LI(r),Uo("绘制云海",13);const h=cI(l),k=["ramparts","towers","tree","water","life"].filter(y=>!u||u.includes(y));let d=0;await Promise.all(k.map(async y=>{const J="./"+y+".js";if(!ld[J]){console.log("No module: "+J);return}const m=await ld[J](),f=performance.now(),I=m["build"+y[0].toUpperCase()+y.slice(1)],x=await I(l);typeof x=="function"&&l.updates.push(x),console.log("Geometry "+y+" ready after "+Math.round(performance.now()-f)+"ms"),Uo("构筑城墙与庭院",16+Math.round(++d/k.length*63))})),l.grove&&l.wards&&CI(l);const E=await h;k.includes("water")&&await dI(l,E.uniforms),Uo("计算日照与反弹光",84),ZI(l),Uo("生成水面倒影",94),e.shadowMap.needsUpdate=!0;const S=new Uint8Array(n.width*n.height*4);window.getFrame=async(y,J)=>{E.draw(y),i.readPixels(0,0,n.width,n.height,i.RGBA,i.UNSIGNED_BYTE,S);const m=i.getError();if(m||i.isContextLost())throw Error("WebGL error "+m+" on frame "+J);return S},window.aeroReady="Ready. "+r.children.length+" objects.",!window.AEROLITH&&(await new Promise(y=>requestAnimationFrame(y)),$f(l,E))}BI().catch(n=>{console.error(n),window.aeroError=n.stack||String(n),Uo("无法加载场景，请检查浏览器的 WebGL 2 和硬件加速。"+n.message,0)});const Ke=Math.PI,te=2*Ke,{sin:St,cos:Wt,sqrt:cd,abs:Un,pow:al,min:ll,max:Ni,atan2:pd,floor:ln}=Math,cl=(n=0,t=0,e=0)=>new Q(n,t,e),Ze=(n,t,e)=>[St(n)*t,e,Wt(n)*t],jo=(n,t,e,i)=>[t*Wt(n)+i*St(n),e,i*Wt(n)-t*St(n)],Fe=(n,t=0,e=0,i=0)=>[n[0]+t,n[1]+e,n[2]+i],Yn=(n,t,e)=>n+(t-n)*e,ud=(n,t,e)=>[Yn(n[0],t[0],e),Yn(n[1],t[1],e),Yn(n[2],t[2],e)],Ti=(n,t)=>typeof n=="number"?n*t:[n[0]*t,n[1]*t,n[2]*t],PA=n=>pd(St(n),Wt(n)),tu=n=>Ni(0,ll(1,n)),gi=n=>tu(n)**2*(3-2*tu(n));function eu(n){let t=n|0;return(e=0,i=1)=>(t^=t<<13,t^=t>>>17,t^=t<<5,Yn(e,i,(t>>>0)/4294967296))}function vI(){const t=eu(19203),e=new Uint8Array(512*512*4),i=new Float32Array(512*512);for(let r=0;r<i.length;r++)i[r]=t();function A(r,o,c,p){const a=r*c/512,l=o*c/512,u=ln(a),h=ln(l),k=gi(a-u),d=gi(l-h),E=u&c-1,S=u+1&c-1,y=(h&c-1)*512+p,J=(h+1&c-1)*512+p;return Yn(Yn(i[y+E],i[y+S],k),Yn(i[J+E],i[J+S],k),d)}for(let r=0,o=0;r<512;r++)for(let c=0;c<512;c++,o+=4){for(let p=0;p<3;p++){let a=0;for(let l=4,u=.36;l<=256;l*=2,u*=.71)a+=u*(A(c,r,l,29371*p)-.5);e[o+p]=255*tu(a*1.48+.5)}e[o+3]=255}const s=new ir(e,512,512,Jn);return s.wrapS=s.wrapT=IA,s.magFilter=Mn,s.minFilter=K1,s.generateMipmaps=!0,s.needsUpdate=!0,s}function HI(n,t,e){n.onBeforeCompile=i=>{i.uniforms.uWeatherWard={value:t},i.uniforms.uLichenWard={value:e};const A=`varying vec3 wardW; varying vec3 wardN;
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
      diffuseColor.rgb*=mix(vec3(.89,.97,1.135),vec3(1.22,.965,.84),smoothstep(-.81,.8,course));
      float keelTint=1.-smoothstep(-26.,1.,wardW.y);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.59,.87,1.24),keelTint);
    `)},n.customProgramCacheKey=()=>"wardAge3"}async function YI({tex:n,time:t}){const e=["stone","cliff","brick","floor","moss","bark","grass","ivory"],i=Object.fromEntries(await Promise.all(e.map(async c=>[c,await n(c)]))),A=vI(),s={};function r(c,p,a,l,u,h=0,k={}){const d=new jA({name:"Ward • "+c,color:l,roughness:u,metalness:h,vertexColors:!0,shadowSide:Se,...a,...k});return d.userData.meters=p,s[c]=d,d}for(const[c,p,a,l,u]of[["stone",4.35,"stone",new wt(1.78,2.1,2.14),1.1],["cut",3.7,"stone",new wt(1.8,2.05,2.55),1.14],["masonry",3.5,"brick",new wt(1.34,1.56,1.74),1.15],["cliff",6.1,"cliff",new wt(.45,.84,1.62),1.93],["floor",3.2,"floor",new wt(1.12,1.26,1.37),1],["pale",3.4,"ivory",12169879,.85]]){const h=r(c,p,i[a],l,1);h.normalScale.setScalar(u),HI(h,A,i.moss.map)}r("moss",2.9,i.moss,10014574,1),r("grass",2.7,i.grass,9419906,1),r("bark",2.1,i.bark,new wt(1.11,1.23,1.27),1),r("bronze",1,{},9074274,.55,.62),r("shadow",1,{},988698,.86,.05),MS(r("glass",1,{},16777215,.46,.047,{envMapIntensity:.23}),!0);const o=r("plants",1,{},16777215,.84,0,{side:Se});return o.onBeforeCompile=c=>{c.uniforms.wardT=t,c.uniforms.wardLeaves={value:A},c.vertexShader=`uniform float wardT;varying vec2 wardLeavesUV;
`+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 pos=vec4(position,1.);
      #ifdef USE_INSTANCING
        pos=instanceMatrix*pos;
      #endif
      wardLeavesUV=vec2(pos.x+.62*pos.z,pos.y-.69*pos.z);
      float flutter=sin(dot(pos.xz,vec2(1.17,.88))+wardT*2.9+pos.y*1.6);
      float gust=sin(dot(pos.xz,vec2(.42,.17))+wardT*1.28+.4*flutter);
      transformed.xz+=uv.y*vec2(.035*gust,.018*flutter);
    `),c.fragmentShader=`varying vec2 wardLeavesUV;uniform sampler2D wardLeaves;
`+c.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 wardSelfShade=texture2D(wardLeaves,wardLeavesUV*.79).rgb;
      float wardTip=smoothstep(.31,.72,wardSelfShade.x*.61+wardSelfShade.z*.47);
      diffuseColor.rgb*=mix(vec3(.33,.37,.41),vec3(1.33,1.42,1.29),wardTip);
    `).replace("#include <opaque_fragment>",`
      outgoingLight+=diffuseColor.rgb*vec3(.11,.15,.068);
      #include <opaque_fragment>
    `)},o.defines={USE_UV:""},o.customProgramCacheKey=()=>"wardHerbs2",s}class FI{constructor(t){this.mat=t,this.scale=1/t.userData.meters,this.pos=[],this.uv=[],this.color=[],this.idx=[]}get count(){return this.pos.length/3}vert(t,e,i=0,A=0){const s=this.count;return this.pos.push(...t),this.uv.push(i*this.scale,A*this.scale),typeof e=="number"?this.color.push(e,e,e):this.color.push(...e),s}quad(t,e,i,A,s=1,r="xy",o=null){const c=this.count,p=r[0]==="x"?0:2,a=r[1]==="y"?1:2;this.vert(t,o?o[0]:s,t[p],t[a]),this.vert(e,o?o[1]:s,e[p],e[a]),this.vert(i,o?o[2]:s,i[p],i[a]),this.vert(A,o?o[3]:s,A[p],A[a]),this.idx.push(c,c+1,c+2,c,c+2,c+3)}triangle(t,e,i,A=1){const s=this.count;this.vert(t,A,t[0],t[1]),this.vert(e,A,e[0],e[1]),this.vert(i,A,i[0],i[1]),this.idx.push(s,s+1,s+2)}strip(t,e,i,A=!1){for(let s=0;s<i;s++){const r=t+s,o=e+s;A?this.idx.push(r,o,r+1,o,o+1,r+1):this.idx.push(r,r+1,o,o,r+1,o+1)}}transform(t,e){const i=this.pos;for(let A=3*t;A<i.length;A+=3){const s=e(i[A],i[A+1],i[A+2]);i[A]=s[0],i[A+1]=s[1],i[A+2]=s[2]}}box(t,e,i,A,s,r,o=1){const c=t-A/2,p=t+A/2,a=e-s/2,l=e+s/2,u=i+r/2,h=i-r/2;this.quad([c,a,u],[p,a,u],[p,l,u],[c,l,u],o),this.quad([p,a,h],[c,a,h],[c,l,h],[p,l,h],o),this.quad([p,a,u],[p,a,h],[p,l,h],[p,l,u],o,"zy"),this.quad([c,a,h],[c,a,u],[c,l,u],[c,l,h],o,"zy"),this.quad([c,l,u],[p,l,u],[p,l,h],[c,l,h],o,"xz"),this.quad([c,a,h],[p,a,h],[p,a,u],[c,a,u],o,"xz")}ring(t,e,i=0,A=te,s=0,r=0){for(let o=1;o<t.length;o++){const[c,p,a=1]=t[o-1],[l,u,h=a]=t[o],k=this.count;for(const[d,E,S]of[[c,p,a],[l,u,h]])for(let y=0;y<=e;y++){const J=i+A*y/e,m=[s+St(J)*d,E,r+Wt(J)*d];Un(u-p)>.15*Un(l-c)?this.vert(m,S,J*Ni(c,l),E+Math.sign(u-p)*(d-c)*.21):this.vert(m,S,m[0],m[2])}this.strip(k,k+e+1,e)}}geometry(){const t=new ye;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("uv",new $t(this.uv,2)),t.setAttribute("color",new $t(this.color,3)),t.setIndex(this.idx),t.computeVertexNormals(),t.computeBoundingSphere(),t}}class Pi{constructor(t){this.batches=Object.keys(t).map(e=>this[e]=new FI(t[e]))}mark(){return this.batches.map(t=>t.count)}move(t,e=null){this.batches.forEach((i,A)=>i.transform(e?e[A]:0,t))}flush(t,e,i=null){if(!(i&&!i.length)){for(const A of this.batches)if(A.idx.length){const s=A.geometry(),r=A.mat,o=i?new UA(s,r,i.length):new fe(s,r);i&&i.forEach(({matrix:c,col:p},a)=>{o.setMatrixAt(a,c),o.setColorAt(a,new wt(p,p,p))}),o.name=e+" | "+r.name,o.receiveShadow=o.castShadow=!0,t.add(o)}}}}function kA(n,t,e,i=1,A=0,s=1){const r=new re().makeRotationY(n+A);return r.scale(cl(s,s,s)),r.setPosition(...Ze(n,t,e)),{matrix:r,col:i}}function Wo(n,t,e,i,A,s=0,r=12){const o=(A*A-i*i)/(2*i),c=i+o+s,p=Math.acos(o/c),a=[[n-i-s,t]];for(let l=0;l<=r;l++){const u=p*l/r;a.push([n+o-c*Wt(u),e+c*St(u)])}for(let l=r-1;l>=0;l--){const u=p*l/r;a.push([n-o+c*Wt(u),e+c*St(u)])}return a.push([n+i+s,t]),a}function wn(n,t,e,i=12){let A=null,s=0,r=0,o=0;for(const[c,p,a=1]of e){const l=Wo(...t,c,i);if(A){const u=n.count,h=o+Math.hypot(p-s,c-r);for(const[k,d,E]of[[A,s,o],[l,p,h]]){let S=0;for(let y=0;y<k.length;y++){const[J,m]=k[y];y&&(S+=Math.hypot(J-k[y-1][0],m-k[y-1][1])),n.vert([J,m,d],a,E,S)}}n.strip(u,u+l.length,l.length-1),o=h}A=l,s=p,r=c}}function Mi(n,t,e,i=1,A=12){const s=Wo(...t,0,A),r=n.count;for(const[o,c]of s)n.vert([o,c,e],i,(o-t[0])/(2*t[3]),(c-t[1])/(2*t[3]));for(let o=1;o<s.length-1;o++)n.idx.push(r,r+o+1,r+o)}function DI(n,t,e,i,A){const s=l=>l.map(([u,h])=>new Qt(u,h)),r=s(Wo(...t)),o=e.map(l=>s(Wo(...l,0,8))),c=hp.triangulateShape(r,o),p=[...r,...o.flat()],a=n.count;for(const{x:l,y:u}of p)n.vert([l,u,i],A,l,u);for(const[l,u,h]of c)n.idx.push(a+l,a+u,a+h)}function pl(n,t,e,i,A,s,r=1){e>t&&A>i&&n.quad([t,i,s],[e,i,s],[e,A,s],[t,A,s],r)}function nu(n,t,e,i,A,s,r,o=1,c=12){const p=Wo(...t,0,c);pl(n,e,p[0][0],A,s,r,o),pl(n,p.at(-1)[0],i,A,s,r,o),pl(n,p[0][0],p.at(-1)[0],A,t[1],r,o);for(let a=1;a<p.length-2;a++){const[l,u]=p[a],[h,k]=p[a+1];n.quad([l,u,r],[h,k,r],[h,s,r],[l,s,r],o)}}function zI(n,t,e,i,A,s=1,r=20){const o=n.count;for(let c=0;c<r;c++){const p=te*c/r;n.vert([t+Wt(p)*A,e+St(p)*A,i],s,Wt(p)*A,St(p)*A)}for(let c=1;c<r-1;c++)n.idx.push(o,o+c,o+c+1)}function Go(n,t,e,i,A,s,r,o=1,c=28){const p=n.count;n.ring([[s,i-r,o],[s,i,o],[A,i,o],[A,i-r,o]],c),n.transform(p,(a,l,u)=>[t+a,e-u,l])}function br(n,t,e,i,A,s,r=1,o=9){n.ring([[1.58*s,e,.74*r],[1.6*s,e+s*.55,.95*r],[1.34*s,e+s*.82,r],[1.34*s,e+s*1.23,r],[s,e+s*1.42,.72*r],[s,A-s*1.7,r],[1.27*s,A-s*1.52,r],[1.29*s,A-s*1.2,r],[1.18*s,A-s*1.1,.8*r],[1.62*s,A-s*.38,.92*r],[1.62*s,A,r],[.01,A,r]],o,0,te,t,i)}function XI(n,t,e,i,A,s,r,o,c=!1){const[p,,a,l,u]=t,h=(u*u-l*l)/(2*l),k=h+l;for(const d of[-1,1])for(let E=0;E<r;E++){let f=function(T,q,b){const V=Math.acos(h/(k+T))*q;return[p+d*((k+T)*Wt(V)-h),a+(k+T)*St(V),b]};if(c&&(d<0&&E>r-4||d>0&&E===5))continue;const S=(E+.012)/r,y=(E+.988)/r,J=o(.76,1.08),m=o(-.032,.035)+(E===r-1?.1:0),I=(T,q)=>[f(e+T,S+T*.08,q),f(i-T,S+T*.08,q),f(i-T,y-T*.08,q),f(e+T,y-T*.08,q)],x=I(0,A),g=I(0,s-.055+m),R=I(.045,s+m);d<0&&(x.reverse(),g.reverse(),R.reverse()),n.quad(...R,J);for(let T=0;T<4;T++){const q=(T+1)%4;n.quad(g[T],g[q],R[q],R[T],J*.93),n.quad(x[T],x[q],g[q],g[T],J*.75)}}}function hd(n,t,e,i,A,s=6){zI(n.glass,t,e,i,A,1,32),Go(n.pale,t,e,i+.28,A*.92,A*1.12,.31,1,32),Go(n.cut,t,e,i+.36,A*1.13,A*1.23,.24,1,32),Go(n.bronze,t,e,i+.18,A*.21,A*.27,.17,1,16);for(let r=0;r<s;r++){const o=r*te/s,c=.6*A,p=t+Wt(o)*c,a=e+St(o)*c,l=c*St(Ke/s);Go(n.pale,p,a,i+.24,l*.84,l*1.055,.21,.87,12);const u=n.bronze.count;n.bronze.box(0,A*.6,i+.095,A*.048,A*.68,.1),n.bronze.transform(u,(h,k,d)=>[t+St(o)*k+Wt(o)*h,e+Wt(o)*k-St(o)*h,d])}}function _I(n,t,e,i,A,s,r=0){const o=[0,r,e,t,i];wn(n.masonry,o,[[0,s,.27],[0,A,.78]]),wn(n.cut,o,[[0,A-.14],[.08,A+.13,.76],[.18,A+.21,.93],[.32,A+.23,1.1],[.45,A+.11,.9],[.62,A+.13,.8],[.75,A,.72]]),Mi(n.shadow,o,s);for(let c=1;c<4;c++){const p=Yn(A,s,c/4);wn(n.cut,o,[[0,p-.24],[-.16,p-.12,.47],[-.16,p+.1,.56],[0,p+.22,.62]],8)}for(const c of[-1,1])br(n.cut,c*(t+.66),r,A+.05,e,.26,.9);n.floor.quad([-t,r,A],[t,r,A],[t,r,s],[-t,r,s],.45,"xz")}function $I(n,t,e,i){const A=n.mark(),{r:s,h:r,bay:o}=t,c=e==="sluice"||e==="entry",p=e==="breach",a=c?-.035:1.54,l=.344*o,u=l*1.73,h=r-4.62-u,k=[0,a,h,l,u],d=-2.05,{stone:E,cut:S,masonry:y,pale:J}=n;if(nu(E,k,-o/2,o/2,-.055,r-.55,0,1),wn(y,k,[[0,p?-3.27:d,.64],[0,0,.79]]),c){const m=e==="sluice"?3.15:2.64,f=h*.51,I=m*1.36,x=[0,a,f,m,I],g=h+.005;nu(y,x,-l,l,a,g,d,.86),Mi(y,[0,h,h,l,u],d,.86),_I(n,m,f,I,d,d-15,a)}n.floor.quad([-l,a,.11],[l,a,.11],[l,a,d],[-l,a,d],.79,"xz"),wn(S,k,[[0,-.28],[-.09,-.18,.72],[-.11,.03,.85],[-.04,.14,1.1],[.12,.18,1],[.26,.11,.98],[.38,.15,1],[.44,.26,.84],[.65,.26,.88],[.9,.14,.8],[1.02,.27,1],[1.15,.32,1.03],[1.26,.14,.97],[1.29,-.05,.87]]),wn(S,k,[[0,-1.7],[-.13,-1.63,.67],[-.16,-1.43,.89],[0,-1.31,.65]],10),XI(S,k,.3,.97,.11,.39,11,i,p);for(const m of[-1,1]){const f=m*(l+.61);br(S,f,a,.23,h,.337,1),br(S,m*l,a,-.89,h,.21,.92,7),S.box(f,h-.22,.32,1.39,.27,.86,.95),S.box(f,h-.49,.31,1.21,.24,.74,.8),S.box(f,a+.42,.2,1.56,.9,1.24,.9)}if(p){const f=[0,h+u*.26,h+u*.46,.93,1.57];Mi(n.shadow,f,-2.63+.06,.81,8),wn(S,f,[[0,-2.63-.43],[0,-2.63+.17,.82],[.21,-2.63+.21,.83],[.33,-2.63-.2,.65]],8);for(let x=-2;x<=2;x++){const g=x*l*.43,R=x===2?h-2.4:x===-2?h-5.1:i(.64,3.7),T=S.count;S.box(g,2.63+.5*R,-2.63+.73,.57,R,.77,.87),S.box(g,3.17,-2.63+.77,.82,.71,.97,.87);const q=i(-.065,.086);S.transform(T,(b,V,U)=>[b+(V-2.77)*q,V,U])}const I=[-l*.65,2.66,h-2.25,l*.24,l*.49];Mi(n.shadow,I,-2.63+.01,.74,9),wn(y,I,[[0,-2.63],[0,-2.63+.47,.59],[.28,-2.63+.62,.83],[.48,-2.63-.19,.67]],9),pl(y,-l,l,a,h,-2.63,.44),Mi(y,[0,h,h,l,u],-2.63,.52),n.floor.quad([-l,a,d],[l,a,d],[l,a,-3.2],[-l,a,-3.2],.7,"xz")}else if(c)hd(n,0,h+u*.286,d+.02,l*.28,8);else{const m=e==="choir",f=[],I=m?2:3,x=l*(m?.89:.52),g=m?l*.392:l*.146,R=g*(m?1.74:1.96),T=m?a+2.4:h*.65;for(let q=0;q<I;q++){const b=(q-(I-1)/2)*x,V=m?h-.63:h+.4-(q%2?-.84:.1),U=[b,T,V,g,R];f.push(U),Mi(n.glass,U,d-.28,m?.81:.56,8),Mi(n.shadow,U,d-.71,.53,8),wn(S,U,[[0,d-.72],[0,d+.23,.59],[.11,d+.38,.94],[.24,d+.36,.97],[.39,d-.015,.83]],8),S.box(b,T-.14,d-.31,g*2,.28,.84,.63),S.box(b,T-.139,d+.19,g*2+.88,.28,.71,.92),n.bronze.box(b,(V+T)/2,d-.16,.098,V-T,.18,.73);const j=m?4:1;for(let w=1;w<=j;w++)n.bronze.box(b,T+(V-T)*w/(j+1),d-.17,2*g,.091,.18,.67);if(m){for(const w of[-1,1]){const Z=[b+w*g*.47,T+.04,V-.2,g*.4,R*.421];wn(J,Z,[[0,d+.08],[.03,d+.19,.73],[.12,d+.205,.78],[.16,d+.08,.65]],6)}Go(J,b,V+R*.575,d+.23,g*.255,g*.33,.166,.78,16)}else{const w=[b,a+1.24,h*.36,.37,.74];Mi(n.shadow,w,d+.009,.7,5),wn(S,w,[[0,d+.02],[.04,d+.23,.82],[.24,d+.22,.94],[.29,d,.62]],5),n.cut.box(b,a+1.11,d+.12,1.42,.26,.53,.85)}}if(DI(y,k,f,d,.79),m)hd(n,0,h+u*.506,d+.015,l*.212,6);else{const q=[0,h+u*.4,h+u*.51,l*.113,l*.207];Mi(n.shadow,q,d+.025,.96,6),wn(S,q,[[0,d+.02],[.05,d+.21,.64],[.26,d+.18,.92],[.35,d-.01,.79]],6)}}if(!c){const m=[[1.86,1.19,.18,.72],[2.6,.28,.39,.95],[2.87,.27,.26,.9]];for(const[f,I,x,g]of m)S.box(0,f,-1+x/2,l*2+.04,I,2+x,g);S.box(0,.78,.18,o,1.65,.78,.76),S.box(0,1.53,.31,o,.2,.78,.85)}n.move((m,f,I)=>{if(p){const x=gi((f-h)/(r-h))*gi((l-Un(m+.71))/l);f-=x*.82,I-=x*.67}return Ze(m/s,s+I,f)},A)}function tR(n,t){const{h:e,r:i}=t,A=n.cut,s=[[0,2.56,3.47,.71],[1.56,2.56,3.47,.91],[2.18,2.21,3.08,1.05],[2.41,2.21,3.08,1],[2.64,1.87,2.83,.77],[e*.36,1.87,2.83,1],[e*.36+.28,2.07,2.97,.94],[e*.36+.54,2.07,2.97,1],[e*.36+1.43,1.68,2.16,.98],[e*.74,1.68,2.16,1],[e*.74+.41,1.89,2.32,.85],[e*.74+.68,1.89,2.32,1.08],[e*.74+1.55,1.38,1.46,.93],[e-2,1.38,1.46,.88],[e-1.48,1.54,1.72,.66],[e-1.17,1.54,1.72,.78],[e-.88,1.32,.76,.93],[e-.55,1.3,.74,.92]];for(let o=1;o<s.length;o++){const[c,p,a,l]=s[o-1],[u,h,k,d]=s[o],E=[-p/2,c,a],S=[-h/2,u,k],y=[p/2,c,a],J=[h/2,u,k];A.quad(E,y,J,S,l,Un(k-a)>.64?"xz":"xy",[l,l,d,d]),A.quad([-p/2,c,-.12],E,S,[-h/2,u,-.12],l,"zy"),A.quad(y,[p/2,c,-.12],[h/2,u,-.12],J,l,"zy")}for(const o of[-.61,.61])br(A,o,2.6,2.72,e*.36+.03,.177,.9,6);const r=[0,e*.36+2.1,e*.74-1.73,.412,.86];Mi(n.masonry,r,2.179,.45,6),wn(A,r,[[0,2.16],[.02,2.33,.9],[.17,2.338,.96],[.225,2.16,.89]],6),A.box(0,e*.36+2.02,2.26,1.47,.21,.41,.84),n.move((o,c,p)=>Ze(o/i,i+p,c))}function eR(n,t){const{h:e,turret:i,tier:A}=t,s=n.cut,r=i/7.05,o=10,c=te*i/o,p=A===0?-3.8:-.12,a=A===0?-2.55:.04,l=e-1.3,u=[[.01,p,.43],[i*.83,p,.58],[i*.89,p+.31,.66],[i+.42,a+.31,.64],[i+.43,1.33,.9],[i+.53,1.48,.78],[i+.53,1.71,1],[i+.07,2.23,.92],[i+.08,2.52,1],[i-.24,2.57,.8]];s.ring(u,48),n.masonry.ring([[i-.59,2.26,.47],[i-.59,l+.12,.54]],60);const h=3;for(let d=0;d<o;d++){const E=te*d/o,S=n.mark();for(let J=0;J<h;J++){const m=Yn(2.36,l,J/h),f=Yn(2.36,l,(J+1)/h),I=f-m,x=J===h-1,g=m+I*(x?.16:.24),R=m+I*.626,T=(x?.528:.34)*r,q=T*1.86,b=[0,g,R,T,q],V=n.stone;if(nu(V,b,-c/2,c/2,m,f,0,.98,5),wn(s,b,[[0,-.47,.53],[0,.018,.83],[.086,.13,.99],[.28,.13,1.14],[.346,-.02,.89]],5),Mi(x?n.glass:n.shadow,b,-.431,.73,5),s.box(0,g-.115,.047,2*T+.74,.23,.56,.96),x){n.bronze.box(0,(R+g)/2,-.21,.089,R-g,.12,.61);for(const U of[.36,.74])n.bronze.box(0,Yn(g,R,U),-.219,T*2,.074,.132,.58)}}const y=c*.5;s.box(y,1.55+l*.44,.094,.74*r,l*.9,.78*r,.86),br(s,y,2.22,.39*r,l+.27,.25*r,.93,8),s.box(y,l-.13,.25,.94*r,.53,.93*r,.92),n.move((J,m,f)=>Ze(J/i+E,i+f,m),S)}for(let d=1;d<h;d++){const E=Yn(2.36,l,d/h);s.ring([[i-.063,E-.18,.76],[i+.12,E-.1,.81],[i+.131,E+.069,1],[i-.04,E+.13,.94]],50)}const k=[[i-.31,l-.46,.69],[i+.14,l-.43,.72],[i+.19,l-.12,.85],[i+.42,l+.16,.97],[i+.47,l+.48,1.07],[i+.69,l+.75,.8],[i+.76,l+1.05,.78],[i+.85,l+1.15,.91],[i+.87,l+1.43,1.04],[i+.63,l+1.64,.91],[i+.62,l+2.43,.84],[i+.73,l+2.54,.95],[i+.74,l+2.79,1.02],[i+.52,l+2.95,.98],[.01,l+2.96,.78]];s.ring(k,50);for(let d=0;d<20;d++){const E=s.count;s.box(0,l-.12,i+.112,.49*r,.96,.88,.84),s.box(0,l+.28,i+.28,.6*r,.59,.93,.99),s.box(0,l+.68,i+.39,.69*r,.33,.98,.91),s.transform(E,(S,y,J)=>jo(te*d/20,S,y,J))}}function nR(n,t,e,i){const{turret:A}=t,s=60,r=10,o=A*(i?.481:.264),c=(l,u)=>{const h=Wt(u*Ke/2),k=St(u*Ke/2),d=(A+.7)*h+.013,E=.29*St(l*3+1.2)+.17*Wt(l*7+2*u)+.13*St(l*11-4*u);return Ze(l,d+.18*E*h,1.67+k*o+h*(E-.2)+.09*h*St(l*19+u*13))},p=n.moss;for(let l=0;l<=r;l++){const u=p.count;for(let h=0;h<=s;h++){const k=te*h/s,d=l/r,E=c(k,d),S=(A+.7)*(1-d);p.vert(E,(.93+.21*St(k*3-d*6))*e(.84,1.17),S*St(k),S*Wt(k))}l&&p.strip(u-s-1,u,s)}const a=18;for(let l=0;l<a;l++){const u=l*te/a;if(!i&&e()<.32)continue;const h=1.66+e(.2,i?.98:.5),k=te/a*e(.49,.81),d=n.cut.count;n.cut.ring([[A+.62,1.45,.77],[A+.61,h-.12,.96],[A+.48,h,.95],[A-.31,h,.91],[A-.36,1.46,.83]],3,u-k/2,k);for(const E of[u-k/2,u+k/2]){const S=[Ze(E,A-.34,1.45),Ze(E,A+.62,1.45),Ze(E,A+.55,h),Ze(E,A-.34,h)];E>u&&S.reverse(),n.cut.quad(...S,.92,"zy")}if(h>2){const E=e(-.18,.18);n.cut.transform(d,(S,y,J)=>[S,y+E*(S*Wt(u)-J*St(u)),J])}}for(let l=0;l<620;l++){const u=e(0,te),h=al(e(),1.6)*.93,k=c(u,h);hl(n.plants,Fe(k,0,-.045,0),e(.17,.61),e,5)}for(let l=0;l<8;l++){const u=e(0,te),h=e(.21,.81);iu(n,Fe(c(u,h),0,-.16,0),e(.36,.9),e,4)}}const EA=[{r:142,low:0,h:32,count:14,turret:7.05,offset:.141,scars:[[1,-1,1.12],[2,0,.89],[4,1,.75],[6,-1,1.1],[8,1,1],[11,0,.82],[13,1,.74]]},{r:115,low:32,h:26,count:13,turret:6.15,offset:-.65,scars:[[2,1,1.23],[1,0,.72],[3,-1,.75],[4,0,.91],[6,-1,1.2],[7,1,.8],[10,1,1.05],[12,-1,.94]]},{r:88,low:58,h:23,count:12,turret:5.35,offset:0,scars:[[0,1,1.01],[1,1,.78],[2,-1,.9],[3,0,1.08],[5,-1,.86],[7,0,1.21],[10,1,.88]]}].map((n,t)=>{const e=te/n.count,i=(e*n.r-2*(n.turret-.82))/3,A=n.scars.map(([s,r,o])=>({i:s,j:r,depth:o,a:n.offset+s*e+r*i/n.r}));return{...n,tier:t,angle:e,bay:i,top:n.low+n.h,scars:A}});function xs(n,t){let e=0;for(const i of n.scars){const A=Un(PA(t-i.a))*n.r,s=n.bay*i.depth*.61;A<s&&(e=Ni(e,i.depth*gi((s-A)/(s*.75))))}return e}function iR(n,t,e,i){const{r:A,low:s,h:r,count:o,turret:c,angle:p,offset:a,tier:l,bay:u,top:h}=e,k=["Lower ward","Middle ward","Upper ward"][l],d={aisle:[],choir:[],breach:[],entry:[],sluice:[],spur:[],round:[],cap:[],tall:[]};for(let E=0;E<o;E++){const S=a+E*p;for(let J=-1;J<=1;J++){const f=e.scars.some(I=>I.i===E&&I.j===J&&I.depth>.82)?"breach":J?"aisle":E===0&&l===1?"sluice":E===0&&l===2?"entry":"choir";d[f].push(kA(S+J*u/A,0,s,i(.86,1.1)))}for(const J of[-1,1])d.spur.push(kA(S+J*.5*u/A,0,s,i(.8,1.02)));const y=S+p*.5;d.round.push(kA(y,A+1.5,s,i(.83,1.07))),(l!==0||![0,2,6,8,10,13].includes(E))&&d[E%3?"tall":"cap"].push(kA(y,A+1.5,h,i(.8,1.11),i(-Ke,Ke)))}for(const[E,S]of Object.entries(d)){if(!S.length)continue;const y=new Pi(t);E==="spur"?tR(y,e):E==="round"?eR(y,e):E==="cap"||E==="tall"?nR(y,e,i,E==="tall"):$I(y,e,E,i),y.flush(n,k+" • "+E,S)}}function AR(n,t,e){const{r:i,top:A,low:s,tier:r}=t,o=t.count*36,c=r===0?0:t.offset+4.42/i,p=r===0?te:te-8.84/i;n.masonry.ring([[i-3.1,s-.12,.31],[i-3.1,A-.12,.31]],o,c,p);const a=[[i-.1,A-2.38,.72],[i+.14,A-2.14,.86],[i+.14,A-1.75,.84],[i+.38,A-1.54,.96],[i+.4,A-1.34,.91],[i+.85,A-.91,.88],[i+1.16,A-.87,.89],[i+1.17,A-.55,.95],[i+.92,A-.43,.91],[i+.93,A-.18,.96],[i+.77,A,1.04],[i-2.4,A,.82]];n.cut.ring(a,o),r<2&&n.floor.ring([[i-2.4,A,.89],[i-5.8,A,.99],[i-10.5,A,1.02],[i-20,A,1],[i-23.8,A,.82],[i-31,A,.68]],o);const l=r===0?-.65+.046:0,u=r===0?te-.092:te,h=[[i+.49,A-.025,.75],[i+.48,A+.73,.89],[i+.61,A+.78,.98],[i+.6,A+1.04,.93],[i+.45,A+1.14,.97],[i-.75,A+1.14,.83],[i-.91,A+1.03,.91],[i-.91,A+.76,.87],[i-.79,A+.71,.98],[i-.76,A-.015,.78]],k=n.stone.count;{const d=Rn.filter(E=>E.level+1===r).map(E=>E.out);if(r===0&&d.push({angle:-.65,half:.046},...Js.gates.map(E=>({angle:E,half:2.55/i}))),r===2&&d.push({angle:oe.a,half:3.7/i}),r>0)for(const E of dr)d.push({angle:r===2?E.spout:E.end,half:1.26/i});d.sort((E,S)=>E.angle-S.angle);for(let E=0;E<d.length;E++){const S=d[E],y=d[(E+1)%d.length],J=S.angle+S.half+.001,m=y.angle-y.half-.001+(E===d.length-1?te:0);n.stone.ring(h,Math.ceil((m-J)*o/te),J,m-J)}}n.stone.transform(k,(d,E,S)=>{const y=xs(t,pd(d,S));return[d,A+(E-A)*Ni(.048,1-y*1.17),S]});for(const d of r===0?[l,l+u]:Rn.filter(E=>E.level+1===r).flatMap(E=>[E.out.angle-E.out.half-.001,E.out.angle+E.out.half+.001])){const E=[Ze(d,i-.82,A),Ze(d,i+.5,A),Ze(d,i+.48,A+1.14),Ze(d,i-.82,A+1.14)];d>l&&E.reverse(),n.stone.quad(...E,.81,"zy")}for(let d=0;d<o;d++){const E=l+(d+.5)*u/o;if(xs(t,E)>.58)continue;const S=e(.62,1.08),y=n.cut.count;n.cut.box(0,A-1.75,i+.31,.44,S,.74,.83),n.cut.box(0,A-1.314,i+.45,.64,.38,.95,.96),n.cut.transform(y,(f,I,x)=>jo(E,f,I,x));const J=e(.89,.992)*u/o,m=A+e(1.2,1.31);if(!(xs(t,E)>.085||kr(r,E,1.15)||Up(r,E,1.02))&&(n.cut.ring([[i+.52,A+1.04,.87],[i+.51,m,.99],[i-.78,m,.99],[i-.79,A+1.04,.89]],1,E-J*.5,J),d%2===0&&e()<.28)){const f=n.cut.count;n.cut.box(0,A+1.32,i-.09,e(.56,1.18),e(.28,.69),1.13,.86),n.cut.transform(f,(I,x,g)=>jo(E,I,x,g))}}}function Fn(n,t,e,i=1,A=6,s=0){const r=cl(),o=cl(),c=cl();let p=0;for(let a=0;a<t.length;a++){const l=t[Ni(a-1,0)],u=t[a],h=t[ll(a+1,t.length-1)];a&&(p+=Math.hypot(u[0]-l[0],u[1]-l[1],u[2]-l[2])),r.set(h[0]-l[0],h[1]-l[1],h[2]-l[2]).normalize(),a||o.set(Un(r.x)<.79?1:0,Un(r.x)<.79?0:1,0),c.crossVectors(r,o).normalize(),o.crossVectors(c,r).normalize();const k=n.count,d=typeof e=="number"?e:e[a];for(let E=0;E<=A;E++){const S=E*te/A,y=d*(1+s*Wt(S*3+a*.78)+s*.58*St(S*5-a*1.2)),J=y*Wt(S),m=y*St(S),f=[u[0]+o.x*J+c.x*m,u[1]+o.y*J+c.y*m,u[2]+o.z*J+c.z*m];n.vert(f,i,S*(typeof e=="number"?e:e[0]),p)}a&&n.strip(k-A-1,k,A)}}function ul(n,t,e,i,A,s=1,r=0){const o=A(-Ke,Ke),c=A(.025,.095)*e,p=s?10:6,a=[],l=[],u=A(-.17,.17);for(let h=0;h<=p;h++){const k=h/p,d=k*e;a.push(Fe(t,(u+r)*d+c*St(k*6+o)*k,-d,.04*d*St(o)+c*k*(St(k*6.35+o*3)+.34*St(k*16)))),l.push(i*al(1-.99*k,1.33)*A(.84,1.18))}if(Fn(n,a,l,.73,s?6:4,.13),s)for(let h=1;h<=3;h++){const k=ln(A(1,p-2));ul(n,a[k],e*A(.22,.61),l[k]*.47,A,s-1,A(-.32,.34))}}function Ko(n,t,e=0){const i=Ke*.5*t,A=St(i),s=Wt(i),r=St(n*5+8*t)+.67*Wt(n*16-13*t)+.31*St(n*34+11*t)+.18*Wt(n*89-29*t),o=.28*Wt(42*n)+.21*Wt(84*n),c=e+A*(r*.56+o+.21*St(n*63+35*t)),p=-13.5-(87.6+c)*s;return Ze(n,(86.6+c)*A,p)}function sR(n,t){const A=n.cliff;for(let s=0;s<=76;s++){const r=A.count,o=.024+.976*s/76;for(let c=0;c<=504;c++){const p=te*c/504,a=Ko(p,o),l=(.85+.13*St(21*p+o*8)+.16*St(7*p+o*14)+.075*Wt(37*p-o*13))*t(.88,1.17),u=1-.52*gi((o-.69)*3.22);A.vert(a,l*u,p*72,o*132)}s&&A.strip(r-504-1,r,504)}for(let s=0;s<42;s++){const r=s*te/42,o=s%3===0,c=o?1.9:1.03,p=55,a=[[-1.02,-.43,.61],[-1.04,.29,.75],[-.72,.69,.97],[-.53,.7,.81],[-.36,.89,.92],[.36,.89,.99],[.53,.7,.84],[.72,.69,.94],[1.04,.29,.81],[1.02,-.43,.58]],l=n.masonry;for(let k=0;k<=p;k++){const d=l.count,E=.049+.938*k/p,S=.2+.8*al(E,.54),y=c*S/(86*St(Ke*.5*E)),J=(.97+.12*St(r*12+E*15))*(1-.49*gi((E-.74)*4));for(const[m,f,I]of a){const x=Ko(r+m*y,E,f*c*(.35+.65*E));l.vert(x,I*J,m*c,E*137)}k&&l.strip(d-a.length,d,a.length-1)}const u=[],h=[];for(let k=0;k<=40;k++){const d=.092+.845*k/40;u.push(Ko(r,d,c*(.35+.65*d)*.95)),h.push(.12+.074*d)}o&&Fn(n.bronze,u,h,.76,6)}for(const[s,r]of[[.157,.44],[.175,.22],[.555,.34],[.827,.63],[.853,.33]]){const o=[];for(let c=0;c<=504;c++)o.push(Ko(te*c/504,s,r*.25));Fn(n.masonry,o,r,.95,8)}n.masonry.ring([[.01,-104,.83],[3.7,-103.87,.96],[5.04,-103.06,.84],[5.17,-102.44,.72],[7.38,-102.1,1.04],[7.63,-101.4,.81],[9.56,-101.2,1.04],[9.74,-100.37,.88],[8.7,-99.1,.83]],84),n.bronze.ring([[5.13,-102.72,.62],[5.45,-102.47,.91],[5.41,-102.27,.91],[5.01,-102.11,.75]],84),n.bronze.ring([[7.5,-101.66,.79],[7.78,-101.61,.88],[7.71,-101.28,.79]],84),n.stone.ring([[.01,-13.47,.45],[85.88,-13.48,.49],[88.6,-12.86,.55],[89.2,-11.95,.64],[92.5,-11.65,.75],[93.25,-9.6,.67],[95.8,-8.9,.61],[97,-6.75,.62],[137.25,-4.12,.79],[140.7,-3.87,.85],[141.4,-3.12,.89],[141.4,-2.18,.85],[142.18,-2.02,.83],[142.46,-1.55,1],[142.42,-1.18,.78],[141.91,-1.08,.77],[141.89,.07,.82]],504),n.masonry.ring([[83.5,-16.3,.44],[87.6,-15.6,.69],[88.34,-15.15,.74],[88.46,-12.83,.79],[88.03,-11.47,.61]],504),n.cut.ring([[131.7,-4.1,.7],[131.96,-6.2,.67],[133.7,-6.19,.91],[134.06,-3.8,.7]],336),n.cut.ring([[103.1,-5.9,.64],[104.11,-7.84,.91],[105.26,-7.84,.79],[105.25,-5.9,.56]],336);for(let s=0;s<168;s++){const r=n.cut.count,o=s*te/168;n.cut.box(0,-3.17,141.1,.63,2.12,1.42,.73),n.cut.box(0,-3.92,140.4,.79,1.21,1.66,.85),n.cut.transform(r,(c,p,a)=>jo(o,c,p,a))}for(let s=0;s<156;s++){const r=Ko(t(0,te),t(.05,.96),-.28);ul(n.bark,r,t(3.3,12.6),t(.12,.49),t,1)}for(let s=0;s<120;s++){const r=t(0,te),o=t(106,140),c=Ze(r,o,-3.33-.067*(137-o));ul(n.bark,c,t(3,20),t(.12,.51),t,1)}}function rR(n,t){const e=new Pi(t),i=EA[0].offset+EA[0].angle*.5,A=Array.from({length:42},(a,l)=>kA(i+te*l/42,0,0,.87+.11*Wt(l*17))),s=23,r=a=>{const l=a*1.32;return[0,-55+45*St(l),74.5+67*(1-Wt(l))]},o=e.masonry,c=[[-2,-1.2,.56],[-2,-.72,.79],[-1.48,-.72,.72],[-1.48,.62,.85],[-1.93,.74,.92],[-1.95,1.09,.93],[1.95,1.09,.97],[1.93,.74,.86],[1.48,.62,.74],[1.48,-.72,.77],[2,-.72,.9],[2,-1.2,.84],[-2,-1.2,.73]];for(let a=0;a<=s;a++){const l=o.count,u=a/s,h=1.32*u,k=r(u);for(const[d,E,S]of c){const y=Fe(k,d*(1.4-u*.52),-E*2.41*St(h),E*2.41*Wt(h));o.vert(y,S,d,u*79)}a&&o.strip(l-c.length,l,c.length-1)}for(let a=1;a<=5;a++){const l=.5+.099*a,u=r(l),h=-5.6+(u[2]-113)*.062;br(e.cut,0,u[1],u[2],h,1.11,.77,9),e.masonry.box(0,h-.62,u[2],4.68,2.46,5.43,.62),e.masonry.box(0,u[1]+1.6,u[2],3.73,1.18,4.14,.78)}const p=r(1);for(const a of[-1,1]){const l=[Fe(p,a*.88,.18,-.86),[a*1.22,-10.41,129.7],[a*1.62,-8.87,134.32],[a*1.64,-5.81,137.94],[a*1.46,-3.57,140.74]];Fn(e.cut,l,[1.19,1.17,1.23,1.31,1.61],.93,7)}e.flush(n,"Keel • 42 flying ribs",A)}const Sd=[[.029,.067,.022],[.048,.096,.028],[.071,.121,.037],[.123,.152,.035],[.051,.116,.029],[.088,.123,.031]];function LA(n){return Sd[ln(n(0,Sd.length))]}function hl(n,t,e,i,A=5){const s=LA(i);for(let r=0;r<A;r++){const o=i(0,te),c=i(.1,.55)*e,p=e*i(.41,1.11),a=i(.03,.113)*e,l=t[0]+c*St(o),u=t[2]+c*Wt(o),h=Ti(s,i(1,1.98)),k=n.count,d=Ti(h,.325);n.vert([l-a*Wt(o),t[1]-.05,u+a*St(o)],d,0,0),n.vert([l+a*Wt(o),t[1]-.05,u-a*St(o)],d,0,0),n.vert([l+St(o)*p*.46,t[1]+p,u+Wt(o)*p*.46],h,0,p*2),n.idx.push(k,k+1,k+2)}}function Vr(n,t,e,i,A,s,r,o=!1){const c=St(e),p=Wt(e),a=A*Wt(i),l=A*St(i),u=n.count,h=(k,d,E,S)=>n.vert(Fe(t,d*c*a+k*s*p,d*l+E*A,d*p*a-k*s*c),Ti(r,S),0,d);h(0,0,0,.5),h(-1,.41,.16,.83),h(0,.46,.24,1),h(1,.39,.16,.9),h(0,1,-.14,1.3),n.idx.push(u,u+1,u+2,u,u+2,u+3,u+2,u+1,u+4,u+3,u+2,u+4),o&&(h(-1.28,.07,.075,1.01),h(1.28,.075,.09,.88),n.idx.push(u,u+5,u+1,u,u+3,u+6))}function Sl(n,t,e,i,A,s=5){const c=i(-.29,.29);for(let p=0;p<=3;p++){const a=Ke*(p/3-.5),l=n.count;for(let u=0;u<=6;u++){const h=te*u/6,k=e*Wt(a)*i(.31,.86);n.vert(Fe(t,St(h)*k,St(a)*e*.48+c*St(h)*k,Wt(h)*k),Ti(A,i(.46,.81)*(.43+.47*p/3)),0,.2)}p&&n.strip(l-6-1,l,6)}for(let p=0;p<s+6;p++){const a=p*2.3999+i(-.44,.43),l=i(-.71,.97),u=e*cd(1-l*l)*i(.29,.71),h=Fe(t,u*St(a),l*e*.41+c*St(a)*u,u*Wt(a)),k=e*i(.27,.77);Vr(n,h,a+i(-.77,.77),i(-.51,1.34),k,k*.36,Ti(A,i(.64,1.44)))}}function iu(n,t,e,i,A=6){const s=LA(i);for(let r=0;r<A;r++){const o=te*r/A+i(-.35,.35),c=e*i(.41,.98),p=e*i(.26,.74),a=Fe(t,p*St(o),c,p*Wt(o));Fn(n.bark,[t,Fe(t,.43*p*St(o),.65*c,.43*p*Wt(o)),a],[e*.089,e*.061,e*.02],.7,4),Sl(n.plants,a,e*i(.42,.73),i,Ti(s,i(.74,1.37)),8)}}function oR(n,t,e){const i=e===0?4.68:e===1?3.71:5.41,A=[0,-.15,0],s=[t(-.25,.25),i*.32,t(-.21,.21)],r=[A,[.14,i*.163,-.09],s,Fe(s,-.24,i*.26,.21),[-.08,i*.76,.36]];Fn(n.bark,r,[.34,.24,.21,.15,.047],1,7,.076);const o=LA(t),c=e===2?16:12;for(let p=0;p<c;p++){const a=p*2.3992,l=p/c,u=i*(.27+l*.44),h=(e===2?.93:2.29)*t(.55,1.17)*(1-.66*l),k=[.05,u,.04],d=Fe(k,St(a)*h,i*t(.18,.31),Wt(a)*h);Fn(n.bark,[k,Fe(k,St(a)*h*.58,i*.065,Wt(a)*h*.58),d],[.142,.067,.024],.76,5);for(let E=0;E<3;E++){const S=a+E*2.094,y=(e===2?.59:1.02)*t(.47,.91)*(1-.36*l),J=Fe(d,.63*y*St(S),y*t(-.42,.69),.63*y*Wt(S));Sl(n.plants,J,y,t,Ti(o,t(.71,1.29)),18)}}}function aR(n,t,e){const A=LA(t),s=e===2?11:e===1?8:6;for(let r=0;r<s;r++){const o=(r-(s-1)/2)*.256,c=t(0,te),p=t(-.18,.18),a=t(1.21,3.7)*(1+e*.83)*(.42+.57*Wt(o)),l=[],u=[];for(let k=0;k<=14;k++){const d=k/14,E=a*d;l.push([o+p*E+.21*St(d*a*2+c),-.04-E,k===0?-.46:.14+.27*Wt(c+7*d)*St(d*Ke)+.49*gi((E-.68)*1.09)]),u.push(.064*(1-.93*d))}Fn(n.bark,l,u,.67,4);const h=ln(a*6.3);for(let k=0;k<h;k++){const d=(k+t())/h,E=ln(d*14),S=ud(l[E],l[E+1],d*14-E),y=(k%2?1:-1)*t(.55,1.81),J=t(.13,.36)*(1-.51*d);if(Vr(n.plants,S,y,t(-1.35,.14),J,J*.49,Ti(A,t(.72,1.67)),!0),k%3===0){const m=t(-.48,.48),f=J*.91;Vr(n.plants,S,m,t(-1.18,.22),f,f*.56,Ti(A,t(.61,1.49)))}}}}function Cr(n,t){return t.tier===2&&Un(PA(n-oe.a))<.068||t.tier===0&&Js.gates.some(e=>Un(PA(n-e))<.033)||kr(t.tier,n,1.84)||Up(t.tier,n,1.84)?!0:t.tier===0?Un(PA(n+.65))<.066:t.tier===2?Un(PA(n))<.105:Un(PA(n))<.056}function dd(n,t,e=0){const i=(n-t.offset)/t.angle;return Un(i-ln(i)-.5)*t.angle*t.r<t.turret+e}function lR(n,t,e){const{r:i,top:A,tier:s}=t,r=t.count*95,o=n.moss;for(let p=0;p<=r;p++){const a=o.count,l=te*p/r,h=Up(s,l,.63)||s===2&&Un(PA(l-oe.a))<.05||s===0&&Js.gates.some(y=>Un(PA(l-y))<.026)||kr(s,l,1)?-2.65:Cr(l,t)?-.46:-1.18*ll(1,1.26*xs(t,l)),k=St(17*l+s)+.74*St(36*l+1.44)+.37*St(91*l+2.51),d=A+1.28+k*.109+h+e(-.14,.21),E=.38+.21*k+e(-.11,.22),S=[[-.74,A+.89+h],[-.88,d-.18],[-.43,d+.117],[.19,d+.15],[.63,d+.012],[.7,A+.89-E+h],[.45,A+.82-E+h]];for(const[y,J]of S)o.vert(Ze(l,i+y,J),e(.81,1.26),l*i,J-A+.75-y);if(p&&o.strip(a-S.length,a,S.length-1),!(p===r||Cr(l,t)||dd(l,t)))for(let y=0;y<4;y++){const J=l+te*y/(r*4);hl(n.plants,Ze(J,i+e(-.64,.39),d-.01),e(.17,.43),e,5)}}if(s===2)return;const c=n.grass;for(let p=s===0?1:0;p<2;p++)for(let a=0;a<=r;a++){const l=c.count,u=te*a/r,h=p?i-19.28:i-5.85,k=3.81+.63*St(u*33+2.15*p)+e(-.36,.51),d=.21+.11*St(14*u+1.67*p)+.093*Wt(41*u),E=Cr(u,t)||OA(s,h,u,4.3);for(let S=0;S<=7;S++){const y=S/7,J=(y-.5)*2;let m=E?A-.27:A+St(Ke*y)*(d+e(.04,.33))-.08;const f=h-J*k;Hn(s,St(u)*f,Wt(u)*f,.91)&&(m=A-.29),s===1&&ys.some(x=>uA(x,St(u)*f,Wt(u)*f,.76))&&(m=A-.27);const I=Ze(u,f,m);c.vert(I,e(.83,1.14),I[0],I[2])}if(a&&c.strip(l-8,l,7,!0),!(E||a===r))for(let S=0;S<4;S++){const y=u+te*S/(r*4),J=Ze(y,h+e(-k,k),A+.04);Hn(s,J[0],J[2],.44)||s===1&&ys.some(m=>uA(m,J[0],J[2],.67))||hl(n.plants,J,e(.27,.83),e,4)}}}function kd(n,t,e){const i=St(n)*t,A=Wt(n)*t;return!ys.some(s=>(i-s.x)**2+(A-s.z)**2<(s.r+e)**2||uA(s,i,A,e))}function cR(n,t,e){const i=[[],[],[]],A=[[],[],[]],s=[[],[],[]];for(const r of EA){const{r:o,top:c,tier:p,turret:a}=r;for(let l=0;l<ln(te*o/3.5);l++){const u=e(0,te);if(Cr(u,r)||dd(u,r,1.28)||xs(r,u)>.05)continue;const h=e()<.22?2:e()<.54?1:0;i[h].push(kA(u,o+.66,c+1.31,e(.86,1.55),0,e(.95,1.66)))}for(let l=0;l<r.count;l++){const u=r.offset+(l+.5)*r.angle,h=Ze(u,o+1.5,c);for(let k=0;k<6;k++){const d=u+e(-1.68,1.68),E=h[0]+St(d)*(a+.76),S=h[2]+Wt(d)*(a+.76),y=ln(e(0,3)),J=kA(d,0,0,e(.74,1.21),0,e(.61,1.17));J.matrix.setPosition(E,c+1.84,S),i[y].push(J)}}if(p!==2){for(let l=0;l<ln(te*o/2.59);l++){const u=e(0,te);if(Cr(u,r))continue;const h=p===0?20.62:e()<.59?5.27:18.91;if(OA(p,o-h,u,3.82))continue;const k=ln(e(0,3)),d=o-h+e(-2.75,2.58),E=kA(u,d,c+.04,e(.73,1.24),e(0,te),e(.38,1.32));(p!==1||kd(u,d,1.88)&&!Hn(p,St(u)*d,Wt(u)*d,.97))&&A[k].push(E)}for(let l=0;l<34;l++){const u=e(0,te);if(Cr(u,r))continue;const h=p===0?20.2:e()<.51?6.3:18.2;if(OA(p,o-h,u,4.31))continue;const k=ln(e(0,3)),d=o-h+e(-2.2,2.1),E=kA(u,d,c+.05,e(.76,1.33),e(0,te),e(.65,1.23));(p!==1||kd(u,d,2.84)&&!Hn(p,St(u)*d,Wt(u)*d,1.71))&&s[k].push(E)}}}for(let r=0;r<3;r++){const o=new Pi(t),c=new Pi(t),p=new Pi(t);aR(o,e,r),iu(c,[0,0,0],1,e,5+r),oR(p,e,r),o.flush(n,"Ivy • hanging garlands "+r,i[r]),c.flush(n,"Gardens • herbaceous clumps "+r,A[r]),p.flush(n,"Gardens • saplings "+r,s[r])}}function Au(n,t,e,i,A,s,r,o=1,c=.2){const p=n.count,a=e/2,l=i/2,u=A/2,h=[],k=[[-.69,-1],[.73,-1],[1,-.68],[1,.75],[.71,1],[-.79,1],[-1,.64],[-1,-.71]];for(const[S,y]of[[-l,.9],[-l*.72,1],[l*.68,.97],[l,.87]]){const J=k.map(([m,f])=>[m*y*a*r(.89,1.13),S*r(.79,1.21),f*y*u*r(.89,1.15)]);h.push(J)}for(let S=0;S<3;S++){const y=h[S],J=h[S+1];for(let m=0;m<8;m++){const f=(m+1)%8;n.quad(y[f],y[m],J[m],J[f],o*r(.81,1.02),m===0||m===4?"xy":"zy")}}for(let S=1;S<7;S++){const y=h[3],J=h[0],m=n.count;for(const f of[y[0],y[S+1],y[S],J[0],J[S],J[S+1]])n.vert(f,o,f[0],f[2]);n.idx.push(m,m+1,m+2,m+3,m+4,m+5)}const d=r(-c,c),E=r(-c,c);n.transform(p,(S,y,J)=>{const m=S*Wt(d)+y*St(d),f=y*Wt(d)-S*St(d),I=jo(s,m,f*Wt(E)-J*St(E),J*Wt(E)+f*St(E));return Fe(t,...I)})}function Ed(n,t,e,i,A,s=1){const r=Ni(6,ln(i/.5)),o=t(0,te),c=[],p=[],a=t(-.26,.26);for(let h=0;h<=r;h++){const k=h/r,d=St(k*Ke);c.push(Fe(e,k*i*a+A*(.37*St(2*Ke*k+o)*d+.17*St(16*k)*k),-i*k,A*(.43*St(Ke*k)+.21*St(12*k)*d)+k*t(-.165,.19))),p.push(.039*s*(1-.92*k))}Fn(n.bark,c,p,.67,4);const l=ln(i*6.7),u=LA(t);for(let h=0;h<l;h++){const k=(h+t())/l,d=ln(k*r),E=ud(c[d],c[d+1],k*r-d),S=(h%2?1:-1)*t(.6,1.78),y=t(.13,.32)*(.99-.37*k)*cd(s);Vr(n.plants,E,S,t(-1.19,-.05),y,y*.51,Ti(u,t(.74,1.65)),!0),t()>.48&&Vr(n.plants,E,S*.18,t(-1.32,.12),y,y*.43,Ti(u,t(.56,1.27)))}}function pR(n,t,e,i){const{depth:A,a:s}=e,{top:r,r:o,h:c,bay:p}=t,a=n.mark(),l=A*p*.47;for(let u=0;u<28;u++){const h=i(-l,l),k=xs(t,s+h/o),d=[h,1.02*Ni(.06,1-1.18*k),i(-1.43,.28)],E=i(.31,1.61);Au(i()<.27?n.moss:n.cut,d,E,E*i(.31,.69),E*i(.46,.86),i(-1.24,1.11),i,i(.7,.96),.58),hl(n.plants,d,.66,i,8)}if(t.tier<2)for(let u=0;u<19;u++){const h=[i(-l*1.5,l*1.5),.09,i(-6.91,-1.99)],k=i(.31,1.26),d=s+h[0]/o;Hn(t.tier,St(d)*(o+h[2]),Wt(d)*(o+h[2]),.71)&&(h[2]=-1.692),Au(u%2?n.masonry:n.moss,h,k,k*i(.41,.73),k*.81,i(-Ke,Ke),i,.85,.53)}if(A>.82){const u=c*.91*ll(1,A);for(let h=0;h<7;h++){const k=[],d=[],S=(h-3)/3,y=i(-1.09,.73),J=u*i(.61,1.06),m=i(-Ke,Ke),f=i(.37,.82);for(let I=0;I<=23;I++){const x=I/23,g=J*x,R=gi((g-3)/4),T=Ni(0,g-1.5),q=y+(S*l*.6-y)*gi(x*2.6)+.56*St(x*9+m)+.26*Wt(x*17+m),b=Yn(1.73,-1.91,R)+.43*St(m+T*.71)+.59*St(x*Ke)-3.68*(1-gi(x*7.4));k.push([q,.84-g,b]),d.push(f*al(1.004-x,1.36)*i(.91,1.14))}Fn(n.bark,k,d,i(.84,1.17),8,.18);for(let I=0;I<5;I++){const x=ln(i(3,17));ul(n.bark,k[x],i(1.5,6.9),d[x]*.52,i,1,i(-.24,.24)),Ed(n,i,k[x],i(1.34,5.2),.71,1.14)}for(let I=0;I<7;I++){const x=ln(i(1,16)),g=k[x];Sl(n.plants,g,i(.36,.89),i,LA(i),26)}}for(let h=0;h<13;h++){const k=[i(-p*.28,p*.28),-c+3.01,i(-1.61,-.08)],d=i(.31,1.25);Au(h%3?n.masonry:n.moss,k,d,d*.64,d*.87,i(-Ke,Ke),i,.81,.48)}}for(let u=0;u<19;u++){const h=i(-l,l),k=xs(t,s+h/o),d=[h,1.04*Ni(.06,1-1.15*k)+i(-.13,.33),i(-.44,.22)];Sl(n.plants,d,i(.29,.92),i,LA(i),30);const E=Fe(d,0,-.17,.42);Ed(n,i,E,i(1.82,9.17)*A,i(.49,1.33),i(.92,1.57))}n.move((u,h,k)=>Ze(s+u/o,o+k,r+h),a)}function uR(n,t,e){const i=new Pi(t);for(const A of EA)for(const s of A.scars)pR(i,A,s,e);i.flush(n,"Rain breaches • rooted stone and fallen tracery")}async function hR(n){n.wards=EA;const t=await YI(n),e=new un,i=eu(21879+(n.seed||147));e.name="The three wards and the keel";for(const A of EA)iR(e,t,A,i);{const A=new Pi(t);for(const s of EA)AR(A,s,i);A.flush(e,"Ambulatories")}{const A=new Pi(t);sR(A,i),A.flush(e,"Keel • fluted hull, roots and pendant"),rR(e,t)}{const A=new Pi(t);for(const r of EA)lR(A,r,i);A.flush(e,"Gardens • turf");const s=new Pi(t);SR(s),s.flush(e,"Roots • bastion gardens"),cR(e,t,i),uR(e,t,i)}return n.scene.add(e),e}function SR(n){const t=eu(190343);for(const e of EA){const{top:i,angle:A,r:s,offset:r,count:o,turret:c,tier:p}=e;for(let a=0;a<o;a++){if(p===0&&[0,2,6,8,10,13].includes(a)||(a+p)%4===1)continue;const l=r+(a+.5)*A,u=Ze(l,s+1.5,i),h=(d,E,S)=>Fe(u,St(d)*E,S,Wt(d)*E),k=t(.79,1.22);for(let d=0;d<8;d++){const E=l+t(-1.56,1.56),S=[],y=[],J=t(-.73,.73),m=k*t(6.8,e.h*.91),f=t(.35,.75);for(let x=0;x<=22;x++){const g=x/22,R=g*g,T=c+.46-(x<5?(5-x)**2*.24:0)+.19*Wt(13*g+d)+.12*St(29*g),q=1.97+.56*Ni(0,1-g*4)-R*m,b=h(E+J*(g-.1)+.066*St(15*g+E),T,q);S.push(b),y.push((1-g*.935)*f*(1+.147*St(g*16))),(x===4||x===7||x===9)&&iu(n,b,t(.35,1.28),t,4)}Fn(n.bark,S,y,.93,8,.119);const I=S.slice(0,11).map((x,g)=>Fe(x,.13*St(l),y[g]*.72,.13*Wt(l)));Fn(n.moss,I,y.slice(0,11).map((x,g)=>x*(1.1-g*.074)),1.07,7,.15);for(let x=0;x<4;x++){const g=ln(t(6,17)),R=S[g],T=[],q=[],b=t(2.2,6.72);for(let V=0;V<=7;V++){const U=V/7,j=Fe(R,Wt(l)*St(3*U+x)*U,-U*b,-St(l)*St(3*U+x)*U);if(T.push(j),q.push(.164*(1-.96*U)),V>0)for(const w of[-1,1])Vr(n.plants,j,E+w*1.04,t(-.91,.21),t(.16,.41),t(.09,.21),LA(t))}Fn(n.bark,T,q,.79,5)}}}}}const dR=Object.freeze(Object.defineProperty({__proto__:null,buildRamparts:hR},Symbol.toStringTag,{value:"Module"})),{sin:kn,cos:qi,abs:Oo,PI:Ts,hypot:Jd}=Math;function kR(n,t,e,i,A,s){const r=(k,d,E)=>t(k*e,d*e,E*e),[o,c,p]=t(0,0,0),a=A(0,tt),l=(k,d,E=1,S=8)=>At(k,o,p,d.map(([y,J])=>[c+y*e,J*e]),S,E,a,tt+a,!1),u=(k,d,E,S,y=1)=>lt(k,r(...d),r(...E),S*e,S*e,y,5);l(n.dark,[[-.672,.196],[.04,.182],[.091,.156],[.096,.129],[.238,.108],[.266,.089],[.266,0]],.934),l(n.brass,[[.065,.166],[.081,.167],[.088,.134],[.104,.142],[.117,.127]],1.051),l(n.iron,[[.204,.083],[.306,.089],[.413,.047],[.766,.038],[.841,.073],[.939,.074]],1.46),l(n.gold,[[.26,.089],[.279,.108],[.298,.104],[.321,.081],[.352,.073]],.612),l(n.brass,[[.685,.054],[.747,.063],[.773,.056],[.831,.095],[.863,.11],[.884,.083],[.943,.111]],1.24),l(n.gold,[[.888,.091],[.897,.111],[.917,.114],[.921,.097]],.964);for(const k of[-1,1]){const d=S=>[k*(.037+.197*kn(S*Ts)**1.21+.036*kn(2*S*Ts)),.686+S*.985,.041*kn(S*Ts*2)];for(let S=0;S<15;S++)u(S===5||S===10?n.gold:n.brass,d(S/15),d((S+1)/15),.016,1.439);for(const S of[-1,1]){const y=d(.4);u(n.brass,y,[.273*k,1.224,.079*S],.013),u(n.gold,[.273*k,1.224,.079*S],[.322*k,1.372,.091*S],.009)}const E=S=>[k*(.238-.081*kn(4.85*S)*(1-.75*S)),1.39-.086*qi(S*4.85)*(1-S*.75),0];for(let S=0;S<9;S++)u(n.brass,E(S/9),E((S+1)/9),.011,1.25)}l(n.brass,[[1.494,.012],[1.573,.089],[1.615,.061],[1.692,.034],[1.814,0]],1.239,6),l(n.gold,[[1.638,.057],[1.648,.063],[1.67,.044]],.85),l(n.prism,[[.935,0],[1.216,.125],[1.286,.094],[1.507,0]],1.35,7);for(let k=0;k<6;k++){const d=k*Ts/3,E=(S,y)=>[S*qi(d),y,S*kn(d)];u(n.gold,E(.01,.986),E(.13,1.216),.007),u(n.brass,E(.13,1.216),E(.009,1.484),.006)}l(n.aether,[[1.204,.132],[1.221,.131]],1.17);const h=r(0,1.221,0);s(...h,e*.86,i)}function Ur(n,t,e,i,A,s,r,o=34){const c=p=>{const a=qi(p)*i,l=kn(p)*i;return t(a*qi(A)-l*kn(s)*kn(A),e+l*qi(s),a*kn(A)+l*kn(s)*qi(A))};for(let p=0;p<o;p++){const a=c(tt*p/o),l=c(tt*(p+1)/o);lt(p%6?n.brass:n.gold,a,l,r,r,1.16,5),p%9===0&&At(n.aether,a[0],a[2],[[a[1]-.048,0],[a[1],.036],[a[1]+.048,0]],5,.889)}}function ER(n,t,e,i,A){const[s,r,o]=t(0,0,0);At(n.dark,s,o,[[r-.435,.52],[r+.053,.486],[r+.117,.397],[r+.14,.386],[r+.173,0]],12,.71),At(n.trim,s,o,[[r+.099,.416],[r+.139,.458],[r+.182,.447],[r+.221,.316],[r+.524,.27],[r+.579,.394],[r+.625,.404],[r+.644,0]],8,.92),At(n.gold,s,o,[[r+.538,.318],[r+.558,.368],[r+.568,.368]],8,.85);const c=1.16;if(Ur(n,t,c,.579,0,0,.023,36),Ur(n,t,c,.483,.92,1.34,.014,27),Ur(n,t,c,.376,-.74,-.479,.011,27),e%2===0)At(n.prism,s,o,[[r+.823,.001],[r+1.26,.155],[r+1.421,0]],6,.986),At(n.aether,s,o,[[r+1.216,.145],[r+1.236,.15]],6,1.36);else{At(n.copper,s,o,Array.from({length:13},(p,a)=>[r+c-.221*qi(Ts*a/12),.221*kn(Ts*a/12)]),18,.913);for(let p=0;p<4;p++)Ur(n,t,c,.226,.34*p,1.535-.47*p,.008,18)}A(...t(0,1.23,0),.685,1);for(let p=0;p<5;p++){const a=p*tt/5,l=t(.438*kn(a),.13,.438*qi(a));At(n.brass,l[0],l[2],[[l[1],.03],[l[1]+i(.12,.269),0]],5,1.46)}}function JR(n,t,e,i,A,s){const[r,o,c]=t(0,0,0),p=o+.243,a=34;At(n.dark,r,c,[[o-.437,e],[o+.05,e],[o+.115,e-.045],[o+.264,e-.037],[o+.272,e-.158],[o+.045,e-.164]],a,.79);for(let u=0;u<a;u++){const h=p+i(.047,.063);At(u%9===8?n.moss:n.trim,r,c,[[p-.073,e-.019],[h-.019,e+.006],[h,e-.016],[h,e-.163],[p-.083,e-.174]],2,i(.594,1.06),tt*u/a,tt*(u+.979)/a)}At(n.gold,r,c,[[p-.038,e+.003],[p-.023,e+.003]],a,.52),At(n.trim,r,c,[[o,.26],[o+.329,.298],[o+.36,.223],[o+.381,.221],[o+.69,.161],[o+.732,.226],[o+.811,.261],[o+.827,0]],10,1.084),At(n.brass,r,c,[[o+.719,.191],[o+.782,.275],[o+.814,.279],[o+.853,.167],[o+.857,0]],10,1.32);const l=1.391;for(let u=0;u<6;u++){const h=tt*u/6,k=(d,E)=>t(d*kn(h),E,d*qi(h));lt(n.gold,k(.232,.766),k(.351,1.127),.044,.016,.962,6),lt(n.brass,k(.351,1.127),k(.082,1.689),.016,.007,1,6)}Ur(n,t,l,.437,0,.254,.019,36),Ur(n,t,l,.366,Ts/2,-.43,.013,27),At(n.prism,r,c,[[o+.974,0],[o+l,.154],[o+1.497,.136],[o+1.732,0]],6,1.344),At(n.aether,r,c,[[o+1.378,.157],[o+1.409,.168]],6,1.196),s.push({x:r,z:c,h:p,w:e-.152}),A(...t(0,l,0),1.21,0)}function mR(n,t,e,i){const A=new ye;A.setAttribute("position",new $t(e,3)),A.setAttribute("pulse",new $t(i,3));const s=new Ue({transparent:!0,depthWrite:!1,blending:ts,uniforms:{clock:n.time,height:{value:720}},vertexShader:`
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
        float v=glint+.15*exp(-18.*d)+.48*exp(-d*74.)+1.96*exp(-194.*d);
        gl_FragColor=vec4(mix(vec3(.352,1.646,1.928),vec3(1.971,1.48,.679),kind),v*energy);
      }`}),r=new co(A,s);r.name="Crystal cores • moonlight and amber",r.renderOrder=5,r.userData.noBake=!0,r.onBeforeRender=o=>{s.uniforms.height.value=o.getRenderTarget()?.height||720},t.add(r)}function yR(n,t){const e=ce(882100),i=[],A=[],s=(u,h,k,d,E)=>{i.push(u,h,k),A.push(d,e(0,tt),E)},r=new un;r.name="The spring avenue • lamps, orreries and pools",t.flush();for(const u of Object.values(t))u.parent&&(u.parent=r);const o=n.fittings=[],c=n.ponds=[];let p=0,a=0;const l=(u,h,k,d,E,S,y=1)=>{const J=Lt(h,d,E),m=(I,x,g)=>J(I,k+x,g),f=(S===2?y:S===1?.506:.184*y)+.145;o.some(I=>I.level===u&&Jd(h-I.x,d-I.z)<f+I.r+1.71)||(o.push({level:u,x:h,y:k,z:d,r:f,type:S}),S===0?kR(t,m,y,p++%5===4?1:0,e,s):S===1?ER(t,m,a++,e,s):JR(t,m,y,e,s,c))};for(const u of[-1,1]){for(const h of[78.43,72.583,65.64,59.67,52.55,46.49,41.297])l(2,u*3.967,81.087,h,.26*u,0,1.113);for(const h of[69.06,56.114,44.037])l(2,u*3.261,81.092,h,0,2,.952);for(const h of[62.55,49.56])l(2,u*3.549,81.092,h,.31*u,1)}for(const[u,h,k]of[[0,88,33.06],[1,70,58],[2,60,81]])for(let d=0;d<h;d++){const E=tt*(d+.5)/h,S=u===2?77.928:u===1?97.283:ms(E)-.772,y=kn(E)*S,J=qi(E)*S;u===0&&(Rr(E)<3.4||Oo(Zi(E,-.65))<.063)||u===2&&(J>0&&Oo(y)<10||Er(y,J,2.5))||u>0&&(OA(u,S,E,2.05)||kr(u,E,4.1)||Hn(u,y,J,1.03))||u===1&&Oo(Zi(E,-.57))<.14||n.halls.some(m=>m.level===u&&(Jd(m.x-y,m.z-J)<m.r+3.48||uA(m,y,J,2.71)))||u===0&&d%23===4||l(u,y,k,J,E,u>0&&d%7===2?2:d%5===1?1:0,u>0&&d%7===2?1.431:e(1.027,1.256))}for(const{tier:u,a:h,b:k,r:d,y:E}of KA)for(let S=1;S<=4;S++){const y=h+(k-h)*S/5,J=d+1.334,m=J*kn(y),f=J*qi(y);n.halls.some(I=>I.level===u&&uA(I,m,f,1.33))||u===2&&Oo(kn(y*6))>.844||u===1&&Oo(kn((y+.65)*6.5))>.717||l(u,m,E,f,y,0,.858)}t.flush(),mR(n,r,i,A),n.scene.add(r),console.log("Civic gardens",p,"lamps,",a,"relics,",c.length,"fountains")}const{sin:gs,cos:wo,abs:md}=Math;function fR(n,t){const e=new un,i=ce(731819);e.name="Water gardens",t.flush();for(const E of Object.values(t))E.parent&&(E.parent=e);const A=xe(4485944),s=xe(6918966),r=xe(4683338),o=[xe(15197652),xe(11909087),xe(14080458)],c=[0,0,0,1,1,1,1,0];let p=0,a=0,l=0;const u=(E,S,y,J,m,f,I)=>{const x=E(0,S,0),g=E(-J,S+m*.59+f,y*.47),R=E(J,S+m*.59+f,y*.47);t.foliage.face(x,g,E(0,S+m,y),R,I,c)},h=(E,S,y,J,m)=>{const f=o[m];for(let I=0;I<13;I++){const x=I*2.4,g=Lt(E,y,x),R=J*(1-I*.038);u(g,S,R,.244*J,J*(.463+.048*I),-.124*J,Xt(f,i(.87,1.1)))}At(t.aether,E,y,[[S,.007],[S+.697*J,.31*J],[S+.878*J,.001]],6,1.074),l++},k=(E,S,y,J,m)=>{const f=Lt(E,y,i(0,tt)),I=f(0,S+.013,0),x=Xt(r,i(.71,1.39)),g=(R,T=1)=>f(J*gs(R*.498)*T,S+.017+.006*gs(R*2.17),J*wo(R*.498)*T);for(let R=0;R<12;R+=2)t.foliage.face(I,g(R),g(R+1),g(R+2),Xt(x,i(.88,1.07)),c);m&&h(E,S+.026,y,J*.611,0),a++},d=(E,S,y,J,m)=>{const f=i(0,tt);for(let I=0;I<11;I++){const x=Lt(E,y,f+2.4*I),g=J*i(.053,.12);u(x,S,i(.23,.98)*J,g,i(.14,m?1.97:.917)*J,.23*J,Xt(I%2?A:s,i(.79,1.27)))}if(i()<.23){const I=S+1.07*J,x=Lt(E,y,f);t.foliage.face(x(-.008,S,0),x(-.004,I,0),x(.004,I,0),x(.008,S,0),A,c),h(E,I,y,J*.256,1+Math.floor(i(0,2)))}};for(const{a:E,b:S,r:y,y:J}of KA){const m=md(E-S)*y;for(const f of[-1,1])for(let I=2.4;I<m-1.28;I+=i(.211,.715)){if(md(I-.47*m)<2.3||gs(I*1.744+y+f)+i(-1,1)<-.42)continue;const x=E+(S-E)*I/m,g=y+.808*f,R=g*gs(x),T=g*wo(x),q=i(.094,.168),b=J+i(.293,.339);At(t.moss,R,T,[[J+.192,.407*q],[b-.068,q],[b-.015,q*.79],[b,.012]],7,i(.621,.99)),i()<.68&&d(R,b-.034,T,i(.094,.236),!1),p++}}for(let E=0;E<151;E++){const S=i(0,tt);if(Rr(S)<6.4)continue;const y=E%3?1:-1;for(let J=0;J<10;J++){const m=S+i(-.018,.018),f=(y>0?ms(m):il(m))+y*i(.18,1.53);J<4?d((f-y*.19)*gs(m),go-.081,(f-y*.19)*wo(m),i(.26,.51),!0):k(f*gs(m),go,f*wo(m),i(.096,.225),i()<.23)}}for(const{x:E,z:S,h:y,w:J}of n.ponds)for(const m of[0,2,3,5]){const f=tt*m/6;for(let I=-1;I<=1;I++){const x=J*i(.683,.829),g=f+I*.192;k(E+x*gs(g),y,S+x*wo(g),J*i(.072,.118),!I)}}t.flush(),n.scene.add(e),console.log("Water gardens",p,"moss cushions,",a,"lily pads,",l,"blooms")}const{sin:BA,cos:Zo,min:su,PI:IR}=Math,yd=[8280115,3297105,9990980,7232323,3496024,8414014].map(xe),dl=xe(14534291),Li=[1.43,.945,.584],RR=[[[1.05,1.012,.956],[1.14,.98,.79]],[[.942,.998,1.075],[.714,.847,.83]],[[1.043,1.048,.994],[1.08,.951,.775]],[[1.116,.986,.85],[1.266,.928,.672]],[[1.045,1.005,.962],[.85,.911,.846]],[[1.103,1.036,.936],[1.279,.98,.728]]];function fd(n,t,e){const[i,A]=RR[(t.id*5+Math.floor(t.id/4))%6];n.shell.wash=e?i:null,n.trim.wash=e?i.map(s=>.68+.32*s):null,n.copper.wash=e?A:null,n.brass.wash=e?A.map(s=>.59+.41*s):null}function le(n,t,e,i=0){const A=BA(i),s=Zo(i);return(r,o,c)=>n(t+r*s+c*A,o,e-r*A+c*s)}function Id(n,t,e,i=1){const[A,,s]=t(0,0,0),o=[[0,.325],[.077,.34],[.303,.379],[.534,.389],[.763,.375],[.97,.34],[1.04,.324]].map(([c,p])=>[e+c*i,p*i]);At(n.oak,A,s,[...o,[e+i*1.04,.295*i],[e+i*1.015,.295*i],[e+i*1.015,0]],16,Li);for(const[c,p]of[[.045,.352],[.239,.387],[.76,.391],[.943,.36]])At(n.iron,A,s,[[e+i*c,i*(p-.018)],[e+i*(c+.012),i*p],[e+i*(c+.064),i*p],[e+i*(c+.073),i*(p-.019)]],16,1.32);for(let c=0;c<12;c++){const p=tt*c/12;for(let a=1;a<o.length;a++){const l=u=>t(BA(p)*o[u][1],o[u][0],Zo(p)*o[u][1]);lt(n.iron,l(a-1),l(a),.003*i,.004*i,.49,3)}}for(let c=-2;c<=2;c++){const p=.112*i*c,a=Math.sqrt(.085*i*i-p*p);lt(n.iron,t(-a,e+i*1.017,p),t(a,e+i*1.017,p),.004,.004,.51,3)}}function xR(n,t,e,i=1,A=!1){const s=(o,c,p)=>t(o*i,e+c*i,p*i),r=A?.52:.805;N(n.oak,s,0,.064,0,1.03,r-.084,.744,Li);for(const o of[-.389,.389]){for(let c=0;c<4;c++)N(n.oak,s,0,c*r/4,o,1.061,r/4-.009,.051,Xt(Li,.74+.31*Zo(c*7.9+o)));for(const c of[-.456,.456])N(A?n.iron:n.oak,s,c,0,o*1.067,.087,r,.045,1.39);A?N(n.brass,s,0,r-.161,o*1.1,.092,.19,.044,1.52):lt(n.oak,s(-.44,.065,o*1.086),s(.44,r-.046,o*1.086),.049,.049,Li,4)}for(let o=0;o<6;o++)N(n.oak,s,0,r-.025,(o-2.5)*.135,1.09,.06,.129,Xt(Li,1.21+.28*BA(3*o)));if(A)for(const o of[-.456,.456])N(n.iron,s,o,r+.02,0,.086,.03,.821,1.5)}function ru(n,t,e,i){const[A,,s]=t(0,0,0),r=.7+.15*(i%4),o=[[0,.128],[.074,.152],[.283,.235],[.417,.197],[.491,.092],[.592,.09],[.608,.111],[.633,.108],[.641,.07],[.54,.064]];At(n.linen,A,s,o.map(([c,p])=>[e+c*r,p*r]),16,xe([10049083,6652288,12882016,7488825][i%4]));for(const c of[-1,1]){const p=a=>t(c*r*(.094+.132*BA(IR*a)),e+r*(.543-.183*a),0);for(let a=0;a<7;a++)lt(n.copper,p(a/7),p((a+1)/7),.017,.018,1.39,5)}At(n.brass,A,s,[[e+.264*r,.234*r],[e+.288*r,.239*r]],16,1.5)}function TR(n,t,e,i){if(i===4)Id(n,le(t,-.55,0),e,.91),Id(n,le(t,.21,.005),e,.77),ru(n,le(t,.753,.027),e,1);else if(i===5){xR(n,le(t,-.288,0),e,1.1,!0);for(let A=0;A<3;A++)ru(n,le(t,.545+A*.132,.192-A*.228),e,A)}else if(i===6){for(const A of[-.917,.917])for(const s of[-.378,.378])N(n.oak,t,A,e,s,.084,A<0?.81:.56,.084,Li);N(n.oak,t,0,e+.189,0,1.87,.156,.85,Li),N(n.oak,t,-.91,e+.319,0,.075,.411,.787,Li),N(n.linen,t,0,e+.34,0,1.8,.117,.78,dl,.978,0,.918),N(n.linen,t,-.676,e+.451,0,.369,.124,.578,dl,.78,0,.88),N(n.linen,t,.297,e+.444,0,1.158,.052,.833,yd[1]),N(n.linen,t,.297,e+.168,-.413,1.158,.286,.045,yd[1]);for(const A of[-.207,-.149,.798])N(n.linen,t,A,e+.492,0,.024,.01,.84,dl),N(n.linen,t,A,e+.173,-.437,.024,.323,.006,dl)}else{for(const A of[-.76,.76])N(n.oak,t,A,e,0,.113,1.79,.45,Li);for(let A=0;A<3;A++){const s=e+A*.62+.075;N(n.oak,t,0,s,0,1.686,.069,.58,Li);for(let r=0;r<3;r++)ru(n,le(t,(r-1)*.471,0),s+.069,(r+A)%3)}}}const gR=[4481580,5662256,7108145,8413478,10244908,3952944].map(xe);function MR(n,t){const e=ce(6719+t.id*8121);let i=0;const{x:A,z:s,rot:r,r:o,bays:c,H:p}=t,a=(l,u,h)=>[A+(o+h)*BA(l),u,s+(o+h)*Zo(l)];for(let l=1;l<c-1;l++){const u=t.rim?su(t.rim[l],t.rim[(l+1)%c])-.34:p-.48;if(u<2.6||l%2===0&&l%3)continue;const h=su(u,e(4.9,14.7)),k=r+tt*(l+.5)/c;for(let d of[-1,1]){const E=e(0,5),S=(t.id+l)%4===1,y=Math.ceil(h/.21),J=f=>a(k+d*(.614+.124*BA(E+f*.72)+.07*Zo(2.24*f))/o,f,.158+.084*BA(f*.9+E)+.295*(1-su(f/3,1)));let m=J(.48);for(let f=1;f<=y;f++){const I=f/y,x=.48+(h-.48)*I,g=J(x);lt(n.bark,m,g,.035-.022*I,.034-.022*I,.66,3);for(let R=0;R<4;R++){const T=e(.068,.222),q=(R%2?1:-1)*e(.12,.43),b=k+(q+d*.637+.088*BA(E+x*.72))/o,V=e(.205,.443),U=x+e(-.128,.125),j=a(b,U,V),w=a(b+q*.41/o,U-T*1.29,V+T*.6),Z=Xt(gR[S?2+f%3:[0,1,2,5][(f+R)%4]],e(.616,1.399)),O=a(b-T*.86/o,U-T*.31,V+T*.13),P=a(b+T*.86/o,U-T*.36,V+T*.11),z=a(b+q*.18/o,U-T*.58,V+T*.62);n.foliage.tri(j,O,z,Z,null,null,[.5,0,0,.35,.5,.71]),n.foliage.tri(O,w,z,Z,null,null,[0,.35,.5,1,.5,.71]),n.foliage.tri(j,z,P,Xt(Z,.77),null,null,[.5,0,.5,.71,1,.35]),n.foliage.tri(z,w,P,Xt(Z,.77),null,null,[.5,.71,.5,1,1,.35]),(R===1||R===2)&&lt(n.bark,g,j,.011,.006,.79,3)}m=g}i++}}t.shoots=i}const ou=[4681787,4747580,5535552,8556612,6258224,3563065,7309101].map(xe),Rd=[4352556,4545570,5273911,2839588,4616754,6980664].map(xe),qR=[14865836,14924882,11383511,12744526,15258820].map(xe),Qo=Lt(0,0),jr=(n,t)=>t[Math.floor(n(0,t.length))];function Ms(n,t,e,i,A,s,r,o){const c=jt(e),p=Yt(e),a=[t[0]+c*i,t[1]+A,t[2]+p*i],l=[t[0]+c*i*.42-s*p,t[1]+A*.45+.11*i,t[2]+p*i*.42+s*c],u=[t[0]+c*i*.49+s*p,t[1]+A*.53+.09*i,t[2]+p*i*.49-s*c];if(!o)n.face(t,l,a,u,r,[.5,0,0,.55,.5,1,1,.55]);else{const h=[t[0]+c*i*.54,t[1]+.59*A+.235*i,t[2]+p*i*.54];n.tri(t,l,h,r,null,null,[.5,0,0,.41,.5,.62]),n.tri(l,a,h,r,null,null,[0,.41,.5,1,.5,.62]),n.tri(a,u,h,r,null,null,[.5,1,1,.48,.5,.62]),n.tri(u,t,h,r,null,null,[1,.48,.5,0,.5,.62])}}function kl(n,t,e,i,A,s,r,o=!1){const c=r?12:8,p=r?7:5,a=s(0,4),l=(h,k)=>{const d=jt(k),E=Yt(k),S=1+.163*jt(5*h+a)*E+.093*Yt(h*3-k*5)+.087*jt(11*h+a-k*7)*E,y=jt(h)*E,J=Yt(h)*E;return{p:[t[0]+y*e*S,t[1]+d*i*S,t[2]+J*e*S],n:nn([y,d*e/i,J]),y:d}};for(let h=0;h<(r?2:1);h++){let k;const d=GA(1,Math.round(e*tt/2.21));for(let E=0;E<=p;E++){const S=[],y=Vn(-1.565,1.565,E/p);for(let J=0;J<=c;J++){const m=l(J*tt/c+h*1.183,y);h&&(m.p=m.p.map((I,x)=>.731*I+.269*t[x]));const f=Xt(A,s(.916,1.481)*(.824+.318*m.y)*(h?.667:1));if(S.push({...m,tint:f}),J&&E){const I=k[J-1],x=k[J],g=S[J-1],R=S[J],T=(J-1)/c*d,q=J/c*d,b=(E-1)/p*d*.56,V=E/p*d*.56;n.crown.face(I.p,x.p,R.p,g.p,1,[T,b,q,b,q,V,T,V],[I.n,x.n,R.n,g.n],[I.tint,x.tint,R.tint,g.tint])}}k=S}}const u=Math.round((r?274:64)*e*(e+i)*.73);for(let h=0;h<u;h++){const k=s(0,tt),{p:d,y:E}=l(k,Math.asin(s(-.91,1))),S=s(.091,.214)*(r?.96:1.37)*Sn(1.24,e*.28+.611),y=s(.7,1.31),J=Xt(A,s(.66,1.813)*(.767+E*.438)),m=k+s(-1.31,1.31);if(Ms(n.foliage,d,m,S,S*(E*.73+s(-.51,.79)),S*.398,J,!1),r&&!o&&h%2===0&&Ms(n.foliage,d,m+1.39,S*y,S*s(-.59,.41),S*.44,Xt(J,.81),!1),r&&e>.75&&!(h%103)){const f=[t[0]*.39+d[0]*.61,t[1]*.47+d[1]*.53-.161*e,t[2]*.448+d[2]*.552];lt(n.bark,t,f,.04*e,.021*e,.762,4),lt(n.bark,f,d,.021*e,.006*e,.83,4)}}}function au(n,t,e,i,A,s,r=!1){if(!pu(n,t,i,1.27*A))return;const o=jr(s,ou),c=s(.7,1.248);kl(n,[t,e+A*.26,i],A*.84,A*.76*c,o,s,r);for(let p=0;p<(r?6:3);p++){const a=s(0,tt),l=A*s(.27,.64),u=s(.48,.84),h=Ht(t,i,A*u,a,e+A*s(.12,.76));kl(n,h,l,l*s(.67,1.03),Xt(o,s(.69,1.38)),s,r,!0)}}function lu(n,t,e,i,A,s,r,o=null){if(!pu(n,t,e,A*1.24))return;const c=o||jr(s,ou),p=i*s(.026,.039),a=[t,-.066,e],l=[t+s(-.3,.3),i*.28,e+s(-.43,.43)],u=[t+s(-.68,.68),i*.553,e+s(-.46,.42)];lt(n.bark,a,l,p*1.35,p*.92,1,9),lt(n.bark,l,u,p*.934,p*.64,1,8);const h=r?12:8;for(let k=0;k<h;k++){const d=k*2.39996+s(-.281,.284),E=(k+.4)/h,S=A*(1-E)*s(.71,1.065),y=E>.48?u:l,J=Ht(t,e,S,d,i*(.489+E*.413)+s(-.3,.428)),m=Ht(t,e,S*.57,d+s(-.396,.38),y[1]+.398*(J[1]-y[1]));lt(n.bark,y,m,.46*p,.266*p,1,6),lt(n.bark,m,J,.269*p,.093*p,1,5);for(let f=0;f<3;f++){const I=s(.205,.42)*A,x=Ht(J[0],J[2],f===0?0:I*.791,d+s(-2.68,2.83),J[1]+(f===0?.051:.39)*I);f&&lt(n.bark,J,x,.096*p,.027*p,1,4),kl(n,x,I,I*s(.75,1.218),Xt(c,s(.74,1.24)),s,r)}}}function Zn(n,t,e,i,A,s,r,o,c){const{x:p,z:a,r:l}=t,u=Math.ceil(s*(c?7.5:4.518)),h=jr(o,Rd);for(let k=0;k<u;k++){const d=o(0,tt),E=o(-.5,.5)*s,S=e+E/l,y=A*o(.48,1.16)*(1-.717*hn(2*E/s)),J=o(-.38,.36),m=Xt(h,o(.63,1.29)),f=Math.ceil(y/(c?.099:.157));let I;for(let x=0;x<=f;x++){const g=x/f,R=y*g,T=S+(jt(R*3.63+d)*.064+J*g+.173*jt(g*5.7+d))/l,q=l+r*(1-.478*Sn(1,R*.462))+.071*Yt(d+R*3.21),b=Ht(p,a,q,T,i-R);I&&(k%3===0||c)&&lt(n.bark,I,b,.018*(1-.71*g),.018*(1-.714*g),.612,3);const V=o(.116,.284)*(1-.421*g)*(c?1:1.25),U=T+(x%2?-1:1)*o(.348,1.79),j=Xt(m,o(.61,1.5));Ms(n.foliage,b,U,V,-V*o(.087,1.13),V*.561,j,c),x%2===0&&Ms(n.foliage,b,U-1.968,V*.74,-V*o(-.34,.884),V*.49,Xt(j,.75),!1),I=b}}for(let k=0;k<s*1.8;k++){const d=o(-s/2,s/2),E=Ht(p,a,l+r-.09,e+d/l,i+o(-.366,.156)),S=o(.211,.507);kl(n,E,S,S*o(.61,.937),Xt(h,o(.62,1.07)),o,c,!0)}}function bR(n,t,e,i){for(const A of t){const{hero:s,rot:r,H:o,r:c,bays:p,satellite:a}=A,l=s?7:a?2:4;for(let k=0;k<l;k++){const d=s&&k<5?r+e(-1.601,1.624):e(0,tt),E=s&&i;Zn(n,A,d,o-.376,e(2.1,s?8:5.1),e(1.36,4.314),.602,e,E)}const u=o>=26.9?5:o>=21?4:o>=15?3:2,h=(o-(a?3.038:3.892)-.592)/(u-1);for(let k=0;k<p;k++){const d=r+tt*k/p;if(!a&&k%4===0&&Zn(n,A,d,.592+h+1.618,e(1.377,k===0?2.24:4.26),e(1.323,3.068),1.61,e,s&&i),s&&Math.min(k,p-k)<4||e()<.236){const E=1+Math.floor(e(0,u-2)),S=.592+h*E+.923;Zn(n,A,d+e(-.038,.038),S,e(1.282,s?4.28:2.67),e(.529,1.73),.266,e,s&&i)}}if(s)for(const k of[-1,1]){const d=r+k*tt*1.486/p;Zn(n,A,d,o*.738,e(8.479,11.993),e(1.646,2.727),.497,e,i)}}}function VR(n,t,e){const i=[12823758,9798317,9663382,11114690,14998476].map(xe);for(const A of t){if(!A.hero&&A.z<3)continue;const{x:s,z:r,r:o,rot:c,H:p,bays:a,hero:l}=A,u=p>=26.9?5:p>=21?4:p>=15?3:2,h=(p-.592-(A.satellite?3.038:3.892))/(u-1),k=l?6:2;for(let d=0;d<k;d++){const E=c+(d%2?-1:1)*tt/a*(d>>1),S=d===0&&l,y=S?.592+h+1.644:.592+h*(1+d%GA(1,u-2))+1.017,J=S?o+1.674:o+.281,m=i[(d+1)%i.length];for(let f=0;f<(l?15:6);f++){const I=E+e(-1.34,1.34)/o,x=e(.42,1.699),g=Ht(s,r,J+e(-.048,.234),I,y+e(-.106,.25)),R=e(-.219,.224),T=Math.round(x/.068);let q=g;for(let b=0;b<=T;b++){const V=b/T,U=x*V,j=e(.083,.157)*(1-V*.558),w=[g[0]+jt(6.8*U)*.045+R*V,g[1]-U,g[2]+.055*jt(4*U)];b&&b%2===0&&lt(n.bark,q,w,.008,.007,.683,3),b%2||(q=w);for(let Z=0;Z<2;Z++){const O=b*2.387+Z*Math.PI,P=b<3?jr(e,Rd):Xt(m,e(.597,1.263));Ms(n.foliage,w,O,j,-.83*j,.509*j,P,!1),b>2&&Ms(n.foliage,w,O+.447,j*.707,-.79*j,.449*j,Xt(P,1.38),!1)}}}}}}function cu(n,t,e,i,A,s,r,o){if(!pu(n,t,e,.65*Sn(i,A)))return;const c=Lt(t,e,s),p=28,a=5,l=o(-1.116,1.113),u=o(0,tt);let h;for(let k=0;k<=a;k++){const d=[],E=(k+.047)/(a+.047);for(let S=0;S<=p;S++){const y=S*tt/p,J=E*(1+jt(4*y+l)*.075+Yt(7*y+u)*.047),m=(1-E*E)*r-.047+.056*jt(y*4.18+k*1.39)*E,f=c(jt(y)*J*i,m,Yt(y)*J*A);d.push(f),k&&S&&n.bed.face(h[S-1],d[S-1],d[S],h[S],o(.85,1.14))}h=d}}function CR(n,t,e,i,A,s,r=!1){const o=jr(s,ou),c=Math.floor(s(4,10));for(let p=0;p<c;p++){const a=s(0,tt),l=A*s(.55,1.31),u=l*s(.086,.743),h=l*s(.017,.053),k=Ht(t,i,s(0,.129),a,e),d=Ht(k[0],k[2],u,a,e+l*.91),E=Ht(k[0],k[2],u*.27,a,e+l*.57),S=[h*Yt(a),0,-h*jt(a)],y=Ye(E,en(S,-.63)),J=Ye(E,en(S,.64)),m=Xt(o,s(.82,1.603));n.grass.face(Ye(k,en(S,-1)),y,J,Ye(k,S),m,[0,0,0,.55,1,.55,1,0]),n.grass.tri(y,d,J,Xt(m,1.11),null,null,[0,.55,.5,1,1,.55])}if(r){const p=[t,e+A*1.418,i],a=jr(s,qR);lt(n.grass,[t,e,i],p,.008,.005,o,3);for(let l=0;l<5;l++)Ms(n.grass,p,l*tt/5,.061,s(.008,.052),.035,a,!1)}}function UR(n,t){At(n.terrace,0,0,[[-.66,87],[0,87],[0,45.7]],240,.863),N(n.dark,Qo,0,-1.32,38.71,9.6,1.355,14.95,.82);for(let A of[-1,1])for(let s=7;s<52;s++){const r=23+(s+.5)*1.196;N(n.dark,Qo,A*4.56,.017,r,.493,.111,1.164,t(1.24,1.74)),N(n.moss,Qo,A*4.91,.014,r,.192,.166,1.173,t(.741,1.44)),t()>.11&&N(n.brass,Qo,A*4.379,.126,r,.049,.019,1.082,t(.56,.73))}for(let A=12;A<83;A++){const s=22.25+(A+.5)*.751;let r=-4.301;for(;r<4.16;){const o=Sn(4.301-r,t(1.02,2.125)),c=.072+t(-.018,.029);N(n.terrace,Qo,r+o*.5,.015,s,o-.019,c,.724,t(1.11,1.68)),r+=o}}const e=0,i=36.6;At(n.terrace,e,i,[[-1.11,5.578],[.138,5.578],[.227,5.471],[.227,0]],96,.931);for(let A of[1.178,1.264,3.63,4.081,4.27,5.053,5.272])At(n.brass,e,i,[[.226,A],[.25,A],[.25,A-.048],[.227,A-.048]],96,.851);for(let A=0;A<16;A++){const s=tt*A/16,r=A%2===0?3.607:2.78,o=Ht(e,i,1.869,s,.245),c=Ht(e,i,1.318,s-.179,.245),p=Ht(e,i,r,s,.245),a=Ht(e,i,1.318,s+.179,.245);n.copper.tri(c,o,a,.91),n.brass.tri(c,p,o,1.07),n.brass.tri(o,p,a,.782);const l=Ht(e,i,4.671,s,0),u=Lt(l[0],l[2],s);N(n.brass,u,0,.226,0,.065,.028,.71,.89);for(let h of[-1,1])N(n.brass,u,h*.359,.226,0,.053,.028,.419,.77)}}function jR(n,t,e,i,A,s,r){At(n.dark,t,e,[[.04,1.47],[.278,1.47],[.319,1.26],[.58,1.262],[.626,1.046]],12,1.245),At(n.trim,t,e,[[.61,.919],[.89,1.01],[1.295,.746],[1.379,.847],[1.609,.774],[i-.994,.539],[i-.783,.793],[i-.647,.96],[i-.531,.917],[i-.401,.593],[i,.57]],8,.828,A,tt+A,!1);for(const l of[1.312,1.658,i-.928,i-.482]){const u=l<1.5?.854:l<2?.79:l<i-.6?.718:.829;At(n.brass,t,e,[[l-.021,u],[l+.07,u]],8,1.1,A,tt+A,!1)}const o=Ht(t,e,0,0,i+1.097),c=nn([.237,1,-.366]);lt(n.brass,Ye(o,en(c,-1.31)),Ye(o,en(c,1.366)),.049,.042,1.12,8);for(let l=0;l<4;l++){const u=A+l*1.407,h=[.151,1.07,.838,1.548][l],k=1.153-l*.123,d=S=>Ye(o,[k*(Yt(S)*Yt(u)-jt(S)*jt(u)*Yt(h)),k*jt(S)*jt(h),k*(Yt(S)*jt(u)+jt(S)*Yt(u)*Yt(h))]),E=56;for(let S=0;S<E;S++){if(s&&(S>24&&S<31&&l===0||S>36&&S<50&&l===1))continue;const y=d(tt*S/E),J=d(tt*(S+1)/E),m=l===0?.052:.035;lt(l%2===0?n.copper:n.brass,y,J,m,m,1,6),l===0&&!(S%4)&&lt(n.brass,y,Ye(y,[0,.144,0]),.024,.024,.992,5)}}const p=o[1];At(n.brass,t,e,Array.from({length:13},(l,u)=>[p-.297*Yt(u*Math.PI/12),.298*jt(u*Math.PI/12)]),16,1.23),Zn(n,{x:t,z:e,r:.638},A+.274,i-.588,i-.76,1.162,.206,r,!0)}function WR(n,t,e){for(const A of[-1,1]){for(const s of[42.7,56.4,78.4])cu(n,A*9.918,s,4.78,s>70?A===1?1.68:5.127:5.822,0,.467,t);for(let s=0;s<43;s++){const r=t(33,84.17);if(r>60.11&&r<66.4)continue;const o=A*t(5.651,9.331);au(n,o,.128,Hn(2,o,r,1.1)?r-4:r,t(.422,1.257),t,e)}for(let s=0;s<(e?924:341);s++){const r=t(33.41,84.48),o=A*t(4.61,7.002),c=hn(o)<5.1?.118:.067;CR(n,o,c,r,t(.153,.609),t,s%13===0)}jR(n,A*7.459,49.453,A<0?5.76:5.728,A*.734,A<0,t);for(const s of[34.4,44.6,56.327,68.852,80.841]){const r=A*5.568;At(n.dark,r,s,[[0,.466],[.272,.466],[.371,.362],[.82,.319],[.91,.408],[1.002,.307]],8,1.1),At(n.copper,r,s,[[1,.293],[1.16,.168],[1.269,.143],[2.462,.102],[2.506,.183]],8,.91),At(n.brass,r,s,[[2.452,.123],[2.567,.256],[2.631,.262],[2.723,.116]],8,.81),cA(n,r,2.719,s,1.243,A*.684)}}const i=[[-12.81,47.35,10.43,4.71,5337911],[12.623,54.448,9.894,4.88,8885061],[-10.522,75.345,7.616,3.826,8491834],[11.67,76.992,6.049,3.07,6651953],[22.692,43.543,8.368,4.415,5533493],[-24.382,56.49,12.336,5.183,6716728]];for(const[A,s,r,o,c]of i)lu(n,A,s,r,o,t,e,xe(c))}function GR(n,t,e,i){for(let A=0;A<42;A++){const s=e(.544,tt-.488),r=e(49.87,61.2),o=r*jt(s),c=r*Yt(s);cu(n,o,c,e(3.483,8.243),e(1.926,5.558),s,e(.219,.779),e);for(let p=0;p<4;p++){const a=Ht(o,c,e(.624,4.258),e(0,tt),.171);a[2]>24&&hn(a[0])<18.5||au(n,a[0],a[1],a[2],e(.554,1.611),e,!1)}}for(let A=0;A<68;A++){const s=e(.212,tt-.216),r=e(77.842,82.594);if(kr(2,s,6.1)||Hn(2,jt(s)*r,Yt(s)*r,2.95))continue;const o=jt(s)*r,c=Yt(s)*r,p=c>24;cu(n,o,c,e(2.247,4.83),2.613,s,.658,e),au(n,o,.34,c,e(1.09,3.483),e,!1),A%3===0&&lu(n,o,c,e(6.304,12.237),e(2.711,4.141),e,p&&i)}for(let A=0;A<37;A++){const s=e(.647,tt-.569),r=e(48.5,59.783),o=r*jt(s),c=r*Yt(s);t.some(p=>aA(p.x-o,p.z-c)<p.r+2.884)||lu(n,o,c,e(5.849,10.837),e(2.549,4.512),e,!1)}}function pu(n,t,e,i){if(Er(t,e,i+.47))return!1;for(const A of n.halls){const s=t-A.x,r=e-A.z;if(s*s+r*r<(A.r+i)**2||aA(s-jt(A.rot)*(A.r+1.86),r-Yt(A.rot)*(A.r+1.86))<i+1.58)return!1}return!0}function KR(n,t,e){const i=e!=="live";UR(n,ce(4173389)),bR(n,t.filter(A=>!A.damage),ce(45772),i),VR(n,t.filter(A=>!A.damage),ce(88418)),n.flush(),WR(n,ce(29143),i),n.flush(),GR(n,t,ce(2345568),i)}const OR={0:[-.86,.47,1],1:[.33,.23,0],3:[1.37,.56,1],5:[2.33,.27,0],8:[3.82,.14,0],10:[4.32,.38,1],12:[5.67,.34,0],15:[-.62,.18,0],18:[2.22,.34,0]},wR={0:[-1.31,.53,1],2:[-.09,.12,0],3:[-.67,.32,1],5:[.47,.12,0],7:[.84,.31,0],8:[2.51,.46,1],10:[3.04,.24,0],12:[4.47,.21,0]};function xd(n,t){const e=(n===2?OR:wR)[t];return e?{angle:e[0],survival:e[1],copper:!!e[2],tier:n,seed:10311*n+97*t}:null}function Qe(n,t,e,i,A,s,r,o,c,p,a=.16){const l=()=>p(.035,.31),u=[[-1+l(),1],[1-l(),1],[1,1-l()],[1,-1+l()],[1-l(),-1],[-1+l(),-1],[-1,-1+l()],[-1,1-l()]],h=p(-a,a),k=p(-a,a),d=(f,I,x,g,R)=>t(e+I*s*f*.5,i+r*(g+k*I*.46+h*x*.52+R),A+x*o*f*.5),E=[],S=[],y=[];for(const[f,I]of u){const x=1+p(-a,a)*.47;E.push(d(x,f,I,0,-.015)),S.push(d(x,f,I,.87,p(-a,a)*.48)),y.push(d(x-p(.046,.132),f,I,1,p(-a,a)*.25))}const J=t(e,i+r,A),m=t(e,i,A);for(let f=0;f<8;f++){const I=(f+1)%8;n.face(E[f],E[I],S[I],S[f],Xt(c,p(.72,.96))),n.face(S[f],S[I],y[I],y[f],Xt(c,1.03));const x=g=>[g[0],g[2]];n.tri(y[f],y[I],J,c,null,null,[...x(y[f]),...x(y[I]),...x(J)]),n.tri(E[I],E[f],m,Xt(c,.42))}}function ZR(n,t,e){const{x:i,z:A,r:s,damage:r}=t;if(r.remote)return;const o=r.angle,c=Lt(i,A,o),p=Math.min(6.7,s*.91),a=r.copper?3.79:5.1,l=(h,k)=>1.89*Math.max(0,1-((h/p)**2+((k-.26)/a)**2))**1.75;for(let h=0;h<370;h++){const k=e(-1.42,1.42)*p,d=1.05+e()**1.52*(a+1.78),[E,,S]=c(k,0,s+d),y=aA(E,S);if(uA(t,E,S,.67)||r.tier===2&&(y>86.5||S>17&&hn(E)<5.95)||r.tier===1&&(y<89.2||y>113.7)||OA(r.tier,y,Math.atan2(E,S),.74))continue;const J=l(k,d),m=(h<120?e(.32,1.09):e(.051,.47))*(.77+J*.34),f=m*e(.33,.91),x=Hn(r.tier,E,S,m*.85)?(r.tier===2?84.43:112.96)/y:1,g=Lt(E*x,S*x,o+e(-1.5,1.5)),R=e()<.23?n.moss:e()<.47?n.trim:n.dark,T=h<120?-.096:GA(-.025,J*.6-f*.52),q=m*e(.61,1.64),b=r.tier===2&&n.trailScale?n.trailScale(E,S,.54*aA(m,q)):1,V=b<1?on(E,S)+Sn(0,T)*b:T;Qe(R,g,0,V,0,m*b,(f+(h<120?J*.63:0))*b,q*b,e(.48,1.12),e,.34)}if(hn(We(r.angle-t.rot))*s<p+2.44)return;const u=Lt(i+(s+2.29)*jt(o),A+(s+2.29)*Yt(o),o-.28);QR(n,u,e,Sn(5.7,p*1.18))}function QR(n,t,e,i){for(let A=0;A<6;A++){const s=(A+.48)/6,r=i*(s-.52),o=i/6-.042,c=e(-.1,.1),p=e(-.074,.124),a=.46+.18*s+p;Qe(n.dark,t,r,-.083,c,o*1.18,a-.096,.85,.73,e,.32);const l=(u,h)=>t(r+u,a+jt(h)*.43,Yt(h)*.43+c+.103*u);for(let u=0;u<10;u++){const h=tt*u/10,k=tt*(u+1)/10,d=-o*.5,E=o*.5,S=l(d,h),y=l(E,h),J=l(E,k),m=l(d,k);n.shell.face(S,y,J,m,.76),n.dark.tri(S,m,t(r+d,a,c-.103*o*.5),.73),n.dark.tri(J,y,t(r+E,a,c+.103*o*.5),.76)}}}function NR(n,t,e,i,A){const{x:s,z:r,r:o,H:c}=t,p=o*.72,a=o+.59;for(let l=0;l<4;l++){const u=e+(i-e)*l/4,h=u+(i-e)*.25,k=3+Math.floor(A(0,7)),d=(S,y,J=0)=>{const m=y*.119,f=a*Yt(m)+J+.035*jt(S*11+y)*y;return Ht(s,r,f,S,c+p*jt(m)+J+.026*y*Yt(S*8+y*.47))};for(let S=0;S<k;S++){const y=d(u,S),J=d(u,S+1),m=d(h,S),f=d(h,S+1);n.copper.face(y,m,f,J,.85),n.iron.face(J,f,m,y,.51)}const E=k+(l%2===0?2:0);for(let S=0;S<E;S++)lt(n.gold,d(u,S,.045),d(u,S+1,.045),.084,.069,.91,5)}}function PR(n,t,e,i){const{x:A,z:s,H:r,r:o,rot:c,bays:p,damage:a}=t,l=ce(a.seed),u=tt*o/p,h=tt/p,k=t.floors,d=t.rise,E=m=>hn(We(m-a.angle)),S=m=>{const f=ur((E(m)-.037)/(a.copper?1.24:2.64)),I=a.copper?1.145:.916;return r*(a.survival+(I-a.survival)*f*f*(3-2*f))+.69*jt(11.4*m+t.x)+.44*Yt(5.7*m+t.z)+.39*jt(32*m+.35)},y=(m,f,I,x,g)=>At(m,A,s,f,6,I,x,g);At(n.dark,A,s,[[-.25,o+.844],[.22,o+.89],[.29,o+.76],[.56,o+.53],[.72,o+.19],[.72,o-.8],[.36,o-.8],[.36,0]],p*6,.86),At(n.trim,A,s,[[.327,o+.752],[.447,o+.68],[.541,o+.56]],p*6,.81);const J=t.rim=[];for(let m=0;m<p;m++){const f=c+m*h,I=f-h*.5,x=f+h*.5,g=Math.min(S(f),S(I)+.67,S(x)+.67),R=ur(Math.floor((g-.68)/d),m===0?1:0,k),T=.68+R*d;J.push(T);for(let w=0;w<R;w++){const Z=.68+w*d,O=Z+d,P=w===0&&m===0,z=w===k-1?"gallery":w===0?"crypt":w%2?"hall":"slit";e(n,t,{a:f,step:u,slot:m,base:Z,top:O,door:P},z,l),P||y(n.trim,[[Z+.38,o-.743],[Z+.26,o-.885],[Z+.064,o-.911],[Z,o-.742]],.719,I,x);const et=Lt(A,s,x);N(n.bark,et,0,Z,o-.821,.244,O-Z,.328,.863),N(n.iron,et,0,O-.707,o-.841,.291,.13,.37,.63);for(const[it,mt]of[[-1,I],[1,x]]){const ct=Lt(A,s,mt);N(n.dark,ct,-it*.027,Z-.012,o-.38,.08,O-Z+.021,.76,.72)}w>0&&y(n.trim,[[Z-.29,o-.044],[Z-.23,o+.14],[Z-.063,o+.143],[Z+.058,o-.018]],.84,I,x)}if(R===k){y(n.trim,[[r-.546,o-.15],[r-.36,o+.54],[r-.29,o+.62],[r-.15,o+.62],[r,o+.72],[r,o-.69],[r-.565,o-.74]],.84,I,x),y(n.gold,[[r-.307,o+.626],[r-.129,o+.635]],.92,I,x),NR(n,t,I,x,l);continue}const q=(w,Z,O)=>Ht(A,s,o+O,f+w/o,Z),b=Math.ceil((d+1.42)/.371);let V=[[-u*.5,u*.5]];const U=[];for(let w=0;w<b;w++){let Z=-u*.5,O=!0;const P=T+w*.371,z=[];for(;Z<u*.5-.018;){let et=Sn(u*.5,Z+(O&&w%2?.424:l(.535,.997)));et>u*.5-.258&&(et=u*.5);const it=(Z+et)*.5,mt=Sn(r,S(f+it/o),T+d+.928),ct=P>T+1.1&&hn(it)<u*.171;let ft=0;for(const[H,Y]of V)ft+=GA(0,Sn(et,Y)-GA(Z,H));if(P<mt&&!ct&&ft>(et-Z)*.613){z.push([Z,et]);const H=l(-.028,.053);U.push({center:it,lo:P,side:H,width:et-Z,row:w})}O=!1,Z=et}if(V=z,!z.length)break}const j=[];for(const w of U){const{center:Z,lo:O,side:P,width:z,row:et}=w,it=!U.some(H=>H.row===et+1&&hn(H.center-Z)<H.width*.53),mt=it&&l()<.22?n.moss:hn(Z)>u*.32||l()<.632?n.shell:n.dark,ct=it?l(.269,.495):.392,ft=z*(it?l(.91,1.079):1.026);if(Qe(mt,q,Z,O-.024,-.366+P,ft,ct,.856,l(.52,.817),l,it?.331:.11),!!it){j.push({center:Z,lo:O+ct-.047,width:z});for(let H=0;H<3;H++){const Y=l(.08,.46);Qe(l()<.48?n.moss:n.dark,q,Z+l(-.226,.226)*z,O+ct-.091,l(-.53,-.22),z*Y,l(.071,.274),l(.15,.413),.781,l,.36)}}}if(j.length&&l()<.78){const{center:w,lo:Z,width:O}=j[Math.floor(l(0,j.length))],P=Sn(Z-.36,l(1.37,5.66));P>.32&&Zn(n,t,f+w/o,Z-.026,P,O*1.34,.247,l,!0)}if(j.length&&l()<.32&&T>3.71){const{center:w,lo:Z,width:O}=j[0],P={x:A,z:s,r:o-.86},z=Sn(Z-.42,l(1.6,4.71));Zn(n,P,f+w/o,Z-.14,z,O,.043,l,!1)}}for(let m=0;m<p;m++){const f=Sn(J[m],J[(m+1)%p])-.35;f>3.3&&i(n,t,c+(m+.5)*h,f,f>10&&m%3===0)}ZR(n,t,l)}const{sin:si,cos:vA,hypot:LR,min:Td,max:gd}=Math;function qs(n,t,e,i,A,s,r,o,c=[1,1],p=13){const a=(i*i+A*A)/(2*i),l=Math.acos((a-i)/a);for(const u of[-1,1]){const h=(d,E,S)=>t(u*(i-a+(a+E)*vA(d)),e+(a+E)*si(d),u*S),k=Math.round(p*c[u===1?1:0]);for(let d=0;d<k;d++){const E=d%4===0?n.dark:n.trim,S=l*d/p,y=l*(d+.985)/p,J=s*o(.98,1.044),m=r*o(.488,.527),f=o(.62,.932),I=j=>[h(S,0,j),h(S,J,j),h(y,J,j),h(y,0,j)],[x,g,R,T]=I(m),[q,b,V,U]=I(-m);E.face(x,g,R,T,f),E.face(U,V,b,q,f*.78),E.face(q,b,g,x,f*.51),E.face(g,b,V,R,f*.77),E.face(x,T,U,q,f*.67),E.face(T,R,V,U,f*.81);for(const j of[-1,1])lt(n.trim,h(S,J*.114,j*m),h(y,J*.114,j*m),J*.146,J*.148,.773,7),d%11!==8&&lt(n.gold,h(S,J*.638,j*m),h(y,J*.638,j*m),J*.046,J*.05,.584,5);if(d===k-1&&k<p){const[j,w,Z]=h(y,J*.55,0);Qe(n.moss,Lt(j,Z),0,w-.24,0,J*.88,J*.73,r,.683,o,.291)}}}c[0]===1&&c[1]===1&&N(n.trim,t,0,e+A-.098,0,s*.86,s*1.371,r*1.24,.82,1.61)}function bs(n,t,e,i,A,s,r=!1){const[o,,c]=t(0,0,0),p=e+i,a=p-.86*A,l=(u,h,k)=>At(u,o,c,h,12,k);N(n.dark,t,0,e,0,2.63*A,A*.416,2.63*A,.79),l(n.trim,[[e+A*.36,A*1.39],[e+A*.711,A*1.27],[e+A*.851,A],[e+1.07*A,A],[e+1.28*A,.88*A]],.911),l(n.dark,[[e+A,A*.74],[a,A*.64],[a,0]],.798);for(let u=0;u<8;u++){const h=tt*u/8,k=t(A*.649*si(h),0,A*.649*vA(h));At(u%2?n.trim:n.shell,k[0],k[2],[[e+A,A*.295],[e+1.41*A,A*.241],[a,A*.215],[a+.06,0]],8,s(.65,.941))}if(!r)l(n.trim,[[a-.14*A,A*.89],[a,A*.944],[a+.24*A,A*1.154],[a+.46*A,A*1.29],[a+.62*A,A*1.21]],.87),l(n.gold,[[a+.215*A,A*1.172],[a+.33*A,A*1.245]],.804),N(n.trim,t,0,p-.31*A,0,A*2.65,.31*A,A*2.65,.91);else for(let u=0;u<9;u++){const h=u*2.4;Qe(u%4?n.trim:n.moss,t,si(h)*A*.47,a-.23,vA(h)*A*.47,A*.726,A*s(.85,1.86),A*.84,.74,s,.36)}for(const u of[.21,.735]){const h=e+i*u;h<e+1.6*A||h>a-.23||(l(n.trim,[[h-.108,A*.836],[h,A*.992],[h+.122,A*.994],[h+.186,A*.875]],.751),l(n.gold,[[h+.033,A*1.004],[h+.098,A*1.004]],.68))}}function No(n,t,e,i,A=!1){const s=(r,o,c,p,a,l,u=24)=>{const h=k=>t(r+c*si(tt*k/u),e+o+c*vA(tt*k/u),a);for(let k=0;k<u;k++)(!A||k/u<.124||k/u>.342)&&lt(l,h(k),h(k+1),p,p,.823,6)};s(0,0,i,i*.119,0,n.trim,32),s(0,0,i*.879,i*.041,.101,n.gold,32);for(let r=0;r<6;r++){const o=tt*r/6;A&&r===1||s(i*.557*si(o),i*.557*vA(o),i*.291,i*.051,.028,n.trim,12)}s(0,0,i*.253,i*.071,.063,n.gold,16)}function Po(n,t,e,i,A){const s=(l,u)=>t[l].map((h,k)=>{const d=t[gd(0,l-1)][k],E=t[l+1][k],S=t[Td(l+2,t.length-1)][k];return h+.5*u*(E-d+u*(2*d-5*h+4*E-S+u*(3*h-d-3*E+S)))}),r=[t[0]],o=e>.58?15:8;for(let l=0;l<t.length-1;l++)for(let u=1;u<=8;u++)r.push(s(l,u/8));let c=[.71,.14,.53],p,a=0;for(let l=0;l<r.length;l++){const u=r[l],h=l/(r.length-1),k=e*(.049+.951*(1-h)**.88)*(.955+.079*si(i+h*18)),d=nn(ni(r[Td(r.length-1,l+1)],r[gd(l-1,0)])),E=nn(lA(d,c));c=nn(lA(E,d));const S=p,y=a;l>0&&(a+=LR(...ni(u,r[l-1]))*.63),p=[];for(let J=0;J<=o;J++){const m=tt*J/o,f=m+si(h*8.1+i)*.31,I=Ye(en(c,vA(f)),en(E,si(f))),x=.92+.116*si(4*m+i+h*5)+.082*si(3*m+h*8.8),g=.76*I[1]+.173*si(m*3+h*21.4+i)+.131*vA(h*43+i);if(p.push({x:Ye(u,en(I,k*x)),n:I,c:[.951,.871+.421*g,.792]}),!l||!J)continue;const R=S[J-1],T=S[J],q=p[J],b=p[J-1],V=e*4.8/o,U=V*(J-1),j=V*J,w=[U,y,j,y,j,a,U,a];n.rootwood.face(R.x,T.x,q.x,b.x,1,w,[R.n,T.n,q.n,b.n],[R.c,T.c,q.c,b.c])}if(l>8&&l%8===3){const[J,m,f]=u;lt(n.bark,u,[J+A(-.27,.28),m-.67,f+.287],k*.274,.021,.614,5)}}}function Vs(n,t,e,i,A,s,r,o){const[c,,p]=t(e,0,A),[a,,l]=t(e,0,A+1),u=Math.atan2(a-c,l-p);Zn(n,{x:c-9*si(u),z:p-9*vA(u),r:9},u,i,s,r,.021,o,!0)}const{sin:Bi,cos:HA,abs:uu,min:hu,max:Su,PI:du}=Math,Wr=(n,t)=>Lt(t*Bi(n),t*HA(n),n),BR=(n,t,e)=>{const{y:i,r:A,a:s,b:r,lip:o,tier:c}=t,p=Math.sign(r-s),a=Wr(r,0),l=Wr(s,A),u=Math.ceil(uu(r-s)*A/.98),h=s+p*(c===2?.35:1.65)/A,k=r-p*.65/A;for(let S=0;S<u;S++){const y=h+(k-h)*S/u,J=h+(k-h)*(S+.992)/u;for(const m of[-1,1]){const f=A+.827*m,I=i+e(.248,.298);At(S%19===3?n.moss:n.trim,0,0,[[i-.09,f+.14],[I-.058,f+.14],[I,f+.096],[I,f-.094],[I-.035,f-.14],[i-.04,f-.14]],2,e(.58,.931),hu(y,J),Su(y,J))}uu(S-Math.floor(u*.47))<=1&&At(n.terrace,0,0,[[i+.249,A+1.06],[i+.348,A+1.06],[i+.348,A-1.06],[i+.237,A-1.06]],4,.934,hu(y,J),Su(y,J))}if(c===2){const S=Wr(s,A),y=(J,m,f)=>S(p*f,m,-p*J);N(n.dark,y,0,i-.15,-.286,2.341,2.096,.61,.734),N(n.trim,y,0,i+1.89,-.281,2.411,.23,.84,.814),qs(n,y,i+1.17,.67,1.09,.262,.592,e);for(const J of[-1,1])N(n.trim,y,J*.852,i-.05,0,.384,1.294,.72,.861),N(n.trim,y,J*.866,i+1.156,0,.463,.157,.82,1.156);for(let J=0;J<12;J++){const m=J*du/6;lt(n.brass,y(.266*Bi(m),i+1.251+.266*HA(m),.082),y(.303*Bi(m),i+1.251+.303*HA(m),.143),.074,.021,.82,6)}N(n.dark,y,0,i+.365,.207,1.42,.538,.66,.538),N(n.iron,y,0,i+.198,.562,1.27,.286,.159,.438)}else{const S=p*du/2,[y,,J]=l(0,0,0);for(let m=0;m<18;m++){const f=s+S+.41+(tt-.82)*m/18,I=f+(tt-.82)*.0549;At(m%7===1?n.moss:n.trim,y,J,[[i-.09,2.041],[i+.365,2.02],[i+.426,1.94],[i+.426,1.696],[i+.32,1.63],[i-.09,1.63]],4,e(.593,.864),f,I)}}At(n.dark,0,0,[[i+.052,A+.725],[i+.052,A-.725]],64,.436,hu(s,r),Su(s,r)),N(n.dark,a,0,i-.36,A+(o-A)*.5,2.29,.396,o-A+.11,.667),N(n.trim,a,0,i-.11,A-.836,1.951,.398,.298,.762),N(n.trim,a,p*.822,i-.077,A-.26,.334,.358,1.119,.738);const d=o-A-.648,E=Math.ceil(d/.871);for(const S of[-1,1]){for(let J=0;J<E;J++)N(n.trim,a,S*.843,i-.172,A+.648+(J+.5)*d/E,.292,e(.447,.503),d/E-.013,e(.6,.936));const y=c===2?88:115;N(n.dark,a,S*1.289,i-.15,y,.614,1.359,2.265,.771),N(n.trim,a,S*1.289,i+1.151,y,.721,.181,2.39,.881),N(n.trim,a,S*.858,i-1.07,o-1.99,.676,.759,3.98,.864),lt(n.dark,a(S*.848,i-4.85,y),a(S*.848,i-.847,o-.436),.62,.432,.811,8),N(n.dark,a,S*.878,i-.513,o-.352,.601,1.138,.75,.896),N(n.trim,a,S*.878,i+.59,o-.381,.642,.184,.84,.904),N(n.brass,a,S*.878,i-.193,o-.344,.628,.132,.795,.814)}},vR=`
attribute float cascade;
uniform float seconds;
varying vec2 lane;
varying float fall;
varying vec3 wp;
void main(){
  wp=position;lane=uv;fall=cascade;
  float a=uv.y-seconds;
  float wave=sin(a*11.7+uv.x*4.1)+.52*sin(a*21.35-uv.x*6.24);
  wp.y+=wave*.012;
  wp.xz+=vec2(.072,.054)*smoothstep(.0,.85,fall)*wave;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,HR=`
#include <packing>
uniform float seconds;
uniform sampler2D ripple,shadowAtlas;
uniform mat4 sunMatrix;
uniform vec3 sun;
varying vec2 lane;
varying float fall;
varying vec3 wp;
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
  gl_FragColor=vec4(col,1.);
}`;function YR(n,t){t.flush();const e=new un,i=ce(181041);e.name="The spring courts • two descending races";for(const S of Object.values(t))S.parent&&(S.parent=e);n.scene.add(e);const A=[],s=[],r=[],o=[],c=[],p=[];function a(S,y,J=12){for(let m=0;m<=S;m++)for(let f=0;f<=J;f++){const I=o.length,[x,g,R=0]=y(m/S,f/J*2-1);s.push(...x),r.push(f/J*2-1,g),o.push(R),m&&f&&A.push(I-J-2,I-1,I,I,I-J-1,I-J-2)}}for(const S of KA){BR(t,S,i);const{a:y,b:J,r:m,y:f,tier:I,level:x,target:g,lip:R}=S,T=Wr(J,0),q=Wr(y,m),b=uu(J-y)*m/1.623,V=f+.164;a(74,(O,P)=>[Wr(y+(J-y)*O,m)(0,V,.722*P),O*b]),I===1?a(32,(O,P)=>[q(1.739*(P+1)*.5*Bi(O*tt),V+.021,1.739*(P+1)*.5*HA(O*tt)),P*.741+.058*Bi(O*tt)]):a(7,(O,P)=>[q(Math.sign(J-y)*(.61+O*.295),V+.234*(1-O*O),P*.551),O*.216,.36]);const U=ks,j=Math.sqrt(2*(V-x)/U),w=(g-R)/j,Z=(R-m+.7)/w;a(26,(O,P)=>[T(P*(.722-.119*O*O),V+.006,m-.7+O*(R-m+.7)),b+O*Z]),a(61,(O,P)=>{const z=O*j,et=.606-.158*O+.241*O**4,it=V+.006-.5*U*z*z-.087*O;return[T(et*P,it,R+w*z+.108*P*P*O),b+Z+z,O]});for(const O of[-1,1])for(let P=0;P<6;P++){const z=i(.16,.68),et=i(-.149,.178),it=i(.412,.571),mt=i(0,.27),ct=i(.009,.032);a(32,(ft,H)=>{const Y=j*ft,at=O*(it+ft*ft*z+ct*H)+.039*Bi(ft*11+P);return[T(at,V-U*.5*Y*Y,R+w*Y+et*ft*2.63),b+Z+Y+mt,ft]},1)}for(let O=0;O<474;O++){const P=i(0,tt),z=i(.09,.762);c.push(...T(Bi(P)*z,x-.02,g+z*HA(P))),p.push(Bi(P)*i(.17,1.83),i(.527,2.28),HA(P)*i(.17,1.87),i())}}t.flush();function l(S,y){S.name=y,S.userData.noBake=!0,e.add(S)}for(const{x:S,z:y,h:J,w:m}of n.ponds||[]){const f=Lt(S,y);a(53,(I,x)=>[f(.5*m*(1+x)*Bi(I*tt),J,.5*m*(1+x)*HA(I*tt)),x*.96+.054*HA(I*6*tt)],10);for(let I=0;I<6;I++){const x=tt*(I+.5)/6,g=Lt(S,y,x),R=.666,T=(R+Math.sqrt(R*R+2*ks*.572))/ks;a(19,(q,b)=>{const V=q*T;return[g(b*(.018+.009*Bi(q*du)),J+.572+R*V-.5*ks*V**2,.227+(m*.78-.227)*q),V,.67]},3);for(let q=0;q<12;q++)c.push(...g(i(-.022,.022),J-.016,m*.78+i(-.026,.026))),p.push(i(-.226,.226),i(.269,.724),i(-.226,.226),i())}}const u=new ye;u.setAttribute("position",new $t(s,3)),u.setAttribute("uv",new $t(r,2)),u.setAttribute("cascade",new $t(o,1)),u.setIndex(A);const h=new Ue({side:Se,vertexShader:vR,fragmentShader:HR,uniforms:{sun:{value:n.sun||new Q(0,1,0)},seconds:n.time,ripple:{value:t.terrace.material.normalMap},sunMatrix:{value:n.light?.shadow.matrix||new re},shadowAtlas:{value:null}}}),k=new fe(u,h);k.onBeforeRender=()=>h.uniforms.shadowAtlas.value=n.light?.shadow.map?.texture||null,l(k,"Terrace flumes • gravity-driven flow");const d=new ye;d.setAttribute("position",new $t(c,3)),d.setAttribute("launch",new $t(p,4));const E=new Ue({transparent:!0,depthWrite:!1,uniforms:{seconds:n.time},vertexShader:`
      attribute vec4 launch;
      uniform float seconds;
      varying float opacity;
      void main(){
        float duration=2.*launch.y/${ks.toFixed(5)};
        float f=fract(launch.w+seconds/duration);
        float age=duration*f;
        vec3 p=position+launch.xyz*age;
        p.y-=${(.5*ks).toFixed(5)}*age*age;
        opacity=.55*(1.-f*f);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(147./max(1.,-v.z),1.,18.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying float opacity;
      void main(){
        gl_FragColor=vec4(.857,1.043,1.22,opacity*(1.-smoothstep(.07,.5,length(gl_PointCoord-.5))));
      }`});l(new co(d,E),"Spray • outflow and cistern")}const{sin:El,cos:Jl,PI:FR}=Math;function DR(n){const t=ce(848462),e=Lt(0,23.73,-.074),i=e(0,0,0),A=[1.87,1.85,1.69];n.trim.wash=A,n.dark.wash=[1.47,1.56,1.63],At(n.dark,i[0],i[2],[[-3.3,5.157],[-.67,4.852],[-.164,4.661],[.124,4.66],[.156,4.39],[.38,4.39],[.38,0]],36,.744);for(let r=0;r<9;r++){const o=.36-r*.187,c=3.22+r*.381;for(const p of[-2,-1,0,1,2])r>1&&p===2||r>=4&&p===-2||N(n.trim,e,p*1.104,o-.9,c,1.091,.911,.498,t(.598,.946))}At(n.trim,i[0],i[2],[[.131,4.667],[.19,4.667],[.257,4.421],[.35,4.421],[.409,4.287],[.409,3.638]],56,1.05),At(n.gold,i[0],i[2],[[.263,4.439],[.312,4.439]],64,.86),N(n.dark,e,0,.36,.04,3.07,.26,2.18,.821),N(n.trim,e,0,.597,.035,2.48,.233,1.84,.774),N(n.dark,e,0,.784,.14,1.798,.423,1.294,.721),N(n.trim,e,0,1.191,.14,1.914,.149,1.41,.918),N(n.trim,e,0,1.25,-.439,1.911,2.24,.379,.954,.833),N(n.dark,e,0,1.33,-.187,1.436,1.982,.17,.827,.847),N(n.gold,e,0,1.34,-.074,1.257,.079,.13,.71),qs(n,le(e,0,-.417),3.28,.658,1.066,.235,.399,t);for(let r=0;r<13;r++){const o=r*FR/12;lt(n.gold,e(.571*Jl(o),2.434+.57*El(o),-.054),e(.717*Jl(o),2.434+1.15*El(o),-.077),.036,.016,.94,6)}for(const r of[-1,1])N(n.trim,e,r*.937,.815,.254,.274,.994,1.23,.863),N(n.gold,e,r*.937,1.81,.254,.297,.064,1.235,.711),bs(n,le(e,r*.824,-.419),.82,r>0?2.858:3.084,.174,t,r>0);No(n,le(e,0,-.01),2.434,.519),N(n.aether,e,0,2.36,.143,.136,.156,.118,.858);const s=le(e,0,.465);for(const r of[-1,1]){bs(n,le(s,r*3.144,0),-2.81,8.59,.692,t);for(let c=0;c<4;c++){const p=r*(4.36+1.183*c);Qe(c%3?n.trim:n.moss,s,p,-2.87,.068,1.344,t(2.89,3.57),2.076,.745,t,.171)}const o=le(s,r*5.651,0);qs(n,o,4.536,2.503,3.096,.449,1.056,t,r<0?[.377,.742]:[.557,.178]),bs(n,le(s,r*8.16,0),-2.76,r<0?7.31:7.296,.568,t),bs(n,le(e,r*5.52,3.32),-3.15,r<0?5.93:4.163,.527,t,!0);for(let c=0;c<3;c++){const p=le(e,r*(9.84+c*2.531),-1.5-c*2.137);bs(n,p,-2.67,t(4.11,8.211),.587,t,!0)}Vs(n,s,r*3.16,5.814,.866,t(2.278,4.248),1.613,t),Vs(n,s,r*8.164,4.566,.691,t(1.39,3.35),1.21,t)}qs(n,s,5.781,3.138,4.215,.628,1.46,t),No(n,le(s,0,.085),8.47,1.209,!0);for(const r of[-1,1]){lt(n.trim,s(r*2.928,6.23,0),s(r*.924,7.71,.036),.163,.102,.833,9);const o=s(r*3.124,0,0);At(n.trim,o[0],o[2],[[5.776,.773],[6.374,.532],[6.453,.658],[6.644,.442],[7.314,.432],[7.49,.518],[8.93,.017]],8,.736),At(n.gold,o[0],o[2],[[7.4,.535],[7.5,.537],[7.68,.412]],8,.831)}Vs(n,s,-1.404,9.637,.814,2.844,1.24,t);for(const r of[-1,1]){const o=r*3.14;Po(n,[[r*2.7,9,4],e(r*5.46,6.871+r*.947,-8.05),e(o-.344,4.11,-3.56),e(o-r*.861,2.81+r*.533,.217),e(o-r*.51,1.873+r*.527,1.44),e(o+r*.931,.713,1.884),e(r*5.093,.282-r*.417,3.78),e(r*6.04,-.679,5.71)],1.074,r*8,t),Po(n,[[r,6,6],e(r*1.29,1.71,-4.41),e(r*1.187,1.086,.521),e(r*1.484,.611,2.18),e(r*.96+.387,.443,3.36),e(r*1.712+.686,-.376,5.66)],.589,r*2,t),Po(n,[[r*3,6.6,6],e(r*8.54,3.962,-6.45),e(r*7.414,2.252,-1.76),e(r*7.626,1.15,1.26),e(r*9.443,-.115,1.532),e(r*10.82,-.732,3.581)],1.176,r,t);for(let c=0;c<3;c++){const p=[e(o,5.214,-.264)];for(let a=0;a<=14;a++){const l=a*.549+c*1.624;p.push(e(o+.717*Jl(l),5.426-.338*a,.434+.746*El(l)))}p.push(e(o+r*(1+c*.334),.46,2.51+c*.267),e(o+r*2,-.521,3.541+c*.267)),Po(n,p,.207-c*.034,c*3.43,t)}}for(const r of[1.48,2.97,4.62,5.21]){const o=Lt(20.82*El(r),20.82*Jl(r),r);for(const c of[-1,1])bs(n,le(o,c*3.611,0),-3.19,7.84,.611,t),Vs(n,o,c*3.61,4.62,.733,2.922,1.2,t);qs(n,o,4.65,3.61,4.5,.53,1.38,t,r===2.97?[1,1]:[.36,.63]),r===2.97&&No(n,o,7.38,1.275),Po(n,[o(0,5.6,-16.3),o(-2,3.333,-6.6),o(-4.43,2.43,-.56),o(-3.251,1.33,.841),o(-1.231,-.514,2.911)],.873,r,t);for(let c=0;c<44;c++)Qe(c%3?n.dark:n.moss,o,t(-5.37,5.37),-2.62,t(-1.82,1.31),t(.42,1.286),t(2.06,3.24),1.164,.732,t,.279)}for(let r=0;r<174;r++){const o=t(2.42,10.66)*(r%2?1:-1),c=t(-.876,4.99);Qe(r%4?n.dark:n.moss,e,o,-2.69,c,t(.429,1.333),t(2.195,3.516),t(.732,1.831),t(.51,.932),t,.236)}n.trim.wash=n.dark.wash=null,n.flush()}const{cos:Dn,sin:En,abs:ku,PI:Lo}=Math;function zR(n,t){for(let i=0;i<728;i++){const A=(i+.5)*tt/728,s=Lt(0,0,A),r=ms(A),o=il(A),c=tt/728,p=ku(Zi(A,-.65))*134<3.55;if(!p){N(n.dark,s,0,31.94,(r+124.1)/2,r*c+.065,.73,r-124.1,.91);for(let a=0;a<3;a++)N(n.terrace,s,0,32.23+.27*a,(r+123.7+.63*a)/2,r*c+.04,.277,r-123.69-.63*a,t(.62,1.02));N(n.dark,s,0,31.76,r-.25,r*c+.048,.98,.56,.94),N(n.trim,s,0,32.87,r-.19,r*c-.019,.242,.63,t(.59,.91)),N(n.moss,s,0,32.76,r-.05,r*c,.125,.216,t(.42,.91)),N(n.dark,s,0,31.9,(o+141.9)/2,142*c+.03,1.12,141.9-o,.81),N(n.terrace,s,0,32.97,(o+141.6)/2,142*c-.01,.1,141.6-o,.92)}if(i%23===4&&!p&&Rr(A)>5.2){const a=s(0,0,r-.33);N(n.dark,s,0,33.02,r-.33,.72,.36,.75,.94,.87),N(n.trim,s,0,33.38,r-.33,.53,.9,.53,.83,.78),At(n.brass,a[0],a[2],[[34.16,.32],[34.34,.33],[34.43,.22]],8,.76),cA(n,a[0],34.4,a[2],1.13,A)}}for(const i of To){const A=Lt(0,0,i);for(let s=0;s<34;s++){const r=126.7+s*.432,o=r+.432,c=xr(r),p=xr(o),a=(l,u,h)=>A(l,u+c+(p-c)*(h-r)/.432,h);N(n.dark,a,0,-.63,r+.216,4.7,.49,.445,t(.71,1.06)),N(n.terrace,a,0,-.157,r+.216,5,.161,.427,t(.76,1.15));for(const l of[-1,1])if(N(n.trim,a,l*2.34,-.45,r+.216,.44,.64,.413,t(.77,1.05)),N(n.trim,a,l*2.35,.312,r+.216,.259,.087,.435,.92),N(n.brass,a,l*2.35,.399,r+.216,.146,.017,.435),N(n.trim,a,l*2.35,.013,r+.216,.151,.317,.145,.99,.76),s===1||s===32){N(n.shell,a,l*2.35,.08,r+.216,.54,1.18,.56,.8),N(n.trim,a,l*2.35,1.26,r+.216,.64,.13,.66,.85);const u=a(l*2.35,1.39,r+.216);cA(n,u[0],u[1],u[2],1.18,i)}}for(const s of[127.75,140.1]){N(n.dark,A,0,31.73,s,4.72,1.48,1.21,.77);for(const r of[-1,1])N(n.trim,A,r*2.2,31.91,s,.74,1.47,1.3,.69,.83)}}}function XR(n,t){const e=xe(16771013),i=xe(15307399);for(let A=0;A<302;A++){const s=t(0,tt);if(Rr(s)<3.1||ku(Zi(s,-.65))<.055||Ir.some(a=>ku(Zi(s,a))<.036))continue;const r=t()<.41?1:-1,o=Lt(0,0,s),c=r===1?ms(s):il(s),p=t()<.68;for(let a=0;a<(p?23:10);a++){const l=t(-1.42,1.42),u=c+r*t(.06,p?.61:1.72),h=xe([5865778,8557371,3568710,5737305][a%4]);if(p){const k=t(.32,1.12),d=t(.008,.031),E=t(-.39,.39),S=r*t(.06,.49),y=t(0,Lo),J=(m,f)=>{const I=f*d*(1-m*m*.96);return o(l+E*m*m+Dn(y)*I,32.59+k*(m-.11*m*m*m),u+S*m*m+En(y)*I)};for(let m=0;m<5;m++){const f=m/5,I=f+.2;n.foliage.face(J(f,-1),J(f,1),J(I,1),J(I,-1),h.map(x=>x*(.43+.51*I)),[0,f*.21,1,f*.21,1,I*.21,0,I*.21])}a%6===0&&(lt(n.moss,o(l,32.61,u),o(l+.07,32.77+k,u),.012,.009,.62,5),lt(n.bark,o(l+.07,32.75+k,u),o(l+.084,32.94+k,u),.023,.016,.74,7))}else{const k=t(.085,.238),d=go+.024+a*.002,E=o(l,d,u),S=y=>o(l+k*Dn(y),d+.014*En(3*y),u+k*En(y));for(let y=0;y<11;y++)n.foliage.tri(E,S(y*.54),S((y+1)*.54),h,null,null,[0,.44,1,.41,.5,.56]);if(a%7===0)for(let y=0;y<10;y++){const J=y*2.4,m=.115-.003*y,f=o(l,d+.02,u),I=o(l+m*Dn(J),d+.06+.012*y,u+m*En(J)),x=g=>o(l+.61*m*Dn(J+g*.54),d+.025+.009*y,u+.61*m*En(J+g*.54));n.foliage.face(f,x(-1),I,x(1),y<5?i:e,[0,0,0,.42,1,.84,1,.35])}}}}}function _R(n,t,e,i){const A=Lt(0,0,e);N(t.dark,A,0,51.28,117.74,7.92,1.72,11.91,.78);for(let d=0;d<7;d++){const E=4.85+d*.96;N(t.dark,A,0,46.02+.79*d,112.26+E*.5,6.4+.29*d,.83,E,.81,1.016,.42,1.09),N(t.trim,A,0,46.64+.79*d,112.55+E*.5,6.54+.29*d,.17,E+.29,.61)}for(const d of[-1,1]){for(let E=0;E<11;E++){const S=E*Lo/21,y=(J,m,f)=>A(J,44.66-m*En(S)-f*Dn(S),123.44+m*Dn(S)-f*En(S));N(t.trim,y,d*3.29,-7.15,0,1.42,1.25,1.22,.68)}N(t.dark,A,d*3.26,44.62,115.47,1.55,6.42,2.52,.81),N(t.trim,A,d*3.26,44.26,115.65,1.84,.67,2.93,.82),N(t.dark,A,d*3.36,53.32,115.29,1.16,4.02,2.92,.76)}N(t.iron,A,0,53.31,115.12,6.11,3.72,2.42,.33);for(let d=-6;d<=6;d++)N(t.brass,A,d*.468,53.62,116.44,.086,2.88,.13,.71);N(t.trim,A,0,56.58,115.24,7.91,.78,3.77,.94),N(t.brass,A,0,56.44,115.48,8.12,.22,3.23,.87),N(t.trim,A,0,52.32,120,9.12,.73,8.6,.92),N(t.dark,A,0,53.05,120,6.3,.6,8.6,.78);for(const d of[-1,1]){N(t.trim,A,d*3.4,53.02,120,.69,1.56,8.53,.95),N(t.brass,A,d*3.4,54.55,120,.82,.12,8.68,.9),N(t.trim,A,d*3.4,54.36,123.66,.98,.9,1.11,.8,.71);const E=A(d*3.4,55.24,123.66);cA(t,E[0],E[1],E[2],1.6,e);for(let S=0;S<13;S++){const y=i(.69,4.25);lt(t.moss,A(d*3.82,54.18,117+S*.49),A(d*3.97,54.18-y,117+S*.49),.18,.028,i(.66,1.1),6)}}const s=[],r=[],o=[];for(let d=0;d<4;d++)for(let E=-32;E<=104;E++)for(let S=0;S<=78;S++){const y=E<0?E/34:E/104,J=(S-39)/39,m=s.length/3,f=2.17*y,I=Math.max(y,0),x=2.98-.38*En(I*Lo)+(.27+d*.23)*I;s.push(...A(J*x,53.94-4.905*Math.max(0,f)**2-d*.11,124.26+4.52*f-d*.16)),r.push(J,y+d*3),E<104&&S<78&&o.push(m,m+79,m+1,m+1,m+79,m+80)}const c=new ye;c.setIndex(o),c.setAttribute("position",new $t(s,3)),c.setAttribute("uv",new $t(r,2));const p=new Ue({transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,uniforms:{clock:n.time},vertexShader:`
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
        p.y+=(.063+.17*t)*wind;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 q;
      uniform float clock;
      float hash(vec2 p){
        vec3 v=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
        v+=dot(v,v.yzx+19.19);
        return fract((v.x+v.y)*v.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float t=mod(q.y+1.,3.)-1.,l=floor((q.y+1.)/3.);
        float a=smoothstep(-.1,.85,t);
        float v=(q.y-clock*.461)*17.;
        vec2 p=vec2(q.x*15.+.64*noise(vec2(q.x*8.,v*.5)),v);
        float n=noise(p)*.42+noise(p*vec2(2.53,1.72))*.31+noise(p*vec2(6.14,4.53))*.18+noise(p*vec2(13.22,7.13))*.09;
        float streak=noise(vec2(q.x*21.+.33*noise(p*.32),v*.22));
        float foam=smoothstep(.28,.78,n+.22*(streak-.54)+.07*a-.25*(1.-smoothstep(-.15,.21,t)));
        float rim=1.-smoothstep(.71+.14*n,1.,abs(q.x)+.07*(1.-foam));
        float cover=(.36+.39*foam+.13*a)*rim*mix(1.,smoothstep(.28,.67,n+.05),a*.81);
        cover*=l>0.?(.44+.16*a)*smoothstep(-.04,.17,t):1.;
        cover*=mix(1.,smoothstep(.27,.71,streak+.19*foam),.95*a);
        cover*=1.-.24*a;
        vec3 c=mix(vec3(.043,.18,.213),vec3(.75,.91,1.06),foam*foam);
        gl_FragColor=vec4(c*(.64+.56*noise(p*4.92)),cover);
      }`}),a=new fe(c,p);a.name="Spillway • falling water",a.renderOrder=3,n.scene.add(a),nx(n,e,i);const l=[];for(let d=0;d<3200;d++)l.push(i(-2.78,2.78),i(0,1),i(-1,1));const u=new ye;u.setAttribute("position",new $t(l,3));const h=new Ue({depthWrite:!1,transparent:!0,uniforms:{clock:n.time},vertexShader:`
      uniform float clock;
      varying float alpha;
      void main(){
        float life=fract(position.y+clock*(.74+.19*position.z));
        vec3 p=vec3(position.x+life*position.z,32.69+life*(1.-life)*(3.9+3.1*position.z),133.48+life*(2.3*position.z+.64)+sin(position.x*27.)*.76);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((84.+186.*life)/(-mv.z),1.,58.);
        alpha=.37*(1.-life)*(1.-.67*position.z*position.z);
      }`,fragmentShader:`
      varying float alpha;
      void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.78,.92,1.,alpha*(1.-smoothstep(.0,.5,d)));}
    `}),k=new co(u,h);k.rotation.y=e,k.frustumCulled=!1,k.renderOrder=4,n.scene.add(k)}function $R(n,t,e,i){const A=ce(42231);function s(r,o=0){t.flush();const c=new un;c.name=r,c.position.y=o,n.scene.add(c);for(const p of Object.values(t))p.parent&&(p.parent=c)}s("River walk • bridges, lilies and spillways"),zR(t,A),XR(t,A),LS.forEach((r,o)=>{ex(t,r,o,A);const c=ce(1524+53*o);for(let p=0;p<4;p++){const a={x:143.5*En(r),z:143.5*Dn(r),r:6.76};Zn(t,a,r+p*1.31,35.97,c(2.1,5.3),c(.69,1.43),.52,c,!1),o!==1&&o!==3&&Zn(t,{...a,r:6.34},r+p*1.56,o===4?45.96:43.87,2.75,1.64,.367,c,!1)}n.porches.push({x:143.5*En(r),z:143.5*Dn(r),datum:36.14,a:r,index:o})});for(const r of Ir)_R(n,t,r,A);s("Houses of the water keepers",58);for(const[r,o]of ys.entries()){o.damage=xd(1,r);const c={...o,hero:!1,satellite:!0,color:A(.94,1.22),bays:Math.max(7,Math.round(tt*o.r/3.84))};e(t,c,A)}s("The broken circuit"),tx(t,A,e,i),t.flush()}function tx(n,t,e,i){for(const[A,s,r,o,c]of[[-2.13,179,10,.123,20.5],[1.58,165,7,.116,12.8]]){const p=2*s*En(o/2),a=s*Dn(o/2);for(let l=0;l<=r;l++){const u=A+o*l,h=Lt(0,0,u),k=l===0||l===r,d=h(0,0,s),E=c-t(28,37),S=(l===3||l===7)&&!k,y=k?t(4,12):t(.92,3.9),J=S?c+.18:c+y,m=d[0],f=d[2];if(At(n.dark,m,f,[[E-6,.04],[E-3,1],[E,2.11],[E+.38,2.91],[E+1.06,2.91],[E+1.35,2.53],[c-.85,2.95],[c+.18,3.31],[J,2.6],[J+.55,0]],16,.97),At(n.trim,m,f,[[c-1,2.92],[c-.61,3.6],[c,3.64],[c+.21,3.1]],24,.83),S||At(n.moss,m,f,[[J-.35,2.58],[J+.18,2.84],[J+.7,2.15],[J+1.07,0]],16,1.14),l>0&&l<r&&(l%3===1||l===r-1)){const I=s-140;for(const g of[-1,1])lt(n.dark,h(g*1.5,-3,134),h(g*1.45,E+7,s),1.96,1.22,.83,9),lt(n.trim,h(g*1.45,-1,136),h(g*1.4,c-1.91,s),1.49,.84,.71,8),lt(n.brass,h(g*1.5,c-3,141),h(g*1.36,E+6,s),.52,.26,.58,7);i(n,(g,R,T)=>h(-T,R+E+8,140+I/2+g),I,0,4.6,I*.78,c-E-8,!1)}if(S){At(n.dark,m,f,[[c-7,2.9],[c-4,4.5],[c-2,5.2],[c-.59,6.38],[c+.15,6.47],[c+.15,0]],24,.74);const x=Object.values(n).filter(T=>T.parent);n.flush();const g=x[0].parent,R=new un;R.position.y=c,g.add(R);for(const T of x)T.parent=R;e(n,{x:m,z:f,r:5.7,H:l===3?14.4:18.7,bays:9,hero:!1,rot:u,dome:2,satellite:!0,color:.88,damage:l===7?{tier:0,angle:u+.76,remote:!0,seed:3942,survival:.33,copper:!1}:null},t),n.flush();for(const T of x)T.parent=g}if(l<r){const I=Lt(0,0,u+o/2),x=(g,R,T)=>I(g,R+c-24-(S||l+1<r&&(l===2||l===6)?.42:0),T+a);i(n,x,p+.05,0,3.67,p-4.45,24,!1),N(n.moss,x,0,24.12,1.93,p,.62,1.22,1.21,.96);for(let g=0;g<32;g++){const R=t(-p/2,p/2),T=t(.25,6.3);lt(n.moss,x(R,24.55,2.37),x(R+t(-.47,.46),24.52-T,2.31),t(.13,.47),.023,t(.64,1.26),5)}for(const g of[-1,1])lt(n.dark,x(-p*.5,-3,g),x(p*.5,-4,g),.49,.34,.85,8)}else for(let I=0;I<6;I++)N(n.dark,h,2.1+1.04*I,c-3.04-I*.127,s,1.12,3.05-I*.35,4.69-I*.51,.79)}}}function ex(n,t,e,i){const s=143.5*En(t),r=143.5*Dn(t),o=36.14,c=e%3===1?9.3:7.12;At(n.dark,s,r,[[32.25,7.2],[33.91,7.34],[34.31,7.41],[35.26,6.91],[35.58,7.37],[35.88,7.41],[36,7.12],[o,6.8],[o,0]],64,.92),At(n.trim,s,r,[[35.62,7.41],[35.75,7.49],[35.88,7.44]],64,.93);const p=e%3===0?n.gold:e%2?n.copper:n.brass,a=e===1||e===3;for(let h=0;h<12;h++){const k=t+h*tt/12,d=Ht(s,r,5.63,k,o),E=d[0],S=d[2],y=Lt(E,S,k),J=o+c;if(a&&h>=2&&h<=7){const f=i(1.08,c*.73);At(n.trim,E,S,[[o-.02,.68],[o+.44,.68],[o+.61,.42],[o+f,.36],[o+f+.096,0]],12,.71),Qe(n.dark,y,0,o+f-.133,0,.64,.294,.65,.78,i,.32);for(let I=0;I<18;I++){const x=i(.18,.89);Qe(I%3?n.shell:n.moss,y,i(-1.53,1.41),o-.08,i(-3.34,.51),x,i(.16,.58),x*i(.67,1.51),i(.48,.83),i,.35)}continue}if(At(n.trim,E,S,[[o-.07,.68],[o+.36,.68],[o+.49,.55],[o+.62,.49],[o+.77,.39],[J-1.2,.32],[J-.96,.36],[J-.69,.57],[J-.57,.68],[J-.24,.76]],12,.82),At(n.brass,E,S,[[o+.56,.54],[o+.68,.55],[o+.73,.46]],12,.86),At(n.gold,E,S,[[J-1.29,.35],[J-1.12,.39],[J-.98,.38]],12,.88),N(n.trim,y,0,J-.36,0,1.68,.54,1.64,.87,1.18,0,1.18),a&&h===1)continue;const m=Lt(s,r,k+Lo/12);for(let f=-3;f<=3;f++)N(n.trim,m,f*.392,o,5.53,.153,.82,.166,.84);if(N(n.trim,m,0,o+.82,5.53,3.08,.18,.35,.82),h%2===0){const f=m(0,0,5.53);cA(n,f[0],o+1.01,f[2],1.44,k)}for(let f=0;f<10;f++){const I=(f+.5)*Lo/10,x=(g,R,T)=>m(g*En(I)-R*Dn(I)-1.36*Dn(I),J-1.75+g*Dn(I)+R*En(I)+1.36*En(I),5.46+T);N(n.shell,x,0,0,0,.57,.51,1.17,.89,1.17)}}const l=o+c;if(a){const h=t+8*tt/12,k=t+13*tt/12;At(n.trim,s,r,[[l-.38,4.94],[l-.38,6.44],[l+.21,6.72],[l+.69,6.88],[l+.76,4.67],[l-.38,4.94]],27,.81,h,k);for(let d=0;d<22;d++){const E=h+(k-h)*(d+.5)/22,S=Ht(s,r,5.86,E,l);Qe(d%5?n.dark:n.moss,Lt(S[0],S[2],E),0,l+.68,0,.67,i(.23,1.29),1.38,.94,i,.29),d%2===1&&lt(n.brass,S,Ht(s,r,i(1.3,4.27),E+.16,l+i(2.1,4.98)),.14,.074,.61,6)}return}At(n.trim,s,r,[[l-.29,0],[l-.29,6.17],[l-.15,6.54],[l+.09,6.71],[l+.44,6.68],[l+.77,7.11],[l+1.05,7.11],[l+1.17,6.91]],60,.87),At(n.brass,s,r,[[l+.37,6.74],[l+.59,6.99]],60,.99);const u=[[1.01,6.86],[1.23,7.17],[1.55,6.76],[1.94,6.42],[2.6,6.15],[3.26,5.81],[4.31,5.03],[5.22,4.01],[6,2.64],[6.58,1.54],[6.98,.7],[7.12,0]];At(p,s,r,u.map(([h,k])=>[l+h,k]),72,1.08);for(let h=0;h<24;h++){const k=t+h*tt/24;for(let d=1;d<u.length;d++){const E=S=>Ht(s,r,u[S][1]+.043,k,l+u[S][0]+.028);lt(n.brass,E(d-1),E(d),.075,.071,h%2?.78:1.13,5)}}At(n.brass,s,r,[[l+6.91,.76],[l+7.17,.64],[l+7.26,.31],[l+7.73,.13],[l+8.1,.43],[l+8.51,.27],[l+9.68,0]],18,.88);for(let h=0;h<165;h++){const k=t+i(0,tt),d=i(.52,4.2)*(.67+.44*En(5*k)),E=Ht(s,r,7.43,k,35.96),S=Ht(s,r,7.57,k+.024*En(k*12),36-d);lt(n.moss,E,S,i(.09,.26),.012,i(.68,1.22),5)}}function nx(n,t,e){const i=new Bh,A=new wa(1);i.setAttribute("position",A.getAttribute("position"));const s=7200,r=new Float32Array(s*4);for(let p=0;p<s;p++)r.set([e(-1,1),e(),e(-1,1),e()],p*4);i.instanceCount=s,i.setAttribute("seed",new oo(r,4));const o=new Ue({depthWrite:!1,transparent:!0,uniforms:{time:n.time},vertexShader:`
      attribute vec4 seed;
      varying float opacity;
      uniform float time;
      void main(){
        float t=fract(time/2.104+seed.y);
        float age=t*2.104;
        float f=(.33+seed.w*seed.w*1.3)*t;
        float lane=seed.x*(2.94-.43*sin(3.14159*t)+.45*t)+.22*t*sin(seed.x*23.+seed.y*26.);
        vec3 p=vec3(lane+seed.z*.54*f,53.95-4.905*age*age+.21*f*seed.z,124.29+4.52*age+seed.z*f);
        float radius=.007+.037*seed.w;
        p+=position*radius;
        p+=position.z*radius*vec3(0.,-age*6.2,2.7);
        opacity=.54*smoothstep(.02,.31,t)*(.5+.5*seed.w);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float opacity;
      void main(){gl_FragColor=vec4(.78,.96,1.28,opacity);}
    `}),c=new fe(i,o);c.frustumCulled=!1,c.renderOrder=4,c.rotation.y=t,c.name="Spillway • fine cascade droplets",n.scene.add(c)}const{sin:ml,cos:Eu,min:ix,max:Md}=Math;function Ju(n,t,e=0){return(i,A,s)=>Ge(n.a(t+i*n.dir),n.R+s,A+e)}function Ax(n,t,e){for(const i of t.run){const{from:A,to:s,y:r,deep:o,i:c}=i,p=(A+s)*.5,a=s-A,l=Ju(t,p),u=.22*ml(3.14*c/5)+e(-.42,.42),h=c%2?[-2.24,u,2.24]:[-2.24,u*.74-.77,u*.71+.77,2.24];for(let k=1;k<h.length;k++){const d=h[k-1],E=h[k],S=(d+E)*.5,y=e()<.046,J=r-e(0,.006)-(y?.018:0),m=e(.72,1.02);N(n.dark,l,0,J-t.rise-.165,S,a+.008,t.rise+.096,E-d-.007,.98),N(n.terrace,l,.001*t.dir,J-.059,S,a-.003,.059,E-d-.009,m);const f=y?.21:0;N(n.trim,l,(-a/2+.003)*t.dir,J-.038,S+f/2,.023,.031,E-d-.013-f,m*.73,.83,.004*t.dir),o&&k===1&&N(n.brass,l,0,r+.002,0,.029,.006,3.25,.56)}for(const k of[-1,1]){const d=k*(t.half-.16),E=o?0:t.rise/a,S=(y,J,m)=>l(y,J+E*t.dir*y,m);if(N(n.dark,S,0,r-.64,d,a+.011,.72,.437,.98),N(n.trim,S,0,r+.067,d,a+.004,.119,.513,e(.66,.9)),N(n.trim,S,0,r+.322,d,a+.004,.076,.253,.86),N(n.brass,S,0,r+.398,d,a+.005,.019,.147,.72),c%oA===1||o){const[y,,J]=l(0,0,d);At(n.trim,y,J,[[r+.155,.099],[r+.199,.095],[r+.228,.054],[r+.278,.051],[r+.304,.089],[r+.337,.091]],8,.87)}if(c===1||c===t.run.length||o||c%(18*oA)===0){N(n.dark,l,0,r-.11,d,.58,.56,.628,.86,.83),N(n.shell,l,0,r+.32,d,.454,.78,.472,.84,.87),N(n.trim,l,0,r+1.044,d,.523,.172,.54,.93,1.09),N(n.brass,l,0,r+1.213,d,.35,.047,.38,.78);const[y,,J]=l(0,0,d);c===1||c===t.run.length||o?cA(n,y,r+1.26,J,1.29,t.a(p)):At(n.trim,y,J,[[r+1.22,.173],[r+1.31,.19],[r+1.46,.082],[r+1.54,0]],8,.81)}if(e()<.26/oA){const y=e(.19,1.24);lt(n.moss,l(0,r+.119,k*2.36),l(.13,r-y,k*2.45),.086,.01,.78,6)}}}}function sx(n,t,e,i){const A=ce(4832+Math.floor(t.R*584)+t.dir);for(let s=0;s<t.length/.76;s++){const r=A(1.21,t.length-.16),o=t.y(r)-.31;if(o-e<1.77||A()<.43)continue;const c=A()>.18?1:-1,p=t.R+c*2.08;Zn(n,{x:0,z:0,r:p},t.a(r),o,ix(o-e-.67,A(.52,3.14)),A(.4,1.29),.217*c,A,!1)}for(const{x:s,span:r,height:o,center:c}of t.bays){const p=Ju(t,c,e);if(o){i(n,p,r+.018,0,3.75,r-1.83,o,!1);for(const a of[-1,1])N(n.moss,p,0,o-.18,a*2.083,r+.039,.13,.33,.836),N(n.dark,p,0,o+.344,a*2.097,r+.024,.21,.36,.97);for(const a of[-1,1])N(n.dark,p,r*.487,0,a*1.82,.986,o-.38,.51,.83,.74),N(n.trim,p,r*.487,.045,a*1.88,1.37,.92,.92,.66,.85)}for(let a=0;a<6;a++){const l=s+(a+.5)*r/6,u=Md(t.y(l-r/12)-e-.198,.025),h=Md(t.y(l+r/12)-e-.198,.025),k=Ju(t,l,e),d=(E,S,y)=>k(E,o-.07+S*((u+h)*.5-o+.07+E*t.dir*(h-u)*6/r),y);N(n.dark,d,0,0,0,r/6+.014,1,3.98,.92);for(const E of[-1,1]){const S=(y,J,m)=>k(y,(u+h)*.5+J+y*t.dir*(h-u)*6/r,m);N(n.trim,S,0,-.6,E*1.99,r/6+.011,.215,.31,.65),N(n.moss,S,0,-.41,E*1.96,r/6+.009,.12,.29,.78)}}}}function mu(n,t,e,i,A){const[s,,r]=t;At(n.dark,s,r,[[e-.24,.42],[e+.21,.44],[e+.37,.29],[e+.83,.253],[e+1.01,.34]],8,.8),At(n.trim,s,r,[[e+.99,.31],[e+1.13,.424],[e+1.24,.409],[e+1.32,.295],[e+1.32,0]],8,.94),A&&cA(n,s,e+1.323,r,1.24,i)}function rx(n,t,e,i){const A=t.angle,s=(t.inner+t.outer)*.5,r=t.y,o=t.outer-t.inner,c=t.half*2*s,p=(h,k,d)=>Ge(A+h/s,s+d,k),a=t.exit?r+.054:r;N(n.dark,p,0,r-1.09,0,c+.06,1.04,o,.86);for(let h=0;h<3;h++)for(let k=0;k<8;k++)N(n.terrace,p,(h-1)*c/3,a-.135,((k+.5)/8-.5)*o,c/3-.013,.137,o/8-.013,i(.76,1.08));for(const h of[-1,1]){const k=h*(o/2-.184);if(!(h===-1&&t.exit)){N(n.dark,p,0,r-.78,k,c,.41,.74,.83),N(n.trim,p,0,a,k,c,.14,.43,.86),N(n.trim,p,0,a+.322,k,c,.09,.29,.91);for(let d=-4;d<=4;d++)N(n.shell,p,d*c/10,a+.089,k,.176,.253,.211,.96,.68);for(const d of[-1,1])mu(n,p(d*(c/2-.21),r,k),a,A,!0)}}for(let h=0;h<2;h++){const k=h===0?t.dir:-t.dir,d=k*(c/2-.16),E=t.exit?-o*.5+2.28:-o*.5,S=o*.5-(k===t.dir?0:4.38);if(!t.exit&&k===-t.dir)continue;const y=(E+S)/2;N(n.dark,p,d,a-.76,y,.62,.73,S-E,.84),N(n.trim,p,d,a,y,.455,.17,S-E,.93),N(n.trim,p,d,a+.322,y,.268,.077,S-E,.93),N(n.brass,p,d,a+.399,y,.163,.018,S-E,.82);for(let J=E+.19;J<S;J+=.49)N(n.trim,p,d,a+.16,J,.188,.176,.183,.87,.86);mu(n,p(d,r,E),a,A,!0),k!==t.dir&&mu(n,p(d,r,S),a,A,!1)}const l=r-.99;for(const h of[-1,1])for(const k of[-1,1]){const d=k*(o/2-.94);if(t.exit&&k<0)continue;const[E,,S]=p(h*(c*.5-.84),0,d);At(n.dark,E,S,[[e-.14,1.18],[e+.74,1.12],[e+.94,.91],[e+1.31,.75],[l-1.84,.65],[l-.48,1.12],[l,1.37]],10,.88),At(n.trim,E,S,[[e+.62,1.19],[e+.85,1.18],[e+1.05,.91]],10,.73),At(n.trim,E,S,[[l-1.32,.91],[l-1.1,1.12],[l-.55,1.26],[l-.39,1.17]],10,.68)}const u=p(0,a+.004,0);for(const h of[1.22,1.278,1.54])At(n.brass,u[0],u[2],[[a+.004,h],[a+.012,h],[a+.012,h-.041],[a,h-.041]],48,.83);for(let h=0;h<12;h++){const k=h*tt/12;n.brass.tri(p(ml(k-.19)*.28,a+.012,Eu(k-.19)*.28),p(ml(k+.19)*.28,a+.012,Eu(k+.19)*.28),p(ml(k)*(h%3?.73:1.11),a+.012,Eu(k)*(h%3?.73:1.11)),.86)}}function ox(n,t,e){t.flush();const i=new un;i.name="The pilgrim stairs • stone flights and vaulted landings";for(const s of Object.values(t))s.parent&&(s.parent=i);const A=ce(24881);for(const s of Rn){const r=s.first.bottom;for(const o of s.parts)o.type==="stairs"?(sx(t,o,r,e),Ax(t,o,A)):rx(t,o,r,A);t.flush()}n.scene.add(i)}function ax(n,t){const e=new jA({vertexColors:!0,roughness:.94});return e.name="Willow bark • furrows, lichens and rain moss",e.customProgramCacheKey=()=>"oak-wood-v2",e.onBeforeCompile=i=>{Object.assign(i.uniforms,{oakBark:{value:n.map},oakRelief:{value:n.normalMap},oakMoss:{value:t.map},oakLichen:{value:t.normalMap}});const A=`varying vec3 vWoodP; varying vec3 vWoodN;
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
          vec3 plant=bryophyte*vec3(.54,.95,.34)*(.76+1.65*grove);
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
        `)},e}const lx=`
  uniform float uTreeClock;
  varying vec2 vOakUV;
  float oakWave(float phase,float freq){return sin(phase+freq*uTreeClock)-sin(phase);}
`,cx=`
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
`;function Gr(n,t=!1,e=!1){const i=new jA({vertexColors:!0,side:t?zi:Se,roughness:t?.94:e?.56:.69});return i.name=t?"Young twigs • gust response":e?"Ivy • lobed leaves":"Live oak • translucent folded leaves",i.customProgramCacheKey=()=>t?"oak-tip-v2":e?"oak-ivy-v2":"oak-leaf-v2",i.onBeforeCompile=A=>{A.uniforms.uTreeClock=n,A.vertexShader=lx+A.vertexShader.replace("#include <begin_vertex>",cx),e&&(A.defines.OAK_IVY=1,A.vertexShader=A.vertexShader.replace("float weight=uv.y;","float weight=uv.y*.095;")),!t&&(A.fragmentShader=`varying vec2 vOakUV;
`+A.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float pixLeaf=max(fwidth(vOakUV.x),.013);
        float vein=(1.-smoothstep(.005,.015+pixLeaf,abs(vOakUV.x-.5)))*(.018/pixLeaf);
        diffuseColor.rgb*=vec3(.753,1.041,1.453)+.16*vein*vec3(.86,.93,.63);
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
          vec3 transLeaf=directLight.color*diffuseColor.rgb*vec3(1.29,1.06,.66)*RECIPROCAL_PI;
          reflectedLight.directDiffuse+=transLeaf*(.075+backLeaf*(.34+glowLeaf*.65));
        #endif
      `))},i}const{sin:Tn,cos:Kr,floor:bi,min:ri,max:cn,sqrt:Or,abs:Cs,PI:px}=Math,wr=Q,oi=(n,t,e)=>n+(t-n)*e,yl=n=>cn(0,ri(1,n)),yu=n=>n*n*(3-2*n);function YA(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)*23283064365386963e-26}function vi(n,t,e){const i=bi(n),A=bi(t),s=bi(e),r=i+173*A+31723*s;return n=yu(n-i),t=yu(t-A),e=yu(e-s),oi(oi(oi(YA(r),YA(r+1),n),oi(YA(r+173),YA(r+174),n),t),oi(oi(YA(r+31723),YA(r+31724),n),oi(YA(r+31896),YA(r+31897),n),t),e)}function ux(n,t,e){const i=n+.64*Tn(.49*e+.39*t)+.18*Tn(e*1.15+t*.78),A=e+.55*Tn(.19*t+.5*n)+.17*Tn(n*1.42-t*.92),s=Cs(vi(i*.84,.146*t,A*.84)-.5),r=Cs(vi(i*1.87,.29*t,A*1.87)-.5),o=Tn(n*1.3+e*.98+t*.28+Tn(n*.17+e*.42));return-.22*cn(0,1-s*7)-.12*cn(0,1-r*8)+o*.074}function qd(n,t,e){const i=Or(n*n+e*e),A=.026*t+.081*Tn(.28*t),s=n*Kr(A)+e*Tn(A),r=e*Kr(A)-n*Tn(A),o=yl((24-i)*.09)*yl((45-t)*.09),c=vi(.75*s,.18*t,.75*r),p=vi(.38*s,.065*t,.38*r),a=vi(1.9*s,.43*t,1.9*r),l=vi(1.27*n,.9*t,1.27*e),u=ux(s,t,r);return[(.12+1.05*o)*(p-.5)+(.11+.44*o)*(c-.5)+(.072+.16*o)*(a-.5)+.13*(l-.5)+u*(o*.82+.09),.72+.25*c+.24*p+.2*a+u*.89+.12*l]}function fu(n,t=!1){const e=new ye;return e.setIndex(n.i),e.setAttribute("position",new $t(n.p,3)),e.setAttribute("color",new $t(n.c,3)),n.uv&&e.setAttribute("uv",new $t(n.uv,2)),t?e.setAttribute("normal",new $t(n.n,3)):e.computeVertexNormals(),e}class hx{constructor(t){this.step=t,this.origin=new wr(-33,-3,-33);const e=this.nx=Math.ceil(66/t)+1,i=this.ny=Math.ceil(64/t)+1;this.field=new Float32Array(e*i*e).fill(6)}skin(t,e){const{step:i,nx:A,ny:s,origin:r,field:o}=this,c=Tn(t),p=Kr(t),a=(e-r.y)/i,l=bi(a),u=a-l,h=A*s,k=S=>{const y=(S*c-r.x)/i,J=(S*p-r.z)/i,m=bi(y),f=bi(J),I=y-m,x=J-f,g=m+l*A+f*h;function R(T){return oi(oi(o[T],o[T+1],I),oi(o[T+A],o[T+A+1],I),u)}return oi(R(g),R(g+h),x)};let d=2;for(;d<29&&k(d)<0;)d+=.25;let E=d-.25;for(let S=0;S<7;S++){const y=.5*(d+E);k(y)<0?E=y:d=y}return new wr(c*d,e,p*d)}epiphyte(t,e){const i=this.skin(t,e),[A]=qd(i.x,i.y,i.z);return i.x+=A*Tn(t),i.z+=A*Kr(t),i}wound(t,e,i,A,s){const r=this.skin(t,e),{step:o,nx:c,ny:p,field:a,origin:l}=this,u=Tn(t),h=Kr(t),k=A+i+1.35,d=bi((r.x-l.x)/o),E=bi((e-l.y)/o),S=bi((r.z-l.z)/o),y=Math.ceil(k/o);for(let J=cn(0,S-y);J<ri(c,S+y);J++)for(let m=cn(0,E-y);m<ri(p,E+y);m++){const f=J*o+l.z-r.z,I=m*o+l.y-e;for(let x=cn(0,d-y);x<ri(c,d+y);x++){const g=x*o+l.x-r.x,R=x+c*(m+p*J),T=g*h-f*u-I*s,q=g*u+f*h+.24*I,b=.19*(vi(g*1.3,I*.85,f*1.3)-.5),V=Or(T*T+(i*I/A)**2)+b,U=Or((V-i*1.32)**2+q*q)-i*.39,j=Or(V*V+(.7*q-.18)**2)-i,w=i*.74,Z=ri(a[R],U)-cn(0,w-Cs(a[R]-U))**2*.25/w;a[R]=cn(Z,-j)+cn(0,w*.4-Cs(Z+j))**2*.625/w}}}graft(t,e,i=.4){const{step:A,field:s,nx:r,ny:o,origin:c}=this,p=r*o;for(let a=1;a<t.length;a++){const l=t[a-1].clone().sub(c),u=t[a].clone().sub(c),h=e[a-1],k=e[a]-h,d=u.x-l.x,E=u.y-l.y,S=u.z-l.z,y=1/cn(1e-6,d*d+E*E+S*S),J=ri(i,.42*cn(e[a],h)),m=cn(h,e[a])+J+2*A,f=(V,U)=>cn(0,bi((ri(V,U)-m)/A)),I=(V,U,j)=>ri(j-1,Math.ceil((cn(V,U)+m)/A)),x=f(l.x,u.x),g=I(l.x,u.x,r),R=f(l.y,u.y),T=I(l.y,u.y,o),q=f(l.z,u.z),b=I(l.z,u.z,r);for(let V=q;V<=b;V++){const U=V*A-l.z;for(let j=R;j<=T;j++){const w=j*A-l.y,Z=w*E+U*S;let O=V*p+j*r+x;for(let P=x;P<=g;P++,O++){const z=P*A-l.x,et=cn(0,ri(1,(Z+z*d)*y)),it=z-d*et,mt=w-E*et,ct=U-S*et,ft=Or(it*it+mt*mt+ct*ct)-h-k*et,H=s[O],Y=cn(0,J-Cs(ft-H));s[O]=ri(H,ft)-Y*Y*.25/J}}}}}surface(){const{step:t,nx:e,ny:i,field:A,origin:s}=this,r=e*i,o=new Int32Array(2*r).fill(-1),c=[0,1,e,e+1,r,r+1,r+e,r+e+1],p=[];for(let E=0;E<8;E++)for(let S=1;S<=4;S*=2)E&S||p.push([E,E+S]);const a=Array.from({length:256},(E,S)=>p.filter(([y,J])=>(S>>y^S>>J)&1)),l=[],u=[],h=[],k=new Float32Array(8);function d(E,S,y,J,m){S<0||y<0||J<0||(m?h.push(E,J,y,y,S,E):h.push(E,S,y,y,J,E))}for(let E=0;E<e-1;E++){const S=(E&1)*r,y=r-S;o.fill(-1,S,S+r);for(let J=0;J<i-1;J++){let m=e*J,f=r*E+m;for(let I=0;I<e-1;I++,m++,f++){let x=0;if(A[f]<0&&(x=1),A[f+1]<0&&(x|=2),A[f+e]<0&&(x|=4),A[f+e+1]<0&&(x|=8),A[f+r]<0&&(x|=16),A[f+r+1]<0&&(x|=32),A[f+r+e]<0&&(x|=64),A[f+r+e+1]<0&&(x|=128),x===0||x===255)continue;for(let ct=0;ct<8;ct++)k[ct]=A[f+c[ct]];let g=0,R=0,T=0;const q=a[x];for(const[ct,ft]of q){const H=k[ct]/(k[ct]-k[ft]);g+=(ct&1)+(ft-ct===1?H:0),R+=(ct>>1&1)+(ft-ct===2?H:0),T+=(ct>>2&1)+(ft-ct===4?H:0)}const b=1/q.length;g=s.x+t*(I+g*b),R=s.y+t*(J+R*b),T=s.z+t*(E+T*b);const V=k;let U=V[1]-V[0]+V[3]-V[2]+V[5]-V[4]+V[7]-V[6],j=V[2]-V[0]+V[3]-V[1]+V[6]-V[4]+V[7]-V[5],w=V[4]-V[0]+V[5]-V[1]+V[6]-V[2]+V[7]-V[3];const Z=1/cn(1e-5,Or(U*U+j*j+w*w));U*=Z,j*=Z,w*=Z;const[O,P]=qd(g,R,T);let z=1;for(let ct=1;ct<=3;ct++){const ft=ct*ct*1.75,H=I+Math.round(ft*U),Y=J+Math.round(ft*j),at=E+Math.round(ft*w);H>=0&&H<e&&Y>=0&&Y<i&&at>=0&&at<e&&(z*=.75+.25*yl((A[H+Y*e+at*r]+t*.7)/(t*ft)))}const et=P*(.47+.53*yl(R*.72+.04))*z,it=l.length/3;o[S+m]=it,l.push(g+U*O,R+j*O,T+w*O),u.push(et,et*(.97+.06*P),et*(.94+.08*P));const mt=!(x&1);J&&E&&(x^x>>1)&1&&d(it,o[S+m-e],o[y+m-e],o[y+m],mt),E&&I&&(x^x>>2)&1&&d(it,o[y+m],o[y+m-1],o[S+m-1],mt),I&&J&&(x^x>>4)&1&&d(it,o[S+m-1],o[S+m-1-e],o[S+m-e],mt)}}}return this.field=null,fu({p:l,c:u,i:h})}}class Bo{constructor(t=!1){this.p=[],this.c=[],this.i=[],this.close=t}tube(t,e,i,A=[1,1,1],s=.05,r=0){const o=this.p.length/3,c=new wr,p=new wr,a=new wr;for(let l=0;l<t.length;l++){const u=t[l];c.subVectors(t[ri(l+1,t.length-1)],t[cn(0,l-1)]).normalize(),l||p.set(0,Cs(c.y)>.9?0:1,Cs(c.y)>.9?1:0),a.crossVectors(c,p).normalize(),p.crossVectors(a,c).normalize();for(let h=0;h<i;h++){const k=2*px*h/i,d=s*(.63*Tn(k*3+r+l*.11)+.48*Tn(k*5+l*.14-r)+.26*Tn(k*7-l*.19)),E=e[l]*(1+d),S=Kr(k)*E,y=Tn(k)*E;this.p.push(u.x+p.x*S+a.x*y,u.y+p.y*S+a.y*y,u.z+p.z*S+a.z*y);const J=(1+d)*(.87+.13*ri(1,l*.8));if(this.c.push(A[0]*J,A[1]*J,A[2]*J),l){const m=o+l*i+h,f=o+l*i+(h+1)%i;this.i.push(m-i,f-i,m,m,f-i,f)}}}if(this.close)for(const l of[0,t.length-1]){const u=t[l],h=e[l];if(h<.046)continue;const k=new wr().subVectors(u,t[l?l-1:1]).normalize();let d=o+l*i;if(h>.32){const y=this.p.length/3,J=u.clone().addScaledVector(k,h*.55);for(let m=0;m<i;m++){const f=(d+m)*3;this.p.push(J.x+.71*(this.p[f]-u.x),J.y+.71*(this.p[f+1]-u.y),J.z+.71*(this.p[f+2]-u.z)),this.c.push(...A);const I=(m+1)%i;l?this.i.push(d+m,d+I,y+m,y+m,d+I,y+I):this.i.push(d+m,y+m,d+I,y+m,y+I,d+I)}d=y}const E=this.p.length/3,S=u.clone().addScaledVector(k,h*.82);this.p.push(S.x,S.y,S.z),this.c.push(...A);for(let y=0;y<i;y++){const J=(y+1)%i;l?this.i.push(E,d+y,d+J):this.i.push(E,d+J,d+y)}}}finish(){return fu(this)}}function ai(n,t,e){const i=new cp(n),A=[],s=[],r=(n.length-1)*e;for(let o=0;o<r;o++){const c=bi(o/e),p=o/e-c;A.push(i.getPoint(o/r)),s.push(oi(t[c],t[c+1],p))}return A.push(n.at(-1)),s.push(t.at(-1)),[A,s]}const{sin:li,cos:Sx,sqrt:bd,min:dx,max:Vd,PI:ci}=Math,Qn=Q,pi=new Qn(0,1,0),vo=ci*(3-bd(5)),Vi=(n,t,e)=>new Qn(li(n)*t,e,Sx(n)*t),Ho=(n,t)=>Vi(n,bd(Vd(0,1-t*t)),t),kx=n=>Vd(0,dx(1,n)),FA=["#35703b","#3a6f32","#25653d","#418138","#5a8d37","#296b41","#4f8035","#63933e"].map(n=>new wt(n));class Yo{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}add(t,e,i,A,s,r,o=1,c=.25,p=1){const a=this.p.length/3;e.normalize();const l=new Qn().crossVectors(i,e).normalize(),u=new Qn().crossVectors(e,l).normalize(),h=t.clone().addScaledVector(e,.45*A).addScaledVector(u,-c*s*.5),k=t.clone().addScaledVector(e,A),d=h.clone().addScaledVector(l,s*.5),E=h.clone().addScaledVector(l,-s*.5),S=(y,J,m,f,I)=>{this.p.push(y.x,y.y,y.z),this.n.push(J.x,J.y,J.z);const x=o*m;this.c.push(r.r*x,r.g*x,r.b*x),this.uv.push(f,I*p)};S(t,u.clone().addScaledVector(e,.12).normalize(),.73,.5,0),S(k,u.clone().addScaledVector(e,-.23).normalize(),1.18,.5,1),S(d,u.clone().addScaledVector(l,c).normalize(),.99,1,.45),S(E,u.clone().addScaledVector(l,-c).normalize(),1.03,0,.45),this.i.push(a,a+1,a+2,a,a+3,a+1)}helix(t,e,i,A,s,r,o,c){const p=this.p.length/3;e.normalize();const a=new Qn().crossVectors(i,e).normalize(),l=new Qn().crossVectors(e,a).normalize(),u=(d,E)=>{const S=d*(1+c*.2),y=t.clone().addScaledVector(e,E*A).addScaledVector(a,(S+c*E*E*.24)*s);y.addScaledVector(l,s*(.089*li(ci*E)-.13*d*d-.28*E*E+.22*d*c));const J=l.clone().addScaledVector(e,.61*E-.18).addScaledVector(a,.35*d-.16*c).normalize(),m=o*(.81+.28*E+.19*Math.abs(d));this.p.push(y.x,y.y,y.z),this.n.push(J.x,J.y,J.z),this.c.push(r.r*m*(1+.23*E),r.g*m,r.b*m),this.uv.push(.5+d*.85,E)};u(0,.25);const h=[[0,0],[-.17,-.083],[-.36,-.024],[-.39,.102],[-.33,.186],[-.57,.467],[-.36,.435],[-.19,.396],[-.12,.719],[0,1],[.163,.634],[.21,.388],[.381,.43],[.56,.48],[.32,.178],[.39,.058],[.336,-.056],[.153,-.083]];for(const[d,E]of h)u(d,E);const k=h.length;for(let d=0;d<k;d++)this.i.push(p,p+d+1,p+(d+1)%k+1)}finish(){return fu(this,!0)}}function Ex(n,t){const e=new Yo,i=new Bo,A=n(0,2*ci),s=[new Qn,Vi(A,.1,.91),Vi(A-.83,.32,1.94),Vi(A,.28,2.86)],r=[.086,.062,.026];i.tube(s,[.042,.033,.019,.006],3,r);const o=t?6:8;for(let p=0;p<o;p++){const a=p/(o-1),l=A+vo*p+n(-.21,.22),u=s[0].clone().lerp(s[2],a*.86+.095),h=.47*a+n(-.26,.39);let k=u.clone().addScaledVector(Ho(l,h),n(1.61,2.22)*(1-a*.21));p===o-1?k=s[3]:i.tube([u,k],[.026,.007],3,r);const d=k.clone().sub(u).normalize(),E=new Qn().crossVectors(d,pi).normalize(),S=new Qn().crossVectors(E,d).normalize(),y=t?11:16;for(let J=0;J<y;J++){const m=(J+.51)/y,f=u.clone().lerp(k,m);let I=E.clone().multiplyScalar((J%2===0?-1:1)*n(.61,1.18));I.addScaledVector(S,n(-.79,.7)).addScaledVector(d,n(.12,.81)+.46*m);const x=S.clone().addScaledVector(E,n(-.58,.62)).addScaledVector(d,n(-.46,.37)),g=n(.56,.93)*(t?1.34:1)*(.81+.21*li(m*ci)),R=g*n(.43,.64),T=J/y,q=new wt(n(.8,1.28)+.16*T,n(.87,1.1),n(.8,1.17)-.07*T);e.add(f,I,x,g,R,q,n(.69,1.24),n(.16,.38))}}const c=i.finish();return c.setAttribute("uv",new Xe(new Float32Array(c.attributes.position.count*2),2)),[e.finish(),c]}function fl(n,t,e,i,A,s,r){const o=r(new UA(t,e,i.length),A);for(let c=0;c<i.length;c++)o.setMatrixAt(c,i[c][0]),s&&o.setColorAt(c,i[c][1]);o.computeBoundingSphere(),n.add(o)}function Jx(n,t,e,i,A,s,r,o){const c=Array.from({length:5},()=>[]);for(const{point:p,reach:a,small:l}of n){const u=s(0,2*ci),h=s(.96,1.36)*(l||1),k=FA[Math.floor(s(0,FA.length))],E=.75+.39*kx((p.y-40)/49)+.23*vi(p.x*.18,p.y*.15,p.z*.18);for(let S=0;S<4;S++){const y=u+S*vo+s(-.31,.31),m=Ho(y,S===3?s(.76,.97):s(-.1,.48)),f=p.clone().addScaledVector(m,s(2.28,3.88)*h).addScaledVector(a,.31),I=p.clone().lerp(f,.56).add(Vi(y+1.2,.28,-.27));t.tube([p,I,f],[.156,.111,.049],4,[.77,.76,.72],.067,y);const x=k.clone().lerp(FA[Math.floor(s(0,FA.length))],.29);x.multiplyScalar(E*s(.86,1.13));const g=l||o?3:4;for(let R=0;R<g;R++){const T=Ho(y+R*vo,s(-.69,.79)).addScaledVector(m,.51).addScaledVector(pi,.21).normalize(),q=new ve().setFromUnitVectors(pi,T).multiply(new ve().setFromAxisAngle(pi,s(0,2*ci))),b=h*(o?1.12:1),V=new Qn(s(.84,1.14),s(.83,1.21),s(.82,1.19)).multiplyScalar(b),U=new re().compose(f,q,V),j=x.clone().multiplyScalar(s(.82,1.18));c[Math.floor(s(0,c.length))].push([U,j])}}}for(let p=0;p<c.length;p++){const[a,l]=Ex(s,o);fl(e,a,i,c[p],"Crown • folded evergreen leaves "+(p+1),!0,r),fl(e,l,A,c[p],"Crown • petioles and terminal twigs "+(p+1),!1,r)}}function mx(n,t,e,i,A,s,r){const o=new Yo,c=new Bo;c.uv=[];const p=["#748053","#69784f","#81885d","#4f723e","#5d823e"].map(a=>new wt(a));for(const{point:a,size:l,close:u}of n){if(!u&&A()<(r?.6:.26))continue;const h=u?A(3.64,10.13):A(1.35,7.79),k=Math.floor(u?A(5,11):A(3,8)),d=p[Math.floor(A(0,p.length))];for(let E=0;E<k;E++){const S=h*A(.51,1.33),y=A(0,ci*2),J=A(.16,.78)*l,m=a.clone().add(Vi(y,J*.69,-.37*l)),f=Math.ceil(S*1.13)+2,I=[],x=[];let g;for(let R=0;R<=f;R++){const T=R/f,q=m.clone().add(Vi(y+T*8,.18*li(T*8+E)*T,-S*T));q.x-=T*T*.46,q.z+=li(y)*T*1.13,I.push(q),x.push((u?.035:.022)*(1.1-.88*T));for(let b=0;b<3;b++)c.uv.push(.5,T);if(g)for(let b=0;b<(r?1:u?5:2);b++){const V=g.clone().lerp(q,A()),U=Vi(A(0,2*ci),A(.32,.95),A(-1.43,-.54)),j=A(.14,.48)*(u?1.32:1);o.add(V,U,pi,j,j*A(.18,.46),d,A(.74,1.28),.2,T)}g=q}c.tube(I,x,3,[.089,.113,.035])}}t.add(s(new fe(c.finish(),i),"Tillandsia • tendrils")),t.add(s(new fe(o.finish(),e),"Tillandsia • pendent leaves"))}function yx(n,t,e,i,A,s,r){const o=new Yo;for(let c=0;c<18;c++){const p=vo*c+A(-.19,.18),a=A()<.54?-1:1,l=A(4.5,10),u=l+A(6.11,19.26),h=A(.42,1.08),k=r?3:6;for(let d=0;d<k;d++){const E=l+A(-.96,3.6),S=u-E,y=p+A(-.18,.18)*d/k,J=Math.ceil(S*A(2.6,4.1)),m=[],f=[],I=FA[Math.floor(A(0,FA.length))].clone().multiplyScalar(A(.91,1.56)),x=d===0?.18:.068,g=A(0,4);for(let R=0;R<=J;R++){const T=R/J,q=E+S*T,b=y+(.11+.26*h)*li(T*2.95)*a+.058*li(q*1.1+p)+.019*li(q*2.39+g),V=n.epiphyte(b,q),U=Ho(b,0),j=Ho(b+ci/2,0);if(R&&m.at(-1).distanceTo(V)>1.58)break;V.addScaledVector(U,.044),R||V.addScaledVector(U,-.31);const w=x*(1-T*.79)*h;if(m.push(V),f.push(w),!R||A()<.16+.27*(li(T*18+p)*.5+.5))continue;const Z=r?2:5;for(let O=0;O<Z;O++){const P=A(.115,.423)*h,z=j.clone().multiplyScalar(A(-.74,.74)).addScaledVector(U,A(.17,1.23)).addScaledVector(pi,A(-1.24,.36)),et=U.clone().multiplyScalar(.44).addScaledVector(pi,1).addScaledVector(j,A(-.7,.7)),it=V.clone().lerp(m.at(-2),A()),mt=P*A(.61,.87),ct=A(.53,1.09);r?o.add(it,z,et,P,mt,I,ct,.38,.29):O<4&&o.helix(it,z,et,P,mt,I,ct,li(R+c*.86+O*2.47))}}if(m.length>2){const R=m.at(-1);m.push(R.clone().add(new Qn(-R.x*.052,.12,-R.z*.052))),f.push(.008),e.tube(m,f,d===0?8:5,[.69,.89,.62],.117,p)}}}t.add(s(new fe(o.finish(),i),"Epiphytes • climbing ivy"))}function Cd(n){const t=new Yo,e=new Bo,i=9;for(let s=0;s<i;s++){const r=s*vo+n(-.29,.23),o=n(.47,.87),c=n(.43,.91),p=Vi(r,1,0),a=Vi(r+ci/2,1,0),l=[],u=[],h=n(-.32,.48),k=new wt(n(.76,1.29),n(.81,1.29),n(.64,1.03));for(let d=0;d<=10;d++){const E=d*.1,S=Vi(r+E*h,o*(.4*E+.6*E*E),c*li(E*2.32));if(d){const y=.174*(1.15-E)*(.69+.62*li(ci*E));for(const J of[-1,1]){const m=S.clone().lerp(l[d-1],J<0?.28:.69),f=a.clone().multiplyScalar(J).addScaledVector(p,.43+E*.27).addScaledVector(pi,.31-E*.45);t.add(m,f,pi,y,y*.44,k,.79+.38*E,.27)}}l.push(S),u.push(.011*(1.05-E))}e.tube(l.filter((d,E)=>E%2===0),u.filter((d,E)=>E%2===0),3,[.12,.17,.038])}const A=e.finish();return A.setAttribute("uv",new Xe(new Float32Array(A.attributes.position.count*2),2)),[t.finish(),A]}function fx(n,t,e,i,A,s,r){const o=n.attributes.position,c=n.attributes.normal,p=[];for(let u=0;u<5500&&p.length<(r?67:193);u++){const h=Math.floor(A(0,o.count)),k=new Qn().fromBufferAttribute(o,h),d=new Qn().fromBufferAttribute(c,h);if(k.y<.02||k.y>19.4||d.y<.56||vi(k.x*.18,.24*k.y,k.z*.18)<.42||k.z<0&&A()<.66)continue;const E=d.clone().lerp(pi,.46).normalize(),S=new ve().setFromUnitVectors(pi,E).multiply(new ve().setFromAxisAngle(pi,A(0,ci*2))),y=new Qn(A(.71,1.28),A(.69,1.2),A(.7,1.3)).multiplyScalar(A(.39,1.46));k.addScaledVector(d,-.026);const J=FA[Math.floor(A(0,FA.length))].clone().multiplyScalar(A(1.1,1.67));p.push([new re().compose(k,S,y),J])}const[a,l]=Cd(A);fl(t,a,e,p,"Epiphytes • fern banks",!0,s),fl(t,l,i,p,"Epiphytes • rachises",!1,s)}const{sin:DA,cos:zA,abs:Ud,hypot:Ix,max:Rx,floor:xx}=Math,jd=new Q(0,1,0),Us=[0,1,0],Il=(n,t)=>t[xx(n(0,t.length))],Tx=[7704889,5538869,7905860,4486448,5600567,9741372].map(xe),Wd=[6915887,5010985,7771699,4680753,9937210].map(xe),gx=[3830328,7311419,7704894,9083714].map(xe),Mx=[16773595,16771804,16243415,15128793].map(xe),qx=[0,0,1,.23,1,.99,0,.96];function bx(n,t,e,i,A,s){const r=A(0,tt),o=Lt(t,e,r),c=Xt(Il(A,Tx),A(.757,1.33)),p=wi+A(.011,.025),a=o(0,p,0);let l;for(let d=0;d<=26;d++){const E=.154+d*(tt-.308)/26,S=i*(.928+.086*DA(5*E+.317*r)+.057*zA(9*E+r)),y=.14*i*Rx(0,zA(E*2-.32))**3,J=o(DA(E)*S,p+y+A(-.007,.006),zA(E)*S*1.033),m=o(DA(E)*S*.637,p+.007+y*.32,zA(E)*S*.671);if(l){const f=Xt(c,d%2?.917:1);n.grass.tri(a,l.k,m,f,[Us,Us,Us],[Xt(f,.846),f,f],[0,.07,1,.67,0,.67]),n.grass.face(l.k,l.q,J,m,f,qx,[Us,Us,Us,Us]),d%3===0&&lt(n.grass,a,Ye(m,[0,.004,0]),.005,.001,Xt(f,1.42),3)}l={q:J,k:m}}if(!s)return;const u=Ht(t,e,i*.39,r,p+.059);lt(n.grass,[t,p-.13,e],u,.022,.015,Wd[3],4);const h=Il(A,Mx),k=A(.116,.173);for(let d=0;d<23;d++){const E=d*2.39996,S=d/23,y=k*(1-.74*S),J=k*(.43+.51*S),m=Lt(u[0],u[2],E),f=m(0,u[1]-.012,0),I=m(0,u[1]+J,y),x=m(-k*.223,u[1]+J*.28,y*.625),g=m(0,u[1]+J*.157,y*.59),R=m(k*.223,u[1]+J*.28,y*.625),T=Xt(h,A(1.11,1.92));n.grass.tri(f,x,g,T,null,null,[.5,0,0,.63,.5,.55]),n.grass.tri(x,I,g,T,null,null,[0,.63,.5,1,.5,.55]),n.grass.tri(f,g,R,T,null,null,[.5,0,.5,.55,1,.56]),n.grass.tri(g,I,R,T,null,null,[.5,.55,.5,1,1,.56])}for(let d=0;d<15;d++){const E=Ht(u[0],u[2],A(.009,.031),d*2.39996,u[1]+k*A(.49,.93));lt(n.grass,u,E,.011,.006,xe(16758306),3)}}function Vx(n,t){const e=[],i=[[-.338,2.48],[.24,1.73],[.711,2.87],[1.153,3.42],[1.863,1.32],[2.712,1.82],[3.36,2.37],[3.62,3.03],[3.98,2.37],[4.78,1.98],[5.06,3.96],[5.67,3.74]];for(const[A,s]of i){const r=Pe(A)-s;for(let o=0;o<t(21,46);o++){const[c,,p]=Ht(r*DA(A),r*zA(A),t(.22,2.93),t(0,tt),0),a=t(.126,.348);on(c,p)>wi-.23||p>26&&Ud(c)<5.9||e.some(l=>(l.x-c)**2+(l.z-p)**2<(.85*(a+l.r))**2)||(e.push({x:c,z:p,r:a}),bx(n,c,p,a,t,t()<.215&&a>.179))}}}function Cx(n,t,e,i){const A=e(.536,1.27),s=Il(e,gx);for(let r=0;r<9;r++){const o=r*2.399963+e(-.29,.27),c=Lt(t[0],t[2],o),p=Xt(s,e(.741,1.216)),a=e(.56,1.32)*A,l=e(.19,.89),u=l*e(.42,.924);let h;for(let k=0;k<5;k++){const d=k/4,E=.022+A*.011,S=.042*DA(d*3-o),y=E*(1-d**2.02),J=.052+a*l*d**1.72,m=t[1]+a*(d-u*d**2.71),f=c(S-y,m,J),I=c(S+y,m,J);h&&n.grass.face(h.L,h.R,I,f,p,[0,d-.25,1,d-.25,1,d,0,d]),h={L:f,R:I}}}if(i){const r=[t[0]+.11,t[1]+1.29*A,t[2]+.054],o=Ye(r,[.03,.195,.011]);lt(n.bark,t,r,.011,.009,[.78,1.37,.39],4),lt(n.bark,r,o,.033,.028,[1.49,.72,.36],6),lt(n.bark,o,Ye(o,[.01,.055,0]),.011,.004,1.74,4)}}function Ux(n,t,e,i){const A=[],s=[],r=(c,p,a)=>{const l=on(c,p);if(l<wi+.036||p>24&&Ud(c)<5.53||fr(c,p)<1.26||Ix(c,p)>46)return;const u=new Q(on(c-.3,p)-on(c+.3,p),.921,on(c,p-.3)-on(c,p+.3)).normalize(),h=new ve().setFromUnitVectors(jd,u).multiply(new ve().setFromAxisAngle(jd,i(0,tt))),k=new Q(a,a*i(.75,1.396),a*i(.77,1.16));A.push(new re().compose(new Q(c,l-.062,p),h,k)),s.push(new wt(...Il(i,Wd)).multiplyScalar(i(1.14,1.84)))};for(const{x:c,z:p,r:a}of e.solids)if(a>.35)for(let l=0;l<4;l++){const u=i(0,tt),h=a+i(.14,.83);r(c+DA(u)*h,p+zA(u)*h,i(.65,1.48))}for(let c=0;c<480;c++){const p=i(0,tt),a=Pe(p)+i(.09,11.31);r(a*DA(p),a*zA(p),i(.53,1.38))}const o=Cd(i);for(let c=0;c<2;c++){const p=new UA(o[c],Gr(n.time,!!c),A.length);for(let a=0;a<A.length;a++)p.setMatrixAt(a,A[a]),c||p.setColorAt(a,s[a]);p.name=c?"Wood fern • stems":"Wood fern • pinnate leaves",p.castShadow=!c,p.receiveShadow=!0,p.userData.noBake=!0,p.computeBoundingSphere(),t.add(p)}}function jx(n,t,e,i){const A=ce(5492734);Vx(t,A);for(let s=0;s<133;s++){const r=A(.243,tt-.23),c=s%6===0?SA(r):Pe(r);for(let p=0;p<A(5,22);p++){const[a,,l]=Ht(c*DA(r),c*zA(r),A(.15,1.35),A(0,tt),0),u=on(a,l);u<wi-.366||u>wi+.35||Cx(t,[a,u-.035,l],A,s%5===0&&A()>.57)}}Ux(n,e,i,A)}const{PI:Iu,sin:Ci,cos:Zr,min:Fo,max:Gd,hypot:Rl,abs:Wx,floor:Kd}=Math,Hi=Iu*2,Ru=2.39996323,JA=Q,Qr=new JA(0,1,0),xu=(n,t)=>t[Kd(n(0,t.length))],Od=[{name:"Alder",range:[5211448,4551476,4618562,3761453,6917433],radius:.024,reach:.345},{name:"Birch",range:[9022783,8624689,6068279,8891221],radius:.015,reach:.223},{name:"Willow",range:[6261827,7708740,6522936,6917171],radius:.039,reach:.436},{name:"Maple",range:[12606492,12212e3,13140258,14261543,12670756],radius:.026,reach:.401}];function Tu(n,t,e,i,A,s=7){let r,o=0;const c=A(0,Hi);let p=[1,0,0];for(let a=0;a<t.length;a++){const l=t[a],u=e[a],h=r;r=[];const k=nn(ni(t[Fo(a+1,t.length-1)],t[Gd(0,a-1)])),d=nn(lA(p,k));p=nn(lA(k,d));const E=a?Rl(...ni(l,t[a-1])):0,S=Hi*.5*(e[0]+e[Fo(1,e.length-1)]);for(let y=0;y<=s;y++){const J=y*Hi/s,m=1+.128*Ci(J*3+c-.23*a)+.082*Zr(J*7+.4*a),f=Ye(en(p,Ci(J)),en(d,Zr(J))),I=Ye(l,en(f,u*m)),x=Xt(i,m*(.75+.235*be(-.02,.69,I[1])));if(r.push({m:I,norm:f,c:x}),y&&a){const g=[h[y-1],h[y],r[y],r[y-1]],R=(y-1)*S/s,T=y*S/s;n.face(...g.map(q=>q.m),1,[R,o,T,o,T,o+E,R,o+E],g.map(q=>q.norm),g.map(q=>q.c))}}o+=E}}function Gx(n,t,e=!1){const i=new Yo,A=new Bo,s=n(0,Hi),r=[.103,.068,.025],o=e?1:t===1?7:9;e||A.tube([new JA,new JA(0,.7,0)],[.033,.012],4,r);for(let p=0;p<o;p++){const a=s+Ru*p,l=n(.83,1.21),u=new JA(Ci(a),0,Zr(a)),h=new JA(Zr(a),0,-Ci(a)),k=new JA(0,e?0:(p+.21)/o*.71,0),d=e?-2.19:t===2?n(-.5,.33):n(-.083,.53),E=m=>k.clone().addScaledVector(u,l*m*(e?.225:1)).addScaledVector(h,.126*Ci(2.04*m)).addScaledVector(Qr,d*m+(e?.172:.21)*Ci(Iu*m)),S=e?6:3,y=Array.from({length:S+1},(m,f)=>E(f/S));A.tube(y,y.map((m,f)=>.016*(1.18-f/S)),3,r);const J=e?21:t===1?11:13;for(let m=0;m<J;m++){const f=(m+n(.21,.74))/J,I=E(f),x=h.clone().multiplyScalar((m%2?-1:1)*n(.55,1.16)).addScaledVector(u,n(.16,.83)+.39*f).addScaledVector(Qr,e?n(-2.22,-.76):t===2?n(-1.14,-.13):n(-.61,.33)),g=Qr.clone().addScaledVector(u,n(-.72,.61)).addScaledVector(h,n(-.7,.7)),R=n(.174,.354)*(t===2?1.23:t===1?.852:1)*(1-.255*f),T=R*(t===2?.26:n(.49,.74)),q=new wt(n(.83,1.26),n(.944,1.2),n(.76,1.22));i.add(I,x,g,R,T,q,n(.67,1.33)*(.9+.41*f),n(.17,.354))}}const c=A.finish();return c.setAttribute("uv",new Xe(new Float32Array(c.attributes.position.count*2),2)),[i.finish(),c]}function Kx(n,t,e,i){const{x:A,z:s,y:r,h:o,type:c,a:p}=t,a=Od[c],l=c===2,u=c===1?n.birch:n.bark,h=a.radius*o*i(.82,1.19),k=l?i(.13,.302):i(.03,.148),d=l?p+Iu+i(-.52,.52):i(0,Hi),E=i(.871,1.47),S=[],y=[];let J=0;for(const R of[-.026,.028,.133,.285,.416,.548,.646,.721,.84,.923]){const T=Ht(A,s,o*Gd(0,R)*(k+.043*Ci(R*6.2)),d+.34*Ci(10*R),r+R*o);J>1&&(T[2]+=i(-.009,.009)*o,T[0]+=i(-.009,.009)*o),S.push(T),y.push(h*[1.92,1.34,1,.92,.815,.739,.628,.446,.31,.061][J++])}Tu(u,S,y,E,i,o>9?11:7),t.r=h;for(let R=0;R<(l?9:5);R++){const T=R*Ru+i(-.23,.23),q=h*i(3.46,6.55),b=[S[1]];for(const V of[.29,.61,1]){const U=Ht(A,s,V*q,T+.27*Ci(V*4),0);U[1]=on(U[0],U[2])+h*(.53-.91*V),b.push(U)}Tu(n.bark,b,[.77*h,.494*h,.275*h,.028*h],E,i,6)}const m=new wt(xu(i,a.range)),f=o<6?7:c===1?13:16,I=o*a.reach,x=i(0,Hi),g=(R,T,q,b,V=!1)=>{const U=V?Qr:new JA(...T).normalize(),j=new ve().setFromUnitVectors(Qr,U).multiply(new ve().setFromAxisAngle(Qr,i(0,Hi))),w=new JA(i(.82,1.25),V?i(.6,1.73):i(.62,1.03),i(.82,1.21)).multiplyScalar(q),Z=new re().compose(new JA(...R),j,w);e[V?4:c].push([Z,b.clone().multiplyScalar(i(.75,1.28))])};for(let R=0;R<f;R++){const T=R/(f-1),q=x+R*Ru+i(-.39,.39),b=Fo(8,3+Kd(5.63*T)),V=S[b],U=I*(1-T*.632)*i(.69,1.16),j=Ht(V[0],V[2],U,q,r+o*(.53+.438*T+i(-.08,.04))),w=Ht(V[0],V[2],U*.43,q+i(-.41,.41),V[1]+(j[1]-V[1])*.44),Z=Ht(V[0],V[2],U*.755,q+i(-.22,.22),j[1]-(l?-.46:.19)),O=y[b]*i(.291,.536);Tu(u,[V,w,Z,j],[O,.71*O,.47*O,.114*O],E,i,5);const P=o<6?3:4,z=m.clone().multiplyScalar((.91+.41*T)*i(.85,1.207));for(let et=0;et<P;et++){const it=et?q+i(.56,1.64)*(et%2?1:-1):q,mt=et===1?w:Z,ct=et?Ht(mt[0],mt[2],I*i(.18,.415),it,mt[1]+I*i(-.08,.29)):j;et&&lt(u,mt,ct,O*.45,O*.067,E,4);const ft=(.216+Fo(.91,.053*o))*i(.87,1.21),H=[Ci(it)*.56,i(.45,.93),Zr(it)*.56];if(g(ct,H,ft,z),l&&et<3)for(let Y=0;Y<i(2,5);Y++){const at=Ht(ct[0],ct[2],i(.08,.84),i(0,Hi),ct[1]+i(-.04,.42));lt(n.bark,ct,at,.027,.009,E,3),g(at,null,ft*i(.85,1.46),z,!0)}}}g(S.at(-1),[.15,1,.13],Fo(1.33,o*.124),m)}function Ox(n,t,e,i){const A=ce(2658553),s=(c,p,a,l)=>{const u=p*Ci(c),h=p*Zr(c),k=on(u,h,p,c);return k<-.09||h>25&&Wx(u)<7.7||fr(u,h,p,c)<1.51||n.rooms.some(d=>Rl(d.x-u,d.z-h)<d.r+(a>8?2.87:1.9))||i.trees.some(d=>Rl(d.x-u,d.z-h)<.15*(a+d.h)+.48)||i.solids.some(d=>Rl(d.x-u,d.z-h)<d.r*.78)?!1:(i.trees.push({x:u,y:k,z:h,h:a,a:c,type:l}),!0)};for(const c of[.52,1.59,2.86,3.63,4.97,5.87])for(let p=0;p<24;p++){const a=c+A(-.113,.115);if(s(a,Pe(a)+A(.18,1.83),A(9.6,14.08),2))break}for(let c=0;c<680&&i.trees.length<108;c++){const p=A(.208,Hi-.212),a=c%3===0,l=a?Pe(p)+A(.41,2.635):A(38.9,50.83),u=xu(A,[0,0,0,1,1,1,1,1,3]),h=(a?A(5.04,12.2):A(8.27,19.47))*(u===3?.782:1);s(p,l,h,u)}for(let c=0;c<320&&i.trees.length<180;c++){const p=A(.233,Hi-.243),a=c%2?Pe(p)+A(.84,10.68):A(38,54);s(p,a,A(2.73,6.8),xu(A,[0,0,1,1,3]))}const r=Array.from({length:5},()=>[]);for(const c of i.trees)Kx(t,c,r,A),i.solids.push({x:c.x,z:c.z,r:c.r*1.48+.265});const o=[Gr(n.time),Gr(n.time,!0)];for(const[c,p]of r.entries()){if(!p.length)continue;const a=Gx(A,c===4?2:c,c===4);for(let l=0;l<2;l++){const u=new UA(a[l],o[l],p.length);u.name=(c===4?"Willow skirts":Od[c].name)+(l?" • twigs":" • leaf sprays");for(const[h,[k,d]]of p.entries())u.setMatrixAt(h,k),l||u.setColorAt(h,d);u.castShadow=!l,u.receiveShadow=!0,u.userData.noBake=!!l,u.computeBoundingSphere(),e.add(u)}}console.log("Pool grove: "+i.trees.length+" trees • "+r.map(c=>c.length).join("/")+" shoots")}const gu=(n,t,e)=>n.map((i,A)=>Vn(i,t[A],e));function wx(n){let i;for(let A=0;A<=136;A++){const s=[];for(let r=0;r<=480;r++){const o=tt*r/480,c=47.45*A/136,p=c*jt(o),a=c*Yt(o),l=on(p,a,c,o),u=[p,l,a],h=nn([on(p-.16,a)-on(p+.16,a),.32,on(p,a-.16)-on(p,a+.16)]),k=1-be(-.28,.28,l),d=1-be(.52,1.27,fr(p,a,c,o)+.18*jt(3*p+1.4*a)),y=Xt(gu(gu([.99,1.12,.994],[1.64,.856,.714],d),[.67,.926,1.131],k),.94+.16*jt(p*1.73+a)*Yt(p*.47-a*.78));if(s.push({p:u,norm:h,tint:y}),!i||!r)continue;const J=[i[r-1],s[r-1],s[r],i[r]];(l<-.18?n.dark:n.bed).face(...J.map(f=>f.p),1,null,J.map(f=>f.norm),J.map(f=>f.tint))}i=s}}function wd(n,t,e,i,A,s,r,o=!1,c=1,p=!1,a=1){const l=A>.66?10:A>.23?7:5,u=r(0,tt),h=Lt(t,i,u),k=r(.54,.98),d=r(-.18,.18),E=Array.from({length:l},(m,f)=>[tt*(f+r(-.16,.16))/l,r(.84,1.16),r(-.085,.08)]),S=p?[[-.4,.79],[.15,1],[.43,.91],[.49,.52],[.48,0]]:A>.203?[[-.74,.87],[-.08,1],[.57,.86],[.919,.526],[1,0]]:[[-.51,.87],[.41,1],[.86,.59],[.98,0]];A*=a,s*=a;let y;const J=Xt([.77,.82,.888],c*r(.65,1.34));for(const[m,f]of S){const I=E.map(([x,g,R])=>{const T=jt(x)*g*f*r(.935,1.063),q=Yt(x)*g*f,b=h(A*(T+m*d),e+s*(m+(p?.29:1)*f*(R+d*q)),A*k*q),V=nn([jt(u+x)*f,m*1.34,Yt(u+x)*f]);return{p:b,norm:V}});if(y)for(let x=0;x<l;x++){const g=(x+1)%l,R=[y[x],y[g],I[g],I[x]],T=o&&(m>.89||m>.53&&r()<.3),q=T?n.moss:n.dark,b=nn(lA(ni(R[1].p,R[0].p),ni(R[3].p,R[0].p))),V=Xt(T?[.83,1.248,.514]:J,r(.846,1.08)),U=R.map(j=>Xt(V,.53+.47*be(wi-.149,wi+.31,j.p[1])));q.face(...R.map(j=>j.p),1,null,R.map(j=>nn(gu(j.norm,b,.586))),U)}y=I}}function Zx(n,t,e){for(let i=0;i<158;i++){const A=e(0,tt),s=e()<.33,r=e(.26,1.98)**1.25,o=(s?SA(A):Pe(A))+e(-1.87,1.29),c=o*jt(A),p=o*Yt(A);if(!(p>25&&hn(c)<7.7))for(let a=0;a<e(5,12);a++){const l=a===0?r:r*e(.119,.59),u=e(0,tt),h=a?r*e(.48,1.85):0,k=c+h*jt(u),d=p+h*Yt(u);if(d>24&&hn(k)<6.3||fr(k,d)<1.066)continue;const E=l*e(.446,1.15),S=on(k,d),y=n.trailScale?.(k,d,l*1.27)??1;wd(n,k,S-.09*E*y,d,l,E,e,l>.46&&e()<.635,1,!1,y),E>.673&&S+E>.71&&t.solids.push({x:k,z:d,r:l*.83+.25,walkRadius:y*E>.54?l*y*.83+.25:0})}}for(let i=0;i<5100;i++){const A=e(0,tt),s=i%5===0?SA(A)+e(-.46,4.74):Pe(A)+e(-5.61,5.33),r=s*jt(A),o=s*Yt(A);if(o>21&&hn(r)<6.34)continue;const c=e(.018,1)**2.5*.21+.038;wd(n,r,on(r,o),o,c,c*e(.526,.954),e,!1,e(1,2.7))}}function Qx(n,t,e){const i=n.grove={solids:[],trees:[]};if(wx(t),Zx(t,i,ce(341199)),Ox(n,t,e,i),jx(n,t,e,i),t.trailScale){for(const A of i.solids)A.r=A.walkRadius??A.r;i.solids=i.solids.filter(A=>A.r>0)}t.flush()}const{sin:js,cos:Nr,min:Nx,abs:Mu,PI:qu}=Math,Px=.82,Do=(n,t,e)=>Lt(n.x+e*js(t),n.z+e*Nr(t),t),Lx=[.89,.69,.55];function zo(n,t,e,i,A,s,r,o,c,p=!1){const a=t(e,A,r),l=t(e,s,r),u=t(i,A,r),h=t(i,s,r),k=t(e,A,r-o),d=t(e,s,r-o),E=t(i,A,r-o),S=t(i,s,r-o),y=(i-e)*s,J=m=>Xt(c,m);n.face(a,l,h,u,c,p?[0,A,0,s,y,s,y,A]:null,null,[J(.72),c,c,J(.72)]),n.face(k,E,S,d,J(.56)),n.face(l,d,S,h,J(.78)),n.face(u,E,k,a,J(.51)),n.face(a,k,d,l,J(.85)),n.face(h,S,E,u,J(.68))}function Zd(n,t,e){const{x:i,z:A,hub:s,outer:r,steps:o,rise:c,floors:p,rot:a,H:l,r:u}=t,h=(y,J,m)=>Ht(i,A,J,a+y,m),k=s+.015,d=r+.009,E=pA+(p-1)*c,S=t.damage?E+1.49:l+.15;At(n.dark,i,A,[[.23,k+.1],[1.02,k+.1],[1.17,k],[S,k],[S+.06,0]],20,.72);for(let y=0;y<p;y++){const J=pA+c*y,m=(I,x,g,R,T,q)=>At(I,i,t.z,[[g,x],[g+T,x],[g+T,x-R]],56,q),f=t.bays*5;for(let I=0;I<f;I++){const x=tt*I/f,g=tt*(I+1)/f,R=y&&t.damage&&Mu(We(a+x-t.damage.angle))<1.21,T=u-.66,q=y?r:s;if(R)for(let b=0;b<3;b++){const V=x+(g-x)*b/3;zo(n.bark,h,V,V+(g-x)/3-.001,q,T-e(.016,.244),J-e(0,.02),.17,Xt(Lx,e(.93,1.63)),!0)}else zo(n.terrace,h,x,g,q,T,J-e(0,.008),.289,e(.76,1.041));if(y&&I%2===0){const b=Lt(i,A,a+x);N(n.bark,b,0,J-.518,(T+q)*.5,.19,.287,T-q+.11,.86),N(n.iron,b,0,J-.53,q+.115,.217,.312,.094,.64)}}if(y){for(let I=0;I<12;I++)zo(n.terrace,h,-rn+2*rn*I/12,-rn+2*rn*(I+1)/12,s,r,J,.26,.91);m(n.dark,d+.03,J-.35,.105,.335,.69),At(n.trim,i,A,[[J-.098,r-.028],[J+.01,r-.034],[J+.016,r+.12]],56,.83)}for(const I of[0,1]){const x=J+(I?.23:.038);At(I?n.brass:n.trim,i,A,[[x,k],[x+.033,k+.107],[x+.108,k+.091],[x+.137,k]],24,.78)}if(y||p>1){for(let I=0;I<30;I++){const x=rn+Jr*I/30,g=x+Jr/30,R=r+.057,T=I%5===0;lt(n.iron,h(x,R,J),h(x,R,J+.985),T?.048:.026,T?.048:.024,Px,4),lt(n.bark,h(x,R,J+.994),h(g,R,J+.994),.067,.067,1.09,6),I%5===0&&lt(n.brass,h(x,R,J+.82),h(x,R,J+.91),.069,.069,.84,6)}lt(n.iron,h(-rn,d,J),h(-rn,d,J+1.036),.056,.056,.83,6)}if(y===p-1){t.damage?(At(n.trim,i,A,[[S-.42,s+.057],[S-.211,s+.2],[S+.1,s+.18],[S+.115,0]],20,.89),At(n.moss,i,A,[[S+.088,s+.15],[S+.17,s+.06],[S+.196,0]],20,.93)):(At(n.dark,i,A,[[l-.08,s],[l-.075,u-.39],[l+.04,u+.04]],48,.86),m(n.trim,u-.91,l-.38,.28,.29,.72));continue}for(let I=0;I<o;I++){const x=rn+Jr*I/o,g=x+Jr/o,R=J+c*(I+1)/o;zo(n.trim,h,x-.003,g+.002,s-.016,d,R,.337,e(.64,.92)),zo(n.dark,h,x-.005,x+.005,s+.017,d+.01,R+.008,.057,.85),I%12===0&&lt(n.dark,h(x,s-.006,R-.863),h(x,r-.47,R-.241),.152,.107,.83,5),I%6===0&&lt(n.iron,h(x,r-.06,R-.05),h(x,r-.06,R+.857),.035,.029,.73,5),lt(n.brass,h(x,r-.06,R+.842),h(g,r-.06,R+.842+c/o),.046,.046,.86,6)}}}function Bx(n,t,e,i){const A=Do(t,t.rot,t.hub+.015),s=i+1.577,r=t.hub<1?.78:1,o=(h,k,d)=>A(h*r,s+k*r,d),c=(h,k,d)=>o(k*Nr(h),k*js(h),d);for(let h=0;h<16;h++){const k=tt*(h+.5)/16,d=k+tt/16;n.iron.tri(o(0,0,.051),c(k,.368,.051),c(d,.368,.051),.9);for(const[E,S,y,J,m,f]of[[n.brass,.287,.305,.049,.073,1.34],[n.brass,.305,.318,.073,.058,.92],[n.copper,.318,.391,.058,.067,.83],[n.brass,.391,.41,.067,.035,1.09],[n.dark,.41,.414,.035,-.129,.82]])E.face(c(k,S,J),c(k,y,m),c(d,y,m),c(d,S,J),f);if(!(h%2)){const E=c(k+qu/16,.357,.064);lt(n.brass,E,c(k+qu/16,.357,.091),.022,.004,1.1,5)}}const p=["I","II","III","IV","V","VI"][e],a=(h,k,d,E,S=.013)=>lt(n.brass,o(h,k,.068),o(d,E,.068),S,S,1.94,6),l=(h,k)=>a(h-.042,k,h+.042,k,.009);let u=-[...p].reduce((h,k)=>h+(k==="I"?.116:.231),0)*.5;for(const h of p)h==="I"?(u+=.058,a(u,-.133,u,.133,.018),l(u,.133),l(u,-.133),u+=.058):(u+=.1155,a(u-.093,.133,u,-.139,.019),a(u+.096,.133,u,-.139),l(u-.093,.133),l(u+.096,.133),u+=.1155)}function vx(n,t,e,i){const{x:A,z:s,r,bays:o,rot:c,rise:p,outer:a,H:l,damage:u,floors:h}=t,k=pA+e*p,d=k+p-.28,E=(S,y,J)=>Ht(A,s,y,S,J);for(let S=0;S<o;S++){const y=c+tt*(S+.5)/o,J=Do(t,y,r-.82),m=p-.38,f=u&&(e===h-1||Mu(We(y-u.angle))<2.33*e/h+.96);if(f&&e<h-1){const I=Do(t,y,r-1.106),x=d-.165;N(n.bark,I,0,k,0,.238,x-k+.13,.236,.98),N(n.trim,I,0,k,0,.342,.231,.364,.633);for(const g of[k+.223,x-.19])N(n.iron,I,0,g,0,.272,.081,.272,.88);for(const g of[-1,1])lt(n.bark,I(0,x-.914,0),I(g*.94,x+.136,-.097),.098,.083,.97,4);lt(n.bark,I(0,x-1.22,0),I(0,x+.084,-Nx(1.72,r-a-1.15)),.137,.12,.96,4),S%2===1&&Zn(n,{x:A,z:s,r:r-1.113},y,x,1.66,.56,-.093,i,!1)}if(f){if(e){const I=r-.66-.143,x=y+tt/o;for(let g=0;g<4;g++){const R=y+tt/o*g/4;lt(n.bark,E(R,I,k),E(R,I,k+i(.318,.419)),.033,.023,.77,5)}lt(n.bark,E(y,I,k+.347),E(x,I,k+.347),.036,.029,.85,5)}}else{const I=J(0,0,0),x=k+m-.68;if(At(n.trim,I[0],I[2],[[k,.273],[k+.172,.27],[k+.276,.184],[k+.39,.152],[x,.152],[x+.125,.222],[x+.27,.232],[x+.312,.289],[x+.469,.31]],8,i(.69,.85),y,y+tt,!1),N(n.dark,J,0,x+.451,0,.643,.205,.66,.919),r>5.9){let g=E(y,r-.904,d-1.72);for(let R=1;R<=8;R++){const T=R*qu/16,q=E(y,r-.904-(r-a-1.08)*(1-Nr(T)),d-1.72+1.65*js(T));lt(n.trim,g,q,.147,.14,.72,6),g=q}}if((S+e)%3===0){const g=J(0,0,-.56);lt(n.iron,J(0,k+2.173,-.081),J(0,k+2.309,-.56),.045,.041,.89),cA(n,g[0],k+2.309,g[2],.75,y)}}}if(!u)for(let S=0;S<o;S++){const y=c+tt*(S+.5)/o,J=Lt(A,s,y);N(n.bark,J,0,d-.29,(r+a-.74)*.5,.182,.29,r-a-.72,.84)}}const Qd=[6892839,3360581,9721901,3161426,7168827,4859941].map(xe);function Hx(n,t,e,i){for(const s of[-1,1])N(n.bark,t,s*.783,e,0,.082,2.23,.446,.8);N(n.bark,t,0,e,.209,1.52,2.21,.054,.63),N(n.trim,t,0,e+.035,.004,1.78,.133,.548,.63);for(let s=0;s<5;s++){const r=e+.175+s*.494;if(N(n.bark,t,0,r,0,1.52+.14,.066,.491,1.2),s===4)break;let o=-.732;for(;o<.596;){const c=i(.063,.142),p=i(.192,.392),a=i(-.175,-.109),l=Qd[Math.floor(i(0,Qd.length))];i()>.15&&(N(n.iron,t,o+c*.5,r+.065,a+.125,c-.006,p,.261,Xt(l,7.4)),i()<.73&&N(n.brass,t,o+c*.5,r+p*.76,a-.008,c*.94,.022,.016,.74)),o+=c}}}function Yx(n,t,e,i,A){if(A>3)return TR(n,t,e,A);if(A===0)return Hx(n,t,e,i);if(A===1){const c=t(0,e,0);At(n.dark,c[0],c[2],[[e,.43],[e+.18,.42],[e+.25,.23],[e+.84,.205],[e+.919,.403],[e+1.036,.42],[e+1.037,0]],10,.861);const p=e+1.52;for(let a=0;a<3;a++){const l=u=>t(.49*Nr(u),p+.49*js(u)*Nr(a*1.13),.49*js(u)*js(a*1.13));for(let u=0;u<24;u++)lt(a===1?n.copper:n.brass,l(tt*u/24),l(tt*(u+1)/24),.023,.023,1.1,4)}At(n.brass,c[0],c[2],[[p-.149,0],[p-.11,.103],[p,.146],[p+.11,.106],[p+.148,0]],10,.79);return}const s=A===2?.492:.839;for(const c of[-.73,.73])N(n.bark,t,c,e,0,.123,s,.411,.73,.83),N(n.dark,t,c,e,0,.209,.136,.531,.63);N(n.bark,t,0,e+.171,.079,1.56,.119,.091,.84);for(const c of[-1,1])N(n.bark,t,0,e+s,c*.159,1.92,.091,.313,1.09);if(A===2)return;for(let c=0;c<3;c++){const p=e+s+.091+c*.084,a=i(-.12,.04);N(n.bark,t,-.28,p,a,.49,.08,.32,Xt([1.13,.67,.29],i(.87,1.74))),N(n.trim,t,-.28,p+.016,a-.009,.45,.049,.312,.81)}const r=t(.51,0,0),o=e+s+.093;At(n.copper,r[0],r[2],[[o,.071],[o+.041,.139],[o+.211,.162],[o+.322,.081],[o+.385,.073],[o+.414,.096],[o+.42,.061],[o+.36,.061]],14,.93)}const Nd=[5338677,8558645,4346664,7426594].map(xe);function Pd(n,t,e,i,A){for(let s=0;s<8;s++){const r=2.4*s,o=i(.48,1.16)*A,c=A*i(.47,.96),p=js(r),a=Nr(r),l=(h,k)=>t(p*h*c+k*a,e+o*h*(1.98-1.39*h),a*h*c-k*p),u=Xt(Nd[s%3],i(.88,1.68));for(let h=0;h<7;h++){const k=(h+.75)/8,d=l(k,0),E=l(k+.12,0),S=(1-k*k)*.176*A;for(const y of[-1,1]){const J=l(k+.24,y*S),m=l(k+.095,y*S*.68);n.foliage.face(d,m,J,E,Xt(u,.57+k*.78),[0,0,.33,.63,.5,1,1,.11])}}}}function Fx(n,t,e,i){const{x:A,z:s,bays:r,rot:o,r:c,outer:p,damage:a}=t,l=pA+t.rise*e,u=c-.79-p;for(let h=1;h<r;h++){const k=o+tt*h/r,d=a&&Mu(We(k-a.angle))<2.29,E=h%3===0&&u>2.57&&(!a||!d);if(E){const f=(t.id+e+Math.floor(h/3))%8,I=t.id===13&&e===1?f%4:f,x=Do(t,k,c-1.347);Yx(n,x,l,i,I),t.props.push({floor:e,angle:k,inner:c-2.02,width:1.24})}if(!d&&i()>.24)continue;const S=k+(i()<.5?-1:1)*.235*tt/r,y=c-(u>2.86?1.46:1.14),J=Do(t,S,y);if(!E&&((!a||e===0||e<t.floors-2)&&Zn(n,{x:A,z:s,r:c-.863},S,l+t.rise-.322,i(1.066,t.rise-.64),i(.58,1.08),u<2.22?-.071:-.27,i,!1),Pd(n,J,l,i,i(.63,u<2.22?.84:1.17)),d))for(let f=0;f<3;f++){const I=J(i(-.91,.93),0,i(-.31,.19));Pd(n,Lt(I[0],I[2],k+f*1.25),l,i,i(.4,.82))}const m=d?31:7;for(let f=0;f<m;f++){const I=d&&u>2.85?.94:.51,x=i(.064,.53)*I,g=x*i(.25,.87),R=i(-1.05,1.05),T=i(-.66,.45)*I,q=J(R,0,T),b=Math.abs(Math.hypot(q[0]-A,q[2]-s)-(p+t.radius)*.5),V=Lt(q[0],q[2],k+i(-2,2)),U=d&&f<5?I*.27:0;Qe(f%4?n.dark:n.moss,V,0,l-.032,0,x,b<.72?Math.min(.137,g+U):g+U,x*i(.63,1.7),i(.56,1.09),i,.32)}for(let f=0;f<31;f++){const I=i(-1.5,1.5),x=i(-Math.min(2.83,u-.42),.37),g=J(I,0,x),R=Lt(g[0],g[2],i(0,tt)),T=i(.021,.065),q=l+.01,b=Xt(Nd[f%4],i(.64,1.36));n.foliage.face(R(0,q,-T*1.53),R(-T,q+.012,.04),R(0,q+.034,T*1.86),R(T,q+.018,0),b,[0,0,.33,.51,.5,.82,1,0])}}}function Dx(n,t){const e=ce(67321+t.id*71);t.props=[],t.damage&&Zd(n,t,e),n.flush();const i=n.trim.parent,A=i.children.length;t.damage||Zd(n,t,e);for(let s=0;s<t.floors;s++)(!t.damage||s<t.floors-1)&&Bx(n,t,s,pA+s*t.rise),vx(n,t,s,e),Fx(n,t,s,e);n.flush(),t.furnishings=i.children.slice(A);for(const s of t.furnishings)s.userData.interiorDetail=!0}const{sin:zx,cos:Xx,abs:Ld,ceil:Bd,hypot:Xo,atan2:vd}=Math;function xl(n,t,e,i,A){const[s,,r]=t;Zn(n,{x:0,z:0,r:Xo(s,r)},vd(s,r),t[1],e,i,.055,A,!0)}function _x(n,t,e){const{a:i,points:A,end:s}=t,r=Lt(0,0,i),o=p=>-1.03-1.27*(1-Ld(p-148)/19);function c(p,a){const[l,,u]=p,[h,,k]=a,d=Xo(l-h,u-k),E=o(Xo(l,u)),S=o(Xo(h,k));n.dark.face([l,E,u],[h,S,k],a,p,.65);const y=Bd(d/.63);for(let J=0;J<y;J++){const m=(J+.5)/y,f=E+(S-E)*m,I=l+(h-l)*m,x=u+(k-u)*m,g=Lt(I,x,vd(u-k,h-l)),R=4;for(let T=0;T<R;T++){const q=d/y*e(.94,1.33),b=e(.67,1.19)*(-f/R),V=f*(1-T/R);Qe(T===3&&e()<.34?n.moss:n.dark,g,0,V,-.067,q,b,.77,e(.59,1.04),e,.373)}if(e()<.26&&Xo(I,x)>149.5){xl(n,[I,-.16,x],e(2.6,11.4),e(.47,1.36),e);let q=g(0,-1.04,0);for(let b=1;b<=7;b++){const V=g(.28*zx(1.3*b),-1.04-b*.81,.45+.38*Xx(.92*b));lt(n.bark,q,V,.034*(8-b),.034*(7.1-b),.711,6),q=V}}}}for(let p=1;p<A.length;p++){const[a,l,u]=A[p-1],[h,k,d]=A[p],E=r(l,0,a),S=r(u,0,a),y=r(k,0,h),J=r(d,0,h),m=Math.max(1,Bd((h-a)/1.44));for(let f=0;f<m;f++){const I=q=>{const b=a+(h-a)*q;return[r(l+(k-l)*q,0,b),r(u+(d-u)*q,0,b)]},[x,g]=I(f/m),[R,T]=I((f+1)/m);n.terrace.face(x,R,T,g,e(.603,.845),[l,a,k,h,d,h,u,a])}n.dark.face(r(l,o(a),a),r(u,o(a),a),r(d,o(h),h),r(k,o(h),h),.59),c(E,y),c(J,S),p===A.length-1&&c(y,J)}for(const p of[-1,1]){lt(n.dark,r(p*1.22,-16.35,138.1),r(p*1.15,-1.45,s-3.37),1.64,.877,.86,9),lt(n.brass,r(p*1.36,-14.37,138.52),r(p*1.12,-1.54,s-3.362),.258,.178,1.08,7);for(let a=0;a<6;a++){const l=141+a*.825;if(a>2&&p===1)break;N(n.dark,r,p*2.28,-.3,l,.487,.661,.85,.843),Qe(n.trim,r,p*2.28,.321,l,.541,e(.12,.67),.83,.845,e,.271)}}for(let p=0;p<530;p++){const a=e(144,s-1),[l,u]=yo(t,a),h=e(l+.24,u-.24),k=Ld(h)>2.04&&a>148,d=k?e(.106,.875):e(.028,.135),[E,,S]=r(h,0,a),y=Lt(E,S,e(0,tt));Qe(k&&p%4===1?n.moss:p%4?n.dark:n.trim,y,0,-d*.16,0,d,d*e(.333,k?.971:.438),d*e(.636,1.425),e(.421,.961),e,.259)}for(let p=0;p<32;p++){const a=e(143,s-3.67);let l=e(-2,2);for(let u=0;u<11;u++){const h=a+u*.199,[k,d]=yo(t,h),E=.023*(1.04-u/12),S=l+e(-.233,.233);if(S<k+.38||S>d-.38)break;n.linen.face(r(l-E,.008,h),r(l+E,.008,h),r(S+E,.008,h+.199),r(S-E,.008,h+.199),[.051,.044,.026]),l=S}}}const{sin:bu,cos:Vu}=Math;function Tl(n,t,e,i,A,s,r){const o=i*3.55,[c,,p]=t(o,0,e);r.push({x:c,z:p,r:1.28});const a=A?6.84:2.71;for(let l=0;l<Math.ceil(a/.482);l++){const u=l===0?2.11:l<3?1.781:1.45;for(const h of[-1,1]){const k=l*.482;Qe(l%6===1?n.trim:n.dark,t,o+h*u*.242,k-.036,e,u*.504,.532,1.791,s(.61,.98),s,.091)}}for(const l of[-1,1]){const u=t(o+l*.467,0,e+.89);At(n.trim,u[0],u[2],[[0,.31],[.74,.272],[.88,.184],[a,.182],[a+.14,.243],[a+.247,.285]],9,.77),At(n.gold,u[0],u[2],[[.78,.287],[.85,.279],[.874,.21]],12,.88)}if(A){N(n.trim,t,o,a+.06,e,1.95,.437,2.27,.792),N(n.gold,t,o,a+.34,e,1.984,.095,2.31,.82);const l=i===1?4:7;for(let u=0;u<l;u++){const h=u*.133+.066,k=(E,S,y)=>t(i*((3.55+S)*Vu(h)-E*bu(h)),a+.51+(3.55+S)*bu(h)+E*Vu(h),e+y),d=(E,S,y)=>k(E,S,-i*y);Qe(u%3?n.trim:n.dark,d,0,-.731,0,.511,1.43,1.741,s(.65,1),s,u===l-1?.32:.089)}xl(n,t(o,a+.35,e+1.16),s(4.3,6.77),2.04,s)}else{for(let l=0;l<8;l++)Qe(l%4?n.dark:n.moss,t,o+s(-.47,.47),a+.058,e+s(-.57,.57),.76,s(.35,1.047),.69,.711,s,.32);xl(n,t(o,a+.41,e+.95),2.4,1.47,s)}}function Cu(n,t,e,i,A,s,r){const o=Lt(0,0,t),c=-8.81;lt(n.dark,o(0,-20.14,137),o(0,c-1,e),1.89,1.321,.654,9),lt(n.trim,o(.08,-4.56,139),o(.08,c-.315,e),1.246,.93,.721,9);const[p,,a]=o(0,0,e);At(n.dark,p,a,[[c-6.42,0],[c-5.86,1.3],[c-2.46,1.88],[c,2.11],[c+.34,2.84],[c+.67,2.69],[c+.71,0]],12,.763),At(n.gold,p,a,[[c-2.77,1.916],[c-2.48,1.962]],12,.66);for(let l=0;l<i;l++){const u=t+s*(l+.5)*.018,h=c-A*(l/i)**2,k=Lt(bu(u)*e,Vu(u)*e,u);Qe(l%5?n.dark:n.trim,k,0,h-1.56,0,.0195*e,1.956,2.27,r(.58,.85),r,l===i-1?.34:.093),l%3===1&&(lt(n.brass,k(0,h,0),k(0,h-.27,r(1.411,3.147)),.14,.07,.99),l+3<i&&lt(n.dark,k(0,h-.81,0),k(0,h-8.91,139-e),.659,.87,.69,7)),l%2===0&&xl(n,k(0,h+.21,1.12),r(2.84,10.54),1.432,r)}}function $x(n,t){const e=ce(474703);n.streetObjects=[];for(const[i,A]of Xa.entries()){const s=Lt(0,0,A.a);_x(t,A,e),i===0&&(Tl(t,s,151.7,-1,!0,e,n.streetObjects),Tl(t,s,151.7,1,!0,e,n.streetObjects),Tl(t,s,157.8,-1,!1,e,n.streetObjects)),i===2&&Tl(t,s,153.25,-1,!1,e,n.streetObjects),i!==1&&Cu(t,A.a,A.end-4.5,i?5:9,1.63,i?-1:1,e),t.flush()}Cu(t,.419,161.33,6,2.04,-1,e),Cu(t,.946,154.74,4,.65,1,e)}const{sin:jn,cos:zn,PI:mA,abs:Hd}=Math,t2=(n,t=0)=>Lt(jn(n)*t,zn(n)*t,n),Pr=Ii(0,oe.r),ui=Lt(Pr[0],Pr[2],oe.a);function e2(n,t){const[e,,i]=Pr;function A(c,p,a,l,u=1,h=192){At(c,e,i,[[l,p],[l,p-a]],h,u)}A(n.dark,26.49,26.49,-.024,.424);for(let c=0;c<12;c++){const p=26.45-2.215*c,a=Math.max(7,Math.round(p*2.26));for(let l=0;l<a;l++){const u=(l+c*.437)*tt/a,h=t(-.007,.004);At(c<4&&l%17===0?n.moss:n.relic,e,i,[[h,p],[h,Math.max(0,p-2.176)]],4,t(.513,1.074),u,u+tt/a-.026/p)}}for(const[c,p]of[[26.56,.53],[23.17,.64],[21.35,2.323],[18.02,1.151],[13.36,.541],[4.45,.84],[2.03,.61]])A(n.enamel,c,p,.013,.604),A(n.gold,c,.097,.019,1.31),A(n.gold,c-p+.063,.076,.018,1.234);for(const c of[26.18,22.88,21.07,19.33,17.2,13.04,4.028,1.729])A(n.aether,c,.041,.021,.93);const s=(c,p,a)=>ui(p*jn(c),a,p*zn(c)),r=(c,p,a,l,u,h,k,d,E=1)=>{const S=Math.atan2(u-a,h-l),y=zn(S)*k*.5,J=-jn(S)*k*.5;c.face(p(a-y,d,l-J),p(u-y,d,h-J),p(u+y,d,h+J),p(a+y,d,l+J),E)},o=(c,p,a,l,u,h,k,d=1)=>c.face(p(a-u,k,l),p(a,k,l+h),p(a+u,k,l),p(a,k,l-h),d);for(let c=0;c<12;c++){const p=c*tt/12,a=le(ui,0,0,p),l=c%3===0,u=l?16.8:12.63;for(const k of[-1,1]){const d=(J,m=0)=>k*(1.891*jn(mA*J)**.87*(.59+.551*J)+m),E=J=>3.975+J*(u-3.975);for(let J=0;J<28;J++){const m=J/28,f=(J+1)/28;n.enamel.face(a(0,.024,E(m)),a(d(m),.024,E(m)),a(d(f),.024,E(f)),a(0,.024,E(f)),k<0?.232:.94),r(n.gold,a,d(m),E(m),d(f),E(f),.114,.031,1.39),r(n.aether,a,d(m)*.826,E(m),d(f)*.826,E(f),.034,.033)}const S=J=>{const m=.28+J*1.71*mA,f=.833*(1-J)+.081;return[k*(1.963-f*zn(m)),10.19+f*jn(m)]};for(let J=0;J<20;J++)r(n.gold,a,...S(J/20),...S((J+1)/20),.07,.034,1.18);const y=l?7.98:7.19;n.gold.tri(a(0,.036,4.19),a(k*.826,.036,y),a(0,.036,u-.292),k>0?1.67:.691)}o(n.enamel,a,0,7.823,.474,1.773,.039,1.66),o(n.aether,a,0,7.823,.257,1.209,.042);const h=le(ui,0,0,p+mA/12);o(n.gold,h,0,14.84,1.308,1.927,.028),o(n.enamel,h,0,14.84,.991,1.645,.032),o(n.aether,h,0,14.84,.333,1.076,.036);for(let k=0;k<4;k++){const d=p+tt*k/48,E=le(ui,0,0,d),S=k%2?.71:1;r(n.gold,E,-1.176,20.016,0,20.93,.079,.032),r(n.gold,E,0,20.93,1.176,20.016,.079,.032),r(n.gold,E,-1.176,20.016,0,19.34,.079,.032),r(n.gold,E,0,19.34,1.176,20.016,.079,.032),o(n.aether,E,0,20.064,.27*S,.534*S,.035),o(n.gold,E,0,22.03,.26*S,.411*S,.028),o(n.gold,E,0,18.48,.193,.347,.024);for(let y=0;y<5;y++){const J=d+tt*(y+.5)/240,m=le(ui,0,0,J);r(n.gold,m,0,17.41,0,17.41+(y===2?.396:.225),.056,.027,1.23)}}}for(let c=0;c<24;c++){const p=le(ui,0,0,tt*c/24);o(n.gold,p,0,2.68,.27,.861,.029,1.42),o(n.aether,p,0,2.68,.084,.563,.033)}A(n.gold,1.471,1.471,.034,1.37,96),A(n.enamel,1.17,1.17,.037,.636,96);for(let c=0;c<8;c++){const p=c*tt/8,a=c%2?.621:1.18;n.aether.tri(s(p-.43,.227,.043),s(p,a,.043),s(p+.43,.227,.043),1)}A(n.aether,.25,.25,.045,1,40);for(let c=0;c<96;c++){const p=oe.a+c*tt/96;At(n.trim,e,i,[[.014,25.899],[.014,23.204]],2,t(.653,1.019),p,p+tt/96-.0011),c%4===0&&o(n.gold,le(ui,0,0,c*tt/96),0,24.585,.518,1.145,.023)}}function n2(n,t){const[e,,i]=Pr,A=[[-15.44,.01],[-14.25,3.91],[-11.26,6.73],[-9,12],[-7.61,16.72],[-6.34,19.84],[-4.81,22.45],[-3.41,24.85],[-3.07,25.91],[-2.69,26.24],[-1.23,26.61],[-.41,26.81],[-.19,27],[0,27],[0,26.16]];At(n.dark,e,i,A,144,.688);for(let s=0;s<24;s++){const r=le(ui,0,0,tt*s/24),o=r(0,0,24.472);At(n.trim,o[0],o[2],[[-8.4,.086],[-5.62,.638],[-5.04,1.071],[-4.51,.86],[-3.28,1.519],[-2.71,1.343]],8,t(.482,.81));let c;for(const[p,a]of A.slice(1,10)){const l=r(0,p-.334,a+.066);c&&lt(n.trim,c,l,.447,.471,.735,8),c=l}for(let p=0;p<3;p++){const a=le(r,(p-1)*2.132,26.01);Qe(p===1?n.trim:n.dark,a,0,-2.77,0,2.252,t(2.3,2.643),1.374,t(.493,.916),t,.118)}s%3!==0&&Vs(n,r,0,-.56,26.838,t(3.57,10.35),t(1.84,4.26),t)}for(const[s,r]of[[-9.46,11.77],[-3.45,25.34],[-.68,26.95]])At(n.trim,e,i,[[s-.28,r-.58],[s,r+.28],[s+.29,r+.28],[s+.52,r-.13]],112,.646);e2({...n,enamel:n.relic,gold:n.brass,aether:n.gold},t);for(let s=0;s<44;s++){const r=le(ui,0,0,t(0,tt)),o=t(9,26),c=t(.024,.145);let p=t(-1,1);for(let u=0;u<16;u++){const h=o-.418*u,k=c*(1-u/16),d=p+t(-.264,.264);n.linen.face(r(p-k,.062,h),r(p+k,.062,h),r(d+k,.062,h-.435),r(d-k,.062,h-.435),[.044,.039,.027]),p=d}const a=s*tt/44;if(zn(a)<-.85)continue;const l=le(ui,0,0,a);for(let u=0;u<21;u++){const h=t(22.62,26.67),k=t(.131,.785)*(Math.abs(jn(a))<.091?.274:1);Qe(u%3?n.dark:n.moss,l,t(-1.42,1.42),-.073,h,k,k*t(.34,.89),k*.834,.633,t,.323)}}}function i2(n,t){const e=le(ui,0,0,t),i=le(e,0,24.68),[A,,s]=i(0,0,0),r=Hd(zn(t))<.32?5.64:4.21;At(n.trim,A,s,[[0,1.274],[.274,1.263],[.332,1.061],[.627,1.086],[.72,.79],[1.165,.622],[1.417,.526],[1.84,.494],[2.12,.729],[2.243,.866],[2.391,.881],[2.492,0]],12,.904),At(n.enamel,A,s,[[.683,.898],[1.179,.693],[1.566,.592],[1.956,.641]],12,1.376);for(const[p,a]of[[.3,1.168],[.66,.941],[1.41,.634],[1.941,.723],[2.196,.906]])At(n.gold,A,s,[[p,a-.095],[p+.071,a],[p+.141,a],[p+.175,a-.147]],24,1.213);for(let p=0;p<8;p++){const a=le(i,0,0,tt*p/8);lt(n.gold,a(0,.722,.856),a(0,1.57,.584),.049,.042,1.138),lt(n.gold,a(0,1.57,.584),a(0,2.237,.877),.042,.067,1.256),lt(n.gold,a(0,2.29,.824),a(0,2.864,.693),.112,.005,1.296)}const o=(p,a,l)=>i(a*jn(p*mA/3),l,a*zn(p*mA/3));for(let p=0;p<6;p++){const a=o(p,.564,r+.297),l=o(p+1,.564,r+.297),u=o(p,.453,r-.354),h=o(p+1,.453,r-.354);n.prism.tri(a,l,i(0,r+1.916,0),p%2?.726:1.154),n.prism.face(u,h,l,a,p%3?.34:.983),n.prism.tri(h,u,i(0,r-1.244,0),p%2?.526:.92)}const c=(p,a,l,u)=>{const h=k=>{const d=p*jn(k),E=p*zn(k)*zn(a);return i(d*zn(l)+E*jn(l),r+p*zn(k)*jn(a),E*zn(l)-d*jn(l))};for(let k=0;k<68;k++){const d=h(k*tt/68);lt(n.gold,d,h((k+1)*tt/68),u,u,1.646,6),k%17===0&&At(n.aether,d[0],d[2],[[d[1]-.137,0],[d[1],.124],[d[1]+.137,0]],8,1.37)}};c(1.225,1.16,.333,.063),c(1.39,-.47,1.61,.043),c(1.09,.034,.16,.033);for(const p of[-1,1]){const a=l=>i(p*(.662+1.098*jn(l*mA*.939)),2.34+l*(r-.194),-.021+jn(mA*l)*.17);for(let l=0;l<26;l++)lt(n.gold,a(l/26),a((l+1)/26),.184-l*.00692,.184-(l+1)*.00692,1.14,7)}}function A2(n,t){const e=t2(oe.a);for(const s of[-1,1]){const r=le(e,s*4.31,110.73),o=le(e,s*4.31,98.879,-mA/2);bs(n,r,-27.264,8.245,1.232,t),qs(n,o,-19.02,11.851,14.211,1.36,1.97,t,[1,1],24);for(const c of[-1,1]){const p=c*11.851;for(let a=0;a<12;a++){const l=(a+.5)/12,u=p*(1-l),h=14.449,k=-19.02+Math.sqrt(Math.max(0,h*h-(Hd(u)+h-11.851)**2)),d=c<0?-.89-2.389*(1-l):-1.608-4.635*(1-l);d>k&&N(n.dark,o,u,k,0,1.011,d-k,1.61,.679)}}for(const c of[-1,1]){const p=le(o,c*8.97,1.003*s);No(n,p,-7.47,2.346,c===s),Vs(n,p,0,-4.26,.211,t(4.59,9.89),2.55,t)}for(let c=0;c<5;c++){const p=89+c*2.28;lt(n.trim,e(s*4.323,-5.24,p),e(s*2.892,-.464+Zp(p)-85,p),.393,.418,.664,7)}lt(n.dark,e(s*4.31,-18.99,110.7),e(s*8.85,-3.92,117.4),1.049,.77,.75,9),lt(n.trim,e(s*4.31,-19.3,110.7),e(s*3.76,-5.13,119.83),1.052,.933,.769,8),Vs(n,r,0,-4.21,1.31,11.46,2.41,t)}const i=le(e,0,110.73);qs(n,i,-19.02,4.31,6.41,.957,1.993,t),No(n,le(i,0,.433),-15.218,1.666);for(const s of[-1,1])lt(n.trim,i(s*4.31,-18.822,0),i(0,-7.631,1.162),.631,1.122,.714,8);N(n.dark,e,0,-6.731,93.28,6.92,2.483,13.7,.718);const A=(s,r,o)=>e(s,r+Zp(o)-85,o);for(let s=0;s<38;s++){const r=80+(s+.5)*.5;N(n.dark,A,0,-3.61,r,6.611,3.281,.515,.81),N(n.terrace,A,0,-.376,r,7.2,.378,.497,t(.78,.956));for(const o of[-1,1])if(N(n.dark,A,o*3.278,-1.05,r,.461,1.187,.516,1.45),N(n.trim,A,o*3.302,1.036,r,.147,.109,.516,1.29),N(n.trim,A,o*2.811,.008,r,.082,.007,.498,1.08),s%4===0&&N(n.trim,A,o*3.302,0,r,.217,1.128,.211,1.12,.67),s%4===0){const c=(p,a)=>A(o*(3.332+jn(p*mA/2)*.158),a,r+p);lt(n.brass,c(0,.865),c(1,.194),.048,.048,1.204,6),lt(n.brass,c(1,.194),c(2,.865),.048,.048,1.204,6)}}}function s2(n,t){const i=new ye,A=ce(56531),s=[];for(let c=0;c<94;c++){const p=_a[c%_a.length],a=A(23.263,25.94),l=p+A(-.057,.057);s.push(...ui(a*jn(l),A(0,1),a*zn(l)))}i.setAttribute("position",new $t(s,3)),i.computeBoundingSphere(),i.boundingSphere.radius+=10;const r=new Ue({uniforms:{seconds:n.time},blending:ts,depthWrite:!1,transparent:!0,vertexShader:`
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
    }`}),o=new co(i,r);o.name="Pollen of the astrolabe",o.userData.noBake=!0,t.add(o)}function r2(n,t){const e=(s,r)=>{t.flush();const o=new un;o.name=s,o.position.y=r;for(const c of Object.values(t))c.parent&&(c.parent=o);return n.scene.add(o),o};e("Lost market • fracture line",Js.y),$x(n,t),e("Flying buttresses and the ribbed approach",oe.y);const i=ce(871233);A2(t,i);const A=e("Stone astrolabe and fractured courses",oe.y);A.scale.setScalar(oe.scale),A.position.set(Pr[0]*(1-oe.scale),oe.y,Pr[2]*(1-oe.scale)),n2(t,i);for(const s of _a)i2({...t,enamel:t.dark,gold:t.brass},s);t.flush(),s2(n,A)}const o2=[[16,69.1,10,25,1],[42,61.8,9.2,28.1,2],[62.5,73.2,7.5,16.9,0],[87,65,10.7,23.4,0],[112,70.5,8,20,1],[138.3,61,10,27.7,2],[164,71.5,8.1,20,0],[191,65.5,11.2,26.8,1],[217,71,7.4,18.4,2],[243,64.8,10.5,26.3,0],[268.5,70,9.4,20.4,1],[291.5,61.8,9.7,26,2],[314,72,8.6,21.8,0],[344.2,66.1,9.1,28.2,1],...PS],a2=[3621450,2108209,3425613,2108726,2505279,3422510].map(xe),l2=[8409641,1194567,5780527,1722174,4207903].map(xe);function _o(n,t,e,i,A,s){const r=(i*i-1)*.5,o=1+r,c=Math.acos(r/o),p=[[n-A,t]];for(let a=0;a<=2*s;a++){const l=a<=s?a/s:(2*s-a)/s;p.push([n+(a<=s?-1:1)*A*(o*Yt(l*c)-r),e+A*o*jt(l*c)])}return p.push([n+A,t]),p}function $o(n,t,e,i,A,s,r,o,c=0){let p;for(const[a,l,u]of o){const k=_o(c,e,i,s,A+a,r).map(([d,E])=>t(d,E,l));if(p)for(let d=1;d<k.length;d++)n.face(p[d-1],p[d],k[d],k[d-1],u);p=k}}function Uu(n,t,e,i,A,s,r,o,c=1){const[p,a]=o[0],l=A/2,u=(h,k,d,E,S,y,J=1,m=1)=>{if(k-h<1e-5||S<=d&&y<=E)return;const f=e(h),I=e(k);n.face(t(h,d,0),t(k,E,0),t(k,y,0),t(h,S,0),1,[i+h,d,i+k,E,i+k,y,i+h,S],[f,I,I,f],[J*c,J*c,m*c,m*c])};for(let h=0;h<2;h++){const k=Vn(-l,p,h*.5),d=Vn(-l,p,(h+1)*.5);u(k,d,s,s,r,r,.91,.88),u(-d,-k,s,s,r,r,.91,.88);const E=Vn(p,-p,h*.5),S=Vn(p,-p,(h+1)*.5);u(E,S,s,s,a,a,.93,.513)}for(let h=2;h<o.length-1;h++){const[k,d]=o[h-1],[E,S]=o[h];u(k,E,d,S,r,r,.99,.71)}}function XA(n,t,e,i,A,s,r,o,c=1){const p=o*.5/aA(s-i,A-e),a=(i-s)*p,l=(A-e)*p;n.face(t(e-a,i-l,r),t(A-a,s-l,r),t(A+a,s+l,r),t(e+a,i+l,r),c)}function c2(n,t,e,i,A,s,r,o){const c=(a,l,u)=>t(e+Yt(a)*l,i+jt(a)*l,u),p=[[A*.71,s-.035],[A*.75,s+.012],[A*.82,r],[A,r],[A*1.07,s-.025]];for(let a=0;a<o;a++){const l=a*tt/o,u=(a+1)*tt/o;for(let h=1;h<p.length;h++){const[k,d]=p[h-1],[E,S]=p[h];n.trim.face(c(l,k,d),c(l,E,S),c(u,E,S),c(u,k,d),.91)}a%2===0&&n.glass.tri(t(e,i,s-.049),c(l,.73*A,s-.049),c(u,.73*A,s-.049),l2[a%5])}for(let a=0;a<3;a++){const l=a*tt/6,u=Yt(l)*A*.76,h=jt(l)*A*.76;XA(n.brass,t,e-u,i-h,e+u,i+h,s,.017)}}function p2(n,t,e,i,A,s,r,o,c,p,a){const l=i/2,u=[1,1,1],h=n.glass,k=_o(0,A,s,r,l+.03,o);for(let E=2;E<k.length-1;E++){const[S,y]=k[E-1],[J,m]=k[E];h.face(t(S,A,-.473),t(J,A,-.473),t(J,m,-.473),t(S,y,-.473),u,[a+S/i,0,a+J/i,0,a+J/i,(m-A)/i,a+S/i,(y-A)/i])}if(!(s-A<1.5))for(let E=A+.89;E<s+.15;E+=.86)XA(n.iron,t,-l,E,l,E,-.39,.038,.72);if(!c){if(XA(n.iron,t,0,A,0,s+l*r,-.389,.042,.87),p)for(let E of[-1,1])XA(n.iron,t,E*l*.51,A,E*l*.51,s+l*.94,-.39,.023,.85);return}for(const E of[-1,1]){const S=E*.5*l;$o(n.trim,t,A,s,l*.424,1.39,p?5:3,[[0,-.409,.51],[.026,-.248,.75],[.058,-.215,.95],[.072,-.38,.68]],S),XA(n.iron,t,S,A,S,s+.571*l,-.39,.028,.77)}N(n.trim,e,0,A,-.289,.11,s-A+.166,.229,.85),p&&c2(n,t,0,s+.976*l,.269*l,-.37,-.24,12)}function Yd(n,t,e,i,A){const{x:s,z:r,r:o,hero:c,satellite:p}=t,{a,step:l,slot:u,base:h,top:k,door:d}=e,E=i==="gallery",S=(i==="hall"||i==="library")&&!d,y=d?Sn(l*.673,2.47):E?Sn(1.25,l*.34):S?Sn(2.04,l*.47):Sn(1.1,l*.259),J=y*.5,m=d?1.22:E?1.29:1.48,f=d?h+.02:h+(E?.294:S?.347:.395),I=E?.179:d?.36:.248,x=GA(f+(d?1.84:.5),k-(E?.47:.85)-(J+I)*m),g=c||S&&!p,R=g?6:4,T=(Z,O,P)=>Ht(s,r,o+P,a+Z/o,O),q=Z=>[jt(a+Z/o),0,Yt(a+Z/o)],b=Lt(s+o*jt(a),r+o*Yt(a),a);Uu(n.shell,T,q,u*l,l,h,k,_o(0,f,x,m,J+I,R),t.color);const V=g||d?[[0,-.52,.29],[.032,-.37,.47],[.046,-.23,.64],[.07,-.16,.72],[.07,-.026,.73],[I*.53,.066,.9],[I*.55,.139,1.03],[I*.82,.139,1.07],[I,.084,.93],[I,0,.82]]:[[0,-.51,.29],[.062,-.09,.71],[.09,.105,.96],[I,.105,1.02],[I,0,.82]];if($o(n.trim,T,f,x,J,m,R,V),d||c||E&&t.id%3===1){const Z=g||d?.145:.113;$o(n.gold,T,f,x,J,m,R,[[I*.56,Z,.912],[I*.648,Z+.026,1.144],[I*.812,Z,1.146]]);for(const O of[-1,1]){const P=O*(J+I*.691);N(n.gold,b,P,x-.092,.151,.281,.139,.232,1.221)}}const U=.24+(.5*y+I)**2/(2*o);if(N(n.trim,b,0,f-.107,-U*.48,y+I*2+.16,.145,U+.47,.92),d){const Z=4*oA;for(let O=0;O<Z;O++){const P=O/Z,z=1.988-P*1.67;N(n.terrace,b,0,.728*P,(z-.486)/2,y+1.19-.89*P,.728/Z+.004,z+.486,.971)}for(const O of[-1,1]){const P=O*(J+.357);N(n.trim,b,P,.26,.09,.41,.65,.78,.83),N(n.trim,b,P,.9,.092,.301,x-.91,.55,1),N(n.trim,b,P,x-.22,.114,.445,.245,.74,.85)}}else if(g){N(n.trim,b,0,f-.237,.03,y+.41,.145,.303,.82,1.14,.053,1.29),N(n.trim,b,0,x+(J+I*.48)*m,.16,.248,.38,.254,1.051,1.56,.033,1.26);for(const Z of[-1,1])N(n.trim,b,Z*(J+.132),x-.085,.062,.274,.132,.279,.96)}const j=t.damage&&!d&&(u===0||jt(u*14.743+h*2.731+s*.99)<-.124),w=2*((u+Math.floor(h+Math.abs(t.x)))%5);if(!j&&!d){p2(n,T,b,y,f,x,m,R,S,g,w);const Z=Math.round((h-.68)/t.rise);t.panes[Z*t.bays+u]=[y,f-.738-Z*t.rise,x-f,w+m*.5]}{const Z=(et,it,mt)=>Ht(s,r,o-.756-mt,a-et/o,it),O=et=>[-jt(a-et/o),0,-Yt(a-et/o)],P=I*.72;Uu(n.dark,Z,O,u*l,l,h,k,_o(0,f,x,m,J+P,R),.794),$o(n.trim,Z,f,x,J,m,R,[[0,-.298,.52],[.032,-.17,.76],[.065,.04,.88],[P,.052,.86],[P,0,.72]]);const z=Lt(s+(o-.755)*jt(a),r+(o-.755)*Yt(a),a+Math.PI);if(N(n.trim,z,0,f-.096,.001,y+P*2+.123,.128,.842,.716),j){const et=jt(u+h),it=(ct,ft,H)=>{const Y=[ct,ft,H],at=Y.map(([xt,F])=>T(xt,F,-.476));n.glass.tri(...at,1,null,null,Y.flatMap(([xt,F])=>[w+xt/y,(F-f)/y]))};for(const ct of[-1,1]){const ft=J*ct,H=6;for(let Y=0;Y<H;Y++){const at=Vn(f,x,Y/H),xt=Vn(f,x,(Y+1)/H),F=.91+.074*jt(ct*3.87+Y*2.1+h);Y!==3&&it([ft,at],[ft,xt],[ft*(Y===0?.56:F),Vn(at,xt,.47+.38*Yt(Y+h))])}it([ft*.42,f],[ft,f],[ft*.764,f+.227+.123*et]),XA(n.iron,T,ft,f+.224,ft*(.67+ct*.133*et),f+.138,-.46,.033,.76)}const mt=x+J*m;it([0,mt],[.34*J,mt-.61*J],[et*J*.108,mt-.48*J]),XA(n.iron,T,0,mt,.037*et,mt-J*.41,-.47,.03,.88),XA(n.iron,T,.037*et,mt-J*.41,-.154*et,mt-J*.68,-.47,.022,.8)}}if(d)for(const Z of[-1,1]){const O=(it,mt,ct)=>b(Z*(J+.037+it+.21*ct),mt,ct);for(let it=0;it<7;it++)N(n.bark,O,0,f,.113+it*.146,.088,2.34-.024*it,.143,.84+.09*jt(it));for(let it=0;it<3;it++)N(n.iron,O,-.057,f+.16+it*.87,.545,.041,.107,1.053);const P=Z*(J+.397),z=f+2.723;N(n.iron,b,P,z,.38,.138,.365,.144),lt(n.iron,b(P,z+.114,.319),b(P,z+.494,.981),.045,.036,1,6),lt(n.brass,b(P,z+.38,.365),b(P,z+.452,1.088),.031,.028,.94,5);const et=b(P,z+.438,.943);cA(n,et[0],z-.166,et[2],.83,a)}}function ju(n,t,e,i,A,s,r=!0){N(n.trim,t,0,e,i,A,.154,.32,.9);const o=Math.max(2,Math.round(A/(r?.5:1.25)));for(let c=0;c<=o;c++){const p=Vn(-A*.5,A*.5,c/o);c===0||c===o||c%4===0?(N(n.trim,t,p,e+.122,i,.226,s-.213,.243,.97,.77),N(n.trim,t,p,e+s-.188,i,.251,.084,.272,.9,1.18)):N(n.iron,t,p,e+.13,i,.047,s-.182,.048,1)}N(n.trim,t,0,e+s-.11,i,A+.22,.176,.361,.99),N(n.brass,t,0,e+s+.054,i,A+.21,.023,.218,.61)}function u2(n,t,e,i,A){const{x:s,z:r,r:o}=t,c=Lt(s+o*jt(e),r+o*Yt(e),e);for(const p of[-1,1])N(n.trim,c,p*A*.31,i-1.02,.151,.37,.82,.62,.75,1.35,.408,2.22),N(n.trim,c,p*A*.31,i-.33,.53,.58,.169,1.53,.94);N(n.trim,c,0,i-.206,.597,A+.22,.248,1.995,.93),ju(n,c,i,1.445,A,.985);for(const p of[-1,1]){const a=(l,u,h)=>c(p*A/2+h,u,.617+l);ju(n,(l,u,h)=>a(-l,u,h),i,0,1.614,.985)}}function Fd(n,t,e,i,A){const{x:s,z:r,r:o}=t,c=Lt(s+o*jt(e),r+o*Yt(e),e);if(N(n.dark,c,0,.17,.246,1.133,2.2,1.672,1,.855,-.13,.75),N(n.trim,c,0,2.37,.197,1.033,.234,1.317,.917,.812,-.086,.79),N(n.shell,c,0,2.604,.165,.844,i-2.92,1.005,.882,.75,-.121,.58),N(n.trim,c,0,i-.338,.112,.752,.361,.652,.94,1.37,.014,1.42),N(n.trim,c,0,i,.13,1.088,.155,.989,.97),A){const p=c(0,0,.49),a=i-.397;At(n.trim,p[0],p[2],[[2.49,.19],[2.69,.211],[2.9,.143],[a-.22,.123],[a,.206],[a+.11,.265]],8,.78),At(n.brass,p[0],p[2],[[2.94,.148],[3.018,.148]],8,.82);for(let l=5.5;l<a-.7;l+=5.23)N(n.trim,c,0,l,.112,.852,.164,.918,.939)}}function h2(n,t,e){const{x:i,z:A,r:s,H:r,dome:o,bays:c,satellite:p}=t,a=c*6,l=s+.644,u=o===2?s*.98:o===1?s*.723:s*.56,k=[[0,1],[.043,1.023],[.093,.983],[.154,.957],[.246,.945],[.391,.895],[.528,.813],[.661,.703],[.774,.569],[.87,.426],[.94,.296],[1,.111]].map(([m,f])=>[r+u*m,l*f]),d=t.hero||o===2&&t.id%3!==1||t.id===4;At(d?n.gold:n.copper,i,A,k,a,e(.87,1.16)),At(n.gold,i,A,[[r+.029,l+.011],[r+.041*u,l*1.027],[r+.052*u,l*1.026],[r+.06*u,l]],a,.74);const E=t.hero?.053:.061;for(let m=0;m<c*2;m++){const f=tt*m/(c*2);for(let I=1;I<k.length;I++){const[x,g]=k[I-1],[R,T]=k[I],q=Ht(i,A,g,f,x+.026),b=Ht(i,A,T,f,R+.026);lt(m%4&&!d?n.copper:n.gold,q,b,E,E,m%4?.83:.73,4)}}for(let m=3;m<k.length-1;m+=3){const[f,I]=k[m];At(n.copper,i,A,[[f-.058,I+.027],[f,I+.065],[f+.049,I+.026]],a,.73)}const S=r+u,y=s*.118;At(n.brass,i,A,[[S-.09,y*1.57],[S+.18,y*1.34],[S+.27,y*.87]],a/2,.91);let J=S+.31;if(o===1&&!p){At(n.trim,i,A,[[S-.38,.92],[S+.13,1.464],[S+.37,1.566],[S+.49,1.526],[S+.53,1.13]],32,.82),At(n.glass,i,A,[[S+.44,.979],[S+2.34,.979]],16,a2[2]);for(let f=0;f<8;f++){const I=tt*f/8,x=Ht(i,A,1.31,I,S+.447);At(n.trim,x[0],x[2],[[S+.4,.19],[S+.79,.121],[S+2.03,.121],[S+2.26,.215]],8,.94)}At(n.trim,i,A,[[S+2.19,.955],[S+2.28,1.498],[S+2.43,1.614]],32,.94),At(n.copper,i,A,[[S+2.42,1.674],[S+2.61,1.4],[S+2.99,1.01],[S+3.68,.547],[S+4.21,.14]],32,.91),J=S+4.154}At(n.gold,i,A,[[J-.156,y*.92],[J+.138,y*.48],[J+.389,.113],[J+.58,.253],[J+.78,.202],[J+.861,.087],[J+(o===0?.946:1.815),0]],12,.977)}function Dd(n,t,e){const{halls:i}=n,A=i.length,s=n.shell.parent.position.y;if(Qf(t,s===81?2:s===58?1:0,s,A),t.remote=t.level===0&&s<30,t.panes=[],fd(n,t,!0),i.push(t),t.damage?PR(n,t,Yd,Fd):S2(n,t,e),t.remote){const r=Lt(t.x,t.z,t.rot);N(n.dark,r,0,-.59,t.r+.916,4.88,.74,3.57,.79);for(const o of[-1,1])N(n.trim,r,1.97*o,.123,t.r+1.27,.29,.81,2.61,.8);N(n.trim,r,0,.123,t.r+2.61,4.21,.83,.28,.8)}fd(n,t,!1),MR(n,t),Dx(n,t)}function S2(n,t,e){const{x:i,z:A,r:s,H:r,bays:o,rot:c,satellite:p,hero:a}=t,l=o*6,u=tt*s/o;At(n.dark,i,A,[[-.25,s+.92,.56],[.17,s+.91,.72],[.23,s+.78],[.36,s+.73],[.48,s+.45],[.631,s+.18]],l,.96,c-u/(2*s),c-u/(2*s)+tt),At(n.trim,i,A,[[.456,s+.47],[.505,s+.478],[.577,s+.337],[.648,s+.237],[.683,s-.026,.73]],l,.85);const h=t.floors,k=Array.from({length:h+1},(E,S)=>.68+t.rise*S),d=k[h-1];for(let E=0;E<h;E++){const S=k[E],y=k[E+1],J=E===h-1;if(E>0){const m=J?.261:.149;At(n.trim,i,A,[[S-.254,s-.05,.79],[S-.227,s+m*.655,.84],[S-.167,s+m,.968],[S-.029,s+m,.997],[S+.074,s+.057,.89],[S+.112,s-.057,.69]],l,.962),J&&At(n.gold,i,A,[[S-.184,s+m+.007],[S-.073,s+m+.007]],l,.69)}for(let m=0;m<o;m++){const f=c+m*tt/o,I=m===0&&E===0,x=J?"gallery":E===0?"crypt":E===1||m%2===0?"hall":"slit";Yd(n,t,{a:f,step:u,slot:m,base:S,top:y,door:I},x),!p&&!J&&E===1&&m%4===0&&u2(n,t,f,S+.684,u*.81)}}for(let E=0;E<o;E++){const S=c+(E+.5)*tt/o;(E%2===0||a)&&Fd(n,t,S,d-.204,a||!p&&E%4===0);const y=Lt(i+s*jt(S),A+s*Yt(S),S);if(N(n.trim,y,0,r-1.85,.089,.466,.973,.37,.788,1.477,.151,2.45),N(n.trim,y,0,r-1.03,.229,.74,.288,1.03,.923,1.282,.044,1.15),!p){const J=y(0,0,.632);At(n.trim,J[0],J[2],[[r-1.16,.094],[r-.941,.167],[r-.76,.193]],8,.87)}}At(n.trim,i,A,[[r-.85,s-.064,.538],[r-.747,s+.535,.703],[r-.694,s+.619,.95],[r-.585,s+.627],[r-.54,s+.532],[r-.24,s+.532,.93],[r-.191,s+.68],[r-.046,s+.72],[r+.031,s+.62]],l,.948),At(n.gold,i,A,[[r-.569,s+.548],[r-.464,s+.548]],l,1.04);for(let E=0;E<o*3;E++){const S=c+tt*E/(o*3),y=Lt(i+s*jt(S),A+s*Yt(S),S),J=r-.354,m=.582;n.gold.face(y(-.267,J,m),y(0,J-.103,m),y(.267,J,m),y(0,J+.116,m),.994),E%3===1&&N(n.gold,y,0,r-1.094,.725,.676,.209,.064,1.067)}h2(n,t,e)}function Wu(n,t,e,i,A,s,r,o){const p=s*.5,a=.29,l=r-(p+a)*1.236-1.153;for(const u of[-1,1]){const h=(J,m,f)=>t(u*J,m,u*(A*.5+f)),k=h(0,0,0),d=h(0,0,1),E=()=>[d[0]-k[0],0,d[2]-k[2]],S=_o(0,i,l,1.236,p+a,7);Uu(n.shell,h,E,0,e,i,r,S,.865),$o(n.trim,h,i,l,p,1.236,7,[[0,-A*.5,.38],[0,-.39,.58],[.07,-.268,.73],[.07,-.095,.829],[.146,.112,.995],[.238,.121,.922],[a,0,.816]]);const y=e/2-.088;N(n.trim,h,y,.02,.042,.641,.507,.617,.77,.86),N(n.trim,h,y,.541,.031,.443,l-.701,.459,.875),N(n.trim,h,y,l-.244,.089,.689,.31,.672,.957,1.28),N(n.trim,h,0,r-.382,.021,e,.359,.486,.892),o?(N(n.trim,h,0,r-1.479,.109,.345,.853,.554,.893,1.83),ju(n,h,r+.066,.109,e,.966)):N(n.trim,h,0,r,.059,e,.846,.423,.85)}N(n.terrace,t,0,r-.107,0,e,.191,A+.312,.96)}function d2(n,t,e){for(let i=0;i<13;i++){const A=t[i],s=t[i+1],r=s.x-A.x,o=s.z-A.z,c=aA(r,o),p=Math.atan2(-o,r),a=Lt(A.x,A.z,p),l=c-(A.r+s.r)+1.59;if(l<2.5)continue;const u=Math.ceil(l/8.1),h=l/u,k=e(7.4,10.13),d=3.228;for(let E=0;E<u;E++){const S=A.r-.795+(E+.5)*h;Wu(n,(J,m,f)=>a(S+J,m,f),h,-.04,d,h-1.34,k,i%3!==1)}}}async function k2(n){const t=new un;t.name="The high city · cloisters, gatehouses & gardens",t.position.y=81;const e=await If(n,t);n.quality==="live"&&(e.trailScale=vf),n.halls=e.halls=[],n.porches=[];const i=ce(931264),A=o2.map(([s,r,o,c,p],a)=>{const l=s*tt/360,u=r*jt(l),h=r*Yt(l),k=a===0||a===13,d=a>=14,E=k?Math.atan2(-u,63-h):l+Math.PI+(d?.86:0);return{x:u,z:h,r:o,H:c,dome:p,a:l,rot:E,hero:k,satellite:d,damage:xd(2,a),color:i(.88,1.113),bays:Math.round(tt*o/(d?3.745:4.521))}});n.rooms=A;for(let s=0;s<A.length;s++)Dd(e,A[s],i),(s===3||s===9||s===13)&&e.flush();d2(e,A,i),e.flush(),KR(e,A,n.quality),e.flush(),Qx(n,e,t),e.flush();for(const s of Object.values(e))s.parent&&(s.parent=t);return DR(e),e.flush(),n.scene.add(t),$R(n,e,Dd,Wu),ox(n,e,Wu),yR(n,e),YR(n,e),r2(n,e),xf(n,e),fR(n,e),n.updates.push((s,r)=>{const o=r.position;for(const c of n.halls){const a=(c.x-o.x)**2+(c.z-o.z)**2+(c.datum+c.H*.5-o.y)**2<(c.r+(c.damage?41:68))**2;for(const l of c.furnishings)l.visible=a}}),t}const E2=Object.freeze(Object.defineProperty({__proto__:null,buildTowers:k2},Symbol.toStringTag,{value:"Module"})),Ui=Q,{PI:ta,sin:gn,cos:Gu,sqrt:ea,max:Lr,min:Br,abs:Ku,atan2:na}=Math,gl=ta*(3-ea(5)),Te=(n,t,e)=>new Ui(gn(n)*t,e,Gu(n)*t),Ou=n=>Lr(0,Br(1,n));function Yi(n){return(t=0,e=1)=>{n|=0,n=n+1831565813|0;let i=Math.imul(n^n>>>15,1|n);return i=i+Math.imul(i^i>>>7,61|i)^i,t+(e-t)*(((i^i>>>14)>>>0)/4294967296)}}function J2(n,t,e,i){const A=[[0,-4,0,13.1],[-.5,1,-.3,11.45],[-1.35,5,-.5,9.45],[-1.55,10,.02,8.75],[-.86,15,.77,8.4],[.57,20,1.42,8.05],[1.62,24,1.05,7.94],[1.77,28,.23,7.61],[1.46,32,-.76,6.8],[.78,36,-1.44,5.87],[-.18,40,-1.31,5.11],[-1.4,44,-.56,3.54],[-2.8,47,.16,.9]];n.graft(A.map(r=>new Ui(...r)),A.map(r=>r[3]),1.02);function s(r,o,c){const p=Te(r,o,c);p.z>19&&Ku(p.x)<5.1&&(p.x+=(p.x<0?-1:1)*(5.1-Ku(p.x))*Ou((p.z-19)/7));const a=1.135*p.x,l=1.095*p.z,u=Math.hypot(a,l),h=na(a,l);return p.y-=(2.45+.42*gn(4*r))*be(SA(h)-1.3,SA(h)+7.5,u)*(1-be(Pe(h)-.7,Pe(h)+5,u)),p.y-=1.69*be(17.4,22.5,l)*(1-be(28,31,l))*(1-be(1.4,4.75,Ku(a))),p}for(let r=0;r<19;r++){const o=r*gl+.14+e(-.116,.116),c=e(.7,1.15),p=e(.13,.53)*(e()<.79?1:-1),a=e(-.2,.2),l=e(-.26,.25),u=e(8.7,16.8),h=e(32,45),k=[s(o-p*1.75,5.9,u+6),s(o-p*1.52,7.1,u),s(o-p*.94,8.2,7.2+e(-1.7,1.15)),s(o-p*.54,10.2,5.4+e(-.8,1)),s(o-p*.38,13.1,3.72+e(-.7,.8)),s(o-p*.16,15.8,1.79+e(-.5,.67)),s(o,18.35,e(.64,1.4)),s(o+a*.45,21,e(.23,1.12)),s(o+a,23.9,e(-.22,1.1)),s(o+a+l*.61,26.25,e(-.28,.62)),s(o+a+l,29.2,e(-.32,.7)),s(o+a+l*.85,h*.93,e(-.3,.25)),s(o+a+l+e(-.13,.13),h,-.64)],d=[1.7,2.21,2.76,3.33,2.94,2.35,1.99,1.5,1.15,.94,.65,.36,.08].map(S=>S*c);n.graft(...ai(k.slice(0,10),d.slice(0,10),2),.73);const E=d.slice(8);E[0]*=.8,t.tube(...ai(k.slice(8),E,4),i?8:12,[.88,.9,.81],.12,o);for(let S=0;S<5;S++){const y=5+S%5,J=k[y],m=Math.hypot(J.x,J.z),f=na(J.x,J.z),I=e(.13,.53)*(S%2?-1:1),x=e(7,14),g=d[y]*e(.24,.54),R=[J],T=[g];for(let q=1;q<6;q++){const b=q*.2,V=f+I*b+gn(b*7)*I*.26+e(-.06,.06),U=q===5?-.39:(1-b)**3*J.y+e(-.25,.59)+.15*gn(9*b+o);R.push(s(V,m+b*x,U)),T.push(g*(1.02-b)**1.2)}if(t.tube(...ai(R,T,3),i?5:8,[.85,.91,.8],.14,S+o),!(S>2))for(let q=1;q<=3;q++){const b=R[q],V=na(b.x,b.z),U=e(.04,.2)*(e()<.5?1:-1),j=Math.hypot(b.x,b.z),w=[b,s(V+U*.49,j+.71,e(.05,.36)),s(V+U,j+e(1.2,2.6),e(.02,.14)),s(V+U*1.37,j+e(3,5),-.21)];t.tube(...ai(w,[T[q]*.42,T[q]*.31,.07,.012],2),5,[.8,.83,.72],.08,S)}}}for(let r=0;r<16;r++){const o=r*gl+e(-.13,.13),c=e(-.48,1.06),p=e(.7,1.52),a=[],l=[];for(let u=2;u<A.length-1;u++){const[h,k,d,E]=A[u],S=u/A.length,y=o-c*S+.17*gn(k*.28+o),J=(.75+.42*gn(k*.37+r)+.2*e())*p;a.push(Te(y,E-.31+gn(o+k*.42)*.47,k).add(new Ui(h,0,d))),l.push(u===2||u===A.length-2?.26:J)}n.graft(a,l,.91)}}function m2(n,t,e,i){for(let A=0;A<74;A++){const s=A*gl+e(-.18,.18),r=e(-.23,.23),o=e(0,ta*2),c=e(5.9,15.2),p=e(.157,.483),a=[],l=[],u=18;for(let y=0;y<=u;y++){const J=y/u,m=s+r*J+.041*gn(J*9+o)+.017*gn(14*J+o*2),f=c*(1-J)+.174,I=n.epiphyte(m,f),x=p*(.78+.214*gn(ta*J)+.077*Gu(17*J)),g=y?a.at(-1):null;if(g){const R=I.clone().sub(g);R.length()>2.48&&I.copy(g).addScaledVector(R,2.48/R.length())}I.addScaledVector(Te(m,1,0),x*(.323-.85*(1-Ou(J*5)))),a.push(I),l.push(x*(.62+.39*Ou(J*6)))}const h=a.at(-1),k=Math.hypot(h.x,h.z),d=na(h.x,h.z),E=e(-.24,.24);for(let y=0;y<5;y++){const J=(y+1)*.2,m=k+J*(1.63+4*p);a.push(Te(d+E*J+.023*gn(7*J),m,.175+.36*gn(5*J)-1.47*J)),l.push(.73*p*(1.01-J))}const S=e(.55,.89);t.tube(...ai(a,l,2),i?7:10,[S,S*.89,S*.82],.145,o);for(let y=0;y<4;y++){const J=9+Math.floor(e(0,10)),m=(y%2?1:-1)*e(.03,.12),f=[],I=[];for(let x=0;x<=6;x++){const g=x/6,R=a[J],T=na(R.x,R.z)+m*g,q=R.y-g*e(1.7,2.22),b=n.epiphyte(T,Lr(.01,q));b.y=q,x?b.lerp(f[x-1],.34):b.copy(R),f.push(b),I.push(p*.4*(1.014-g))}t.tube(...ai(f,I,2),5,[.61,.61,.53],.127,o+y)}}}function y2(n,t){const e=[];for(const[i,A,s,r,o,c]of[[9,.085,39,47,49,76],[7,.443,56,39,68,68],[4,.91,73,24,88,27]])for(let p=0;p<i;p++){const a=A+(p+t(-.255,.255))*2*ta/i,l=t(.24,.98)*(t()<.69?-1:1),u=t(-.26,.26),h=i===9,k=i===4,d=h?t(13,23):k?t(30,37):t(23,31),E=s+t(-3.7,4.3),S=r*t(.88,1.1),y=t(.78,1.17),J=k?0:1,m=[Te(a+l*1.55,2.8,d),Te(a+l*1.37,6.9,d+(E-d)*.22),Te(a+l*1.02,k?7.7:11,d+(E-d)*.46+J*1.88),Te(a+l*.72,k?9.7:15.5,d+(E-d)*.56+J*2.24),Te(a+l*.52+u*.22,k?10.55:20.8,d+(E-d)*.71+2.72*J),Te(a+l*.32+u*.42,S*.63,E*.83+2.9*J),Te(a+l*.19+u*.71,S*.74,E*.91+t(-1.8,1.6)),Te(a+l*.069+u*.45,S*.88,E-.7+t(-1.2,1.25)),Te(a,S,E)];for(const x of m)Math.hypot(x.x,x.z)>41&&(x.y=Lr(x.y,37));const f=k?2:i===7?3:4,I=[4.19,4.35,3.72,3.44,2.98,2.64,2.11,1.87,1.67].map(x=>x*y);n.graft(...ai(m.slice(0,f+1),I.slice(0,f+1),2),1.1),m.splice(0,f-1),I.splice(0,f-1),I[0]*=.78,e.push({path:m,rs:I,focus:Te(a,c,o+t(-2,2)),buds:[],angle:a,low:h})}return e}function f2(n,t){const e=[[9,5,7.65],[1,13,5.35],[14,21,5.7],[-2,-4,4.8]];for(const[i,A,s]of[[327,.002,0],[187,.46,1],[105,.81,2]])for(let r=0;r<i;r++){const o=(r+s*.25)*gl+t(-.038,.038),c=ea(A*A+(1-A*A)*(r+.5)/i),p=91+3.9*Gu(3*o)+3.65*gn(5*o+.12)+1.75*gn(11*o-.71),a=c*p,l=Te(o,a,0),u=(vi(l.x*.032,s,l.z*.032)-.5)*11,h=94-34*c**2.22+u+gn(5*o+3)*c*2.01,k=62.5-17.5*c+u*.62+gn(7*o-.5)*2.33;l.y=(s===0?h:s===1?k:(h+k)*.5)+t(-2.4,2.95),l.x+=4*(1-c);let d=!1;for(const[y,J,m]of e){const f=(l.y-10)/.57;Math.hypot(l.x-y-.812*f,l.z-J-.2*f)<m&&(d=!0)}if(d)continue;let E=1/0,S;for(const y of n){const J=l.distanceToSquared(y.focus)+(l.y-y.focus.y)**2*1.17;J<E&&(S=y,E=J)}S.buds.push(l)}}const zd=n=>n.reduce((t,e)=>t.add(e),new Ui).multiplyScalar(1/n.length);function I2(n){const t=zd(n);let e=new Ui(1,.47,.77);for(let A=0;A<3;A++){const s=new Ui;for(const r of n){const o=r.clone().sub(t);s.addScaledVector(o,o.dot(e))}e=s.normalize()}n.sort((A,s)=>A.dot(e)-s.dot(e));const i=Math.floor(n.length/2);return[n.slice(0,i),n.slice(i)]}function R2(n,t,e,i){const A=[],s=[];function r(o,c,p,a,l){if(p.length)for(const u of p.length>1?I2(p):[p]){const h=u.length,k=zd(u);let d;h===1?(d=k.clone(),d.y-=1.9):(d=o.clone().lerp(k,e(.28,.54)+.034*l),d.y-=Br(3,.21*d.distanceTo(o))),Math.hypot(d.x,d.z)>49&&(d.y=Lr(d.y,40.18));const E=d.distanceTo(o),S=c.clone().normalize().multiplyScalar(Br(E*.25,3.3)),y=Te(e(0,2*ta),Br(E*.17,2.64),Br(E*.18,2.7)*e(-1,1)),J=o.clone().lerp(d,.2).add(S).addScaledVector(y,.77),m=o.clone().lerp(d,.69).addScaledVector(y,e(-1.24,.52)),f=.229*ea(h)*e(.92,1.19),I=[o,J,m,d],x=[Lr(f*1.16,a*ea(h/p.length)*1.03),f*1.04,f*.97,f],g=h>10?12:h>3?9:h>1?7:5,R=h>5?4:h>1?3:2,[T,q]=ai(I,x,i?2:R);t.tube(T,q,i?Br(6,g):g,[.86,.9,.84],.095,e(0,6));const b=T[Math.floor(T.length*.59)].clone();b.y<56&&b.y>31&&h>1&&E>3.6&&s.push({point:b,size:f}),h>1?r(d,d.clone().sub(m),u,f,l+1):A.push({point:d,reach:d.clone().sub(m).normalize()})}}for(const{path:o,rs:c,buds:p}of n){if(!p.length)continue;const a=o.at(-1);c[c.length-1]=Lr(.93,.274*ea(p.length));const[l,u]=ai(o,c,i?3:6);t.tube(l,u,i?12:27,[.96,.94,.9],.16,e(0,6));for(let h=7;h<l.length-1;h+=5)l[h].y<54&&s.push({point:l[h],size:u[h]});r(a,a.clone().sub(o.at(-2)),p,c.at(-1),0)}return{tips:A,hang:s}}function x2(n,t,e,i,A,s){const r=[];for(const{path:o,rs:c,angle:p,low:a}of n){if(!a)continue;const l=new cp(o);for(let u=0;u<3;u++){const h=.08+.27*u+A(-.042,.04),k=l.getPoint(h),d=(u%2===0?-1:1)*A(.46,1.26),E=p+d,S=A(.81,1.12),y=k.clone().add(Te(E-.26*d,5.2,A(-2.15,2.4))),J=y.clone().add(Te(E,6.4*S,A(-2.1,3.1))),m=J.clone().add(Te(E+.42*d,4.8*S,A(.55,4.93))),f=m.clone().add(Te(E+.33*d,3.1*S,A(1.4,3.2))),I=[k,y,J,m,f],x=c[Math.round(h*(c.length-1))]*.46,[g,R]=ai(I,[x,x*.82,x*.61,x*.34,.21],4);t.tube(g,R,s?7:11,[.86,.94,.79],.15,E),r.push({point:J,size:x*.61}),i.push({point:y,size:x*.82,close:!0},{point:J,size:x*.61,close:!0}),A()>.34?e.push({point:f,reach:f.clone().sub(m).normalize(),small:.74}):t.tube([f,f.clone().add(Te(E,1.43,1.4)),f.clone().add(Te(E+.34,2.5,2.28))],[.22,.13,.028],6,[.7,.66,.63]);for(let T=0;T<3;T++){const q=g[5+T*3],b=E+(T%2===0?-1:1)*A(.58,1.7),V=Te(b,A(5.4,10),A(1.87,5.81)),U=q.clone().addScaledVector(V,.44).add(Te(b+.9,1.24,-1)),j=q.clone().add(V),w=[q,U,j.clone().lerp(U,.41).addScaledVector(new Ui(0,1,0),A(-1.4,1.4)),j];if(t.tube(...ai(w,[.46,.37,.21,.106],2),6,[.82,.87,.84],.11,b),T===1&&A()>.33)e.push({point:j,reach:V.normalize(),small:.6});else for(let Z=0;Z<3;Z++){const O=Z===2?w[2]:j,P=Te(b+A(-1.1,1.1),A(2.15,4),A(-.2,2.86));t.tube([O,O.clone().addScaledVector(P,.56).add(Te(b+1.7,.59,.26)),O.clone().add(P)],[.125,.07,.011],4,[.82,.8,.74])}}}}for(const o of[new Ui(36,32,15),new Ui(39,33,18),new Ui(42,35,14),new Ui(34,34,16)]){const p=r.slice().sort((l,u)=>l.point.distanceToSquared(o)-u.point.distanceToSquared(o))[0].point,a=p.clone().lerp(o,.42).add(Te(1.7,1.67,-1.2));t.tube(...ai([p,a,o],[.39,.25,.116],3),7,[.77,.78,.69]),e.push({point:o,reach:o.clone().sub(a).normalize(),small:.47})}}function vr(n,t){return n.name=t,n.castShadow=!0,n.receiveShadow=!0,n}async function T2({scene:n,tex:t,time:e,quality:i}){const A=i==="live",[s,r]=await Promise.all([t("bark"),t("moss")]),o=new un;o.name="Quercus • the sanctuary oak",o.position.y=81,o.scale.set(1.135,1.064,1.095);const c=ax(s,r),p=Gr(e),a=Gr(e,!0),l=new hx(A?.4:.242),u=new Bo(!0);J2(l,u,Yi(12607),A);const h=y2(l,Yi(3192));for(const S of[[-.49,14.9,.79,1.31,.12],[.73,17,.58,1.16,-.25],[1.38,9.6,.84,1.21,.08],[-2.8,14.5,1.25,1.52,-.34]])l.wound(...S);yx(l,o,u,Gr(e,!1,!0),Yi(71475),vr,A),m2(l,u,Yi(2257),A);const k=l.surface();o.add(vr(new fe(k,c),"Bole • fluted buttresses and grafts")),f2(h,Yi(622));const{tips:d,hang:E}=R2(h,u,Yi(2802),A);return x2(h,u,d,E,Yi(88541),A),Jx(d,u,o,p,a,Yi(72407),vr,A),mx(E,o,p,a,Yi(4811),vr,A),fx(k,o,p,a,Yi(2067),vr,A),o.add(vr(new fe(u.finish(),c),"Scaffolds • branch forks and surface roots")),n.add(o),o}const g2=Object.freeze(Object.defineProperty({__proto__:null,buildTree:T2},Symbol.toStringTag,{value:"Module"}));function M2(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),A=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,c=new ye;let p=0;for(let a=0;a<n.length;++a){const l=n[a];let u=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in l.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(l.attributes[h]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in l.morphAttributes){if(!A.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(l.morphAttributes[h])}if(t){let h;if(e)h=l.index.count;else if(l.attributes.position!==void 0)h=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". The geometry must have either an index or a position attribute"),null;c.addGroup(p,h,a),p+=h}}if(e){let a=0;const l=[];for(let u=0;u<n.length;++u){const h=n[u].index;for(let k=0;k<h.count;++k)l.push(h.getX(k)+a);a+=n[u].attributes.position.count}c.setIndex(l)}for(const a in s){const l=Xd(s[a]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;c.setAttribute(a,l)}for(const a in r){const l=r[a][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[a]=[];for(let u=0;u<l;++u){const h=[];for(let d=0;d<r[a].length;++d)h.push(r[a][d][u]);const k=Xd(h);if(!k)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;c.morphAttributes[a].push(k)}}return c}function Xd(n){let t,e,i,A=-1,s=0;for(let p=0;p<n.length;++p){const a=n[p];if(t===void 0&&(t=a.array.constructor),t!==a.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=a.itemSize),e!==a.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=a.normalized),i!==a.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(A===-1&&(A=a.gpuType),A!==a.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=a.count*e}const r=new t(s),o=new Xe(r,e,i);let c=0;for(let p=0;p<n.length;++p){const a=n[p];if(a.isInterleavedBufferAttribute){const l=c/e;for(let u=0,h=a.count;u<h;u++)for(let k=0;k<e;k++){const d=a.getComponent(u,k);o.setComponent(u+l,k,d)}}else r.set(a.array,c);c+=a.count*e}return A!==void 0&&(o.gpuType=A),o}const ia=new Q;function hi(n,t,e,i,A,s){const r=2*Math.PI*A/4,o=Math.max(s-2*A,0),c=Math.PI/4;ia.copy(t),ia[i]=0,ia.normalize();const p=.5*r/(r+o),a=1-ia.angleTo(n)/c;return Math.sign(ia[e])===1?a*p:o/(r+o)+p+p*(1-a)}class Ml extends $s{constructor(t=1,e=1,i=1,A=2,s=.1){const r=A*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:A,radius:s},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new Q,p=new Q,a=new Q(t,e,i).divideScalar(2).subScalar(s),l=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,k=l.length/6,d=new Q,E=.5/r;for(let S=0,y=0;S<l.length;S+=3,y+=2)switch(c.fromArray(l,S),p.copy(c),p.x-=Math.sign(p.x)*E,p.y-=Math.sign(p.y)*E,p.z-=Math.sign(p.z)*E,p.normalize(),l[S+0]=a.x*Math.sign(c.x)+p.x*s,l[S+1]=a.y*Math.sign(c.y)+p.y*s,l[S+2]=a.z*Math.sign(c.z)+p.z*s,u[S+0]=p.x,u[S+1]=p.y,u[S+2]=p.z,Math.floor(S/k)){case 0:d.set(1,0,0),h[y+0]=hi(d,p,"z","y",s,i),h[y+1]=1-hi(d,p,"y","z",s,e);break;case 1:d.set(-1,0,0),h[y+0]=1-hi(d,p,"z","y",s,i),h[y+1]=1-hi(d,p,"y","z",s,e);break;case 2:d.set(0,1,0),h[y+0]=1-hi(d,p,"x","z",s,t),h[y+1]=hi(d,p,"z","x",s,i);break;case 3:d.set(0,-1,0),h[y+0]=1-hi(d,p,"x","z",s,t),h[y+1]=1-hi(d,p,"z","x",s,i);break;case 4:d.set(0,0,1),h[y+0]=1-hi(d,p,"x","y",s,t),h[y+1]=1-hi(d,p,"y","x",s,e);break;case 5:d.set(0,0,-1),h[y+0]=hi(d,p,"x","y",s,t),h[y+1]=1-hi(d,p,"y","x",s,e);break}}static fromJSON(t){return new Ml(t.width,t.height,t.depth,t.segments,t.radius)}}const q2=-.65,{sin:Hr,cos:ql,PI:b2}=Math,_A=(n,t,e)=>new Q(n,t,e);let bl=225;function Le(){return bl=Math.imul(1664525,bl)+1013904223|0,(bl>>>0)/4294967296}function V2(n,t,e,i,A,s){const r=new Map;function o(a,l,u=1){const h=a.getAttribute("position"),k=a.getAttribute("normal"),d=new Float32Array(h.count*3),E=new Float32Array(h.count*2),S=Le()*2,y=Le()*2;for(let J=0;J<h.count;J++){const m=h.getX(J),f=h.getY(J),I=h.getZ(J),x=1-.22*Le()*.08-.09*Hr(I*.63+m)+.024*ql(m*18+f),g=De.smoothstep(f,31.1,33.6),R=x*u*(f>30?.75+.25*g:.84);d.set([R*.93,R*.96,R],J*3);const T=Math.abs(k.getY(J))>.65,q=Math.abs(k.getX(J))>.62;E.set([S+(q?I:m)*.34,y+(T?I:f)*.34],J*2)}a.setAttribute("color",new Xe(d,3)),a.setAttribute("uv",new Xe(E,2)),r.has(l)||r.set(l,[]),r.get(l).push(a.index?a.toNonIndexed():a)}function c(a,l,u,h,k,d,E,S=.03,y=0,J=1){const m=new Ml(h,k,d,1,S);m.rotateX(y),m.translate(a,l,u),o(m,E,J)}function p(a,l,u,h,k,d=1){const E=l.clone().sub(a),S=a.clone().lerp(l,.5),y=new Ml(u,h,E.length()+.01,1,.05);y.applyQuaternion(new ve().setFromUnitVectors(_A(0,0,1),E.normalize())),y.translate(...S.toArray()),o(y,k,d)}c(0,30.87,152.9,6.93,1.12,26.9,t,.13),c(0,31.57,140.5,5.84,.76,52,i,.06);for(const a of[-1,1]){const l=a*3.08;c(l,32.61,121.85,1,1.6,13.6,e,.12),c(l,32.61,152.41,1,1.6,25.1,e,.12);for(let h=0;h<32;h++){const k=115.9+h*1.58;if(k>128.6&&k<140.3)continue;const d=h>27;if(d&&Le()<.23)continue;const E=d?Le()*.31:0,S=d?Le()*.45:.03*Le();c(l+a*E,33.44-S,k,1.3,.36,1.57,Le()<.25?A:t,.064,S*.3,1.02+Le()*.24)}for(let h=0;h<8;h++){const k=117.3+h*6.25;k>128.6&&k<140.3||(c(l,33.21,k,1.62,2.48,1.48,t,.09),c(l,34.4,k,1.9,.25,1.76,i,.04),c(l,34.75,k,1.51,.58,1.34,Le()<.46?A:t,.13),c(l,35.11,k,.89,.33,.92,s,.15))}c(a*3.33,31.27,153.16,.7,.57,26.1,t,.05),c(a*3.25,30.12,152.88,.59,.41,25.3,i,.045),c(a*2.46,18.81,143.35,3.66,25.61,5.58,e,.14),c(a*2.39,8.4,143,4.1,1.45,6.2,t,.13),p(_A(a*2.44,-1.03,137),_A(a*2.44,8.2,143.5),3.84,4.91,t);const u=_A(a*2.55,10.55,165.35);for(let h=0;h<22;h++){const k=(h+.5)/22*b2*.503,d=19.09;c(u.x,u.y+Hr(k)*d,u.z-ql(k)*d,2.14,1.41,1.58,t,.035,-k,1.06+Le()*.4);const E=_A(u.x,u.y+Hr(k)*(d-.73),u.z-ql(k)*(d-.73)),S=_A(u.x,u.y+Hr(k+.072)*(d-.73),u.z-ql(k+.072)*(d-.73));p(S,E,2.38,.42,i,1.13)}for(let h=0;h<10;h++){const k=146.1+h*1.59,d=30.75-(10.55+Math.sqrt(Math.max(0,19**2-(k-165.35)**2)));c(u.x,30.7-.5*d,k,1.51,d,1.39,e,.06)}for(let h=0;h<4;h++)c(u.x,10+h*5.9,143.29,4.02,.29,5.98,s,.021)}for(let a=0;a<42;a++){const l=Le()<.5?1:-1,u=140.8+Le()*23.2,h=l*(3.36+Le()*.18);let k=_A(h,33.51,u);const d=1+Le()**2*7;for(let E=1;E<9;E++){let S=_A(h+l*.28*Hr(E*.42),33.56-E*d/8,u+.2*Hr(2*E+u));p(k,S,.14+Le()*.19,.24,A,.73+Le()*.4),k=S}}for(const[a,l]of r){const u=new fe(M2(l),a);u.castShadow=u.receiveShadow=!0,n.add(u);for(const h of l)h.dispose()}}const _d=`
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
}`,C2=_d+`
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
}`,U2=`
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
}`;function j2(n,t,e){const i=[],A=[];function s(p,a,l,u){for(const k of u){const d=i.length/3;for(let E=0;E<=l;E++){const S=p+E*(a-p)/l;for(let y=0;y<49;y++){if(i.push(y/48*2-1,S,k),E===l||y===48)continue;const J=d+E*49+y;A.push(J,J+49,J+1,J+49,J+49+1,J+1)}}}}s(-9.4,-6.53,76,[0]),s(0,7.4,272,[.68,.92,.32,0]);const r=new ye;r.setAttribute("position",new $t(i,3)),r.setIndex(A);const o=new Ue({uniforms:{time:t,sun:{value:e}},vertexShader:C2,fragmentShader:U2,side:Se,transparent:!0,depthWrite:!1,forceSinglePass:!0}),c=new fe(r,o);c.frustumCulled=!1,c.renderOrder=1,n.add(c)}function W2(n,t,e){const i=new Bh,A=new wa(1,0);i.setAttribute("position",A.getAttribute("position"));const s=e?6500:36e3,r=new Float32Array(s*4);for(let p=0;p<s;p++)r.set([Le(),Le(),Le(),Le()],4*p);i.setAttribute("seed",new oo(r,4)),i.instanceCount=s;const o=new Ue({uniforms:{time:t},transparent:!0,depthWrite:!1,vertexShader:_d+`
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
  `}),c=new fe(i,o);c.frustumCulled=!1,c.renderOrder=2,n.add(c)}async function G2(n){const t=new un;t.name="The fractured aqueduct",t.rotation.y=q2,bl=225;const[e,i,A,s]=await Promise.all(["stone","brick","floor","moss"].map(async o=>new jA({...await n.tex(o),vertexColors:!0,color:o==="moss"?7508801:16777215,roughness:.86}))),r=new jA({color:3820867,metalness:.72,roughness:.49,vertexColors:!0});V2(t,e,i,A,s,r),j2(t,n.time,n.sun),W2(t,n.time,n.quality==="live"),n.scene.add(t)}const K2=Object.freeze(Object.defineProperty({__proto__:null,buildWater:G2},Symbol.toStringTag,{value:"Module"}))})();
