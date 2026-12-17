(function(){"use strict";const Ks={ROTATE:0,DOLLY:1,PAN:2},ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},r1=0,Qu=1,o1=2,Ul=1,a1=2,zi=3,Xi=0,Gn=1,Se=2,ji=0,Os=1,$A=2,Nu=3,Pu=4,l1=5,ts=100,c1=101,p1=102,u1=103,h1=104,S1=200,d1=201,k1=202,E1=203,jl=204,Wl=205,m1=206,J1=207,f1=208,y1=209,I1=210,x1=211,R1=212,T1=213,g1=214,Gl=0,Kl=1,wl=2,Zs=3,Ol=4,Zl=5,Ql=6,Nl=7,Pl=0,M1=1,b1=2,yA=0,q1=1,V1=2,C1=3,U1=4,j1=5,W1=6,G1=7,Lu=300,Qs=301,Ns=302,sa=303,Ll=304,ra=306,IA=1e3,es=1001,Bl=1002,Be=1003,K1=1004,oa=1005,Mn=1006,vl=1007,_i=1008,w1=1008,Wi=1009,Bu=1010,vu=1011,Yr=1012,Hl=1013,xA=1014,Pn=1015,Gi=1016,Yl=1017,Fl=1018,Fr=1020,Hu=35902,Yu=35899,Fu=1021,Du=1022,pn=1023,Dr=1026,zr=1027,Dl=1028,zl=1029,Xl=1030,_l=1031,$l=1033,aa=33776,la=33777,ca=33778,pa=33779,tc=35840,ec=35841,nc=35842,ic=35843,Ac=36196,sc=37492,rc=37496,oc=37808,ac=37809,lc=37810,cc=37811,pc=37812,uc=37813,hc=37814,Sc=37815,dc=37816,kc=37817,Ec=37818,mc=37819,Jc=37820,fc=37821,yc=36492,Ic=36494,xc=36495,Rc=36283,Tc=36284,gc=36285,Mc=36286,O1=3200,Z1=3201,bc=0,Q1=1,RA="",Ln="srgb",ns="srgb-linear",ua="linear",Je="srgb",Ps=7680,zu=519,N1=512,P1=513,L1=514,Xu=515,B1=516,v1=517,H1=518,Y1=519,qc=35044,_u=35048,$u="300 es",Ki=2e3,ha=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const A=i[t];if(A!==void 0){const s=A.indexOf(e);s!==-1&&A.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const A=i.slice(0);for(let s=0,r=A.length;s<r;s++)A[s].call(this,t);t.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let th=1234567;const Xr=Math.PI/180,_r=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Vc(n,t){return(n%t+t)%t}function F1(n,t,e,i,A){return i+(n-t)*(A-i)/(e-t)}function D1(n,t,e){return n!==t?(e-n)/(t-n):0}function $r(n,t,e){return(1-e)*n+e*t}function z1(n,t,e,i){return $r(n,t,1-Math.exp(-e*i))}function X1(n,t=1){return t-Math.abs(Vc(n,t*2)-t)}function _1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function tk(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ek(n,t){return n+Math.random()*(t-n)}function nk(n){return n*(.5-Math.random())}function ik(n){n!==void 0&&(th=n);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ak(n){return n*Xr}function sk(n){return n*_r}function rk(n){return(n&n-1)===0&&n!==0}function ok(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ak(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lk(n,t,e,i,A){const s=Math.cos,r=Math.sin,o=s(e/2),c=r(e/2),p=s((t+i)/2),a=r((t+i)/2),l=s((t-i)/2),h=r((t-i)/2),u=s((i-t)/2),k=r((i-t)/2);switch(A){case"XYX":n.set(o*a,c*l,c*h,o*p);break;case"YZY":n.set(c*h,o*a,c*l,o*p);break;case"ZXZ":n.set(c*l,c*h,o*a,o*p);break;case"XZX":n.set(o*a,c*k,c*u,o*p);break;case"YXY":n.set(c*u,o*a,c*k,o*p);break;case"ZYZ":n.set(c*k,c*u,o*a,o*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+A)}}function ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const De={DEG2RAD:Xr,RAD2DEG:_r,generateUUID:$i,clamp:se,euclideanModulo:Vc,mapLinear:F1,inverseLerp:D1,lerp:$r,damp:z1,pingpong:X1,smoothstep:_1,smootherstep:$1,randInt:tk,randFloat:ek,randFloatSpread:nk,seededRandom:ik,degToRad:Ak,radToDeg:sk,isPowerOfTwo:rk,ceilPowerOfTwo:ok,floorPowerOfTwo:ak,setQuaternionFromProperEuler:lk,normalize:me,denormalize:ki};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,A=t.elements;return this.x=A[0]*e+A[3]*i+A[6],this.y=A[1]*e+A[4]*i+A[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),A=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*A+t.x,this.y=s*A+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t=0,e=0,i=0,A=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=A}static slerpFlat(t,e,i,A,s,r,o){let c=i[A+0],p=i[A+1],a=i[A+2],l=i[A+3];const h=s[r+0],u=s[r+1],k=s[r+2],d=s[r+3];if(o===0){t[e+0]=c,t[e+1]=p,t[e+2]=a,t[e+3]=l;return}if(o===1){t[e+0]=h,t[e+1]=u,t[e+2]=k,t[e+3]=d;return}if(l!==d||c!==h||p!==u||a!==k){let E=1-o;const S=c*h+p*u+a*k+l*d,f=S>=0?1:-1,m=1-S*S;if(m>Number.EPSILON){const y=Math.sqrt(m),I=Math.atan2(y,S*f);E=Math.sin(E*I)/y,o=Math.sin(o*I)/y}const J=o*f;if(c=c*E+h*J,p=p*E+u*J,a=a*E+k*J,l=l*E+d*J,E===1-o){const y=1/Math.sqrt(c*c+p*p+a*a+l*l);c*=y,p*=y,a*=y,l*=y}}t[e]=c,t[e+1]=p,t[e+2]=a,t[e+3]=l}static multiplyQuaternionsFlat(t,e,i,A,s,r){const o=i[A],c=i[A+1],p=i[A+2],a=i[A+3],l=s[r],h=s[r+1],u=s[r+2],k=s[r+3];return t[e]=o*k+a*l+c*u-p*h,t[e+1]=c*k+a*h+p*l-o*u,t[e+2]=p*k+a*u+o*h-c*l,t[e+3]=a*k-o*l-c*h-p*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,A){return this._x=t,this._y=e,this._z=i,this._w=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,A=t._y,s=t._z,r=t._order,o=Math.cos,c=Math.sin,p=o(i/2),a=o(A/2),l=o(s/2),h=c(i/2),u=c(A/2),k=c(s/2);switch(r){case"XYZ":this._x=h*a*l+p*u*k,this._y=p*u*l-h*a*k,this._z=p*a*k+h*u*l,this._w=p*a*l-h*u*k;break;case"YXZ":this._x=h*a*l+p*u*k,this._y=p*u*l-h*a*k,this._z=p*a*k-h*u*l,this._w=p*a*l+h*u*k;break;case"ZXY":this._x=h*a*l-p*u*k,this._y=p*u*l+h*a*k,this._z=p*a*k+h*u*l,this._w=p*a*l-h*u*k;break;case"ZYX":this._x=h*a*l-p*u*k,this._y=p*u*l+h*a*k,this._z=p*a*k-h*u*l,this._w=p*a*l+h*u*k;break;case"YZX":this._x=h*a*l+p*u*k,this._y=p*u*l+h*a*k,this._z=p*a*k-h*u*l,this._w=p*a*l-h*u*k;break;case"XZY":this._x=h*a*l-p*u*k,this._y=p*u*l-h*a*k,this._z=p*a*k+h*u*l,this._w=p*a*l+h*u*k;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,A=Math.sin(i);return this._x=t.x*A,this._y=t.y*A,this._z=t.z*A,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],A=e[4],s=e[8],r=e[1],o=e[5],c=e[9],p=e[2],a=e[6],l=e[10],h=i+o+l;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(a-c)*u,this._y=(s-p)*u,this._z=(r-A)*u}else if(i>o&&i>l){const u=2*Math.sqrt(1+i-o-l);this._w=(a-c)/u,this._x=.25*u,this._y=(A+r)/u,this._z=(s+p)/u}else if(o>l){const u=2*Math.sqrt(1+o-i-l);this._w=(s-p)/u,this._x=(A+r)/u,this._y=.25*u,this._z=(c+a)/u}else{const u=2*Math.sqrt(1+l-i-o);this._w=(r-A)/u,this._x=(s+p)/u,this._y=(c+a)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const A=Math.min(1,e/i);return this.slerp(t,A),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,A=t._y,s=t._z,r=t._w,o=e._x,c=e._y,p=e._z,a=e._w;return this._x=i*a+r*o+A*p-s*c,this._y=A*a+r*c+s*o-i*p,this._z=s*a+r*p+i*c-A*o,this._w=r*a-i*o-A*c-s*p,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,A=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+A*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=A,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*A+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const p=Math.sqrt(c),a=Math.atan2(p,o),l=Math.sin((1-e)*a)/p,h=Math.sin(e*a)/p;return this._w=r*l+this._w*h,this._x=i*l+this._x*h,this._y=A*l+this._y*h,this._z=s*l+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),A=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(A*Math.sin(t),A*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,A=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*A,this.y=s[1]*e+s[4]*i+s[7]*A,this.z=s[2]*e+s[5]*i+s[8]*A,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,A=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*A+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*A+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*A+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*A+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,A=this.z,s=t.x,r=t.y,o=t.z,c=t.w,p=2*(r*A-o*i),a=2*(o*e-s*A),l=2*(s*i-r*e);return this.x=e+c*p+r*l-o*a,this.y=i+c*a+o*p-s*l,this.z=A+c*l+s*a-r*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,A=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*A,this.y=s[1]*e+s[5]*i+s[9]*A,this.z=s[2]*e+s[6]*i+s[10]*A,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,A=t.y,s=t.z,r=e.x,o=e.y,c=e.z;return this.x=A*c-s*o,this.y=s*r-i*c,this.z=i*o-A*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,A=this.z-t.z;return e*e+i*i+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const A=Math.sin(e)*t;return this.x=A*Math.sin(i),this.y=Math.cos(e)*t,this.z=A*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),A=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=A,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cc=new N,eh=new ve;class ie{constructor(t,e,i,A,s,r,o,c,p){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,A,s,r,o,c,p)}set(t,e,i,A,s,r,o,c,p){const a=this.elements;return a[0]=t,a[1]=A,a[2]=o,a[3]=e,a[4]=s,a[5]=c,a[6]=i,a[7]=r,a[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,A=e.elements,s=this.elements,r=i[0],o=i[3],c=i[6],p=i[1],a=i[4],l=i[7],h=i[2],u=i[5],k=i[8],d=A[0],E=A[3],S=A[6],f=A[1],m=A[4],J=A[7],y=A[2],I=A[5],R=A[8];return s[0]=r*d+o*f+c*y,s[3]=r*E+o*m+c*I,s[6]=r*S+o*J+c*R,s[1]=p*d+a*f+l*y,s[4]=p*E+a*m+l*I,s[7]=p*S+a*J+l*R,s[2]=h*d+u*f+k*y,s[5]=h*E+u*m+k*I,s[8]=h*S+u*J+k*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],r=t[4],o=t[5],c=t[6],p=t[7],a=t[8];return e*r*a-e*o*p-i*s*a+i*o*c+A*s*p-A*r*c}invert(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],r=t[4],o=t[5],c=t[6],p=t[7],a=t[8],l=a*r-o*p,h=o*c-a*s,u=p*s-r*c,k=e*l+i*h+A*u;if(k===0)return this.set(0,0,0,0,0,0,0,0,0);const d=1/k;return t[0]=l*d,t[1]=(A*p-a*i)*d,t[2]=(o*i-A*r)*d,t[3]=h*d,t[4]=(a*e-A*c)*d,t[5]=(A*s-o*e)*d,t[6]=u*d,t[7]=(i*c-p*e)*d,t[8]=(r*e-i*s)*d,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,A,s,r,o){const c=Math.cos(s),p=Math.sin(s);return this.set(i*c,i*p,-i*(c*r+p*o)+r+t,-A*p,A*c,-A*(-p*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let A=0;A<9;A++)if(e[A]!==i[A])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uc=new ie;function nh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ck(){const n=to("canvas");return n.style.display="block",n}const ih={};function eo(n){n in ih||(ih[n]=!0,console.warn(n))}function pk(n,t,e){return new Promise(function(i,A){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:A();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Ah=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uk(){const n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(A,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Je&&(A.r=tA(A.r),A.g=tA(A.g),A.b=tA(A.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(A.applyMatrix3(this.spaces[s].toXYZ),A.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Je&&(A.r=Ls(A.r),A.g=Ls(A.g),A.b=Ls(A.b))),A},workingToColorSpace:function(A,s){return this.convert(A,this.workingColorSpace,s)},colorSpaceToWorking:function(A,s){return this.convert(A,s,this.workingColorSpace)},getPrimaries:function(A){return this.spaces[A].primaries},getTransfer:function(A){return A===RA?ua:this.spaces[A].transfer},getToneMappingMode:function(A){return this.spaces[A].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(A,s=this.workingColorSpace){return A.fromArray(this.spaces[s].luminanceCoefficients)},define:function(A){Object.assign(this.spaces,A)},_getMatrix:function(A,s,r){return A.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(A){return this.spaces[A].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(A=this.workingColorSpace){return this.spaces[A].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(A,s){return eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(A,s)},toWorkingColorSpace:function(A,s){return eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(A,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:Ah,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:Je,toXYZ:Ah,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const ue=uk();function tA(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class hk{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=to("canvas")),Bs.width=t.width,Bs.height=t.height;const A=Bs.getContext("2d");t instanceof ImageData?A.putImageData(t,0,0):A.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=to("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const A=i.getImageData(0,0,t.width,t.height),s=A.data;for(let r=0;r<s.length;r++)s[r]=tA(s[r]/255)*255;return i.putImageData(A,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(tA(e[i]/255)*255):e[i]=tA(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sk=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sk++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},A=this.data;if(A!==null){let s;if(Array.isArray(A)){s=[];for(let r=0,o=A.length;r<o;r++)A[r].isDataTexture?s.push(Wc(A[r].image)):s.push(Wc(A[r]))}else s=Wc(A);i.url=s}return e||(t.images[this.uuid]=i),i}}function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hk.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dk=0;const Gc=new N;class un extends is{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,i=es,A=es,s=Mn,r=_i,o=pn,c=Wi,p=un.DEFAULT_ANISOTROPY,a=RA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dk++}),this.uuid=$i(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=A,this.magFilter=s,this.minFilter=r,this.anisotropy=p,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const A=this[e];if(A===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}A&&i&&A.isVector2&&i.isVector2||A&&i&&A.isVector3&&i.isVector3||A&&i&&A.isMatrix3&&i.isMatrix3?A.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case IA:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case IA:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null,un.DEFAULT_MAPPING=Lu,un.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,A=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=A}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,A){return this.x=t,this.y=e,this.z=i,this.w=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,A=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*A+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*A+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*A+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*A+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,A,s;const c=t.elements,p=c[0],a=c[4],l=c[8],h=c[1],u=c[5],k=c[9],d=c[2],E=c[6],S=c[10];if(Math.abs(a-h)<.01&&Math.abs(l-d)<.01&&Math.abs(k-E)<.01){if(Math.abs(a+h)<.1&&Math.abs(l+d)<.1&&Math.abs(k+E)<.1&&Math.abs(p+u+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const m=(p+1)/2,J=(u+1)/2,y=(S+1)/2,I=(a+h)/4,R=(l+d)/4,g=(k+E)/4;return m>J&&m>y?m<.01?(i=0,A=.707106781,s=.707106781):(i=Math.sqrt(m),A=I/i,s=R/i):J>y?J<.01?(i=.707106781,A=0,s=.707106781):(A=Math.sqrt(J),i=I/A,s=g/A):y<.01?(i=.707106781,A=.707106781,s=0):(s=Math.sqrt(y),i=R/s,A=g/s),this.set(i,A,s,e),this}let f=Math.sqrt((E-k)*(E-k)+(l-d)*(l-d)+(h-a)*(h-a));return Math.abs(f)<.001&&(f=1),this.x=(E-k)/f,this.y=(l-d)/f,this.z=(h-a)/f,this.w=Math.acos((p+u+S-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kk extends is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const A={width:t,height:e,depth:i.depth},s=new un(A);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let A=0,s=this.textures.length;A<s;A++)this.textures[A].image.width=t,this.textures[A].image.height=e,this.textures[A].image.depth=i,this.textures[A].isArrayTexture=this.textures[A].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const A=Object.assign({},t.textures[e].image);this.textures[e].source=new jc(A)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends kk{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class rh extends un{constructor(t=null,e=1,i=1,A=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:A},this.magFilter=Be,this.minFilter=Be,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class oh extends un{constructor(t=null,e=1,i=1,A=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:A},this.magFilter=Be,this.minFilter=Be,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class TA{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,mi):mi.fromBufferAttribute(s,r),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}const A=t.children;for(let s=0,r=A.length;s<r;s++)this.expandByObject(A[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),da.subVectors(this.max,no),vs.subVectors(t.a,no),Hs.subVectors(t.b,no),Ys.subVectors(t.c,no),gA.subVectors(Hs,vs),MA.subVectors(Ys,Hs),As.subVectors(vs,Ys);let e=[0,-gA.z,gA.y,0,-MA.z,MA.y,0,-As.z,As.y,gA.z,0,-gA.x,MA.z,0,-MA.x,As.z,0,-As.x,-gA.y,gA.x,0,-MA.y,MA.x,0,-As.y,As.x,0];return!Kc(e,vs,Hs,Ys,da)||(e=[1,0,0,0,1,0,0,0,1],!Kc(e,vs,Hs,Ys,da))?!1:(ka.crossVectors(gA,MA),e=[ka.x,ka.y,ka.z],Kc(e,vs,Hs,Ys,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(eA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),eA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),eA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),eA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),eA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),eA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),eA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),eA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(eA),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const eA=[new N,new N,new N,new N,new N,new N,new N,new N],mi=new N,Sa=new TA,vs=new N,Hs=new N,Ys=new N,gA=new N,MA=new N,As=new N,no=new N,da=new N,ka=new N,ss=new N;function Kc(n,t,e,i,A){for(let s=0,r=n.length-3;s<=r;s+=3){ss.fromArray(n,s);const o=A.x*Math.abs(ss.x)+A.y*Math.abs(ss.y)+A.z*Math.abs(ss.z),c=t.dot(ss),p=e.dot(ss),a=i.dot(ss);if(Math.max(-Math.max(c,p,a),Math.min(c,p,a))>o)return!1}return!0}const Ek=new TA,io=new N,wc=new N;class rs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ek.setFromPoints(t).getCenter(i);let A=0;for(let s=0,r=t.length;s<r;s++)A=Math.max(A,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(A),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);const e=io.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),A=(i-this.radius)*.5;this.center.addScaledVector(io,A/i),this.radius+=A}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(wc)),this.expandByPoint(io.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const nA=new N,Oc=new N,Ea=new N,bA=new N,Zc=new N,ma=new N,Qc=new N;class Nc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nA)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=nA.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nA.copy(this.origin).addScaledVector(this.direction,e),nA.distanceToSquared(t))}distanceSqToSegment(t,e,i,A){Oc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),bA.copy(this.origin).sub(Oc);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Ea),o=bA.dot(this.direction),c=-bA.dot(Ea),p=bA.lengthSq(),a=Math.abs(1-r*r);let l,h,u,k;if(a>0)if(l=r*c-o,h=r*o-c,k=s*a,l>=0)if(h>=-k)if(h<=k){const d=1/a;l*=d,h*=d,u=l*(l+r*h+2*o)+h*(r*l+h+2*c)+p}else h=s,l=Math.max(0,-(r*h+o)),u=-l*l+h*(h+2*c)+p;else h=-s,l=Math.max(0,-(r*h+o)),u=-l*l+h*(h+2*c)+p;else h<=-k?(l=Math.max(0,-(-r*s+o)),h=l>0?-s:Math.min(Math.max(-s,-c),s),u=-l*l+h*(h+2*c)+p):h<=k?(l=0,h=Math.min(Math.max(-s,-c),s),u=h*(h+2*c)+p):(l=Math.max(0,-(r*s+o)),h=l>0?s:Math.min(Math.max(-s,-c),s),u=-l*l+h*(h+2*c)+p);else h=r>0?-s:s,l=Math.max(0,-(r*h+o)),u=-l*l+h*(h+2*c)+p;return i&&i.copy(this.origin).addScaledVector(this.direction,l),A&&A.copy(Oc).addScaledVector(Ea,h),u}intersectSphere(t,e){nA.subVectors(t.center,this.origin);const i=nA.dot(this.direction),A=nA.dot(nA)-i*i,s=t.radius*t.radius;if(A>s)return null;const r=Math.sqrt(s-A),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,A,s,r,o,c;const p=1/this.direction.x,a=1/this.direction.y,l=1/this.direction.z,h=this.origin;return p>=0?(i=(t.min.x-h.x)*p,A=(t.max.x-h.x)*p):(i=(t.max.x-h.x)*p,A=(t.min.x-h.x)*p),a>=0?(s=(t.min.y-h.y)*a,r=(t.max.y-h.y)*a):(s=(t.max.y-h.y)*a,r=(t.min.y-h.y)*a),i>r||s>A||((s>i||isNaN(i))&&(i=s),(r<A||isNaN(A))&&(A=r),l>=0?(o=(t.min.z-h.z)*l,c=(t.max.z-h.z)*l):(o=(t.max.z-h.z)*l,c=(t.min.z-h.z)*l),i>c||o>A)||((o>i||i!==i)&&(i=o),(c<A||A!==A)&&(A=c),A<0)?null:this.at(i>=0?i:A,e)}intersectsBox(t){return this.intersectBox(t,nA)!==null}intersectTriangle(t,e,i,A,s){Zc.subVectors(e,t),ma.subVectors(i,t),Qc.crossVectors(Zc,ma);let r=this.direction.dot(Qc),o;if(r>0){if(A)return null;o=1}else if(r<0)o=-1,r=-r;else return null;bA.subVectors(this.origin,t);const c=o*this.direction.dot(ma.crossVectors(bA,ma));if(c<0)return null;const p=o*this.direction.dot(Zc.cross(bA));if(p<0||c+p>r)return null;const a=-o*bA.dot(Qc);return a<0?null:this.at(a/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,i,A,s,r,o,c,p,a,l,h,u,k,d,E){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,A,s,r,o,c,p,a,l,h,u,k,d,E)}set(t,e,i,A,s,r,o,c,p,a,l,h,u,k,d,E){const S=this.elements;return S[0]=t,S[4]=e,S[8]=i,S[12]=A,S[1]=s,S[5]=r,S[9]=o,S[13]=c,S[2]=p,S[6]=a,S[10]=l,S[14]=h,S[3]=u,S[7]=k,S[11]=d,S[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,A=1/Fs.setFromMatrixColumn(t,0).length(),s=1/Fs.setFromMatrixColumn(t,1).length(),r=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*A,e[1]=i[1]*A,e[2]=i[2]*A,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,A=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(A),p=Math.sin(A),a=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){const h=r*a,u=r*l,k=o*a,d=o*l;e[0]=c*a,e[4]=-c*l,e[8]=p,e[1]=u+k*p,e[5]=h-d*p,e[9]=-o*c,e[2]=d-h*p,e[6]=k+u*p,e[10]=r*c}else if(t.order==="YXZ"){const h=c*a,u=c*l,k=p*a,d=p*l;e[0]=h+d*o,e[4]=k*o-u,e[8]=r*p,e[1]=r*l,e[5]=r*a,e[9]=-o,e[2]=u*o-k,e[6]=d+h*o,e[10]=r*c}else if(t.order==="ZXY"){const h=c*a,u=c*l,k=p*a,d=p*l;e[0]=h-d*o,e[4]=-r*l,e[8]=k+u*o,e[1]=u+k*o,e[5]=r*a,e[9]=d-h*o,e[2]=-r*p,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const h=r*a,u=r*l,k=o*a,d=o*l;e[0]=c*a,e[4]=k*p-u,e[8]=h*p+d,e[1]=c*l,e[5]=d*p+h,e[9]=u*p-k,e[2]=-p,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,u=r*p,k=o*c,d=o*p;e[0]=c*a,e[4]=d-h*l,e[8]=k*l+u,e[1]=l,e[5]=r*a,e[9]=-o*a,e[2]=-p*a,e[6]=u*l+k,e[10]=h-d*l}else if(t.order==="XZY"){const h=r*c,u=r*p,k=o*c,d=o*p;e[0]=c*a,e[4]=-l,e[8]=p*a,e[1]=h*l+d,e[5]=r*a,e[9]=u*l-k,e[2]=k*l-u,e[6]=o*a,e[10]=d*l+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mk,t,Jk)}lookAt(t,e,i){const A=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),qA.crossVectors(i,Bn),qA.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),qA.crossVectors(i,Bn)),qA.normalize(),Ja.crossVectors(Bn,qA),A[0]=qA.x,A[4]=Ja.x,A[8]=Bn.x,A[1]=qA.y,A[5]=Ja.y,A[9]=Bn.y,A[2]=qA.z,A[6]=Ja.z,A[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,A=e.elements,s=this.elements,r=i[0],o=i[4],c=i[8],p=i[12],a=i[1],l=i[5],h=i[9],u=i[13],k=i[2],d=i[6],E=i[10],S=i[14],f=i[3],m=i[7],J=i[11],y=i[15],I=A[0],R=A[4],g=A[8],x=A[12],T=A[1],M=A[5],b=A[9],q=A[13],U=A[2],W=A[6],O=A[10],Q=A[14],w=A[3],L=A[7],D=A[11],tt=A[15];return s[0]=r*I+o*T+c*U+p*w,s[4]=r*R+o*M+c*W+p*L,s[8]=r*g+o*b+c*O+p*D,s[12]=r*x+o*q+c*Q+p*tt,s[1]=a*I+l*T+h*U+u*w,s[5]=a*R+l*M+h*W+u*L,s[9]=a*g+l*b+h*O+u*D,s[13]=a*x+l*q+h*Q+u*tt,s[2]=k*I+d*T+E*U+S*w,s[6]=k*R+d*M+E*W+S*L,s[10]=k*g+d*b+E*O+S*D,s[14]=k*x+d*q+E*Q+S*tt,s[3]=f*I+m*T+J*U+y*w,s[7]=f*R+m*M+J*W+y*L,s[11]=f*g+m*b+J*O+y*D,s[15]=f*x+m*q+J*Q+y*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],A=t[8],s=t[12],r=t[1],o=t[5],c=t[9],p=t[13],a=t[2],l=t[6],h=t[10],u=t[14],k=t[3],d=t[7],E=t[11],S=t[15];return k*(+s*c*l-A*p*l-s*o*h+i*p*h+A*o*u-i*c*u)+d*(+e*c*u-e*p*h+s*r*h-A*r*u+A*p*a-s*c*a)+E*(+e*p*l-e*o*u-s*r*l+i*r*u+s*o*a-i*p*a)+S*(-A*o*a-e*c*l+e*o*h+A*r*l-i*r*h+i*c*a)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const A=this.elements;return t.isVector3?(A[12]=t.x,A[13]=t.y,A[14]=t.z):(A[12]=t,A[13]=e,A[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],A=t[2],s=t[3],r=t[4],o=t[5],c=t[6],p=t[7],a=t[8],l=t[9],h=t[10],u=t[11],k=t[12],d=t[13],E=t[14],S=t[15],f=l*E*p-d*h*p+d*c*u-o*E*u-l*c*S+o*h*S,m=k*h*p-a*E*p-k*c*u+r*E*u+a*c*S-r*h*S,J=a*d*p-k*l*p+k*o*u-r*d*u-a*o*S+r*l*S,y=k*l*c-a*d*c-k*o*h+r*d*h+a*o*E-r*l*E,I=e*f+i*m+A*J+s*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/I;return t[0]=f*R,t[1]=(d*h*s-l*E*s-d*A*u+i*E*u+l*A*S-i*h*S)*R,t[2]=(o*E*s-d*c*s+d*A*p-i*E*p-o*A*S+i*c*S)*R,t[3]=(l*c*s-o*h*s-l*A*p+i*h*p+o*A*u-i*c*u)*R,t[4]=m*R,t[5]=(a*E*s-k*h*s+k*A*u-e*E*u-a*A*S+e*h*S)*R,t[6]=(k*c*s-r*E*s-k*A*p+e*E*p+r*A*S-e*c*S)*R,t[7]=(r*h*s-a*c*s+a*A*p-e*h*p-r*A*u+e*c*u)*R,t[8]=J*R,t[9]=(k*l*s-a*d*s-k*i*u+e*d*u+a*i*S-e*l*S)*R,t[10]=(r*d*s-k*o*s+k*i*p-e*d*p-r*i*S+e*o*S)*R,t[11]=(a*o*s-r*l*s-a*i*p+e*l*p+r*i*u-e*o*u)*R,t[12]=y*R,t[13]=(a*d*A-k*l*A+k*i*h-e*d*h-a*i*E+e*l*E)*R,t[14]=(k*o*A-r*d*A-k*i*c+e*d*c+r*i*E-e*o*E)*R,t[15]=(r*l*A-a*o*A+a*i*c-e*l*c-r*i*h+e*o*h)*R,this}scale(t){const e=this.elements,i=t.x,A=t.y,s=t.z;return e[0]*=i,e[4]*=A,e[8]*=s,e[1]*=i,e[5]*=A,e[9]*=s,e[2]*=i,e[6]*=A,e[10]*=s,e[3]*=i,e[7]*=A,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],A=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,A))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),A=Math.sin(e),s=1-i,r=t.x,o=t.y,c=t.z,p=s*r,a=s*o;return this.set(p*r+i,p*o-A*c,p*c+A*o,0,p*o+A*c,a*o+i,a*c-A*r,0,p*c-A*o,a*c+A*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,A,s,r){return this.set(1,i,s,0,t,1,r,0,e,A,1,0,0,0,0,1),this}compose(t,e,i){const A=this.elements,s=e._x,r=e._y,o=e._z,c=e._w,p=s+s,a=r+r,l=o+o,h=s*p,u=s*a,k=s*l,d=r*a,E=r*l,S=o*l,f=c*p,m=c*a,J=c*l,y=i.x,I=i.y,R=i.z;return A[0]=(1-(d+S))*y,A[1]=(u+J)*y,A[2]=(k-m)*y,A[3]=0,A[4]=(u-J)*I,A[5]=(1-(h+S))*I,A[6]=(E+f)*I,A[7]=0,A[8]=(k+m)*R,A[9]=(E-f)*R,A[10]=(1-(h+d))*R,A[11]=0,A[12]=t.x,A[13]=t.y,A[14]=t.z,A[15]=1,this}decompose(t,e,i){const A=this.elements;let s=Fs.set(A[0],A[1],A[2]).length();const r=Fs.set(A[4],A[5],A[6]).length(),o=Fs.set(A[8],A[9],A[10]).length();this.determinant()<0&&(s=-s),t.x=A[12],t.y=A[13],t.z=A[14],Ji.copy(this);const p=1/s,a=1/r,l=1/o;return Ji.elements[0]*=p,Ji.elements[1]*=p,Ji.elements[2]*=p,Ji.elements[4]*=a,Ji.elements[5]*=a,Ji.elements[6]*=a,Ji.elements[8]*=l,Ji.elements[9]*=l,Ji.elements[10]*=l,e.setFromRotationMatrix(Ji),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,A,s,r,o=Ki,c=!1){const p=this.elements,a=2*s/(e-t),l=2*s/(i-A),h=(e+t)/(e-t),u=(i+A)/(i-A);let k,d;if(c)k=s/(r-s),d=r*s/(r-s);else if(o===Ki)k=-(r+s)/(r-s),d=-2*r*s/(r-s);else if(o===ha)k=-r/(r-s),d=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return p[0]=a,p[4]=0,p[8]=h,p[12]=0,p[1]=0,p[5]=l,p[9]=u,p[13]=0,p[2]=0,p[6]=0,p[10]=k,p[14]=d,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,i,A,s,r,o=Ki,c=!1){const p=this.elements,a=2/(e-t),l=2/(i-A),h=-(e+t)/(e-t),u=-(i+A)/(i-A);let k,d;if(c)k=1/(r-s),d=r/(r-s);else if(o===Ki)k=-2/(r-s),d=-(r+s)/(r-s);else if(o===ha)k=-1/(r-s),d=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return p[0]=a,p[4]=0,p[8]=0,p[12]=h,p[1]=0,p[5]=l,p[9]=0,p[13]=u,p[2]=0,p[6]=0,p[10]=k,p[14]=d,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let A=0;A<16;A++)if(e[A]!==i[A])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Fs=new N,Ji=new te,mk=new N(0,0,0),Jk=new N(1,1,1),qA=new N,Ja=new N,Bn=new N,ah=new te,lh=new ve;class ti{constructor(t=0,e=0,i=0,A=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=A}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,A=this._order){return this._x=t,this._y=e,this._z=i,this._order=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const A=t.elements,s=A[0],r=A[4],o=A[8],c=A[1],p=A[5],a=A[9],l=A[2],h=A[6],u=A[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-a,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,p),this._z=0);break;case"YXZ":this._x=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,p)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-r,p)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,p));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,p),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,p),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-a,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fk=0;const ph=new N,Ds=new ve,iA=new te,fa=new N,Ao=new N,yk=new N,Ik=new ve,uh=new N(1,0,0),hh=new N(0,1,0),Sh=new N(0,0,1),dh={type:"added"},xk={type:"removed"},zs={type:"childadded",child:null},Pc={type:"childremoved",child:null};class ze extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fk++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new N,e=new ti,i=new ve,A=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:A},modelViewMatrix:{value:new te},normalMatrix:{value:new ie}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(iA.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);const A=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?iA.lookAt(Ao,fa,this.up):iA.lookAt(fa,Ao,this.up),this.quaternion.setFromRotationMatrix(iA),A&&(iA.extractRotation(A.matrixWorld),Ds.setFromRotationMatrix(iA),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xk),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),iA.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),iA.multiply(t.parent.matrixWorld)),t.applyMatrix4(iA),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,A=this.children.length;i<A;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const A=this.children;for(let s=0,r=A.length;s<r;s++)A[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,yk),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Ik,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,A=e.length;i<A;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const A=this.children;for(let s=0,r=A.length;s<r;s++)A[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const A={};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.castShadow===!0&&(A.castShadow=!0),this.receiveShadow===!0&&(A.receiveShadow=!0),this.visible===!1&&(A.visible=!1),this.frustumCulled===!1&&(A.frustumCulled=!1),this.renderOrder!==0&&(A.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(A.userData=this.userData),A.layers=this.layers.mask,A.matrix=this.matrix.toArray(),A.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(A.matrixAutoUpdate=!1),this.isInstancedMesh&&(A.type="InstancedMesh",A.count=this.count,A.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(A.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(A.type="BatchedMesh",A.perObjectFrustumCulled=this.perObjectFrustumCulled,A.sortObjects=this.sortObjects,A.drawRanges=this._drawRanges,A.reservedRanges=this._reservedRanges,A.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),A.instanceInfo=this._instanceInfo.map(o=>({...o})),A.availableInstanceIds=this._availableInstanceIds.slice(),A.availableGeometryIds=this._availableGeometryIds.slice(),A.nextIndexStart=this._nextIndexStart,A.nextVertexStart=this._nextVertexStart,A.geometryCount=this._geometryCount,A.maxInstanceCount=this._maxInstanceCount,A.maxVertexCount=this._maxVertexCount,A.maxIndexCount=this._maxIndexCount,A.geometryInitialized=this._geometryInitialized,A.matricesTexture=this._matricesTexture.toJSON(t),A.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(A.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(A.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(A.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?A.background=this.background.toJSON():this.background.isTexture&&(A.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(A.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){A.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let p=0,a=c.length;p<a;p++){const l=c[p];s(t.shapes,l)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(A.bindMode=this.bindMode,A.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),A.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,p=this.material.length;c<p;c++)o.push(s(t.materials,this.material[c]));A.material=o}else A.material=s(t.materials,this.material);if(this.children.length>0){A.children=[];for(let o=0;o<this.children.length;o++)A.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){A.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];A.animations.push(s(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),p=r(t.textures),a=r(t.images),l=r(t.shapes),h=r(t.skeletons),u=r(t.animations),k=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),p.length>0&&(i.textures=p),a.length>0&&(i.images=a),l.length>0&&(i.shapes=l),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),k.length>0&&(i.nodes=k)}return i.object=A,i;function r(o){const c=[];for(const p in o){const a=o[p];delete a.metadata,c.push(a)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const A=t.children[i];this.add(A.clone())}return this}}ze.DEFAULT_UP=new N(0,1,0),ze.DEFAULT_MATRIX_AUTO_UPDATE=!0,ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new N,AA=new N,Lc=new N,sA=new N,Xs=new N,_s=new N,kh=new N,Bc=new N,vc=new N,Hc=new N,Yc=new de,Fc=new de,Dc=new de;class yi{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,A){A.subVectors(i,e),fi.subVectors(t,e),A.cross(fi);const s=A.lengthSq();return s>0?A.multiplyScalar(1/Math.sqrt(s)):A.set(0,0,0)}static getBarycoord(t,e,i,A,s){fi.subVectors(A,e),AA.subVectors(i,e),Lc.subVectors(t,e);const r=fi.dot(fi),o=fi.dot(AA),c=fi.dot(Lc),p=AA.dot(AA),a=AA.dot(Lc),l=r*p-o*o;if(l===0)return s.set(0,0,0),null;const h=1/l,u=(p*c-o*a)*h,k=(r*a-o*c)*h;return s.set(1-u-k,k,u)}static containsPoint(t,e,i,A){return this.getBarycoord(t,e,i,A,sA)===null?!1:sA.x>=0&&sA.y>=0&&sA.x+sA.y<=1}static getInterpolation(t,e,i,A,s,r,o,c){return this.getBarycoord(t,e,i,A,sA)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,sA.x),c.addScaledVector(r,sA.y),c.addScaledVector(o,sA.z),c)}static getInterpolatedAttribute(t,e,i,A,s,r){return Yc.setScalar(0),Fc.setScalar(0),Dc.setScalar(0),Yc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,i),Dc.fromBufferAttribute(t,A),r.setScalar(0),r.addScaledVector(Yc,s.x),r.addScaledVector(Fc,s.y),r.addScaledVector(Dc,s.z),r}static isFrontFacing(t,e,i,A){return fi.subVectors(i,e),AA.subVectors(t,e),fi.cross(AA).dot(A)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,A){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[A]),this}setFromAttributeAndIndices(t,e,i,A){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,A),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),AA.subVectors(this.a,this.b),fi.cross(AA).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,A,s){return yi.getInterpolation(t,this.a,this.b,this.c,e,i,A,s)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,A=this.b,s=this.c;let r,o;Xs.subVectors(A,i),_s.subVectors(s,i),Bc.subVectors(t,i);const c=Xs.dot(Bc),p=_s.dot(Bc);if(c<=0&&p<=0)return e.copy(i);vc.subVectors(t,A);const a=Xs.dot(vc),l=_s.dot(vc);if(a>=0&&l<=a)return e.copy(A);const h=c*l-a*p;if(h<=0&&c>=0&&a<=0)return r=c/(c-a),e.copy(i).addScaledVector(Xs,r);Hc.subVectors(t,s);const u=Xs.dot(Hc),k=_s.dot(Hc);if(k>=0&&u<=k)return e.copy(s);const d=u*p-c*k;if(d<=0&&p>=0&&k<=0)return o=p/(p-k),e.copy(i).addScaledVector(_s,o);const E=a*k-u*l;if(E<=0&&l-a>=0&&u-k>=0)return kh.subVectors(s,A),o=(l-a)/(l-a+(u-k)),e.copy(A).addScaledVector(kh,o);const S=1/(E+d+h);return r=d*S,o=h*S,e.copy(i).addScaledVector(Xs,r).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},VA={h:0,s:0,l:0},ya={h:0,s:0,l:0};function zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const A=t;A&&A.isColor?this.copy(A):typeof A=="number"?this.setHex(A):typeof A=="string"&&this.setStyle(A)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,A=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,A),this}setHSL(t,e,i,A=ue.workingColorSpace){if(t=Vc(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=zc(r,s,t+1/3),this.g=zc(r,s,t),this.b=zc(r,s,t-1/3)}return ue.colorSpaceToWorking(this,A),this}setStyle(t,e=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let A;if(A=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=A[1],o=A[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(A=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=A[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){const i=Eh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tA(t.r),this.g=tA(t.g),this.b=tA(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ue.workingToColorSpace(fn.copy(this),t),Math.round(se(fn.r*255,0,255))*65536+Math.round(se(fn.g*255,0,255))*256+Math.round(se(fn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(fn.copy(this),e);const i=fn.r,A=fn.g,s=fn.b,r=Math.max(i,A,s),o=Math.min(i,A,s);let c,p;const a=(o+r)/2;if(o===r)c=0,p=0;else{const l=r-o;switch(p=a<=.5?l/(r+o):l/(2-r-o),r){case i:c=(A-s)/l+(A<s?6:0);break;case A:c=(s-i)/l+2;break;case s:c=(i-A)/l+4;break}c/=6}return t.h=c,t.s=p,t.l=a,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ln){ue.workingToColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,A=fn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${A.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(A*255)})`}offsetHSL(t,e,i){return this.getHSL(VA),this.setHSL(VA.h+t,VA.s+e,VA.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(VA),t.getHSL(ya);const i=$r(VA.h,ya.h,e),A=$r(VA.s,ya.s,e),s=$r(VA.l,ya.l,e);return this.setHSL(i,A,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,A=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*A,this.g=s[1]*e+s[4]*i+s[7]*A,this.b=s[2]*e+s[5]*i+s[8]*A,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Qt;Qt.NAMES=Eh;let Rk=0;class os extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rk++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Os,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Wl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const A=this[e];if(A===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}A&&A.isColor?A.set(i):A&&A.isVector3&&i&&i.isVector3?A.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function A(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(e){const s=A(t.textures),r=A(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const A=e.length;i=new Array(A);for(let s=0;s!==A;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mh extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new N,Ia=new Ot;let Tk=0;class Xe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tk++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let A=0,s=this.itemSize;A<s;A++)this.array[t+A]=e.array[i+A];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,A){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),A=me(A,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=A,this}setXYZW(t,e,i,A,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),A=me(A,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=A,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qc&&(t.usage=this.usage),t}}class Jh extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class fh extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class $t extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let gk=0;const ei=new te,Xc=new ze,$s=new N,vn=new TA,so=new TA,sn=new N;class fe extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gk++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?fh:Jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const A=this.attributes.tangent;return A!==void 0&&(A.transformDirection(t),A.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let A=0,s=t.length;A<s;A++){const r=t[A];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(i,3))}else{const i=Math.min(t.length,e.count);for(let A=0;A<i;A++){const s=t[A];e.setXYZ(A,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new TA);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,A=e.length;i<A;i++){const s=e[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];so.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(vn.min,so.min),vn.expandByPoint(sn),sn.addVectors(vn.max,so.max),vn.expandByPoint(sn)):(vn.expandByPoint(so.min),vn.expandByPoint(so.max))}vn.getCenter(i);let A=0;for(let s=0,r=t.count;s<r;s++)sn.fromBufferAttribute(t,s),A=Math.max(A,i.distanceToSquared(sn));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],c=this.morphTargetsRelative;for(let p=0,a=o.count;p<a;p++)sn.fromBufferAttribute(o,p),c&&($s.fromBufferAttribute(t,p),sn.add($s)),A=Math.max(A,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(A),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,A=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let g=0;g<i.count;g++)o[g]=new N,c[g]=new N;const p=new N,a=new N,l=new N,h=new Ot,u=new Ot,k=new Ot,d=new N,E=new N;function S(g,x,T){p.fromBufferAttribute(i,g),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,T),h.fromBufferAttribute(s,g),u.fromBufferAttribute(s,x),k.fromBufferAttribute(s,T),a.sub(p),l.sub(p),u.sub(h),k.sub(h);const M=1/(u.x*k.y-k.x*u.y);isFinite(M)&&(d.copy(a).multiplyScalar(k.y).addScaledVector(l,-u.y).multiplyScalar(M),E.copy(l).multiplyScalar(u.x).addScaledVector(a,-k.x).multiplyScalar(M),o[g].add(d),o[x].add(d),o[T].add(d),c[g].add(E),c[x].add(E),c[T].add(E))}let f=this.groups;f.length===0&&(f=[{start:0,count:t.count}]);for(let g=0,x=f.length;g<x;++g){const T=f[g],M=T.start,b=T.count;for(let q=M,U=M+b;q<U;q+=3)S(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const m=new N,J=new N,y=new N,I=new N;function R(g){y.fromBufferAttribute(A,g),I.copy(y);const x=o[g];m.copy(x),m.sub(y.multiplyScalar(y.dot(x))).normalize(),J.crossVectors(I,x);const M=J.dot(c[g])<0?-1:1;r.setXYZW(g,m.x,m.y,m.z,M)}for(let g=0,x=f.length;g<x;++g){const T=f[g],M=T.start,b=T.count;for(let q=M,U=M+b;q<U;q+=3)R(t.getX(q+0)),R(t.getX(q+1)),R(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const A=new N,s=new N,r=new N,o=new N,c=new N,p=new N,a=new N,l=new N;if(t)for(let h=0,u=t.count;h<u;h+=3){const k=t.getX(h+0),d=t.getX(h+1),E=t.getX(h+2);A.fromBufferAttribute(e,k),s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,E),a.subVectors(r,s),l.subVectors(A,s),a.cross(l),o.fromBufferAttribute(i,k),c.fromBufferAttribute(i,d),p.fromBufferAttribute(i,E),o.add(a),c.add(a),p.add(a),i.setXYZ(k,o.x,o.y,o.z),i.setXYZ(d,c.x,c.y,c.z),i.setXYZ(E,p.x,p.y,p.z)}else for(let h=0,u=e.count;h<u;h+=3)A.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),a.subVectors(r,s),l.subVectors(A,s),a.cross(l),i.setXYZ(h+0,a.x,a.y,a.z),i.setXYZ(h+1,a.x,a.y,a.z),i.setXYZ(h+2,a.x,a.y,a.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,c){const p=o.array,a=o.itemSize,l=o.normalized,h=new p.constructor(c.length*a);let u=0,k=0;for(let d=0,E=c.length;d<E;d++){o.isInterleavedBufferAttribute?u=c[d]*o.data.stride+o.offset:u=c[d]*a;for(let S=0;S<a;S++)h[k++]=p[u++]}return new Xe(h,a,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,i=this.index.array,A=this.attributes;for(const o in A){const c=A[o],p=t(c,i);e.setAttribute(o,p)}const s=this.morphAttributes;for(const o in s){const c=[],p=s[o];for(let a=0,l=p.length;a<l;a++){const h=p[a],u=t(h,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const p=r[o];e.addGroup(p.start,p.count,p.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const p in c)c[p]!==void 0&&(t[p]=c[p]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const p=i[c];t.data.attributes[c]=p.toJSON(t.data)}const A={};let s=!1;for(const c in this.morphAttributes){const p=this.morphAttributes[c],a=[];for(let l=0,h=p.length;l<h;l++){const u=p[l];a.push(u.toJSON(t.data))}a.length>0&&(A[c]=a,s=!0)}s&&(t.data.morphAttributes=A,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const A=t.attributes;for(const p in A){const a=A[p];this.setAttribute(p,a.clone(e))}const s=t.morphAttributes;for(const p in s){const a=[],l=s[p];for(let h=0,u=l.length;h<u;h++)a.push(l[h].clone(e));this.morphAttributes[p]=a}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let p=0,a=r.length;p<a;p++){const l=r[p];this.addGroup(l.start,l.count,l.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yh=new te,as=new Nc,xa=new rs,Ih=new N,Ra=new N,Ta=new N,ga=new N,_c=new N,Ma=new N,xh=new N,ba=new N;class ye extends ze{constructor(t=new fe,e=new mh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const A=e[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=A.length;s<r;s++){const o=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,A=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(A,t);const o=this.morphTargetInfluences;if(s&&o){Ma.set(0,0,0);for(let c=0,p=s.length;c<p;c++){const a=o[c],l=s[c];a!==0&&(_c.fromBufferAttribute(l,t),r?Ma.addScaledVector(_c,a):Ma.addScaledVector(_c.sub(e),a))}e.add(Ma)}return e}raycast(t,e){const i=this.geometry,A=this.material,s=this.matrixWorld;A!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),as.copy(t.ray).recast(t.near),!(xa.containsPoint(as.origin)===!1&&(as.intersectSphere(xa,Ih)===null||as.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(yh.copy(s).invert(),as.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let A;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,p=s.attributes.uv,a=s.attributes.uv1,l=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let k=0,d=h.length;k<d;k++){const E=h[k],S=r[E.materialIndex],f=Math.max(E.start,u.start),m=Math.min(o.count,Math.min(E.start+E.count,u.start+u.count));for(let J=f,y=m;J<y;J+=3){const I=o.getX(J),R=o.getX(J+1),g=o.getX(J+2);A=qa(this,S,t,i,p,a,l,I,R,g),A&&(A.faceIndex=Math.floor(J/3),A.face.materialIndex=E.materialIndex,e.push(A))}}else{const k=Math.max(0,u.start),d=Math.min(o.count,u.start+u.count);for(let E=k,S=d;E<S;E+=3){const f=o.getX(E),m=o.getX(E+1),J=o.getX(E+2);A=qa(this,r,t,i,p,a,l,f,m,J),A&&(A.faceIndex=Math.floor(E/3),e.push(A))}}else if(c!==void 0)if(Array.isArray(r))for(let k=0,d=h.length;k<d;k++){const E=h[k],S=r[E.materialIndex],f=Math.max(E.start,u.start),m=Math.min(c.count,Math.min(E.start+E.count,u.start+u.count));for(let J=f,y=m;J<y;J+=3){const I=J,R=J+1,g=J+2;A=qa(this,S,t,i,p,a,l,I,R,g),A&&(A.faceIndex=Math.floor(J/3),A.face.materialIndex=E.materialIndex,e.push(A))}}else{const k=Math.max(0,u.start),d=Math.min(c.count,u.start+u.count);for(let E=k,S=d;E<S;E+=3){const f=E,m=E+1,J=E+2;A=qa(this,r,t,i,p,a,l,f,m,J),A&&(A.faceIndex=Math.floor(E/3),e.push(A))}}}}function Mk(n,t,e,i,A,s,r,o){let c;if(t.side===Gn?c=i.intersectTriangle(r,s,A,!0,o):c=i.intersectTriangle(A,s,r,t.side===Xi,o),c===null)return null;ba.copy(o),ba.applyMatrix4(n.matrixWorld);const p=e.ray.origin.distanceTo(ba);return p<e.near||p>e.far?null:{distance:p,point:ba.clone(),object:n}}function qa(n,t,e,i,A,s,r,o,c,p){n.getVertexPosition(o,Ra),n.getVertexPosition(c,Ta),n.getVertexPosition(p,ga);const a=Mk(n,t,e,i,Ra,Ta,ga,xh);if(a){const l=new N;yi.getBarycoord(xh,Ra,Ta,ga,l),A&&(a.uv=yi.getInterpolatedAttribute(A,o,c,p,l,new Ot)),s&&(a.uv1=yi.getInterpolatedAttribute(s,o,c,p,l,new Ot)),r&&(a.normal=yi.getInterpolatedAttribute(r,o,c,p,l,new N),a.normal.dot(i.direction)>0&&a.normal.multiplyScalar(-1));const h={a:o,b:c,c:p,normal:new N,materialIndex:0};yi.getNormal(Ra,Ta,ga,h.normal),a.face=h,a.barycoord=l}return a}class tr extends fe{constructor(t=1,e=1,i=1,A=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:A,heightSegments:s,depthSegments:r};const o=this;A=Math.floor(A),s=Math.floor(s),r=Math.floor(r);const c=[],p=[],a=[],l=[];let h=0,u=0;k("z","y","x",-1,-1,i,e,t,r,s,0),k("z","y","x",1,-1,i,e,-t,r,s,1),k("x","z","y",1,1,t,i,e,A,r,2),k("x","z","y",1,-1,t,i,-e,A,r,3),k("x","y","z",1,-1,t,e,i,A,s,4),k("x","y","z",-1,-1,t,e,-i,A,s,5),this.setIndex(c),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2));function k(d,E,S,f,m,J,y,I,R,g,x){const T=J/R,M=y/g,b=J/2,q=y/2,U=I/2,W=R+1,O=g+1;let Q=0,w=0;const L=new N;for(let D=0;D<O;D++){const tt=D*M-q;for(let At=0;At<W;At++){const ft=At*T-b;L[d]=ft*f,L[E]=tt*m,L[S]=U,p.push(L.x,L.y,L.z),L[d]=0,L[E]=0,L[S]=I>0?1:-1,a.push(L.x,L.y,L.z),l.push(At/R),l.push(1-D/g),Q+=1}}for(let D=0;D<g;D++)for(let tt=0;tt<R;tt++){const At=h+tt+W*D,ft=h+tt+W*(D+1),dt=h+(tt+1)+W*(D+1),rt=h+(tt+1)+W*D;c.push(At,ft,rt),c.push(ft,dt,rt),w+=6}o.addGroup(u,w,x),u+=w,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function er(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const A=n[e][i];A&&(A.isColor||A.isMatrix3||A.isMatrix4||A.isVector2||A.isVector3||A.isVector4||A.isTexture||A.isQuaternion)?A.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=A.clone():Array.isArray(A)?t[e][i]=A.slice():t[e][i]=A}}return t}function bn(n){const t={};for(let e=0;e<n.length;e++){const i=er(n[e]);for(const A in i)t[A]=i[A]}return t}function bk(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const qk={clone:er,merge:bn};var Vk=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ck=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vk,this.fragmentShader=Ck,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=bk(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const A in this.uniforms){const r=this.uniforms[A].value;r&&r.isTexture?e.uniforms[A]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[A]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[A]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[A]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[A]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[A]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[A]={type:"m4",value:r.toArray()}:e.uniforms[A]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const A in this.extensions)this.extensions[A]===!0&&(i[A]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Th extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const CA=new N,gh=new Ot,Mh=new Ot;class Hn extends Th{constructor(t=50,e=1,i=.1,A=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=A,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){CA.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(CA.x,CA.y).multiplyScalar(-t/CA.z),CA.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(CA.x,CA.y).multiplyScalar(-t/CA.z)}getViewSize(t,e){return this.getViewBounds(t,gh,Mh),e.subVectors(Mh,gh)}setViewOffset(t,e,i,A,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*e,A=this.aspect*i,s=-.5*A;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,p=r.fullHeight;s+=r.offsetX*A/c,e-=r.offsetY*i/p,A*=r.width/c,i*=r.height/p}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+A,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const nr=-90,ir=1;class Uk extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const A=new Hn(nr,ir,t,e);A.layers=this.layers,this.add(A);const s=new Hn(nr,ir,t,e);s.layers=this.layers,this.add(s);const r=new Hn(nr,ir,t,e);r.layers=this.layers,this.add(r);const o=new Hn(nr,ir,t,e);o.layers=this.layers,this.add(o);const c=new Hn(nr,ir,t,e);c.layers=this.layers,this.add(c);const p=new Hn(nr,ir,t,e);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,A,s,r,o,c]=e;for(const p of e)this.remove(p);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),A.up.set(0,1,0),A.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),A.up.set(0,-1,0),A.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of e)this.add(p),p.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:A}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,p,a]=this.children,l=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),k=t.xr.enabled;t.xr.enabled=!1;const d=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,A),t.render(e,s),t.setRenderTarget(i,1,A),t.render(e,r),t.setRenderTarget(i,2,A),t.render(e,o),t.setRenderTarget(i,3,A),t.render(e,c),t.setRenderTarget(i,4,A),t.render(e,p),i.texture.generateMipmaps=d,t.setRenderTarget(i,5,A),t.render(e,a),t.setRenderTarget(l,h,u),t.xr.enabled=k,i.texture.needsPMREMUpdate=!0}}class bh extends un{constructor(t=[],e=Qs,i,A,s,r,o,c,p,a){super(t,e,i,A,s,r,o,c,p,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jk extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},A=[i,i,i,i,i,i];this.texture=new bh(A),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},A=new tr(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:ji});s.uniforms.tEquirect.value=e;const r=new ye(A,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Mn),new Uk(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,A=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,A);t.setRenderTarget(s)}}class hn extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wk={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let A=null,s=null,r=null;const o=this._targetRay,c=this._grip,p=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(p&&t.hand){r=!0;for(const d of t.hand.values()){const E=e.getJointPose(d,i),S=this._getHandJoint(p,d);E!==null&&(S.matrix.fromArray(E.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=E.radius),S.visible=E!==null}const a=p.joints["index-finger-tip"],l=p.joints["thumb-tip"],h=a.position.distanceTo(l.position),u=.02,k=.005;p.inputState.pinching&&h>u+k?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&h<=u-k&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(A=e.getPose(t.targetRaySpace,i),A===null&&s!==null&&(A=s),A!==null&&(o.matrix.fromArray(A.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,A.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(A.linearVelocity)):o.hasLinearVelocity=!1,A.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(A.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wk)))}return o!==null&&(o.visible=A!==null),c!==null&&(c.visible=s!==null),p!==null&&(p.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Gk extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kk{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let A=0,s=this.stride;A<s;A++)this.array[t+A]=e.array[i+A];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qn=new N;class tp{constructor(t,e,i,A=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=A}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ki(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,A){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),A=me(A,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=A,this}setXYZW(t,e,i,A,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),A=me(A,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=A,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const A=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[A+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tp(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const A=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[A+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ls extends un{constructor(t=null,e=1,i=1,A,s,r,o,c,p=Be,a=Be,l,h){super(null,r,o,c,p,a,A,s,l,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ro extends Xe{constructor(t,e,i,A=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=A}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ar=new te,qh=new te,Va=[],Vh=new TA,wk=new te,oo=new ye,ao=new rs;class UA extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let A=0;A<i;A++)this.setMatrixAt(A,wk)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new TA),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),Vh.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),ao.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,A=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=A[r+o]}raycast(t,e){const i=this.matrixWorld,A=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),t.ray.intersectsSphere(ao)!==!1))for(let s=0;s<A;s++){this.getMatrixAt(s,Ar),qh.multiplyMatrices(i,Ar),oo.matrixWorld=qh,oo.raycast(t,Va);for(let r=0,o=Va.length;r<o;r++){const c=Va[r];c.instanceId=s,c.object=this,e.push(c)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,A=i.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(A*this.count),A,this.count,Dl,Pn));const s=this.morphTexture.source.data.data;let r=0;for(let p=0;p<i.length;p++)r+=i[p];const o=this.geometry.morphTargetsRelative?1:1-r,c=A*t;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ep=new N,Ok=new N,Zk=new ie;class rA{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,A){return this.normal.set(t,e,i),this.constant=A,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const A=ep.subVectors(i,e).cross(Ok.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(A,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ep),A=this.normal.dot(i);if(A===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/A;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Zk.getNormalMatrix(t),A=this.coplanarPoint(ep).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-A.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new rs,Qk=new Ot(.5,.5),Ca=new N;class Ua{constructor(t=new rA,e=new rA,i=new rA,A=new rA,s=new rA,r=new rA){this.planes=[t,e,i,A,s,r]}set(t,e,i,A,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(A),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki,i=!1){const A=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],p=s[3],a=s[4],l=s[5],h=s[6],u=s[7],k=s[8],d=s[9],E=s[10],S=s[11],f=s[12],m=s[13],J=s[14],y=s[15];if(A[0].setComponents(p-r,u-a,S-k,y-f).normalize(),A[1].setComponents(p+r,u+a,S+k,y+f).normalize(),A[2].setComponents(p+o,u+l,S+d,y+m).normalize(),A[3].setComponents(p-o,u-l,S-d,y-m).normalize(),i)A[4].setComponents(c,h,E,J).normalize(),A[5].setComponents(p-c,u-h,S-E,y-J).normalize();else if(A[4].setComponents(p-c,u-h,S-E,y-J).normalize(),e===Ki)A[5].setComponents(p+c,u+h,S+E,y+J).normalize();else if(e===ha)A[5].setComponents(c,h,E,J).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);const e=Qk.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,i=t.center,A=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<A)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const A=e[i];if(Ca.x=A.normal.x>0?t.max.x:t.min.x,Ca.y=A.normal.y>0?t.max.y:t.min.y,Ca.z=A.normal.z>0?t.max.z:t.min.z,A.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nk extends os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ch=new te,np=new Nc,ja=new rs,Wa=new N;class lo extends ze{constructor(t=new fe,e=new Nk){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,A=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(A),ja.radius+=s,t.ray.intersectsSphere(ja)===!1)return;Ch.copy(A).invert(),np.copy(t.ray).applyMatrix4(Ch);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,p=i.index,l=i.attributes.position;if(p!==null){const h=Math.max(0,r.start),u=Math.min(p.count,r.start+r.count);for(let k=h,d=u;k<d;k++){const E=p.getX(k);Wa.fromBufferAttribute(l,E),Uh(Wa,E,c,A,t,e,this)}}else{const h=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let k=h,d=u;k<d;k++)Wa.fromBufferAttribute(l,k),Uh(Wa,k,c,A,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const A=e[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=A.length;s<r;s++){const o=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Uh(n,t,e,i,A,s,r){const o=np.distanceSqToPoint(n);if(o<e){const c=new N;np.closestPointToPoint(n,c),c.applyMatrix4(i);const p=A.ray.origin.distanceTo(c);if(p<A.near||p>A.far)return;s.push({distance:p,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Pk extends un{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Be,this.minFilter=Be,this.generateMipmaps=!1,this.needsUpdate=!0}}class ip extends un{constructor(t,e,i=xA,A,s,r,o=Be,c=Be,p,a=Dr,l=1){if(a!==Dr&&a!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:l};super(h,A,s,r,o,c,a,i,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jh extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ap extends fe{constructor(t=1,e=1,i=1,A=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:A,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};const p=this;A=Math.floor(A),s=Math.floor(s);const a=[],l=[],h=[],u=[];let k=0;const d=[],E=i/2;let S=0;f(),r===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function f(){const J=new N,y=new N;let I=0;const R=(e-t)/i;for(let g=0;g<=s;g++){const x=[],T=g/s,M=T*(e-t)+t;for(let b=0;b<=A;b++){const q=b/A,U=q*c+o,W=Math.sin(U),O=Math.cos(U);y.x=M*W,y.y=-T*i+E,y.z=M*O,l.push(y.x,y.y,y.z),J.set(W,R,O).normalize(),h.push(J.x,J.y,J.z),u.push(q,1-T),x.push(k++)}d.push(x)}for(let g=0;g<A;g++)for(let x=0;x<s;x++){const T=d[x][g],M=d[x+1][g],b=d[x+1][g+1],q=d[x][g+1];(t>0||x!==0)&&(a.push(T,M,q),I+=3),(e>0||x!==s-1)&&(a.push(M,b,q),I+=3)}p.addGroup(S,I,0),S+=I}function m(J){const y=k,I=new Ot,R=new N;let g=0;const x=J===!0?t:e,T=J===!0?1:-1;for(let b=1;b<=A;b++)l.push(0,E*T,0),h.push(0,T,0),u.push(.5,.5),k++;const M=k;for(let b=0;b<=A;b++){const U=b/A*c+o,W=Math.cos(U),O=Math.sin(U);R.x=x*O,R.y=E*T,R.z=x*W,l.push(R.x,R.y,R.z),h.push(0,T,0),I.x=W*.5+.5,I.y=O*.5*T+.5,u.push(I.x,I.y),k++}for(let b=0;b<A;b++){const q=y+b,U=M+b;J===!0?a.push(U,U+1,q):a.push(U+1,U,q),g+=3}p.addGroup(S,g,J===!0?1:2),S+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ap(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sp extends fe{constructor(t=[],e=[],i=1,A=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:A};const s=[],r=[];o(A),p(i),a(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(r,2)),A===0?this.computeVertexNormals():this.normalizeNormals();function o(f){const m=new N,J=new N,y=new N;for(let I=0;I<e.length;I+=3)u(e[I+0],m),u(e[I+1],J),u(e[I+2],y),c(m,J,y,f)}function c(f,m,J,y){const I=y+1,R=[];for(let g=0;g<=I;g++){R[g]=[];const x=f.clone().lerp(J,g/I),T=m.clone().lerp(J,g/I),M=I-g;for(let b=0;b<=M;b++)b===0&&g===I?R[g][b]=x:R[g][b]=x.clone().lerp(T,b/M)}for(let g=0;g<I;g++)for(let x=0;x<2*(I-g)-1;x++){const T=Math.floor(x/2);x%2===0?(h(R[g][T+1]),h(R[g+1][T]),h(R[g][T])):(h(R[g][T+1]),h(R[g+1][T+1]),h(R[g+1][T]))}}function p(f){const m=new N;for(let J=0;J<s.length;J+=3)m.x=s[J+0],m.y=s[J+1],m.z=s[J+2],m.normalize().multiplyScalar(f),s[J+0]=m.x,s[J+1]=m.y,s[J+2]=m.z}function a(){const f=new N;for(let m=0;m<s.length;m+=3){f.x=s[m+0],f.y=s[m+1],f.z=s[m+2];const J=E(f)/2/Math.PI+.5,y=S(f)/Math.PI+.5;r.push(J,1-y)}k(),l()}function l(){for(let f=0;f<r.length;f+=6){const m=r[f+0],J=r[f+2],y=r[f+4],I=Math.max(m,J,y),R=Math.min(m,J,y);I>.9&&R<.1&&(m<.2&&(r[f+0]+=1),J<.2&&(r[f+2]+=1),y<.2&&(r[f+4]+=1))}}function h(f){s.push(f.x,f.y,f.z)}function u(f,m){const J=f*3;m.x=t[J+0],m.y=t[J+1],m.z=t[J+2]}function k(){const f=new N,m=new N,J=new N,y=new N,I=new Ot,R=new Ot,g=new Ot;for(let x=0,T=0;x<s.length;x+=9,T+=6){f.set(s[x+0],s[x+1],s[x+2]),m.set(s[x+3],s[x+4],s[x+5]),J.set(s[x+6],s[x+7],s[x+8]),I.set(r[T+0],r[T+1]),R.set(r[T+2],r[T+3]),g.set(r[T+4],r[T+5]),y.copy(f).add(m).add(J).divideScalar(3);const M=E(y);d(I,T+0,f,M),d(R,T+2,m,M),d(g,T+4,J,M)}}function d(f,m,J,y){y<0&&f.x===1&&(r[m]=f.x-1),J.x===0&&J.z===0&&(r[m]=y/2/Math.PI+.5)}function E(f){return Math.atan2(f.z,-f.x)}function S(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sp(t.vertices,t.indices,t.radius,t.details)}}class Lk{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,A=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(A),e.push(s),A=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let A=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,c=s-1,p;for(;o<=c;)if(A=Math.floor(o+(c-o)/2),p=i[A]-r,p<0)o=A+1;else if(p>0)c=A-1;else{c=A;break}if(A=c,i[A]===r)return A/(s-1);const a=i[A],h=i[A+1]-a,u=(r-a)/h;return(A+u)/(s-1)}getTangent(t,e){let A=t-1e-4,s=t+1e-4;A<0&&(A=0),s>1&&(s=1);const r=this.getPoint(A),o=this.getPoint(s),c=e||(r.isVector2?new Ot:new N);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,A=[],s=[],r=[],o=new N,c=new te;for(let u=0;u<=t;u++){const k=u/t;A[u]=this.getTangentAt(k,new N)}s[0]=new N,r[0]=new N;let p=Number.MAX_VALUE;const a=Math.abs(A[0].x),l=Math.abs(A[0].y),h=Math.abs(A[0].z);a<=p&&(p=a,i.set(1,0,0)),l<=p&&(p=l,i.set(0,1,0)),h<=p&&i.set(0,0,1),o.crossVectors(A[0],i).normalize(),s[0].crossVectors(A[0],o),r[0].crossVectors(A[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(A[u-1],A[u]),o.length()>Number.EPSILON){o.normalize();const k=Math.acos(se(A[u-1].dot(A[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(o,k))}r[u].crossVectors(A[u],s[u])}if(e===!0){let u=Math.acos(se(s[0].dot(s[t]),-1,1));u/=t,A[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let k=1;k<=t;k++)s[k].applyMatrix4(c.makeRotationAxis(A[k],u*k)),r[k].crossVectors(A[k],s[k])}return{tangents:A,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function rp(){let n=0,t=0,e=0,i=0;function A(s,r,o,c){n=s,t=o,e=-3*s+3*r-2*o-c,i=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,p){A(r,o,p*(o-s),p*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,p,a,l){let h=(r-s)/p-(o-s)/(p+a)+(o-r)/a,u=(o-r)/a-(c-r)/(a+l)+(c-o)/l;h*=a,u*=a,A(r,o,h,u)},calc:function(s){const r=s*s,o=r*s;return n+t*s+e*r+i*o}}}const Ga=new N,op=new rp,ap=new rp,lp=new rp;class cp extends Lk{constructor(t=[],e=!1,i="centripetal",A=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=A}getPoint(t,e=new N){const i=e,A=this.points,s=A.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let p,a;this.closed||o>0?p=A[(o-1)%s]:(Ga.subVectors(A[0],A[1]).add(A[0]),p=Ga);const l=A[o%s],h=A[(o+1)%s];if(this.closed||o+2<s?a=A[(o+2)%s]:(Ga.subVectors(A[s-1],A[s-2]).add(A[s-1]),a=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let k=Math.pow(p.distanceToSquared(l),u),d=Math.pow(l.distanceToSquared(h),u),E=Math.pow(h.distanceToSquared(a),u);d<1e-4&&(d=1),k<1e-4&&(k=d),E<1e-4&&(E=d),op.initNonuniformCatmullRom(p.x,l.x,h.x,a.x,k,d,E),ap.initNonuniformCatmullRom(p.y,l.y,h.y,a.y,k,d,E),lp.initNonuniformCatmullRom(p.z,l.z,h.z,a.z,k,d,E)}else this.curveType==="catmullrom"&&(op.initCatmullRom(p.x,l.x,h.x,a.x,this.tension),ap.initCatmullRom(p.y,l.y,h.y,a.y,this.tension),lp.initCatmullRom(p.z,l.z,h.z,a.z,this.tension));return i.set(op.calc(c),ap.calc(c),lp.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const A=t.points[e];this.points.push(A.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const A=this.points[e];t.points.push(A.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const A=t.points[e];this.points.push(new N().fromArray(A))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bk(n,t,e=2){const i=t&&t.length,A=i?t[0]*e:n.length;let s=Wh(n,0,A,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,c,p;if(i&&(s=Dk(n,t,s,e)),n.length>80*e){o=1/0,c=1/0;let a=-1/0,l=-1/0;for(let h=e;h<A;h+=e){const u=n[h],k=n[h+1];u<o&&(o=u),k<c&&(c=k),u>a&&(a=u),k>l&&(l=k)}p=Math.max(a-o,l-c),p=p!==0?32767/p:0}return co(s,r,e,o,c,p,0),r}function Wh(n,t,e,i,A){let s;if(A===r0(n,t,e,i)>0)for(let r=t;r<e;r+=i)s=Oh(r/i|0,n[r],n[r+1],s);else for(let r=e-i;r>=t;r-=i)s=Oh(r/i|0,n[r],n[r+1],s);return s&&sr(s,s.next)&&(ho(s),s=s.next),s}function ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(sr(e,e.next)||je(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function co(n,t,e,i,A,s,r){if(!n)return;!r&&s&&t0(n,i,A,s);let o=n;for(;n.prev!==n.next;){const c=n.prev,p=n.next;if(s?Hk(n,i,A,s):vk(n)){t.push(c.i,n.i,p.i),ho(n),n=p.next,o=p.next;continue}if(n=p,n===o){r?r===1?(n=Yk(ps(n),t),co(n,t,e,i,A,s,2)):r===2&&Fk(n,t,e,i,A,s):co(ps(n),t,e,i,A,s,1);break}}}function vk(n){const t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;const A=t.x,s=e.x,r=i.x,o=t.y,c=e.y,p=i.y,a=Math.min(A,s,r),l=Math.min(o,c,p),h=Math.max(A,s,r),u=Math.max(o,c,p);let k=i.next;for(;k!==t;){if(k.x>=a&&k.x<=h&&k.y>=l&&k.y<=u&&po(A,o,s,c,r,p,k.x,k.y)&&je(k.prev,k,k.next)>=0)return!1;k=k.next}return!0}function Hk(n,t,e,i){const A=n.prev,s=n,r=n.next;if(je(A,s,r)>=0)return!1;const o=A.x,c=s.x,p=r.x,a=A.y,l=s.y,h=r.y,u=Math.min(o,c,p),k=Math.min(a,l,h),d=Math.max(o,c,p),E=Math.max(a,l,h),S=pp(u,k,t,e,i),f=pp(d,E,t,e,i);let m=n.prevZ,J=n.nextZ;for(;m&&m.z>=S&&J&&J.z<=f;){if(m.x>=u&&m.x<=d&&m.y>=k&&m.y<=E&&m!==A&&m!==r&&po(o,a,c,l,p,h,m.x,m.y)&&je(m.prev,m,m.next)>=0||(m=m.prevZ,J.x>=u&&J.x<=d&&J.y>=k&&J.y<=E&&J!==A&&J!==r&&po(o,a,c,l,p,h,J.x,J.y)&&je(J.prev,J,J.next)>=0))return!1;J=J.nextZ}for(;m&&m.z>=S;){if(m.x>=u&&m.x<=d&&m.y>=k&&m.y<=E&&m!==A&&m!==r&&po(o,a,c,l,p,h,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;J&&J.z<=f;){if(J.x>=u&&J.x<=d&&J.y>=k&&J.y<=E&&J!==A&&J!==r&&po(o,a,c,l,p,h,J.x,J.y)&&je(J.prev,J,J.next)>=0)return!1;J=J.nextZ}return!0}function Yk(n,t){let e=n;do{const i=e.prev,A=e.next.next;!sr(i,A)&&Kh(i,e,e.next,A)&&uo(i,A)&&uo(A,i)&&(t.push(i.i,e.i,A.i),ho(e),ho(e.next),e=n=A),e=e.next}while(e!==n);return ps(e)}function Fk(n,t,e,i,A,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&i0(r,o)){let c=wh(r,o);r=ps(r,r.next),c=ps(c,c.next),co(r,t,e,i,A,s,0),co(c,t,e,i,A,s,0);return}o=o.next}r=r.next}while(r!==n)}function Dk(n,t,e,i){const A=[];for(let s=0,r=t.length;s<r;s++){const o=t[s]*i,c=s<r-1?t[s+1]*i:n.length,p=Wh(n,o,c,i,!1);p===p.next&&(p.steiner=!0),A.push(n0(p))}A.sort(zk);for(let s=0;s<A.length;s++)e=Xk(A[s],e);return e}function zk(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),A=(t.next.y-t.y)/(t.next.x-t.x);e=i-A}return e}function Xk(n,t){const e=_k(n,t);if(!e)return t;const i=wh(e,n);return ps(i,i.next),ps(e,e.next)}function _k(n,t){let e=t;const i=n.x,A=n.y;let s=-1/0,r;if(sr(n,e))return e;do{if(sr(n,e.next))return e.next;if(A<=e.y&&A>=e.next.y&&e.next.y!==e.y){const l=e.x+(A-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=i&&l>s&&(s=l,r=e.x<e.next.x?e:e.next,l===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,c=r.x,p=r.y;let a=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Gh(A<p?i:s,A,c,p,A<p?s:i,A,e.x,e.y)){const l=Math.abs(A-e.y)/(i-e.x);uo(e,n)&&(l<a||l===a&&(e.x>r.x||e.x===r.x&&$k(r,e)))&&(r=e,a=l)}e=e.next}while(e!==o);return r}function $k(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function t0(n,t,e,i){let A=n;do A.z===0&&(A.z=pp(A.x,A.y,t,e,i)),A.prevZ=A.prev,A.nextZ=A.next,A=A.next;while(A!==n);A.prevZ.nextZ=null,A.prevZ=null,e0(A)}function e0(n){let t,e=1;do{let i=n,A;n=null;let s=null;for(t=0;i;){t++;let r=i,o=0;for(let p=0;p<e&&(o++,r=r.nextZ,!!r);p++);let c=e;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||i.z<=r.z)?(A=i,i=i.nextZ,o--):(A=r,r=r.nextZ,c--),s?s.nextZ=A:n=A,A.prevZ=s,s=A;i=r}s.nextZ=null,e*=2}while(t>1);return n}function pp(n,t,e,i,A){return n=(n-e)*A|0,t=(t-i)*A|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function n0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gh(n,t,e,i,A,s,r,o){return(A-r)*(t-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(A-r)*(i-o)}function po(n,t,e,i,A,s,r,o){return!(n===r&&t===o)&&Gh(n,t,e,i,A,s,r,o)}function i0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!A0(n,t)&&(uo(n,t)&&uo(t,n)&&s0(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||sr(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function sr(n,t){return n.x===t.x&&n.y===t.y}function Kh(n,t,e,i){const A=wa(je(n,t,e)),s=wa(je(n,t,i)),r=wa(je(e,i,n)),o=wa(je(e,i,t));return!!(A!==s&&r!==o||A===0&&Ka(n,e,t)||s===0&&Ka(n,i,t)||r===0&&Ka(e,n,i)||o===0&&Ka(e,t,i))}function Ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wa(n){return n>0?1:n<0?-1:0}function A0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uo(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function s0(n,t){let e=n,i=!1;const A=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&A<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function wh(n,t){const e=up(n.i,n.x,n.y),i=up(t.i,t.x,t.y),A=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=A,A.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Oh(n,t,e,i){const A=up(n,t,e);return i?(A.next=i.next,A.prev=i,i.next.prev=A,i.next=A):(A.prev=A,A.next=A),A}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function up(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r0(n,t,e,i){let A=0;for(let s=t,r=e-i;s<e;s+=i)A+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return A}class o0{static triangulate(t,e,i=2){return Bk(t,e,i)}}class hp{static area(t){const e=t.length;let i=0;for(let A=e-1,s=0;s<e;A=s++)i+=t[A].x*t[s].y-t[s].x*t[A].y;return i*.5}static isClockWise(t){return hp.area(t)<0}static triangulateShape(t,e){const i=[],A=[],s=[];Zh(t),Qh(i,t);let r=t.length;e.forEach(Zh);for(let c=0;c<e.length;c++)A.push(r),r+=e[c].length,Qh(i,e[c]);const o=o0.triangulate(i,A);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function Zh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Oa extends sp{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],A=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,A,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oa(t.radius,t.detail)}}class rr extends fe{constructor(t=1,e=1,i=1,A=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:A};const s=t/2,r=e/2,o=Math.floor(i),c=Math.floor(A),p=o+1,a=c+1,l=t/o,h=e/c,u=[],k=[],d=[],E=[];for(let S=0;S<a;S++){const f=S*h-r;for(let m=0;m<p;m++){const J=m*l-s;k.push(J,-f,0),d.push(0,0,1),E.push(m/o),E.push(1-S/c)}}for(let S=0;S<c;S++)for(let f=0;f<o;f++){const m=f+p*S,J=f+p*(S+1),y=f+1+p*(S+1),I=f+1+p*S;u.push(m,J,I),u.push(J,y,I)}this.setIndex(u),this.setAttribute("position",new $t(k,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.widthSegments,t.heightSegments)}}class jA extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class a0 extends os{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class l0 extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class c0 extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sp={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class p0{constructor(t,e,i){const A=this;let s=!1,r=0,o=0,c;const p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(a){o++,s===!1&&A.onStart!==void 0&&A.onStart(a,r,o),s=!0},this.itemEnd=function(a){r++,A.onProgress!==void 0&&A.onProgress(a,r,o),r===o&&(s=!1,A.onLoad!==void 0&&A.onLoad())},this.itemError=function(a){A.onError!==void 0&&A.onError(a)},this.resolveURL=function(a){return c?c(a):a},this.setURLModifier=function(a){return c=a,this},this.addHandler=function(a,l){return p.push(a,l),this},this.removeHandler=function(a){const l=p.indexOf(a);return l!==-1&&p.splice(l,2),this},this.getHandler=function(a){for(let l=0,h=p.length;l<h;l+=2){const u=p[l],k=p[l+1];if(u.global&&(u.lastIndex=0),u.test(a))return k}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const u0=new p0;class dp{constructor(t){this.manager=t!==void 0?t:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(A,s){i.load(t,A,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}dp.DEFAULT_MATERIAL_NAME="__DEFAULT";const or=new WeakMap;class h0 extends dp{constructor(t){super(t)}load(t,e,i,A){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Sp.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let l=or.get(r);l===void 0&&(l=[],or.set(r,l)),l.push({onLoad:e,onError:A})}return r}const o=to("img");function c(){a(),e&&e(this);const l=or.get(this)||[];for(let h=0;h<l.length;h++){const u=l[h];u.onLoad&&u.onLoad(this)}or.delete(this),s.manager.itemEnd(t)}function p(l){a(),A&&A(l),Sp.remove(`image:${t}`);const h=or.get(this)||[];for(let u=0;u<h.length;u++){const k=h[u];k.onError&&k.onError(l)}or.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function a(){o.removeEventListener("load",c,!1),o.removeEventListener("error",p,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",p,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class S0 extends dp{constructor(t){super(t)}load(t,e,i,A){const s=new un,r=new h0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,A),s}}class Nh extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class d0 extends Nh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kp=new te,Ph=new N,Lh=new N;class k0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),kp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class So extends Th{constructor(t=-1,e=1,i=1,A=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=A,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,A,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,A=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=A+e,c=A-e;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=p*this.view.offsetX,r=s+p*this.view.width,o-=a*this.view.offsetY,c=o-a*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class E0 extends k0{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class m0 extends Nh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new E0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bh extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class J0 extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class vh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class f0 extends is{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Hh(n,t,e,i){const A=y0(i);switch(e){case Fu:return n*t;case Dl:return n*t/A.components*A.byteLength;case zl:return n*t/A.components*A.byteLength;case Xl:return n*t*2/A.components*A.byteLength;case _l:return n*t*2/A.components*A.byteLength;case Du:return n*t*3/A.components*A.byteLength;case pn:return n*t*4/A.components*A.byteLength;case $l:return n*t*4/A.components*A.byteLength;case aa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yc:case Ic:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rc:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(n){switch(n){case Wi:case Bu:return{byteLength:1,components:1};case Yr:case vu:case Gi:return{byteLength:2,components:1};case Yl:case Fl:return{byteLength:2,components:4};case xA:case Hl:case Pn:return{byteLength:4,components:1};case Hu:case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yh(){let n=null,t=!1,e=null,i=null;function A(s,r){e(s,r),i=n.requestAnimationFrame(A)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(A),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function I0(n){const t=new WeakMap;function e(o,c){const p=o.array,a=o.usage,l=p.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,p,a),o.onUploadCallback();let u;if(p instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)u=n.HALF_FLOAT;else if(p instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)u=n.SHORT;else if(p instanceof Uint32Array)u=n.UNSIGNED_INT;else if(p instanceof Int32Array)u=n.INT;else if(p instanceof Int8Array)u=n.BYTE;else if(p instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:h,type:u,bytesPerElement:p.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,c,p){const a=c.array,l=c.updateRanges;if(n.bindBuffer(p,o),l.length===0)n.bufferSubData(p,0,a);else{l.sort((u,k)=>u.start-k.start);let h=0;for(let u=1;u<l.length;u++){const k=l[h],d=l[u];d.start<=k.start+k.count+1?k.count=Math.max(k.count,d.start+d.count-k.start):(++h,l[h]=d)}l.length=h+1;for(let u=0,k=l.length;u<k;u++){const d=l[u];n.bufferSubData(p,d.start*a.BYTES_PER_ELEMENT,a,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function A(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const a=t.get(o);(!a||a.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const p=t.get(o);if(p===void 0)t.set(o,e(o,c));else if(p.version<o.version){if(p.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,o,c),p.version=o.version}}return{get:A,remove:s,update:r}}var x0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eE=`#ifdef USE_ENVMAP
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
#endif`,nE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iE=`#ifdef USE_ENVMAP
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
#endif`,AE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sE=`#ifdef USE_ENVMAP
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
#endif`,rE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cE=`#ifdef USE_GRADIENTMAP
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
}`,pE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SE=`uniform bool receiveShadow;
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
#endif`,dE=`#ifdef USE_ENVMAP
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
#endif`,kE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mE=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fE=`PhysicalMaterial material;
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
}`,IE=`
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
#endif`,xE=`#if defined( RE_IndirectDiffuse )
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
#endif`,TE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ME=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UE=`#if defined( USE_POINTS_UV )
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
#endif`,jE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wE=`#ifdef USE_MORPHNORMALS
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
#endif`,ZE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vE=`#ifdef USE_NORMALMAP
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
#endif`,HE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$E=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const re={alphahash_fragment:x0,alphahash_pars_fragment:R0,alphamap_fragment:T0,alphamap_pars_fragment:g0,alphatest_fragment:M0,alphatest_pars_fragment:b0,aomap_fragment:q0,aomap_pars_fragment:V0,batching_pars_vertex:C0,batching_vertex:U0,begin_vertex:j0,beginnormal_vertex:W0,bsdfs:G0,iridescence_fragment:K0,bumpmap_pars_fragment:w0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:N0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:B0,color_vertex:v0,common:H0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:F0,displacementmap_pars_vertex:D0,displacementmap_vertex:z0,emissivemap_fragment:X0,emissivemap_pars_fragment:_0,colorspace_fragment:$0,colorspace_pars_fragment:tE,envmap_fragment:eE,envmap_common_pars_fragment:nE,envmap_pars_fragment:iE,envmap_pars_vertex:AE,envmap_physical_pars_fragment:dE,envmap_vertex:sE,fog_vertex:rE,fog_pars_vertex:oE,fog_fragment:aE,fog_pars_fragment:lE,gradientmap_pars_fragment:cE,lightmap_pars_fragment:pE,lights_lambert_fragment:uE,lights_lambert_pars_fragment:hE,lights_pars_begin:SE,lights_toon_fragment:kE,lights_toon_pars_fragment:EE,lights_phong_fragment:mE,lights_phong_pars_fragment:JE,lights_physical_fragment:fE,lights_physical_pars_fragment:yE,lights_fragment_begin:IE,lights_fragment_maps:xE,lights_fragment_end:RE,logdepthbuf_fragment:TE,logdepthbuf_pars_fragment:gE,logdepthbuf_pars_vertex:ME,logdepthbuf_vertex:bE,map_fragment:qE,map_pars_fragment:VE,map_particle_fragment:CE,map_particle_pars_fragment:UE,metalnessmap_fragment:jE,metalnessmap_pars_fragment:WE,morphinstance_vertex:GE,morphcolor_vertex:KE,morphnormal_vertex:wE,morphtarget_pars_vertex:OE,morphtarget_vertex:ZE,normal_fragment_begin:QE,normal_fragment_maps:NE,normal_pars_fragment:PE,normal_pars_vertex:LE,normal_vertex:BE,normalmap_pars_fragment:vE,clearcoat_normal_fragment_begin:HE,clearcoat_normal_fragment_maps:YE,clearcoat_pars_fragment:FE,iridescence_pars_fragment:DE,opaque_fragment:zE,packing:XE,premultiplied_alpha_fragment:_E,project_vertex:$E,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:om,skinbase_vertex:am,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:pm,specularmap_fragment:um,specularmap_pars_fragment:hm,tonemapping_fragment:Sm,tonemapping_pars_fragment:dm,transmission_fragment:km,transmission_pars_fragment:Em,uv_pars_fragment:mm,uv_pars_vertex:Jm,uv_vertex:fm,worldpos_vertex:ym,background_vert:`varying vec2 vUv;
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
}`},xt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},wi={basic:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:bn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:bn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:bn([xt.points,xt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:bn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:bn([xt.common,xt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:bn([xt.sprite,xt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:bn([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:bn([xt.lights,xt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};wi.physical={uniforms:bn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Za={r:0,b:0,g:0},us=new ti,Im=new te;function xm(n,t,e,i,A,s,r){const o=new Qt(0);let c=s===!0?0:1,p,a,l=null,h=0,u=null;function k(m){let J=m.isScene===!0?m.background:null;return J&&J.isTexture&&(J=(m.backgroundBlurriness>0?e:t).get(J)),J}function d(m){let J=!1;const y=k(m);y===null?S(o,c):y&&y.isColor&&(S(y,1),J=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||J)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(m,J){const y=k(J);y&&(y.isCubeTexture||y.mapping===ra)?(a===void 0&&(a=new ye(new tr(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:er(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(I,R,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),A.update(a)),us.copy(J.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),a.material.uniforms.envMap.value=y,a.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=J.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=J.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(us)),a.material.toneMapped=ue.getTransfer(y.colorSpace)!==Je,(l!==y||h!==y.version||u!==n.toneMapping)&&(a.material.needsUpdate=!0,l=y,h=y.version,u=n.toneMapping),a.layers.enableAll(),m.unshift(a,a.geometry,a.material,0,0,null)):y&&y.isTexture&&(p===void 0&&(p=new ye(new rr(2,2),new Ue({name:"BackgroundMaterial",uniforms:er(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),A.update(p)),p.material.uniforms.t2D.value=y,p.material.uniforms.backgroundIntensity.value=J.backgroundIntensity,p.material.toneMapped=ue.getTransfer(y.colorSpace)!==Je,y.matrixAutoUpdate===!0&&y.updateMatrix(),p.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||h!==y.version||u!==n.toneMapping)&&(p.material.needsUpdate=!0,l=y,h=y.version,u=n.toneMapping),p.layers.enableAll(),m.unshift(p,p.geometry,p.material,0,0,null))}function S(m,J){m.getRGB(Za,Rh(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,J,r)}function f(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,J=1){o.set(m),c=J,S(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,S(o,c)},render:d,addToRenderList:E,dispose:f}}function Rm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},A=h(null);let s=A,r=!1;function o(T,M,b,q,U){let W=!1;const O=l(q,b,M);s!==O&&(s=O,p(s.object)),W=u(T,q,b,U),W&&k(T,q,b,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,J(T,M,b,q),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function p(T){return n.bindVertexArray(T)}function a(T){return n.deleteVertexArray(T)}function l(T,M,b){const q=b.wireframe===!0;let U=i[T.id];U===void 0&&(U={},i[T.id]=U);let W=U[M.id];W===void 0&&(W={},U[M.id]=W);let O=W[q];return O===void 0&&(O=h(c()),W[q]=O),O}function h(T){const M=[],b=[],q=[];for(let U=0;U<e;U++)M[U]=0,b[U]=0,q[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:b,attributeDivisors:q,object:T,attributes:{},index:null}}function u(T,M,b,q){const U=s.attributes,W=M.attributes;let O=0;const Q=b.getAttributes();for(const w in Q)if(Q[w].location>=0){const D=U[w];let tt=W[w];if(tt===void 0&&(w==="instanceMatrix"&&T.instanceMatrix&&(tt=T.instanceMatrix),w==="instanceColor"&&T.instanceColor&&(tt=T.instanceColor)),D===void 0||D.attribute!==tt||tt&&D.data!==tt.data)return!0;O++}return s.attributesNum!==O||s.index!==q}function k(T,M,b,q){const U={},W=M.attributes;let O=0;const Q=b.getAttributes();for(const w in Q)if(Q[w].location>=0){let D=W[w];D===void 0&&(w==="instanceMatrix"&&T.instanceMatrix&&(D=T.instanceMatrix),w==="instanceColor"&&T.instanceColor&&(D=T.instanceColor));const tt={};tt.attribute=D,D&&D.data&&(tt.data=D.data),U[w]=tt,O++}s.attributes=U,s.attributesNum=O,s.index=q}function d(){const T=s.newAttributes;for(let M=0,b=T.length;M<b;M++)T[M]=0}function E(T){S(T,0)}function S(T,M){const b=s.newAttributes,q=s.enabledAttributes,U=s.attributeDivisors;b[T]=1,q[T]===0&&(n.enableVertexAttribArray(T),q[T]=1),U[T]!==M&&(n.vertexAttribDivisor(T,M),U[T]=M)}function f(){const T=s.newAttributes,M=s.enabledAttributes;for(let b=0,q=M.length;b<q;b++)M[b]!==T[b]&&(n.disableVertexAttribArray(b),M[b]=0)}function m(T,M,b,q,U,W,O){O===!0?n.vertexAttribIPointer(T,M,b,U,W):n.vertexAttribPointer(T,M,b,q,U,W)}function J(T,M,b,q){d();const U=q.attributes,W=b.getAttributes(),O=M.defaultAttributeValues;for(const Q in W){const w=W[Q];if(w.location>=0){let L=U[Q];if(L===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(L=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(L=T.instanceColor)),L!==void 0){const D=L.normalized,tt=L.itemSize,At=t.get(L);if(At===void 0)continue;const ft=At.buffer,dt=At.type,rt=At.bytesPerElement,v=dt===n.INT||dt===n.UNSIGNED_INT||L.gpuType===Hl;if(L.isInterleavedBufferAttribute){const z=L.data,ut=z.stride,bt=L.offset;if(z.isInstancedInterleavedBuffer){for(let F=0;F<w.locationSize;F++)S(w.location+F,z.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let F=0;F<w.locationSize;F++)E(w.location+F);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let F=0;F<w.locationSize;F++)m(w.location+F,tt/w.locationSize,dt,D,ut*rt,(bt+tt/w.locationSize*F)*rt,v)}else{if(L.isInstancedBufferAttribute){for(let z=0;z<w.locationSize;z++)S(w.location+z,L.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let z=0;z<w.locationSize;z++)E(w.location+z);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let z=0;z<w.locationSize;z++)m(w.location+z,tt/w.locationSize,dt,D,tt*rt,tt/w.locationSize*z*rt,v)}}else if(O!==void 0){const D=O[Q];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(w.location,D);break;case 3:n.vertexAttrib3fv(w.location,D);break;case 4:n.vertexAttrib4fv(w.location,D);break;default:n.vertexAttrib1fv(w.location,D)}}}}f()}function y(){g();for(const T in i){const M=i[T];for(const b in M){const q=M[b];for(const U in q)a(q[U].object),delete q[U];delete M[b]}delete i[T]}}function I(T){if(i[T.id]===void 0)return;const M=i[T.id];for(const b in M){const q=M[b];for(const U in q)a(q[U].object),delete q[U];delete M[b]}delete i[T.id]}function R(T){for(const M in i){const b=i[M];if(b[T.id]===void 0)continue;const q=b[T.id];for(const U in q)a(q[U].object),delete q[U];delete b[T.id]}}function g(){x(),r=!0,s!==A&&(s=A,p(s.object))}function x(){A.geometry=null,A.program=null,A.wireframe=!1}return{setup:o,reset:g,resetDefaultState:x,dispose:y,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:d,enableAttribute:E,disableUnusedAttributes:f}}function Tm(n,t,e){let i;function A(p){i=p}function s(p,a){n.drawArrays(i,p,a),e.update(a,i,1)}function r(p,a,l){l!==0&&(n.drawArraysInstanced(i,p,a,l),e.update(a,i,l))}function o(p,a,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,a,0,l);let u=0;for(let k=0;k<l;k++)u+=a[k];e.update(u,i,1)}function c(p,a,l,h){if(l===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let k=0;k<p.length;k++)r(p[k],a[k],h[k]);else{u.multiDrawArraysInstancedWEBGL(i,p,0,a,0,h,0,l);let k=0;for(let d=0;d<l;d++)k+=a[d]*h[d];e.update(k,i,1)}}this.setMode=A,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function gm(n,t,e,i){let A;function s(){if(A!==void 0)return A;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");A=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else A=0;return A}function r(R){return!(R!==pn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const g=R===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Wi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pn&&!g)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=e.precision!==void 0?e.precision:"highp";const a=c(p);a!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",a,"instead."),p=a);const l=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),k=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),E=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),J=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=k>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:p,logarithmicDepthBuffer:l,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:k,maxTextureSize:d,maxCubemapSize:E,maxAttributes:S,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:J,vertexTextures:y,maxSamples:I}}function Mm(n){const t=this;let e=null,i=0,A=!1,s=!1;const r=new rA,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,h){const u=l.length!==0||h||i!==0||A;return A=h,i=l.length,u},this.beginShadows=function(){s=!0,a(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,h){e=a(l,h,0)},this.setState=function(l,h,u){const k=l.clippingPlanes,d=l.clipIntersection,E=l.clipShadows,S=n.get(l);if(!A||k===null||k.length===0||s&&!E)s?a(null):p();else{const f=s?0:i,m=f*4;let J=S.clippingState||null;c.value=J,J=a(k,h,m,u);for(let y=0;y!==m;++y)J[y]=e[y];S.clippingState=J,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=f}};function p(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function a(l,h,u,k){const d=l!==null?l.length:0;let E=null;if(d!==0){if(E=c.value,k!==!0||E===null){const S=u+d*4,f=h.matrixWorldInverse;o.getNormalMatrix(f),(E===null||E.length<S)&&(E=new Float32Array(S));for(let m=0,J=u;m!==d;++m,J+=4)r.copy(l[m]).applyMatrix4(f,o),r.normal.toArray(E,J),E[J+3]=r.constant}c.value=E,c.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,E}}function bm(n){let t=new WeakMap;function e(r,o){return o===sa?r.mapping=Qs:o===Ll&&(r.mapping=Ns),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===sa||o===Ll)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const p=new jk(c.height);return p.fromEquirectangularTexture(n,r),t.set(r,p),r.addEventListener("dispose",A),e(p.texture,r.mapping)}else return null}}return r}function A(r){const o=r.target;o.removeEventListener("dispose",A);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const ar=4,Fh=[.125,.215,.35,.446,.526,.582],hs=20,Ep=new So,Dh=new Qt;let mp=null,Jp=0,fp=0,yp=!1;const Ss=(1+Math.sqrt(5))/2,lr=1/Ss,zh=[new N(-Ss,lr,0),new N(Ss,lr,0),new N(-lr,0,Ss),new N(lr,0,Ss),new N(0,Ss,-lr),new N(0,Ss,lr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],qm=new N;class Xh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,A=100,s={}){const{size:r=256,position:o=qm}=s;mp=this._renderer.getRenderTarget(),Jp=this._renderer.getActiveCubeFace(),fp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,A,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mp,Jp,fp),this._renderer.xr.enabled=yp,t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mp=this._renderer.getRenderTarget(),Jp=this._renderer.getActiveCubeFace(),fp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Gi,format:pn,colorSpace:ns,depthBuffer:!1},A=_h(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(s)),this._blurMaterial=Cm(s,t,e)}return A}_compileMaterial(t){const e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Ep)}_sceneToCubeUV(t,e,i,A,s){const c=new Hn(90,1,e,i),p=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Dh),l.toneMapping=yA,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(A),l.clearDepth(),l.setRenderTarget(null));const d=new mh({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),E=new ye(new tr,d);let S=!1;const f=t.background;f?f.isColor&&(d.color.copy(f),t.background=null,S=!0):(d.color.copy(Dh),S=!0);for(let m=0;m<6;m++){const J=m%3;J===0?(c.up.set(0,p[m],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+a[m],s.y,s.z)):J===1?(c.up.set(0,0,p[m]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+a[m],s.z)):(c.up.set(0,p[m],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+a[m]));const y=this._cubeSize;Qa(A,J*y,m>2?y:0,y,y),l.setRenderTarget(A),S&&l.render(E,c),l.render(t,c)}E.geometry.dispose(),E.material.dispose(),l.toneMapping=u,l.autoClear=h,t.background=f}_textureToCubeUV(t,e){const i=this._renderer,A=t.mapping===Qs||t.mapping===Ns;A?(this._cubemapMaterial===null&&(this._cubemapMaterial=tS()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const s=A?this._cubemapMaterial:this._equirectMaterial,r=new ye(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Qa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Ep)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const A=this._lodPlanes.length;for(let s=1;s<A;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zh[(A-s-1)%zh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,A,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,A,"latitudinal",s),this._halfBlur(r,t,i,i,A,"longitudinal",s)}_halfBlur(t,e,i,A,s,r,o){const c=this._renderer,p=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const a=3,l=new ye(this._lodPlanes[A],p),h=p.uniforms,u=this._sizeLods[i]-1,k=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*hs-1),d=s/k,E=isFinite(s)?1+Math.floor(a*d):hs;E>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${hs}`);const S=[];let f=0;for(let R=0;R<hs;++R){const g=R/d,x=Math.exp(-g*g/2);S.push(x),R===0?f+=x:R<E&&(f+=2*x)}for(let R=0;R<S.length;R++)S[R]=S[R]/f;h.envMap.value=t.texture,h.samples.value=E,h.weights.value=S,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:m}=this;h.dTheta.value=k,h.mipInt.value=m-i;const J=this._sizeLods[A],y=3*J*(A>m-ar?A-m+ar:0),I=4*(this._cubeSize-J);Qa(e,y,I,3*J,2*J),c.setRenderTarget(e),c.render(l,Ep)}}function Vm(n){const t=[],e=[],i=[];let A=n;const s=n-ar+1+Fh.length;for(let r=0;r<s;r++){const o=Math.pow(2,A);e.push(o);let c=1/o;r>n-ar?c=Fh[r-n+ar-1]:r===0&&(c=0),i.push(c);const p=1/(o-2),a=-p,l=1+p,h=[a,a,l,a,l,l,a,a,l,l,a,l],u=6,k=6,d=3,E=2,S=1,f=new Float32Array(d*k*u),m=new Float32Array(E*k*u),J=new Float32Array(S*k*u);for(let I=0;I<u;I++){const R=I%3*2/3-1,g=I>2?0:-1,x=[R,g,0,R+2/3,g,0,R+2/3,g+1,0,R,g,0,R+2/3,g+1,0,R,g+1,0];f.set(x,d*k*I),m.set(h,E*k*I);const T=[I,I,I,I,I,I];J.set(T,S*k*I)}const y=new fe;y.setAttribute("position",new Xe(f,d)),y.setAttribute("uv",new Xe(m,E)),y.setAttribute("faceIndex",new Xe(J,S)),t.push(y),A>ar&&A--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _h(n,t,e){const i=new Ei(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qa(n,t,e,i,A){n.viewport.set(t,e,i,A),n.scissor.set(t,e,i,A)}function Cm(n,t,e){const i=new Float32Array(hs),A=new N(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:A}},vertexShader:Ip(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function $h(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ip(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function tS(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Ip(){return`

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
	`}function Um(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,p=c===sa||c===Ll,a=c===Qs||c===Ns;if(p||a){let l=t.get(o);const h=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Xh(n)),l=p?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{const u=o.image;return p&&u&&u.height>0||a&&u&&A(u)?(e===null&&(e=new Xh(n)),l=p?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function A(o){let c=0;const p=6;for(let a=0;a<p;a++)o[a]!==void 0&&c++;return c===p}function s(o){const c=o.target;c.removeEventListener("dispose",s);const p=t.get(c);p!==void 0&&(t.delete(c),p.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function jm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let A;switch(i){case"WEBGL_depth_texture":A=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":A=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":A=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":A=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:A=n.getExtension(i)}return t[i]=A,A}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const A=e(i);return A===null&&eo("THREE.WebGLRenderer: "+i+" extension not supported."),A}}}function Wm(n,t,e,i){const A={},s=new WeakMap;function r(l){const h=l.target;h.index!==null&&t.remove(h.index);for(const k in h.attributes)t.remove(h.attributes[k]);h.removeEventListener("dispose",r),delete A[h.id];const u=s.get(h);u&&(t.remove(u),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(l,h){return A[h.id]===!0||(h.addEventListener("dispose",r),A[h.id]=!0,e.memory.geometries++),h}function c(l){const h=l.attributes;for(const u in h)t.update(h[u],n.ARRAY_BUFFER)}function p(l){const h=[],u=l.index,k=l.attributes.position;let d=0;if(u!==null){const f=u.array;d=u.version;for(let m=0,J=f.length;m<J;m+=3){const y=f[m+0],I=f[m+1],R=f[m+2];h.push(y,I,I,R,R,y)}}else if(k!==void 0){const f=k.array;d=k.version;for(let m=0,J=f.length/3-1;m<J;m+=3){const y=m+0,I=m+1,R=m+2;h.push(y,I,I,R,R,y)}}else return;const E=new(nh(h)?fh:Jh)(h,1);E.version=d;const S=s.get(l);S&&t.remove(S),s.set(l,E)}function a(l){const h=s.get(l);if(h){const u=l.index;u!==null&&h.version<u.version&&p(l)}else p(l);return s.get(l)}return{get:o,update:c,getWireframeAttribute:a}}function Gm(n,t,e){let i;function A(h){i=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function c(h,u){n.drawElements(i,u,s,h*r),e.update(u,i,1)}function p(h,u,k){k!==0&&(n.drawElementsInstanced(i,u,s,h*r,k),e.update(u,i,k))}function a(h,u,k){if(k===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,k);let E=0;for(let S=0;S<k;S++)E+=u[S];e.update(E,i,1)}function l(h,u,k,d){if(k===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let S=0;S<h.length;S++)p(h[S]/r,u[S],d[S]);else{E.multiDrawElementsInstancedWEBGL(i,u,0,s,h,0,d,0,k);let S=0;for(let f=0;f<k;f++)S+=u[f]*d[f];e.update(S,i,1)}}this.setMode=A,this.setIndex=o,this.render=c,this.renderInstances=p,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Km(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function A(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:A,update:i}}function wm(n,t,e){const i=new WeakMap,A=new de;function s(r,o,c){const p=r.morphTargetInfluences,a=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=a!==void 0?a.length:0;let h=i.get(o);if(h===void 0||h.count!==l){let x=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,k=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],f=o.morphAttributes.color||[];let m=0;u===!0&&(m=1),k===!0&&(m=2),d===!0&&(m=3);let J=o.attributes.position.count*m,y=1;J>t.maxTextureSize&&(y=Math.ceil(J/t.maxTextureSize),J=t.maxTextureSize);const I=new Float32Array(J*y*4*l),R=new rh(I,J,y,l);R.type=Pn,R.needsUpdate=!0;const g=m*4;for(let T=0;T<l;T++){const M=E[T],b=S[T],q=f[T],U=J*y*4*T;for(let W=0;W<M.count;W++){const O=W*g;u===!0&&(A.fromBufferAttribute(M,W),I[U+O+0]=A.x,I[U+O+1]=A.y,I[U+O+2]=A.z,I[U+O+3]=0),k===!0&&(A.fromBufferAttribute(b,W),I[U+O+4]=A.x,I[U+O+5]=A.y,I[U+O+6]=A.z,I[U+O+7]=0),d===!0&&(A.fromBufferAttribute(q,W),I[U+O+8]=A.x,I[U+O+9]=A.y,I[U+O+10]=A.z,I[U+O+11]=q.itemSize===4?A.w:1)}}h={count:l,texture:R,size:new Ot(J,y)},i.set(o,h),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let d=0;d<p.length;d++)u+=p[d];const k=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",k),c.getUniforms().setValue(n,"morphTargetInfluences",p)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Om(n,t,e,i){let A=new WeakMap;function s(c){const p=i.render.frame,a=c.geometry,l=t.get(c,a);if(A.get(l)!==p&&(t.update(l),A.set(l,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),A.get(c)!==p&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),A.set(c,p))),c.isSkinnedMesh){const h=c.skeleton;A.get(h)!==p&&(h.update(),A.set(h,p))}return l}function r(){A=new WeakMap}function o(c){const p=c.target;p.removeEventListener("dispose",o),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:s,dispose:r}}const eS=new un,nS=new ip(1,1),iS=new rh,AS=new oh,sS=new bh,rS=[],oS=[],aS=new Float32Array(16),lS=new Float32Array(9),cS=new Float32Array(4);function cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const A=t*e;let s=rS[A];if(s===void 0&&(s=new Float32Array(A),rS[A]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function _e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=oS[t];e===void 0&&(e=new Int32Array(t),oS[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function Nm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function Pm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function Lm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(_e(e,i))return;cS.set(i),n.uniformMatrix2fv(this.addr,!1,cS),$e(e,i)}}function Bm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(_e(e,i))return;lS.set(i),n.uniformMatrix3fv(this.addr,!1,lS),$e(e,i)}}function vm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(_e(e,i))return;aS.set(i),n.uniformMatrix4fv(this.addr,!1,aS),$e(e,i)}}function Hm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ym(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function Fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function Dm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function zm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function _m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function tJ(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A);let s;this.type===n.SAMPLER_2D_SHADOW?(nS.compareFunction=Xu,s=nS):s=eS,e.setTexture2D(t||s,A)}function eJ(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTexture3D(t||AS,A)}function nJ(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTextureCube(t||sS,A)}function iJ(n,t,e){const i=this.cache,A=e.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),e.setTexture2DArray(t||iS,A)}function AJ(n){switch(n){case 5126:return Zm;case 35664:return Qm;case 35665:return Nm;case 35666:return Pm;case 35674:return Lm;case 35675:return Bm;case 35676:return vm;case 5124:case 35670:return Hm;case 35667:case 35671:return Ym;case 35668:case 35672:return Fm;case 35669:case 35673:return Dm;case 5125:return zm;case 36294:return Xm;case 36295:return _m;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return tJ;case 35679:case 36299:case 36307:return eJ;case 35680:case 36300:case 36308:case 36293:return nJ;case 36289:case 36303:case 36311:case 36292:return iJ}}function sJ(n,t){n.uniform1fv(this.addr,t)}function rJ(n,t){const e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function oJ(n,t){const e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function aJ(n,t){const e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function lJ(n,t){const e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cJ(n,t){const e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pJ(n,t){const e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uJ(n,t){n.uniform1iv(this.addr,t)}function hJ(n,t){n.uniform2iv(this.addr,t)}function SJ(n,t){n.uniform3iv(this.addr,t)}function dJ(n,t){n.uniform4iv(this.addr,t)}function kJ(n,t){n.uniform1uiv(this.addr,t)}function EJ(n,t){n.uniform2uiv(this.addr,t)}function mJ(n,t){n.uniform3uiv(this.addr,t)}function JJ(n,t){n.uniform4uiv(this.addr,t)}function fJ(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTexture2D(t[r]||eS,s[r])}function yJ(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTexture3D(t[r]||AS,s[r])}function IJ(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTextureCube(t[r]||sS,s[r])}function xJ(n,t,e){const i=this.cache,A=t.length,s=Na(e,A);_e(i,s)||(n.uniform1iv(this.addr,s),$e(i,s));for(let r=0;r!==A;++r)e.setTexture2DArray(t[r]||iS,s[r])}function RJ(n){switch(n){case 5126:return sJ;case 35664:return rJ;case 35665:return oJ;case 35666:return aJ;case 35674:return lJ;case 35675:return cJ;case 35676:return pJ;case 5124:case 35670:return uJ;case 35667:case 35671:return hJ;case 35668:case 35672:return SJ;case 35669:case 35673:return dJ;case 5125:return kJ;case 36294:return EJ;case 36295:return mJ;case 36296:return JJ;case 35678:case 36198:case 36298:case 36306:case 35682:return fJ;case 35679:case 36299:case 36307:return yJ;case 35680:case 36300:case 36308:case 36293:return IJ;case 36289:case 36303:case 36311:case 36292:return xJ}}class TJ{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=AJ(e.type)}}class gJ{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RJ(e.type)}}class MJ{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const A=this.seq;for(let s=0,r=A.length;s!==r;++s){const o=A[s];o.setValue(t,e[o.id],i)}}}const xp=/(\w+)(\])?(\[|\.)?/g;function pS(n,t){n.seq.push(t),n.map[t.id]=t}function bJ(n,t,e){const i=n.name,A=i.length;for(xp.lastIndex=0;;){const s=xp.exec(i),r=xp.lastIndex;let o=s[1];const c=s[2]==="]",p=s[3];if(c&&(o=o|0),p===void 0||p==="["&&r+2===A){pS(e,p===void 0?new TJ(o,n,t):new gJ(o,n,t));break}else{let l=e.map[o];l===void 0&&(l=new MJ(o),pS(e,l)),e=l}}}class Pa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let A=0;A<i;++A){const s=t.getActiveUniform(e,A),r=t.getUniformLocation(e,s.name);bJ(s,r,this)}}setValue(t,e,i,A){const s=this.map[e];s!==void 0&&s.setValue(t,i,A)}setOptional(t,e,i){const A=e[i];A!==void 0&&this.setValue(t,i,A)}static upload(t,e,i,A){for(let s=0,r=e.length;s!==r;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,A)}}static seqWithValue(t,e){const i=[];for(let A=0,s=t.length;A!==s;++A){const r=t[A];r.id in e&&i.push(r)}return i}}function uS(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const qJ=37297;let VJ=0;function CJ(n,t){const e=n.split(`
`),i=[],A=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=A;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const hS=new ie;function UJ(n){ue._getMatrix(hS,ue.workingColorSpace,n);const t=`mat3( ${hS.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function SS(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+CJ(n.getShaderSource(t),o)}else return s}function jJ(n,t){const e=UJ(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function WJ(n,t){let e;switch(t){case q1:e="Linear";break;case V1:e="Reinhard";break;case C1:e="Cineon";break;case U1:e="ACESFilmic";break;case W1:e="AgX";break;case G1:e="Neutral";break;case j1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new N;function GJ(){ue.getLuminanceCoefficients(La);const n=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KJ(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function wJ(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function OJ(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let A=0;A<i;A++){const s=n.getActiveAttrib(t,A),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function ko(n){return n!==""}function dS(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kS(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ZJ=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(n){return n.replace(ZJ,NJ)}const QJ=new Map;function NJ(n,t){let e=re[t];if(e===void 0){const i=QJ.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rp(e)}const PJ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ES(n){return n.replace(PJ,LJ)}function LJ(n,t,e,i){let A="";for(let s=parseInt(t);s<parseInt(e);s++)A+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return A}function mS(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function BJ(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===a1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function vJ(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qs:case Ns:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function HJ(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function YJ(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case M1:t="ENVMAP_BLENDING_MIX";break;case b1:t="ENVMAP_BLENDING_ADD";break}return t}function FJ(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function DJ(n,t,e,i){const A=n.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=BJ(e),p=vJ(e),a=HJ(e),l=YJ(e),h=FJ(e),u=KJ(e),k=wJ(s),d=A.createProgram();let E,S,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k].filter(ko).join(`
`),E.length>0&&(E+=`
`),S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k].filter(ko).join(`
`),S.length>0&&(S+=`
`)):(E=[mS(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),S=[mS(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,k,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.envMap?"#define "+a:"",e.envMap?"#define "+l:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yA?"#define TONE_MAPPING":"",e.toneMapping!==yA?re.tonemapping_pars_fragment:"",e.toneMapping!==yA?WJ("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,jJ("linearToOutputTexel",e.outputColorSpace),GJ(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),r=Rp(r),r=dS(r,e),r=kS(r,e),o=Rp(o),o=dS(o,e),o=kS(o,e),r=ES(r),o=ES(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,E=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,S=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const m=f+E+r,J=f+S+o,y=uS(A,A.VERTEX_SHADER,m),I=uS(A,A.FRAGMENT_SHADER,J);A.attachShader(d,y),A.attachShader(d,I),e.index0AttributeName!==void 0?A.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&A.bindAttribLocation(d,0,"position"),A.linkProgram(d);function R(M){if(n.debug.checkShaderErrors){const b=A.getProgramInfoLog(d)||"",q=A.getShaderInfoLog(y)||"",U=A.getShaderInfoLog(I)||"",W=b.trim(),O=q.trim(),Q=U.trim();let w=!0,L=!0;if(A.getProgramParameter(d,A.LINK_STATUS)===!1)if(w=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(A,d,y,I);else{const D=SS(A,y,"vertex"),tt=SS(A,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+A.getError()+" - VALIDATE_STATUS "+A.getProgramParameter(d,A.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+W+`
`+D+`
`+tt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||Q==="")&&(L=!1);L&&(M.diagnostics={runnable:w,programLog:W,vertexShader:{log:O,prefix:E},fragmentShader:{log:Q,prefix:S}})}A.deleteShader(y),A.deleteShader(I),g=new Pa(A,d),x=OJ(A,d)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=A.getProgramParameter(d,qJ)),T},this.destroy=function(){i.releaseStatesOfProgram(this),A.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=VJ++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=I,this}let zJ=0;class XJ{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,A=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(A)===!1&&(r.add(A),A.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new _J(t),e.set(t,i)),i}}class _J{constructor(t){this.id=zJ++,this.code=t,this.usedTimes=0}}function $J(n,t,e,i,A,s,r){const o=new ch,c=new XJ,p=new Set,a=[],l=A.logarithmicDepthBuffer,h=A.vertexTextures;let u=A.precision;const k={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return p.add(x),x===0?"uv":`uv${x}`}function E(x,T,M,b,q){const U=b.fog,W=q.geometry,O=x.isMeshStandardMaterial?b.environment:null,Q=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),w=Q&&Q.mapping===ra?Q.image.height:null,L=k[x.type];x.precision!==null&&(u=A.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const D=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tt=D!==void 0?D.length:0;let At=0;W.morphAttributes.position!==void 0&&(At=1),W.morphAttributes.normal!==void 0&&(At=2),W.morphAttributes.color!==void 0&&(At=3);let ft,dt,rt,v;if(L){const Ee=wi[L];ft=Ee.vertexShader,dt=Ee.fragmentShader}else ft=x.vertexShader,dt=x.fragmentShader,c.update(x),rt=c.getVertexShaderID(x),v=c.getFragmentShaderID(x);const z=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),bt=q.isInstancedMesh===!0,F=q.isBatchedMesh===!0,lt=!!x.map,Ut=!!x.matcap,G=!!Q,Vt=!!x.aoMap,Tt=!!x.lightMap,pt=!!x.bumpMap,ct=!!x.normalMap,Ht=!!x.displacementMap,Jt=!!x.emissiveMap,Kt=!!x.metalnessMap,pe=!!x.roughnessMap,ke=x.anisotropy>0,K=x.clearcoat>0,V=x.dispersion>0,j=x.iridescence>0,Z=x.sheen>0,et=x.transmission>0,X=ke&&!!x.anisotropyMap,It=K&&!!x.clearcoatMap,ot=K&&!!x.clearcoatNormalMap,qt=K&&!!x.clearcoatRoughnessMap,Nt=j&&!!x.iridescenceMap,Et=j&&!!x.iridescenceThicknessMap,Mt=Z&&!!x.sheenColorMap,zt=Z&&!!x.sheenRoughnessMap,Pt=!!x.specularMap,Rt=!!x.specularColorMap,Ae=!!x.specularIntensityMap,B=et&&!!x.transmissionMap,mt=et&&!!x.thicknessMap,yt=!!x.gradientMap,jt=!!x.alphaMap,ht=x.alphaTest>0,st=!!x.alphaHash,Zt=!!x.extensions;let ne=yA;x.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ne=n.toneMapping);const Me={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:dt,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:v,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:F,batchingColor:F&&q._colorsTexture!==null,instancing:bt,instancingColor:bt&&q.instanceColor!==null,instancingMorph:bt&&q.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ns,alphaToCoverage:!!x.alphaToCoverage,map:lt,matcap:Ut,envMap:G,envMapMode:G&&Q.mapping,envMapCubeUVHeight:w,aoMap:Vt,lightMap:Tt,bumpMap:pt,normalMap:ct,displacementMap:h&&Ht,emissiveMap:Jt,normalMapObjectSpace:ct&&x.normalMapType===Q1,normalMapTangentSpace:ct&&x.normalMapType===bc,metalnessMap:Kt,roughnessMap:pe,anisotropy:ke,anisotropyMap:X,clearcoat:K,clearcoatMap:It,clearcoatNormalMap:ot,clearcoatRoughnessMap:qt,dispersion:V,iridescence:j,iridescenceMap:Nt,iridescenceThicknessMap:Et,sheen:Z,sheenColorMap:Mt,sheenRoughnessMap:zt,specularMap:Pt,specularColorMap:Rt,specularIntensityMap:Ae,transmission:et,transmissionMap:B,thicknessMap:mt,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Os&&x.alphaToCoverage===!1,alphaMap:jt,alphaTest:ht,alphaHash:st,combine:x.combine,mapUv:lt&&d(x.map.channel),aoMapUv:Vt&&d(x.aoMap.channel),lightMapUv:Tt&&d(x.lightMap.channel),bumpMapUv:pt&&d(x.bumpMap.channel),normalMapUv:ct&&d(x.normalMap.channel),displacementMapUv:Ht&&d(x.displacementMap.channel),emissiveMapUv:Jt&&d(x.emissiveMap.channel),metalnessMapUv:Kt&&d(x.metalnessMap.channel),roughnessMapUv:pe&&d(x.roughnessMap.channel),anisotropyMapUv:X&&d(x.anisotropyMap.channel),clearcoatMapUv:It&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:ot&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&d(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:zt&&d(x.sheenRoughnessMap.channel),specularMapUv:Pt&&d(x.specularMap.channel),specularColorMapUv:Rt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ae&&d(x.specularIntensityMap.channel),transmissionMapUv:B&&d(x.transmissionMap.channel),thicknessMapUv:mt&&d(x.thicknessMap.channel),alphaMapUv:jt&&d(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ct||ke),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!W.attributes.uv&&(lt||jt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:ut,skinning:q.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:At,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:lt&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:Jt&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||F)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=p.has(1),Me.vertexUv2s=p.has(2),Me.vertexUv3s=p.has(3),p.clear(),Me}function S(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const M in x.defines)T.push(M),T.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(f(T,x),m(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function f(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),x.push(o.mask)}function J(x){const T=k[x.type];let M;if(T){const b=wi[T];M=qk.clone(b.uniforms)}else M=x.uniforms;return M}function y(x,T){let M;for(let b=0,q=a.length;b<q;b++){const U=a[b];if(U.cacheKey===T){M=U,++M.usedTimes;break}}return M===void 0&&(M=new DJ(n,T,x,s),a.push(M)),M}function I(x){if(--x.usedTimes===0){const T=a.indexOf(x);a[T]=a[a.length-1],a.pop(),x.destroy()}}function R(x){c.remove(x)}function g(){c.dispose()}return{getParameters:E,getProgramCacheKey:S,getUniforms:J,acquireProgram:y,releaseProgram:I,releaseShaderCache:R,programs:a,dispose:g}}function tf(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function A(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:A,dispose:s}}function ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function JS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fS(){const n=[];let t=0;const e=[],i=[],A=[];function s(){t=0,e.length=0,i.length=0,A.length=0}function r(l,h,u,k,d,E){let S=n[t];return S===void 0?(S={id:l.id,object:l,geometry:h,material:u,groupOrder:k,renderOrder:l.renderOrder,z:d,group:E},n[t]=S):(S.id=l.id,S.object=l,S.geometry=h,S.material=u,S.groupOrder=k,S.renderOrder=l.renderOrder,S.z=d,S.group=E),t++,S}function o(l,h,u,k,d,E){const S=r(l,h,u,k,d,E);u.transmission>0?i.push(S):u.transparent===!0?A.push(S):e.push(S)}function c(l,h,u,k,d,E){const S=r(l,h,u,k,d,E);u.transmission>0?i.unshift(S):u.transparent===!0?A.unshift(S):e.unshift(S)}function p(l,h){e.length>1&&e.sort(l||ef),i.length>1&&i.sort(h||JS),A.length>1&&A.sort(h||JS)}function a(){for(let l=t,h=n.length;l<h;l++){const u=n[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:A,init:s,push:o,unshift:c,finish:a,sort:p}}function nf(){let n=new WeakMap;function t(i,A){const s=n.get(i);let r;return s===void 0?(r=new fS,n.set(i,[r])):A>=s.length?(r=new fS,s.push(r)):r=s[A],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Af(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Qt};break;case"SpotLight":e={position:new N,direction:new N,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function sf(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let rf=0;function of(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function af(n){const t=new Af,e=sf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new N);const A=new N,s=new te,r=new te;function o(p){let a=0,l=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let u=0,k=0,d=0,E=0,S=0,f=0,m=0,J=0,y=0,I=0,R=0;p.sort(of);for(let x=0,T=p.length;x<T;x++){const M=p[x],b=M.color,q=M.intensity,U=M.distance,W=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)a+=b.r*q,l+=b.g*q,h+=b.b*q;else if(M.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(M.sh.coefficients[O],q);R++}else if(M.isDirectionalLight){const O=t.get(M);if(O.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const Q=M.shadow,w=e.get(M);w.shadowIntensity=Q.intensity,w.shadowBias=Q.bias,w.shadowNormalBias=Q.normalBias,w.shadowRadius=Q.radius,w.shadowMapSize=Q.mapSize,i.directionalShadow[u]=w,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=M.shadow.matrix,f++}i.directional[u]=O,u++}else if(M.isSpotLight){const O=t.get(M);O.position.setFromMatrixPosition(M.matrixWorld),O.color.copy(b).multiplyScalar(q),O.distance=U,O.coneCos=Math.cos(M.angle),O.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),O.decay=M.decay,i.spot[d]=O;const Q=M.shadow;if(M.map&&(i.spotLightMap[y]=M.map,y++,Q.updateMatrices(M),M.castShadow&&I++),i.spotLightMatrix[d]=Q.matrix,M.castShadow){const w=e.get(M);w.shadowIntensity=Q.intensity,w.shadowBias=Q.bias,w.shadowNormalBias=Q.normalBias,w.shadowRadius=Q.radius,w.shadowMapSize=Q.mapSize,i.spotShadow[d]=w,i.spotShadowMap[d]=W,J++}d++}else if(M.isRectAreaLight){const O=t.get(M);O.color.copy(b).multiplyScalar(q),O.halfWidth.set(M.width*.5,0,0),O.halfHeight.set(0,M.height*.5,0),i.rectArea[E]=O,E++}else if(M.isPointLight){const O=t.get(M);if(O.color.copy(M.color).multiplyScalar(M.intensity),O.distance=M.distance,O.decay=M.decay,M.castShadow){const Q=M.shadow,w=e.get(M);w.shadowIntensity=Q.intensity,w.shadowBias=Q.bias,w.shadowNormalBias=Q.normalBias,w.shadowRadius=Q.radius,w.shadowMapSize=Q.mapSize,w.shadowCameraNear=Q.camera.near,w.shadowCameraFar=Q.camera.far,i.pointShadow[k]=w,i.pointShadowMap[k]=W,i.pointShadowMatrix[k]=M.shadow.matrix,m++}i.point[k]=O,k++}else if(M.isHemisphereLight){const O=t.get(M);O.skyColor.copy(M.color).multiplyScalar(q),O.groundColor.copy(M.groundColor).multiplyScalar(q),i.hemi[S]=O,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=l,i.ambient[2]=h;const g=i.hash;(g.directionalLength!==u||g.pointLength!==k||g.spotLength!==d||g.rectAreaLength!==E||g.hemiLength!==S||g.numDirectionalShadows!==f||g.numPointShadows!==m||g.numSpotShadows!==J||g.numSpotMaps!==y||g.numLightProbes!==R)&&(i.directional.length=u,i.spot.length=d,i.rectArea.length=E,i.point.length=k,i.hemi.length=S,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=J,i.spotShadowMap.length=J,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=J+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,g.directionalLength=u,g.pointLength=k,g.spotLength=d,g.rectAreaLength=E,g.hemiLength=S,g.numDirectionalShadows=f,g.numPointShadows=m,g.numSpotShadows=J,g.numSpotMaps=y,g.numLightProbes=R,i.version=rf++)}function c(p,a){let l=0,h=0,u=0,k=0,d=0;const E=a.matrixWorldInverse;for(let S=0,f=p.length;S<f;S++){const m=p[S];if(m.isDirectionalLight){const J=i.directional[l];J.direction.setFromMatrixPosition(m.matrixWorld),A.setFromMatrixPosition(m.target.matrixWorld),J.direction.sub(A),J.direction.transformDirection(E),l++}else if(m.isSpotLight){const J=i.spot[u];J.position.setFromMatrixPosition(m.matrixWorld),J.position.applyMatrix4(E),J.direction.setFromMatrixPosition(m.matrixWorld),A.setFromMatrixPosition(m.target.matrixWorld),J.direction.sub(A),J.direction.transformDirection(E),u++}else if(m.isRectAreaLight){const J=i.rectArea[k];J.position.setFromMatrixPosition(m.matrixWorld),J.position.applyMatrix4(E),r.identity(),s.copy(m.matrixWorld),s.premultiply(E),r.extractRotation(s),J.halfWidth.set(m.width*.5,0,0),J.halfHeight.set(0,m.height*.5,0),J.halfWidth.applyMatrix4(r),J.halfHeight.applyMatrix4(r),k++}else if(m.isPointLight){const J=i.point[h];J.position.setFromMatrixPosition(m.matrixWorld),J.position.applyMatrix4(E),h++}else if(m.isHemisphereLight){const J=i.hemi[d];J.direction.setFromMatrixPosition(m.matrixWorld),J.direction.transformDirection(E),d++}}}return{setup:o,setupView:c,state:i}}function yS(n){const t=new af(n),e=[],i=[];function A(a){p.camera=a,e.length=0,i.length=0}function s(a){e.push(a)}function r(a){i.push(a)}function o(){t.setup(e)}function c(a){t.setupView(e,a)}const p={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:A,state:p,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:r}}function lf(n){let t=new WeakMap;function e(A,s=0){const r=t.get(A);let o;return r===void 0?(o=new yS(n),t.set(A,[o])):s>=r.length?(o=new yS(n),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const cf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pf=`uniform sampler2D shadow_pass;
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
}`;function uf(n,t,e){let i=new Ua;const A=new Ot,s=new Ot,r=new de,o=new l0({depthPacking:Z1}),c=new c0,p={},a=e.maxTextureSize,l={[Xi]:Gn,[Gn]:Xi,[Se]:Se},h=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:cf,fragmentShader:pf}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const k=new fe;k.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const d=new ye(k,h),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let S=this.type;this.render=function(I,R,g){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||I.length===0)return;const x=n.getRenderTarget(),T=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.state;b.setBlending(ji),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const q=S!==zi&&this.type===zi,U=S===zi&&this.type!==zi;for(let W=0,O=I.length;W<O;W++){const Q=I[W],w=Q.shadow;if(w===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;A.copy(w.mapSize);const L=w.getFrameExtents();if(A.multiply(L),s.copy(w.mapSize),(A.x>a||A.y>a)&&(A.x>a&&(s.x=Math.floor(a/L.x),A.x=s.x*L.x,w.mapSize.x=s.x),A.y>a&&(s.y=Math.floor(a/L.y),A.y=s.y*L.y,w.mapSize.y=s.y)),w.map===null||q===!0||U===!0){const tt=this.type!==zi?{minFilter:Be,magFilter:Be}:{};w.map!==null&&w.map.dispose(),w.map=new Ei(A.x,A.y,tt),w.map.texture.name=Q.name+".shadowMap",w.camera.updateProjectionMatrix()}n.setRenderTarget(w.map),n.clear();const D=w.getViewportCount();for(let tt=0;tt<D;tt++){const At=w.getViewport(tt);r.set(s.x*At.x,s.y*At.y,s.x*At.z,s.y*At.w),b.viewport(r),w.updateMatrices(Q,tt),i=w.getFrustum(),J(R,g,w.camera,Q,this.type)}w.isPointLightShadow!==!0&&this.type===zi&&f(w,g),w.needsUpdate=!1}S=this.type,E.needsUpdate=!1,n.setRenderTarget(x,T,M)};function f(I,R){const g=t.update(d);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ei(A.x,A.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(R,null,g,h,d,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(R,null,g,u,d,null)}function m(I,R,g,x){let T=null;const M=g.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(M!==void 0)T=M;else if(T=g.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const b=T.uuid,q=R.uuid;let U=p[b];U===void 0&&(U={},p[b]=U);let W=U[q];W===void 0&&(W=T.clone(),U[q]=W,R.addEventListener("dispose",y)),T=W}if(T.visible=R.visible,T.wireframe=R.wireframe,x===zi?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:l[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,g.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const b=n.properties.get(T);b.light=g}return T}function J(I,R,g,x,T){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===zi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,I.matrixWorld);const q=t.update(I),U=I.material;if(Array.isArray(U)){const W=q.groups;for(let O=0,Q=W.length;O<Q;O++){const w=W[O],L=U[w.materialIndex];if(L&&L.visible){const D=m(I,L,x,T);I.onBeforeShadow(n,I,R,g,q,D,w),n.renderBufferDirect(g,null,q,D,I,w),I.onAfterShadow(n,I,R,g,q,D,w)}}}else if(U.visible){const W=m(I,U,x,T);I.onBeforeShadow(n,I,R,g,q,W,null),n.renderBufferDirect(g,null,q,W,I,null),I.onAfterShadow(n,I,R,g,q,W,null)}}const b=I.children;for(let q=0,U=b.length;q<U;q++)J(b[q],R,g,x,T)}function y(I){I.target.removeEventListener("dispose",y);for(const g in p){const x=p[g],T=I.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}const hf={[Gl]:Kl,[wl]:Ql,[Ol]:Nl,[Zs]:Zl,[Kl]:Gl,[Ql]:wl,[Nl]:Ol,[Zl]:Zs};function Sf(n,t){function e(){let B=!1;const mt=new de;let yt=null;const jt=new de(0,0,0,0);return{setMask:function(ht){yt!==ht&&!B&&(n.colorMask(ht,ht,ht,ht),yt=ht)},setLocked:function(ht){B=ht},setClear:function(ht,st,Zt,ne,Me){Me===!0&&(ht*=ne,st*=ne,Zt*=ne),mt.set(ht,st,Zt,ne),jt.equals(mt)===!1&&(n.clearColor(ht,st,Zt,ne),jt.copy(mt))},reset:function(){B=!1,yt=null,jt.set(-1,0,0,0)}}}function i(){let B=!1,mt=!1,yt=null,jt=null,ht=null;return{setReversed:function(st){if(mt!==st){const Zt=t.get("EXT_clip_control");st?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),mt=st;const ne=ht;ht=null,this.setClear(ne)}},getReversed:function(){return mt},setTest:function(st){st?z(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(st){yt!==st&&!B&&(n.depthMask(st),yt=st)},setFunc:function(st){if(mt&&(st=hf[st]),jt!==st){switch(st){case Gl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Ol:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}jt=st}},setLocked:function(st){B=st},setClear:function(st){ht!==st&&(mt&&(st=1-st),n.clearDepth(st),ht=st)},reset:function(){B=!1,yt=null,jt=null,ht=null,mt=!1}}}function A(){let B=!1,mt=null,yt=null,jt=null,ht=null,st=null,Zt=null,ne=null,Me=null;return{setTest:function(Ee){B||(Ee?z(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(Ee){mt!==Ee&&!B&&(n.stencilMask(Ee),mt=Ee)},setFunc:function(Ee,fA,Di){(yt!==Ee||jt!==fA||ht!==Di)&&(n.stencilFunc(Ee,fA,Di),yt=Ee,jt=fA,ht=Di)},setOp:function(Ee,fA,Di){(st!==Ee||Zt!==fA||ne!==Di)&&(n.stencilOp(Ee,fA,Di),st=Ee,Zt=fA,ne=Di)},setLocked:function(Ee){B=Ee},setClear:function(Ee){Me!==Ee&&(n.clearStencil(Ee),Me=Ee)},reset:function(){B=!1,mt=null,yt=null,jt=null,ht=null,st=null,Zt=null,ne=null,Me=null}}}const s=new e,r=new i,o=new A,c=new WeakMap,p=new WeakMap;let a={},l={},h=new WeakMap,u=[],k=null,d=!1,E=null,S=null,f=null,m=null,J=null,y=null,I=null,R=new Qt(0,0,0),g=0,x=!1,T=null,M=null,b=null,q=null,U=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Q=0;const w=n.getParameter(n.VERSION);w.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(w)[1]),O=Q>=1):w.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),O=Q>=2);let L=null,D={};const tt=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),ft=new de().fromArray(tt),dt=new de().fromArray(At);function rt(B,mt,yt,jt){const ht=new Uint8Array(4),st=n.createTexture();n.bindTexture(B,st),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<yt;Zt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,jt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(mt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return st}const v={};v[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),v[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),v[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),v[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),z(n.DEPTH_TEST),r.setFunc(Zs),pt(!1),ct(Qu),z(n.CULL_FACE),Vt(ji);function z(B){a[B]!==!0&&(n.enable(B),a[B]=!0)}function ut(B){a[B]!==!1&&(n.disable(B),a[B]=!1)}function bt(B,mt){return l[B]!==mt?(n.bindFramebuffer(B,mt),l[B]=mt,B===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=mt),B===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function F(B,mt){let yt=u,jt=!1;if(B){yt=h.get(mt),yt===void 0&&(yt=[],h.set(mt,yt));const ht=B.textures;if(yt.length!==ht.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,Zt=ht.length;st<Zt;st++)yt[st]=n.COLOR_ATTACHMENT0+st;yt.length=ht.length,jt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,jt=!0);jt&&n.drawBuffers(yt)}function lt(B){return k!==B?(n.useProgram(B),k=B,!0):!1}const Ut={[ts]:n.FUNC_ADD,[c1]:n.FUNC_SUBTRACT,[p1]:n.FUNC_REVERSE_SUBTRACT};Ut[u1]=n.MIN,Ut[h1]=n.MAX;const G={[S1]:n.ZERO,[d1]:n.ONE,[k1]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[I1]:n.SRC_ALPHA_SATURATE,[f1]:n.DST_COLOR,[m1]:n.DST_ALPHA,[E1]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[y1]:n.ONE_MINUS_DST_COLOR,[J1]:n.ONE_MINUS_DST_ALPHA,[x1]:n.CONSTANT_COLOR,[R1]:n.ONE_MINUS_CONSTANT_COLOR,[T1]:n.CONSTANT_ALPHA,[g1]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(B,mt,yt,jt,ht,st,Zt,ne,Me,Ee){if(B===ji){d===!0&&(ut(n.BLEND),d=!1);return}if(d===!1&&(z(n.BLEND),d=!0),B!==l1){if(B!==E||Ee!==x){if((S!==ts||J!==ts)&&(n.blendEquation(n.FUNC_ADD),S=ts,J=ts),Ee)switch(B){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $A:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $A:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}f=null,m=null,y=null,I=null,R.set(0,0,0),g=0,E=B,x=Ee}return}ht=ht||mt,st=st||yt,Zt=Zt||jt,(mt!==S||ht!==J)&&(n.blendEquationSeparate(Ut[mt],Ut[ht]),S=mt,J=ht),(yt!==f||jt!==m||st!==y||Zt!==I)&&(n.blendFuncSeparate(G[yt],G[jt],G[st],G[Zt]),f=yt,m=jt,y=st,I=Zt),(ne.equals(R)===!1||Me!==g)&&(n.blendColor(ne.r,ne.g,ne.b,Me),R.copy(ne),g=Me),E=B,x=!1}function Tt(B,mt){B.side===Se?ut(n.CULL_FACE):z(n.CULL_FACE);let yt=B.side===Gn;mt&&(yt=!yt),pt(yt),B.blending===Os&&B.transparent===!1?Vt(ji):Vt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const jt=B.stencilWrite;o.setTest(jt),jt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Jt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function ct(B){B!==r1?(z(n.CULL_FACE),B!==M&&(B===Qu?n.cullFace(n.BACK):B===o1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),M=B}function Ht(B){B!==b&&(O&&n.lineWidth(B),b=B)}function Jt(B,mt,yt){B?(z(n.POLYGON_OFFSET_FILL),(q!==mt||U!==yt)&&(n.polygonOffset(mt,yt),q=mt,U=yt)):ut(n.POLYGON_OFFSET_FILL)}function Kt(B){B?z(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function pe(B){B===void 0&&(B=n.TEXTURE0+W-1),L!==B&&(n.activeTexture(B),L=B)}function ke(B,mt,yt){yt===void 0&&(L===null?yt=n.TEXTURE0+W-1:yt=L);let jt=D[yt];jt===void 0&&(jt={type:void 0,texture:void 0},D[yt]=jt),(jt.type!==B||jt.texture!==mt)&&(L!==yt&&(n.activeTexture(yt),L=yt),n.bindTexture(B,mt||v[B]),jt.type=B,jt.texture=mt)}function K(){const B=D[L];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function V(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(B){ft.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ft.copy(B))}function zt(B){dt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),dt.copy(B))}function Pt(B,mt){let yt=p.get(mt);yt===void 0&&(yt=new WeakMap,p.set(mt,yt));let jt=yt.get(B);jt===void 0&&(jt=n.getUniformBlockIndex(mt,B.name),yt.set(B,jt))}function Rt(B,mt){const jt=p.get(mt).get(B);c.get(mt)!==jt&&(n.uniformBlockBinding(mt,jt,B.__bindingPointIndex),c.set(mt,jt))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},L=null,D={},l={},h=new WeakMap,u=[],k=null,d=!1,E=null,S=null,f=null,m=null,J=null,y=null,I=null,R=new Qt(0,0,0),g=0,x=!1,T=null,M=null,b=null,q=null,U=null,ft.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:z,disable:ut,bindFramebuffer:bt,drawBuffers:F,useProgram:lt,setBlending:Vt,setMaterial:Tt,setFlipSided:pt,setCullFace:ct,setLineWidth:Ht,setPolygonOffset:Jt,setScissorTest:Kt,activeTexture:pe,bindTexture:ke,unbindTexture:K,compressedTexImage2D:V,compressedTexImage3D:j,texImage2D:Nt,texImage3D:Et,updateUBOMapping:Pt,uniformBlockBinding:Rt,texStorage2D:ot,texStorage3D:qt,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:It,scissor:Mt,viewport:zt,reset:Ae}}function df(n,t,e,i,A,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ot,a=new WeakMap;let l;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(K,V){return u?new OffscreenCanvas(K,V):to("canvas")}function d(K,V,j){let Z=1;const et=ke(K);if((et.width>j||et.height>j)&&(Z=j/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&K instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&K instanceof ImageBitmap||typeof VideoFrame<"u"&&K instanceof VideoFrame){const X=Math.floor(Z*et.width),It=Math.floor(Z*et.height);l===void 0&&(l=k(X,It));const ot=V?k(X,It):l;return ot.width=X,ot.height=It,ot.getContext("2d").drawImage(K,0,0,X,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+It+")."),ot}else return"data"in K&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),K;return K}function E(K){return K.generateMipmaps}function S(K){n.generateMipmap(K)}function f(K){return K.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:K.isWebGL3DRenderTarget?n.TEXTURE_3D:K.isWebGLArrayRenderTarget||K.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(K,V,j,Z,et=!1){if(K!==null){if(n[K]!==void 0)return n[K];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+K+"'")}let X=V;if(V===n.RED&&(j===n.FLOAT&&(X=n.R32F),j===n.HALF_FLOAT&&(X=n.R16F),j===n.UNSIGNED_BYTE&&(X=n.R8)),V===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(X=n.R8UI),j===n.UNSIGNED_SHORT&&(X=n.R16UI),j===n.UNSIGNED_INT&&(X=n.R32UI),j===n.BYTE&&(X=n.R8I),j===n.SHORT&&(X=n.R16I),j===n.INT&&(X=n.R32I)),V===n.RG&&(j===n.FLOAT&&(X=n.RG32F),j===n.HALF_FLOAT&&(X=n.RG16F),j===n.UNSIGNED_BYTE&&(X=n.RG8)),V===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(X=n.RG8UI),j===n.UNSIGNED_SHORT&&(X=n.RG16UI),j===n.UNSIGNED_INT&&(X=n.RG32UI),j===n.BYTE&&(X=n.RG8I),j===n.SHORT&&(X=n.RG16I),j===n.INT&&(X=n.RG32I)),V===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(X=n.RGB8UI),j===n.UNSIGNED_SHORT&&(X=n.RGB16UI),j===n.UNSIGNED_INT&&(X=n.RGB32UI),j===n.BYTE&&(X=n.RGB8I),j===n.SHORT&&(X=n.RGB16I),j===n.INT&&(X=n.RGB32I)),V===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),j===n.UNSIGNED_INT&&(X=n.RGBA32UI),j===n.BYTE&&(X=n.RGBA8I),j===n.SHORT&&(X=n.RGBA16I),j===n.INT&&(X=n.RGBA32I)),V===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),V===n.RGBA){const It=et?ua:ue.getTransfer(Z);j===n.FLOAT&&(X=n.RGBA32F),j===n.HALF_FLOAT&&(X=n.RGBA16F),j===n.UNSIGNED_BYTE&&(X=It===Je?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function J(K,V){let j;return K?V===null||V===xA||V===Fr?j=n.DEPTH24_STENCIL8:V===Pn?j=n.DEPTH32F_STENCIL8:V===Yr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):V===null||V===xA||V===Fr?j=n.DEPTH_COMPONENT24:V===Pn?j=n.DEPTH_COMPONENT32F:V===Yr&&(j=n.DEPTH_COMPONENT16),j}function y(K,V){return E(K)===!0||K.isFramebufferTexture&&K.minFilter!==Be&&K.minFilter!==Mn?Math.log2(Math.max(V.width,V.height))+1:K.mipmaps!==void 0&&K.mipmaps.length>0?K.mipmaps.length:K.isCompressedTexture&&Array.isArray(K.image)?V.mipmaps.length:1}function I(K){const V=K.target;V.removeEventListener("dispose",I),g(V),V.isVideoTexture&&a.delete(V)}function R(K){const V=K.target;V.removeEventListener("dispose",R),T(V)}function g(K){const V=i.get(K);if(V.__webglInit===void 0)return;const j=K.source,Z=h.get(j);if(Z){const et=Z[V.__cacheKey];et.usedTimes--,et.usedTimes===0&&x(K),Object.keys(Z).length===0&&h.delete(j)}i.remove(K)}function x(K){const V=i.get(K);n.deleteTexture(V.__webglTexture);const j=K.source,Z=h.get(j);delete Z[V.__cacheKey],r.memory.textures--}function T(K){const V=i.get(K);if(K.depthTexture&&(K.depthTexture.dispose(),i.remove(K.depthTexture)),K.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(V.__webglFramebuffer[Z]))for(let et=0;et<V.__webglFramebuffer[Z].length;et++)n.deleteFramebuffer(V.__webglFramebuffer[Z][et]);else n.deleteFramebuffer(V.__webglFramebuffer[Z]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[Z])}else{if(Array.isArray(V.__webglFramebuffer))for(let Z=0;Z<V.__webglFramebuffer.length;Z++)n.deleteFramebuffer(V.__webglFramebuffer[Z]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let Z=0;Z<V.__webglColorRenderbuffer.length;Z++)V.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[Z]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}const j=K.textures;for(let Z=0,et=j.length;Z<et;Z++){const X=i.get(j[Z]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),i.remove(j[Z])}i.remove(K)}let M=0;function b(){M=0}function q(){const K=M;return K>=A.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+K+" texture units while this GPU supports only "+A.maxTextures),M+=1,K}function U(K){const V=[];return V.push(K.wrapS),V.push(K.wrapT),V.push(K.wrapR||0),V.push(K.magFilter),V.push(K.minFilter),V.push(K.anisotropy),V.push(K.internalFormat),V.push(K.format),V.push(K.type),V.push(K.generateMipmaps),V.push(K.premultiplyAlpha),V.push(K.flipY),V.push(K.unpackAlignment),V.push(K.colorSpace),V.join()}function W(K,V){const j=i.get(K);if(K.isVideoTexture&&Kt(K),K.isRenderTargetTexture===!1&&K.isExternalTexture!==!0&&K.version>0&&j.__version!==K.version){const Z=K.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{v(j,K,V);return}}else K.isExternalTexture&&(j.__webglTexture=K.sourceTexture?K.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+V)}function O(K,V){const j=i.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&j.__version!==K.version){v(j,K,V);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+V)}function Q(K,V){const j=i.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&j.__version!==K.version){v(j,K,V);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+V)}function w(K,V){const j=i.get(K);if(K.version>0&&j.__version!==K.version){z(j,K,V);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+V)}const L={[IA]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},D={[Be]:n.NEAREST,[K1]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},tt={[N1]:n.NEVER,[Y1]:n.ALWAYS,[P1]:n.LESS,[Xu]:n.LEQUAL,[L1]:n.EQUAL,[H1]:n.GEQUAL,[B1]:n.GREATER,[v1]:n.NOTEQUAL};function At(K,V){if(V.type===Pn&&t.has("OES_texture_float_linear")===!1&&(V.magFilter===Mn||V.magFilter===vl||V.magFilter===oa||V.magFilter===_i||V.minFilter===Mn||V.minFilter===vl||V.minFilter===oa||V.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(K,n.TEXTURE_WRAP_S,L[V.wrapS]),n.texParameteri(K,n.TEXTURE_WRAP_T,L[V.wrapT]),(K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY)&&n.texParameteri(K,n.TEXTURE_WRAP_R,L[V.wrapR]),n.texParameteri(K,n.TEXTURE_MAG_FILTER,D[V.magFilter]),n.texParameteri(K,n.TEXTURE_MIN_FILTER,D[V.minFilter]),V.compareFunction&&(n.texParameteri(K,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(K,n.TEXTURE_COMPARE_FUNC,tt[V.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===Be||V.minFilter!==oa&&V.minFilter!==_i||V.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||i.get(V).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(K,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,A.getMaxAnisotropy())),i.get(V).__currentAnisotropy=V.anisotropy}}}function ft(K,V){let j=!1;K.__webglInit===void 0&&(K.__webglInit=!0,V.addEventListener("dispose",I));const Z=V.source;let et=h.get(Z);et===void 0&&(et={},h.set(Z,et));const X=U(V);if(X!==K.__cacheKey){et[X]===void 0&&(et[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,j=!0),et[X].usedTimes++;const It=et[K.__cacheKey];It!==void 0&&(et[K.__cacheKey].usedTimes--,It.usedTimes===0&&x(V)),K.__cacheKey=X,K.__webglTexture=et[X].texture}return j}function dt(K,V,j){return Math.floor(Math.floor(K/j)/V)}function rt(K,V,j,Z){const X=K.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,j,Z,V.data);else{X.sort((Et,Mt)=>Et.start-Mt.start);let It=0;for(let Et=1;Et<X.length;Et++){const Mt=X[It],zt=X[Et],Pt=Mt.start+Mt.count,Rt=dt(zt.start,V.width,4),Ae=dt(Mt.start,V.width,4);zt.start<=Pt+1&&Rt===Ae&&dt(zt.start+zt.count-1,V.width,4)===Rt?Mt.count=Math.max(Mt.count,zt.start+zt.count-Mt.start):(++It,X[It]=zt)}X.length=It+1;const ot=n.getParameter(n.UNPACK_ROW_LENGTH),qt=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,V.width);for(let Et=0,Mt=X.length;Et<Mt;Et++){const zt=X[Et],Pt=Math.floor(zt.start/4),Rt=Math.ceil(zt.count/4),Ae=Pt%V.width,B=Math.floor(Pt/V.width),mt=Rt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Ae,B,mt,yt,j,Z,V.data)}K.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function v(K,V,j){let Z=n.TEXTURE_2D;(V.isDataArrayTexture||V.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),V.isData3DTexture&&(Z=n.TEXTURE_3D);const et=ft(K,V),X=V.source;e.bindTexture(Z,K.__webglTexture,n.TEXTURE0+j);const It=i.get(X);if(X.version!==It.__version||et===!0){e.activeTexture(n.TEXTURE0+j);const ot=ue.getPrimaries(ue.workingColorSpace),qt=V.colorSpace===RA?null:ue.getPrimaries(V.colorSpace),Nt=V.colorSpace===RA||ot===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,V.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,V.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Et=d(V.image,!1,A.maxTextureSize);Et=pe(V,Et);const Mt=s.convert(V.format,V.colorSpace),zt=s.convert(V.type);let Pt=m(V.internalFormat,Mt,zt,V.colorSpace,V.isVideoTexture);At(Z,V);let Rt;const Ae=V.mipmaps,B=V.isVideoTexture!==!0,mt=It.__version===void 0||et===!0,yt=X.dataReady,jt=y(V,Et);if(V.isDepthTexture)Pt=J(V.format===zr,V.type),mt&&(B?e.texStorage2D(n.TEXTURE_2D,1,Pt,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,Pt,Et.width,Et.height,0,Mt,zt,null));else if(V.isDataTexture)if(Ae.length>0){B&&mt&&e.texStorage2D(n.TEXTURE_2D,jt,Pt,Ae[0].width,Ae[0].height);for(let ht=0,st=Ae.length;ht<st;ht++)Rt=Ae[ht],B?yt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Mt,zt,Rt.data):e.texImage2D(n.TEXTURE_2D,ht,Pt,Rt.width,Rt.height,0,Mt,zt,Rt.data);V.generateMipmaps=!1}else B?(mt&&e.texStorage2D(n.TEXTURE_2D,jt,Pt,Et.width,Et.height),yt&&rt(V,Et,Mt,zt)):e.texImage2D(n.TEXTURE_2D,0,Pt,Et.width,Et.height,0,Mt,zt,Et.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){B&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,Pt,Ae[0].width,Ae[0].height,Et.depth);for(let ht=0,st=Ae.length;ht<st;ht++)if(Rt=Ae[ht],V.format!==pn)if(Mt!==null)if(B){if(yt)if(V.layerUpdates.size>0){const Zt=Hh(Rt.width,Rt.height,V.format,V.type);for(const ne of V.layerUpdates){const Me=Rt.data.subarray(ne*Zt/Rt.data.BYTES_PER_ELEMENT,(ne+1)*Zt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,ne,Rt.width,Rt.height,1,Mt,Me)}V.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Rt.width,Rt.height,Et.depth,Mt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,Pt,Rt.width,Rt.height,Et.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Rt.width,Rt.height,Et.depth,Mt,zt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,Pt,Rt.width,Rt.height,Et.depth,0,Mt,zt,Rt.data)}else{B&&mt&&e.texStorage2D(n.TEXTURE_2D,jt,Pt,Ae[0].width,Ae[0].height);for(let ht=0,st=Ae.length;ht<st;ht++)Rt=Ae[ht],V.format!==pn?Mt!==null?B?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Mt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,Pt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?yt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Mt,zt,Rt.data):e.texImage2D(n.TEXTURE_2D,ht,Pt,Rt.width,Rt.height,0,Mt,zt,Rt.data)}else if(V.isDataArrayTexture)if(B){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,Pt,Et.width,Et.height,Et.depth),yt)if(V.layerUpdates.size>0){const ht=Hh(Et.width,Et.height,V.format,V.type);for(const st of V.layerUpdates){const Zt=Et.data.subarray(st*ht/Et.data.BYTES_PER_ELEMENT,(st+1)*ht/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,Et.width,Et.height,1,Mt,zt,Zt)}V.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Mt,zt,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,Et.width,Et.height,Et.depth,0,Mt,zt,Et.data);else if(V.isData3DTexture)B?(mt&&e.texStorage3D(n.TEXTURE_3D,jt,Pt,Et.width,Et.height,Et.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Mt,zt,Et.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,Et.width,Et.height,Et.depth,0,Mt,zt,Et.data);else if(V.isFramebufferTexture){if(mt)if(B)e.texStorage2D(n.TEXTURE_2D,jt,Pt,Et.width,Et.height);else{let ht=Et.width,st=Et.height;for(let Zt=0;Zt<jt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,Pt,ht,st,0,Mt,zt,null),ht>>=1,st>>=1}}else if(Ae.length>0){if(B&&mt){const ht=ke(Ae[0]);e.texStorage2D(n.TEXTURE_2D,jt,Pt,ht.width,ht.height)}for(let ht=0,st=Ae.length;ht<st;ht++)Rt=Ae[ht],B?yt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Mt,zt,Rt):e.texImage2D(n.TEXTURE_2D,ht,Pt,Mt,zt,Rt);V.generateMipmaps=!1}else if(B){if(mt){const ht=ke(Et);e.texStorage2D(n.TEXTURE_2D,jt,Pt,ht.width,ht.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,zt,Et)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Mt,zt,Et);E(V)&&S(Z),It.__version=X.version,V.onUpdate&&V.onUpdate(V)}K.__version=V.version}function z(K,V,j){if(V.image.length!==6)return;const Z=ft(K,V),et=V.source;e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+j);const X=i.get(et);if(et.version!==X.__version||Z===!0){e.activeTexture(n.TEXTURE0+j);const It=ue.getPrimaries(ue.workingColorSpace),ot=V.colorSpace===RA?null:ue.getPrimaries(V.colorSpace),qt=V.colorSpace===RA||It===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,V.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,V.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);const Nt=V.isCompressedTexture||V.image[0].isCompressedTexture,Et=V.image[0]&&V.image[0].isDataTexture,Mt=[];for(let st=0;st<6;st++)!Nt&&!Et?Mt[st]=d(V.image[st],!0,A.maxCubemapSize):Mt[st]=Et?V.image[st].image:V.image[st],Mt[st]=pe(V,Mt[st]);const zt=Mt[0],Pt=s.convert(V.format,V.colorSpace),Rt=s.convert(V.type),Ae=m(V.internalFormat,Pt,Rt,V.colorSpace),B=V.isVideoTexture!==!0,mt=X.__version===void 0||Z===!0,yt=et.dataReady;let jt=y(V,zt);At(n.TEXTURE_CUBE_MAP,V);let ht;if(Nt){B&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Ae,zt.width,zt.height);for(let st=0;st<6;st++){ht=Mt[st].mipmaps;for(let Zt=0;Zt<ht.length;Zt++){const ne=ht[Zt];V.format!==pn?Pt!==null?B?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt,0,0,ne.width,ne.height,Pt,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt,Ae,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt,0,0,ne.width,ne.height,Pt,Rt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt,Ae,ne.width,ne.height,0,Pt,Rt,ne.data)}}}else{if(ht=V.mipmaps,B&&mt){ht.length>0&&jt++;const st=ke(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Ae,st.width,st.height)}for(let st=0;st<6;st++)if(Et){B?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Mt[st].width,Mt[st].height,Pt,Rt,Mt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ae,Mt[st].width,Mt[st].height,0,Pt,Rt,Mt[st].data);for(let Zt=0;Zt<ht.length;Zt++){const Me=ht[Zt].image[st].image;B?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt+1,0,0,Me.width,Me.height,Pt,Rt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt+1,Ae,Me.width,Me.height,0,Pt,Rt,Me.data)}}else{B?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Pt,Rt,Mt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ae,Pt,Rt,Mt[st]);for(let Zt=0;Zt<ht.length;Zt++){const ne=ht[Zt];B?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt+1,0,0,Pt,Rt,ne.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Zt+1,Ae,Pt,Rt,ne.image[st])}}}E(V)&&S(n.TEXTURE_CUBE_MAP),X.__version=et.version,V.onUpdate&&V.onUpdate(V)}K.__version=V.version}function ut(K,V,j,Z,et,X){const It=s.convert(j.format,j.colorSpace),ot=s.convert(j.type),qt=m(j.internalFormat,It,ot,j.colorSpace),Nt=i.get(V),Et=i.get(j);if(Et.__renderTarget=V,!Nt.__hasExternalTextures){const Mt=Math.max(1,V.width>>X),zt=Math.max(1,V.height>>X);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,X,qt,Mt,zt,V.depth,0,It,ot,null):e.texImage2D(et,X,qt,Mt,zt,0,It,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,K),Jt(V)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,et,Et.__webglTexture,0,Ht(V)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,et,Et.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(K,V,j){if(n.bindRenderbuffer(n.RENDERBUFFER,K),V.depthBuffer){const Z=V.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,X=J(V.stencilBuffer,et),It=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Ht(V);Jt(V)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,X,V.width,V.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,X,V.width,V.height):n.renderbufferStorage(n.RENDERBUFFER,X,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,K)}else{const Z=V.textures;for(let et=0;et<Z.length;et++){const X=Z[et],It=s.convert(X.format,X.colorSpace),ot=s.convert(X.type),qt=m(X.internalFormat,It,ot,X.colorSpace),Nt=Ht(V);j&&Jt(V)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,qt,V.width,V.height):Jt(V)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,qt,V.width,V.height):n.renderbufferStorage(n.RENDERBUFFER,qt,V.width,V.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function F(K,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,K),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(V.depthTexture);Z.__renderTarget=V,(!Z.__webglTexture||V.depthTexture.image.width!==V.width||V.depthTexture.image.height!==V.height)&&(V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0),W(V.depthTexture,0);const et=Z.__webglTexture,X=Ht(V);if(V.depthTexture.format===Dr)Jt(V)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(V.depthTexture.format===zr)Jt(V)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function lt(K){const V=i.get(K),j=K.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==K.depthTexture){const Z=K.depthTexture;if(V.__depthDisposeCallback&&V.__depthDisposeCallback(),Z){const et=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),V.__depthDisposeCallback=et}V.__boundDepthTexture=Z}if(K.depthTexture&&!V.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const Z=K.texture.mipmaps;Z&&Z.length>0?F(V.__webglFramebuffer[0],K):F(V.__webglFramebuffer,K)}else if(j){V.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer[Z]),V.__webglDepthbuffer[Z]===void 0)V.__webglDepthbuffer[Z]=n.createRenderbuffer(),bt(V.__webglDepthbuffer[Z],K,!1);else{const et=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=V.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}else{const Z=K.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=n.createRenderbuffer(),bt(V.__webglDepthbuffer,K,!1);else{const et=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=V.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(K,V,j){const Z=i.get(K);V!==void 0&&ut(Z.__webglFramebuffer,K,K.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&lt(K)}function G(K){const V=K.texture,j=i.get(K),Z=i.get(V);K.addEventListener("dispose",R);const et=K.textures,X=K.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=V.version,r.memory.textures++),X){j.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(V.mipmaps&&V.mipmaps.length>0){j.__webglFramebuffer[ot]=[];for(let qt=0;qt<V.mipmaps.length;qt++)j.__webglFramebuffer[ot][qt]=n.createFramebuffer()}else j.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(V.mipmaps&&V.mipmaps.length>0){j.__webglFramebuffer=[];for(let ot=0;ot<V.mipmaps.length;ot++)j.__webglFramebuffer[ot]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(It)for(let ot=0,qt=et.length;ot<qt;ot++){const Nt=i.get(et[ot]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),r.memory.textures++)}if(K.samples>0&&Jt(K)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){const qt=et[ot];j.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ot]);const Nt=s.convert(qt.format,qt.colorSpace),Et=s.convert(qt.type),Mt=m(qt.internalFormat,Nt,Et,qt.colorSpace,K.isXRRenderTarget===!0),zt=Ht(K);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Mt,K.width,K.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,j.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),K.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(j.__webglDepthRenderbuffer,K,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),At(n.TEXTURE_CUBE_MAP,V);for(let ot=0;ot<6;ot++)if(V.mipmaps&&V.mipmaps.length>0)for(let qt=0;qt<V.mipmaps.length;qt++)ut(j.__webglFramebuffer[ot][qt],K,V,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,qt);else ut(j.__webglFramebuffer[ot],K,V,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);E(V)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ot=0,qt=et.length;ot<qt;ot++){const Nt=et[ot],Et=i.get(Nt);let Mt=n.TEXTURE_2D;(K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(Mt=K.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Et.__webglTexture),At(Mt,Nt),ut(j.__webglFramebuffer,K,Nt,n.COLOR_ATTACHMENT0+ot,Mt,0),E(Nt)&&S(Mt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(ot=K.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),At(ot,V),V.mipmaps&&V.mipmaps.length>0)for(let qt=0;qt<V.mipmaps.length;qt++)ut(j.__webglFramebuffer[qt],K,V,n.COLOR_ATTACHMENT0,ot,qt);else ut(j.__webglFramebuffer,K,V,n.COLOR_ATTACHMENT0,ot,0);E(V)&&S(ot),e.unbindTexture()}K.depthBuffer&&lt(K)}function Vt(K){const V=K.textures;for(let j=0,Z=V.length;j<Z;j++){const et=V[j];if(E(et)){const X=f(K),It=i.get(et).__webglTexture;e.bindTexture(X,It),S(X),e.unbindTexture()}}}const Tt=[],pt=[];function ct(K){if(K.samples>0){if(Jt(K)===!1){const V=K.textures,j=K.width,Z=K.height;let et=n.COLOR_BUFFER_BIT;const X=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(K),ot=V.length>1;if(ot)for(let Nt=0;Nt<V.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const qt=K.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Nt=0;Nt<V.length;Nt++){if(K.resolveDepthBuffer&&(K.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),K.stencilBuffer&&K.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);const Et=i.get(V[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,j,Z,0,0,j,Z,et,n.NEAREST),c===!0&&(Tt.length=0,pt.length=0,Tt.push(n.COLOR_ATTACHMENT0+Nt),K.depthBuffer&&K.resolveDepthBuffer===!1&&(Tt.push(X),pt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Nt=0;Nt<V.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);const Et=i.get(V[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(K.depthBuffer&&K.resolveDepthBuffer===!1&&c){const V=K.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[V])}}}function Ht(K){return Math.min(A.maxSamples,K.samples)}function Jt(K){const V=i.get(K);return K.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function Kt(K){const V=r.render.frame;a.get(K)!==V&&(a.set(K,V),K.update())}function pe(K,V){const j=K.colorSpace,Z=K.format,et=K.type;return K.isCompressedTexture===!0||K.isVideoTexture===!0||j!==ns&&j!==RA&&(ue.getTransfer(j)===Je?(Z!==pn||et!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),V}function ke(K){return typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement?(p.width=K.naturalWidth||K.width,p.height=K.naturalHeight||K.height):typeof VideoFrame<"u"&&K instanceof VideoFrame?(p.width=K.displayWidth,p.height=K.displayHeight):(p.width=K.width,p.height=K.height),p}this.allocateTextureUnit=q,this.resetTextureUnits=b,this.setTexture2D=W,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=w,this.rebindTextures=Ut,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Jt}function kf(n,t){function e(i,A=RA){let s;const r=ue.getTransfer(A);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bu)return n.BYTE;if(i===vu)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===xA)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Gi)return n.HALF_FLOAT;if(i===Fu)return n.ALPHA;if(i===Du)return n.RGB;if(i===pn)return n.RGBA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===Xl)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===pa)if(r===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===sc||i===rc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===sc)return r===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===pc||i===uc||i===hc||i===Sc||i===dc||i===kc||i===Ec||i===mc||i===Jc||i===fc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===Ic||i===xc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===yc)return r===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rc||i===Tc||i===gc||i===Mc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Ef=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mf=`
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

}`;class Jf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new jh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ue({vertexShader:Ef,fragmentShader:mf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ff extends is{constructor(t,e){super();const i=this;let A=null,s=1,r=null,o="local-floor",c=1,p=null,a=null,l=null,h=null,u=null,k=null;const d=typeof XRWebGLBinding<"u",E=new Jf,S={},f=e.getContextAttributes();let m=null,J=null;const y=[],I=[],R=new Ot;let g=null;const x=new Hn;x.viewport=new de;const T=new Hn;T.viewport=new de;const M=[x,T],b=new J0;let q=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(v){let z=y[v];return z===void 0&&(z=new $c,y[v]=z),z.getTargetRaySpace()},this.getControllerGrip=function(v){let z=y[v];return z===void 0&&(z=new $c,y[v]=z),z.getGripSpace()},this.getHand=function(v){let z=y[v];return z===void 0&&(z=new $c,y[v]=z),z.getHandSpace()};function W(v){const z=I.indexOf(v.inputSource);if(z===-1)return;const ut=y[z];ut!==void 0&&(ut.update(v.inputSource,v.frame,p||r),ut.dispatchEvent({type:v.type,data:v.inputSource}))}function O(){A.removeEventListener("select",W),A.removeEventListener("selectstart",W),A.removeEventListener("selectend",W),A.removeEventListener("squeeze",W),A.removeEventListener("squeezestart",W),A.removeEventListener("squeezeend",W),A.removeEventListener("end",O),A.removeEventListener("inputsourceschange",Q);for(let v=0;v<y.length;v++){const z=I[v];z!==null&&(I[v]=null,y[v].disconnect(z))}q=null,U=null,E.reset();for(const v in S)delete S[v];t.setRenderTarget(m),u=null,h=null,l=null,A=null,J=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(v){s=v,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(v){o=v,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||r},this.setReferenceSpace=function(v){p=v},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return l===null&&d&&(l=new XRWebGLBinding(A,e)),l},this.getFrame=function(){return k},this.getSession=function(){return A},this.setSession=async function(v){if(A=v,A!==null){if(m=t.getRenderTarget(),A.addEventListener("select",W),A.addEventListener("selectstart",W),A.addEventListener("selectend",W),A.addEventListener("squeeze",W),A.addEventListener("squeezestart",W),A.addEventListener("squeezeend",W),A.addEventListener("end",O),A.addEventListener("inputsourceschange",Q),f.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(R),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,bt=null,F=null;f.depth&&(F=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=f.stencil?zr:Dr,bt=f.stencil?Fr:xA);const lt={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:s};l=this.getBinding(),h=l.createProjectionLayer(lt),A.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),J=new Ei(h.textureWidth,h.textureHeight,{format:pn,type:Wi,depthTexture:new ip(h.textureWidth,h.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ut={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(A,e,ut),A.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),J=new Ei(u.framebufferWidth,u.framebufferHeight,{format:pn,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}J.isXRRenderTarget=!0,this.setFoveation(c),p=null,r=await A.requestReferenceSpace(o),rt.setContext(A),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(A!==null)return A.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function Q(v){for(let z=0;z<v.removed.length;z++){const ut=v.removed[z],bt=I.indexOf(ut);bt>=0&&(I[bt]=null,y[bt].disconnect(ut))}for(let z=0;z<v.added.length;z++){const ut=v.added[z];let bt=I.indexOf(ut);if(bt===-1){for(let lt=0;lt<y.length;lt++)if(lt>=I.length){I.push(ut),bt=lt;break}else if(I[lt]===null){I[lt]=ut,bt=lt;break}if(bt===-1)break}const F=y[bt];F&&F.connect(ut)}}const w=new N,L=new N;function D(v,z,ut){w.setFromMatrixPosition(z.matrixWorld),L.setFromMatrixPosition(ut.matrixWorld);const bt=w.distanceTo(L),F=z.projectionMatrix.elements,lt=ut.projectionMatrix.elements,Ut=F[14]/(F[10]-1),G=F[14]/(F[10]+1),Vt=(F[9]+1)/F[5],Tt=(F[9]-1)/F[5],pt=(F[8]-1)/F[0],ct=(lt[8]+1)/lt[0],Ht=Ut*pt,Jt=Ut*ct,Kt=bt/(-pt+ct),pe=Kt*-pt;if(z.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.translateX(pe),v.translateZ(Kt),v.matrixWorld.compose(v.position,v.quaternion,v.scale),v.matrixWorldInverse.copy(v.matrixWorld).invert(),F[10]===-1)v.projectionMatrix.copy(z.projectionMatrix),v.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const ke=Ut+Kt,K=G+Kt,V=Ht-pe,j=Jt+(bt-pe),Z=Vt*G/K*ke,et=Tt*G/K*ke;v.projectionMatrix.makePerspective(V,j,Z,et,ke,K),v.projectionMatrixInverse.copy(v.projectionMatrix).invert()}}function tt(v,z){z===null?v.matrixWorld.copy(v.matrix):v.matrixWorld.multiplyMatrices(z.matrixWorld,v.matrix),v.matrixWorldInverse.copy(v.matrixWorld).invert()}this.updateCamera=function(v){if(A===null)return;let z=v.near,ut=v.far;E.texture!==null&&(E.depthNear>0&&(z=E.depthNear),E.depthFar>0&&(ut=E.depthFar)),b.near=T.near=x.near=z,b.far=T.far=x.far=ut,(q!==b.near||U!==b.far)&&(A.updateRenderState({depthNear:b.near,depthFar:b.far}),q=b.near,U=b.far),b.layers.mask=v.layers.mask|6,x.layers.mask=b.layers.mask&3,T.layers.mask=b.layers.mask&5;const bt=v.parent,F=b.cameras;tt(b,bt);for(let lt=0;lt<F.length;lt++)tt(F[lt],bt);F.length===2?D(b,x,T):b.projectionMatrix.copy(x.projectionMatrix),At(v,b,bt)};function At(v,z,ut){ut===null?v.matrix.copy(z.matrixWorld):(v.matrix.copy(ut.matrixWorld),v.matrix.invert(),v.matrix.multiply(z.matrixWorld)),v.matrix.decompose(v.position,v.quaternion,v.scale),v.updateMatrixWorld(!0),v.projectionMatrix.copy(z.projectionMatrix),v.projectionMatrixInverse.copy(z.projectionMatrixInverse),v.isPerspectiveCamera&&(v.fov=_r*2*Math.atan(1/v.projectionMatrix.elements[5]),v.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(v){c=v,h!==null&&(h.fixedFoveation=v),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=v)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(b)},this.getCameraTexture=function(v){return S[v]};let ft=null;function dt(v,z){if(a=z.getViewerPose(p||r),k=z,a!==null){const ut=a.views;u!==null&&(t.setRenderTargetFramebuffer(J,u.framebuffer),t.setRenderTarget(J));let bt=!1;ut.length!==b.cameras.length&&(b.cameras.length=0,bt=!0);for(let G=0;G<ut.length;G++){const Vt=ut[G];let Tt=null;if(u!==null)Tt=u.getViewport(Vt);else{const ct=l.getViewSubImage(h,Vt);Tt=ct.viewport,G===0&&(t.setRenderTargetTextures(J,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(J))}let pt=M[G];pt===void 0&&(pt=new Hn,pt.layers.enable(G),pt.viewport=new de,M[G]=pt),pt.matrix.fromArray(Vt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Vt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),G===0&&(b.matrix.copy(pt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),bt===!0&&b.cameras.push(pt)}const F=A.enabledFeatures;if(F&&F.includes("depth-sensing")&&A.depthUsage=="gpu-optimized"&&d){l=i.getBinding();const G=l.getDepthInformation(ut[0]);G&&G.isValid&&G.texture&&E.init(G,A.renderState)}if(F&&F.includes("camera-access")&&d){t.state.unbindTexture(),l=i.getBinding();for(let G=0;G<ut.length;G++){const Vt=ut[G].camera;if(Vt){let Tt=S[Vt];Tt||(Tt=new jh,S[Vt]=Tt);const pt=l.getCameraImage(Vt);Tt.sourceTexture=pt}}}}for(let ut=0;ut<y.length;ut++){const bt=I[ut],F=y[ut];bt!==null&&F!==void 0&&F.update(bt,z,p||r)}ft&&ft(v,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),k=null}const rt=new Yh;rt.setAnimationLoop(dt),this.setAnimationLoop=function(v){ft=v},this.dispose=function(){}}}const ds=new ti,yf=new te;function If(n,t){function e(E,S){E.matrixAutoUpdate===!0&&E.updateMatrix(),S.value.copy(E.matrix)}function i(E,S){S.color.getRGB(E.fogColor.value,Rh(n)),S.isFog?(E.fogNear.value=S.near,E.fogFar.value=S.far):S.isFogExp2&&(E.fogDensity.value=S.density)}function A(E,S,f,m,J){S.isMeshBasicMaterial||S.isMeshLambertMaterial?s(E,S):S.isMeshToonMaterial?(s(E,S),l(E,S)):S.isMeshPhongMaterial?(s(E,S),a(E,S)):S.isMeshStandardMaterial?(s(E,S),h(E,S),S.isMeshPhysicalMaterial&&u(E,S,J)):S.isMeshMatcapMaterial?(s(E,S),k(E,S)):S.isMeshDepthMaterial?s(E,S):S.isMeshDistanceMaterial?(s(E,S),d(E,S)):S.isMeshNormalMaterial?s(E,S):S.isLineBasicMaterial?(r(E,S),S.isLineDashedMaterial&&o(E,S)):S.isPointsMaterial?c(E,S,f,m):S.isSpriteMaterial?p(E,S):S.isShadowMaterial?(E.color.value.copy(S.color),E.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function s(E,S){E.opacity.value=S.opacity,S.color&&E.diffuse.value.copy(S.color),S.emissive&&E.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(E.map.value=S.map,e(S.map,E.mapTransform)),S.alphaMap&&(E.alphaMap.value=S.alphaMap,e(S.alphaMap,E.alphaMapTransform)),S.bumpMap&&(E.bumpMap.value=S.bumpMap,e(S.bumpMap,E.bumpMapTransform),E.bumpScale.value=S.bumpScale,S.side===Gn&&(E.bumpScale.value*=-1)),S.normalMap&&(E.normalMap.value=S.normalMap,e(S.normalMap,E.normalMapTransform),E.normalScale.value.copy(S.normalScale),S.side===Gn&&E.normalScale.value.negate()),S.displacementMap&&(E.displacementMap.value=S.displacementMap,e(S.displacementMap,E.displacementMapTransform),E.displacementScale.value=S.displacementScale,E.displacementBias.value=S.displacementBias),S.emissiveMap&&(E.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,E.emissiveMapTransform)),S.specularMap&&(E.specularMap.value=S.specularMap,e(S.specularMap,E.specularMapTransform)),S.alphaTest>0&&(E.alphaTest.value=S.alphaTest);const f=t.get(S),m=f.envMap,J=f.envMapRotation;m&&(E.envMap.value=m,ds.copy(J),ds.x*=-1,ds.y*=-1,ds.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),E.envMapRotation.value.setFromMatrix4(yf.makeRotationFromEuler(ds)),E.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=S.reflectivity,E.ior.value=S.ior,E.refractionRatio.value=S.refractionRatio),S.lightMap&&(E.lightMap.value=S.lightMap,E.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,E.lightMapTransform)),S.aoMap&&(E.aoMap.value=S.aoMap,E.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,E.aoMapTransform))}function r(E,S){E.diffuse.value.copy(S.color),E.opacity.value=S.opacity,S.map&&(E.map.value=S.map,e(S.map,E.mapTransform))}function o(E,S){E.dashSize.value=S.dashSize,E.totalSize.value=S.dashSize+S.gapSize,E.scale.value=S.scale}function c(E,S,f,m){E.diffuse.value.copy(S.color),E.opacity.value=S.opacity,E.size.value=S.size*f,E.scale.value=m*.5,S.map&&(E.map.value=S.map,e(S.map,E.uvTransform)),S.alphaMap&&(E.alphaMap.value=S.alphaMap,e(S.alphaMap,E.alphaMapTransform)),S.alphaTest>0&&(E.alphaTest.value=S.alphaTest)}function p(E,S){E.diffuse.value.copy(S.color),E.opacity.value=S.opacity,E.rotation.value=S.rotation,S.map&&(E.map.value=S.map,e(S.map,E.mapTransform)),S.alphaMap&&(E.alphaMap.value=S.alphaMap,e(S.alphaMap,E.alphaMapTransform)),S.alphaTest>0&&(E.alphaTest.value=S.alphaTest)}function a(E,S){E.specular.value.copy(S.specular),E.shininess.value=Math.max(S.shininess,1e-4)}function l(E,S){S.gradientMap&&(E.gradientMap.value=S.gradientMap)}function h(E,S){E.metalness.value=S.metalness,S.metalnessMap&&(E.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,E.metalnessMapTransform)),E.roughness.value=S.roughness,S.roughnessMap&&(E.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,E.roughnessMapTransform)),S.envMap&&(E.envMapIntensity.value=S.envMapIntensity)}function u(E,S,f){E.ior.value=S.ior,S.sheen>0&&(E.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),E.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(E.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,E.sheenColorMapTransform)),S.sheenRoughnessMap&&(E.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,E.sheenRoughnessMapTransform))),S.clearcoat>0&&(E.clearcoat.value=S.clearcoat,E.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(E.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,E.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(E.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Gn&&E.clearcoatNormalScale.value.negate())),S.dispersion>0&&(E.dispersion.value=S.dispersion),S.iridescence>0&&(E.iridescence.value=S.iridescence,E.iridescenceIOR.value=S.iridescenceIOR,E.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(E.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,E.iridescenceMapTransform)),S.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),S.transmission>0&&(E.transmission.value=S.transmission,E.transmissionSamplerMap.value=f.texture,E.transmissionSamplerSize.value.set(f.width,f.height),S.transmissionMap&&(E.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,E.transmissionMapTransform)),E.thickness.value=S.thickness,S.thicknessMap&&(E.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=S.attenuationDistance,E.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(E.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(E.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=S.specularIntensity,E.specularColor.value.copy(S.specularColor),S.specularColorMap&&(E.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,E.specularColorMapTransform)),S.specularIntensityMap&&(E.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,E.specularIntensityMapTransform))}function k(E,S){S.matcap&&(E.matcap.value=S.matcap)}function d(E,S){const f=t.get(S).light;E.referencePosition.value.setFromMatrixPosition(f.matrixWorld),E.nearDistance.value=f.shadow.camera.near,E.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:A}}function xf(n,t,e,i){let A={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(f,m){const J=m.program;i.uniformBlockBinding(f,J)}function p(f,m){let J=A[f.id];J===void 0&&(k(f),J=a(f),A[f.id]=J,f.addEventListener("dispose",E));const y=m.program;i.updateUBOMapping(f,y);const I=t.render.frame;s[f.id]!==I&&(h(f),s[f.id]=I)}function a(f){const m=l();f.__bindingPointIndex=m;const J=n.createBuffer(),y=f.__size,I=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,J),n.bufferData(n.UNIFORM_BUFFER,y,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,J),J}function l(){for(let f=0;f<o;f++)if(r.indexOf(f)===-1)return r.push(f),f;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(f){const m=A[f.id],J=f.uniforms,y=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let I=0,R=J.length;I<R;I++){const g=Array.isArray(J[I])?J[I]:[J[I]];for(let x=0,T=g.length;x<T;x++){const M=g[x];if(u(M,I,x,y)===!0){const b=M.__offset,q=Array.isArray(M.value)?M.value:[M.value];let U=0;for(let W=0;W<q.length;W++){const O=q[W],Q=d(O);typeof O=="number"||typeof O=="boolean"?(M.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,b+U,M.__data)):O.isMatrix3?(M.__data[0]=O.elements[0],M.__data[1]=O.elements[1],M.__data[2]=O.elements[2],M.__data[3]=0,M.__data[4]=O.elements[3],M.__data[5]=O.elements[4],M.__data[6]=O.elements[5],M.__data[7]=0,M.__data[8]=O.elements[6],M.__data[9]=O.elements[7],M.__data[10]=O.elements[8],M.__data[11]=0):(O.toArray(M.__data,U),U+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(f,m,J,y){const I=f.value,R=m+"_"+J;if(y[R]===void 0)return typeof I=="number"||typeof I=="boolean"?y[R]=I:y[R]=I.clone(),!0;{const g=y[R];if(typeof I=="number"||typeof I=="boolean"){if(g!==I)return y[R]=I,!0}else if(g.equals(I)===!1)return g.copy(I),!0}return!1}function k(f){const m=f.uniforms;let J=0;const y=16;for(let R=0,g=m.length;R<g;R++){const x=Array.isArray(m[R])?m[R]:[m[R]];for(let T=0,M=x.length;T<M;T++){const b=x[T],q=Array.isArray(b.value)?b.value:[b.value];for(let U=0,W=q.length;U<W;U++){const O=q[U],Q=d(O),w=J%y,L=w%Q.boundary,D=w+L;J+=L,D!==0&&y-D<Q.storage&&(J+=y-D),b.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=J,J+=Q.storage}}}const I=J%y;return I>0&&(J+=y-I),f.__size=J,f.__cache={},this}function d(f){const m={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(m.boundary=4,m.storage=4):f.isVector2?(m.boundary=8,m.storage=8):f.isVector3||f.isColor?(m.boundary=16,m.storage=12):f.isVector4?(m.boundary=16,m.storage=16):f.isMatrix3?(m.boundary=48,m.storage=48):f.isMatrix4?(m.boundary=64,m.storage=64):f.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",f),m}function E(f){const m=f.target;m.removeEventListener("dispose",E);const J=r.indexOf(m.__bindingPointIndex);r.splice(J,1),n.deleteBuffer(A[m.id]),delete A[m.id],delete s[m.id]}function S(){for(const f in A)n.deleteBuffer(A[f]);r=[],A={},s={}}return{bind:c,update:p,dispose:S}}class Rf{constructor(t={}){const{canvas:e=ck(),context:i=null,depth:A=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:p=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const k=new Uint32Array(4),d=new Int32Array(4);let E=null,S=null;const f=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yA,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const J=this;let y=!1;this._outputColorSpace=Ln;let I=0,R=0,g=null,x=-1,T=null;const M=new de,b=new de;let q=null;const U=new Qt(0);let W=0,O=e.width,Q=e.height,w=1,L=null,D=null;const tt=new de(0,0,O,Q),At=new de(0,0,O,Q);let ft=!1;const dt=new Ua;let rt=!1,v=!1;const z=new te,ut=new N,bt=new de,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Ut(){return g===null?w:1}let G=i;function Vt(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:A,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:p,powerPreference:a,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),G===null){const H="webgl2";if(G=Vt(H,C),G===null)throw Vt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Tt,pt,ct,Ht,Jt,Kt,pe,ke,K,V,j,Z,et,X,It,ot,qt,Nt,Et,Mt,zt,Pt,Rt,Ae;function B(){Tt=new jm(G),Tt.init(),Pt=new kf(G,Tt),pt=new gm(G,Tt,t,Pt),ct=new Sf(G,Tt),pt.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),Ht=new Km(G),Jt=new tf,Kt=new df(G,Tt,ct,Jt,pt,Pt,Ht),pe=new bm(J),ke=new Um(J),K=new I0(G),Rt=new Rm(G,K),V=new Wm(G,K,Ht,Rt),j=new Om(G,V,K,Ht),Et=new wm(G,pt,Kt),ot=new Mm(Jt),Z=new $J(J,pe,ke,Tt,pt,Rt,ot),et=new If(J,Jt),X=new nf,It=new lf(Tt),Nt=new xm(J,pe,ke,ct,j,u,c),qt=new uf(J,j,pt),Ae=new xf(G,Ht,pt,ct),Mt=new Tm(G,Tt,Ht),zt=new Gm(G,Tt,Ht),Ht.programs=Z.programs,J.capabilities=pt,J.extensions=Tt,J.properties=Jt,J.renderLists=X,J.shadowMap=qt,J.state=ct,J.info=Ht}B();const mt=new ff(J,G);this.xr=mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=Tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(C){C!==void 0&&(w=C,this.setSize(O,Q,!1))},this.getSize=function(C){return C.set(O,Q)},this.setSize=function(C,H,_=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,Q=H,e.width=Math.floor(C*w),e.height=Math.floor(H*w),_===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*w,Q*w).floor()},this.setDrawingBufferSize=function(C,H,_){O=C,Q=H,w=_,e.width=Math.floor(C*_),e.height=Math.floor(H*_),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(tt)},this.setViewport=function(C,H,_,$){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,H,_,$),ct.viewport(M.copy(tt).multiplyScalar(w).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,H,_,$){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,H,_,$),ct.scissor(b.copy(At).multiplyScalar(w).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){ct.setScissorTest(ft=C)},this.setOpaqueSort=function(C){L=C},this.setTransparentSort=function(C){D=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,_=!0){let $=0;if(C){let Y=!1;if(g!==null){const St=g.texture.format;Y=St===$l||St===_l||St===zl}if(Y){const St=g.texture.type,gt=St===Wi||St===xA||St===Yr||St===Fr||St===Yl||St===Fl,wt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Dt=wt.r,_t=wt.g,Bt=wt.b;gt?(k[0]=Dt,k[1]=_t,k[2]=Bt,k[3]=Ct,G.clearBufferuiv(G.COLOR,0,k)):(d[0]=Dt,d[1]=_t,d[2]=Bt,d[3]=Ct,G.clearBufferiv(G.COLOR,0,d))}else $|=G.COLOR_BUFFER_BIT}H&&($|=G.DEPTH_BUFFER_BIT),_&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Nt.dispose(),X.dispose(),It.dispose(),Jt.dispose(),pe.dispose(),ke.dispose(),j.dispose(),Rt.dispose(),Ae.dispose(),Z.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Di),mt.removeEventListener("sessionend",t1),Ws.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=Ht.autoReset,H=qt.enabled,_=qt.autoUpdate,$=qt.needsUpdate,Y=qt.type;B(),Ht.autoReset=C,qt.enabled=H,qt.autoUpdate=_,qt.needsUpdate=$,qt.type=Y}function ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){const H=C.target;H.removeEventListener("dispose",st),Zt(H)}function Zt(C){ne(C),Jt.remove(C)}function ne(C){const H=Jt.get(C).programs;H!==void 0&&(H.forEach(function(_){Z.releaseProgram(_)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,_,$,Y,St){H===null&&(H=F);const gt=Y.isMesh&&Y.matrixWorld.determinant()<0,wt=Q2(C,H,_,$,Y);ct.setMaterial($,gt);let Ct=_.index,Dt=1;if($.wireframe===!0){if(Ct=V.getWireframeAttribute(_),Ct===void 0)return;Dt=2}const _t=_.drawRange,Bt=_.attributes.position;let ae=_t.start*Dt,xe=(_t.start+_t.count)*Dt;St!==null&&(ae=Math.max(ae,St.start*Dt),xe=Math.min(xe,(St.start+St.count)*Dt)),Ct!==null?(ae=Math.max(ae,0),xe=Math.min(xe,Ct.count)):Bt!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,Bt.count));const Ne=xe-ae;if(Ne<0||Ne===1/0)return;Rt.setup(Y,$,wt,_,Ct);let Ce,ge=Mt;if(Ct!==null&&(Ce=K.get(Ct),ge=zt,ge.setIndex(Ce)),Y.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*Ut()),ge.setMode(G.LINES)):ge.setMode(G.TRIANGLES);else if(Y.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),ct.setLineWidth(Ft*Ut()),Y.isLineSegments?ge.setMode(G.LINES):Y.isLineLoop?ge.setMode(G.LINE_LOOP):ge.setMode(G.LINE_STRIP)}else Y.isPoints?ge.setMode(G.POINTS):Y.isSprite&&ge.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))ge.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ft=Y._multiDrawStarts,we=Y._multiDrawCounts,he=Y._multiDrawCount,_n=Ct?K.get(Ct).bytesPerElement:1,Hr=Jt.get($).currentProgram.getUniforms();for(let $n=0;$n<he;$n++)Hr.setValue(G,"_gl_DrawID",$n),ge.render(Ft[$n]/_n,we[$n])}else if(Y.isInstancedMesh)ge.renderInstances(ae,Ne,Y.count);else if(_.isInstancedBufferGeometry){const Ft=_._maxInstanceCount!==void 0?_._maxInstanceCount:1/0,we=Math.min(_.instanceCount,Ft);ge.renderInstances(ae,Ne,we)}else ge.render(ae,Ne)};function Me(C,H,_){C.transparent===!0&&C.side===Se&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,Cl(C,H,_),C.side=Xi,C.needsUpdate=!0,Cl(C,H,_),C.side=Se):Cl(C,H,_)}this.compile=function(C,H,_=null){_===null&&(_=C),S=It.get(_),S.init(H),m.push(S),_.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),C!==_&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights();const $=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const St=Y.material;if(St)if(Array.isArray(St))for(let gt=0;gt<St.length;gt++){const wt=St[gt];Me(wt,_,Y),$.add(wt)}else Me(St,_,Y),$.add(St)}),S=m.pop(),$},this.compileAsync=function(C,H,_=null){const $=this.compile(C,H,_);return new Promise(Y=>{function St(){if($.forEach(function(gt){Jt.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size===0){Y(C);return}setTimeout(St,10)}Tt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ee=null;function fA(C){Ee&&Ee(C)}function Di(){Ws.stop()}function t1(){Ws.start()}const Ws=new Yh;Ws.setAnimationLoop(fA),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(C){Ee=C,mt.setAnimationLoop(C),C===null?Ws.stop():Ws.start()},mt.addEventListener("sessionstart",Di),mt.addEventListener("sessionend",t1),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(J,C,H,g),S=It.get(C,m.length),S.init(H),m.push(S),z.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),dt.setFromProjectionMatrix(z,Ki,H.reversedDepth),v=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,v),E=X.get(C,f.length),E.init(),f.push(E),mt.enabled===!0&&mt.isPresenting===!0){const St=J.xr.getDepthSensingMesh();St!==null&&Ou(St,H,-1/0,J.sortObjects)}Ou(C,H,0,J.sortObjects),E.finish(),J.sortObjects===!0&&E.sort(L,D),lt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,lt&&Nt.addToRenderList(E,C),this.info.render.frame++,rt===!0&&ot.beginShadows();const _=S.state.shadowsArray;qt.render(_,C,H),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=E.opaque,Y=E.transmissive;if(S.setupLights(),H.isArrayCamera){const St=H.cameras;if(Y.length>0)for(let gt=0,wt=St.length;gt<wt;gt++){const Ct=St[gt];n1($,Y,C,Ct)}lt&&Nt.render(C);for(let gt=0,wt=St.length;gt<wt;gt++){const Ct=St[gt];e1(E,C,Ct,Ct.viewport)}}else Y.length>0&&n1($,Y,C,H),lt&&Nt.render(C),e1(E,C,H);g!==null&&R===0&&(Kt.updateMultisampleRenderTarget(g),Kt.updateRenderTargetMipmap(g)),C.isScene===!0&&C.onAfterRender(J,C,H),Rt.resetDefaultState(),x=-1,T=null,m.pop(),m.length>0?(S=m[m.length-1],rt===!0&&ot.setGlobalState(J.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?E=f[f.length-1]:E=null};function Ou(C,H,_,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)_=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||dt.intersectsSprite(C)){$&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(z);const gt=j.update(C),wt=C.material;wt.visible&&E.push(C,gt,wt,_,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||dt.intersectsObject(C))){const gt=j.update(C),wt=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),bt.copy(gt.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(z)),Array.isArray(wt)){const Ct=gt.groups;for(let Dt=0,_t=Ct.length;Dt<_t;Dt++){const Bt=Ct[Dt],ae=wt[Bt.materialIndex];ae&&ae.visible&&E.push(C,gt,ae,_,bt.z,Bt)}}else wt.visible&&E.push(C,gt,wt,_,bt.z,null)}}const St=C.children;for(let gt=0,wt=St.length;gt<wt;gt++)Ou(St[gt],H,_,$)}function e1(C,H,_,$){const Y=C.opaque,St=C.transmissive,gt=C.transparent;S.setupLightsView(_),rt===!0&&ot.setGlobalState(J.clippingPlanes,_),$&&ct.viewport(M.copy($)),Y.length>0&&Vl(Y,H,_),St.length>0&&Vl(St,H,_),gt.length>0&&Vl(gt,H,_),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function n1(C,H,_,$){if((_.isScene===!0?_.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[$.id]===void 0&&(S.state.transmissionRenderTarget[$.id]=new Ei(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?Gi:Wi,minFilter:_i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const St=S.state.transmissionRenderTarget[$.id],gt=$.viewport||M;St.setSize(gt.z*J.transmissionResolutionScale,gt.w*J.transmissionResolutionScale);const wt=J.getRenderTarget(),Ct=J.getActiveCubeFace(),Dt=J.getActiveMipmapLevel();J.setRenderTarget(St),J.getClearColor(U),W=J.getClearAlpha(),W<1&&J.setClearColor(16777215,.5),J.clear(),lt&&Nt.render(_);const _t=J.toneMapping;J.toneMapping=yA;const Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),rt===!0&&ot.setGlobalState(J.clippingPlanes,$),Vl(C,_,$),Kt.updateMultisampleRenderTarget(St),Kt.updateRenderTargetMipmap(St),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let xe=0,Ne=H.length;xe<Ne;xe++){const Ce=H[xe],ge=Ce.object,Ft=Ce.geometry,we=Ce.material,he=Ce.group;if(we.side===Se&&ge.layers.test($.layers)){const _n=we.side;we.side=Gn,we.needsUpdate=!0,i1(ge,_,$,Ft,we,he),we.side=_n,we.needsUpdate=!0,ae=!0}}ae===!0&&(Kt.updateMultisampleRenderTarget(St),Kt.updateRenderTargetMipmap(St))}J.setRenderTarget(wt,Ct,Dt),J.setClearColor(U,W),Bt!==void 0&&($.viewport=Bt),J.toneMapping=_t}function Vl(C,H,_){const $=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,St=C.length;Y<St;Y++){const gt=C[Y],wt=gt.object,Ct=gt.geometry,Dt=gt.group;let _t=gt.material;_t.allowOverride===!0&&$!==null&&(_t=$),wt.layers.test(_.layers)&&i1(wt,H,_,Ct,_t,Dt)}}function i1(C,H,_,$,Y,St){C.onBeforeRender(J,H,_,$,Y,St),C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(J,H,_,$,C,St),Y.transparent===!0&&Y.side===Se&&Y.forceSinglePass===!1?(Y.side=Gn,Y.needsUpdate=!0,J.renderBufferDirect(_,H,$,Y,C,St),Y.side=Xi,Y.needsUpdate=!0,J.renderBufferDirect(_,H,$,Y,C,St),Y.side=Se):J.renderBufferDirect(_,H,$,Y,C,St),C.onAfterRender(J,H,_,$,Y,St)}function Cl(C,H,_){H.isScene!==!0&&(H=F);const $=Jt.get(C),Y=S.state.lights,St=S.state.shadowsArray,gt=Y.state.version,wt=Z.getParameters(C,Y.state,St,H,_),Ct=Z.getProgramCacheKey(wt);let Dt=$.programs;$.environment=C.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(C.isMeshStandardMaterial?ke:pe).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Dt===void 0&&(C.addEventListener("dispose",st),Dt=new Map,$.programs=Dt);let _t=Dt.get(Ct);if(_t!==void 0){if($.currentProgram===_t&&$.lightsStateVersion===gt)return s1(C,wt),_t}else wt.uniforms=Z.getUniforms(C),C.onBeforeCompile(wt,J),_t=Z.acquireProgram(wt,Ct),Dt.set(Ct,_t),$.uniforms=wt.uniforms;const Bt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),s1(C,wt),$.needsLights=P2(C),$.lightsStateVersion=gt,$.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.lightProbe.value=Y.state.probe,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.directionalShadowMap.value=Y.state.directionalShadowMap,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotShadowMap.value=Y.state.spotShadowMap,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMap.value=Y.state.pointShadowMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=_t,$.uniformsList=null,_t}function A1(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Pa.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function s1(C,H){const _=Jt.get(C);_.outputColorSpace=H.outputColorSpace,_.batching=H.batching,_.batchingColor=H.batchingColor,_.instancing=H.instancing,_.instancingColor=H.instancingColor,_.instancingMorph=H.instancingMorph,_.skinning=H.skinning,_.morphTargets=H.morphTargets,_.morphNormals=H.morphNormals,_.morphColors=H.morphColors,_.morphTargetsCount=H.morphTargetsCount,_.numClippingPlanes=H.numClippingPlanes,_.numIntersection=H.numClipIntersection,_.vertexAlphas=H.vertexAlphas,_.vertexTangents=H.vertexTangents,_.toneMapping=H.toneMapping}function Q2(C,H,_,$,Y){H.isScene!==!0&&(H=F),Kt.resetTextureUnits();const St=H.fog,gt=$.isMeshStandardMaterial?H.environment:null,wt=g===null?J.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:ns,Ct=($.isMeshStandardMaterial?ke:pe).get($.envMap||gt),Dt=$.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,_t=!!_.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!_.morphAttributes.position,ae=!!_.morphAttributes.normal,xe=!!_.morphAttributes.color;let Ne=yA;$.toneMapped&&(g===null||g.isXRRenderTarget===!0)&&(Ne=J.toneMapping);const Ce=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,ge=Ce!==void 0?Ce.length:0,Ft=Jt.get($),we=S.state.lights;if(rt===!0&&(v===!0||C!==T)){const Wn=C===T&&$.id===x;ot.setState($,C,Wn)}let he=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==we.state.version||Ft.outputColorSpace!==wt||Y.isBatchedMesh&&Ft.batching===!1||!Y.isBatchedMesh&&Ft.batching===!0||Y.isBatchedMesh&&Ft.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ft.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ft.instancing===!1||!Y.isInstancedMesh&&Ft.instancing===!0||Y.isSkinnedMesh&&Ft.skinning===!1||!Y.isSkinnedMesh&&Ft.skinning===!0||Y.isInstancedMesh&&Ft.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ft.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ft.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ft.instancingMorph===!1&&Y.morphTexture!==null||Ft.envMap!==Ct||$.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==Dt||Ft.vertexTangents!==_t||Ft.morphTargets!==Bt||Ft.morphNormals!==ae||Ft.morphColors!==xe||Ft.toneMapping!==Ne||Ft.morphTargetsCount!==ge)&&(he=!0):(he=!0,Ft.__version=$.version);let _n=Ft.currentProgram;he===!0&&(_n=Cl($,H,Y));let Hr=!1,$n=!1,Aa=!1;const Oe=_n.getUniforms(),Si=Ft.uniforms;if(ct.useProgram(_n.program)&&(Hr=!0,$n=!0,Aa=!0),$.id!==x&&(x=$.id,$n=!0),Hr||T!==C){ct.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Oe.setValue(G,"projectionMatrix",C.projectionMatrix),Oe.setValue(G,"viewMatrix",C.matrixWorldInverse);const Nn=Oe.map.cameraPosition;Nn!==void 0&&Nn.setValue(G,ut.setFromMatrixPosition(C.matrixWorld)),pt.logarithmicDepthBuffer&&Oe.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Oe.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,$n=!0,Aa=!0)}if(Y.isSkinnedMesh){Oe.setOptional(G,Y,"bindMatrix"),Oe.setOptional(G,Y,"bindMatrixInverse");const Wn=Y.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Oe.setValue(G,"boneTexture",Wn.boneTexture,Kt))}Y.isBatchedMesh&&(Oe.setOptional(G,Y,"batchingTexture"),Oe.setValue(G,"batchingTexture",Y._matricesTexture,Kt),Oe.setOptional(G,Y,"batchingIdTexture"),Oe.setValue(G,"batchingIdTexture",Y._indirectTexture,Kt),Oe.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Oe.setValue(G,"batchingColorTexture",Y._colorsTexture,Kt));const di=_.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&Et.update(Y,_,_n),($n||Ft.receiveShadow!==Y.receiveShadow)&&(Ft.receiveShadow=Y.receiveShadow,Oe.setValue(G,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Si.envMap.value=Ct,Si.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Si.envMapIntensity.value=H.environmentIntensity),$n&&(Oe.setValue(G,"toneMappingExposure",J.toneMappingExposure),Ft.needsLights&&N2(Si,Aa),St&&$.fog===!0&&et.refreshFogUniforms(Si,St),et.refreshMaterialUniforms(Si,$,w,Q,S.state.transmissionRenderTarget[C.id]),Pa.upload(G,A1(Ft),Si,Kt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Pa.upload(G,A1(Ft),Si,Kt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Oe.setValue(G,"center",Y.center),Oe.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Oe.setValue(G,"normalMatrix",Y.normalMatrix),Oe.setValue(G,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Wn=$.uniformsGroups;for(let Nn=0,Zu=Wn.length;Nn<Zu;Nn++){const Gs=Wn[Nn];Ae.update(Gs,_n),Ae.bind(Gs,_n)}}return _n}function N2(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function P2(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(C,H,_){const $=Jt.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Jt.get(C.texture).__webglTexture=H,Jt.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:_,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const _=Jt.get(C);_.__webglFramebuffer=H,_.__useDefaultFramebuffer=H===void 0};const L2=G.createFramebuffer();this.setRenderTarget=function(C,H=0,_=0){g=C,I=H,R=_;let $=!0,Y=null,St=!1,gt=!1;if(C){const Ct=Jt.get(C);if(Ct.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(G.FRAMEBUFFER,null),$=!1;else if(Ct.__webglFramebuffer===void 0)Kt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)Kt.rebindTextures(C,Jt.get(C.texture).__webglTexture,Jt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Ct.__boundDepthTexture!==Bt){if(Bt!==null&&Jt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(C)}}const Dt=C.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(gt=!0);const _t=Jt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(_t[H])?Y=_t[H][_]:Y=_t[H],St=!0):C.samples>0&&Kt.useMultisampledRTT(C)===!1?Y=Jt.get(C).__webglMultisampledFramebuffer:Array.isArray(_t)?Y=_t[_]:Y=_t,M.copy(C.viewport),b.copy(C.scissor),q=C.scissorTest}else M.copy(tt).multiplyScalar(w).floor(),b.copy(At).multiplyScalar(w).floor(),q=ft;if(_!==0&&(Y=L2),ct.bindFramebuffer(G.FRAMEBUFFER,Y)&&$&&ct.drawBuffers(C,Y),ct.viewport(M),ct.scissor(b),ct.setScissorTest(q),St){const Ct=Jt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,_)}else if(gt){const Ct=H;for(let Dt=0;Dt<C.textures.length;Dt++){const _t=Jt.get(C.textures[Dt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Dt,_t.__webglTexture,_,Ct)}}else if(C!==null&&_!==0){const Ct=Jt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,_)}x=-1},this.readRenderTargetPixels=function(C,H,_,$,Y,St,gt,wt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&gt!==void 0&&(Ct=Ct[gt]),Ct){ct.bindFramebuffer(G.FRAMEBUFFER,Ct);try{const Dt=C.textures[wt],_t=Dt.format,Bt=Dt.type;if(!pt.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&_>=0&&_<=C.height-Y&&(C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+wt),G.readPixels(H,_,$,Y,Pt.convert(_t),Pt.convert(Bt),St))}finally{const Dt=g!==null?Jt.get(g).__webglFramebuffer:null;ct.bindFramebuffer(G.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,H,_,$,Y,St,gt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&gt!==void 0&&(Ct=Ct[gt]),Ct)if(H>=0&&H<=C.width-$&&_>=0&&_<=C.height-Y){ct.bindFramebuffer(G.FRAMEBUFFER,Ct);const Dt=C.textures[wt],_t=Dt.format,Bt=Dt.type;if(!pt.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ae),G.bufferData(G.PIXEL_PACK_BUFFER,St.byteLength,G.STREAM_READ),C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+wt),G.readPixels(H,_,$,Y,Pt.convert(_t),Pt.convert(Bt),0);const xe=g!==null?Jt.get(g).__webglFramebuffer:null;ct.bindFramebuffer(G.FRAMEBUFFER,xe);const Ne=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await pk(G,Ne,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ae),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,St),G.deleteBuffer(ae),G.deleteSync(Ne),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,_=0){const $=Math.pow(2,-_),Y=Math.floor(C.image.width*$),St=Math.floor(C.image.height*$),gt=H!==null?H.x:0,wt=H!==null?H.y:0;Kt.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,_,0,0,gt,wt,Y,St),ct.unbindTexture()};const B2=G.createFramebuffer(),v2=G.createFramebuffer();this.copyTextureToTexture=function(C,H,_=null,$=null,Y=0,St=null){St===null&&(Y!==0?(eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=Y,Y=0):St=0);let gt,wt,Ct,Dt,_t,Bt,ae,xe,Ne;const Ce=C.isCompressedTexture?C.mipmaps[St]:C.image;if(_!==null)gt=_.max.x-_.min.x,wt=_.max.y-_.min.y,Ct=_.isBox3?_.max.z-_.min.z:1,Dt=_.min.x,_t=_.min.y,Bt=_.isBox3?_.min.z:0;else{const di=Math.pow(2,-Y);gt=Math.floor(Ce.width*di),wt=Math.floor(Ce.height*di),C.isDataArrayTexture?Ct=Ce.depth:C.isData3DTexture?Ct=Math.floor(Ce.depth*di):Ct=1,Dt=0,_t=0,Bt=0}$!==null?(ae=$.x,xe=$.y,Ne=$.z):(ae=0,xe=0,Ne=0);const ge=Pt.convert(H.format),Ft=Pt.convert(H.type);let we;H.isData3DTexture?(Kt.setTexture3D(H,0),we=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Kt.setTexture2DArray(H,0),we=G.TEXTURE_2D_ARRAY):(Kt.setTexture2D(H,0),we=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const he=G.getParameter(G.UNPACK_ROW_LENGTH),_n=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Hr=G.getParameter(G.UNPACK_SKIP_PIXELS),$n=G.getParameter(G.UNPACK_SKIP_ROWS),Aa=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ce.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Dt),G.pixelStorei(G.UNPACK_SKIP_ROWS,_t),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Bt);const Oe=C.isDataArrayTexture||C.isData3DTexture,Si=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const di=Jt.get(C),Wn=Jt.get(H),Nn=Jt.get(di.__renderTarget),Zu=Jt.get(Wn.__renderTarget);ct.bindFramebuffer(G.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zu.__webglFramebuffer);for(let Gs=0;Gs<Ct;Gs++)Oe&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.get(C).__webglTexture,Y,Bt+Gs),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.get(H).__webglTexture,St,Ne+Gs)),G.blitFramebuffer(Dt,_t,gt,wt,ae,xe,gt,wt,G.DEPTH_BUFFER_BIT,G.NEAREST);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||Jt.has(C)){const di=Jt.get(C),Wn=Jt.get(H);ct.bindFramebuffer(G.READ_FRAMEBUFFER,B2),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,v2);for(let Nn=0;Nn<Ct;Nn++)Oe?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,di.__webglTexture,Y,Bt+Nn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,di.__webglTexture,Y),Si?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wn.__webglTexture,St,Ne+Nn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Wn.__webglTexture,St),Y!==0?G.blitFramebuffer(Dt,_t,gt,wt,ae,xe,gt,wt,G.COLOR_BUFFER_BIT,G.NEAREST):Si?G.copyTexSubImage3D(we,St,ae,xe,Ne+Nn,Dt,_t,gt,wt):G.copyTexSubImage2D(we,St,ae,xe,Dt,_t,gt,wt);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Si?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(we,St,ae,xe,Ne,gt,wt,Ct,ge,Ft,Ce.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(we,St,ae,xe,Ne,gt,wt,Ct,ge,Ce.data):G.texSubImage3D(we,St,ae,xe,Ne,gt,wt,Ct,ge,Ft,Ce):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,St,ae,xe,gt,wt,ge,Ft,Ce.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,St,ae,xe,Ce.width,Ce.height,ge,Ce.data):G.texSubImage2D(G.TEXTURE_2D,St,ae,xe,gt,wt,ge,Ft,Ce);G.pixelStorei(G.UNPACK_ROW_LENGTH,he),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_n),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Hr),G.pixelStorei(G.UNPACK_SKIP_ROWS,$n),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Aa),St===0&&H.generateMipmaps&&G.generateMipmap(we),ct.unbindTexture()},this.initRenderTarget=function(C){Jt.get(C).__webglFramebuffer===void 0&&Kt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Kt.setTextureCube(C,0):C.isData3DTexture?Kt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Kt.setTexture2DArray(C,0):Kt.setTexture2D(C,0),ct.unbindTexture()},this.resetState=function(){I=0,R=0,g=null,ct.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Tf="./views/place-1.d8cd774d6909.jpg",gf="./views/place-2.ef961cf1d8fe.jpg",Mf="./views/place-3.24dfb2d07fff.jpg",bf="./views/place-4.99ecb1358d20.jpg",qf="./views/place-5.5a373b674dea.jpg",Vf="./views/place-6.ea61517a5ec9.jpg",Cf="./views/place-7.0cf415aee695.jpg",Uf="./views/place-8.fefe272ec6f8.jpg",jf="./views/place-9.b769b34d23f6.jpg",Wf="./views/place-10.83116f172d28.jpg",Gf="./views/place-11.28f632fb7ac4.jpg",Kf="./views/place-12.1e0e1476792c.jpg",wf="./views/place-13.61bd06b30133.jpg",Of="./views/place-14.716a5cb08205.jpg",Zf="./views/place-15.1f2b89d41b65.jpg",Qf="./views/place-16.ad4d524f40c3.jpg",Nf="./views/place-17.8c35830300c8.jpg",Pf="./views/place-18.8b13d9b6da51.jpg",Lf="./views/place-19.ffa284f77f07.jpg",Bf="./views/place-20.f62bf829bb31.jpg",vf="./views/place-21.2ebd828fac03.jpg",Hf="./views/place-22.c02525062a00.jpg",Yf="./views/place-23.58b4da0a22a2.jpg",Ff="./views/place-24.46664ed27f75.jpg",Df="./views/place-25.4642fd1f2bc4.jpg",zf="./views/place-26.3a0fae0a49ca.jpg",Xf="./views/place-27.84871b6319f5.jpg",_f="./views/place-28.50805b37d224.jpg",$f="./views/place-29.25eabacf3cf2.jpg",ty="./views/place-30.73dadcb04623.jpg",ey="./views/place-31.cf90e8f8ccfe.jpg",ny="./views/place-32.2544779a1e22.jpg",IS={type:"change"},Tp={type:"start"},xS={type:"end"},Ba=new Nc,RS=new rA,iy=Math.cos(70*De.DEG2RAD),tn=new N,Kn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gp=1e-6;class Ay extends f0{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ks.ROTATE,MIDDLE:Ks.DOLLY,RIGHT:Ks.PAN},this.touches={ONE:ws.ROTATE,TWO:ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ve,this._lastTargetPosition=new N,this._quat=new ve().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vh,this._sphericalDelta=new vh,this._scale=1,this._panOffset=new N,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new N,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ry.bind(this),this._onPointerDown=sy.bind(this),this._onPointerUp=oy.bind(this),this._onContextMenu=Sy.bind(this),this._onMouseWheel=cy.bind(this),this._onKeyDown=py.bind(this),this._onTouchStart=uy.bind(this),this._onTouchMove=hy.bind(this),this._onMouseDown=ay.bind(this),this._onMouseMove=ly.bind(this),this._interceptControlDown=dy.bind(this),this._interceptControlUp=ky.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(IS),this.update(),this.state=Ie.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,A=this.maxAzimuthAngle;isFinite(i)&&isFinite(A)&&(i<-Math.PI?i+=Kn:i>Math.PI&&(i-=Kn),A<-Math.PI?A+=Kn:A>Math.PI&&(A-=Kn),i<=A?this._spherical.theta=Math.max(i,Math.min(A,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+A)/2?Math.max(i,this._spherical.theta):Math.min(A,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=tn.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const p=new N(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(o),this.object.updateMatrixWorld(),r=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<iy?this.object.lookAt(this.target):(RS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane(RS,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>gp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gp||this._lastTargetPosition.distanceToSquared(this.target)>gp?(this.dispatchEvent(IS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Kn/60*this.autoRotateSpeed*t:Kn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const A=this.object.position;tn.copy(A).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),A=t-i.left,s=e-i.top,r=i.width,o=i.height;this._mouse.x=A/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._rotateStart.set(i,A)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._panStart.set(i,A)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,A=t.pageY-e.y,s=Math.sqrt(i*i+A*A);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),A=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(A,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),A=.5*(t.pageY+e.y);this._panEnd.set(i,A)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,A=t.pageY-e.y,s=Math.sqrt(i*i+A*A);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function sy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ry(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function oy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xS),this.state=Ie.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ay(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ie.DOLLY;break;case Ks.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}break;case Ks.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Tp)}function ly(n){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function cy(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(n.preventDefault(),this.dispatchEvent(Tp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(xS))}function py(n){this.enabled!==!1&&this._handleKeyDown(n)}function uy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ie.TOUCH_ROTATE;break;case ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ie.TOUCH_DOLLY_PAN;break;case ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Tp)}function hy(n){switch(this._trackPointer(n),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ie.NONE}}function Sy(n){this.enabled!==!1&&n.preventDefault()}function dy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ky(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ey="./media/Above-the-cloud-sea.8e042c8a0387.m4a",Mp=3,pr=n=>n*Mp,WA=n=>n/Mp,yn=WA(1.74),ks=WA(9.81),TS=WA(2.26),oA=Mp,my=.184,gS=`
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
    `)}}const nt=Math.PI*2,{sin:Wt,cos:Yt,sqrt:Jy,hypot:aA,abs:Sn,max:GA,min:dn}=Math,ur=(n,t=0,e=1)=>dn(e,GA(t,n)),Vn=(n,t,e)=>n+(t-n)*e;function ce(n){let t=n>>>0;return(e=0,i=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,e+(i-e)*(t/4294967296))}const Ye=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],ni=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],en=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],lA=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],nn=n=>en(n,1/(aA(n[0],n[1],n[2])||1)),vt=(n,t,e,i,A)=>[n+e*Wt(i),A,t+e*Yt(i)];function Lt(n,t,e=0){const i=Wt(e),A=Yt(e);return(s,r,o)=>[n+A*s+i*o,r,t-i*s+A*o]}const Xt=(n,t)=>typeof n=="number"?n*t:en(n,t),Re=n=>new Qt(n).toArray(),bS=[0,1,0],fy=[0,-1,0],va=157286;class qS{constructor(t,e,i,A){this.parent=t,this.material=e,this.wash=null,this.cast=i,this.receive=A,this.v=this.i=0,this.data=new Float32Array(va*11),this.index=new Uint32Array(va*2)}flush(){if(!this.v)return;const t=new fe,e=new Kk(this.data.slice(0,this.v*11),11);for(const[A,s,r]of[["position",3,0],["normal",3,3],["uv",2,6],["color",3,8]])t.setAttribute(A,new tp(e,s,r));t.setIndex(new Xe(this.index.slice(0,this.i),1)),t.computeBoundingSphere();const i=new ye(t,this.material);i.castShadow=this.cast,i.receiveShadow=this.receive,i.name=this.material.name,this.parent.add(i),this.v=this.i=0}put(t,e,i,A,s){const r=this.v++*11,o=this.data;o[r]=t[0],o[r+1]=t[1],o[r+2]=t[2],o[r+3]=e[0],o[r+4]=e[1],o[r+5]=e[2],o[r+6]=i,o[r+7]=A,typeof s=="number"?o[r+8]=o[r+9]=o[r+10]=s:(o[r+8]=s[0],o[r+9]=s[1],o[r+10]=s[2]),this.wash&&(o[r+8]*=this.wash[0],o[r+9]*=this.wash[1],o[r+10]*=this.wash[2])}face(t,e,i,A,s=1,r=null,o=null,c=null){this.v+4>va&&this.flush();const p=o?o[0]:nn(lA(ni(e,t),ni(A,t)));if(!r){const u=Sn(p[1])>.68,k=u||Sn(p[0])<Sn(p[2])?0:2,d=u?2:1;r=[t[k],t[d],e[k],e[d],i[k],i[d],A[k],A[d]]}const a=this.v,l=this.i,h=this.index;this.put(t,p,r[0],r[1],c?c[0]:s),this.put(e,o?o[1]:p,r[2],r[3],c?c[1]:s),this.put(i,o?o[2]:p,r[4],r[5],c?c[2]:s),this.put(A,o?o[3]:p,r[6],r[7],c?c[3]:s),h[l]=a,h[l+1]=a+1,h[l+2]=a+2,h[l+3]=a,h[l+4]=a+2,h[l+5]=a+3,this.i+=6}tri(t,e,i,A=1,s=null,r=null,o=null){this.v+3>va&&this.flush();const c=s?s[0]:nn(lA(ni(e,t),ni(i,t)));o||(o=[t[0],t[2],e[0],e[2],i[0],i[2]]);const p=this.v;this.put(t,c,o[0],o[1],r?r[0]:A),this.put(e,s?s[1]:c,o[2],o[3],r?r[1]:A),this.put(i,s?s[2]:c,o[4],o[5],r?r[2]:A),this.index[this.i++]=p,this.index[this.i++]=p+1,this.index[this.i++]=p+2}}function P(n,t,e,i,A,s,r,o,c=1,p=1,a=0,l=1){const h=e-s/2,u=e+s/2,k=A-o/2,d=A+o/2,E=e-s*p/2,S=e+s*p/2,f=A-o*l/2+a,m=A+o*l/2+a,J=t(h,i,d),y=t(u,i,d),I=t(u,i,k),R=t(h,i,k),g=t(E,i+r,m),x=t(S,i+r,m),T=t(S,i+r,f),M=t(E,i+r,f);n.face(J,y,x,g,c),n.face(y,I,T,x,c),n.face(I,R,M,T,c),n.face(R,J,g,M,c),n.face(g,x,T,M,Xt(c,1.035)),n.face(R,I,y,J,Xt(c,.74))}function it(n,t,e,i,A,s=1,r=0,o=nt,c=!0){let p=i[0][0];for(let a=1;a<i.length;a++){const[l,h,u=1]=i[a-1],[k,d,E=1]=i[a],S=d-h,f=k-l,m=aA(f,S);if(m<1e-6)continue;const J=f/m,y=-S/m,I=(h+d)/2,R=Xt(s,u),g=Xt(s,E),x=R===g?null:[R,R,g,g];for(let T=0;T<A;T++){const M=Vn(r,o,T/A),b=Vn(r,o,(T+1)/A),q=[Wt(M)*J,y,Yt(M)*J],U=[Wt(b)*J,y,Yt(b)*J];if(d<1e-4||h<1e-4)d<1e-4?n.tri(vt(t,e,h,M,l),vt(t,e,h,b,l),[t,k,e],R,[q,U,bS]):n.tri([t,l,e],vt(t,e,d,b,k),vt(t,e,d,M,k),g,[fy,U,q]);else{const W=M*I,O=b*I;n.face(vt(t,e,h,M,l),vt(t,e,h,b,l),vt(t,e,d,b,k),vt(t,e,d,M,k),R,[W,p,O,p,O,p+m,W,p+m],c?[q,U,U,q]:null,x)}}p+=m}}function at(n,t,e,i,A=i,s=1,r=5){const o=nn(ni(e,t)),c=Sn(o[1])>.997?[1,0,0]:bS,p=nn(lA(c,o)),a=lA(p,o),l=aA(...ni(e,t)),h=k=>Ye(en(p,Wt(k)),en(a,Yt(k)));let u=h(0);for(let k=1;k<=r;k++){const d=h(nt*k/r);n.face(Ye(t,en(u,i)),Ye(t,en(d,i)),Ye(e,en(d,A)),Ye(e,en(u,A)),s,[0,0,i,0,i,l,0,l],[u,d,d,u]),u=d}}function cA(n,t,e,i,A=1,s=0){const r=(o,c,p)=>{const a=c.map(([l,h])=>[e+l*A,h*A]);it(o,t,i,a,6,p,s,nt+s,!1)};r(n.brass,[[0,.082],[.057,.158],[.096,.211],[.136,.198]],.916),r(n.lamp,[[.128,.179],[.546,.238]],1),r(n.iron,[[.536,.232],[.569,.296],[.604,.288]],1.097),r(n.copper,[[.599,.294],[.697,.128],[.754,.058]],1.026),r(n.brass,[[.732,.06],[.782,.092],[.845,0]],1.049);for(let o=0;o<6;o++){const c=s+nt*o/6,p=(a,l)=>vt(t,i,a*A,c,e+l*A);at(n.iron,p(.193,.086),p(.249,.563),.017*A,.018*A,1,4),at(n.brass,p(.295,.601),p(.068,.748),.011*A,.01*A,.942,4)}}function yy(){const t=ce(247196),e=new Uint8Array(256*256*4),i=[4,8,16,32,64,128,256].map(s=>{const r=Float32Array.from({length:s*s},()=>t(-1,1)),o=(c,p)=>r[c%s+p%s*s];return(c,p)=>{const a=c*s/256,l=p*s/256,h=a|0,u=l|0;let k=a-h,d=l-u;return k=k*k*(3-2*k),d=d*d*(3-2*d),Vn(Vn(o(h,u),o(h+1,u),k),Vn(o(h,u+1),o(h+1,u+1),k),d)}});for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(r+s*256)*4;let c=0,p=0;for(let a=0;a<i.length;a++){const l=i[a](r,s);c+=l*Math.pow(.68,a),p+=l*Math.pow(.82,6-a)}e[o]=255*ur(.5+.32*c),e[o+1]=255*ur(.5+.26*p),e[o+2]=Math.floor(255*t()),e[o+3]=255}const A=new ls(e,256,256);return A.minFilter=_i,A.magFilter=Mn,A.generateMipmaps=!0,A.wrapS=A.wrapT=IA,A.needsUpdate=!0,A}function Iy(){const t=ce(783429),e=new Uint8Array(384*384*4),i=new Uint8Array(384*384*4);for(let s=0;s<895;s++){const r=t(0,384),o=t(0,384),c=t(0,nt),p=Wt(c),a=Yt(c),l=t(.021,.046)*384,h=l*t(.317,.681),u=t(.457,1),k=t(.868,1.078),d=t(-.521,.541),E=t(-.386,.455);for(let S=Math.floor(o-l);S<o+l;S++)for(let f=Math.floor(r-l);f<r+l;f++){const m=f-r,J=S-o,y=(m*p+J*a)/l,I=(m*a-J*p)/h;if(Math.abs(y)**1.62+I*I>1)continue;const g=((f+384)%384+384*((S+384)%384))*4,x=ur(u*(.871+y*.15+(I>0?.102:0)+(Sn(I)<.073?.12:0)));e[g]=255*ur(x*k),e[g+1]=255*x,e[g+2]=255*x*.913,e[g+3]=255;const T=d+(I>0?.263:-.263),M=E-.16*y,b=T*a+M*p,q=-T*p+M*a;i[g]=127.5*(1+b),i[g+1]=127.5*(1+q),i[g+2]=127.5*(1+Jy(GA(.001,1-b*b-q*q))),i[g+3]=255}}const A=s=>{const r=new ls(s,384,384);return r.wrapS=r.wrapT=IA,r.magFilter=Mn,r.minFilter=_i,r.generateMipmaps=!0,r.needsUpdate=!0,r};return{map:A(e),normalMap:A(i)}}async function xy(n,t){const{tex:e,time:i}=n,[A,s,r,o,c,p]=await Promise.all([e("ivory",.303,.303),e("moss",.37,.37),e("stone",.31,.31),e("floor",.48,.48),e("grass",.32,.32),e("bark",.8,.8)]);n.mossFiber=s.map;const a=n.dustPattern=yy();function l(d,E,S="",f=!0,m=!0){const J=new jA({name:d,vertexColors:!0,...E});return S==="leadglass"?MS(J):S&&S!=="leaf"&&S!=="crown"?(J.onBeforeCompile=y=>{y.uniforms.stainMap={value:a},y.vertexShader=`varying vec3 vPriory;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPriory=position;`);const I=`
          vec2 wall = vec2(vPriory.x * .89 + vPriory.z * .31, vPriory.y);
          vec2 side = vec2(vPriory.z * .93 - vPriory.x * .35, vPriory.y);
          float rain = texture2D(stainMap, wall * vec2(.227,.023)).r
                     * texture2D(stainMap, side * vec2(.3,.010)).r;
          float grains = texture2D(stainMap, wall * .73 + side*.38).g;
          float grime = texture2D(stainMap, vPriory.xz * .112 + vPriory.y * vec2(.05,.028)).r;
        `,R=S==="jadeStone"?`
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
        `;y.fragmentShader=`uniform sampler2D stainMap;
varying vec3 vPriory;
`+y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+I+R)},J.customProgramCacheKey=()=>"upper-city-v2-"+S):(S==="leaf"||S==="crown")&&(J.onBeforeCompile=y=>{y.uniforms.tBreeze=i,y.vertexShader=`uniform float tBreeze;
`+y.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float w = sin(position.z*1.47 + position.x*.37 + tBreeze*1.51);
          transformed.xz += vec2(.032,.016) * sin(position.y*1.73+position.z*.42+tBreeze*2.32+w) * min(position.y,.93);
        `),S==="leaf"&&(y.fragmentShader=y.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            diffuseColor.rgb *= .723 + .487 * vPrioryLeaf;
          `),y.vertexShader=`varying float vPrioryLeaf;
`+y.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vPrioryLeaf=uv.y;`),y.fragmentShader=`varying float vPrioryLeaf;
`+y.fragmentShader)},J.customProgramCacheKey=()=>"upper-city-"+S),new qS(t,J,f,m)}const h=(d,E,S)=>new Qt().setRGB(d,E,S),u={gold:l("Worn gold leaf / burnished edge",{color:16775132,roughness:.293,metalness:.637,envMapIntensity:1.21,emissive:7947014,emissiveIntensity:.33,side:Se},"leafGold"),relic:l("Fractured limestone / incised dial",{...r,normalScale:new Ot(.77,.77),color:h(1.74,1.839,1.804),side:Se,roughness:.96},"ground"),enamel:l("Night jade / cloisonné",{color:2638918,metalness:.247,roughness:.472,side:Se},"jadeStone"),aether:l("Sunstone / inlaid pearl",{color:16772533,emissive:16767118,emissiveIntensity:.71,metalness:.26,roughness:.29,side:Se},"",!1),prism:l("Aquamarine / sacred crystal",{color:9883344,emissive:7587529,emissiveIntensity:.436,roughness:.143,metalness:.42,envMapIntensity:1.56,side:Se},"",!1),linen:l("Dyed flax / banners",{side:Se,roughness:.93}),oak:l("Seasoned oak / joinery",{...p,color:h(1.84,1.58,1.3),roughness:.85}),shell:l("Ashlar / high hall",{...A,normalScale:new Ot(.73,.73),color:h(1.63,1.66,1.94)},"walls"),trim:l("Dressed limestone / reveals",{...A,color:h(1.49,1.46,1.71),normalScale:new Ot(.43,.43)},"walls"),terrace:l("Foundation / paving",{...o,color:h(1.76,2.05,2.19)},"ground"),dark:l("Plinths / shaded courses",{...r,color:h(1.95,2.13,2.41)},"walls"),moss:l("Lichen / coping",{...s,color:h(1.04,1.35,.69)},"ground"),bed:l("Herb garden / cover",{...c,color:h(.49,.77,.42)},"ground",!1),birch:l("Silver birch / papery bark",{...p,normalScale:new Ot(.51,.38),roughness:.95}),rootwood:l("Ancient roots / wet heartwood",{...p,color:h(.736,.693,.554),roughness:.938}),bark:l("Bentwood and bark",{...p,color:h(1.1,1.1,.85)}),copper:l("Oxidised metal / domes",{color:12632756,roughness:.578,metalness:.39},"copper"),brass:l("Cast bronze / gilded edges",{color:10323814,side:Se,roughness:.68,metalness:.46},"oldbrass"),iron:l("Lead / wrought fittings",{color:3747363,roughness:.5,metalness:.48}),glass:l("Leaded rose glass",{roughness:.39,side:Se,metalness:.036,envMapIntensity:.28},"leadglass",!1),lamp:l("Amber lanterns",{color:16764272,emissive:16755019,emissiveIntensity:1.26,roughness:.188},"",!1),crown:l("Interior leaf clusters",{side:Se,roughness:.843,alphaTest:.503,...Iy()},"crown"),foliage:l("Hanging ivy / grove",{side:Se,roughness:.84},"leaf"),grass:l("Grass / wildflowers",{side:Se,roughness:.85},"leaf",!1)};u.rootwood.material.onBeforeCompile=d=>{d.uniforms.colony={value:a},d.uniforms.poolMoss={value:s.map},d.vertexShader=`varying vec2 rootUv;
`+d.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 rootUv=uv;`),d.fragmentShader=`varying vec2 rootUv;uniform sampler2D colony,poolMoss;
`+d.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float ridge=texture2D(colony,rootUv*.372).r;
      vec3 velvet=texture2D(poolMoss,rootUv*.613).rgb;
      float mossEdge=smoothstep(.782,1.04,ridge*.65+vColor.g*.563);
      diffuseColor.rgb=mix(diffuseColor.rgb,velvet*vec3(.368,.567,.382),mossEdge);
    `)},u.rootwood.material.customProgramCacheKey=()=>"rooted-abbey",u.aether.material.onBeforeCompile=d=>{d.uniforms.solarPulse=i,d.vertexShader=`varying float glint;uniform float solarPulse;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      glint=.893+.277*sin(.924*solarPulse+.211*position.x+.116*position.z);
    `),d.fragmentShader=`varying float glint;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=glint;
    `)},u.aether.material.customProgramCacheKey=()=>"inlaid-sunstone",u.prism.material.onBeforeCompile=d=>{d.uniforms.driftTime=i,d.vertexShader=`uniform float driftTime;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float lift=.836*driftTime+.163*position.x+.113*position.z;
      transformed.y+=.114*sin(lift);
    `),d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=.081+1.28*vColor.rgb;
    `)},u.prism.material.customProgramCacheKey=()=>"faceted-crystal";const k=u.birch.material;return k.customProgramCacheKey=()=>"woodland-birch",k.onBeforeCompile=d=>{d.uniforms.scars={value:a},d.fragmentShader=`uniform sampler2D scars;
`+d.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 barkUV = vMapUv * vec2(.48, 1.86);
      float knot = texture2D(scars,barkUV*vec2(1.3,.51)).g;
      float stripe = texture2D(scars,barkUV*vec2(1.63,4.2)+.09*knot).r;
      float flakes = smoothstep(.64,.82,stripe*.79+knot*.3);
      vec3 silver = vec3(.48,.456,.377)*(.66+knot*.78);
      diffuseColor.rgb = mix(silver+.56*diffuseColor.rgb, diffuseColor.rgb*.69, flakes);
    `)},u.flush=()=>{for(const d of Object.values(u))d instanceof qS&&d.flush()},u}const{cos:bp,sin:hr,atan2:Ry}=Math;function Ty(n,t){n.nests=[];const e=new hn;e.name="Cornice rookeries",n.scene.add(e),t.flush();for(const A of Object.values(t))A.parent&&(A.parent=e);const i=ce(971632);for(const A of[13,2,4,6,7,9,11,24,26,29,31,32]){const s=n.halls[A],r=Ry(s.x,s.z)+.047*hr(A),o=s.datum+s.H+.079,c=s.x+(s.r+1.286)*hr(r),p=s.z+(s.r+1.286)*bp(r),a=Lt(c,p,r),l=i(.317,.404);P(t.trim,a,0,o-.208,-.414,1.21,.179,1.971,.813,.91),P(t.dark,a,0,o-.292,-.39,1.034,.109,1.747,.727);for(const h of[-1,1]){at(t.trim,a(.336*h,o-1.79,-1.385),a(.336*h,o-.24,.267),.136,.114,.649,7),P(t.trim,a,h*.52,o-.134,-.337,.126,.184,1.83,.784),P(t.gold,a,h*.52,o-.069,.583,.137,.037,.072,.926);for(let u=0;u<5;u++){const k=i(.168,.682);at(t.moss,a(h*.507,o,.426-u*.154),a(h*.605,o-k,.667-u*.178),.039,.008,.569,5)}}it(t.moss,c,p,[[o-.062,l*.86],[o+.04,l],[o+.087,l*.896],[o+.055,l*.665],[o+.048,0]],23,.72);for(let h=0;h<115;h++){const u=h*2.399964,k=i(.012,.171),d=(.768+k)*l+i(-.046,.053),E=R=>a((d+.014*hr(R*3))*hr(u+R),o+k+.021*hr(h+R*2.2),d*bp(u+R)),S=i(.443,1.28),f=i(.009,.019),m=h%4?t.oak:t.bark,J=E(i(-.889,-.467)),y=E(0),I=E(i(.36,1.16));at(m,J,y,f*.66,f,S,4),at(m,y,I,f,f*.273,S,4),h%4===0&&at(m,y,a(l*1.297*hr(u+.421),o+k+.047,l*1.185*bp(u+.421)),f*.58,.001,S,4)}for(let h=0;h<3;h++){const[u,k,d]=a(-.089+h*.063,o+.081,-.079-.046*(h%2));it(t.shell,u,d,[[k-.033,.011],[k-.019,.032],[k+.006,.037],[k+.029,.031],[k+.052,0]],10,[1.17,1.67,1.93])}n.nests.push({id:A,x:c,y:o+.116,z:p,a:r})}t.flush()}function gy(n){const t=Lt(n.x,n.z,n.a);return[t(-.917,n.y+.568,.857),t(.031,n.y+.091,.02)]}const{sin:be,cos:kn,max:VS,PI:Sr,atan2:My}=Math,{smoothstep:Es}=De,qp=N;function by(){const n=[],t=[],e=[],i=[];function a(k,d,E,S,f=0){return n.push(k,d,E),t.push(...new Qt(S).toArray()),e.push(f),e.length-1}function l(k,d,E,S,f,m,J,y=0,I=8,R=0){for(let x=0;x<=6;x++)for(let T=0;T<=I;T++){const M=nt*T/I,b=Sr*x/6,q=be(b)*(1-R*kn(b)),U=a(k+S*kn(M)*q,d+f*be(M)*q,E+m*kn(b),J,y);T&&x&&i.push(U-I-2,U-1,U,U,U-I-1,U-I-2)}}function h(k,d,E,S,f,m=1){const J=a(...k,f,m);for(const y of[d,E,S])a(...y,f,m);i.push(J,J+1,J+2,J,J+2,J+3)}l(0,0,0,.161,.168,.452,15657693,0,12,.26),l(0,.071,-.062,.17,.118,.374,10333885,0,12),l(0,.085,.265,.115,.136,.183,16777203,2,10),l(0,.165,.388,.128,.132,.157,16777203,2,12),l(0,.141,.564,.063,.048,.164,13802063,2,8,.41),l(0,.123,.682,.026,.021,.057,9787186,2,6,.33);for(const k of[-1,1]){l(.113*k,.189,.425,.018,.021,.023,1385784,2),l(.126*k,.195,.436,.006,.006,.006,16777203,2),l(.073*k,-.172,-.064,.013,.147,.018,13802063,3,5),l(.071*k,-.314,-.021,.038,.013,.091,13802063,3,5);const d=(f,m,J)=>[f*k,m,J],E=f=>[.085+1.236*f,.095+.079*be(f*Sr),.227+.151*be(f*3.8)-.332*f*f],S=(f,m,J)=>{const[y,I,R]=E(f);return d(y+J+m*(.031+.136*f),I-m*.071,R-m*(.414*(1-f*f)+.108))};for(let f=0;f<19;f++){const m=f/19,J=(f+1)/19,y=f>13?2701642:f%2?11648971:10333885;h(S(m,0,0),S(J,0,0),S(J,.73,0),S(m,.73,0),y),h(S(m,.6,0),S(J,.6,0),S(J,1,-.013),S(m,1.036,.011),f>11?1385784:f%2?15657693:10333885),f>15&&h(S(m,.76,0),S(J,.76,0),S(J,.84,0),S(m,.85,0),15657693)}for(let f=0;f<5;f++){const m=.037*f;h(d(.014,.02,-.301),d(.092,.02,-.291),d(m+.047,.005,-.682+.072*f/5),d(m,.005,-.707+.072*f/5),f%2?16777203:10333885,0)}}const u=new fe;return u.setAttribute("position",new $t(n,3)),u.setAttribute("color",new $t(t,3)),u.setAttribute("part",new $t(e,1)),u.setIndex(i),u}function qy(){return new Ue({side:Se,vertexColors:!0,vertexShader:`
    attribute float part;
    attribute vec4 motion;
    varying vec3 pigment,wp;
    flat varying float birdKey;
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
      birdKey=-1.-float(gl_InstanceID);
      pigment=color*motion.w;
      wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`
    varying vec3 pigment,wp;
    flat varying float birdKey;
    void main(){
      vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
      float l=max(0.,dot(n,vec3(.753,.58,.365)));
      vec3 light=vec3(.34,.396,.467)*(.883+.22*n.y)+vec3(1.87,1.61,1.33)*l;
      // Opaque bird fragments do not use coverage in this float target.
      // Negative alpha indexes the previous position for temporal AA.
      gl_FragColor=vec4(light*pigment,birdKey);
    }`})}const Vp=[[158,108,21,.095,.051],[202,67,17,.79,-.042],[118,131,16,-.62,.066],[173,91,18,2.61,-.058],[217,26,15,-1.05,.042],[138,119,14,-2.12,.058]];function CS(n,t){const e=t%2?1:-1,i=[[0,0,0],[.17,1.22,4.2],[1.1,4.6,10],[11,10,22],[21,18,38],[20,21,58],[1,23,69],[-20,19,54],[-20,16,37],[-8,11,20],[-.71,3.19,8],[0,.53,2.55],[0,0,0]],A=new cp(i.map(([l,h,u])=>new qp(n.x+kn(n.a)*l*e+be(n.a)*u,n.y+.101+h,n.z-be(n.a)*l*e+kn(n.a)*u))),s=39+t%5*5.327,r=10+t%3*2.514,o=new qp,c=new qp,p=A.points[0],a={p:o};return l=>{const h=((l-24.7+t*18.91)%s+s)%s,u=VS(0,(h-r)/(s-r)),k=.079,E=(u<k?u*u/(2*k):u>1-k?1-k-(1-u)**2/(2*k):u-k/2)/(1-k);h<=r?o.copy(p):A.getPointAt(E,o),A.getTangentAt(E,c);const S=h<r?1-Es(h,r-.64,r):Es(u,.933,.999);return a.yaw=h<r?n.a+Sr*(1-Es(h,.88,r-.89)):My(c.x,c.z),a.pitch=h<r?0:-Math.asin(c.y)*(1-S)*.77-.28*S*(1-S),a.bank=e*be(Sr*u)*.42,a.fold=S,a.activity=h<r?1-S:VS(.57+.402*be(l*1.22+t),1-Es(u,.11,.28),Es(u,.83,.96)),a.perched=h<r-.64,a}}function Cp(n){const[t,e,,i,A]=Vp[0],s=n-25.5,r=i+A*s,o=e+3.3*be(.27*s),c=t+3.22*be(.13*s);return[[(c+8)*be(r-.143),o+3.72,(c+8)*kn(r-.143)],[(c-4)*be(r-.038),o-1.16,(c-4)*kn(r-.038)]]}async function Vy(n){const t=ce(77131),e=by(),i=new ro(new Float32Array(640),4);i.setUsage(_u),e.setAttribute("motion",i);const A=new UA(e,qy(),160);A.name="Ivory kites • thermal flocks and returning parents",A.instanceMatrix.setUsage(_u),A.frustumCulled=!1,A.userData.noBake=!0,n.scene.add(A);const s=[];Vp.forEach(([l,h,u,k,d],E)=>{for(let S=0;S<u;S++){const f=Math.floor((S+1)/2),m=S%2?1:-1;s.push({r:l+m*f*2.254+t(-.56,.56),a:k-Math.sign(d)*f*3.13/l+t(-.004,.004),speed:d,y:h+.31*f+t(-1.58,1.58),i:S,size:t(.852,1.28),seed:t(0,nt),group:E})}});const r=n.birdMotion=new ls(new Float32Array(640),160,1,pn,Pn),o=new ze,c=[];let p=0;const a=(l,h,u,k,d,E,S,f,m,J,y)=>{o.position.set(l,h,u),o.rotation.set(d,k,E,"YXZ"),o.scale.setScalar(WA(S)),o.updateMatrix();const I=A.instanceMatrix.array,R=p*16+12,g=r.image.data;g[p*4]=I[R]-l,g[p*4+1]=I[R+1]-h,g[p*4+2]=I[R+2]-u,A.setMatrixAt(p,o.matrix),i.setXYZW(p++,f,m,J,y)};n.updates.push(l=>{!c.length&&n.nests&&n.nests.forEach((u,k)=>c.push(CS(u,k))),p=0;const h=l-25.5;for(const u of s){const k=.341*h+u.seed,d=u.a+h*u.speed+.009*be(.74*k),E=u.r+3.22*be(.13*h+u.group)+.83*kn(k),S=u.y+3.3*be(.27*h+u.group)+1.18*kn(k*.917),f=.154*be(2*k)+Math.sign(u.speed)*.192;a(E*be(d),S,E*kn(d),d+Math.sign(u.speed)*Sr*.5,.084*kn(k),f,u.size,10.21*l/u.size+u.seed,.067+.891*Es(be(k*2.4),-.16,.74),0,.839)}for(let u=0;u<3;u++){const k=.56*h+u*2.27,d=.095+h*.051-[.114,.089,.103][u]+.004*be(k),E=158+3.22*be(.13*h)+[4.08,5.83,.13][u]+.62*kn(k),S=108+3.3*be(.27*h)+[2.16,1.34,2.22][u]+.377*be(k);a(E*be(d),S,E*kn(d),d+Sr*.5+.059*kn(k),-.063*be(k),.237*kn(k),1.357-u*.097,10.178*l+u,.07+.743*Es(kn(k),-.28,.77),0,.733)}c.forEach((u,k)=>{const{p:d,yaw:E,pitch:S,bank:f,activity:m,fold:J}=u(l);if(a(d.x,d.y,d.z,E,S,f,.944,12.22*l+k,m,J,.93),k%3===0){const y=n.nests[k];a(y.x+kn(y.a)*.207,y.y+.066,y.z-be(y.a)*.207,y.a-1.44,0,0,.71,9.17*l,0,1,.687)}}),r.needsUpdate=!0,A.count=p,A.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0})}const Cy=Object.freeze(Object.defineProperty({__proto__:null,buildLife:Vy,colonyRoute:CS,flockView:Cp,groups:Vp},Symbol.toStringTag,{value:"Module"})),dr=[{start:.106,spout:.417,end:.181,middle:111.16},{start:1.414,spout:.993,end:1.141,middle:108.49},{start:2.477,spout:2.127,end:2.367,middle:110.71},{start:-1.203,spout:-1.469,end:-1.745,middle:111.08},{start:-2.386,spout:-2.737,end:-3.016,middle:108.26}],KA=dr.flatMap(n=>[{tier:2,y:81,a:n.start,b:n.spout,r:82.25,lip:93.84,target:n.middle,level:58.164},{tier:1,y:58,a:n.spout,b:n.end,r:n.middle,lip:119.83,target:133.7,level:32.66}]);function Up(n,t,e=0){return n>0&&dr.some(i=>Math.abs(Math.atan2(Math.sin(t-(n===2?i.spout:i.end)),Math.cos(t-(n===2?i.spout:i.end))))*(n===2?88:115)<1.32+e)}function Yn(n,t,e,i=0){if(!n)return!1;const A=Math.hypot(t,e);if(A<(n===2?81:107)-2-i)return!1;const s=Math.atan2(t,e);for(const{tier:r,a:o,b:c,r:p,lip:a}of KA)if(n===r&&(Math.abs(p-A)<1.04+i&&s>=Math.min(o,c)&&s<=Math.max(o,c)||Math.hypot((s-o)*p,A-p)<(r===2?1.1:2.08)+i||Math.abs(s-c)*A<1.2+i&&A>=p-1.2-i&&A<a+i))return!0;return!1}const{sin:Ha,cos:Ya,atan2:Fa,abs:In,hypot:Da,min:Uy,max:jy,floor:Wy,PI:US}=Math,Eo=(n,t,e)=>jy(t,Uy(n,e)),We=n=>Fa(Ha(n),Ya(n)),Ge=(n,t,e)=>[t*Ha(n),e,t*Ya(n)],jS=[0,US/2];function jp(n,t,e,i,A,s,r,o,c){s*=oA,o*=oA,r/=oA;const p=[0],a=[i],l=[],h=(A-i)/s;let u=0;for(let S=1;S<=s;S++){const f=i+h*S,m=S!==s&&S%o===0,J=r+(m?c:0);l.push({from:u,to:u+J,y:f,i:S,deep:m}),u+=J,p.push(u),a.push(f)}const k=S=>We(S-n)*e*t,d=S=>n+S/e*t,E=(S,f=!0)=>{const m=Eo(S,0,u);let J=0,y=s;for(;y-J>1;){const R=Wy((J+y)*.5);p[R]>m?y=R:J=R}if(!f)return a[y];const I=(m-p[J])/r;return a[J]+h*Math.min(1,I)};return{type:"stairs",start:n,end:d(u),R:e,dir:t,bottom:i,top:A,rise:h,length:u,run:l,half:2.26,s:k,a:d,y:E}}function Wp(n,t,e,i,A,s=!1){return{type:"platform",start:n,end:t,dir:Math.sign(t-n),angle:(n+t)*.5,half:In(t-n)*.5,inner:e,outer:i,y:A,exit:s}}function Gy(n,t){const e=n.run.length>100*oA?6:3,i=n.length/e;return Array.from({length:e},(A,s)=>{const r=s*i,o=n.y(r)-t-1.16;return{x:r,span:i,center:r+.5*i,height:o>5.6?o:0,clear:.5*i-1.411}})}function WS(n){const t=n===0?1:-1,e=-.65+(n===0?1:5)*US*2/13,i=jp(e-t*.17,t,121.44,32,58,144,.248,36,1.04),A=Wp(i.end,i.end+t*4.52/i.R,112.6,i.R+i.half,58,!0);return{id:"river"+n,wing:n,level:0,first:i,out:A,parts:[i,A]}}function GS(n){const i=n===0?jS[0]+.17510839574300355-.21183849884039635:jS[n]+.006,A=jp(i,-1,101.48,58,69.5,64,.26,32,1.13),s=jp(A.end,1,94.86,69.5,81,64,.26,32,1.13),r=Wp(A.end,A.end-.044,s.R-s.half,A.R+A.half,69.5),o=Wp(s.end,s.end+4.65/s.R,85.4,s.R+s.half,81,!0);return{id:"crown"+n,wing:n,level:1,first:A,out:o,parts:[A,r,s,o]}}const xn=[WS(0),GS(0),WS(1),GS(1)];for(const n of xn)for(const t of n.parts)t.type==="stairs"&&(t.bays=Gy(t,n.first.bottom));function kr(n,t,e=0){return n>0&&xn.some(({level:i,out:A})=>i+1===n&&In(We(t-A.angle))<A.half+e/(n===1?115:88))}function wA(n,t,e,i=0){for(const A of xn){if(n===A.level+1&&t>A.out.inner-i&&kr(n,e,i))return!0;if(n===A.level){for(const s of A.parts)if(s.type==="stairs"){const r=s.s(e);if(In(t-s.R)<s.half+i&&r>-i&&r<s.length+i)return!0}else if(t>s.inner-i&&t<s.outer+i&&In(We(e-s.angle))<s.half+i/t)return!0}}return!1}function Gp(n=0,t=2.6){const e=xn[n].first;return Ge(e.a(-t),e.R,e.bottom+yn)}function KS(n,t,e){let i;for(let A=0;A<n.parts.length;A++){const s=n.parts[A];let r,o,c;if(s.type==="stairs"){const a=Eo(s.s(e),0,s.length);r=s.a(a),o=Eo(t,s.R-s.half+.6,s.R+s.half-.6),c=s.y(a)}else{const a=s.half-.55/((s.outer+s.inner)*.5);let l=We(e-s.angle)*s.dir;const h=n.parts.some(u=>u.type==="stairs"&&In(t-u.R)<u.half-.59&&(In(u.start-s.start)<1e-4||In(u.end-s.start)<1e-4));r=s.angle+s.dir*Eo(l,h?-s.half:-a,a),o=Eo(t,s.inner+(s.exit?0:.59),s.outer-.59),c=s.y}const p=Da(o-t,t*We(r-e));(!i||p<i.distance)&&(i={route:n,p:s,index:A,distance:p,y:c,a:r,r:o})}return i}function Kp(n,t,e=1/0){const i=Da(n,t),A=Fa(n,t);for(const s of xn){const r=KS(s,i,A);if(r.distance<.62&&e>=r.y-1.6)return r}}function Ky(){let n=null,t=null;function e(s=null){t=s,n=s?.route||null}function i(s,r){const o=Fa(s.x,s.z),c=Da(s.x,s.z);if(!n){for(const l of xn){const{first:h,out:u}=l;r===l.level&&In(c-h.R)<h.half-.48&&h.s(o)>=0&&h.s(o)<.32&&(n=l),r===l.level+1&&In(We(o-u.angle))<u.half-.48/u.inner&&c>=u.inner&&c<u.inner+.38&&(n=l)}if(!n)return r}const p=n.first,a=n.out;return p.s(o)<0&&p.s(o)>-1&&In(c-p.R)<p.half-.38?(r=n.level,e(),r):c<a.inner&&c>a.inner-1&&In(We(o-a.angle))<a.half?(r=n.level+1,e(),r):(t=KS(n,c,o),s.x=t.r*Ha(t.a),s.z=t.r*Ya(t.a),n.level+ +(t.y>=(a.y+p.bottom)*.5))}function A(s,r){if(n||r===2)return;let o=Fa(s.x,s.z),c=Da(s.x,s.z);for(const p of xn)if(p.level===r)for(const a of p.parts){if(a.type!=="stairs")continue;const l=a.s(o),h=a.half+.29;if(l<-.24||l>=a.length||In(c-a.R)>=h||l<.04&&In(c-a.R)<a.half-.48)continue;const u=a.bays.find(d=>l>=d.x&&l<d.x+d.span),k=h-In(c-a.R);if(u?.height){const d=l-u.center;if(In(d)<=u.clear)continue;if(In(d)-u.clear<k){o=a.a(u.center+Math.sign(d)*u.clear);continue}}l<.01||l<k?o=a.a(-.25):c=a.R+(c>=a.R?h:-h)}s.x=Ha(o)*c,s.z=Ya(o)*c}return{get contact(){return t},reset:e,move:i,wall:A}}const{sin:OA,cos:ZA,hypot:wp,min:wS,max:wy,abs:mo,PI:Oy}=Math,za=(n,t,e)=>wy(t,wS(e,n)),ms={y:33.08,gates:[0,.73,1.34]},oe={a:-.57,r:112,radius:13.5,y:85,scale:.5},Ii=(n,t,e=oe.y)=>[t*OA(oe.a)+n*ZA(oe.a),e,t*ZA(oe.a)-n*OA(oe.a)],Op=(n,t)=>[n*ZA(oe.a)-t*OA(oe.a),n*OA(oe.a)+t*ZA(oe.a)],Zp=n=>81+4*za((n-80)/18,0,1);function Er(n,t,e=0){const[i,A]=Op(n,t);return A>=79.8-e&&A<=oe.r&&mo(i)<3.55+e||wp(i,A-oe.r)<oe.radius+e}const Xa=[[[139.7,-2.46,2.46],[146,-2.48,2.44],[148.2,-3,2.51],[149,-5.76,4.8],[152,-7.81,5.12],[153,-6.9,6.88],[154.6,-7.23,6.63],[155,-4.16,6.72],[156.3,-3.7,5.21],[157,-5.12,5.77],[159,-5.24,4.91],[160.6,-4.3,2.17],[162,-2.2,2.41],[163,-1.8,1.65],[164.2,-.32,1.31]],[[139.7,-2.46,2.46],[144.5,-2.41,2.31],[145.7,-3.45,2.49],[147,-3.83,3.88],[148,-2.97,4.62],[149.1,-2.75,3.54],[150,-3.1,2.69],[150.91,-2.13,2.36],[152.6,-.88,1.49]],[[139.7,-2.46,2.46],[145,-2.57,2.46],[148.2,-2.34,2.32],[149,-2.45,4.62],[150.5,-4.41,5.21],[151.4,-4.2,4.37],[153,-5.13,4.49],[154,-5.5,2.13],[155.3,-3.25,2.03],[156.2,-3.18,2.44],[157.7,-1.87,1.56],[158.6,-.9,.86]]].map((n,t)=>({points:n,a:ms.gates[t],end:n.at(-1)[0]})),Qp=(n,t,e,i=ms.y)=>[e*OA(n)+t*ZA(n),i,e*ZA(n)-t*OA(n)],Jo=(n,t)=>{const e=n.points;let i=1;for(;i<e.length-1&&t>e[i][0];)i++;const A=e[i-1],s=e[i],r=za((t-A[0])/(s[0]-A[0]),0,1);return[A[1]+(s[1]-A[1])*r,A[2]+(s[2]-A[2])*r]};function OS(n,t,e=0){for(const i of Xa){const{a:A,end:s}=i,r=n*ZA(A)-t*OA(A),o=n*OA(A)+t*ZA(A);if(o<139.72||o>s+e||mo(r)>8+e)continue;const[c,p]=Jo(i,o);if(r>=c-e&&r<=p+e)return{ledge:i,u:r,v:o}}}const ZS=(n,t)=>!!OS(n,t);function QS(n){if(wp(n.x,n.z)<=139.9)return!1;const t=OS(n.x,n.z,.61);if(!t)return!1;const{ledge:e,u:i,v:A}=t,s=wS(A,e.end-1.33),[r,o]=Jo(e,s),[c,,p]=Qp(e.a,za(i,r+.72,o-.72),s);return n.x=c,n.z=p,!0}const _a=[1,2,3,5,7,9,10,11].map(n=>n*Oy/6),Zy=[["南市断崖","步行",[.6,33.66,159.1],[-2.4,41,137.2],77,0],["天穹星盘","步行",Ii(3.44,121.65,85.58),Ii(-2,93,88.34),76,2],["南郭遗址","飞行",[119,94,235],[49,38,89],58],["圣光礼堂","步行",null],["星盘上空","飞行",Ii(16,132,105),Ii(0,111,84),58],["星盘飞扶壁","飞行",Ii(28,132,69),Ii(0,107,75),62],["双阶水瀑","飞行",Ge(.218,172,82),Ge(.284,112,53),59],["上城水渠","步行",Ge(.283,81.29,81.58),Ge(.413,82.25,80.93),73,2],["沉没王庭","飞行",[-4.79,85.54,33.698],[0,85.71,23.63],68],["主阶门廊","步行",Ge(0,95,81.58),[0,87.29,37],68,2],["二层引水庭","步行",Ge(1.063,107.24,58.58),Ge(.992,108.49,60.39),78,1],["星泉御道","步行",[1.713,81.68,71.26],[2.739,81.96,68.92],72,2],["金檐鸟巢","飞行",null],["伴鸟翱翔","飞行",null],["西侧水苑","飞行",Ge(-1.622,145,78),Ge(-1.537,107,59),61]];function NS(n){let[t,e]=Op(n.x,n.z);const i=wp(t,e-oe.r);if(e<80||e<99.32&&mo(t)>6.2)return!1;if(e<99.32&&mo(t)<6.21){if(mo(t)>3.11&&e<86.32)return!1;t=za(t,-3.08,3.08)}else if(i>oe.radius-.61){if(i>oe.radius+3.44)return!1;const r=(oe.radius-.61)/i;t*=r,e=oe.r+(e-oe.r)*r}const[A,,s]=Ii(t,e);return n.x=A,n.z=s,!0}const{sin:$a,cos:Np,hypot:tl,atan2:Qy,min:fo,max:Pp,abs:An,PI:yo,round:Io}=Math,Rn=2*yo,wn=(n,t,e)=>fo(e,Pp(t,n)),rn=.72,mr=Rn-2*rn,pA=.738;function Ny(n,t,e,i){const{r:A,H:s}=n,r=Math.max(2,Io((s-.78)/4.86)),o=(s-.78)/r,c=fo(3.35,A-2.19),p=c-1.55,a=Math.ceil(o/my)*oA,l=["藏书阁","星象厅","修道院","钟楼","礼拜堂","庭阁"][i%6];return Object.assign(n,{id:i,level:t,datum:e,floors:r,rise:o,outer:c,hub:p,steps:a,mid:c-.765,radius:A-1.12,zone:A+1.97,label:(n.damage?"残破的":"")+l}),n}const Py=(n,t)=>{const e=wn(t/Rn,0,n.floors-1),i=Math.floor(e);return pA+n.rise*(i+wn(((e-i)*Rn-rn)/mr,0,1))};function uA(n,t,e,i=0){const A=t-n.x,s=e-n.z,r=A*$a(n.rot)+s*Np(n.rot);return r>n.r-1.76-i&&r<n.r+3.22+i&&An(A*Np(n.rot)-s*$a(n.rot))<1.39+i}function Ly(n){const t=n.halls||[],e=n.porches||[];let i=null,A=0,s=null,r=null,o=0,c=0,p=null;const a=(y,I)=>[We(Qy(I.x-y.x,I.z-y.z)-y.rot),tl(I.x-y.x,I.z-y.z)],l=(y,I,R)=>{o=We(I),c=R,y.x=i.x+$a(i.rot+I)*R,y.z=i.z+Np(i.rot+I)*R};function h(){i=r=s=p=null,A=o=c=0}function u(y,I,R=0,g=0,x=y.mid){return h(),i=y,A=wn(R,0,y.floors-1),l(I,g,x),x<y.outer&&An(o)>rn?l(I,g,y.outer+.23):x<y.outer&&(s=A*Rn+o),y.level}function k(y,I,R=y.x,g=y.z){return h(),p=y,I.x=R,I.z=g,0}function d(y,I){if(i||p)return!0;for(const R of t){if(I!==R.level||R.remote)continue;const g=y.x-R.x,x=y.z-R.z,T=R.zone-.08;if(g*g+x*x>T*T)continue;const[M,b]=a(R,y);if(An(M)<.86/R.r&&b>R.r+.21)return u(R,y,0,M,b),!0}return!1}function E(y){if(p){const b=tl(y.x-p.x,y.z-p.z);return b>4.55&&(y.x=p.x+(y.x-p.x)*4.55/b,y.z=p.z+(y.z-p.z)*4.55/b),0}if(!i)return 0;const I=i,R=o;let[g,x]=a(I,y);const T=I.r*An($a(g)),M=A===0&&An(g)<.42&&T<.87;if(s!==null){s+=We(g-o);const b=(I.floors-1)*Rn;s=wn(s,-rn+.12,b+rn-.12),A=Io(s/Rn),g=We(s),x=Pp(I.hub+.29,x),An(g)>rn-.09&&(x=fo(x,I.outer-.21)),x>=I.outer&&An(g)<=rn-.09&&(s=null)}else x<I.outer+.24&&(An(g)<=rn-.09&&x<I.outer?s=A*Rn+g:An(g)>rn-.09&&(x=Pp(x,I.outer+.24)));if(s===null){if(!M){if(!I.remote&&A===0&&x>I.r+1.405)return h(),0;if(c>I.radius+.02&&A===0&&An(o)<.42)g=wn(g,-.855/I.r,.855/I.r);else{const b=An(We(g*I.bays-yo))*I.r/I.bays,q=An(g)<.36||I.r<5.45?I.radius:I.radius-.22*wn((.78-b)/.27,0,1);x=fo(x,q);for(const U of I.props){if(U.floor!==A||x<U.inner)continue;const W=U.width/U.inner;An(We(g-U.angle))>=W||(c>U.inner+.002&&An(We(o-U.angle))>=W-.002?g=We(U.angle+Math.sign(We(o-U.angle))*(W+1e-4)):x=U.inner)}}}if(x>=I.zone&&M){if(!I.remote)return h(),0;x=I.zone}}return l(y,g,x),s!==null&&An(g)>.07?We(g-R):0}function S(){if(p)return p.datum;if(!i)return 0;const y=i;if(s!==null)return y.datum+Py(y,s);const I=y.remote?.15:0;return y.datum+(A?pA+y.rise*A:I+(pA-I)*wn((y.zone-c)/1.49,0,1))}function f(y){if(!i)return;const I=i,R=I.floors-1,g=s===null?A:s/Rn,x=y===0?0:y===1?Math.floor(g+.114)+1:Math.ceil(g-.114)-1;if(x<0||x>R)return;const T=s!==null?"turn":An(o)>.02?"ring":x===A?"out":"in";r={dir:y,to:x,phase:T}}function m(y,I){if(!r||!i)return;const R=r,g=i,x=I*WA(5.88),T=(W,O,Q)=>W+wn(O-W,-Q,Q);let M=o,b=c,q=0,U=0;if(R.phase==="ring")q=M-Math.sign(M)*yo/2,b=T(b,(g.outer+g.radius)*.5,x),M=T(M,0,x/b),M||(R.phase=R.to===A?"out":"in");else if(R.phase==="in"){M=0,b=T(b,g.mid,x);const W=wn(1-(b-g.mid)/2.15,0,1);q=yo-R.dir*1.12*W*W,U=R.dir*.163*W,b===g.mid&&(s=A*Rn,R.phase="turn")}else if(R.phase==="turn"){b=T(b,g.mid,x);const W=Math.sign(R.to*Rn-s),O=fo(1.39,WA(5.27)/b);s=T(s,R.to*Rn,O*I),M=We(s),A=Io(s/Rn);const Q=wn(1-An(R.to*Rn-s)/.72,0,1);q=M+W*(yo*.5+.35)*(1-Q),U=(W*.37-.115)*(1-Q),s===R.to*Rn&&(s=null,R.phase="out")}else{M=0;const W=R.dir===0?g.zone:g.radius-.77;if(b=T(b,W,x),b===W&&(r=null,!R.dir&&!g.remote))return l(y,M,b),h(),{heading:g.rot,pitch:0}}return l(y,M,b),{heading:g.rot+q,pitch:U}}function J(y){const I=t.find(g=>tl(y.x-g.x,y.z-g.z)<g.r+.34&&y.y>g.datum-2&&y.y<g.datum+g.H+5);if(I){const[g,x]=a(I,y),T=(y.y-yn-I.datum-pA)/I.rise,M=wn(Io(T),0,I.floors-1);if(x<I.outer&&x>I.hub){const b=g<0?g+Rn:g,q=wn((b-rn)/mr,0,1),U=Io(T-q);if(U>=0&&U<I.floors-1&&An(U+q-T)<.33)return u(I,y,U),s=U*Rn+b,l(y,g,wn(x,I.hub+.32,I.outer-.23)),I.level}return u(I,y,M,g,wn(x,I.outer+.27,I.radius-.1))}const R=e.find(g=>tl(y.x-g.x,y.z-g.z)<5.9&&An(y.y-g.datum)<11);if(R)return k(R,y,y.x,y.z)}return{reset:h,enter:u,port:k,latch:d,move:E,height:S,go:f,assist:m,land:J,interrupt:()=>{r=null},get current(){return i},get floor(){return A},get theta(){return s},get active(){return!!(i||p)},get guiding(){return!!r},get porch(){return p}}}const By=[[0,-102,-131,68,-37,-64,53,56,-5],[3,-130,-107,115,-49,-62,32,52,-3],[6,-169,-83,196,-42,-31,18,50,-1.6],[10,-188,-61,302,-32,7,9,48,0],[14,-153,-40,393,-22,33,6,46,.35],[18,-68,-18,461,-7,38,0,43,0],[21,7,-3,478,4,36,0,41,0],[24,87,11,463,7,38,0,41,-.65],[27,156,19,415,9,41,0,42,-2.1],[30,199,23,340,10,43,6,44,-3.6],[33,205,23,254,16,43,19,46,-4.3],[36,179,25,180,37,42,60,49,-3],[38,149,32,146,49,43,88,51,-1.25],[40,115,42,126,40,53,98,53,1.2],[42,82,57,117,18,70,84,54,2.1],[44,51,76,112,4,88,70,55,2],[46,26,90,107,-4,100,54,56,1.1],[48,9,97,98,-3,99,45,57,-1],[50,1,97,85,-2,96,34,58,-1.9],[52,-1,94,71,2,94,24,58,-.6],[54,0,90.5,58,4,94,17,58,.6],[56,3,88,46,6,97,11,57,1.4],[58,5,87,36,9,102,6,58,1],[60,6,87.4,29,13,110,1,58,0]];function Lp(n,t=By){let e=0;for(;e<t.length-2&&t[e+1][0]<n;)e++;const i=t[Math.max(0,e-1)],A=t[e],s=t[e+1],r=t[Math.min(t.length-1,e+2)],o=s[0]-A[0],c=(n-A[0])/o;return A.map((p,a)=>{const l=(s[a]-i[a])/(s[0]-i[0])*o,h=(r[a]-A[a])/(r[0]-A[0])*o;return A[a]+c*(l+c*(3*(s[a]-A[a])-2*l-h+c*(2*(A[a]-s[a])+l+h)))})}function Bp(n,t,e){const[i,A,s,r,o,c,p,a]=e||Lp(t).slice(1);n.position.set(i,A,s),n.up.set(0,1,0),n.lookAt(r,o,c),n.rotateZ(De.degToRad(a||0)),n.fov=p||46,n.updateProjectionMatrix(),n.updateMatrixWorld(!0)}const{hypot:el,sin:ii,cos:Oi,atan2:nl,abs:vp,min:hA,max:xo}=Math,PS=[[57.8,47.6,5.1,13.4,0],[96.4,45.8,5.9,17.4,1],[155,48.8,5.8,14.2,0],[229,47.1,5.3,15.8,1],[282,46.5,5,12.9,0],[326.7,50.3,6.7,16.7,0]],vy=PS.map(([n,t,e])=>{const i=n*Math.PI/180,A=i+Math.PI+.86,s=t*ii(i),r=t*Oi(i);return{x:s,z:r,r:e,px:s+(e+1.83)*ii(A),pz:r+(e+1.83)*Oi(A)}}),Jr=80.89,Zi=Jr-81;function qe(n,t,e){const i=xo(0,hA(1,(e-n)/(t-n)));return i*i*(3-2*i)}function Pe(n){return 32.43+2.22*ii(3*n-.3)+1.68*Oi(5*n+.49)-1.26*ii(8*n+1.3)+.47*ii(16*n-.3)+.21*Oi(27*n)}function SA(n){return 15.46-1.9*Oi(n)+1.76*Oi(4*n-.47)+.72*ii(7*n+1.37)+.52*ii(13*n)+.32*Oi(17*n+.9)}const fr=n=>hA(37.65,Pe(n)+4.08+.51*ii(5*n+1.1));function yr(n,t,e=el(n,t),i=nl(n,t)){return vp(e-fr(i))}function Hy(n,t,e){const i=el(n,t);if(i>39+e||i<28-e)return 1;const A=nl(n,t),s=.008;let r=1/0,o,c;for(let p=-15;p<=15;p++){const a=A+s*p,l=fr(a),h=l*ii(a)-n,u=l*Oi(a)-t;if(p>-15){const k=h-o,d=u-c,E=xo(0,hA(1,-(o*k+c*d)/(k*k+d*d)));r=hA(r,(o+E*k)**2+(c+E*d)**2)}o=h,c=u}return hA(1,xo(.055,(Math.sqrt(r)-.86)/e))}function on(n,t,e=el(n,t),i=nl(n,t)){if(e>=47.45)return-.049;const A=e-Pe(i),s=SA(i)-e,r=xo(A,s),o=ii(.75*n+.57*t)+.62*ii(.45*t-.534*n)+.34*Oi(n*1.53-t*.81)+.144*ii(n*2.81+3.34*t);if(r<0){const l=-r;return Zi-.27*hA(1,l)-1.96*qe(.1,6,l)+.13*o*qe(.2,3,l)}if(s>0)return Zi+.29*hA(1,r)+(.56+.23*o)*qe(.3,2.8,r);const c=qe(.68,1.76,yr(n,t,e,i)),p=(.65+.31*o+.26*Oi(.41*n-.28*t))*qe(.27,3.3,r)*(.15+.85*c);let a=Zi+.29*hA(1,r)+p;if(a*=1-qe(40.9,46.8,e),e>35)for(const l of vy){const h=(n-l.x)**2+(t-l.z)**2;h>(l.r+7.5)**2||(a*=qe(l.r+.85,l.r+3.47,Math.sqrt(h))*qe(1.85,4.5,el(n-l.px,t-l.pz)))}return t>26&&(a*=xo(1-qe(0,.61,r),qe(4.7,7.7,vp(n)))),a-.049*qe(46,47.45,e)}function Yy(n,t){const e=Pe(nl(n,t))+.46;return t>24&&vp(n)<5.45?hA(e,31.43+.103*n*n):e}const Fy=[[8.27,21.65],[-21.58,1.43],[14.8,-20.6]],Ro=[0,.73,1.34,2.15,3.08,3.91,4.63,5.27],To=32.66,Ir=[-.65+4*Math.PI/13,-.65+12*Math.PI/13,-.65+22*Math.PI/13],Qi=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),xr=n=>Math.min(...Ro.map(t=>Math.abs(Qi(n,t))))*134,Js=n=>128.92+.67*Math.sin(8*n+.33)+.45*Math.cos(17*n),il=n=>139.82+.47*Math.sin(14*n+.42),Rr=n=>33.08+1.63*Math.max(0,1-((n-134)/7.35)**2),Dy=[0,.48,1.24,1.2,-.86,.94,0,1.17,.75,.75,.32,.68,.28],fs=[[-1.02,103.2,6.3,19.8,2],[-.87,103,4.4,11.5,0],[-.44,104,5.9,15.5,1],[.16,101.5,5.4,14.7,0],[.53,103.2,6.5,21.7,2],[.68,102.6,4.5,12.1,1],[1.19,102,5.4,17.4,1],[1.72,103.8,5.7,14.6,2],[2.62,102.8,7,20.9,2],[2.8,103.1,5.3,14.5,0],[3.68,102,5.9,18.4,1],[4.29,103,6.2,19.8,2],[4.99,102,5.2,14.9,0]].map(([n,t,e,i,A],s)=>({a:n,rot:n+Dy[s],x:t*Math.sin(n),z:t*Math.cos(n),r:e,H:i,dome:A})),LS=[0,2,6,8,10,13].map(n=>.141+(n+.5)*(2*Math.PI)/14),{sin:Ni,cos:xi,hypot:Ai,atan2:go,PI:Mo}=Math,{clamp:dA,damp:Hp,smoothstep:bo}=De,Yp=2.61*Mo/8,BS=[["云海全景","飞行",null],["悬空水道","飞行",[-148,49,162],[-83,24,117],58],["镜河石桥","步行",[0,34.71+yn,134],[46,36,124],71,0],["中层城墙","步行",[102,58+yn,0],[95,62,-38],70,1],["双塔大门","步行",[0,81+yn,79],[0,97,24],76,2],["古树灵池","步行",[0,81+yn,34.18],[0,94.2,0],76,2],["树冠之上","飞行",[-117,233,272],[0,66,0],60],["云下仰望","飞行",[114,-45,391],[1,40,0],49],["瀑布河湾","飞行",[10.1,34.9,135.1],[41,36.3,122.1],64],["断环长桥","飞行",[-240,96,160],[-128,28,50],59],["登城长阶","步行",Gp(),Ge(xn[0].first.a(10),121.44,39.6),67,0],["林冠折梯","步行",Gp(1),Ge(xn[1].first.a(9),101.48,65.5),67,1],["残塔花园","步行",[-34,58+yn,103],[-44,64,92],67,1],["林间浅湾","步行",Ge(Yp,Pe(Yp)+1.6,83),Ge(Yp-.59,16,83.47),68,2],["残塔入口","步行",null],["破窗眺台","步行",null],["彩窗回廊","步行",null],...Zy],vS=BS.map(([n,t])=>({name:n,mode:t}));function zy(n,t){return n.map((e,i)=>{const A=[],s=(o,c,p)=>A.push({x:o,z:c,r:p}),r=n[i+1];if(r)for(let o=0;o<r.count;o++){const c=r.offset+(o+.5)*r.angle;s(Ni(c)*(r.r+1.5),xi(c)*(r.r+1.5),r.turret+1.05)}else{for(const{x:o,z:c,r:p}of t)s(o,c,p+1.4);for(const o of[-1,1]){for(const c of[34.4,44.6,56.327,68.852,80.841])s(o*5.568,c,.87);s(o*7.459,49.453,2.03)}}if(i===2)for(const{tier:o,r:c,a:p}of KA)o===2&&s(Ni(p)*c,xi(p)*c,1.27);if(i===1)for(const o of[-1,1]){const[c,,p]=Ii(o*4.31,110.73);s(c,p,1.82)}if(i===1)for(const o of fs)s(o.x,o.z,o.r+1.22);if(i===0)for(let o=116;o<=142;o+=2)s(Ni(-.65)*o,xi(-.65)*o,5.9);return{objects:A,low:r?r.r+2.4:22,high:e.r-1.65,y:e.top}})}function Xy(n){const{camera:t,wards:e,rooms:i}=n,A=zy(e,i),s=[...n.streetObjects||[]],r=_a.map(F=>{const lt=12.34*Ni(F),Ut=oe.r+12.34*xi(F),G=.908,[Vt,,Tt]=Ii(lt,Ut);return{x:Vt,z:Tt,r:G}});function o(F){for(let lt=0;lt<3;lt++){let Ut=!1;for(const G of F){const Vt=a.x-G.x,Tt=a.z-G.z,pt=Vt*Vt+Tt*Tt;if(pt>=G.r*G.r)continue;const ct=G.r/(Math.sqrt(pt)||1);a.x=G.x+(pt===0?G.r:Vt*ct),a.z=G.z+Tt*ct,Ut=!0}if(!Ut)break}}for(const F of n.fittings||[])A[F.level].objects.push(F);n.grove&&A[2].objects.push(...n.grove.solids);const c=Ly(n),p=Ky(),a=t.position,l=new N,h=new N,u=new N,k=new Set;let d=0,E=0,S=-1,f=0,m=0,J=1,y=1,I=1,R=!1,g=0,x=0,T=0,M=58,b=!1,q=!1;function U(){c.interrupt(),k.clear(),l.set(0,0,0),g=x=T=0,R=!1}function W(){t.rotation.set(E,d,0,"YXZ"),t.updateMatrixWorld(!0)}function O(){t.getWorldDirection(u),d=go(-u.x,-u.z),E=Math.asin(dA(u.y,-.9998,.9998)),t.up.set(0,1,0),W()}function Q(){if(!p.contact&&c.latch(a,S)){d+=c.move(a);return}if(S=p.move(a,S),p.contact)return;if(S===0&&QS(a)){o(s),QS(a);return}if(S===2&&NS(a)){o(r),NS(a);return}const{objects:F,low:lt,high:Ut}=A[S];if(S===0){const G=go(a.x,a.z),Vt=Ai(a.x,a.z),Tt=Js(G)-.54;if(Vt>Tt)if(xr(G)<2.52){const pt=Ro.find(Ht=>Math.abs(Qi(G,Ht))<.018880597014925372),ct=pt+dA(Qi(G,pt),-1.69/134,1.69/134);a.x=Ni(ct)*Vt,a.z=xi(ct)*Vt}else a.x*=Tt/Vt,a.z*=Tt/Vt}for(let G=0;G<4;G++){let Vt=!1;for(const{x:ct,z:Ht,r:Jt}of F){const Kt=a.x-ct,pe=a.z-Ht,ke=Kt*Kt+pe*pe;if(ke>=Jt*Jt)continue;const K=Math.sqrt(ke);K<1e-5?a.x=ct+Jt:(a.x=ct+Kt*Jt/K,a.z=Ht+pe*Jt/K),Vt=!0}p.wall(a,S);const Tt=Ai(a.x,a.z),pt=S===2?Yy(a.x,a.z):lt;if(Tt<.001)a.z=pt;else if(Tt<pt||Tt>Ut){const ct=dA(Tt,pt,Ut)/Tt;a.x*=ct,a.z*=ct}else if(!Vt)break}}function w(){if(c.active)return c.height()+yn;if(p.contact)return p.contact.y+yn;if(S===2&&Er(a.x,a.z))return Zp(Op(a.x,a.z)[1])+yn;const F=n.soil?.(S,a.x,a.z),lt=F?.soil?Math.min(.71,F.y-A[S].y):0;if(S===0){const Vt=Ai(a.x,a.z),Tt=go(a.x,a.z);if(Vt>141.35)return ms.y+yn;const pt=32+1.06*bo(Vt,123.4,125.34),ct=xr(Tt)<2.31?Rr(Vt):0;return Math.max(pt,ct,32+lt)+yn}const Ut=S===2?Math.max(on(a.x,a.z),.23*(1-bo(Ai(a.x,a.z-36.6),5.2,5.98))):0,G=S===2&&a.z>31&&a.z<85&&Math.abs(a.x)<4.31?.091:0;return A[S].y+yn+Math.max(lt,Ut,G,Yn(S,a.x,a.z,.14)?.258:0)}function L(F,lt="door",Ut=0,G=0){U(),f=m=0,p.reset(),b=!1,M=74,t.near=.033;let Vt=F.rot+G;if(lt==="porch")S=c.port(F,a),Vt=F.a+Mo;else{let pt=F.zone-.09;lt==="door"&&(Vt=F.rot+Mo),lt==="view"&&(pt=Math.max(F.outer+.32,F.radius-.955)),lt==="prism"&&(pt=F.radius-1.235),lt==="room"&&(pt=F.radius-.49,Vt+=Mo+(G===0?0:.91)),S=c.enter(F,a,Ut,G,pt)}a.y=w();const Tt=lt==="view"?-.058:lt==="porch"?.19:.126;return lt==="prism"?t.lookAt(F.x+5.926,a.y+.14,F.z+2.021):t.lookAt(a.x+Ni(Vt),a.y+Tt,a.z+xi(Vt)),t.fov=M,O(),"walk"}function D(F){if(q=!1,c.reset(),F===20)return L(n.halls[13],"prism",1,-1.41);if(F===14)return L(n.halls[22]);if(F===15)return L(n.halls[0],"view",3,0);if(F===16)return L(n.halls[13],"room",1,-1.37);let[,,lt,Ut,G,Vt=-1]=BS[F];return F===29&&([lt,Ut]=gy(n.nests[0]),G=54),F===30&&(q=!0,[lt,Ut]=Cp(n.time.value),G=61),U(),f=m=0,p.reset(),S=Vt,b=!lt,M=G||49.2,b?Bp(t,25.5,[179,148,448,11,43,19,49.2,0]):(a.fromArray(lt),F===26&&p.reset(Kp(a.x,a.z,a.y)),S>=0&&(Q(),a.y=w()),t.lookAt(...Ut)),t.near=S>=0?.04:F===29?.022:.117,t.fov=b?tt():G,O(),S>=0?"walk":"fly"}function tt(){return dA(2*De.radToDeg(Math.atan(.457*Math.max(1,1.12/t.aspect))),49.2,108)}function At(F){if(q=!1,c.reset(),U(),f=m=0,S=-1,p.reset(),O(),F==="walk"){const lt=Ai(a.x,a.z),Ut=c.land(a);if(Ut!==void 0)return S=Ut,b=!1,M=74,a.y=w(),t.near=.033,F;if(Er(a.x,a.z)&&a.y>78)return S=2,b=!1,M=73,Q(),a.y=w(),F;if(lt>142&&!ZS(a.x,a.z)||a.y<0)return D(4);if(lt<20)return D(5);S=lt>115?0:lt>88?1:2,p.reset(Kp(a.x,a.z,a.y)),Q(),a.y=w(),E=dA(E,-.25,.35),W()}return M=F==="walk"?71:De.clamp(t.fov,50,72),b=!1,F}function ft(F,lt){q=!1,c.reset();const Ut=n.halls?.find(ct=>Ai(F-ct.x,lt-ct.z)<ct.r+.38);if(Ut)return L(Ut);const G=n.porches?.find(ct=>Ai(F-ct.x,lt-ct.z)<6.6);if(G)return L(G,"porch");const Vt=Kp(F,lt),Tt=xn.some((ct,Ht)=>{const[Jt,,Kt]=Gp(Ht,1.5);return Ai(Jt-F,Kt-lt)<3.18});if(Er(F,lt)&&!Vt&&!Tt)return U(),f=m=0,b=!1,S=2,M=74,p.reset(),a.set(F,85,lt),Q(),a.y=w(),t.lookAt(0,91,0),t.fov=M,O(),"walk";U(),f=m=0,b=!1;const pt=Ai(F,lt);if(a.set(F,122,lt),p.reset(Vt),pt>e[0].r&&!ZS(F,lt))S=-1,M=62,t.lookAt(0,78,0);else{S=pt>e[1].r?0:pt>e[2].r?1:2;const ct=go(F,lt),Ht=S===2&&Math.abs(pt-fr(ct))<1.76;if(pt<4&&a.set(0,81+yn,34.18),Ht&&a.fromArray(Ge(ct,fr(ct),81+yn)),Q(),a.y=w(),M=71,p.contact){const{p:Jt,a:Kt}=p.contact;Jt.type==="stairs"?t.lookAt(...Ge(Kt+Jt.dir*.06,Jt.R,a.y+2.7)):t.lookAt(0,a.y,0)}else if(Ht){const Jt=ct+.192;t.lookAt(...Ge(Jt,fr(Jt),a.y-.39))}else pt>142?t.lookAt(0,71,0):S===2?t.lookAt(0,pt<45?87:92,0):t.lookAt(a.x*.94+a.z*.32,a.y+3,a.z*.94-a.x*.32)}return t.fov=M,O(),S===-1?"fly":"walk"}function dt(F,lt,Ut=!1){(F||lt)&&(q=!1);const G=(Ut?.0042:.00225)*I;d-=F*G,E=dA(E-lt*G,-1.557,1.557),W()}function rt(){if(c.current)return(c.theta===null?TS:WA(1.57))*y*(R?2.23:1);if(S>=0)return TS*y*(R?3.04:1);const F=Ai(a.x,a.z),lt=Ai(Math.max(0,F-142),Math.max(0,a.y-137,-95-a.y));return(8+24*bo(lt,4,138))*J*(R?3:1)}const v=F=>Number(k.has(F));function z(F){const lt=v("ArrowRight")-v("ArrowLeft"),Ut=v("ArrowDown")-v("ArrowUp");(lt||Ut)&&dt(lt*F*720,Ut*F*660);const G=v("KeyD")-v("KeyA")+g,Vt=v("KeyW")-v("KeyS")+x,Tt=S>=0?0:Math.max(v("KeyE"),v("Space"))-v("KeyQ")+T;if((G||Tt||Vt||lt||Ut)&&(q=!1),q){const[Kt,pe]=Cp(n.time.value);a.fromArray(Kt),t.lookAt(...pe),O();return}if((G||Vt||lt||Ut)&&c.interrupt(),c.guiding){l.set(0,0,0),f=m=0;const{heading:Kt,pitch:pe}=c.assist(a,F);a.y=w();const ke=Mo+Kt-d;d+=go(Ni(ke),xi(ke))*(1-Math.exp(-8.3*F)),E=Hp(E,pe,6,F),t.fov=Hp(t.fov,75,5,F),W();return}R=k.has("ShiftLeft")||k.has("ShiftRight");const pt=S<0?E:0;h.set(xi(d)*G-Ni(d)*Vt*xi(pt),Tt+Ni(pt)*Vt,-Ni(d)*G-xi(d)*Vt*xi(pt)),h.multiplyScalar(rt()/Math.max(1,h.length()));const ct=Math.ceil(F*100)||1,Ht=F/ct;for(let Kt=0;Kt<ct;Kt++)if(l.lerp(h,1-Math.exp(-(S>=0?17:11)*Ht)),a.addScaledVector(l,Ht),S>=0)Q(),m-=ks*Ht,f=Math.max(0,f+m*Ht),f||(m=0),a.y=w()+f;else{const pe=Ai(a.x,a.z);pe>1050&&(a.x*=1050/pe,a.z*=1050/pe),a.y=dA(a.y,-160,730)}l.lengthSq()<1e-5&&l.set(0,0,0),c.active&&W(),t.near=c.active?.031:S>=0?.04:De.lerp(.029,.44,bo(a.length(),180,360));const Jt=b?De.lerp(Math.max(65,tt()*.82),tt(),bo(a.length(),175,370)):M;t.fov=Hp(t.fov,Jt,6,F),Math.abs(Jt-t.fov)<.01&&(t.fov=Jt),t.updateMatrixWorld(!0)}function ut(){S>=0&&f===0&&(m=WA(3.46))}function bt(F){return S<0?J=dA(J*F,.125,4):y=dA(y*F,.45,1.6),S<0?J:y}return{inside:c,visit:L,stop:U,change:At,locate:D,arrive:ft,tick:z,look:dt,hop:ut,adjust:bt,keys:k,speed:rt,get level(){return S},get stair(){return p.contact},get multiplier(){return S<0?J:y},set sensitivity(F){I=F},stick(F,lt){g=F,x=lt},elevate(F){T=F}}}function _y(n,t){const e=m=>document.getElementById(m),i=e("map"),A=e("plan"),s=e("coords"),r=["#33464b","#495a55","#636c58"],o="#efdcad",c=(m,J,y,I,R="none",g=.85)=>'<circle cx="'+m+'" cy="'+J+'" r="'+y+'" fill="'+I+'" stroke="'+R+'" stroke-width="'+g+'"/>',p=(m,J,y,I=11,R=o)=>'<text x="'+m+'" y="'+J+'" fill="'+R+'" font-size="'+I+'" stroke="none" text-anchor="middle">'+y+"</text>",a=(m,J)=>[m*Math.sin(J),m*Math.cos(J)];let l=c(0,0,208,"#111f2a","#82939a",.6);for(let m=0;m<72;m++){const J=m*Math.PI/36;if(m%18===0)continue;const[y,I]=a(207,J),[R,g]=a(m%3?203:199,J);l+='<path d="M'+y+" "+I+"L"+R+" "+g+'" stroke="#adbbc2" stroke-width=".75"/>'}l+=p(0,-189,"N",12)+p(195,1,"E")+p(0,204,"S",10)+p(-196,4,"W");for(const{r:m,tier:J,count:y,angle:I,offset:R,turret:g}of n.wards){l+=c(0,0,m,r[J],o,1.3),l+=c(0,0,m-3,"none","#adad8c",.75);for(let x=0;x<y;x++){const[T,M]=a(m+1.5,R+(x+.5)*I);l+=c(T,M,g,"#7b8268",o)}}l+='<path d="M-70 91l-31 41" stroke="#84cee3" stroke-width="6"/><path d="M0 86V32" stroke="#ded2ae" stroke-width="8"/>',l+=c(0,0,134,"none","#53a4af",9.7);for(const m of Ro){const[J,y]=a(126,m),[I,R]=a(141,m);l+='<path d="M'+J+" "+y+"L"+I+" "+R+'" stroke="#ffe7b6" stroke-width="4"/>'}for(const m of Ir){const[J,y]=a(114,m),[I,R]=a(134,m);l+='<path d="M'+J+" "+y+"L"+I+" "+R+'" stroke="#9ce7f5" stroke-width="4"/>'}for(const m of LS){const[J,y]=a(144,m);l+=c(J,y,6,"#ac7b41",o)}const h=(m,J,y,I="none",R="")=>'<path d="M'+m.map(g=>g.map(x=>x.toFixed(2)).join(" ")).join("L")+'" stroke="'+J+'" stroke-width="'+y+'" fill="'+I+'" '+R+"/>";for(const{a:m,points:J}of Xa){const y=I=>J.map(R=>{const[g,,x]=Qp(m,R[I],R[0]);return[g,x]});l+=h([...y(1),...y(2).reverse(),y(1)[0]],o,1.13,"#93724a")}for(const{a:m,b:J,r:y,target:I}of KA){const R=Array.from({length:28},(g,x)=>a(y,m+(J-m)*x/27));l+=h(R,"#82c8ce",2.1)+h([a(y,J),a(I,J)],"#9edfeb",1.62,"none",'stroke-dasharray="3 1"')}const[u,,k]=Ii(0,oe.r);l+=h([a(83,oe.a),a(oe.r-oe.radius+1,oe.a)],"#f3c887",6.5),l+=c(u,k,oe.radius,"#655e50",o,1.3)+c(u,k,9.5,"none",o,.75)+p(u,k+4,"✧",13);for(const{x:m,z:J}of n.grove?.trees||[])l+=c(m,J,2.51,"#315747");for(const{x:m,z:J,r:y,damage:I,rot:R}of n.halls)l+=c(m,J,y,I?"#754b36":"#273f44",o)+c(m,J,y*.56,I?"#d29369":"#8a997e");for(const{x:m,z:J,r:y,rot:I}of n.halls){const R=[y*.57,y+1.91].map(g=>[m+g*Math.sin(I),J+g*Math.cos(I)]);l+=h(R,"#f8cd7b",2.16)}for(const{parts:m}of xn)for(const J of m)if(J.type==="stairs"){const y=Array.from({length:19},(I,R)=>a(J.R,J.a(R*J.length/18)));l+=h(y,"#352e21",6)+h(y,"#e7ba68",4.66);for(let I=0;I<J.length;I+=2.29)l+=h([a(J.R-2.23,J.a(I)),a(J.R+2.23,J.a(I))],"#63472b",.76)}else l+=h([a(J.inner,J.angle),a(J.outer,J.angle)],"#352e21",6),l+=h([a(J.inner,J.angle),a(J.outer,J.angle)],"#f3cc80",4.66);for(const m of[Pe,SA]){const J=Array.from({length:137},(y,I)=>I*Math.PI/68).map(y=>a(m(y),y));l+=h(J,m===Pe?"#8ac6c2":"#a1b470",.83,m===Pe?"#438b95":"#203f36")}l+=c(0,23.73,4.6,"#655a45",o,1.27)+h([[-9,24],[9,24]],o,1.02);for(const{x:m,z:J,type:y}of n.fittings||[])y===2&&(l+=c(m,J,1.718,"#67e3db",o,.515)),y===1&&(l+=c(m,J,.85,o,"none"));const d=Array.from({length:193},(m,J)=>{const y=J*Math.PI/96;return a(fr(y),y)});l+=h(d,"#223933",2.51),l+=h(d,"#f6e7b8",1.61,"none",'stroke-dasharray="2.35 1.94"'),l+=c(0,36.6,5.53,"#8b825e",o),l+='<use href="#tree" x="-13" y="-13" width="26" height="26" color="#ead9aa" stroke="currentColor"/>',l+='<g id="marker"><path d="M0 0 -17 -36 Q0 -43 17 -36Z" fill="#c9faff" fill-opacity=".34" stroke="none"/><circle r="10" fill="#10212f" stroke="#eaffff"/><path d="M0 -7 5 6 0 3 -5 6Z" stroke="none" fill="#9bf7f9"/></g>',A.innerHTML=l;const E=e("marker");function S(m){i.hidden=m!=="map",e("cards").hidden=m==="map",e("toMap").setAttribute("aria-pressed",String(!i.hidden)),e("toPlaces").setAttribute("aria-pressed",String(i.hidden))}e("toMap").onclick=()=>S("map"),e("toPlaces").onclick=()=>S("places"),A.addEventListener("click",m=>{const J=new DOMPoint(m.clientX,m.clientY).matrixTransform(A.getScreenCTM().inverse());t(J.x,J.y)});function f({x:m,y:J,z:y},I){if(i.hidden)return;const R=Math.hypot(m,y),g=Math.min(1,196/Math.max(1,R));E.setAttribute("transform","translate("+m*g+" "+y*g+") rotate("+I+")"),s.textContent="X  "+Math.round(pr(m))+"     Y  "+Math.round(pr(J))+"     Z  "+Math.round(pr(y))+" m",e("outside").hidden=R<=196}return S("places"),{display:S,update:f}}const $y=Object.assign({"./views/1.jpg":Tf,"./views/10.jpg":gf,"./views/11.jpg":Mf,"./views/12.jpg":bf,"./views/13.jpg":qf,"./views/14.jpg":Vf,"./views/15.jpg":Cf,"./views/16.jpg":Uf,"./views/17.jpg":jf,"./views/18.jpg":Wf,"./views/19.jpg":Gf,"./views/2.jpg":Kf,"./views/20.jpg":wf,"./views/21.jpg":Of,"./views/22.jpg":Zf,"./views/23.jpg":Qf,"./views/24.jpg":Nf,"./views/25.jpg":Pf,"./views/26.jpg":Lf,"./views/27.jpg":Bf,"./views/28.jpg":vf,"./views/29.jpg":Hf,"./views/3.jpg":Yf,"./views/30.jpg":Ff,"./views/31.jpg":Df,"./views/32.jpg":zf,"./views/4.jpg":Xf,"./views/5.jpg":_f,"./views/6.jpg":$f,"./views/7.jpg":ty,"./views/8.jpg":ey,"./views/9.jpg":ny});function tI(n,t){const{camera:e,renderer:i}=n,A=i.domElement,s=j=>document.getElementById(j),r=document.body,o=s("hud"),c=document.querySelector("time"),p=matchMedia("(pointer:coarse)").matches,a=Xy(n),l=new Ay(e,A);l.enabled=!1,l.enableDamping=!0,l.dampingFactor=.105,l.maxDistance=1e3,l.minDistance=1.5,l.zoomSpeed=1.25;const h=new Audio(Ey);h.preload="none",h.volume=.67;let u="fly",k=25.5,d=0,E=!1,S=!1,f=0,m=0,J,y,I=null,R="",g=-1,x=!0;const T=()=>u==="fly"||u==="walk",M=()=>document.pointerLockElement===A,b=new N,q=_y(n,(j,Z)=>G("map",void 0,[j,Z]));function U(j,Z,et,X=""){const It=s(j);It.querySelector("use").setAttribute("href","#"+Z),It.setAttribute("aria-label",et),It.title=et+(X?" ("+X+")":"")}function W(j,Z=1700){clearTimeout(J),s("notice").textContent=j,s("notice").classList.add("show"),J=setTimeout(()=>s("notice").classList.remove("show"),Z)}function O(){r.classList.remove("watching"),clearTimeout(y),u==="movie"&&E&&!R&&(y=setTimeout(()=>r.classList.add("watching"),3e3))}function Q(){a.stop(),I=null,s("stick").firstElementChild.style.transform=""}function w(){M()&&document.exitPointerLock()}function L(j=""){R=j;for(const[Z,et]of[["atlas","places"],["guide","help"]])s(Z).hidden=j!==Z,s(et).setAttribute("aria-expanded",String(j===Z));j&&(w(),Q(),r.classList.remove("clear")),O()}function D(j=!1){h.loop=u!=="movie",!S||document.hidden||u==="movie"&&!E?h.pause():(j&&(h.currentTime=d),h.play().catch(Z=>{Z.name!=="AbortError"&&(S=!1,U("sound","mute","开启音乐","M"),W("音乐暂时无法播放"))})),U("sound",S?"volume":"mute",S?"关闭音乐":"开启音乐","M")}let tt=1600,At=0,ft=0,dt=1.1,rt=0;function v(j){if(s("quality").value!=="auto"||!j||R)return;if(rt=Math.max(0,rt-j),dt>0){dt-=j;return}if(At+=j,ft++,At<.32||ft/At>52&&At<2.35)return;const Z=ft/At,et=Z<41?Math.max(704,tt-(Z<30?384:192)):Z>52?Math.min(p?1152:1600,tt+128):tt;(et<tt||et>tt&&!rt)&&(et<tt&&(rt=8),tt=et,z(),dt=Z>52?2:.25),At=ft=0}function z(){const j=s("quality").value==="auto"?tt:1600;t.uniforms.cloudStride.value=1+Math.max(0,1152-j)*.00143;const Z=Math.max(1,innerWidth),et=Math.max(1,innerHeight),X=Math.min(devicePixelRatio||1,(Number(s("quality").value)||tt)/Math.max(Z,et));t.resize(Math.max(2,Math.round(Z*X)),Math.max(2,Math.round(et*X))),x=!0}p&&(tt=960),z(),window.addEventListener("resize",z),s("quality").onchange=()=>{dt=.56,rt=ft=At=0,z()},s("antialias").onchange=j=>{t.setAntialias(j.target.value),x=!0},s("bounce").oninput=j=>{t.resetHistory(),n.indirect.value=Number(j.target.value)*.01,x=!0},s("mirror").onchange=j=>{t.resetHistory(),n.reflections=j.target.value==="on",x=!0},s("sense").oninput=j=>{a.sensitivity=Number(j.target.value)/100};function ut(){const j=u==="walk",Z=s("pace");Z.step="any",Z.min=j?Math.log2(.45):-3,Z.max=j?Math.log2(1.6):2,Z.value=Math.log2(a.multiplier),Z.disabled=!T()}s("pace").oninput=j=>{a.adjust(2**Number(j.target.value)/a.multiplier)};function bt(){const j=p?{fly:["左侧移动","滑动环视","右侧升降"],walk:["左侧移动","滑动环视","右侧跳跃"],movie:["点按画面唤出控制栏"],orbit:["单指旋转","双指缩放和平移"]}:{fly:["WASD 移动","单击环视","E/Q 升降","Shift 加速","滚轮调速","Esc 释放鼠标"],walk:["WASD 移动","单击环视","空格跳跃","Shift 奔跑","V 飞行","Esc 释放鼠标"],movie:["Space 播放或暂停","←/→ 前后跳转","V 从此处飞行"],orbit:["左键旋转","右键平移","滚轮缩放","V 从此处飞行"]};s("hint").innerHTML=j[u].map(Z=>"<span>"+Z.replace(/^(WASD|E\/Q|Shift|Esc|Space|V|←\/→) /,"<kbd>$1</kbd>")+"</span>").join("")}n.tour=s("tour").value,s("tour").onchange=()=>{t.resetHistory(),n.tour=s("tour").value,d=0,E=!0,D(!0),F(),O(),x=!0,A.focus({preventScroll:!0})};function F(){U("play",E?"pause":"start",E?"暂停":"播放","Space"),s("scrub").value=d,c.textContent=d>=60?"01:00":"00:"+String(Math.floor(d)).padStart(2,"0")}function lt(){E=!E,E&&d>=60&&(d=0),F(),D(!0),O()}function Ut(j){t.resetHistory(),d=Math.max(0,Math.min(60,j)),d===60&&(E=!1),F(),D(!0),x=!0,O()}function G(j,Z,et){if(Z===void 0&&u===j&&j!=="movie"){L();return}Q(),t.resetHistory();const X=u==="movie";l.enabled=!1,E=!1,et?u=a.arrive(...et):Z!==void 0?u=a.locate(Z):(u=j,T()?a.change(j):u==="orbit"?(l.enabled=!0,l.reset(),l.target.set(0,37,0),e.position.set(140,111,392),e.fov=Math.min(110,56*Math.max(1,.99/e.aspect)),l.update()):(d=0,E=!0)),T()||(w(),a.inside.reset(),e.near=.45),X&&(k=d),n.roaming=u!=="movie",r.dataset.mode=u;for(const It of document.querySelectorAll("[data-action]"))It.setAttribute("aria-pressed",String(It.dataset.action===u));L(),s("timeline").hidden=u!=="movie",F(),D(u==="movie"),bt(),ut(),x=!0,s("notice").classList.remove("show"),Z!==void 0&&f?W(vS[Z].name,1150):u==="walk"?W(["镜河岸边","中层城墙","上层庭院"][a.level]+" · 步行"):u==="fly"&&f&&W("自由飞行")}function Vt(){r.classList.remove("clear"),G("fly",0)}s("reset").onclick=Vt,s("play").onclick=lt,s("scrub").oninput=j=>Ut(Number(j.target.value)),s("scrub").onchange=()=>A.focus({preventScroll:!0});function Tt(j){if(R==="atlas"&&j==="map"==!s("map").hidden){L();return}q.display(j),L("atlas"),x=!0}s("places").onclick=()=>Tt("places"),s("instruments").onclick=()=>Tt("map"),s("help").onclick=()=>L(R==="guide"?"":"guide");for(const j of document.querySelectorAll(".close"))j.onclick=()=>L();for(const j of document.querySelectorAll("[data-action]"))j.onclick=()=>G(j.dataset.action);for(const j of[0,28,29,30,31,25,18,21,22,23,24,27,26,17,20,19,14,15,16,5,10,11,12,13,2,8,4,3,1,9,6,7]){const Z=vS[j],et=document.createElement("button");et.innerHTML="<b>"+(j<10?(j+1)%10:["T","Y","U","I","J","K","L","N","P","Z","C","⇧P","⇧1","⇧2","⇧3","⇧6","⇧Y","⇧4","⇧5","⇧7","⇧8","⇧9"][j-10])+"</b><span>"+Z.name+"<small>"+Z.mode+"</small></span>";const X=$y["./views/"+(j+1)+".jpg"];X&&(et.style.backgroundImage="url("+X+")"),et.onclick=()=>G("",j),s("cards").appendChild(et)}s("sound").onclick=()=>{S=!S,D(!0)},document.fullscreenEnabled||(s("expand").hidden=!0),s("expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{W("请使用浏览器的全屏功能")}},document.addEventListener("fullscreenchange",()=>{U("expand",document.fullscreenElement?"exit":"full",document.fullscreenElement?"退出全屏":"全屏","F"),z()}),o.addEventListener("click",j=>{j.target.closest("button")&&j.detail&&A.focus({preventScroll:!0})});let pt;o.addEventListener("touchstart",j=>{const Z=j.target.closest("button");pt=Z&&!Z.closest("#lifts")&&j.touches.length===1?{btn:Z,x:j.touches[0].clientX,y:j.touches[0].clientY}:null},{passive:!0}),o.addEventListener("touchend",j=>{const Z=j.changedTouches[0];pt&&pt.btn===j.target.closest("button")&&Math.hypot(Z.clientX-pt.x,Z.clientY-pt.y)<10&&j.cancelable&&(j.preventDefault(),pt.btn.click()),pt=null},{passive:!1});function ct(){try{if(!A.requestPointerLock)throw Error();A.requestPointerLock()?.catch(()=>W("按住鼠标拖动环视"))}catch{W("按住鼠标拖动环视")}}document.addEventListener("pointerlockerror",()=>W("按住鼠标拖动环视")),document.addEventListener("pointerlockchange",()=>{I=null,r.classList.toggle("locked",M()),M()?W("移动鼠标环视 · Esc 释放鼠标",2500):(Q(),r.classList.remove("clear"),s("notice").classList.remove("show"))}),document.addEventListener("mousemove",j=>{M()&&T()&&a.look(j.movementX,j.movementY)}),A.addEventListener("contextmenu",j=>j.preventDefault()),A.addEventListener("pointerdown",j=>{if(R){L();return}!T()||M()||I||j.button===1||(A.focus({preventScroll:!0}),A.setPointerCapture(j.pointerId),I={id:j.pointerId,x:j.clientX,y:j.clientY,dist:0})}),A.addEventListener("pointermove",j=>{if(!I||I.id!==j.pointerId||M()||!T())return;const Z=j.clientX-I.x,et=j.clientY-I.y;I.x=j.clientX,I.y=j.clientY,I.dist+=Math.abs(Z)+Math.abs(et),a.look(Z,et,j.pointerType==="touch")}),A.addEventListener("pointerup",j=>{if(!I||I.id!==j.pointerId)return;const Z=I.dist<4&&j.pointerType==="mouse"&&j.button===0;I=null,Z&&ct()}),A.addEventListener("lostpointercapture",j=>{j.pointerId===I?.id&&(I=null)}),A.addEventListener("wheel",j=>{if(!T()||j.ctrlKey)return;j.preventDefault();const Z=a.adjust(2**(-Math.sign(j.deltaY)*.25));ut(),W("移动速度 × "+Number(Z.toFixed(2)),900)},{passive:!1});const Ht=s("stick");function Jt(j,Z,et,X){let It=null;j.onpointerdown=ot=>{It===null&&(It=ot.pointerId,j.setPointerCapture(It),Z(ot))},j.onpointermove=ot=>{It===ot.pointerId&&et(ot)},j.onlostpointercapture=ot=>{It===ot.pointerId&&(It=null,X())}}function Kt(j){const Z=Ht.getBoundingClientRect();let et=(j.clientX-Z.left-Z.width*.5)/32,X=(j.clientY-Z.top-Z.height*.5)/32;const It=Math.max(1,Math.hypot(et,X));et/=It,X/=It,a.stick(et,-X),Ht.firstElementChild.style.transform="translate("+32*et+"px,"+32*X+"px)"}Jt(Ht,Kt,Kt,()=>{a.stick(0,0),Ht.firstElementChild.style.transform=""});for(const[j,Z]of[["up",1],["down",-1]])Jt(s(j),()=>{u==="walk"?a.hop():a.elevate(Z)},()=>{},()=>a.elevate(0));const pe=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space"];window.addEventListener("keydown",j=>{if(j.metaKey||j.ctrlKey||j.altKey)return;const Z=j.code;if(Z==="Escape"){L(),r.classList.remove("clear"),w(),Q(),A.focus({preventScroll:!0});return}if(!(j.target.matches?.("select,input")&&(Z.startsWith("Arrow")||Z==="Space"))&&!(Z==="Space"&&j.target.matches?.("button"))){if(pe.includes(Z)&&j.preventDefault(),!j.repeat){if(Z==="KeyR")return Vt();if(Z==="KeyM")return s("sound").click();if(Z==="KeyF"&&!s("expand").hidden)return s("expand").click();if(Z==="KeyG")return s("places").click();if(Z==="KeyB")return s("instruments").click();if(Z==="Slash")return s("help").click();if(Z==="KeyH"){L(),r.classList.toggle("clear");return}if(Z==="KeyO")return G(u==="orbit"?"fly":"orbit");if(Z==="KeyV")return G(u==="fly"?"walk":"fly");if(Z==="KeyJ")return G("",14);if(Z==="KeyK")return G("",15);if(Z==="KeyL")return G("",16);if(Z==="KeyN")return G("",17);if(Z==="KeyP")return G("",j.shiftKey?21:18);if(Z==="KeyZ")return G("",19);if(Z==="KeyC")return G("",20);if(u==="walk"&&a.inside.current&&["KeyE","KeyQ","KeyX"].includes(Z)){a.inside.go(Z==="KeyE"?1:Z==="KeyQ"?-1:0);return}if(Z==="KeyT")return G("",10);if(Z==="KeyY")return G("",j.shiftKey?26:11);if(j.shiftKey&&/^Digit[1-9]$/.test(Z))return G("",{Digit1:22,Digit2:23,Digit3:24,Digit4:27,Digit5:28,Digit6:25,Digit7:29,Digit8:30,Digit9:31}[Z]);if(Z==="KeyU")return G("",12);if(Z==="KeyI")return G("",13);if(/^Digit[0-9]$/.test(Z))return G("",(Number(Z.at(-1))+9)%10)}if(!R){if(u==="movie"){Z==="Space"&&!j.repeat&&lt(),(Z==="ArrowRight"||Z==="ArrowLeft")&&Ut(d+(Z==="ArrowRight"?1:-1));return}T()&&pe.includes(Z)&&(Z==="Space"&&!j.repeat&&a.hop(),a.keys.add(Z))}}}),window.addEventListener("keyup",j=>a.keys.delete(j.code)),window.addEventListener("blur",Q),window.addEventListener("pointermove",O,{passive:!0}),window.addEventListener("pointerdown",O,{passive:!0}),document.addEventListener("visibilitychange",()=>{Q(),f=0,D(!0),document.hidden||(x=!0,t.resetHistory())});const ke=s("hallbar");for(const[j,Z]of[["floorup",1],["floordown",-1],["doorway",0]])s(j).onclick=()=>a.inside.go(Z);function K(j){const{current:Z,floor:et,guiding:X}=a.inside;if(ke.hidden=u!=="walk"||!Z,A.dataset.hall=Z?Z.id:"",A.dataset.floor=Z?et+1:"",A.dataset.guiding=X?"1":"",!ke.hidden){const qt=Z.label+"　"+(et+1)+" / "+Z.floors;s("hallname").textContent!==qt&&(s("hallname").textContent=qt),s("floorup").disabled=X||et===Z.floors-1&&a.inside.theta===null,s("floordown").disabled=X||et===0&&a.inside.theta===null,s("doorway").disabled=X}const It=e.position;e.getWorldDirection(b);const ot=(Math.round(Math.atan2(b.x,-b.z)*180/Math.PI)+360)%360;if(g!==ot){const qt=["北","东北","东","东南","南","西南","西","西北"];s("bearing").textContent=qt[Math.round(ot/45)%8]+"　"+String(ot).padStart(3,"0")+"°",s("needle").style.transform="rotate("+ot+"deg)",g=ot}s("height").textContent="高度  "+Math.round(pr(It.y))+" m",A.dataset.metres=It.toArray().map(qt=>pr(qt).toFixed(2)).join(","),A.dataset.position=It.toArray().map(qt=>qt.toFixed(3)).join(","),A.dataset.heading=String(ot),A.dataset.stair=a.stair?.route.id||"",A.dataset.ward=String(a.level),R==="atlas"&&q.update(It,ot),m=j}function V(j){if(!document.hidden){const Z=f?Math.min((j-f)*.001,.1):0;f=j,v(Z),u==="movie"?(n.walkField?.update(e.position,Z,!1),E&&(d=S&&!h.paused&&!h.seeking?h.currentTime:d+Z,(d>=60||S&&h.ended)&&(d=60,E=!1,D(),O()),F(),x=!0),x&&t.draw(d,!1,!E)):(k+=Z,u==="orbit"?l.update():a.tick(Z),n.walkField?.update(e.position,Z,u==="walk"),t.draw(k,!0)),(j-m>80||x)&&K(j),x=!1}requestAnimationFrame(V)}G("fly",0),V(performance.now()),o.hidden=!1,s("slate").hidden=!0}const HS=[[1,-3],[-1,3],[-5,-1],[5,1],[3,7],[-3,-7],[7,-5],[-7,5]],eI=`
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
}`;function nI(n,t,e,i,A,s,r){const{camera:o}=n,c=new te,p=new te,a=new te,l=new N,h=new ve,u={lastViewProjection:{value:new te},birdMotion:{value:null},currentColor:{value:t.texture},depthTex:{value:e},previous:{value:null},pixel:i,offset:{value:new Ot},slope:{value:new Ot},planes:{value:new Ot},prevClip:{value:c},trust:{value:0}},k=A(eI,u);let d=null,E=null,S=0,f=0,m=0,J=0;function y(){S=0,f=0}function I(T,M){y(),d&&(d.setSize(T,M),E.setSize(T,M))}function R(){y(),d&&(d.dispose(),E.dispose(),d=E=null,u.previous.value=null)}function g(T){o.updateMatrixWorld(!0),f&&(T<J||T-J>.15||o.position.distanceToSquared(l)>144||Math.abs(o.quaternion.dot(h))<.981||Math.abs(m-o.fov)>5)&&y(),d||(d=s(t.width,t.height),E=s(t.width,t.height)),m=o.fov,J=T,l.copy(o.position),h.copy(o.quaternion),a.copy(o.projectionMatrix),u.lastViewProjection.value.copy(p),u.birdMotion.value=n.birdMotion||null,c.multiplyMatrices(p,o.matrixWorld),p.multiplyMatrices(a,o.matrixWorldInverse),u.slope.value.set(1/a.elements[0],1/a.elements[5]),u.planes.value.set(o.near,o.near/o.far);const M=u.offset.value,b=S%HS.length;return f?(M.fromArray(HS[b]).multiplyScalar(1/16),S++):M.set(0,0),o.projectionMatrix.elements[8]+=2*M.x/t.width,o.projectionMatrix.elements[9]+=2*M.y/t.height,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),b*5%8/8}function x(){o.projectionMatrix.copy(a),o.projectionMatrixInverse.copy(a).invert(),u.previous.value=f?d.texture:t.texture,u.trust.value=f/(f+1),r(k,E,!1);const T=d;return d=E,E=T,f=Math.min(f+1,32),d}return{begin:g,resolve:x,reset:y,resize:I,release:R}}function YS(n){if(n.paneLight)return n.paneLight;const t=new Float32Array(256*4),e=new ls(t,32,8,pn,Pn);e.needsUpdate=!0;let i=null;const A=new de(0,0,0,-1),s=new de,r=new de,o={value:0};return n.updates.push((c,p)=>{const a=p.position;let l=18,h;for(const u of n.halls||[]){const k=Math.hypot(a.x-u.x,a.z-u.z)-u.r,d=Math.max(k,u.datum-a.y,a.y-u.datum-u.H);d<l&&(l=d,h=u)}o.value=h?1-De.smoothstep(l,2.25,17):0,h&&(i!==h&&(i=h,t.fill(0),h.panes.forEach((u,k)=>t.set(u,4*(k%h.bays+32*Math.floor(k/h.bays)))),e.needsUpdate=!0),A.set(h.x,h.datum,h.z,h.r),s.set(h.rot,h.bays,h.rise,h.H),r.set(h.hub,h.outer,h.damage?.angle||0,h.damage?1:0))}),n.paneLight={hallBays:{value:e},hallBounds:{value:A},hallInfo:{value:s},hallActive:o,hallShaft:{value:r}}}const FS=`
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
`,iI=FS+`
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
`,AI=FS+gS+`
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
}`,DS=`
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
`,{sin:QA,cos:Al,PI:ys,min:zS,max:Fp,floor:sI}=Math,Tr=(n,t,e)=>[t*QA(n),e,t*Al(n)],qo=(n,t,e)=>n+(t-n)*e,XS=(n,t,e)=>t.map((i,A)=>qo(i,e[A],n)),Vo=n=>.5-.5*Al(ys*n),_S=[[0,-26.18,74.4,126.28,-15,69.15,98.6,61.2,.28],[3.06,-11.68,84.72,116.73,-4.91,80.17,85.53,58,1.72],[5.66,1.2,92.19,104.26,-.36,89.76,59.61,56.68,.39],[7.5,4.12,92.86,92.21,-.11,90.48,48.15,57.7,-.97],[10.32,.66,86.34,72.54,-.05,84.83,46.96,61.53,-.74],[12.47,-1.9,82.23,58.16,.66,81.54,40.19,62.61,.66],[13.61,-1.72,81.92,51.25,.53,82.04,33.91,62.46,.72],[15,-.87,82.45,43.94,.48,87.12,25.22,65,.23]],$S=[n=>{const t=qo(.047,.278,n),e=Tr(t,134.29+.78*QA(n*ys),34.44+.91*n+1.23*n**3),i=Tr(.344+.144*n,132.9-4.94*n,36.71+3.4*n);return[...e,...i,59-5.8*n,-1.28+1.9*n]},n=>{const t=qo(.212,.553,n);return[...Tr(t,221+226*(1-(1-n)**1.54),87+58*n),...XS(n,[14,62,52],[4,45,8]),52-6.2*n,-1.57*(1-n)]},n=>{const t=xn[0].first,e=-5.09+39.69*n,i=.5*(e+Math.sqrt(e*e+9)),A=Vo(Fp(0,2*n-1)),s=t.a(e),r=t.bottom+26*i/t.length+2.31+.47*(1-Vo(n))+.95*A,o=Ge(s,t.R+.57*Al(3.7*n),r),c=Ge(t.a(e+14),t.R-.49-10.77*A,41.76+24.58*n-6.04*A);return[...o,...c,61.8-.5*n,1.04*QA(ys*n)]},n=>{const t=qo(.534,1.293,n),e=14.12-.85*QA(ys*n),i=59.84+6.99*n*n;return[-43.92+e*QA(t),i,94.09+e*Al(t),-44.55,64.49+1.95*n,93.21,60+1.73*n,0]},n=>Lp(n*7.5,_S).slice(1),n=>Lp((1+n)*7.5,_S).slice(1),n=>{const t=Tr(1.067-.361*n,32.23-5.23*n,82.11+1.18*n*n),e=XS(Vo(n),[6.26,82.51,15.19],[.06,87.44,6.63]);return[...t,...e,58.9+1.31*n,-.7*QA(ys*n)]},n=>{const t=1-(1-n)**1.53,e=qo(3.114,3.441,t),i=Tr(e,28.633-1.34*QA(n*ys),81.81+2.13*Vo(n)),A=Tr(e-.824,20.037,82.32+10.7*Vo(n));return[...i,...A,54.5+4.6*n,-.37*QA(ys*n)]}];function rI(n,t=n){const e=Fp(0,zS($S.length-1,sI(t/7.5+1e-6)));return $S[e](Fp(0,zS(1,n/7.5-e)))}function oI(n,t){const e=(i,A,s,r,o,c,p)=>{const a=(t+s)/A,l=a-Math.floor(a),h=r+Math.floor(a)*2.399963,u=(l-.5)*218,k=De.smoothstep(l,.07,.34)*(1-De.smoothstep(l,.68,.94));i.value.set(Math.sin(h)*o+Math.cos(h)*u,c+9*Math.sin(4.27*l+h),Math.cos(h)*o-Math.sin(h)*u,p*k)};e(n.cloudPuff,68,-22.69,-.228,128,52,.484),e(n.cloudWisp,89,42.75,1.07,92,92,.17)}const aI=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
`,td=`
#include <packing>
varying vec2 st;
uniform vec2 pixel;
uniform float jitter;
uniform mat4 invProj, worldCam;
uniform vec3 eye;
uniform sampler2D rawColor,depthTex;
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
`,lI=td+`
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
`,cI=td+DS+iI+`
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
   float marker=weight==1. && !empty && color.a<0.?color.a:weight;
   gl_FragColor=vec4(clamp(rgb,vec3(0.),vec3(32.))*weight,marker);
}
`,pI=`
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
}`,uI=`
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
`;function Co(n,t,e=!1,i={}){const A=new Ei(n,t,{type:Gi,depthBuffer:e,...i});return e&&(A.depthTexture=new ip(n,t,xA),A.depthTexture.minFilter=A.depthTexture.magFilter=Be),A}function sl(n,t){let e=0,i=1/t;for(;n>0;)e+=n%t*i,n=Math.floor(n/t),i/=t;return e}async function hI(n){const{renderer:t,light:e,camera:i,scene:A,time:s,sun:r,options:o}=n;let{width:c,height:p}=o;const{fps:a,quality:l,debug:h}=o,u=l==="live",k=l==="film",d=o.samples||1,E=Co(c,p,!0),S=Co(c,p,!1,{format:Xl,minFilter:Be,magFilter:Be}),f=Co(c,p),m=[4,16,48].map(rt=>Co(Math.ceil(c/rt),Math.ceil(p/rt))),J=new fe;J.setAttribute("position",new $t([-1,-1,0,3,-1,0,-1,3,0],3));const y=new ye(J);y.frustumCulled=!1;const I=new So(-1,1,1,-1,0,1),R=await fetch(window.AERO_FILES?.["cloud-volume.bin"]||"/assets/cloud-volume.bin"),g=new oh(new Uint8Array(await R.arrayBuffer()),128,128,128);g.format=pn,g.minFilter=g.magFilter=Mn,g.wrapS=g.wrapR=g.wrapT=IA,g.needsUpdate=!0;const x={...YS(n),pixel:{value:new Ot(1/c,1/p)},jitter:{value:0},eye:{value:i.position},cloudPuff:{value:new de},cloudWisp:{value:new de},time:s,cloudClock:{value:0},cloudStride:{value:1},sun:{value:r},worldCam:{value:i.matrixWorld},invProj:{value:i.projectionMatrixInverse},rawColor:{value:E.texture},depthTex:{value:E.depthTexture},aoTex:{value:S.texture},weather:{value:g},shade:{value:null},lightMatrix:{value:e.shadow.matrix},weight:{value:1/d},debugMode:{value:h==="ao"?1:h==="raw"?2:0},sprayActive:{value:o.only&&!o.only.includes("water")?0:1}},T=(rt,v,z={})=>new Ue({uniforms:v,vertexShader:aI,fragmentShader:rt,depthTest:!1,depthWrite:!1,blending:ji,...z}),M=T(lI,x,{defines:{LIVE_SAMPLES:u,AO_STEPS:u?9:k?16:12}}),b=T(cI,x,{transparent:!0,blending:$A,premultipliedAlpha:!0,defines:{LIVE_SAMPLES:u,SKY_STEPS:u?118:k?222:148,STEP_SCALE:u?"2.1":k?"1.0":"1.6",LIGHT_STEPS:u?5:k?6:5,AIR_STEPS:u?14:k?40:20}}),q=T(pI,{source:{value:f.texture},spacing:{value:new Ot},threshold:{value:1}}),U=T(uI,{smoothing:{value:0},source:{value:f.texture},glowA:{value:m[0].texture},glowB:{value:m[1].texture},glowC:{value:m[2].texture},t:{value:0},exposure:{value:.79},grain:{value:u?.0036:.008},pixel:x.pixel});function W(rt,v,z=!0){y.material=rt,t.setRenderTarget(v),z&&t.clear(),t.render(y,I)}const O=Array.from({length:d},(rt,v)=>[sl(v+1,2)-.5,sl(v+1,3)-.5,((v+.5)/d-.5)*o.shutter/a]),Q=O.reduce((rt,v)=>rt+v[0],0)/d,w=O.reduce((rt,v)=>rt+v[1],0)/d;let L=!1;t.autoClear=!1,t.setClearColor(0,0),t.info.autoReset=!1;const D=u?nI(n,f,E.depthTexture,x.pixel,T,Co,W):null;let tt=u;function At(rt){tt=u&&rt==="temporal",tt?D?.reset():D?.release()}function ft(rt,v=!1,z=!1){const ut=z?8:d,bt=tt&&ut===1;bt||D?.reset(),b.blending=ut===1?ji:$A,U.uniforms.smoothing.value=u&&!z?bt?-.326:1:0,x.weight.value=1/ut,t.info.reset();for(let Ut=0;Ut<ut;Ut++){const[G,Vt,Tt]=z?[sl(Ut+1,2)-.5,sl(Ut+1,3)-.5,0]:O[Ut],pt=rt+Tt;s.value=pt,x.cloudClock.value=pt,oI(x,pt),v?i.updateProjectionMatrix():Bp(i,pt,o.pose||(n.tour==="woodland"?rI(pt,rt):null));const ct=bt?D.begin(pt):0;if(ut>1){const Ht=i.projectionMatrix;Ht.elements[8]+=(G-Q)*2/c,Ht.elements[9]+=(Vt-w)*2/p,i.projectionMatrixInverse.copy(Ht).invert()}if(k&&d>1){const Ht=2.39996323*Ut,Jt=1.88*Math.sqrt((Ut+.5)/d),Kt=new N().crossVectors(r,new N(0,1,0)).normalize();Kt.applyAxisAngle(r,Ht).multiplyScalar(Jt),e.position.copy(e.target.position).addScaledVector(r,390).add(Kt),t.shadowMap.needsUpdate=!0}for(const Ht of n.updates)Ht(pt,i);n.reflect?.(),t.setRenderTarget(E),t.clear(),t.render(A,i),x.shade.value=e.shadow.map?.texture||null,x.jitter.value=bt?ct:Ut*.6180339887%1,W(M,S),W(b,f,ut>1&&Ut===0)}const F=bt?D.resolve():f;U.uniforms.source.value=F.texture;let lt=F;for(const Ut of m)q.uniforms.source.value=lt.texture,q.uniforms.spacing.value.set(1.19/lt.width,1.19/lt.height),q.uniforms.threshold.value=lt===F?1:0,W(q,Ut),lt=Ut;U.uniforms.exposure.value=.827+.16*(v?1-De.smoothstep(i.position.length(),115,175):De.smoothstep(rt,48,56)),U.uniforms.t.value=u?0:rt,W(U,null),L||(L=!0,console.log("Rendered "+JSON.stringify(t.info.render)+" / "+JSON.stringify(t.info.memory)))}function dt(rt,v){if(!(rt===c&&v===p)){D?.resize(rt,v),c=rt,p=v,t.setSize(c,p,!1),i.aspect=c/p,i.updateProjectionMatrix();for(const z of[E,S,f])z.setSize(c,p);m.forEach((z,ut)=>{const bt=[4,16,48][ut];z.setSize(Math.ceil(c/bt),Math.ceil(p/bt))}),x.pixel.value.set(1/c,1/p)}}return{draw:ft,resize:dt,setAntialias:At,resetHistory:()=>D?.reset(),uniforms:x,grade:U.uniforms}}const SI=`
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
`,dI=`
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
`+DS+`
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
`;function kI(n=To){const t=new fe,e=[],i=[],A=[],s=[],{cos:r,sin:o,PI:c}=Math;function p(a,l){for(let h=0;h<=a;h++){const[u,k,d,E,S,f=0,m=!1]=l(h/a),J=e.length/3;for(const y of[k,d]){const I=m?y:0,R=m?f:y;e.push(I*r(u)+R*o(u),n,-I*o(u)+R*r(u)),i.push(y-k,d-y),A.push(E,S)}h<a&&s.push(J,J+1,J+2,J+2,J+1,J+3)}}return p(1040,a=>{const l=a*2*c;return[l,Js(l)-.13,il(l)+.17,r(l),-o(l)]}),p(36,a=>[-.65,-2.61,2.61,-o(-.65),-r(-.65),139.23+a*27.33,!0]),t.setAttribute("position",new $t(e,3)),t.setAttribute("uv",new $t(i,2)),t.setAttribute("stream",new $t(A,2)),t.setIndex(s),t}function EI(){const n=new fe,t=[],e=[],i=[],A=[],s=544;for(let r=0;r<=s;r++){const o=r*Math.PI*2/s,c=Math.sin(o),p=Math.cos(o),a=SA(o),l=Pe(o);for(const u of[a-.34,l+.42])t.push(c*u,Jr,p*u),e.push(u-a,l-u),i.push(-p*.42+.92,c*.42+.64);const h=2*r;r<s&&A.push(h,h+1,h+2,h+2,h+1,h+3)}return n.setAttribute("position",new $t(t,3)),n.setAttribute("uv",new $t(e,2)),n.setAttribute("stream",new $t(i,2)),n.setIndex(A),n}async function ed(n,t,e){const i=e?Jr:To,{camera:A,scene:s,renderer:r,light:o}=n,c=new Ei(768,432,{type:Gi,depthBuffer:!0}),p=new te,a=new Hn,l={...t,toMirror:{value:p},reflection:{value:c.texture},hasMirror:{value:0},sources:{value:e?Fy.map(q=>new Ot(...q)):[...Ir,...dr.map(q=>q.end)].map(q=>new Ot(133.7*Math.sin(q),133.7*Math.cos(q)))},shallows:{value:(await n.tex("stone")).normalMap}},h=new Ue({vertexShader:SI,fragmentShader:dI,uniforms:l,side:Se,defines:{POOL:e,SKY_STEPS:64,LIGHT_STEPS:3,STEP_SCALE:"3.7"}}),u=new ye(e?EI():kI(),h);if(u.name=e?"Old oak • woodland pool":"Jade river • mirrored surface",e){let q;l.submerged={value:null},u.renderOrder=42,u.onBeforeRender=U=>{const W=U.getRenderTarget();if(!W)return;const{width:O,height:Q}=W;(!q||q.image.width!==O||q.image.height!==Q)&&(q?.dispose(),q=new Pk(O,Q),q.type=Gi,q.magFilter=q.minFilter=Mn,l.submerged.value=q),U.copyFramebufferToTexture(q)}}s.add(u);const k=new rA,d=new de,E=new de,S=new N,f=new N(0,1,0),m=new Ua,J=new te,y=e?39:165,I=new TA(new N(-y,i,-y),new N(y,i+.1,y)),R=new te,g=new N,x=new ve;n.quality==="live"&&a.layers.set(1);let T=-10,M=0;function b(){t.shade.value=o.shadow.map?.texture||null;const q=A.position;A.updateMatrixWorld(!0);const U=r.domElement.width,W=r.domElement.height,O=n.quality==="film"?1:Math.min(.7,1088/Math.max(U,W))/Math.sqrt(t.cloudStride.value),Q=Math.max(2,Math.round(U*O)),w=Math.max(2,Math.round(W*O));m.setFromProjectionMatrix(J.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));const L=Math.hypot(q.x,q.z),D=(ft,dt)=>L<ft&&(q.y-dt)*(146-L)<(ft-L)*(q.y-i),tt=e?L>87&&q.y<81.5:D(85,80.7)||D(112,57.7);if(!n.reflections||tt||q.y<i+.025||!m.intersectsBox(I)){l.hasMirror.value=0;return}if(l.hasMirror.value&&M===A.fov&&c.width===Q&&c.height===w){if(n.quality==="live"&&L>214&&n.mirrorDrawn&&Math.abs(n.time.value-T)<.055&&Math.abs(A.quaternion.dot(x))>.99955&&g.distanceToSquared(q)<1.44)return;const ft=Math.abs(n.time.value-T);if(ft<.1&&R.equals(A.matrixWorld)||n.quality==="live"&&ft<.032&&q.distanceToSquared(g)<.009&&Math.abs(A.quaternion.dot(x))>.99986)return}g.copy(q),x.copy(A.quaternion),c.setSize(Q,w),R.copy(A.matrixWorld),M=A.fov,T=n.time.value,a.position.copy(q),a.position.y=2*i-q.y,A.getWorldDirection(S),S.y*=-1,a.up.set(0,1,0).applyQuaternion(A.quaternion),a.up.y*=-1,a.lookAt(S.add(a.position)),a.updateMatrixWorld(!0),a.near=.06,a.far=A.far,a.fov=2*De.radToDeg(Math.atan(Math.tan(De.degToRad(A.fov)*.5)*1.09)),a.aspect=A.aspect,a.updateProjectionMatrix(),k.set(f,-i+.018).applyMatrix4(a.matrixWorldInverse),d.set(...k.normal.toArray(),k.constant);const At=a.projectionMatrix.elements;E.set((Math.sign(d.x)+At[8])/At[0],(Math.sign(d.y)+At[9])/At[5],-1,(1+At[10])/At[14]),d.multiplyScalar(2/d.dot(E)),At[2]=d.x,At[6]=d.y,At[10]=d.z+1,At[14]=d.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),p.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.setRenderTarget(c),r.clear(),r.render(s,a),n.mirrorDrawn=!0,r.setRenderTarget(null),l.hasMirror.value=1}return{water:u,reflect:b,uniforms:l}}async function mI(n,t){const e=[await ed(n,t,!1)];n.grove&&e.push(await ed(n,t,!0)),n.quality==="live"&&n.scene.traverse(i=>{!i.userData.interiorDetail&&!i.userData.noBake&&i.layers.enable(1)}),n.reflections=!0,n.waters=e,n.reflect=()=>{for(const i of e)i.water.visible=!1;n.mirrorDrawn=!1;for(const i of e)i.reflect();for(const i of e)i.water.visible=!0;t.shade.value=n.light.shadow.map?.texture||null}}function JI(n){const t=new fe,e=[],i=[],A=ce(5241718);for(let o=0;o<1376;o++){e.push(A(-11,11),A(-11,11),A(-11,11));const c=A(4,16)*1e-6,p=2*(2140-1.2)*9.81*c**2/(9*181e-7);i.push(p,A(.53,1.18))}t.setAttribute("position",new $t(e,3)),t.setAttribute("grain",new $t(i,2));const s=new Ue({depthWrite:!1,transparent:!0,blending:$A,uniforms:{sunDepth:{value:null},sunMatrix:{value:n.light.shadow.matrix},seconds:n.time},vertexShader:`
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
      }`}),r=new lo(t,s);r.frustumCulled=!1,r.name="Daylight • airborne dust",r.userData.noBake=!0,r.onBeforeRender=()=>s.uniforms.sunDepth.value=n.light.shadow.map?.texture||null,n.scene.add(r)}const{floor:gr,abs:Dp,min:nd,max:id}=Math,fI=new Set(["Herb garden / cover","Ward • grass"]),rl=[32,58,81];function yI(n){const t=rl.map(()=>new Map),e=(i,A)=>i*512+A;return n.updateMatrixWorld(!0),n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh)return;const A=i.material?.name,s=fI.has(A);if(!s&&A!=="Foundation / paving")return;const{index:r,attributes:o}=i.geometry,c=o.position;if(!r)return;const p=i.matrixWorld.elements[13],a=r.array;for(let l=0;l<a.length;l+=3){const h=a[l],u=a[l+1],k=a[l+2],d=p+c.getY(h),E=d>78?2:d>56?1:0;if(d<rl[E]-.85||d>rl[E]+(E?2.34:2.79))continue;const S=c.getX(h),f=c.getZ(h),m=c.getX(u)-S,J=c.getZ(u)-f,y=c.getX(k)-S,I=c.getZ(k)-f,R=m*I-y*J;if(Dp(R)<1e-8)continue;const g=c.getY(u)-c.getY(h),x=c.getY(k)-c.getY(h),T=(g*I-J*x)/R,M=(m*x-g*y)/R;if(Dp(T)+Dp(M)>2.05)continue;const b=gr(S+nd(0,m,y)),q=gr(S+id(0,m,y)),U=gr(f+nd(0,J,I)),W=gr(f+id(0,J,I));if((q-b+1)*(W-U+1)>60)continue;const O={x:S,y:d,z:f,a:I/R,b:-y/R,c:-J/R,d:m/R,dx:T,dz:M,soil:s},Q=t[E];for(let w=b;w<=q;w++)for(let L=U;L<=W;L++){const D=e(w,L),tt=Q.get(D);tt?tt.push(O):Q.set(D,[O])}}}),(i,A,s)=>{const r=t[i].get(e(gr(A),gr(s)));let o=!1,c=0,p=0,a=rl[i];const l=A*A+s*s;if(i===2&&l<45.7*45.7&&(a=77),i===2&&A*A+(s-36.6)**2<5.47**2&&(a=81.23),r)for(const h of r){const u=A-h.x,k=s-h.z,d=h.a*u+h.b*k;if(d<-1e-5||d>1.00001)continue;const E=h.c*u+h.d*k;if(E<-1e-5||E+d>1.00001)continue;const S=h.y+h.dx*u+h.dz*k;S<a||(a=S,c=h.dx,p=h.dz,o=h.soil)}return{y:a,dx:c,dz:p,soil:o}}}function II(){const n=new de(0,-1e3,0,0),t=n.clone();let e=!1;function i(A,s,r){const{x:o,y:c,z:p}=A;if(!r||s<=0){n.set(0,-1e3,0,0),t.copy(n),e=!1;return}const a=Math.hypot(o-n.x,p-n.z),l=e&&a<1.14?a/s:0,h=De.smoothstep(pr(l),.06,2.31),u=De.damp(n.w,h,9,s);n.set(o,c-yn,p,u),!e||a>1.14?t.copy(n):t.lerp(n,1-Math.exp(-6.4*s)),e=!0}return{foot:n,trail:t,update:i}}function xI(n,t,e){n.uniforms.treadFront={value:t.foot},n.uniforms.treadBack={value:t.trail};const i=e?`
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
  `)}const{PI:Mr,abs:Cn,sin:Ve,cos:an,hypot:Is,min:RI,max:TI,sqrt:gI,atan2:MI,floor:xs}=Math,Ri=Mr*2,NA=(n,t)=>t[xs(n(0,t.length))],ol=n=>n.map(t=>new Qt(t)),Ad=new N(0,1,0),zp=ol([7377976,6654260,8889158,7573294,8692284,7704651,5207080]),sd=ol([4352050,6856770,4355115,7377719,6194736,3765564,8890945]),Xp=ol([11036456,10047529,13929e3,14854962,13604392,9263146,9920826,12005907,13206297,12556092,10127927,7622705]),bI=ol([6781991,8750380,11632413,9596972,7499825,5459736]);function rd(){const n=[],t=[],e=[],i=[],A=[];function s(o,c,p,a,l,h,u){const k=n.length/3;return n.push(o,c,p),t.push(...a),e.push(...l),i.push(h,u),k}function r(){const o=new fe;for(const[c,p,a]of[["position",n,3],["normal",t,3],["color",e,3],["uv",i,2]])o.setAttribute(c,new $t(p,a));return o.setIndex(A),o.computeBoundingSphere(),o}return{vertex:s,index:A,finish:r}}function _p(n,t){const e=ce(n),{vertex:i,index:A,finish:s}=rd();for(let r=0;r<t;r++){const o=r*2.39996323+e(-.47,.47),c=Ve(o),p=an(o),a=e(.024,.155),l=a*c,h=a*p,u=e(.57,1.238)*(1-a*1.94),k=e(.032,.27)*(1+.9*a),d=e(.0074,.0185),E=e(.72,1.159),S=e(-.89,.89);let f;for(const[m,J,y,I,R]of[[0,0,-.123,1,.24],[1,.41,.42,.87,.73],[2,.76,.77,.54,1.07],[3,1,.89,0,1.44]]){const g=J*J*k,x=l+c*g,T=h+p*g,M=an(o+S*J),b=Ve(o+S*J),q=y*u,U=R*E,W=[U*(.72+.51*J*J),U,U*(.96-.37*J)],O=nn([-.36*c+S*.4,.69+.31*J,-.36*p]),Q=i(x-M*d*I,q,T+b*d*I,O,W,I?.08:.5,J);m===3?A.push(f,f+1,Q):(i(x+M*d*I,q,T-b*d*I,nn([O[0]+.46*M,O[1],O[2]-.46*b]),W,.92,J),m&&A.push(f,f+1,Q+1,f,Q+1,Q)),f=Q}}return s()}function $p(n){const{vertex:t,index:e,finish:i}=rd(),A=n===0?[0,.092,.15,.107,.213,.225,.128,.241,.222,.143,.179,.131,.081,0]:[0,.094,.155,.201,.222,.196,.168,.108,.051,0];for(let r=0;r<A.length;r++){const o=r/(A.length-1),c=A[r],p=n?.76:1;for(let a=-1;a<=1;a++){const l=c*p*(a<0?.96:1.06),h=a*l,u=.026*Ve(Mr*o)+.044*an(Mr*2.21*o)*o*o,k=.009+.036*Cn(a)*Ve(Mr*o)+u*.36+.084*(o-.47)**2,d=1+.18*o-.17*Cn(a)+.091*Ve(r*2+a),E=nn([a*-.28,1,.19*an(4.67*o)]),S=t(h+.037*Ve(Mr*o*1.28),k,o-.5,E,[d,d*(.91-.13*Cn(a)),d*.69],.5+h,o);r>0&&a>-1&&e.push(S-4,S-1,S,S-4,S,S-3)}}const s=t(-.014,.023,-.47,[0,1,0],[.54,.41,.19],.49,0);return t(.014,.023,-.47,[0,1,0],[.54,.41,.19],.51,0),t(.016,.019,-.698,[0,1,0],[.65,.42,.23],.5,0),e.push(s,s+1,s+2),i()}function od(n,t){const e=new jA({name:t?"Sward • lit blades":"Windfall • curled autumn leaves",vertexColors:!0,roughness:t?.881:.694,side:Se});return e.customProgramCacheKey=()=>(t?"sward-4":"litter-4")+(n.walkField?"-walk":""),e.onBeforeCompile=i=>{i.uniforms.meadowClock=n.time,i.vertexShader=`varying vec2 bladeUV;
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
    `),n.walkField&&xI(i,n.walkField,t),i.fragmentShader=`varying vec2 bladeUV;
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
    `)},e}function qI(){const n=new rr(.682,1.246).rotateX(-Mr*.5).translate(.024,-.006,.011),t=new Ue({transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,vertexShader:`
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
    `});return{g:n,material:t}}function ad(n,t){const e=new Map,i=t?19:26,A=t?[_p(9741,12),_p(6321,13),_p(1752,11)]:[$p(0),$p(1)],s=od(n,t),r=t?null:qI(),o=new hn;o.name=t?"Wild grass • instanced meadows":"Fallen leaves • stair, causeway and shore";const c=ce(t?51272:715852),p=new N,a=new N,l=new N,h=new ve,u=new ve,k=new te;let d=0;function E(f,m,J,y,I,R,g,x,T,M,b=1){const q=xs(f/i),U=xs(J/i),W=xs((m+6)/21),O=t||c()<.73?0:1,Q=q+U*100+W*1e4+O*1e5;let w=e.get(Q);w||(w={i:q,j:U,variant:O,entries:[],low:m,high:m},e.set(Q,w)),w.entries.push(f,m,J,y,I,R,g,x,T,M.r*b,M.g*b,M.b*b),w.low=RI(w.low,m),w.high=TI(w.high,m),d++}function S(){const f=[];for(const{i:R,j:g,variant:x,entries:T,low:M,high:b}of e.values()){const q=T.length/12,U=t?NA(c,A):A[x],W=new UA(U,s,q);W.name=s.name+" / "+R+" "+g,W.receiveShadow=!0,W.userData.noBake=!0;const O=new Qt;for(let L=0;L<q;L++){const D=xs(c(L,q))*12,[tt,At,ft,dt,rt,v,z,ut,bt,F,lt,Ut]=T.slice(D,D+12);if(D!==L*12)for(let G=0;G<12;G++)T[D+G]=T[L*12+G];p.set(tt,At,ft),h.setFromUnitVectors(Ad,l.set(-dt,1,-rt).normalize()).multiply(u.setFromAxisAngle(Ad,bt)),k.compose(p,h,a.set(v,z,ut)),W.setMatrixAt(L,k),W.setColorAt(L,O.setRGB(F,lt,Ut))}const Q=new N((R+.5)*i,(M+b)*.5,(g+.5)*i);W.boundingSphere=new rs(Q,Is(i*.71,(b-M)*.5)+1.97);let w;r&&(w=new UA(r.g,r.material,0),w.name="Leaf contact",w.instanceMatrix=W.instanceMatrix,w.count=q,w.boundingSphere=W.boundingSphere,w.userData.noBake=!0,o.add(w)),f.push({mesh:W,count:q,center:Q,imprint:w}),o.add(W)}e.clear(),n.scene.add(o);const m=t?20:31,J=t?114:108,y=n.quality==="live"?1:1.53,I=(R,g)=>{const x=g.position;for(const T of f){const M=x.distanceTo(T.center)/y,b=(1-.86*qe(m,72,M))*(1-qe(66,J,M));T.mesh.count=Math.round(T.count*b),T.mesh.visible=T.mesh.count>0,T.imprint&&(T.imprint.visible=M<45,T.imprint.count=T.mesh.count)}};return n.updates.push(I),{total:d,tiles:f,group:o}}return{add:E,finish:S}}function VI(n,t,e,i){const A=[[2,30,86.04,419e3],[1,90.2,113.4,242e3],[0,117.3,123.68,92e3],[2,26,46.21,128e3],[2,11,21,13400]];for(const[s,r,o,c]of A)for(let p=0;p<c;p++){const a=gI(i(r**2,o**2)),l=i(0,Ri),h=a*Ve(l),u=a*an(l);if(s===2&&((a<26?a>SA(l)+.25:a<Pe(l)-.18)||u>24&&(Cn(h)<4.94||Is(h,u-36.6)<5.74)||Er(h,u,.43)||a>38&&n.rooms.some(q=>uA(q,h,u,.15)||(h-q.x)**2+(u-q.z)**2<(q.r+.8)**2))||s===1&&fs.some(q=>uA(q,h,u,.17)||(h-q.x)**2+(u-q.z)**2<(q.r+.843)**2)||s===0&&Cn(Qi(l,-.65))*a<6.33||Yn(s,h,u,.17)||wA(s,a,l,.18))continue;const k=t(s,h,u),{y:d,dx:E,dz:S}=k;if(s===2&&d<Jr-.023||s===0&&d>32.48||s===1&&d>58.7)continue;const f=s===2&&a<46.78,m=f&&a>25?qe(.43,1.34,yr(h,u,a,l)):1;if(f&&m<.12&&i()>.025)continue;const J=.51+.174*Ve(.54*h+.23*u)+.174*Ve(.74*u-.42*h)+.106*an(.92*h+.77*u),y=.117*Ve(h*2.19-u*.56)+.081*an(h*4.54+u*2.51),I=J+y,R=k.soil||f;if(!R&&(I<.676&&!(s===2&&a>78)||i()>.572||s===1&&Cn(a-102.48)<2.3||s===0&&Cn(a-119.4)<1.3)||R&&i()>.43+.78*I*m)continue;const g=f&&Cn(d-Jr)<.273&&Cn(a-Pe(l))<.92,x=i(.716,1.235)*(R?1:.74),T=i(.227,.683)*(.58+I*.92)*(R?1:.57)*(g?1.787:1)*(.39+.61*m),M=.37,b=NA(i,f?sd:zp);e.add(h,d-.0035,u,E*M,S*M,x,T,x,i(0,Ri),b,i(.71,1.29)*(.78+.52*J))}for(const{tier:s,a:r,b:o,r:c,y:p}of KA)for(let a=0;a<2048;a++){const l=i(r,o),h=c+(a%2?1:-1)*i(1.16,2.48),u=h*Ve(l),k=h*an(l);if(wA(s,h,l,.48)||Yn(s,u,k,.09)||Cn((l-r)/(o-r)-.47)*c*Cn(o-r)<2||n.halls.some(J=>J.level===s&&(Is(J.x-u,J.z-k)<J.r+.81||uA(J,u,k,.53)))||n.fittings.some(J=>J.level===s&&Is(J.x-u,J.z-k)<J.r+.04))continue;const{y:d,dx:E,dz:S}=t(s,u,k);if(d>p+.52||d<p-.1)continue;const f=i(.413,.913),m=i(.064,.244)*(1.24+.56*Ve(l*c*2));e.add(u,d-.006,k,E*.46,S*.46,f,m,f,l+i(-1,1),NA(i,sd),i(.815,1.398))}for(let s of[-1,1])for(let r=0;r<7200;r++){const o=i(33.2,85.36),c=s*i(4.93,8.61),{y:p,dx:a,dz:l}=t(2,c,o);if(p<80.97||Is(c,o-36.6)<5.63)continue;const h=i(.57,1.09),u=i(.163,.48)*(1+.42*Ve(1.328*o));e.add(c,p-.012,o,a*.55,l*.55,h,u,h,i(0,Ri),NA(i,zp),i(.71,1.38))}}function CI(n,t,e,i){const A=(r,o,c,p,a,l,h=1,u=0)=>{const k=i(.095,.217)*h;e.add(r,o+.0041+u,c,p,a,k*i(.83,1.51),k*i(.63,1.57),k,l,NA(i,i()>.21?Xp:bI),i(.71,1.49))};function s(r,o,c,p=0,a=1){const l=Is(o,c),h=MI(o,c);if(r===2&&(l<Pe(h)+.14||l>86.61||n.rooms.some(J=>(o-J.x)**2+(c-J.z)**2<(J.r+.736)**2))||r===1&&(l<90.37||l>113.94||fs.some(J=>(o-J.x)**2+(c-J.z)**2<(J.r+.68)**2))||r===0&&(l<117.7||l>Js(h)-.48||Cn(Qi(h,-.65))*l<5.6)||Yn(r,o,c,.11)||wA(r,l,h,.06))return;const{y:u,dx:k,dz:d,soil:E}=t(r,o,c);if(r===2&&u<80.925||r===0&&l>124&&u<32.49||E&&i()>.32)return;const S=Is(o,c-36.6),f=r===2&&S<5.48&&([1.178,1.264,3.63,4.081,4.27,5.053,5.272].some(J=>Cn(J-S)<.089)||S<3.62)?.018:0,m=r===2&&c>30&&Cn(o)<4.32&&u<81.04?.091:0;A(o,u+f+m,c,k,d,i(0,Ri),a,p*.48)}for(const[r,o,c,p]of[[0,117.7,128.45,361],[1,90.37,113.9,585],[2,31,86.5,1122]])for(let a=0;a<p;a++){const l=i(0,Ri),h=i(o,c),u=h*Ve(l),k=h*an(l),d=.94+.78*Ve(l*6),E=i(.374,2.37),S=xs(i(5,29));for(let f=0;f<S;f++){const m=i(-1,1)*E,J=i(-1,1)*E*.35;s(r,u+m*an(d)+J*Ve(d),k-m*Ve(d)+J*an(d),i(.001,.014))}for(let f=0;f<5;f++)s(r,u+i(-5,5),k+i(-5,5))}for(let r=0;r<3710;r++){const o=i(31.48,85.92),p=(i()>.5?1:-1)*(4.267-i()**2.28*4.24);s(2,p,o,i()**2*.018,1.2)}for(const r of xn)for(const o of r.parts)if(o.type==="stairs")for(const c of o.run){const p=xs(i(1,c.deep?38:10));for(let a=0;a<p;a++){const l=o.a(i(c.from+.067,c.to-.072)),h=o.R+(i()<.5?1:-1)*(1.811-i()**2.87*1.799),[u,k,d]=Ge(l,h,c.y);A(u,k+8e-4,d,0,0,i(0,Ri),i(.714,1.02),i(0,.008))}}else for(let c=0;c<86;c++){const p=i(o.start,o.end),a=i(o.inner+.6,o.outer-.6),[l,h,u]=Ge(p,a,o.y);A(l,h+(o.exit?.056:.004),u,0,0,i(0,Ri))}for(const r of Ro)for(let o=0;o<206;o++){const c=i(126.92,141.1),p=(i()>.5?1:-1)*(2.027-i()**2.47*2.01),a=(Rr(c+.015)-Rr(c-.015))/.03;A(c*Ve(r)+p*an(r),Rr(c)+.003,c*an(r)-p*Ve(r),Ve(r)*a,an(r)*a,i(0,Ri))}}function UI(n,t){const i=new UA($p(0),od(n,!1),212);i.name="Falling leaves • oak and outer courts",i.receiveShadow=!0,i.frustumCulled=!1,i.userData.noBake=!0;const A=[];for(let c=0;c<212;c++){const p=t(0,Ri),a=c<134?t(17.4,78):t(91,128),l=a<32?Jr:a<88?81:a<115?58:32;A.push([Ve(p)*a,an(p)*a,l,t(0,47),t(.145,.227),t(12,21),t(.49,1.25)]),i.setColorAt(c,NA(t,Xp).clone().multiplyScalar(t(1.24,2.12)))}const s=new te,r=new ti,o=new N;n.updates.push(c=>{for(let p=0;p<212;p++){const[a,l,h,u,k,d,E]=A[p],S=u+c*E,f=S%d/d,m=S*1.41,J=k*qe(0,.042,f)*(1-qe(.946,1,f));r.set(.63*Ve(m*1.49),.76*m,.59*m+.41*an(m)),s.makeRotationFromEuler(r).scale(o.setScalar(J)),s.setPosition(a+Ve(m)*.47+Ve(S*.67)-f*3.4,h+.08+(1-f)*d*.718+.11*an(m*1.73),l+.432*an(S*.823)+.57*Ve(m*.842)+f*2.3),i.setMatrixAt(p,s)}i.instanceMatrix.needsUpdate=!0}),n.scene.add(i)}function jI(n,t){const e=ce(922713);for(const i of Xa)for(let A=0;A<1220;A++){const s=e(142,i.end-1),[r,o]=Jo(i,s),c=A%2?r+e(.16,1.15):o-e(.16,1.15);if(Cn(c)<1.52)continue;const[p,a,l]=Qp(i.a,c,s);if(A%4===1){const h=e(.076,.216);t.add(p,a+.012,l,0,0,h,h*.77,h,e(0,Ri),NA(e,Xp),.721)}else{const h=e(.36,.836);n.add(p,a-.01,l,0,0,h,e(.11,.46),h,e(0,Ri),NA(e,zp),.726)}}}function WI(n){const t=performance.now();n.quality==="live"&&(n.walkField=II());const e=n.soil=yI(n.scene),i=ad(n,!0),A=ad(n,!1);VI(n,e,i,ce(12771193)),CI(n,e,A,ce(940021)),jI(i,A),UI(n,ce(231981)),n.light&&JI(n);const s=i.finish(),r=A.finish();n.scatter={grass:s,fallen:r},console.log("Scatter: "+s.total+" grass clumps in "+s.tiles.length+" tiles, "+r.total+" leaves, "+Math.round(performance.now()-t)+"ms")}const GI="void main(){gl_Position=vec4(position.xy,0.,1.);}",ld=`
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
`,KI=ld+`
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
`,wI=ld+`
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
`;function OI(n,t,e,i,A,s){const{renderer:r}=n,o=matchMedia("(pointer:coarse)").matches,c=o?64:128,p=o?16:36,a={GRID:c,VIEWS:e.length,COLS:i,ROWS:A,SPAN:s.toFixed(1),RAYS:p},l=new rr(2,2),h=new So(-1,1,1,-1,0,1);function u(S,f){const m=new Ei(c*16,c*c/16,{type:Gi,depthBuffer:!1}),J=Object.fromEntries(Object.entries(f).map(([R,g])=>[R,{value:g}])),y=new Ue({defines:a,uniforms:J,vertexShader:GI,fragmentShader:S,depthTest:!1,depthWrite:!1}),I=new ye(l,y);return I.frustumCulled=!1,r.setRenderTarget(m),r.render(I,h),r.setRenderTarget(null),y.dispose(),m}const k=u(KI,{field:t.texture,images:e}),d=Array.from({length:p},(S,f)=>{const m=2*(f+.5)/p-1,J=2.3999632*f,y=Math.sqrt(1-m*m);return new N(y*Math.sin(J),m,y*Math.cos(J))}),E=u(wI,{voxels:k.texture,axis:d});return k.dispose(),l.dispose(),n.indirect={value:1},n.bounceVolume=E,console.log("Diffuse GI: "+c+"³ cells, "+p+" directions"),`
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
  `}function ZI(n){const t=new a0({color:n.color,vertexColors:n.vertexColors,map:n.map||null,side:n.side,alphaTest:n.alphaTest,shadowSide:n.shadowSide,emissive:n.emissive||0,emissiveIntensity:n.emissiveIntensity??1});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 lit=reflectedLight.directDiffuse+.26*reflectedLight.indirectDiffuse+totalEmissiveRadiance;
      gl_FragColor=vec4(lit,1.-gl_FragCoord.z);
    `)},t}const QI=`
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
`,NI=`
  // Capillary moisture around watercourses, and sheltered plinths at grade.
  float distanceToGrade=min(abs(worldP.y-33.),min(abs(worldP.y-58.),abs(worldP.y-81.)));
  float dampBase=(1.-smoothstep(.12,1.58,distanceToGrade))*(1.-smoothstep(.14,.68,exposure));
  float habitat=max(puddle,.708*dampBase)*smoothstep(-.44,.19,worldN.y);
  vec3 nap=texture2D(mossFiber,(worldP.xz+worldP.y*vec2(.43,.88))*.587).rgb;
  float patchiness=smoothstep(.53,.692,.48*silt.r+.22*silt.b+.18*speck+.33*habitat);
  float matCover=habitat*patchiness;
  diffuseColor.rgb=mix(diffuseColor.rgb,nap*vec3(.67,.971,.53),matCover*.881);
  roughnessFactor=mix(roughnessFactor,.929,matCover);
`;function PI(n){const{renderer:t,scene:e,options:i}=n;if(i.debug==="flat")return;const A=i.quality==="live",s=A?4:8,r=A?4:6,o=s*r,c=A?640:i.quality==="film"?1024:768,p=208,a=30,l=a+2*p,h=performance.now(),u=new Ei(c*s,c*r,{type:Gi,format:pn,minFilter:Be,magFilter:Be,generateMipmaps:!1,depthBuffer:!0}),k=new Map,d=new Map,E=x=>(k.has(x)||k.set(x,ZI(x)),k.get(x)),S=[],f=new Set;e.traverse(x=>{if(x.isPoints&&x.visible){S.push(x),x.visible=!1;return}if(!x.isMesh)return;const T=Array.isArray(x.material)?x.material:[x.material];for(const M of T)M.isMeshStandardMaterial&&f.add(M);x.visible&&(x.userData.noBake||T.every(M=>M.transparent||M.isShaderMaterial))?(S.push(x),x.visible=!1):x.visible&&(d.set(x,x.material),x.material=Array.isArray(x.material)?T.map(E):E(x.material))});const m=new So(-p,p,p,-p,a,l),J=new N(0,33,0);t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0,t.autoClear=!1,t.setClearColor(0,0),t.setRenderTarget(u),t.clear();const y=[],I=[];for(let x=0;x<o;x++){const T=(x+.5)/o*2-1,M=Math.sqrt(1-T**2),b=2.399963229728653*x,q=new N(M*Math.sin(b),T,M*Math.cos(b));m.position.copy(J).addScaledVector(q,p+a),m.lookAt(J),m.updateMatrixWorld();const U=new te().multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),W=new te().set(.5/s,0,0,(x%s+.5)/s,0,.5/r,0,(Math.floor(x/s)+.5)/r,0,0,-.5,.5,0,0,0,1);y.push(W.multiply(U)),I.push(q),u.viewport.set(c*(x%s),c*Math.floor(x/s),c,c),t.setRenderTarget(u),t.render(e,m)}t.setRenderTarget(null),t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0;for(const[x,T]of d)x.material=T;for(const x of S)x.visible=!0;for(const x of k.values())x.dispose();const R=OI(n,u,y,s,r,p*2)+`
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
  `,g=YS(n);for(const x of f){const T=/Ashlar|limestone|Plinths|coping|paving|Bentwood|bronze|Lead \/|Hanging ivy|Oxidised|Seasoned oak|Dyed flax/.test(x.name),M=n.dustPattern&&n.mossFiber&&/Ward • (stone|cut|masonry|floor|cliff|pale)|Ashlar|limestone|Plinths|paving/.test(x.name),b=n.dustPattern&&/Ward • (stone|cut|masonry|floor|cliff|pale|bronze)|Ashlar|limestone|Plinths|paving|bronze|Lead \/|Oxidised|Seasoned oak|Worn gold|Night jade|Bentwood/.test(x.name),q=x.onBeforeCompile,U=x.customProgramCacheKey();x.onBeforeCompile=function(W,O){q.call(this,W,O),W.uniforms.pondClock=n.time,W.uniforms.skyVisibility={value:u.texture},W.uniforms.scatterField={value:n.bounceVolume.texture},W.uniforms.giStrength=n.indirect,W.uniforms.skyProject={value:y},W.uniforms.skyVector={value:I},T&&Object.assign(W.uniforms,g),M&&(W.uniforms.mossFiber={value:n.mossFiber}),b&&(W.uniforms.dustPattern={value:n.dustPattern}),W.fragmentShader=(M?`uniform sampler2D mossFiber;
`:"")+(b?`uniform sampler2D dustPattern;
`:"")+R+(T?AI+`
`:"")+W.fragmentShader.replace("#include <lights_physical_fragment>",`
        vec3 worldP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 worldN=normalize((vec4(normal,0.)*viewMatrix).xyz);
        vec3 openSky=skyFill(worldP,worldN);
        ${b?QI:""}
        ${M?NI:""}
        #include <lights_physical_fragment>
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=openSky;
        vec3 bounced=indirectAt(worldP,worldN);
        reflectedLight.indirectDiffuse+=material.diffuseColor*giStrength*
          (bounced*(1.62-.55*openSky.g)+clearingBounce(worldP,worldN));
        ${T?"vec3 filterSun; reflectedLight.indirectDiffuse+=material.diffuseColor*lanternFill(worldP,worldN,filterSun); reflectedLight.directDiffuse*=filterSun; reflectedLight.directSpecular*=filterSun;":""}
        reflectedLight.indirectSpecular*=mix(vec3(.15),vec3(1.),openSky);
      `)},x.customProgramCacheKey=()=>U+"/ambient"+o+(T?"room":"open")+(b?"dust":"")+(M?"moss":""),x.needsUpdate=!0}n.lightField=u,console.log("Sky atlas: "+o+" directions, "+f.size+" materials ("+Math.round(performance.now()-h)+" ms)")}const cd=Object.assign({"./life.js":()=>Promise.resolve().then(()=>Cy),"./ramparts.js":()=>Promise.resolve().then(()=>mx),"./towers.js":()=>Promise.resolve().then(()=>f2),"./tree.js":()=>Promise.resolve().then(()=>q2),"./water.js":()=>Promise.resolve().then(()=>Z2)}),LI=document.querySelector("#film");document.querySelector("#slate");function Uo(n,t){document.querySelector("#status").textContent=n,document.querySelector("progress").value=t}function BI(n,t){const e=new Map,i=new S0;async function A(s,r){const o=s+"-"+r+".jpg",c=await i.loadAsync(window.AERO_FILES?.[o]||"/assets/"+o);return c.wrapS=c.wrapT=IA,c.anisotropy=Math.min(t?4:12,n.capabilities.getMaxAnisotropy()),r==="Diffuse"&&(c.colorSpace=Ln),c}return async function(r,o=1,c=1){e.has(r)||e.set(r,Promise.all(["Diffuse","nor_gl","Rough"].map(h=>A(r,h))));const[p,a,l]=(await e.get(r)).map(h=>{const u=h.clone();return u.repeat.set(o,c),u});return{map:p,normalMap:a,roughnessMap:l}}}function vI(n){const i=new Float32Array(524288),A=new N,s=new Qt(.25,.47,.87),r=new Qt(.53,.49,.44);for(let c=0;c<256;c++)for(let p=0;p<512;p++){const a=Math.PI*((c+.5)/256-.5),l=2*Math.PI*((p+.5)/512-.5);A.set(Math.cos(a)*Math.cos(l),Math.sin(a),Math.cos(a)*Math.sin(l));const h=Math.max(0,A.dot(n)),u=1-Math.abs(A.y),k=(c*512+p)*4,d=r.clone().lerp(s,De.smoothstep(A.y,-.28,.67));d.addScalar(u*u*.36);const E=Math.pow(h,75)*1.8+Math.pow(h,3200)*14;i[k]=d.r+E,i[k+1]=d.g+E*.82,i[k+2]=d.b+E*.63,i[k+3]=1}const o=new ls(i,512,256,pn,Pn);return o.mapping=sa,o.colorSpace=ns,o.needsUpdate=!0,o}function HI(n){function t(e,i,A,s,r){const o=new ye(new Ap(e,i,s-A,80),new jA({color:r}));o.position.y=(s+A)*.5,o.castShadow=o.receiveShadow=!0,n.add(o)}t(142,142,0,32,8878179),t(115,115,32,58,9011832),t(88,88,58,81,7301470),t(142,86,-16,0,5129014),t(86,13,-104,-16,4602153),t(74,74,81,113,15326666),t(61,95,120,167,2182188)}async function YI(){const n=window.AEROLITH||{width:1600,height:900,fps:24,samples:1,shutter:0,quality:"live",seed:147},t=n.quality==="live",e=new Rf({canvas:LI,alpha:!1,powerPreference:"high-performance",antialias:!1,preserveDrawingBuffer:!1});e.setSize(n.width,n.height,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Ul,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=e.getContext(),A=i.getExtension("WEBGL_debug_renderer_info");console.log("WebGL: "+(A?i.getParameter(A.UNMASKED_RENDERER_WEBGL):"WebGL 2")),e.debug.onShaderError=(f,m,J,y)=>{const I=[f.getProgramInfoLog(m),f.getShaderInfoLog(J),f.getShaderInfoLog(y)].filter(Boolean).join(`
`);throw window.aeroError=I,new Error("Shader link: "+I)};const s=new Hn(45,n.width/n.height,.45,2700);Bp(s,0);const r=new Gk,o=new N(.753,.58,.365).normalize(),c=new m0(new Qt(1,.848,.635),8.8);c.castShadow=!0;const p=new N(0,34,0);c.target.position.copy(p),c.position.copy(o).multiplyScalar(390).add(p);const a=t?4096:8192;c.shadow.mapSize.set(a,a),Object.assign(c.shadow.camera,{left:-204,right:204,bottom:-196,top:196,near:85,far:735}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.055,c.shadow.bias=-48e-6,c.shadow.radius=1.5,r.add(c,c.target),r.add(new d0(new Qt(.6,.75,1),new Qt(.54,.58,.75),.68)),r.environment=vI(o),r.environmentIntensity=.64;const l={scene:r,camera:s,renderer:e,light:c,sun:o,options:n,quality:n.quality,seed:n.seed,tour:n.tour||"classic",tex:BI(e,t),time:{value:0},updates:[]},h=n.only?.split(",");h?.includes("block")&&HI(r),Uo("绘制云海",13);const u=hI(l),k=["ramparts","towers","tree","water","life"].filter(f=>!h||h.includes(f));let d=0;await Promise.all(k.map(async f=>{const m="./"+f+".js";if(!cd[m]){console.log("No module: "+m);return}const J=await cd[m](),y=performance.now(),I=J["build"+f[0].toUpperCase()+f.slice(1)],R=await I(l);typeof R=="function"&&l.updates.push(R),console.log("Geometry "+f+" ready after "+Math.round(performance.now()-y)+"ms"),Uo("构筑城墙与庭院",16+Math.round(++d/k.length*63))})),l.grove&&l.wards&&WI(l);const E=await u;k.includes("water")&&await mI(l,E.uniforms),Uo("计算日照与反弹光",84),PI(l),Uo("生成水面倒影",94),e.shadowMap.needsUpdate=!0;const S=new Uint8Array(n.width*n.height*4);window.getFrame=async(f,m)=>{E.draw(f),i.readPixels(0,0,n.width,n.height,i.RGBA,i.UNSIGNED_BYTE,S);const J=i.getError();if(J||i.isContextLost())throw Error("WebGL error "+J+" on frame "+m);return S},window.aeroReady="Ready. "+r.children.length+" objects.",!window.AEROLITH&&(await new Promise(f=>requestAnimationFrame(f)),tI(l,E))}YI().catch(n=>{console.error(n),window.aeroError=n.stack||String(n),Uo("无法加载场景，请检查浏览器的 WebGL 2 和硬件加速。"+n.message,0)});const Ke=Math.PI,ee=2*Ke,{sin:kt,cos:Gt,sqrt:pd,abs:Un,pow:al,min:ll,max:Pi,atan2:ud,floor:ln}=Math,cl=(n=0,t=0,e=0)=>new N(n,t,e),Ze=(n,t,e)=>[kt(n)*t,e,Gt(n)*t],jo=(n,t,e,i)=>[t*Gt(n)+i*kt(n),e,i*Gt(n)-t*kt(n)],Fe=(n,t=0,e=0,i=0)=>[n[0]+t,n[1]+e,n[2]+i],Fn=(n,t,e)=>n+(t-n)*e,hd=(n,t,e)=>[Fn(n[0],t[0],e),Fn(n[1],t[1],e),Fn(n[2],t[2],e)],Ti=(n,t)=>typeof n=="number"?n*t:[n[0]*t,n[1]*t,n[2]*t],PA=n=>ud(kt(n),Gt(n)),tu=n=>Pi(0,ll(1,n)),gi=n=>tu(n)**2*(3-2*tu(n));function eu(n){let t=n|0;return(e=0,i=1)=>(t^=t<<13,t^=t>>>17,t^=t<<5,Fn(e,i,(t>>>0)/4294967296))}function FI(){const t=eu(19203),e=new Uint8Array(512*512*4),i=new Float32Array(512*512);for(let r=0;r<i.length;r++)i[r]=t();function A(r,o,c,p){const a=r*c/512,l=o*c/512,h=ln(a),u=ln(l),k=gi(a-h),d=gi(l-u),E=h&c-1,S=h+1&c-1,f=(u&c-1)*512+p,m=(u+1&c-1)*512+p;return Fn(Fn(i[f+E],i[f+S],k),Fn(i[m+E],i[m+S],k),d)}for(let r=0,o=0;r<512;r++)for(let c=0;c<512;c++,o+=4){for(let p=0;p<3;p++){let a=0;for(let l=4,h=.36;l<=256;l*=2,h*=.71)a+=h*(A(c,r,l,29371*p)-.5);e[o+p]=255*tu(a*1.48+.5)}e[o+3]=255}const s=new ls(e,512,512,pn);return s.wrapS=s.wrapT=IA,s.magFilter=Mn,s.minFilter=w1,s.generateMipmaps=!0,s.needsUpdate=!0,s}function DI(n,t,e){n.onBeforeCompile=i=>{i.uniforms.uWeatherWard={value:t},i.uniforms.uLichenWard={value:e};const A=`varying vec3 wardW; varying vec3 wardN;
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
    `)},n.customProgramCacheKey=()=>"wardAge3"}async function zI({tex:n,time:t}){const e=["stone","cliff","brick","floor","moss","bark","grass","ivory"],i=Object.fromEntries(await Promise.all(e.map(async c=>[c,await n(c)]))),A=FI(),s={};function r(c,p,a,l,h,u=0,k={}){const d=new jA({name:"Ward • "+c,color:l,roughness:h,metalness:u,vertexColors:!0,shadowSide:Se,...a,...k});return d.userData.meters=p,s[c]=d,d}for(const[c,p,a,l,h]of[["stone",4.35,"stone",new Qt(1.78,2.1,2.14),1.1],["cut",3.7,"stone",new Qt(1.8,2.05,2.55),1.14],["masonry",3.5,"brick",new Qt(1.34,1.56,1.74),1.15],["cliff",6.1,"cliff",new Qt(.45,.84,1.62),1.93],["floor",3.2,"floor",new Qt(1.12,1.26,1.37),1],["pale",3.4,"ivory",12169879,.85]]){const u=r(c,p,i[a],l,1);u.normalScale.setScalar(h),DI(u,A,i.moss.map)}r("moss",2.9,i.moss,10014574,1),r("grass",2.7,i.grass,9419906,1),r("bark",2.1,i.bark,new Qt(1.11,1.23,1.27),1),r("bronze",1,{},9074274,.55,.62),r("shadow",1,{},988698,.86,.05),MS(r("glass",1,{},16777215,.46,.047,{envMapIntensity:.23}),!0);const o=r("plants",1,{},16777215,.84,0,{side:Se});return o.onBeforeCompile=c=>{c.uniforms.wardT=t,c.uniforms.wardLeaves={value:A},c.vertexShader=`uniform float wardT;varying vec2 wardLeavesUV;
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
    `)},o.defines={USE_UV:""},o.customProgramCacheKey=()=>"wardHerbs2",s}class XI{constructor(t){this.mat=t,this.scale=1/t.userData.meters,this.pos=[],this.uv=[],this.color=[],this.idx=[]}get count(){return this.pos.length/3}vert(t,e,i=0,A=0){const s=this.count;return this.pos.push(...t),this.uv.push(i*this.scale,A*this.scale),typeof e=="number"?this.color.push(e,e,e):this.color.push(...e),s}quad(t,e,i,A,s=1,r="xy",o=null){const c=this.count,p=r[0]==="x"?0:2,a=r[1]==="y"?1:2;this.vert(t,o?o[0]:s,t[p],t[a]),this.vert(e,o?o[1]:s,e[p],e[a]),this.vert(i,o?o[2]:s,i[p],i[a]),this.vert(A,o?o[3]:s,A[p],A[a]),this.idx.push(c,c+1,c+2,c,c+2,c+3)}triangle(t,e,i,A=1){const s=this.count;this.vert(t,A,t[0],t[1]),this.vert(e,A,e[0],e[1]),this.vert(i,A,i[0],i[1]),this.idx.push(s,s+1,s+2)}strip(t,e,i,A=!1){for(let s=0;s<i;s++){const r=t+s,o=e+s;A?this.idx.push(r,o,r+1,o,o+1,r+1):this.idx.push(r,r+1,o,o,r+1,o+1)}}transform(t,e){const i=this.pos;for(let A=3*t;A<i.length;A+=3){const s=e(i[A],i[A+1],i[A+2]);i[A]=s[0],i[A+1]=s[1],i[A+2]=s[2]}}box(t,e,i,A,s,r,o=1){const c=t-A/2,p=t+A/2,a=e-s/2,l=e+s/2,h=i+r/2,u=i-r/2;this.quad([c,a,h],[p,a,h],[p,l,h],[c,l,h],o),this.quad([p,a,u],[c,a,u],[c,l,u],[p,l,u],o),this.quad([p,a,h],[p,a,u],[p,l,u],[p,l,h],o,"zy"),this.quad([c,a,u],[c,a,h],[c,l,h],[c,l,u],o,"zy"),this.quad([c,l,h],[p,l,h],[p,l,u],[c,l,u],o,"xz"),this.quad([c,a,u],[p,a,u],[p,a,h],[c,a,h],o,"xz")}ring(t,e,i=0,A=ee,s=0,r=0){for(let o=1;o<t.length;o++){const[c,p,a=1]=t[o-1],[l,h,u=a]=t[o],k=this.count;for(const[d,E,S]of[[c,p,a],[l,h,u]])for(let f=0;f<=e;f++){const m=i+A*f/e,J=[s+kt(m)*d,E,r+Gt(m)*d];Un(h-p)>.15*Un(l-c)?this.vert(J,S,m*Pi(c,l),E+Math.sign(h-p)*(d-c)*.21):this.vert(J,S,J[0],J[2])}this.strip(k,k+e+1,e)}}geometry(){const t=new fe;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("uv",new $t(this.uv,2)),t.setAttribute("color",new $t(this.color,3)),t.setIndex(this.idx),t.computeVertexNormals(),t.computeBoundingSphere(),t}}class Li{constructor(t){this.batches=Object.keys(t).map(e=>this[e]=new XI(t[e]))}mark(){return this.batches.map(t=>t.count)}move(t,e=null){this.batches.forEach((i,A)=>i.transform(e?e[A]:0,t))}flush(t,e,i=null){if(!(i&&!i.length)){for(const A of this.batches)if(A.idx.length){const s=A.geometry(),r=A.mat,o=i?new UA(s,r,i.length):new ye(s,r);i&&i.forEach(({matrix:c,col:p},a)=>{o.setMatrixAt(a,c),o.setColorAt(a,new Qt(p,p,p))}),o.name=e+" | "+r.name,o.receiveShadow=o.castShadow=!0,t.add(o)}}}}function kA(n,t,e,i=1,A=0,s=1){const r=new te().makeRotationY(n+A);return r.scale(cl(s,s,s)),r.setPosition(...Ze(n,t,e)),{matrix:r,col:i}}function Wo(n,t,e,i,A,s=0,r=12){const o=(A*A-i*i)/(2*i),c=i+o+s,p=Math.acos(o/c),a=[[n-i-s,t]];for(let l=0;l<=r;l++){const h=p*l/r;a.push([n+o-c*Gt(h),e+c*kt(h)])}for(let l=r-1;l>=0;l--){const h=p*l/r;a.push([n-o+c*Gt(h),e+c*kt(h)])}return a.push([n+i+s,t]),a}function On(n,t,e,i=12){let A=null,s=0,r=0,o=0;for(const[c,p,a=1]of e){const l=Wo(...t,c,i);if(A){const h=n.count,u=o+Math.hypot(p-s,c-r);for(const[k,d,E]of[[A,s,o],[l,p,u]]){let S=0;for(let f=0;f<k.length;f++){const[m,J]=k[f];f&&(S+=Math.hypot(m-k[f-1][0],J-k[f-1][1])),n.vert([m,J,d],a,E,S)}}n.strip(h,h+l.length,l.length-1),o=u}A=l,s=p,r=c}}function Mi(n,t,e,i=1,A=12){const s=Wo(...t,0,A),r=n.count;for(const[o,c]of s)n.vert([o,c,e],i,(o-t[0])/(2*t[3]),(c-t[1])/(2*t[3]));for(let o=1;o<s.length-1;o++)n.idx.push(r,r+o+1,r+o)}function _I(n,t,e,i,A){const s=l=>l.map(([h,u])=>new Ot(h,u)),r=s(Wo(...t)),o=e.map(l=>s(Wo(...l,0,8))),c=hp.triangulateShape(r,o),p=[...r,...o.flat()],a=n.count;for(const{x:l,y:h}of p)n.vert([l,h,i],A,l,h);for(const[l,h,u]of c)n.idx.push(a+l,a+h,a+u)}function pl(n,t,e,i,A,s,r=1){e>t&&A>i&&n.quad([t,i,s],[e,i,s],[e,A,s],[t,A,s],r)}function nu(n,t,e,i,A,s,r,o=1,c=12){const p=Wo(...t,0,c);pl(n,e,p[0][0],A,s,r,o),pl(n,p.at(-1)[0],i,A,s,r,o),pl(n,p[0][0],p.at(-1)[0],A,t[1],r,o);for(let a=1;a<p.length-2;a++){const[l,h]=p[a],[u,k]=p[a+1];n.quad([l,h,r],[u,k,r],[u,s,r],[l,s,r],o)}}function $I(n,t,e,i,A,s=1,r=20){const o=n.count;for(let c=0;c<r;c++){const p=ee*c/r;n.vert([t+Gt(p)*A,e+kt(p)*A,i],s,Gt(p)*A,kt(p)*A)}for(let c=1;c<r-1;c++)n.idx.push(o,o+c,o+c+1)}function Go(n,t,e,i,A,s,r,o=1,c=28){const p=n.count;n.ring([[s,i-r,o],[s,i,o],[A,i,o],[A,i-r,o]],c),n.transform(p,(a,l,h)=>[t+a,e-h,l])}function br(n,t,e,i,A,s,r=1,o=9){n.ring([[1.58*s,e,.74*r],[1.6*s,e+s*.55,.95*r],[1.34*s,e+s*.82,r],[1.34*s,e+s*1.23,r],[s,e+s*1.42,.72*r],[s,A-s*1.7,r],[1.27*s,A-s*1.52,r],[1.29*s,A-s*1.2,r],[1.18*s,A-s*1.1,.8*r],[1.62*s,A-s*.38,.92*r],[1.62*s,A,r],[.01,A,r]],o,0,ee,t,i)}function tx(n,t,e,i,A,s,r,o,c=!1){const[p,,a,l,h]=t,u=(h*h-l*l)/(2*l),k=u+l;for(const d of[-1,1])for(let E=0;E<r;E++){let y=function(T,M,b){const q=Math.acos(u/(k+T))*M;return[p+d*((k+T)*Gt(q)-u),a+(k+T)*kt(q),b]};if(c&&(d<0&&E>r-4||d>0&&E===5))continue;const S=(E+.012)/r,f=(E+.988)/r,m=o(.76,1.08),J=o(-.032,.035)+(E===r-1?.1:0),I=(T,M)=>[y(e+T,S+T*.08,M),y(i-T,S+T*.08,M),y(i-T,f-T*.08,M),y(e+T,f-T*.08,M)],R=I(0,A),g=I(0,s-.055+J),x=I(.045,s+J);d<0&&(R.reverse(),g.reverse(),x.reverse()),n.quad(...x,m);for(let T=0;T<4;T++){const M=(T+1)%4;n.quad(g[T],g[M],x[M],x[T],m*.93),n.quad(R[T],R[M],g[M],g[T],m*.75)}}}function Sd(n,t,e,i,A,s=6){$I(n.glass,t,e,i,A,1,32),Go(n.pale,t,e,i+.28,A*.92,A*1.12,.31,1,32),Go(n.cut,t,e,i+.36,A*1.13,A*1.23,.24,1,32),Go(n.bronze,t,e,i+.18,A*.21,A*.27,.17,1,16);for(let r=0;r<s;r++){const o=r*ee/s,c=.6*A,p=t+Gt(o)*c,a=e+kt(o)*c,l=c*kt(Ke/s);Go(n.pale,p,a,i+.24,l*.84,l*1.055,.21,.87,12);const h=n.bronze.count;n.bronze.box(0,A*.6,i+.095,A*.048,A*.68,.1),n.bronze.transform(h,(u,k,d)=>[t+kt(o)*k+Gt(o)*u,e+Gt(o)*k-kt(o)*u,d])}}function ex(n,t,e,i,A,s,r=0){const o=[0,r,e,t,i];On(n.masonry,o,[[0,s,.27],[0,A,.78]]),On(n.cut,o,[[0,A-.14],[.08,A+.13,.76],[.18,A+.21,.93],[.32,A+.23,1.1],[.45,A+.11,.9],[.62,A+.13,.8],[.75,A,.72]]),Mi(n.shadow,o,s);for(let c=1;c<4;c++){const p=Fn(A,s,c/4);On(n.cut,o,[[0,p-.24],[-.16,p-.12,.47],[-.16,p+.1,.56],[0,p+.22,.62]],8)}for(const c of[-1,1])br(n.cut,c*(t+.66),r,A+.05,e,.26,.9);n.floor.quad([-t,r,A],[t,r,A],[t,r,s],[-t,r,s],.45,"xz")}function nx(n,t,e,i){const A=n.mark(),{r:s,h:r,bay:o}=t,c=e==="sluice"||e==="entry",p=e==="breach",a=c?-.035:1.54,l=.344*o,h=l*1.73,u=r-4.62-h,k=[0,a,u,l,h],d=-2.05,{stone:E,cut:S,masonry:f,pale:m}=n;if(nu(E,k,-o/2,o/2,-.055,r-.55,0,1),On(f,k,[[0,p?-3.27:d,.64],[0,0,.79]]),c){const J=e==="sluice"?3.15:2.64,y=u*.51,I=J*1.36,R=[0,a,y,J,I],g=u+.005;nu(f,R,-l,l,a,g,d,.86),Mi(f,[0,u,u,l,h],d,.86),ex(n,J,y,I,d,d-15,a)}n.floor.quad([-l,a,.11],[l,a,.11],[l,a,d],[-l,a,d],.79,"xz"),On(S,k,[[0,-.28],[-.09,-.18,.72],[-.11,.03,.85],[-.04,.14,1.1],[.12,.18,1],[.26,.11,.98],[.38,.15,1],[.44,.26,.84],[.65,.26,.88],[.9,.14,.8],[1.02,.27,1],[1.15,.32,1.03],[1.26,.14,.97],[1.29,-.05,.87]]),On(S,k,[[0,-1.7],[-.13,-1.63,.67],[-.16,-1.43,.89],[0,-1.31,.65]],10),tx(S,k,.3,.97,.11,.39,11,i,p);for(const J of[-1,1]){const y=J*(l+.61);br(S,y,a,.23,u,.337,1),br(S,J*l,a,-.89,u,.21,.92,7),S.box(y,u-.22,.32,1.39,.27,.86,.95),S.box(y,u-.49,.31,1.21,.24,.74,.8),S.box(y,a+.42,.2,1.56,.9,1.24,.9)}if(p){const y=[0,u+h*.26,u+h*.46,.93,1.57];Mi(n.shadow,y,-2.63+.06,.81,8),On(S,y,[[0,-2.63-.43],[0,-2.63+.17,.82],[.21,-2.63+.21,.83],[.33,-2.63-.2,.65]],8);for(let R=-2;R<=2;R++){const g=R*l*.43,x=R===2?u-2.4:R===-2?u-5.1:i(.64,3.7),T=S.count;S.box(g,2.63+.5*x,-2.63+.73,.57,x,.77,.87),S.box(g,3.17,-2.63+.77,.82,.71,.97,.87);const M=i(-.065,.086);S.transform(T,(b,q,U)=>[b+(q-2.77)*M,q,U])}const I=[-l*.65,2.66,u-2.25,l*.24,l*.49];Mi(n.shadow,I,-2.63+.01,.74,9),On(f,I,[[0,-2.63],[0,-2.63+.47,.59],[.28,-2.63+.62,.83],[.48,-2.63-.19,.67]],9),pl(f,-l,l,a,u,-2.63,.44),Mi(f,[0,u,u,l,h],-2.63,.52),n.floor.quad([-l,a,d],[l,a,d],[l,a,-3.2],[-l,a,-3.2],.7,"xz")}else if(c)Sd(n,0,u+h*.286,d+.02,l*.28,8);else{const J=e==="choir",y=[],I=J?2:3,R=l*(J?.89:.52),g=J?l*.392:l*.146,x=g*(J?1.74:1.96),T=J?a+2.4:u*.65;for(let M=0;M<I;M++){const b=(M-(I-1)/2)*R,q=J?u-.63:u+.4-(M%2?-.84:.1),U=[b,T,q,g,x];y.push(U),Mi(n.glass,U,d-.28,J?.81:.56,8),Mi(n.shadow,U,d-.71,.53,8),On(S,U,[[0,d-.72],[0,d+.23,.59],[.11,d+.38,.94],[.24,d+.36,.97],[.39,d-.015,.83]],8),S.box(b,T-.14,d-.31,g*2,.28,.84,.63),S.box(b,T-.139,d+.19,g*2+.88,.28,.71,.92),n.bronze.box(b,(q+T)/2,d-.16,.098,q-T,.18,.73);const W=J?4:1;for(let O=1;O<=W;O++)n.bronze.box(b,T+(q-T)*O/(W+1),d-.17,2*g,.091,.18,.67);if(J){for(const O of[-1,1]){const Q=[b+O*g*.47,T+.04,q-.2,g*.4,x*.421];On(m,Q,[[0,d+.08],[.03,d+.19,.73],[.12,d+.205,.78],[.16,d+.08,.65]],6)}Go(m,b,q+x*.575,d+.23,g*.255,g*.33,.166,.78,16)}else{const O=[b,a+1.24,u*.36,.37,.74];Mi(n.shadow,O,d+.009,.7,5),On(S,O,[[0,d+.02],[.04,d+.23,.82],[.24,d+.22,.94],[.29,d,.62]],5),n.cut.box(b,a+1.11,d+.12,1.42,.26,.53,.85)}}if(_I(f,k,y,d,.79),J)Sd(n,0,u+h*.506,d+.015,l*.212,6);else{const M=[0,u+h*.4,u+h*.51,l*.113,l*.207];Mi(n.shadow,M,d+.025,.96,6),On(S,M,[[0,d+.02],[.05,d+.21,.64],[.26,d+.18,.92],[.35,d-.01,.79]],6)}}if(!c){const J=[[1.86,1.19,.18,.72],[2.6,.28,.39,.95],[2.87,.27,.26,.9]];for(const[y,I,R,g]of J)S.box(0,y,-1+R/2,l*2+.04,I,2+R,g);S.box(0,.78,.18,o,1.65,.78,.76),S.box(0,1.53,.31,o,.2,.78,.85)}n.move((J,y,I)=>{if(p){const R=gi((y-u)/(r-u))*gi((l-Un(J+.71))/l);y-=R*.82,I-=R*.67}return Ze(J/s,s+I,y)},A)}function ix(n,t){const{h:e,r:i}=t,A=n.cut,s=[[0,2.56,3.47,.71],[1.56,2.56,3.47,.91],[2.18,2.21,3.08,1.05],[2.41,2.21,3.08,1],[2.64,1.87,2.83,.77],[e*.36,1.87,2.83,1],[e*.36+.28,2.07,2.97,.94],[e*.36+.54,2.07,2.97,1],[e*.36+1.43,1.68,2.16,.98],[e*.74,1.68,2.16,1],[e*.74+.41,1.89,2.32,.85],[e*.74+.68,1.89,2.32,1.08],[e*.74+1.55,1.38,1.46,.93],[e-2,1.38,1.46,.88],[e-1.48,1.54,1.72,.66],[e-1.17,1.54,1.72,.78],[e-.88,1.32,.76,.93],[e-.55,1.3,.74,.92]];for(let o=1;o<s.length;o++){const[c,p,a,l]=s[o-1],[h,u,k,d]=s[o],E=[-p/2,c,a],S=[-u/2,h,k],f=[p/2,c,a],m=[u/2,h,k];A.quad(E,f,m,S,l,Un(k-a)>.64?"xz":"xy",[l,l,d,d]),A.quad([-p/2,c,-.12],E,S,[-u/2,h,-.12],l,"zy"),A.quad(f,[p/2,c,-.12],[u/2,h,-.12],m,l,"zy")}for(const o of[-.61,.61])br(A,o,2.6,2.72,e*.36+.03,.177,.9,6);const r=[0,e*.36+2.1,e*.74-1.73,.412,.86];Mi(n.masonry,r,2.179,.45,6),On(A,r,[[0,2.16],[.02,2.33,.9],[.17,2.338,.96],[.225,2.16,.89]],6),A.box(0,e*.36+2.02,2.26,1.47,.21,.41,.84),n.move((o,c,p)=>Ze(o/i,i+p,c))}function Ax(n,t){const{h:e,turret:i,tier:A}=t,s=n.cut,r=i/7.05,o=10,c=ee*i/o,p=A===0?-3.8:-.12,a=A===0?-2.55:.04,l=e-1.3,h=[[.01,p,.43],[i*.83,p,.58],[i*.89,p+.31,.66],[i+.42,a+.31,.64],[i+.43,1.33,.9],[i+.53,1.48,.78],[i+.53,1.71,1],[i+.07,2.23,.92],[i+.08,2.52,1],[i-.24,2.57,.8]];s.ring(h,48),n.masonry.ring([[i-.59,2.26,.47],[i-.59,l+.12,.54]],60);const u=3;for(let d=0;d<o;d++){const E=ee*d/o,S=n.mark();for(let m=0;m<u;m++){const J=Fn(2.36,l,m/u),y=Fn(2.36,l,(m+1)/u),I=y-J,R=m===u-1,g=J+I*(R?.16:.24),x=J+I*.626,T=(R?.528:.34)*r,M=T*1.86,b=[0,g,x,T,M],q=n.stone;if(nu(q,b,-c/2,c/2,J,y,0,.98,5),On(s,b,[[0,-.47,.53],[0,.018,.83],[.086,.13,.99],[.28,.13,1.14],[.346,-.02,.89]],5),Mi(R?n.glass:n.shadow,b,-.431,.73,5),s.box(0,g-.115,.047,2*T+.74,.23,.56,.96),R){n.bronze.box(0,(x+g)/2,-.21,.089,x-g,.12,.61);for(const U of[.36,.74])n.bronze.box(0,Fn(g,x,U),-.219,T*2,.074,.132,.58)}}const f=c*.5;s.box(f,1.55+l*.44,.094,.74*r,l*.9,.78*r,.86),br(s,f,2.22,.39*r,l+.27,.25*r,.93,8),s.box(f,l-.13,.25,.94*r,.53,.93*r,.92),n.move((m,J,y)=>Ze(m/i+E,i+y,J),S)}for(let d=1;d<u;d++){const E=Fn(2.36,l,d/u);s.ring([[i-.063,E-.18,.76],[i+.12,E-.1,.81],[i+.131,E+.069,1],[i-.04,E+.13,.94]],50)}const k=[[i-.31,l-.46,.69],[i+.14,l-.43,.72],[i+.19,l-.12,.85],[i+.42,l+.16,.97],[i+.47,l+.48,1.07],[i+.69,l+.75,.8],[i+.76,l+1.05,.78],[i+.85,l+1.15,.91],[i+.87,l+1.43,1.04],[i+.63,l+1.64,.91],[i+.62,l+2.43,.84],[i+.73,l+2.54,.95],[i+.74,l+2.79,1.02],[i+.52,l+2.95,.98],[.01,l+2.96,.78]];s.ring(k,50);for(let d=0;d<20;d++){const E=s.count;s.box(0,l-.12,i+.112,.49*r,.96,.88,.84),s.box(0,l+.28,i+.28,.6*r,.59,.93,.99),s.box(0,l+.68,i+.39,.69*r,.33,.98,.91),s.transform(E,(S,f,m)=>jo(ee*d/20,S,f,m))}}function sx(n,t,e,i){const{turret:A}=t,s=60,r=10,o=A*(i?.481:.264),c=(l,h)=>{const u=Gt(h*Ke/2),k=kt(h*Ke/2),d=(A+.7)*u+.013,E=.29*kt(l*3+1.2)+.17*Gt(l*7+2*h)+.13*kt(l*11-4*h);return Ze(l,d+.18*E*u,1.67+k*o+u*(E-.2)+.09*u*kt(l*19+h*13))},p=n.moss;for(let l=0;l<=r;l++){const h=p.count;for(let u=0;u<=s;u++){const k=ee*u/s,d=l/r,E=c(k,d),S=(A+.7)*(1-d);p.vert(E,(.93+.21*kt(k*3-d*6))*e(.84,1.17),S*kt(k),S*Gt(k))}l&&p.strip(h-s-1,h,s)}const a=18;for(let l=0;l<a;l++){const h=l*ee/a;if(!i&&e()<.32)continue;const u=1.66+e(.2,i?.98:.5),k=ee/a*e(.49,.81),d=n.cut.count;n.cut.ring([[A+.62,1.45,.77],[A+.61,u-.12,.96],[A+.48,u,.95],[A-.31,u,.91],[A-.36,1.46,.83]],3,h-k/2,k);for(const E of[h-k/2,h+k/2]){const S=[Ze(E,A-.34,1.45),Ze(E,A+.62,1.45),Ze(E,A+.55,u),Ze(E,A-.34,u)];E>h&&S.reverse(),n.cut.quad(...S,.92,"zy")}if(u>2){const E=e(-.18,.18);n.cut.transform(d,(S,f,m)=>[S,f+E*(S*Gt(h)-m*kt(h)),m])}}for(let l=0;l<620;l++){const h=e(0,ee),u=al(e(),1.6)*.93,k=c(h,u);hl(n.plants,Fe(k,0,-.045,0),e(.17,.61),e,5)}for(let l=0;l<8;l++){const h=e(0,ee),u=e(.21,.81);iu(n,Fe(c(h,u),0,-.16,0),e(.36,.9),e,4)}}const EA=[{r:142,low:0,h:32,count:14,turret:7.05,offset:.141,scars:[[1,-1,1.12],[2,0,.89],[4,1,.75],[6,-1,1.1],[8,1,1],[11,0,.82],[13,1,.74]]},{r:115,low:32,h:26,count:13,turret:6.15,offset:-.65,scars:[[2,1,1.23],[1,0,.72],[3,-1,.75],[4,0,.91],[6,-1,1.2],[7,1,.8],[10,1,1.05],[12,-1,.94]]},{r:88,low:58,h:23,count:12,turret:5.35,offset:0,scars:[[0,1,1.01],[1,1,.78],[2,-1,.9],[3,0,1.08],[5,-1,.86],[7,0,1.21],[10,1,.88]]}].map((n,t)=>{const e=ee/n.count,i=(e*n.r-2*(n.turret-.82))/3,A=n.scars.map(([s,r,o])=>({i:s,j:r,depth:o,a:n.offset+s*e+r*i/n.r}));return{...n,tier:t,angle:e,bay:i,top:n.low+n.h,scars:A}});function Rs(n,t){let e=0;for(const i of n.scars){const A=Un(PA(t-i.a))*n.r,s=n.bay*i.depth*.61;A<s&&(e=Pi(e,i.depth*gi((s-A)/(s*.75))))}return e}function rx(n,t,e,i){const{r:A,low:s,h:r,count:o,turret:c,angle:p,offset:a,tier:l,bay:h,top:u}=e,k=["Lower ward","Middle ward","Upper ward"][l],d={aisle:[],choir:[],breach:[],entry:[],sluice:[],spur:[],round:[],cap:[],tall:[]};for(let E=0;E<o;E++){const S=a+E*p;for(let m=-1;m<=1;m++){const y=e.scars.some(I=>I.i===E&&I.j===m&&I.depth>.82)?"breach":m?"aisle":E===0&&l===1?"sluice":E===0&&l===2?"entry":"choir";d[y].push(kA(S+m*h/A,0,s,i(.86,1.1)))}for(const m of[-1,1])d.spur.push(kA(S+m*.5*h/A,0,s,i(.8,1.02)));const f=S+p*.5;d.round.push(kA(f,A+1.5,s,i(.83,1.07))),(l!==0||![0,2,6,8,10,13].includes(E))&&d[E%3?"tall":"cap"].push(kA(f,A+1.5,u,i(.8,1.11),i(-Ke,Ke)))}for(const[E,S]of Object.entries(d)){if(!S.length)continue;const f=new Li(t);E==="spur"?ix(f,e):E==="round"?Ax(f,e):E==="cap"||E==="tall"?sx(f,e,i,E==="tall"):nx(f,e,E,i),f.flush(n,k+" • "+E,S)}}function ox(n,t,e){const{r:i,top:A,low:s,tier:r}=t,o=t.count*36,c=r===0?0:t.offset+4.42/i,p=r===0?ee:ee-8.84/i;n.masonry.ring([[i-3.1,s-.12,.31],[i-3.1,A-.12,.31]],o,c,p);const a=[[i-.1,A-2.38,.72],[i+.14,A-2.14,.86],[i+.14,A-1.75,.84],[i+.38,A-1.54,.96],[i+.4,A-1.34,.91],[i+.85,A-.91,.88],[i+1.16,A-.87,.89],[i+1.17,A-.55,.95],[i+.92,A-.43,.91],[i+.93,A-.18,.96],[i+.77,A,1.04],[i-2.4,A,.82]];n.cut.ring(a,o),r<2&&n.floor.ring([[i-2.4,A,.89],[i-5.8,A,.99],[i-10.5,A,1.02],[i-20,A,1],[i-23.8,A,.82],[i-31,A,.68]],o);const l=r===0?-.65+.046:0,h=r===0?ee-.092:ee,u=[[i+.49,A-.025,.75],[i+.48,A+.73,.89],[i+.61,A+.78,.98],[i+.6,A+1.04,.93],[i+.45,A+1.14,.97],[i-.75,A+1.14,.83],[i-.91,A+1.03,.91],[i-.91,A+.76,.87],[i-.79,A+.71,.98],[i-.76,A-.015,.78]],k=n.stone.count;{const d=xn.filter(E=>E.level+1===r).map(E=>E.out);if(r===0&&d.push({angle:-.65,half:.046},...ms.gates.map(E=>({angle:E,half:2.55/i}))),r===2&&d.push({angle:oe.a,half:3.7/i}),r>0)for(const E of dr)d.push({angle:r===2?E.spout:E.end,half:1.26/i});d.sort((E,S)=>E.angle-S.angle);for(let E=0;E<d.length;E++){const S=d[E],f=d[(E+1)%d.length],m=S.angle+S.half+.001,J=f.angle-f.half-.001+(E===d.length-1?ee:0);n.stone.ring(u,Math.ceil((J-m)*o/ee),m,J-m)}}n.stone.transform(k,(d,E,S)=>{const f=Rs(t,ud(d,S));return[d,A+(E-A)*Pi(.048,1-f*1.17),S]});for(const d of r===0?[l,l+h]:xn.filter(E=>E.level+1===r).flatMap(E=>[E.out.angle-E.out.half-.001,E.out.angle+E.out.half+.001])){const E=[Ze(d,i-.82,A),Ze(d,i+.5,A),Ze(d,i+.48,A+1.14),Ze(d,i-.82,A+1.14)];d>l&&E.reverse(),n.stone.quad(...E,.81,"zy")}for(let d=0;d<o;d++){const E=l+(d+.5)*h/o;if(Rs(t,E)>.58)continue;const S=e(.62,1.08),f=n.cut.count;n.cut.box(0,A-1.75,i+.31,.44,S,.74,.83),n.cut.box(0,A-1.314,i+.45,.64,.38,.95,.96),n.cut.transform(f,(y,I,R)=>jo(E,y,I,R));const m=e(.89,.992)*h/o,J=A+e(1.2,1.31);if(!(Rs(t,E)>.085||kr(r,E,1.15)||Up(r,E,1.02))&&(n.cut.ring([[i+.52,A+1.04,.87],[i+.51,J,.99],[i-.78,J,.99],[i-.79,A+1.04,.89]],1,E-m*.5,m),d%2===0&&e()<.28)){const y=n.cut.count;n.cut.box(0,A+1.32,i-.09,e(.56,1.18),e(.28,.69),1.13,.86),n.cut.transform(y,(I,R,g)=>jo(E,I,R,g))}}}function Dn(n,t,e,i=1,A=6,s=0){const r=cl(),o=cl(),c=cl();let p=0;for(let a=0;a<t.length;a++){const l=t[Pi(a-1,0)],h=t[a],u=t[ll(a+1,t.length-1)];a&&(p+=Math.hypot(h[0]-l[0],h[1]-l[1],h[2]-l[2])),r.set(u[0]-l[0],u[1]-l[1],u[2]-l[2]).normalize(),a||o.set(Un(r.x)<.79?1:0,Un(r.x)<.79?0:1,0),c.crossVectors(r,o).normalize(),o.crossVectors(c,r).normalize();const k=n.count,d=typeof e=="number"?e:e[a];for(let E=0;E<=A;E++){const S=E*ee/A,f=d*(1+s*Gt(S*3+a*.78)+s*.58*kt(S*5-a*1.2)),m=f*Gt(S),J=f*kt(S),y=[h[0]+o.x*m+c.x*J,h[1]+o.y*m+c.y*J,h[2]+o.z*m+c.z*J];n.vert(y,i,S*(typeof e=="number"?e:e[0]),p)}a&&n.strip(k-A-1,k,A)}}function ul(n,t,e,i,A,s=1,r=0){const o=A(-Ke,Ke),c=A(.025,.095)*e,p=s?10:6,a=[],l=[],h=A(-.17,.17);for(let u=0;u<=p;u++){const k=u/p,d=k*e;a.push(Fe(t,(h+r)*d+c*kt(k*6+o)*k,-d,.04*d*kt(o)+c*k*(kt(k*6.35+o*3)+.34*kt(k*16)))),l.push(i*al(1-.99*k,1.33)*A(.84,1.18))}if(Dn(n,a,l,.73,s?6:4,.13),s)for(let u=1;u<=3;u++){const k=ln(A(1,p-2));ul(n,a[k],e*A(.22,.61),l[k]*.47,A,s-1,A(-.32,.34))}}function Ko(n,t,e=0){const i=Ke*.5*t,A=kt(i),s=Gt(i),r=kt(n*5+8*t)+.67*Gt(n*16-13*t)+.31*kt(n*34+11*t)+.18*Gt(n*89-29*t),o=.28*Gt(42*n)+.21*Gt(84*n),c=e+A*(r*.56+o+.21*kt(n*63+35*t)),p=-13.5-(87.6+c)*s;return Ze(n,(86.6+c)*A,p)}function ax(n,t){const A=n.cliff;for(let s=0;s<=76;s++){const r=A.count,o=.024+.976*s/76;for(let c=0;c<=504;c++){const p=ee*c/504,a=Ko(p,o),l=(.85+.13*kt(21*p+o*8)+.16*kt(7*p+o*14)+.075*Gt(37*p-o*13))*t(.88,1.17),h=1-.52*gi((o-.69)*3.22);A.vert(a,l*h,p*72,o*132)}s&&A.strip(r-504-1,r,504)}for(let s=0;s<42;s++){const r=s*ee/42,o=s%3===0,c=o?1.9:1.03,p=55,a=[[-1.02,-.43,.61],[-1.04,.29,.75],[-.72,.69,.97],[-.53,.7,.81],[-.36,.89,.92],[.36,.89,.99],[.53,.7,.84],[.72,.69,.94],[1.04,.29,.81],[1.02,-.43,.58]],l=n.masonry;for(let k=0;k<=p;k++){const d=l.count,E=.049+.938*k/p,S=.2+.8*al(E,.54),f=c*S/(86*kt(Ke*.5*E)),m=(.97+.12*kt(r*12+E*15))*(1-.49*gi((E-.74)*4));for(const[J,y,I]of a){const R=Ko(r+J*f,E,y*c*(.35+.65*E));l.vert(R,I*m,J*c,E*137)}k&&l.strip(d-a.length,d,a.length-1)}const h=[],u=[];for(let k=0;k<=40;k++){const d=.092+.845*k/40;h.push(Ko(r,d,c*(.35+.65*d)*.95)),u.push(.12+.074*d)}o&&Dn(n.bronze,h,u,.76,6)}for(const[s,r]of[[.157,.44],[.175,.22],[.555,.34],[.827,.63],[.853,.33]]){const o=[];for(let c=0;c<=504;c++)o.push(Ko(ee*c/504,s,r*.25));Dn(n.masonry,o,r,.95,8)}n.masonry.ring([[.01,-104,.83],[3.7,-103.87,.96],[5.04,-103.06,.84],[5.17,-102.44,.72],[7.38,-102.1,1.04],[7.63,-101.4,.81],[9.56,-101.2,1.04],[9.74,-100.37,.88],[8.7,-99.1,.83]],84),n.bronze.ring([[5.13,-102.72,.62],[5.45,-102.47,.91],[5.41,-102.27,.91],[5.01,-102.11,.75]],84),n.bronze.ring([[7.5,-101.66,.79],[7.78,-101.61,.88],[7.71,-101.28,.79]],84),n.stone.ring([[.01,-13.47,.45],[85.88,-13.48,.49],[88.6,-12.86,.55],[89.2,-11.95,.64],[92.5,-11.65,.75],[93.25,-9.6,.67],[95.8,-8.9,.61],[97,-6.75,.62],[137.25,-4.12,.79],[140.7,-3.87,.85],[141.4,-3.12,.89],[141.4,-2.18,.85],[142.18,-2.02,.83],[142.46,-1.55,1],[142.42,-1.18,.78],[141.91,-1.08,.77],[141.89,.07,.82]],504),n.masonry.ring([[83.5,-16.3,.44],[87.6,-15.6,.69],[88.34,-15.15,.74],[88.46,-12.83,.79],[88.03,-11.47,.61]],504),n.cut.ring([[131.7,-4.1,.7],[131.96,-6.2,.67],[133.7,-6.19,.91],[134.06,-3.8,.7]],336),n.cut.ring([[103.1,-5.9,.64],[104.11,-7.84,.91],[105.26,-7.84,.79],[105.25,-5.9,.56]],336);for(let s=0;s<168;s++){const r=n.cut.count,o=s*ee/168;n.cut.box(0,-3.17,141.1,.63,2.12,1.42,.73),n.cut.box(0,-3.92,140.4,.79,1.21,1.66,.85),n.cut.transform(r,(c,p,a)=>jo(o,c,p,a))}for(let s=0;s<156;s++){const r=Ko(t(0,ee),t(.05,.96),-.28);ul(n.bark,r,t(3.3,12.6),t(.12,.49),t,1)}for(let s=0;s<120;s++){const r=t(0,ee),o=t(106,140),c=Ze(r,o,-3.33-.067*(137-o));ul(n.bark,c,t(3,20),t(.12,.51),t,1)}}function lx(n,t){const e=new Li(t),i=EA[0].offset+EA[0].angle*.5,A=Array.from({length:42},(a,l)=>kA(i+ee*l/42,0,0,.87+.11*Gt(l*17))),s=23,r=a=>{const l=a*1.32;return[0,-55+45*kt(l),74.5+67*(1-Gt(l))]},o=e.masonry,c=[[-2,-1.2,.56],[-2,-.72,.79],[-1.48,-.72,.72],[-1.48,.62,.85],[-1.93,.74,.92],[-1.95,1.09,.93],[1.95,1.09,.97],[1.93,.74,.86],[1.48,.62,.74],[1.48,-.72,.77],[2,-.72,.9],[2,-1.2,.84],[-2,-1.2,.73]];for(let a=0;a<=s;a++){const l=o.count,h=a/s,u=1.32*h,k=r(h);for(const[d,E,S]of c){const f=Fe(k,d*(1.4-h*.52),-E*2.41*kt(u),E*2.41*Gt(u));o.vert(f,S,d,h*79)}a&&o.strip(l-c.length,l,c.length-1)}for(let a=1;a<=5;a++){const l=.5+.099*a,h=r(l),u=-5.6+(h[2]-113)*.062;br(e.cut,0,h[1],h[2],u,1.11,.77,9),e.masonry.box(0,u-.62,h[2],4.68,2.46,5.43,.62),e.masonry.box(0,h[1]+1.6,h[2],3.73,1.18,4.14,.78)}const p=r(1);for(const a of[-1,1]){const l=[Fe(p,a*.88,.18,-.86),[a*1.22,-10.41,129.7],[a*1.62,-8.87,134.32],[a*1.64,-5.81,137.94],[a*1.46,-3.57,140.74]];Dn(e.cut,l,[1.19,1.17,1.23,1.31,1.61],.93,7)}e.flush(n,"Keel • 42 flying ribs",A)}const dd=[[.029,.067,.022],[.048,.096,.028],[.071,.121,.037],[.123,.152,.035],[.051,.116,.029],[.088,.123,.031]];function LA(n){return dd[ln(n(0,dd.length))]}function hl(n,t,e,i,A=5){const s=LA(i);for(let r=0;r<A;r++){const o=i(0,ee),c=i(.1,.55)*e,p=e*i(.41,1.11),a=i(.03,.113)*e,l=t[0]+c*kt(o),h=t[2]+c*Gt(o),u=Ti(s,i(1,1.98)),k=n.count,d=Ti(u,.325);n.vert([l-a*Gt(o),t[1]-.05,h+a*kt(o)],d,0,0),n.vert([l+a*Gt(o),t[1]-.05,h-a*kt(o)],d,0,0),n.vert([l+kt(o)*p*.46,t[1]+p,h+Gt(o)*p*.46],u,0,p*2),n.idx.push(k,k+1,k+2)}}function qr(n,t,e,i,A,s,r,o=!1){const c=kt(e),p=Gt(e),a=A*Gt(i),l=A*kt(i),h=n.count,u=(k,d,E,S)=>n.vert(Fe(t,d*c*a+k*s*p,d*l+E*A,d*p*a-k*s*c),Ti(r,S),0,d);u(0,0,0,.5),u(-1,.41,.16,.83),u(0,.46,.24,1),u(1,.39,.16,.9),u(0,1,-.14,1.3),n.idx.push(h,h+1,h+2,h,h+2,h+3,h+2,h+1,h+4,h+3,h+2,h+4),o&&(u(-1.28,.07,.075,1.01),u(1.28,.075,.09,.88),n.idx.push(h,h+5,h+1,h,h+3,h+6))}function Sl(n,t,e,i,A,s=5){const c=i(-.29,.29);for(let p=0;p<=3;p++){const a=Ke*(p/3-.5),l=n.count;for(let h=0;h<=6;h++){const u=ee*h/6,k=e*Gt(a)*i(.31,.86);n.vert(Fe(t,kt(u)*k,kt(a)*e*.48+c*kt(u)*k,Gt(u)*k),Ti(A,i(.46,.81)*(.43+.47*p/3)),0,.2)}p&&n.strip(l-6-1,l,6)}for(let p=0;p<s+6;p++){const a=p*2.3999+i(-.44,.43),l=i(-.71,.97),h=e*pd(1-l*l)*i(.29,.71),u=Fe(t,h*kt(a),l*e*.41+c*kt(a)*h,h*Gt(a)),k=e*i(.27,.77);qr(n,u,a+i(-.77,.77),i(-.51,1.34),k,k*.36,Ti(A,i(.64,1.44)))}}function iu(n,t,e,i,A=6){const s=LA(i);for(let r=0;r<A;r++){const o=ee*r/A+i(-.35,.35),c=e*i(.41,.98),p=e*i(.26,.74),a=Fe(t,p*kt(o),c,p*Gt(o));Dn(n.bark,[t,Fe(t,.43*p*kt(o),.65*c,.43*p*Gt(o)),a],[e*.089,e*.061,e*.02],.7,4),Sl(n.plants,a,e*i(.42,.73),i,Ti(s,i(.74,1.37)),8)}}function cx(n,t,e){const i=e===0?4.68:e===1?3.71:5.41,A=[0,-.15,0],s=[t(-.25,.25),i*.32,t(-.21,.21)],r=[A,[.14,i*.163,-.09],s,Fe(s,-.24,i*.26,.21),[-.08,i*.76,.36]];Dn(n.bark,r,[.34,.24,.21,.15,.047],1,7,.076);const o=LA(t),c=e===2?16:12;for(let p=0;p<c;p++){const a=p*2.3992,l=p/c,h=i*(.27+l*.44),u=(e===2?.93:2.29)*t(.55,1.17)*(1-.66*l),k=[.05,h,.04],d=Fe(k,kt(a)*u,i*t(.18,.31),Gt(a)*u);Dn(n.bark,[k,Fe(k,kt(a)*u*.58,i*.065,Gt(a)*u*.58),d],[.142,.067,.024],.76,5);for(let E=0;E<3;E++){const S=a+E*2.094,f=(e===2?.59:1.02)*t(.47,.91)*(1-.36*l),m=Fe(d,.63*f*kt(S),f*t(-.42,.69),.63*f*Gt(S));Sl(n.plants,m,f,t,Ti(o,t(.71,1.29)),18)}}}function px(n,t,e){const A=LA(t),s=e===2?11:e===1?8:6;for(let r=0;r<s;r++){const o=(r-(s-1)/2)*.256,c=t(0,ee),p=t(-.18,.18),a=t(1.21,3.7)*(1+e*.83)*(.42+.57*Gt(o)),l=[],h=[];for(let k=0;k<=14;k++){const d=k/14,E=a*d;l.push([o+p*E+.21*kt(d*a*2+c),-.04-E,k===0?-.46:.14+.27*Gt(c+7*d)*kt(d*Ke)+.49*gi((E-.68)*1.09)]),h.push(.064*(1-.93*d))}Dn(n.bark,l,h,.67,4);const u=ln(a*6.3);for(let k=0;k<u;k++){const d=(k+t())/u,E=ln(d*14),S=hd(l[E],l[E+1],d*14-E),f=(k%2?1:-1)*t(.55,1.81),m=t(.13,.36)*(1-.51*d);if(qr(n.plants,S,f,t(-1.35,.14),m,m*.49,Ti(A,t(.72,1.67)),!0),k%3===0){const J=t(-.48,.48),y=m*.91;qr(n.plants,S,J,t(-1.18,.22),y,y*.56,Ti(A,t(.61,1.49)))}}}}function Vr(n,t){return t.tier===2&&Un(PA(n-oe.a))<.068||t.tier===0&&ms.gates.some(e=>Un(PA(n-e))<.033)||kr(t.tier,n,1.84)||Up(t.tier,n,1.84)?!0:t.tier===0?Un(PA(n+.65))<.066:t.tier===2?Un(PA(n))<.105:Un(PA(n))<.056}function kd(n,t,e=0){const i=(n-t.offset)/t.angle;return Un(i-ln(i)-.5)*t.angle*t.r<t.turret+e}function ux(n,t,e){const{r:i,top:A,tier:s}=t,r=t.count*95,o=n.moss;for(let p=0;p<=r;p++){const a=o.count,l=ee*p/r,u=Up(s,l,.63)||s===2&&Un(PA(l-oe.a))<.05||s===0&&ms.gates.some(f=>Un(PA(l-f))<.026)||kr(s,l,1)?-2.65:Vr(l,t)?-.46:-1.18*ll(1,1.26*Rs(t,l)),k=kt(17*l+s)+.74*kt(36*l+1.44)+.37*kt(91*l+2.51),d=A+1.28+k*.109+u+e(-.14,.21),E=.38+.21*k+e(-.11,.22),S=[[-.74,A+.89+u],[-.88,d-.18],[-.43,d+.117],[.19,d+.15],[.63,d+.012],[.7,A+.89-E+u],[.45,A+.82-E+u]];for(const[f,m]of S)o.vert(Ze(l,i+f,m),e(.81,1.26),l*i,m-A+.75-f);if(p&&o.strip(a-S.length,a,S.length-1),!(p===r||Vr(l,t)||kd(l,t)))for(let f=0;f<4;f++){const m=l+ee*f/(r*4);hl(n.plants,Ze(m,i+e(-.64,.39),d-.01),e(.17,.43),e,5)}}if(s===2)return;const c=n.grass;for(let p=s===0?1:0;p<2;p++)for(let a=0;a<=r;a++){const l=c.count,h=ee*a/r,u=p?i-19.28:i-5.85,k=3.81+.63*kt(h*33+2.15*p)+e(-.36,.51),d=.21+.11*kt(14*h+1.67*p)+.093*Gt(41*h),E=Vr(h,t)||wA(s,u,h,4.3);for(let S=0;S<=7;S++){const f=S/7,m=(f-.5)*2;let J=E?A-.27:A+kt(Ke*f)*(d+e(.04,.33))-.08;const y=u-m*k;Yn(s,kt(h)*y,Gt(h)*y,.91)&&(J=A-.29),s===1&&fs.some(R=>uA(R,kt(h)*y,Gt(h)*y,.76))&&(J=A-.27);const I=Ze(h,y,J);c.vert(I,e(.83,1.14),I[0],I[2])}if(a&&c.strip(l-8,l,7,!0),!(E||a===r))for(let S=0;S<4;S++){const f=h+ee*S/(r*4),m=Ze(f,u+e(-k,k),A+.04);Yn(s,m[0],m[2],.44)||s===1&&fs.some(J=>uA(J,m[0],m[2],.67))||hl(n.plants,m,e(.27,.83),e,4)}}}function Ed(n,t,e){const i=kt(n)*t,A=Gt(n)*t;return!fs.some(s=>(i-s.x)**2+(A-s.z)**2<(s.r+e)**2||uA(s,i,A,e))}function hx(n,t,e){const i=[[],[],[]],A=[[],[],[]],s=[[],[],[]];for(const r of EA){const{r:o,top:c,tier:p,turret:a}=r;for(let l=0;l<ln(ee*o/3.5);l++){const h=e(0,ee);if(Vr(h,r)||kd(h,r,1.28)||Rs(r,h)>.05)continue;const u=e()<.22?2:e()<.54?1:0;i[u].push(kA(h,o+.66,c+1.31,e(.86,1.55),0,e(.95,1.66)))}for(let l=0;l<r.count;l++){const h=r.offset+(l+.5)*r.angle,u=Ze(h,o+1.5,c);for(let k=0;k<6;k++){const d=h+e(-1.68,1.68),E=u[0]+kt(d)*(a+.76),S=u[2]+Gt(d)*(a+.76),f=ln(e(0,3)),m=kA(d,0,0,e(.74,1.21),0,e(.61,1.17));m.matrix.setPosition(E,c+1.84,S),i[f].push(m)}}if(p!==2){for(let l=0;l<ln(ee*o/2.59);l++){const h=e(0,ee);if(Vr(h,r))continue;const u=p===0?20.62:e()<.59?5.27:18.91;if(wA(p,o-u,h,3.82))continue;const k=ln(e(0,3)),d=o-u+e(-2.75,2.58),E=kA(h,d,c+.04,e(.73,1.24),e(0,ee),e(.38,1.32));(p!==1||Ed(h,d,1.88)&&!Yn(p,kt(h)*d,Gt(h)*d,.97))&&A[k].push(E)}for(let l=0;l<34;l++){const h=e(0,ee);if(Vr(h,r))continue;const u=p===0?20.2:e()<.51?6.3:18.2;if(wA(p,o-u,h,4.31))continue;const k=ln(e(0,3)),d=o-u+e(-2.2,2.1),E=kA(h,d,c+.05,e(.76,1.33),e(0,ee),e(.65,1.23));(p!==1||Ed(h,d,2.84)&&!Yn(p,kt(h)*d,Gt(h)*d,1.71))&&s[k].push(E)}}}for(let r=0;r<3;r++){const o=new Li(t),c=new Li(t),p=new Li(t);px(o,e,r),iu(c,[0,0,0],1,e,5+r),cx(p,e,r),o.flush(n,"Ivy • hanging garlands "+r,i[r]),c.flush(n,"Gardens • herbaceous clumps "+r,A[r]),p.flush(n,"Gardens • saplings "+r,s[r])}}function Au(n,t,e,i,A,s,r,o=1,c=.2){const p=n.count,a=e/2,l=i/2,h=A/2,u=[],k=[[-.69,-1],[.73,-1],[1,-.68],[1,.75],[.71,1],[-.79,1],[-1,.64],[-1,-.71]];for(const[S,f]of[[-l,.9],[-l*.72,1],[l*.68,.97],[l,.87]]){const m=k.map(([J,y])=>[J*f*a*r(.89,1.13),S*r(.79,1.21),y*f*h*r(.89,1.15)]);u.push(m)}for(let S=0;S<3;S++){const f=u[S],m=u[S+1];for(let J=0;J<8;J++){const y=(J+1)%8;n.quad(f[y],f[J],m[J],m[y],o*r(.81,1.02),J===0||J===4?"xy":"zy")}}for(let S=1;S<7;S++){const f=u[3],m=u[0],J=n.count;for(const y of[f[0],f[S+1],f[S],m[0],m[S],m[S+1]])n.vert(y,o,y[0],y[2]);n.idx.push(J,J+1,J+2,J+3,J+4,J+5)}const d=r(-c,c),E=r(-c,c);n.transform(p,(S,f,m)=>{const J=S*Gt(d)+f*kt(d),y=f*Gt(d)-S*kt(d),I=jo(s,J,y*Gt(E)-m*kt(E),m*Gt(E)+y*kt(E));return Fe(t,...I)})}function md(n,t,e,i,A,s=1){const r=Pi(6,ln(i/.5)),o=t(0,ee),c=[],p=[],a=t(-.26,.26);for(let u=0;u<=r;u++){const k=u/r,d=kt(k*Ke);c.push(Fe(e,k*i*a+A*(.37*kt(2*Ke*k+o)*d+.17*kt(16*k)*k),-i*k,A*(.43*kt(Ke*k)+.21*kt(12*k)*d)+k*t(-.165,.19))),p.push(.039*s*(1-.92*k))}Dn(n.bark,c,p,.67,4);const l=ln(i*6.7),h=LA(t);for(let u=0;u<l;u++){const k=(u+t())/l,d=ln(k*r),E=hd(c[d],c[d+1],k*r-d),S=(u%2?1:-1)*t(.6,1.78),f=t(.13,.32)*(.99-.37*k)*pd(s);qr(n.plants,E,S,t(-1.19,-.05),f,f*.51,Ti(h,t(.74,1.65)),!0),t()>.48&&qr(n.plants,E,S*.18,t(-1.32,.12),f,f*.43,Ti(h,t(.56,1.27)))}}function Sx(n,t,e,i){const{depth:A,a:s}=e,{top:r,r:o,h:c,bay:p}=t,a=n.mark(),l=A*p*.47;for(let h=0;h<28;h++){const u=i(-l,l),k=Rs(t,s+u/o),d=[u,1.02*Pi(.06,1-1.18*k),i(-1.43,.28)],E=i(.31,1.61);Au(i()<.27?n.moss:n.cut,d,E,E*i(.31,.69),E*i(.46,.86),i(-1.24,1.11),i,i(.7,.96),.58),hl(n.plants,d,.66,i,8)}if(t.tier<2)for(let h=0;h<19;h++){const u=[i(-l*1.5,l*1.5),.09,i(-6.91,-1.99)],k=i(.31,1.26),d=s+u[0]/o;Yn(t.tier,kt(d)*(o+u[2]),Gt(d)*(o+u[2]),.71)&&(u[2]=-1.692),Au(h%2?n.masonry:n.moss,u,k,k*i(.41,.73),k*.81,i(-Ke,Ke),i,.85,.53)}if(A>.82){const h=c*.91*ll(1,A);for(let u=0;u<7;u++){const k=[],d=[],S=(u-3)/3,f=i(-1.09,.73),m=h*i(.61,1.06),J=i(-Ke,Ke),y=i(.37,.82);for(let I=0;I<=23;I++){const R=I/23,g=m*R,x=gi((g-3)/4),T=Pi(0,g-1.5),M=f+(S*l*.6-f)*gi(R*2.6)+.56*kt(R*9+J)+.26*Gt(R*17+J),b=Fn(1.73,-1.91,x)+.43*kt(J+T*.71)+.59*kt(R*Ke)-3.68*(1-gi(R*7.4));k.push([M,.84-g,b]),d.push(y*al(1.004-R,1.36)*i(.91,1.14))}Dn(n.bark,k,d,i(.84,1.17),8,.18);for(let I=0;I<5;I++){const R=ln(i(3,17));ul(n.bark,k[R],i(1.5,6.9),d[R]*.52,i,1,i(-.24,.24)),md(n,i,k[R],i(1.34,5.2),.71,1.14)}for(let I=0;I<7;I++){const R=ln(i(1,16)),g=k[R];Sl(n.plants,g,i(.36,.89),i,LA(i),26)}}for(let u=0;u<13;u++){const k=[i(-p*.28,p*.28),-c+3.01,i(-1.61,-.08)],d=i(.31,1.25);Au(u%3?n.masonry:n.moss,k,d,d*.64,d*.87,i(-Ke,Ke),i,.81,.48)}}for(let h=0;h<19;h++){const u=i(-l,l),k=Rs(t,s+u/o),d=[u,1.04*Pi(.06,1-1.15*k)+i(-.13,.33),i(-.44,.22)];Sl(n.plants,d,i(.29,.92),i,LA(i),30);const E=Fe(d,0,-.17,.42);md(n,i,E,i(1.82,9.17)*A,i(.49,1.33),i(.92,1.57))}n.move((h,u,k)=>Ze(s+h/o,o+k,r+u),a)}function dx(n,t,e){const i=new Li(t);for(const A of EA)for(const s of A.scars)Sx(i,A,s,e);i.flush(n,"Rain breaches • rooted stone and fallen tracery")}async function kx(n){n.wards=EA;const t=await zI(n),e=new hn,i=eu(21879+(n.seed||147));e.name="The three wards and the keel";for(const A of EA)rx(e,t,A,i);{const A=new Li(t);for(const s of EA)ox(A,s,i);A.flush(e,"Ambulatories")}{const A=new Li(t);ax(A,i),A.flush(e,"Keel • fluted hull, roots and pendant"),lx(e,t)}{const A=new Li(t);for(const r of EA)ux(A,r,i);A.flush(e,"Gardens • turf");const s=new Li(t);Ex(s),s.flush(e,"Roots • bastion gardens"),hx(e,t,i),dx(e,t,i)}return n.scene.add(e),e}function Ex(n){const t=eu(190343);for(const e of EA){const{top:i,angle:A,r:s,offset:r,count:o,turret:c,tier:p}=e;for(let a=0;a<o;a++){if(p===0&&[0,2,6,8,10,13].includes(a)||(a+p)%4===1)continue;const l=r+(a+.5)*A,h=Ze(l,s+1.5,i),u=(d,E,S)=>Fe(h,kt(d)*E,S,Gt(d)*E),k=t(.79,1.22);for(let d=0;d<8;d++){const E=l+t(-1.56,1.56),S=[],f=[],m=t(-.73,.73),J=k*t(6.8,e.h*.91),y=t(.35,.75);for(let R=0;R<=22;R++){const g=R/22,x=g*g,T=c+.46-(R<5?(5-R)**2*.24:0)+.19*Gt(13*g+d)+.12*kt(29*g),M=1.97+.56*Pi(0,1-g*4)-x*J,b=u(E+m*(g-.1)+.066*kt(15*g+E),T,M);S.push(b),f.push((1-g*.935)*y*(1+.147*kt(g*16))),(R===4||R===7||R===9)&&iu(n,b,t(.35,1.28),t,4)}Dn(n.bark,S,f,.93,8,.119);const I=S.slice(0,11).map((R,g)=>Fe(R,.13*kt(l),f[g]*.72,.13*Gt(l)));Dn(n.moss,I,f.slice(0,11).map((R,g)=>R*(1.1-g*.074)),1.07,7,.15);for(let R=0;R<4;R++){const g=ln(t(6,17)),x=S[g],T=[],M=[],b=t(2.2,6.72);for(let q=0;q<=7;q++){const U=q/7,W=Fe(x,Gt(l)*kt(3*U+R)*U,-U*b,-kt(l)*kt(3*U+R)*U);if(T.push(W),M.push(.164*(1-.96*U)),q>0)for(const O of[-1,1])qr(n.plants,W,E+O*1.04,t(-.91,.21),t(.16,.41),t(.09,.21),LA(t))}Dn(n.bark,T,M,.79,5)}}}}}const mx=Object.freeze(Object.defineProperty({__proto__:null,buildRamparts:kx},Symbol.toStringTag,{value:"Module"})),{sin:En,cos:bi,abs:wo,PI:Ts,hypot:Jd}=Math;function Jx(n,t,e,i,A,s){const r=(k,d,E)=>t(k*e,d*e,E*e),[o,c,p]=t(0,0,0),a=A(0,nt),l=(k,d,E=1,S=8)=>it(k,o,p,d.map(([f,m])=>[c+f*e,m*e]),S,E,a,nt+a,!1),h=(k,d,E,S,f=1)=>at(k,r(...d),r(...E),S*e,S*e,f,5);l(n.dark,[[-.672,.196],[.04,.182],[.091,.156],[.096,.129],[.238,.108],[.266,.089],[.266,0]],.934),l(n.brass,[[.065,.166],[.081,.167],[.088,.134],[.104,.142],[.117,.127]],1.051),l(n.iron,[[.204,.083],[.306,.089],[.413,.047],[.766,.038],[.841,.073],[.939,.074]],1.46),l(n.gold,[[.26,.089],[.279,.108],[.298,.104],[.321,.081],[.352,.073]],.612),l(n.brass,[[.685,.054],[.747,.063],[.773,.056],[.831,.095],[.863,.11],[.884,.083],[.943,.111]],1.24),l(n.gold,[[.888,.091],[.897,.111],[.917,.114],[.921,.097]],.964);for(const k of[-1,1]){const d=S=>[k*(.037+.197*En(S*Ts)**1.21+.036*En(2*S*Ts)),.686+S*.985,.041*En(S*Ts*2)];for(let S=0;S<15;S++)h(S===5||S===10?n.gold:n.brass,d(S/15),d((S+1)/15),.016,1.439);for(const S of[-1,1]){const f=d(.4);h(n.brass,f,[.273*k,1.224,.079*S],.013),h(n.gold,[.273*k,1.224,.079*S],[.322*k,1.372,.091*S],.009)}const E=S=>[k*(.238-.081*En(4.85*S)*(1-.75*S)),1.39-.086*bi(S*4.85)*(1-S*.75),0];for(let S=0;S<9;S++)h(n.brass,E(S/9),E((S+1)/9),.011,1.25)}l(n.brass,[[1.494,.012],[1.573,.089],[1.615,.061],[1.692,.034],[1.814,0]],1.239,6),l(n.gold,[[1.638,.057],[1.648,.063],[1.67,.044]],.85),l(n.prism,[[.935,0],[1.216,.125],[1.286,.094],[1.507,0]],1.35,7);for(let k=0;k<6;k++){const d=k*Ts/3,E=(S,f)=>[S*bi(d),f,S*En(d)];h(n.gold,E(.01,.986),E(.13,1.216),.007),h(n.brass,E(.13,1.216),E(.009,1.484),.006)}l(n.aether,[[1.204,.132],[1.221,.131]],1.17);const u=r(0,1.221,0);s(...u,e*.86,i)}function Cr(n,t,e,i,A,s,r,o=34){const c=p=>{const a=bi(p)*i,l=En(p)*i;return t(a*bi(A)-l*En(s)*En(A),e+l*bi(s),a*En(A)+l*En(s)*bi(A))};for(let p=0;p<o;p++){const a=c(nt*p/o),l=c(nt*(p+1)/o);at(p%6?n.brass:n.gold,a,l,r,r,1.16,5),p%9===0&&it(n.aether,a[0],a[2],[[a[1]-.048,0],[a[1],.036],[a[1]+.048,0]],5,.889)}}function fx(n,t,e,i,A){const[s,r,o]=t(0,0,0);it(n.dark,s,o,[[r-.435,.52],[r+.053,.486],[r+.117,.397],[r+.14,.386],[r+.173,0]],12,.71),it(n.trim,s,o,[[r+.099,.416],[r+.139,.458],[r+.182,.447],[r+.221,.316],[r+.524,.27],[r+.579,.394],[r+.625,.404],[r+.644,0]],8,.92),it(n.gold,s,o,[[r+.538,.318],[r+.558,.368],[r+.568,.368]],8,.85);const c=1.16;if(Cr(n,t,c,.579,0,0,.023,36),Cr(n,t,c,.483,.92,1.34,.014,27),Cr(n,t,c,.376,-.74,-.479,.011,27),e%2===0)it(n.prism,s,o,[[r+.823,.001],[r+1.26,.155],[r+1.421,0]],6,.986),it(n.aether,s,o,[[r+1.216,.145],[r+1.236,.15]],6,1.36);else{it(n.copper,s,o,Array.from({length:13},(p,a)=>[r+c-.221*bi(Ts*a/12),.221*En(Ts*a/12)]),18,.913);for(let p=0;p<4;p++)Cr(n,t,c,.226,.34*p,1.535-.47*p,.008,18)}A(...t(0,1.23,0),.685,1);for(let p=0;p<5;p++){const a=p*nt/5,l=t(.438*En(a),.13,.438*bi(a));it(n.brass,l[0],l[2],[[l[1],.03],[l[1]+i(.12,.269),0]],5,1.46)}}function yx(n,t,e,i,A,s){const[r,o,c]=t(0,0,0),p=o+.243,a=34;it(n.dark,r,c,[[o-.437,e],[o+.05,e],[o+.115,e-.045],[o+.264,e-.037],[o+.272,e-.158],[o+.045,e-.164]],a,.79);for(let h=0;h<a;h++){const u=p+i(.047,.063);it(h%9===8?n.moss:n.trim,r,c,[[p-.073,e-.019],[u-.019,e+.006],[u,e-.016],[u,e-.163],[p-.083,e-.174]],2,i(.594,1.06),nt*h/a,nt*(h+.979)/a)}it(n.gold,r,c,[[p-.038,e+.003],[p-.023,e+.003]],a,.52),it(n.trim,r,c,[[o,.26],[o+.329,.298],[o+.36,.223],[o+.381,.221],[o+.69,.161],[o+.732,.226],[o+.811,.261],[o+.827,0]],10,1.084),it(n.brass,r,c,[[o+.719,.191],[o+.782,.275],[o+.814,.279],[o+.853,.167],[o+.857,0]],10,1.32);const l=1.391;for(let h=0;h<6;h++){const u=nt*h/6,k=(d,E)=>t(d*En(u),E,d*bi(u));at(n.gold,k(.232,.766),k(.351,1.127),.044,.016,.962,6),at(n.brass,k(.351,1.127),k(.082,1.689),.016,.007,1,6)}Cr(n,t,l,.437,0,.254,.019,36),Cr(n,t,l,.366,Ts/2,-.43,.013,27),it(n.prism,r,c,[[o+.974,0],[o+l,.154],[o+1.497,.136],[o+1.732,0]],6,1.344),it(n.aether,r,c,[[o+1.378,.157],[o+1.409,.168]],6,1.196),s.push({x:r,z:c,h:p,w:e-.152}),A(...t(0,l,0),1.21,0)}function Ix(n,t,e,i){const A=new fe;A.setAttribute("position",new $t(e,3)),A.setAttribute("pulse",new $t(i,3));const s=new Ue({transparent:!0,depthWrite:!1,blending:$A,uniforms:{clock:n.time,height:{value:720}},vertexShader:`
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
      }`}),r=new lo(A,s);r.name="Crystal cores • moonlight and amber",r.renderOrder=5,r.userData.noBake=!0,r.onBeforeRender=o=>{s.uniforms.height.value=o.getRenderTarget()?.height||720},t.add(r)}function xx(n,t){const e=ce(882100),i=[],A=[],s=(h,u,k,d,E)=>{i.push(h,u,k),A.push(d,e(0,nt),E)},r=new hn;r.name="The spring avenue • lamps, orreries and pools",t.flush();for(const h of Object.values(t))h.parent&&(h.parent=r);const o=n.fittings=[],c=n.ponds=[];let p=0,a=0;const l=(h,u,k,d,E,S,f=1)=>{const m=Lt(u,d,E),J=(I,R,g)=>m(I,k+R,g),y=(S===2?f:S===1?.506:.184*f)+.145;o.some(I=>I.level===h&&Jd(u-I.x,d-I.z)<y+I.r+1.71)||(o.push({level:h,x:u,y:k,z:d,r:y,type:S}),S===0?Jx(t,J,f,p++%5===4?1:0,e,s):S===1?fx(t,J,a++,e,s):yx(t,J,f,e,s,c))};for(const h of[-1,1]){for(const u of[78.43,72.583,65.64,59.67,52.55,46.49,41.297])l(2,h*3.967,81.087,u,.26*h,0,1.113);for(const u of[69.06,56.114,44.037])l(2,h*3.261,81.092,u,0,2,.952);for(const u of[62.55,49.56])l(2,h*3.549,81.092,u,.31*h,1)}for(const[h,u,k]of[[0,88,33.06],[1,70,58],[2,60,81]])for(let d=0;d<u;d++){const E=nt*(d+.5)/u,S=h===2?77.928:h===1?97.283:Js(E)-.772,f=En(E)*S,m=bi(E)*S;h===0&&(xr(E)<3.4||wo(Qi(E,-.65))<.063)||h===2&&(m>0&&wo(f)<10||Er(f,m,2.5))||h>0&&(wA(h,S,E,2.05)||kr(h,E,4.1)||Yn(h,f,m,1.03))||h===1&&wo(Qi(E,-.57))<.14||n.halls.some(J=>J.level===h&&(Jd(J.x-f,J.z-m)<J.r+3.48||uA(J,f,m,2.71)))||h===0&&d%23===4||l(h,f,k,m,E,h>0&&d%7===2?2:d%5===1?1:0,h>0&&d%7===2?1.431:e(1.027,1.256))}for(const{tier:h,a:u,b:k,r:d,y:E}of KA)for(let S=1;S<=4;S++){const f=u+(k-u)*S/5,m=d+1.334,J=m*En(f),y=m*bi(f);n.halls.some(I=>I.level===h&&uA(I,J,y,1.33))||h===2&&wo(En(f*6))>.844||h===1&&wo(En((f+.65)*6.5))>.717||l(h,J,E,y,f,0,.858)}t.flush(),Ix(n,r,i,A),n.scene.add(r),console.log("Civic gardens",p,"lamps,",a,"relics,",c.length,"fountains")}const{sin:gs,cos:Oo,abs:fd}=Math;function Rx(n,t){const e=new hn,i=ce(731819);e.name="Water gardens",t.flush();for(const E of Object.values(t))E.parent&&(E.parent=e);const A=Re(4485944),s=Re(6918966),r=Re(4683338),o=[Re(15197652),Re(11909087),Re(14080458)],c=[0,0,0,1,1,1,1,0];let p=0,a=0,l=0;const h=(E,S,f,m,J,y,I)=>{const R=E(0,S,0),g=E(-m,S+J*.59+y,f*.47),x=E(m,S+J*.59+y,f*.47);t.foliage.face(R,g,E(0,S+J,f),x,I,c)},u=(E,S,f,m,J)=>{const y=o[J];for(let I=0;I<13;I++){const R=I*2.4,g=Lt(E,f,R),x=m*(1-I*.038);h(g,S,x,.244*m,m*(.463+.048*I),-.124*m,Xt(y,i(.87,1.1)))}it(t.aether,E,f,[[S,.007],[S+.697*m,.31*m],[S+.878*m,.001]],6,1.074),l++},k=(E,S,f,m,J)=>{const y=Lt(E,f,i(0,nt)),I=y(0,S+.013,0),R=Xt(r,i(.71,1.39)),g=(x,T=1)=>y(m*gs(x*.498)*T,S+.017+.006*gs(x*2.17),m*Oo(x*.498)*T);for(let x=0;x<12;x+=2)t.foliage.face(I,g(x),g(x+1),g(x+2),Xt(R,i(.88,1.07)),c);J&&u(E,S+.026,f,m*.611,0),a++},d=(E,S,f,m,J)=>{const y=i(0,nt);for(let I=0;I<11;I++){const R=Lt(E,f,y+2.4*I),g=m*i(.053,.12);h(R,S,i(.23,.98)*m,g,i(.14,J?1.97:.917)*m,.23*m,Xt(I%2?A:s,i(.79,1.27)))}if(i()<.23){const I=S+1.07*m,R=Lt(E,f,y);t.foliage.face(R(-.008,S,0),R(-.004,I,0),R(.004,I,0),R(.008,S,0),A,c),u(E,I,f,m*.256,1+Math.floor(i(0,2)))}};for(const{a:E,b:S,r:f,y:m}of KA){const J=fd(E-S)*f;for(const y of[-1,1])for(let I=2.4;I<J-1.28;I+=i(.211,.715)){if(fd(I-.47*J)<2.3||gs(I*1.744+f+y)+i(-1,1)<-.42)continue;const R=E+(S-E)*I/J,g=f+.808*y,x=g*gs(R),T=g*Oo(R),M=i(.094,.168),b=m+i(.293,.339);it(t.moss,x,T,[[m+.192,.407*M],[b-.068,M],[b-.015,M*.79],[b,.012]],7,i(.621,.99)),i()<.68&&d(x,b-.034,T,i(.094,.236),!1),p++}}for(let E=0;E<151;E++){const S=i(0,nt);if(xr(S)<6.4)continue;const f=E%3?1:-1;for(let m=0;m<10;m++){const J=S+i(-.018,.018),y=(f>0?Js(J):il(J))+f*i(.18,1.53);m<4?d((y-f*.19)*gs(J),To-.081,(y-f*.19)*Oo(J),i(.26,.51),!0):k(y*gs(J),To,y*Oo(J),i(.096,.225),i()<.23)}}for(const{x:E,z:S,h:f,w:m}of n.ponds)for(const J of[0,2,3,5]){const y=nt*J/6;for(let I=-1;I<=1;I++){const R=m*i(.683,.829),g=y+I*.192;k(E+R*gs(g),f,S+R*Oo(g),m*i(.072,.118),!I)}}t.flush(),n.scene.add(e),console.log("Water gardens",p,"moss cushions,",a,"lily pads,",l,"blooms")}const{sin:BA,cos:Zo,min:su,PI:Tx}=Math,yd=[8280115,3297105,9990980,7232323,3496024,8414014].map(Re),dl=Re(14534291),Bi=[1.43,.945,.584],gx=[[[1.05,1.012,.956],[1.14,.98,.79]],[[.942,.998,1.075],[.714,.847,.83]],[[1.043,1.048,.994],[1.08,.951,.775]],[[1.116,.986,.85],[1.266,.928,.672]],[[1.045,1.005,.962],[.85,.911,.846]],[[1.103,1.036,.936],[1.279,.98,.728]]];function Id(n,t,e){const[i,A]=gx[(t.id*5+Math.floor(t.id/4))%6];n.shell.wash=e?i:null,n.trim.wash=e?i.map(s=>.68+.32*s):null,n.copper.wash=e?A:null,n.brass.wash=e?A.map(s=>.59+.41*s):null}function le(n,t,e,i=0){const A=BA(i),s=Zo(i);return(r,o,c)=>n(t+r*s+c*A,o,e-r*A+c*s)}function xd(n,t,e,i=1){const[A,,s]=t(0,0,0),o=[[0,.325],[.077,.34],[.303,.379],[.534,.389],[.763,.375],[.97,.34],[1.04,.324]].map(([c,p])=>[e+c*i,p*i]);it(n.oak,A,s,[...o,[e+i*1.04,.295*i],[e+i*1.015,.295*i],[e+i*1.015,0]],16,Bi);for(const[c,p]of[[.045,.352],[.239,.387],[.76,.391],[.943,.36]])it(n.iron,A,s,[[e+i*c,i*(p-.018)],[e+i*(c+.012),i*p],[e+i*(c+.064),i*p],[e+i*(c+.073),i*(p-.019)]],16,1.32);for(let c=0;c<12;c++){const p=nt*c/12;for(let a=1;a<o.length;a++){const l=h=>t(BA(p)*o[h][1],o[h][0],Zo(p)*o[h][1]);at(n.iron,l(a-1),l(a),.003*i,.004*i,.49,3)}}for(let c=-2;c<=2;c++){const p=.112*i*c,a=Math.sqrt(.085*i*i-p*p);at(n.iron,t(-a,e+i*1.017,p),t(a,e+i*1.017,p),.004,.004,.51,3)}}function Mx(n,t,e,i=1,A=!1){const s=(o,c,p)=>t(o*i,e+c*i,p*i),r=A?.52:.805;P(n.oak,s,0,.064,0,1.03,r-.084,.744,Bi);for(const o of[-.389,.389]){for(let c=0;c<4;c++)P(n.oak,s,0,c*r/4,o,1.061,r/4-.009,.051,Xt(Bi,.74+.31*Zo(c*7.9+o)));for(const c of[-.456,.456])P(A?n.iron:n.oak,s,c,0,o*1.067,.087,r,.045,1.39);A?P(n.brass,s,0,r-.161,o*1.1,.092,.19,.044,1.52):at(n.oak,s(-.44,.065,o*1.086),s(.44,r-.046,o*1.086),.049,.049,Bi,4)}for(let o=0;o<6;o++)P(n.oak,s,0,r-.025,(o-2.5)*.135,1.09,.06,.129,Xt(Bi,1.21+.28*BA(3*o)));if(A)for(const o of[-.456,.456])P(n.iron,s,o,r+.02,0,.086,.03,.821,1.5)}function ru(n,t,e,i){const[A,,s]=t(0,0,0),r=.7+.15*(i%4),o=[[0,.128],[.074,.152],[.283,.235],[.417,.197],[.491,.092],[.592,.09],[.608,.111],[.633,.108],[.641,.07],[.54,.064]];it(n.linen,A,s,o.map(([c,p])=>[e+c*r,p*r]),16,Re([10049083,6652288,12882016,7488825][i%4]));for(const c of[-1,1]){const p=a=>t(c*r*(.094+.132*BA(Tx*a)),e+r*(.543-.183*a),0);for(let a=0;a<7;a++)at(n.copper,p(a/7),p((a+1)/7),.017,.018,1.39,5)}it(n.brass,A,s,[[e+.264*r,.234*r],[e+.288*r,.239*r]],16,1.5)}function bx(n,t,e,i){if(i===4)xd(n,le(t,-.55,0),e,.91),xd(n,le(t,.21,.005),e,.77),ru(n,le(t,.753,.027),e,1);else if(i===5){Mx(n,le(t,-.288,0),e,1.1,!0);for(let A=0;A<3;A++)ru(n,le(t,.545+A*.132,.192-A*.228),e,A)}else if(i===6){for(const A of[-.917,.917])for(const s of[-.378,.378])P(n.oak,t,A,e,s,.084,A<0?.81:.56,.084,Bi);P(n.oak,t,0,e+.189,0,1.87,.156,.85,Bi),P(n.oak,t,-.91,e+.319,0,.075,.411,.787,Bi),P(n.linen,t,0,e+.34,0,1.8,.117,.78,dl,.978,0,.918),P(n.linen,t,-.676,e+.451,0,.369,.124,.578,dl,.78,0,.88),P(n.linen,t,.297,e+.444,0,1.158,.052,.833,yd[1]),P(n.linen,t,.297,e+.168,-.413,1.158,.286,.045,yd[1]);for(const A of[-.207,-.149,.798])P(n.linen,t,A,e+.492,0,.024,.01,.84,dl),P(n.linen,t,A,e+.173,-.437,.024,.323,.006,dl)}else{for(const A of[-.76,.76])P(n.oak,t,A,e,0,.113,1.79,.45,Bi);for(let A=0;A<3;A++){const s=e+A*.62+.075;P(n.oak,t,0,s,0,1.686,.069,.58,Bi);for(let r=0;r<3;r++)ru(n,le(t,(r-1)*.471,0),s+.069,(r+A)%3)}}}const qx=[4481580,5662256,7108145,8413478,10244908,3952944].map(Re);function Vx(n,t){const e=ce(6719+t.id*8121);let i=0;const{x:A,z:s,rot:r,r:o,bays:c,H:p}=t,a=(l,h,u)=>[A+(o+u)*BA(l),h,s+(o+u)*Zo(l)];for(let l=1;l<c-1;l++){const h=t.rim?su(t.rim[l],t.rim[(l+1)%c])-.34:p-.48;if(h<2.6||l%2===0&&l%3)continue;const u=su(h,e(4.9,14.7)),k=r+nt*(l+.5)/c;for(let d of[-1,1]){const E=e(0,5),S=(t.id+l)%4===1,f=Math.ceil(u/.21),m=y=>a(k+d*(.614+.124*BA(E+y*.72)+.07*Zo(2.24*y))/o,y,.158+.084*BA(y*.9+E)+.295*(1-su(y/3,1)));let J=m(.48);for(let y=1;y<=f;y++){const I=y/f,R=.48+(u-.48)*I,g=m(R);at(n.bark,J,g,.035-.022*I,.034-.022*I,.66,3);for(let x=0;x<4;x++){const T=e(.068,.222),M=(x%2?1:-1)*e(.12,.43),b=k+(M+d*.637+.088*BA(E+R*.72))/o,q=e(.205,.443),U=R+e(-.128,.125),W=a(b,U,q),O=a(b+M*.41/o,U-T*1.29,q+T*.6),Q=Xt(qx[S?2+y%3:[0,1,2,5][(y+x)%4]],e(.616,1.399)),w=a(b-T*.86/o,U-T*.31,q+T*.13),L=a(b+T*.86/o,U-T*.36,q+T*.11),D=a(b+M*.18/o,U-T*.58,q+T*.62);n.foliage.tri(W,w,D,Q,null,null,[.5,0,0,.35,.5,.71]),n.foliage.tri(w,O,D,Q,null,null,[0,.35,.5,1,.5,.71]),n.foliage.tri(W,D,L,Xt(Q,.77),null,null,[.5,0,.5,.71,1,.35]),n.foliage.tri(D,O,L,Xt(Q,.77),null,null,[.5,.71,.5,1,1,.35]),(x===1||x===2)&&at(n.bark,g,W,.011,.006,.79,3)}J=g}i++}}t.shoots=i}const ou=[4681787,4747580,5535552,8556612,6258224,3563065,7309101].map(Re),Rd=[4352556,4545570,5273911,2839588,4616754,6980664].map(Re),Cx=[14865836,14924882,11383511,12744526,15258820].map(Re),Qo=Lt(0,0),Ur=(n,t)=>t[Math.floor(n(0,t.length))];function Ms(n,t,e,i,A,s,r,o){const c=Wt(e),p=Yt(e),a=[t[0]+c*i,t[1]+A,t[2]+p*i],l=[t[0]+c*i*.42-s*p,t[1]+A*.45+.11*i,t[2]+p*i*.42+s*c],h=[t[0]+c*i*.49+s*p,t[1]+A*.53+.09*i,t[2]+p*i*.49-s*c];if(!o)n.face(t,l,a,h,r,[.5,0,0,.55,.5,1,1,.55]);else{const u=[t[0]+c*i*.54,t[1]+.59*A+.235*i,t[2]+p*i*.54];n.tri(t,l,u,r,null,null,[.5,0,0,.41,.5,.62]),n.tri(l,a,u,r,null,null,[0,.41,.5,1,.5,.62]),n.tri(a,h,u,r,null,null,[.5,1,1,.48,.5,.62]),n.tri(h,t,u,r,null,null,[1,.48,.5,0,.5,.62])}}function kl(n,t,e,i,A,s,r,o=!1){const c=r?12:8,p=r?7:5,a=s(0,4),l=(u,k)=>{const d=Wt(k),E=Yt(k),S=1+.163*Wt(5*u+a)*E+.093*Yt(u*3-k*5)+.087*Wt(11*u+a-k*7)*E,f=Wt(u)*E,m=Yt(u)*E;return{p:[t[0]+f*e*S,t[1]+d*i*S,t[2]+m*e*S],n:nn([f,d*e/i,m]),y:d}};for(let u=0;u<(r?2:1);u++){let k;const d=GA(1,Math.round(e*nt/2.21));for(let E=0;E<=p;E++){const S=[],f=Vn(-1.565,1.565,E/p);for(let m=0;m<=c;m++){const J=l(m*nt/c+u*1.183,f);u&&(J.p=J.p.map((I,R)=>.731*I+.269*t[R]));const y=Xt(A,s(.916,1.481)*(.824+.318*J.y)*(u?.667:1));if(S.push({...J,tint:y}),m&&E){const I=k[m-1],R=k[m],g=S[m-1],x=S[m],T=(m-1)/c*d,M=m/c*d,b=(E-1)/p*d*.56,q=E/p*d*.56;n.crown.face(I.p,R.p,x.p,g.p,1,[T,b,M,b,M,q,T,q],[I.n,R.n,x.n,g.n],[I.tint,R.tint,x.tint,g.tint])}}k=S}}const h=Math.round((r?274:64)*e*(e+i)*.73);for(let u=0;u<h;u++){const k=s(0,nt),{p:d,y:E}=l(k,Math.asin(s(-.91,1))),S=s(.091,.214)*(r?.96:1.37)*dn(1.24,e*.28+.611),f=s(.7,1.31),m=Xt(A,s(.66,1.813)*(.767+E*.438)),J=k+s(-1.31,1.31);if(Ms(n.foliage,d,J,S,S*(E*.73+s(-.51,.79)),S*.398,m,!1),r&&!o&&u%2===0&&Ms(n.foliage,d,J+1.39,S*f,S*s(-.59,.41),S*.44,Xt(m,.81),!1),r&&e>.75&&!(u%103)){const y=[t[0]*.39+d[0]*.61,t[1]*.47+d[1]*.53-.161*e,t[2]*.448+d[2]*.552];at(n.bark,t,y,.04*e,.021*e,.762,4),at(n.bark,y,d,.021*e,.006*e,.83,4)}}}function au(n,t,e,i,A,s,r=!1){if(!pu(n,t,i,1.27*A))return;const o=Ur(s,ou),c=s(.7,1.248);kl(n,[t,e+A*.26,i],A*.84,A*.76*c,o,s,r);for(let p=0;p<(r?6:3);p++){const a=s(0,nt),l=A*s(.27,.64),h=s(.48,.84),u=vt(t,i,A*h,a,e+A*s(.12,.76));kl(n,u,l,l*s(.67,1.03),Xt(o,s(.69,1.38)),s,r,!0)}}function lu(n,t,e,i,A,s,r,o=null){if(!pu(n,t,e,A*1.24))return;const c=o||Ur(s,ou),p=i*s(.026,.039),a=[t,-.066,e],l=[t+s(-.3,.3),i*.28,e+s(-.43,.43)],h=[t+s(-.68,.68),i*.553,e+s(-.46,.42)];at(n.bark,a,l,p*1.35,p*.92,1,9),at(n.bark,l,h,p*.934,p*.64,1,8);const u=r?12:8;for(let k=0;k<u;k++){const d=k*2.39996+s(-.281,.284),E=(k+.4)/u,S=A*(1-E)*s(.71,1.065),f=E>.48?h:l,m=vt(t,e,S,d,i*(.489+E*.413)+s(-.3,.428)),J=vt(t,e,S*.57,d+s(-.396,.38),f[1]+.398*(m[1]-f[1]));at(n.bark,f,J,.46*p,.266*p,1,6),at(n.bark,J,m,.269*p,.093*p,1,5);for(let y=0;y<3;y++){const I=s(.205,.42)*A,R=vt(m[0],m[2],y===0?0:I*.791,d+s(-2.68,2.83),m[1]+(y===0?.051:.39)*I);y&&at(n.bark,m,R,.096*p,.027*p,1,4),kl(n,R,I,I*s(.75,1.218),Xt(c,s(.74,1.24)),s,r)}}}function Zn(n,t,e,i,A,s,r,o,c){const{x:p,z:a,r:l}=t,h=Math.ceil(s*(c?7.5:4.518)),u=Ur(o,Rd);for(let k=0;k<h;k++){const d=o(0,nt),E=o(-.5,.5)*s,S=e+E/l,f=A*o(.48,1.16)*(1-.717*Sn(2*E/s)),m=o(-.38,.36),J=Xt(u,o(.63,1.29)),y=Math.ceil(f/(c?.099:.157));let I;for(let R=0;R<=y;R++){const g=R/y,x=f*g,T=S+(Wt(x*3.63+d)*.064+m*g+.173*Wt(g*5.7+d))/l,M=l+r*(1-.478*dn(1,x*.462))+.071*Yt(d+x*3.21),b=vt(p,a,M,T,i-x);I&&(k%3===0||c)&&at(n.bark,I,b,.018*(1-.71*g),.018*(1-.714*g),.612,3);const q=o(.116,.284)*(1-.421*g)*(c?1:1.25),U=T+(R%2?-1:1)*o(.348,1.79),W=Xt(J,o(.61,1.5));Ms(n.foliage,b,U,q,-q*o(.087,1.13),q*.561,W,c),R%2===0&&Ms(n.foliage,b,U-1.968,q*.74,-q*o(-.34,.884),q*.49,Xt(W,.75),!1),I=b}}for(let k=0;k<s*1.8;k++){const d=o(-s/2,s/2),E=vt(p,a,l+r-.09,e+d/l,i+o(-.366,.156)),S=o(.211,.507);kl(n,E,S,S*o(.61,.937),Xt(u,o(.62,1.07)),o,c,!0)}}function Ux(n,t,e,i){for(const A of t){const{hero:s,rot:r,H:o,r:c,bays:p,satellite:a}=A,l=s?7:a?2:4;for(let k=0;k<l;k++){const d=s&&k<5?r+e(-1.601,1.624):e(0,nt),E=s&&i;Zn(n,A,d,o-.376,e(2.1,s?8:5.1),e(1.36,4.314),.602,e,E)}const h=o>=26.9?5:o>=21?4:o>=15?3:2,u=(o-(a?3.038:3.892)-.592)/(h-1);for(let k=0;k<p;k++){const d=r+nt*k/p;if(!a&&k%4===0&&Zn(n,A,d,.592+u+1.618,e(1.377,k===0?2.24:4.26),e(1.323,3.068),1.61,e,s&&i),s&&Math.min(k,p-k)<4||e()<.236){const E=1+Math.floor(e(0,h-2)),S=.592+u*E+.923;Zn(n,A,d+e(-.038,.038),S,e(1.282,s?4.28:2.67),e(.529,1.73),.266,e,s&&i)}}if(s)for(const k of[-1,1]){const d=r+k*nt*1.486/p;Zn(n,A,d,o*.738,e(8.479,11.993),e(1.646,2.727),.497,e,i)}}}function jx(n,t,e){const i=[12823758,9798317,9663382,11114690,14998476].map(Re);for(const A of t){if(!A.hero&&A.z<3)continue;const{x:s,z:r,r:o,rot:c,H:p,bays:a,hero:l}=A,h=p>=26.9?5:p>=21?4:p>=15?3:2,u=(p-.592-(A.satellite?3.038:3.892))/(h-1),k=l?6:2;for(let d=0;d<k;d++){const E=c+(d%2?-1:1)*nt/a*(d>>1),S=d===0&&l,f=S?.592+u+1.644:.592+u*(1+d%GA(1,h-2))+1.017,m=S?o+1.674:o+.281,J=i[(d+1)%i.length];for(let y=0;y<(l?15:6);y++){const I=E+e(-1.34,1.34)/o,R=e(.42,1.699),g=vt(s,r,m+e(-.048,.234),I,f+e(-.106,.25)),x=e(-.219,.224),T=Math.round(R/.068);let M=g;for(let b=0;b<=T;b++){const q=b/T,U=R*q,W=e(.083,.157)*(1-q*.558),O=[g[0]+Wt(6.8*U)*.045+x*q,g[1]-U,g[2]+.055*Wt(4*U)];b&&b%2===0&&at(n.bark,M,O,.008,.007,.683,3),b%2||(M=O);for(let Q=0;Q<2;Q++){const w=b*2.387+Q*Math.PI,L=b<3?Ur(e,Rd):Xt(J,e(.597,1.263));Ms(n.foliage,O,w,W,-.83*W,.509*W,L,!1),b>2&&Ms(n.foliage,O,w+.447,W*.707,-.79*W,.449*W,Xt(L,1.38),!1)}}}}}}function cu(n,t,e,i,A,s,r,o){if(!pu(n,t,e,.65*dn(i,A)))return;const c=Lt(t,e,s),p=28,a=5,l=o(-1.116,1.113),h=o(0,nt);let u;for(let k=0;k<=a;k++){const d=[],E=(k+.047)/(a+.047);for(let S=0;S<=p;S++){const f=S*nt/p,m=E*(1+Wt(4*f+l)*.075+Yt(7*f+h)*.047),J=(1-E*E)*r-.047+.056*Wt(f*4.18+k*1.39)*E,y=c(Wt(f)*m*i,J,Yt(f)*m*A);d.push(y),k&&S&&n.bed.face(u[S-1],d[S-1],d[S],u[S],o(.85,1.14))}u=d}}function Wx(n,t,e,i,A,s,r=!1){const o=Ur(s,ou),c=Math.floor(s(4,10));for(let p=0;p<c;p++){const a=s(0,nt),l=A*s(.55,1.31),h=l*s(.086,.743),u=l*s(.017,.053),k=vt(t,i,s(0,.129),a,e),d=vt(k[0],k[2],h,a,e+l*.91),E=vt(k[0],k[2],h*.27,a,e+l*.57),S=[u*Yt(a),0,-u*Wt(a)],f=Ye(E,en(S,-.63)),m=Ye(E,en(S,.64)),J=Xt(o,s(.82,1.603));n.grass.face(Ye(k,en(S,-1)),f,m,Ye(k,S),J,[0,0,0,.55,1,.55,1,0]),n.grass.tri(f,d,m,Xt(J,1.11),null,null,[0,.55,.5,1,1,.55])}if(r){const p=[t,e+A*1.418,i],a=Ur(s,Cx);at(n.grass,[t,e,i],p,.008,.005,o,3);for(let l=0;l<5;l++)Ms(n.grass,p,l*nt/5,.061,s(.008,.052),.035,a,!1)}}function Gx(n,t){it(n.terrace,0,0,[[-.66,87],[0,87],[0,45.7]],240,.863),P(n.dark,Qo,0,-1.32,38.71,9.6,1.355,14.95,.82);for(let A of[-1,1])for(let s=7;s<52;s++){const r=23+(s+.5)*1.196;P(n.dark,Qo,A*4.56,.017,r,.493,.111,1.164,t(1.24,1.74)),P(n.moss,Qo,A*4.91,.014,r,.192,.166,1.173,t(.741,1.44)),t()>.11&&P(n.brass,Qo,A*4.379,.126,r,.049,.019,1.082,t(.56,.73))}for(let A=12;A<83;A++){const s=22.25+(A+.5)*.751;let r=-4.301;for(;r<4.16;){const o=dn(4.301-r,t(1.02,2.125)),c=.072+t(-.018,.029);P(n.terrace,Qo,r+o*.5,.015,s,o-.019,c,.724,t(1.11,1.68)),r+=o}}const e=0,i=36.6;it(n.terrace,e,i,[[-1.11,5.578],[.138,5.578],[.227,5.471],[.227,0]],96,.931);for(let A of[1.178,1.264,3.63,4.081,4.27,5.053,5.272])it(n.brass,e,i,[[.226,A],[.25,A],[.25,A-.048],[.227,A-.048]],96,.851);for(let A=0;A<16;A++){const s=nt*A/16,r=A%2===0?3.607:2.78,o=vt(e,i,1.869,s,.245),c=vt(e,i,1.318,s-.179,.245),p=vt(e,i,r,s,.245),a=vt(e,i,1.318,s+.179,.245);n.copper.tri(c,o,a,.91),n.brass.tri(c,p,o,1.07),n.brass.tri(o,p,a,.782);const l=vt(e,i,4.671,s,0),h=Lt(l[0],l[2],s);P(n.brass,h,0,.226,0,.065,.028,.71,.89);for(let u of[-1,1])P(n.brass,h,u*.359,.226,0,.053,.028,.419,.77)}}function Kx(n,t,e,i,A,s,r){it(n.dark,t,e,[[.04,1.47],[.278,1.47],[.319,1.26],[.58,1.262],[.626,1.046]],12,1.245),it(n.trim,t,e,[[.61,.919],[.89,1.01],[1.295,.746],[1.379,.847],[1.609,.774],[i-.994,.539],[i-.783,.793],[i-.647,.96],[i-.531,.917],[i-.401,.593],[i,.57]],8,.828,A,nt+A,!1);for(const l of[1.312,1.658,i-.928,i-.482]){const h=l<1.5?.854:l<2?.79:l<i-.6?.718:.829;it(n.brass,t,e,[[l-.021,h],[l+.07,h]],8,1.1,A,nt+A,!1)}const o=vt(t,e,0,0,i+1.097),c=nn([.237,1,-.366]);at(n.brass,Ye(o,en(c,-1.31)),Ye(o,en(c,1.366)),.049,.042,1.12,8);for(let l=0;l<4;l++){const h=A+l*1.407,u=[.151,1.07,.838,1.548][l],k=1.153-l*.123,d=S=>Ye(o,[k*(Yt(S)*Yt(h)-Wt(S)*Wt(h)*Yt(u)),k*Wt(S)*Wt(u),k*(Yt(S)*Wt(h)+Wt(S)*Yt(h)*Yt(u))]),E=56;for(let S=0;S<E;S++){if(s&&(S>24&&S<31&&l===0||S>36&&S<50&&l===1))continue;const f=d(nt*S/E),m=d(nt*(S+1)/E),J=l===0?.052:.035;at(l%2===0?n.copper:n.brass,f,m,J,J,1,6),l===0&&!(S%4)&&at(n.brass,f,Ye(f,[0,.144,0]),.024,.024,.992,5)}}const p=o[1];it(n.brass,t,e,Array.from({length:13},(l,h)=>[p-.297*Yt(h*Math.PI/12),.298*Wt(h*Math.PI/12)]),16,1.23),Zn(n,{x:t,z:e,r:.638},A+.274,i-.588,i-.76,1.162,.206,r,!0)}function wx(n,t,e){for(const A of[-1,1]){for(const s of[42.7,56.4,78.4])cu(n,A*9.918,s,4.78,s>70?A===1?1.68:5.127:5.822,0,.467,t);for(let s=0;s<43;s++){const r=t(33,84.17);if(r>60.11&&r<66.4)continue;const o=A*t(5.651,9.331);au(n,o,.128,Yn(2,o,r,1.1)?r-4:r,t(.422,1.257),t,e)}for(let s=0;s<(e?924:341);s++){const r=t(33.41,84.48),o=A*t(4.61,7.002),c=Sn(o)<5.1?.118:.067;Wx(n,o,c,r,t(.153,.609),t,s%13===0)}Kx(n,A*7.459,49.453,A<0?5.76:5.728,A*.734,A<0,t);for(const s of[34.4,44.6,56.327,68.852,80.841]){const r=A*5.568;it(n.dark,r,s,[[0,.466],[.272,.466],[.371,.362],[.82,.319],[.91,.408],[1.002,.307]],8,1.1),it(n.copper,r,s,[[1,.293],[1.16,.168],[1.269,.143],[2.462,.102],[2.506,.183]],8,.91),it(n.brass,r,s,[[2.452,.123],[2.567,.256],[2.631,.262],[2.723,.116]],8,.81),cA(n,r,2.719,s,1.243,A*.684)}}const i=[[-12.81,47.35,10.43,4.71,5337911],[12.623,54.448,9.894,4.88,8885061],[-10.522,75.345,7.616,3.826,8491834],[11.67,76.992,6.049,3.07,6651953],[22.692,43.543,8.368,4.415,5533493],[-24.382,56.49,12.336,5.183,6716728]];for(const[A,s,r,o,c]of i)lu(n,A,s,r,o,t,e,Re(c))}function Ox(n,t,e,i){for(let A=0;A<42;A++){const s=e(.544,nt-.488),r=e(49.87,61.2),o=r*Wt(s),c=r*Yt(s);cu(n,o,c,e(3.483,8.243),e(1.926,5.558),s,e(.219,.779),e);for(let p=0;p<4;p++){const a=vt(o,c,e(.624,4.258),e(0,nt),.171);a[2]>24&&Sn(a[0])<18.5||au(n,a[0],a[1],a[2],e(.554,1.611),e,!1)}}for(let A=0;A<68;A++){const s=e(.212,nt-.216),r=e(77.842,82.594);if(kr(2,s,6.1)||Yn(2,Wt(s)*r,Yt(s)*r,2.95))continue;const o=Wt(s)*r,c=Yt(s)*r,p=c>24;cu(n,o,c,e(2.247,4.83),2.613,s,.658,e),au(n,o,.34,c,e(1.09,3.483),e,!1),A%3===0&&lu(n,o,c,e(6.304,12.237),e(2.711,4.141),e,p&&i)}for(let A=0;A<37;A++){const s=e(.647,nt-.569),r=e(48.5,59.783),o=r*Wt(s),c=r*Yt(s);t.some(p=>aA(p.x-o,p.z-c)<p.r+2.884)||lu(n,o,c,e(5.849,10.837),e(2.549,4.512),e,!1)}}function pu(n,t,e,i){if(Er(t,e,i+.47))return!1;for(const A of n.halls){const s=t-A.x,r=e-A.z;if(s*s+r*r<(A.r+i)**2||aA(s-Wt(A.rot)*(A.r+1.86),r-Yt(A.rot)*(A.r+1.86))<i+1.58)return!1}return!0}function Zx(n,t,e){const i=e!=="live";Gx(n,ce(4173389)),Ux(n,t.filter(A=>!A.damage),ce(45772),i),jx(n,t.filter(A=>!A.damage),ce(88418)),n.flush(),wx(n,ce(29143),i),n.flush(),Ox(n,t,ce(2345568),i)}const Qx={0:[-.86,.47,1],1:[.33,.23,0],3:[1.37,.56,1],5:[2.33,.27,0],8:[3.82,.14,0],10:[4.32,.38,1],12:[5.67,.34,0],15:[-.62,.18,0],18:[2.22,.34,0]},Nx={0:[-1.31,.53,1],2:[-.09,.12,0],3:[-.67,.32,1],5:[.47,.12,0],7:[.84,.31,0],8:[2.51,.46,1],10:[3.04,.24,0],12:[4.47,.21,0]};function Td(n,t){const e=(n===2?Qx:Nx)[t];return e?{angle:e[0],survival:e[1],copper:!!e[2],tier:n,seed:10311*n+97*t}:null}function Qe(n,t,e,i,A,s,r,o,c,p,a=.16){const l=()=>p(.035,.31),h=[[-1+l(),1],[1-l(),1],[1,1-l()],[1,-1+l()],[1-l(),-1],[-1+l(),-1],[-1,-1+l()],[-1,1-l()]],u=p(-a,a),k=p(-a,a),d=(y,I,R,g,x)=>t(e+I*s*y*.5,i+r*(g+k*I*.46+u*R*.52+x),A+R*o*y*.5),E=[],S=[],f=[];for(const[y,I]of h){const R=1+p(-a,a)*.47;E.push(d(R,y,I,0,-.015)),S.push(d(R,y,I,.87,p(-a,a)*.48)),f.push(d(R-p(.046,.132),y,I,1,p(-a,a)*.25))}const m=t(e,i+r,A),J=t(e,i,A);for(let y=0;y<8;y++){const I=(y+1)%8;n.face(E[y],E[I],S[I],S[y],Xt(c,p(.72,.96))),n.face(S[y],S[I],f[I],f[y],Xt(c,1.03));const R=g=>[g[0],g[2]];n.tri(f[y],f[I],m,c,null,null,[...R(f[y]),...R(f[I]),...R(m)]),n.tri(E[I],E[y],J,Xt(c,.42))}}function Px(n,t,e){const{x:i,z:A,r:s,damage:r}=t;if(r.remote)return;const o=r.angle,c=Lt(i,A,o),p=Math.min(6.7,s*.91),a=r.copper?3.79:5.1,l=(u,k)=>1.89*Math.max(0,1-((u/p)**2+((k-.26)/a)**2))**1.75;for(let u=0;u<370;u++){const k=e(-1.42,1.42)*p,d=1.05+e()**1.52*(a+1.78),[E,,S]=c(k,0,s+d),f=aA(E,S);if(uA(t,E,S,.67)||r.tier===2&&(f>86.5||S>17&&Sn(E)<5.95)||r.tier===1&&(f<89.2||f>113.7)||wA(r.tier,f,Math.atan2(E,S),.74))continue;const m=l(k,d),J=(u<120?e(.32,1.09):e(.051,.47))*(.77+m*.34),y=J*e(.33,.91),R=Yn(r.tier,E,S,J*.85)?(r.tier===2?84.43:112.96)/f:1,g=Lt(E*R,S*R,o+e(-1.5,1.5)),x=e()<.23?n.moss:e()<.47?n.trim:n.dark,T=u<120?-.096:GA(-.025,m*.6-y*.52),M=J*e(.61,1.64),b=r.tier===2&&n.trailScale?n.trailScale(E,S,.54*aA(J,M)):1,q=b<1?on(E,S)+dn(0,T)*b:T;Qe(x,g,0,q,0,J*b,(y+(u<120?m*.63:0))*b,M*b,e(.48,1.12),e,.34)}if(Sn(We(r.angle-t.rot))*s<p+2.44)return;const h=Lt(i+(s+2.29)*Wt(o),A+(s+2.29)*Yt(o),o-.28);Lx(n,h,e,dn(5.7,p*1.18))}function Lx(n,t,e,i){for(let A=0;A<6;A++){const s=(A+.48)/6,r=i*(s-.52),o=i/6-.042,c=e(-.1,.1),p=e(-.074,.124),a=.46+.18*s+p;Qe(n.dark,t,r,-.083,c,o*1.18,a-.096,.85,.73,e,.32);const l=(h,u)=>t(r+h,a+Wt(u)*.43,Yt(u)*.43+c+.103*h);for(let h=0;h<10;h++){const u=nt*h/10,k=nt*(h+1)/10,d=-o*.5,E=o*.5,S=l(d,u),f=l(E,u),m=l(E,k),J=l(d,k);n.shell.face(S,f,m,J,.76),n.dark.tri(S,J,t(r+d,a,c-.103*o*.5),.73),n.dark.tri(m,f,t(r+E,a,c+.103*o*.5),.76)}}}function Bx(n,t,e,i,A){const{x:s,z:r,r:o,H:c}=t,p=o*.72,a=o+.59;for(let l=0;l<4;l++){const h=e+(i-e)*l/4,u=h+(i-e)*.25,k=3+Math.floor(A(0,7)),d=(S,f,m=0)=>{const J=f*.119,y=a*Yt(J)+m+.035*Wt(S*11+f)*f;return vt(s,r,y,S,c+p*Wt(J)+m+.026*f*Yt(S*8+f*.47))};for(let S=0;S<k;S++){const f=d(h,S),m=d(h,S+1),J=d(u,S),y=d(u,S+1);n.copper.face(f,J,y,m,.85),n.iron.face(m,y,J,f,.51)}const E=k+(l%2===0?2:0);for(let S=0;S<E;S++)at(n.gold,d(h,S,.045),d(h,S+1,.045),.084,.069,.91,5)}}function vx(n,t,e,i){const{x:A,z:s,H:r,r:o,rot:c,bays:p,damage:a}=t,l=ce(a.seed),h=nt*o/p,u=nt/p,k=t.floors,d=t.rise,E=J=>Sn(We(J-a.angle)),S=J=>{const y=ur((E(J)-.037)/(a.copper?1.24:2.64)),I=a.copper?1.145:.916;return r*(a.survival+(I-a.survival)*y*y*(3-2*y))+.69*Wt(11.4*J+t.x)+.44*Yt(5.7*J+t.z)+.39*Wt(32*J+.35)},f=(J,y,I,R,g)=>it(J,A,s,y,6,I,R,g);it(n.dark,A,s,[[-.25,o+.844],[.22,o+.89],[.29,o+.76],[.56,o+.53],[.72,o+.19],[.72,o-.8],[.36,o-.8],[.36,0]],p*6,.86),it(n.trim,A,s,[[.327,o+.752],[.447,o+.68],[.541,o+.56]],p*6,.81);const m=t.rim=[];for(let J=0;J<p;J++){const y=c+J*u,I=y-u*.5,R=y+u*.5,g=Math.min(S(y),S(I)+.67,S(R)+.67),x=ur(Math.floor((g-.68)/d),J===0?1:0,k),T=.68+x*d;m.push(T);for(let O=0;O<x;O++){const Q=.68+O*d,w=Q+d,L=O===0&&J===0,D=O===k-1?"gallery":O===0?"crypt":O%2?"hall":"slit";e(n,t,{a:y,step:h,slot:J,base:Q,top:w,door:L},D,l),L||f(n.trim,[[Q+.38,o-.743],[Q+.26,o-.885],[Q+.064,o-.911],[Q,o-.742]],.719,I,R);const tt=Lt(A,s,R);P(n.bark,tt,0,Q,o-.821,.244,w-Q,.328,.863),P(n.iron,tt,0,w-.707,o-.841,.291,.13,.37,.63);for(const[At,ft]of[[-1,I],[1,R]]){const dt=Lt(A,s,ft);P(n.dark,dt,-At*.027,Q-.012,o-.38,.08,w-Q+.021,.76,.72)}O>0&&f(n.trim,[[Q-.29,o-.044],[Q-.23,o+.14],[Q-.063,o+.143],[Q+.058,o-.018]],.84,I,R)}if(x===k){f(n.trim,[[r-.546,o-.15],[r-.36,o+.54],[r-.29,o+.62],[r-.15,o+.62],[r,o+.72],[r,o-.69],[r-.565,o-.74]],.84,I,R),f(n.gold,[[r-.307,o+.626],[r-.129,o+.635]],.92,I,R),Bx(n,t,I,R,l);continue}const M=(O,Q,w)=>vt(A,s,o+w,y+O/o,Q),b=Math.ceil((d+1.42)/.371);let q=[[-h*.5,h*.5]];const U=[];for(let O=0;O<b;O++){let Q=-h*.5,w=!0;const L=T+O*.371,D=[];for(;Q<h*.5-.018;){let tt=dn(h*.5,Q+(w&&O%2?.424:l(.535,.997)));tt>h*.5-.258&&(tt=h*.5);const At=(Q+tt)*.5,ft=dn(r,S(y+At/o),T+d+.928),dt=L>T+1.1&&Sn(At)<h*.171;let rt=0;for(const[v,z]of q)rt+=GA(0,dn(tt,z)-GA(Q,v));if(L<ft&&!dt&&rt>(tt-Q)*.613){D.push([Q,tt]);const v=l(-.028,.053);U.push({center:At,lo:L,side:v,width:tt-Q,row:O})}w=!1,Q=tt}if(q=D,!D.length)break}const W=[];for(const O of U){const{center:Q,lo:w,side:L,width:D,row:tt}=O,At=!U.some(v=>v.row===tt+1&&Sn(v.center-Q)<v.width*.53),ft=At&&l()<.22?n.moss:Sn(Q)>h*.32||l()<.632?n.shell:n.dark,dt=At?l(.269,.495):.392,rt=D*(At?l(.91,1.079):1.026);if(Qe(ft,M,Q,w-.024,-.366+L,rt,dt,.856,l(.52,.817),l,At?.331:.11),!!At){W.push({center:Q,lo:w+dt-.047,width:D});for(let v=0;v<3;v++){const z=l(.08,.46);Qe(l()<.48?n.moss:n.dark,M,Q+l(-.226,.226)*D,w+dt-.091,l(-.53,-.22),D*z,l(.071,.274),l(.15,.413),.781,l,.36)}}}if(W.length&&l()<.78){const{center:O,lo:Q,width:w}=W[Math.floor(l(0,W.length))],L=dn(Q-.36,l(1.37,5.66));L>.32&&Zn(n,t,y+O/o,Q-.026,L,w*1.34,.247,l,!0)}if(W.length&&l()<.32&&T>3.71){const{center:O,lo:Q,width:w}=W[0],L={x:A,z:s,r:o-.86},D=dn(Q-.42,l(1.6,4.71));Zn(n,L,y+O/o,Q-.14,D,w,.043,l,!1)}}for(let J=0;J<p;J++){const y=dn(m[J],m[(J+1)%p])-.35;y>3.3&&i(n,t,c+(J+.5)*u,y,y>10&&J%3===0)}Px(n,t,l)}const{sin:si,cos:vA,hypot:Hx,min:gd,max:Md}=Math;function bs(n,t,e,i,A,s,r,o,c=[1,1],p=13){const a=(i*i+A*A)/(2*i),l=Math.acos((a-i)/a);for(const h of[-1,1]){const u=(d,E,S)=>t(h*(i-a+(a+E)*vA(d)),e+(a+E)*si(d),h*S),k=Math.round(p*c[h===1?1:0]);for(let d=0;d<k;d++){const E=d%4===0?n.dark:n.trim,S=l*d/p,f=l*(d+.985)/p,m=s*o(.98,1.044),J=r*o(.488,.527),y=o(.62,.932),I=W=>[u(S,0,W),u(S,m,W),u(f,m,W),u(f,0,W)],[R,g,x,T]=I(J),[M,b,q,U]=I(-J);E.face(R,g,x,T,y),E.face(U,q,b,M,y*.78),E.face(M,b,g,R,y*.51),E.face(g,b,q,x,y*.77),E.face(R,T,U,M,y*.67),E.face(T,x,q,U,y*.81);for(const W of[-1,1])at(n.trim,u(S,m*.114,W*J),u(f,m*.114,W*J),m*.146,m*.148,.773,7),d%11!==8&&at(n.gold,u(S,m*.638,W*J),u(f,m*.638,W*J),m*.046,m*.05,.584,5);if(d===k-1&&k<p){const[W,O,Q]=u(f,m*.55,0);Qe(n.moss,Lt(W,Q),0,O-.24,0,m*.88,m*.73,r,.683,o,.291)}}}c[0]===1&&c[1]===1&&P(n.trim,t,0,e+A-.098,0,s*.86,s*1.371,r*1.24,.82,1.61)}function qs(n,t,e,i,A,s,r=!1){const[o,,c]=t(0,0,0),p=e+i,a=p-.86*A,l=(h,u,k)=>it(h,o,c,u,12,k);P(n.dark,t,0,e,0,2.63*A,A*.416,2.63*A,.79),l(n.trim,[[e+A*.36,A*1.39],[e+A*.711,A*1.27],[e+A*.851,A],[e+1.07*A,A],[e+1.28*A,.88*A]],.911),l(n.dark,[[e+A,A*.74],[a,A*.64],[a,0]],.798);for(let h=0;h<8;h++){const u=nt*h/8,k=t(A*.649*si(u),0,A*.649*vA(u));it(h%2?n.trim:n.shell,k[0],k[2],[[e+A,A*.295],[e+1.41*A,A*.241],[a,A*.215],[a+.06,0]],8,s(.65,.941))}if(!r)l(n.trim,[[a-.14*A,A*.89],[a,A*.944],[a+.24*A,A*1.154],[a+.46*A,A*1.29],[a+.62*A,A*1.21]],.87),l(n.gold,[[a+.215*A,A*1.172],[a+.33*A,A*1.245]],.804),P(n.trim,t,0,p-.31*A,0,A*2.65,.31*A,A*2.65,.91);else for(let h=0;h<9;h++){const u=h*2.4;Qe(h%4?n.trim:n.moss,t,si(u)*A*.47,a-.23,vA(u)*A*.47,A*.726,A*s(.85,1.86),A*.84,.74,s,.36)}for(const h of[.21,.735]){const u=e+i*h;u<e+1.6*A||u>a-.23||(l(n.trim,[[u-.108,A*.836],[u,A*.992],[u+.122,A*.994],[u+.186,A*.875]],.751),l(n.gold,[[u+.033,A*1.004],[u+.098,A*1.004]],.68))}}function No(n,t,e,i,A=!1){const s=(r,o,c,p,a,l,h=24)=>{const u=k=>t(r+c*si(nt*k/h),e+o+c*vA(nt*k/h),a);for(let k=0;k<h;k++)(!A||k/h<.124||k/h>.342)&&at(l,u(k),u(k+1),p,p,.823,6)};s(0,0,i,i*.119,0,n.trim,32),s(0,0,i*.879,i*.041,.101,n.gold,32);for(let r=0;r<6;r++){const o=nt*r/6;A&&r===1||s(i*.557*si(o),i*.557*vA(o),i*.291,i*.051,.028,n.trim,12)}s(0,0,i*.253,i*.071,.063,n.gold,16)}function Po(n,t,e,i,A){const s=(l,h)=>t[l].map((u,k)=>{const d=t[Md(0,l-1)][k],E=t[l+1][k],S=t[gd(l+2,t.length-1)][k];return u+.5*h*(E-d+h*(2*d-5*u+4*E-S+h*(3*u-d-3*E+S)))}),r=[t[0]],o=e>.58?15:8;for(let l=0;l<t.length-1;l++)for(let h=1;h<=8;h++)r.push(s(l,h/8));let c=[.71,.14,.53],p,a=0;for(let l=0;l<r.length;l++){const h=r[l],u=l/(r.length-1),k=e*(.049+.951*(1-u)**.88)*(.955+.079*si(i+u*18)),d=nn(ni(r[gd(r.length-1,l+1)],r[Md(l-1,0)])),E=nn(lA(d,c));c=nn(lA(E,d));const S=p,f=a;l>0&&(a+=Hx(...ni(h,r[l-1]))*.63),p=[];for(let m=0;m<=o;m++){const J=nt*m/o,y=J+si(u*8.1+i)*.31,I=Ye(en(c,vA(y)),en(E,si(y))),R=.92+.116*si(4*J+i+u*5)+.082*si(3*J+u*8.8),g=.76*I[1]+.173*si(J*3+u*21.4+i)+.131*vA(u*43+i);if(p.push({x:Ye(h,en(I,k*R)),n:I,c:[.951,.871+.421*g,.792]}),!l||!m)continue;const x=S[m-1],T=S[m],M=p[m],b=p[m-1],q=e*4.8/o,U=q*(m-1),W=q*m,O=[U,f,W,f,W,a,U,a];n.rootwood.face(x.x,T.x,M.x,b.x,1,O,[x.n,T.n,M.n,b.n],[x.c,T.c,M.c,b.c])}if(l>8&&l%8===3){const[m,J,y]=h;at(n.bark,h,[m+A(-.27,.28),J-.67,y+.287],k*.274,.021,.614,5)}}}function Vs(n,t,e,i,A,s,r,o){const[c,,p]=t(e,0,A),[a,,l]=t(e,0,A+1),h=Math.atan2(a-c,l-p);Zn(n,{x:c-9*si(h),z:p-9*vA(h),r:9},h,i,s,r,.021,o,!0)}const{sin:vi,cos:HA,abs:uu,min:hu,max:Su,PI:du}=Math,jr=(n,t)=>Lt(t*vi(n),t*HA(n),n),Yx=(n,t,e)=>{const{y:i,r:A,a:s,b:r,lip:o,tier:c}=t,p=Math.sign(r-s),a=jr(r,0),l=jr(s,A),h=Math.ceil(uu(r-s)*A/.98),u=s+p*(c===2?.35:1.65)/A,k=r-p*.65/A;for(let S=0;S<h;S++){const f=u+(k-u)*S/h,m=u+(k-u)*(S+.992)/h;for(const J of[-1,1]){const y=A+.827*J,I=i+e(.248,.298);it(S%19===3?n.moss:n.trim,0,0,[[i-.09,y+.14],[I-.058,y+.14],[I,y+.096],[I,y-.094],[I-.035,y-.14],[i-.04,y-.14]],2,e(.58,.931),hu(f,m),Su(f,m))}uu(S-Math.floor(h*.47))<=1&&it(n.terrace,0,0,[[i+.249,A+1.06],[i+.348,A+1.06],[i+.348,A-1.06],[i+.237,A-1.06]],4,.934,hu(f,m),Su(f,m))}if(c===2){const S=jr(s,A),f=(m,J,y)=>S(p*y,J,-p*m);P(n.dark,f,0,i-.15,-.286,2.341,2.096,.61,.734),P(n.trim,f,0,i+1.89,-.281,2.411,.23,.84,.814),bs(n,f,i+1.17,.67,1.09,.262,.592,e);for(const m of[-1,1])P(n.trim,f,m*.852,i-.05,0,.384,1.294,.72,.861),P(n.trim,f,m*.866,i+1.156,0,.463,.157,.82,1.156);for(let m=0;m<12;m++){const J=m*du/6;at(n.brass,f(.266*vi(J),i+1.251+.266*HA(J),.082),f(.303*vi(J),i+1.251+.303*HA(J),.143),.074,.021,.82,6)}P(n.dark,f,0,i+.365,.207,1.42,.538,.66,.538),P(n.iron,f,0,i+.198,.562,1.27,.286,.159,.438)}else{const S=p*du/2,[f,,m]=l(0,0,0);for(let J=0;J<18;J++){const y=s+S+.41+(nt-.82)*J/18,I=y+(nt-.82)*.0549;it(J%7===1?n.moss:n.trim,f,m,[[i-.09,2.041],[i+.365,2.02],[i+.426,1.94],[i+.426,1.696],[i+.32,1.63],[i-.09,1.63]],4,e(.593,.864),y,I)}}it(n.dark,0,0,[[i+.052,A+.725],[i+.052,A-.725]],64,.436,hu(s,r),Su(s,r)),P(n.dark,a,0,i-.36,A+(o-A)*.5,2.29,.396,o-A+.11,.667),P(n.trim,a,0,i-.11,A-.836,1.951,.398,.298,.762),P(n.trim,a,p*.822,i-.077,A-.26,.334,.358,1.119,.738);const d=o-A-.648,E=Math.ceil(d/.871);for(const S of[-1,1]){for(let m=0;m<E;m++)P(n.trim,a,S*.843,i-.172,A+.648+(m+.5)*d/E,.292,e(.447,.503),d/E-.013,e(.6,.936));const f=c===2?88:115;P(n.dark,a,S*1.289,i-.15,f,.614,1.359,2.265,.771),P(n.trim,a,S*1.289,i+1.151,f,.721,.181,2.39,.881),P(n.trim,a,S*.858,i-1.07,o-1.99,.676,.759,3.98,.864),at(n.dark,a(S*.848,i-4.85,f),a(S*.848,i-.847,o-.436),.62,.432,.811,8),P(n.dark,a,S*.878,i-.513,o-.352,.601,1.138,.75,.896),P(n.trim,a,S*.878,i+.59,o-.381,.642,.184,.84,.904),P(n.brass,a,S*.878,i-.193,o-.344,.628,.132,.795,.814)}},Fx=`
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
}`,Dx=`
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
}`;function zx(n,t){t.flush();const e=new hn,i=ce(181041);e.name="The spring courts • two descending races";for(const S of Object.values(t))S.parent&&(S.parent=e);n.scene.add(e);const A=[],s=[],r=[],o=[],c=[],p=[];function a(S,f,m=12){for(let J=0;J<=S;J++)for(let y=0;y<=m;y++){const I=o.length,[R,g,x=0]=f(J/S,y/m*2-1);s.push(...R),r.push(y/m*2-1,g),o.push(x),J&&y&&A.push(I-m-2,I-1,I,I,I-m-1,I-m-2)}}for(const S of KA){Yx(t,S,i);const{a:f,b:m,r:J,y,tier:I,level:R,target:g,lip:x}=S,T=jr(m,0),M=jr(f,J),b=uu(m-f)*J/1.623,q=y+.164;a(74,(w,L)=>[jr(f+(m-f)*w,J)(0,q,.722*L),w*b]),I===1?a(32,(w,L)=>[M(1.739*(L+1)*.5*vi(w*nt),q+.021,1.739*(L+1)*.5*HA(w*nt)),L*.741+.058*vi(w*nt)]):a(7,(w,L)=>[M(Math.sign(m-f)*(.61+w*.295),q+.234*(1-w*w),L*.551),w*.216,.36]);const U=ks,W=Math.sqrt(2*(q-R)/U),O=(g-x)/W,Q=(x-J+.7)/O;a(26,(w,L)=>[T(L*(.722-.119*w*w),q+.006,J-.7+w*(x-J+.7)),b+w*Q]),a(61,(w,L)=>{const D=w*W,tt=.606-.158*w+.241*w**4,At=q+.006-.5*U*D*D-.087*w;return[T(tt*L,At,x+O*D+.108*L*L*w),b+Q+D,w]});for(const w of[-1,1])for(let L=0;L<6;L++){const D=i(.16,.68),tt=i(-.149,.178),At=i(.412,.571),ft=i(0,.27),dt=i(.009,.032);a(32,(rt,v)=>{const z=W*rt,ut=w*(At+rt*rt*D+dt*v)+.039*vi(rt*11+L);return[T(ut,q-U*.5*z*z,x+O*z+tt*rt*2.63),b+Q+z+ft,rt]},1)}for(let w=0;w<474;w++){const L=i(0,nt),D=i(.09,.762);c.push(...T(vi(L)*D,R-.02,g+D*HA(L))),p.push(vi(L)*i(.17,1.83),i(.527,2.28),HA(L)*i(.17,1.87),i())}}t.flush();function l(S,f){S.name=f,S.userData.noBake=!0,e.add(S)}for(const{x:S,z:f,h:m,w:J}of n.ponds||[]){const y=Lt(S,f);a(53,(I,R)=>[y(.5*J*(1+R)*vi(I*nt),m,.5*J*(1+R)*HA(I*nt)),R*.96+.054*HA(I*6*nt)],10);for(let I=0;I<6;I++){const R=nt*(I+.5)/6,g=Lt(S,f,R),x=.666,T=(x+Math.sqrt(x*x+2*ks*.572))/ks;a(19,(M,b)=>{const q=M*T;return[g(b*(.018+.009*vi(M*du)),m+.572+x*q-.5*ks*q**2,.227+(J*.78-.227)*M),q,.67]},3);for(let M=0;M<12;M++)c.push(...g(i(-.022,.022),m-.016,J*.78+i(-.026,.026))),p.push(i(-.226,.226),i(.269,.724),i(-.226,.226),i())}}const h=new fe;h.setAttribute("position",new $t(s,3)),h.setAttribute("uv",new $t(r,2)),h.setAttribute("cascade",new $t(o,1)),h.setIndex(A);const u=new Ue({side:Se,vertexShader:Fx,fragmentShader:Dx,uniforms:{sun:{value:n.sun||new N(0,1,0)},seconds:n.time,ripple:{value:t.terrace.material.normalMap},sunMatrix:{value:n.light?.shadow.matrix||new te},shadowAtlas:{value:null}}}),k=new ye(h,u);k.onBeforeRender=()=>u.uniforms.shadowAtlas.value=n.light?.shadow.map?.texture||null,l(k,"Terrace flumes • gravity-driven flow");const d=new fe;d.setAttribute("position",new $t(c,3)),d.setAttribute("launch",new $t(p,4));const E=new Ue({transparent:!0,depthWrite:!1,uniforms:{seconds:n.time},vertexShader:`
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
      }`});l(new lo(d,E),"Spray • outflow and cistern")}const{sin:El,cos:ml,PI:Xx}=Math;function _x(n){const t=ce(848462),e=Lt(0,23.73,-.074),i=e(0,0,0),A=[1.87,1.85,1.69];n.trim.wash=A,n.dark.wash=[1.47,1.56,1.63],it(n.dark,i[0],i[2],[[-3.3,5.157],[-.67,4.852],[-.164,4.661],[.124,4.66],[.156,4.39],[.38,4.39],[.38,0]],36,.744);for(let r=0;r<9;r++){const o=.36-r*.187,c=3.22+r*.381;for(const p of[-2,-1,0,1,2])r>1&&p===2||r>=4&&p===-2||P(n.trim,e,p*1.104,o-.9,c,1.091,.911,.498,t(.598,.946))}it(n.trim,i[0],i[2],[[.131,4.667],[.19,4.667],[.257,4.421],[.35,4.421],[.409,4.287],[.409,3.638]],56,1.05),it(n.gold,i[0],i[2],[[.263,4.439],[.312,4.439]],64,.86),P(n.dark,e,0,.36,.04,3.07,.26,2.18,.821),P(n.trim,e,0,.597,.035,2.48,.233,1.84,.774),P(n.dark,e,0,.784,.14,1.798,.423,1.294,.721),P(n.trim,e,0,1.191,.14,1.914,.149,1.41,.918),P(n.trim,e,0,1.25,-.439,1.911,2.24,.379,.954,.833),P(n.dark,e,0,1.33,-.187,1.436,1.982,.17,.827,.847),P(n.gold,e,0,1.34,-.074,1.257,.079,.13,.71),bs(n,le(e,0,-.417),3.28,.658,1.066,.235,.399,t);for(let r=0;r<13;r++){const o=r*Xx/12;at(n.gold,e(.571*ml(o),2.434+.57*El(o),-.054),e(.717*ml(o),2.434+1.15*El(o),-.077),.036,.016,.94,6)}for(const r of[-1,1])P(n.trim,e,r*.937,.815,.254,.274,.994,1.23,.863),P(n.gold,e,r*.937,1.81,.254,.297,.064,1.235,.711),qs(n,le(e,r*.824,-.419),.82,r>0?2.858:3.084,.174,t,r>0);No(n,le(e,0,-.01),2.434,.519),P(n.aether,e,0,2.36,.143,.136,.156,.118,.858);const s=le(e,0,.465);for(const r of[-1,1]){qs(n,le(s,r*3.144,0),-2.81,8.59,.692,t);for(let c=0;c<4;c++){const p=r*(4.36+1.183*c);Qe(c%3?n.trim:n.moss,s,p,-2.87,.068,1.344,t(2.89,3.57),2.076,.745,t,.171)}const o=le(s,r*5.651,0);bs(n,o,4.536,2.503,3.096,.449,1.056,t,r<0?[.377,.742]:[.557,.178]),qs(n,le(s,r*8.16,0),-2.76,r<0?7.31:7.296,.568,t),qs(n,le(e,r*5.52,3.32),-3.15,r<0?5.93:4.163,.527,t,!0);for(let c=0;c<3;c++){const p=le(e,r*(9.84+c*2.531),-1.5-c*2.137);qs(n,p,-2.67,t(4.11,8.211),.587,t,!0)}Vs(n,s,r*3.16,5.814,.866,t(2.278,4.248),1.613,t),Vs(n,s,r*8.164,4.566,.691,t(1.39,3.35),1.21,t)}bs(n,s,5.781,3.138,4.215,.628,1.46,t),No(n,le(s,0,.085),8.47,1.209,!0);for(const r of[-1,1]){at(n.trim,s(r*2.928,6.23,0),s(r*.924,7.71,.036),.163,.102,.833,9);const o=s(r*3.124,0,0);it(n.trim,o[0],o[2],[[5.776,.773],[6.374,.532],[6.453,.658],[6.644,.442],[7.314,.432],[7.49,.518],[8.93,.017]],8,.736),it(n.gold,o[0],o[2],[[7.4,.535],[7.5,.537],[7.68,.412]],8,.831)}Vs(n,s,-1.404,9.637,.814,2.844,1.24,t);for(const r of[-1,1]){const o=r*3.14;Po(n,[[r*2.7,9,4],e(r*5.46,6.871+r*.947,-8.05),e(o-.344,4.11,-3.56),e(o-r*.861,2.81+r*.533,.217),e(o-r*.51,1.873+r*.527,1.44),e(o+r*.931,.713,1.884),e(r*5.093,.282-r*.417,3.78),e(r*6.04,-.679,5.71)],1.074,r*8,t),Po(n,[[r,6,6],e(r*1.29,1.71,-4.41),e(r*1.187,1.086,.521),e(r*1.484,.611,2.18),e(r*.96+.387,.443,3.36),e(r*1.712+.686,-.376,5.66)],.589,r*2,t),Po(n,[[r*3,6.6,6],e(r*8.54,3.962,-6.45),e(r*7.414,2.252,-1.76),e(r*7.626,1.15,1.26),e(r*9.443,-.115,1.532),e(r*10.82,-.732,3.581)],1.176,r,t);for(let c=0;c<3;c++){const p=[e(o,5.214,-.264)];for(let a=0;a<=14;a++){const l=a*.549+c*1.624;p.push(e(o+.717*ml(l),5.426-.338*a,.434+.746*El(l)))}p.push(e(o+r*(1+c*.334),.46,2.51+c*.267),e(o+r*2,-.521,3.541+c*.267)),Po(n,p,.207-c*.034,c*3.43,t)}}for(const r of[1.48,2.97,4.62,5.21]){const o=Lt(20.82*El(r),20.82*ml(r),r);for(const c of[-1,1])qs(n,le(o,c*3.611,0),-3.19,7.84,.611,t),Vs(n,o,c*3.61,4.62,.733,2.922,1.2,t);bs(n,o,4.65,3.61,4.5,.53,1.38,t,r===2.97?[1,1]:[.36,.63]),r===2.97&&No(n,o,7.38,1.275),Po(n,[o(0,5.6,-16.3),o(-2,3.333,-6.6),o(-4.43,2.43,-.56),o(-3.251,1.33,.841),o(-1.231,-.514,2.911)],.873,r,t);for(let c=0;c<44;c++)Qe(c%3?n.dark:n.moss,o,t(-5.37,5.37),-2.62,t(-1.82,1.31),t(.42,1.286),t(2.06,3.24),1.164,.732,t,.279)}for(let r=0;r<174;r++){const o=t(2.42,10.66)*(r%2?1:-1),c=t(-.876,4.99);Qe(r%4?n.dark:n.moss,e,o,-2.69,c,t(.429,1.333),t(2.195,3.516),t(.732,1.831),t(.51,.932),t,.236)}n.trim.wash=n.dark.wash=null,n.flush()}const{cos:zn,sin:mn,abs:ku,PI:Lo}=Math;function $x(n,t){for(let i=0;i<728;i++){const A=(i+.5)*nt/728,s=Lt(0,0,A),r=Js(A),o=il(A),c=nt/728,p=ku(Qi(A,-.65))*134<3.55;if(!p){P(n.dark,s,0,31.94,(r+124.1)/2,r*c+.065,.73,r-124.1,.91);for(let a=0;a<3;a++)P(n.terrace,s,0,32.23+.27*a,(r+123.7+.63*a)/2,r*c+.04,.277,r-123.69-.63*a,t(.62,1.02));P(n.dark,s,0,31.76,r-.25,r*c+.048,.98,.56,.94),P(n.trim,s,0,32.87,r-.19,r*c-.019,.242,.63,t(.59,.91)),P(n.moss,s,0,32.76,r-.05,r*c,.125,.216,t(.42,.91)),P(n.dark,s,0,31.9,(o+141.9)/2,142*c+.03,1.12,141.9-o,.81),P(n.terrace,s,0,32.97,(o+141.6)/2,142*c-.01,.1,141.6-o,.92)}if(i%23===4&&!p&&xr(A)>5.2){const a=s(0,0,r-.33);P(n.dark,s,0,33.02,r-.33,.72,.36,.75,.94,.87),P(n.trim,s,0,33.38,r-.33,.53,.9,.53,.83,.78),it(n.brass,a[0],a[2],[[34.16,.32],[34.34,.33],[34.43,.22]],8,.76),cA(n,a[0],34.4,a[2],1.13,A)}}for(const i of Ro){const A=Lt(0,0,i);for(let s=0;s<34;s++){const r=126.7+s*.432,o=r+.432,c=Rr(r),p=Rr(o),a=(l,h,u)=>A(l,h+c+(p-c)*(u-r)/.432,u);P(n.dark,a,0,-.63,r+.216,4.7,.49,.445,t(.71,1.06)),P(n.terrace,a,0,-.157,r+.216,5,.161,.427,t(.76,1.15));for(const l of[-1,1])if(P(n.trim,a,l*2.34,-.45,r+.216,.44,.64,.413,t(.77,1.05)),P(n.trim,a,l*2.35,.312,r+.216,.259,.087,.435,.92),P(n.brass,a,l*2.35,.399,r+.216,.146,.017,.435),P(n.trim,a,l*2.35,.013,r+.216,.151,.317,.145,.99,.76),s===1||s===32){P(n.shell,a,l*2.35,.08,r+.216,.54,1.18,.56,.8),P(n.trim,a,l*2.35,1.26,r+.216,.64,.13,.66,.85);const h=a(l*2.35,1.39,r+.216);cA(n,h[0],h[1],h[2],1.18,i)}}for(const s of[127.75,140.1]){P(n.dark,A,0,31.73,s,4.72,1.48,1.21,.77);for(const r of[-1,1])P(n.trim,A,r*2.2,31.91,s,.74,1.47,1.3,.69,.83)}}}function tR(n,t){const e=Re(16771013),i=Re(15307399);for(let A=0;A<302;A++){const s=t(0,nt);if(xr(s)<3.1||ku(Qi(s,-.65))<.055||Ir.some(a=>ku(Qi(s,a))<.036))continue;const r=t()<.41?1:-1,o=Lt(0,0,s),c=r===1?Js(s):il(s),p=t()<.68;for(let a=0;a<(p?23:10);a++){const l=t(-1.42,1.42),h=c+r*t(.06,p?.61:1.72),u=Re([5865778,8557371,3568710,5737305][a%4]);if(p){const k=t(.32,1.12),d=t(.008,.031),E=t(-.39,.39),S=r*t(.06,.49),f=t(0,Lo),m=(J,y)=>{const I=y*d*(1-J*J*.96);return o(l+E*J*J+zn(f)*I,32.59+k*(J-.11*J*J*J),h+S*J*J+mn(f)*I)};for(let J=0;J<5;J++){const y=J/5,I=y+.2;n.foliage.face(m(y,-1),m(y,1),m(I,1),m(I,-1),u.map(R=>R*(.43+.51*I)),[0,y*.21,1,y*.21,1,I*.21,0,I*.21])}a%6===0&&(at(n.moss,o(l,32.61,h),o(l+.07,32.77+k,h),.012,.009,.62,5),at(n.bark,o(l+.07,32.75+k,h),o(l+.084,32.94+k,h),.023,.016,.74,7))}else{const k=t(.085,.238),d=To+.024+a*.002,E=o(l,d,h),S=f=>o(l+k*zn(f),d+.014*mn(3*f),h+k*mn(f));for(let f=0;f<11;f++)n.foliage.tri(E,S(f*.54),S((f+1)*.54),u,null,null,[0,.44,1,.41,.5,.56]);if(a%7===0)for(let f=0;f<10;f++){const m=f*2.4,J=.115-.003*f,y=o(l,d+.02,h),I=o(l+J*zn(m),d+.06+.012*f,h+J*mn(m)),R=g=>o(l+.61*J*zn(m+g*.54),d+.025+.009*f,h+.61*J*mn(m+g*.54));n.foliage.face(y,R(-1),I,R(1),f<5?i:e,[0,0,0,.42,1,.84,1,.35])}}}}}function eR(n,t,e,i){const A=Lt(0,0,e);P(t.dark,A,0,51.28,117.74,7.92,1.72,11.91,.78);for(let d=0;d<7;d++){const E=4.85+d*.96;P(t.dark,A,0,46.02+.79*d,112.26+E*.5,6.4+.29*d,.83,E,.81,1.016,.42,1.09),P(t.trim,A,0,46.64+.79*d,112.55+E*.5,6.54+.29*d,.17,E+.29,.61)}for(const d of[-1,1]){for(let E=0;E<11;E++){const S=E*Lo/21,f=(m,J,y)=>A(m,44.66-J*mn(S)-y*zn(S),123.44+J*zn(S)-y*mn(S));P(t.trim,f,d*3.29,-7.15,0,1.42,1.25,1.22,.68)}P(t.dark,A,d*3.26,44.62,115.47,1.55,6.42,2.52,.81),P(t.trim,A,d*3.26,44.26,115.65,1.84,.67,2.93,.82),P(t.dark,A,d*3.36,53.32,115.29,1.16,4.02,2.92,.76)}P(t.iron,A,0,53.31,115.12,6.11,3.72,2.42,.33);for(let d=-6;d<=6;d++)P(t.brass,A,d*.468,53.62,116.44,.086,2.88,.13,.71);P(t.trim,A,0,56.58,115.24,7.91,.78,3.77,.94),P(t.brass,A,0,56.44,115.48,8.12,.22,3.23,.87),P(t.trim,A,0,52.32,120,9.12,.73,8.6,.92),P(t.dark,A,0,53.05,120,6.3,.6,8.6,.78);for(const d of[-1,1]){P(t.trim,A,d*3.4,53.02,120,.69,1.56,8.53,.95),P(t.brass,A,d*3.4,54.55,120,.82,.12,8.68,.9),P(t.trim,A,d*3.4,54.36,123.66,.98,.9,1.11,.8,.71);const E=A(d*3.4,55.24,123.66);cA(t,E[0],E[1],E[2],1.6,e);for(let S=0;S<13;S++){const f=i(.69,4.25);at(t.moss,A(d*3.82,54.18,117+S*.49),A(d*3.97,54.18-f,117+S*.49),.18,.028,i(.66,1.1),6)}}const s=[],r=[],o=[];for(let d=0;d<4;d++)for(let E=-32;E<=104;E++)for(let S=0;S<=78;S++){const f=E<0?E/34:E/104,m=(S-39)/39,J=s.length/3,y=2.17*f,I=Math.max(f,0),R=2.98-.38*mn(I*Lo)+(.27+d*.23)*I;s.push(...A(m*R,53.94-4.905*Math.max(0,y)**2-d*.11,124.26+4.52*y-d*.16)),r.push(m,f+d*3),E<104&&S<78&&o.push(J,J+79,J+1,J+1,J+79,J+80)}const c=new fe;c.setIndex(o),c.setAttribute("position",new $t(s,3)),c.setAttribute("uv",new $t(r,2));const p=new Ue({transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,uniforms:{clock:n.time},vertexShader:`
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
      }`}),a=new ye(c,p);a.name="Spillway • falling water",a.renderOrder=3,n.scene.add(a),sR(n,e,i);const l=[];for(let d=0;d<3200;d++)l.push(i(-2.78,2.78),i(0,1),i(-1,1));const h=new fe;h.setAttribute("position",new $t(l,3));const u=new Ue({depthWrite:!1,transparent:!0,uniforms:{clock:n.time},vertexShader:`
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
    `}),k=new lo(h,u);k.rotation.y=e,k.frustumCulled=!1,k.renderOrder=4,n.scene.add(k)}function nR(n,t,e,i){const A=ce(42231);function s(r,o=0){t.flush();const c=new hn;c.name=r,c.position.y=o,n.scene.add(c);for(const p of Object.values(t))p.parent&&(p.parent=c)}s("River walk • bridges, lilies and spillways"),$x(t,A),tR(t,A),LS.forEach((r,o)=>{AR(t,r,o,A);const c=ce(1524+53*o);for(let p=0;p<4;p++){const a={x:143.5*mn(r),z:143.5*zn(r),r:6.76};Zn(t,a,r+p*1.31,35.97,c(2.1,5.3),c(.69,1.43),.52,c,!1),o!==1&&o!==3&&Zn(t,{...a,r:6.34},r+p*1.56,o===4?45.96:43.87,2.75,1.64,.367,c,!1)}n.porches.push({x:143.5*mn(r),z:143.5*zn(r),datum:36.14,a:r,index:o})});for(const r of Ir)eR(n,t,r,A);s("Houses of the water keepers",58);for(const[r,o]of fs.entries()){o.damage=Td(1,r);const c={...o,hero:!1,satellite:!0,color:A(.94,1.22),bays:Math.max(7,Math.round(nt*o.r/3.84))};e(t,c,A)}s("The broken circuit"),iR(t,A,e,i),t.flush()}function iR(n,t,e,i){for(const[A,s,r,o,c]of[[-2.13,179,10,.123,20.5],[1.58,165,7,.116,12.8]]){const p=2*s*mn(o/2),a=s*zn(o/2);for(let l=0;l<=r;l++){const h=A+o*l,u=Lt(0,0,h),k=l===0||l===r,d=u(0,0,s),E=c-t(28,37),S=(l===3||l===7)&&!k,f=k?t(4,12):t(.92,3.9),m=S?c+.18:c+f,J=d[0],y=d[2];if(it(n.dark,J,y,[[E-6,.04],[E-3,1],[E,2.11],[E+.38,2.91],[E+1.06,2.91],[E+1.35,2.53],[c-.85,2.95],[c+.18,3.31],[m,2.6],[m+.55,0]],16,.97),it(n.trim,J,y,[[c-1,2.92],[c-.61,3.6],[c,3.64],[c+.21,3.1]],24,.83),S||it(n.moss,J,y,[[m-.35,2.58],[m+.18,2.84],[m+.7,2.15],[m+1.07,0]],16,1.14),l>0&&l<r&&(l%3===1||l===r-1)){const I=s-140;for(const g of[-1,1])at(n.dark,u(g*1.5,-3,134),u(g*1.45,E+7,s),1.96,1.22,.83,9),at(n.trim,u(g*1.45,-1,136),u(g*1.4,c-1.91,s),1.49,.84,.71,8),at(n.brass,u(g*1.5,c-3,141),u(g*1.36,E+6,s),.52,.26,.58,7);i(n,(g,x,T)=>u(-T,x+E+8,140+I/2+g),I,0,4.6,I*.78,c-E-8,!1)}if(S){it(n.dark,J,y,[[c-7,2.9],[c-4,4.5],[c-2,5.2],[c-.59,6.38],[c+.15,6.47],[c+.15,0]],24,.74);const R=Object.values(n).filter(T=>T.parent);n.flush();const g=R[0].parent,x=new hn;x.position.y=c,g.add(x);for(const T of R)T.parent=x;e(n,{x:J,z:y,r:5.7,H:l===3?14.4:18.7,bays:9,hero:!1,rot:h,dome:2,satellite:!0,color:.88,damage:l===7?{tier:0,angle:h+.76,remote:!0,seed:3942,survival:.33,copper:!1}:null},t),n.flush();for(const T of R)T.parent=g}if(l<r){const I=Lt(0,0,h+o/2),R=(g,x,T)=>I(g,x+c-24-(S||l+1<r&&(l===2||l===6)?.42:0),T+a);i(n,R,p+.05,0,3.67,p-4.45,24,!1),P(n.moss,R,0,24.12,1.93,p,.62,1.22,1.21,.96);for(let g=0;g<32;g++){const x=t(-p/2,p/2),T=t(.25,6.3);at(n.moss,R(x,24.55,2.37),R(x+t(-.47,.46),24.52-T,2.31),t(.13,.47),.023,t(.64,1.26),5)}for(const g of[-1,1])at(n.dark,R(-p*.5,-3,g),R(p*.5,-4,g),.49,.34,.85,8)}else for(let I=0;I<6;I++)P(n.dark,u,2.1+1.04*I,c-3.04-I*.127,s,1.12,3.05-I*.35,4.69-I*.51,.79)}}}function AR(n,t,e,i){const s=143.5*mn(t),r=143.5*zn(t),o=36.14,c=e%3===1?9.3:7.12;it(n.dark,s,r,[[32.25,7.2],[33.91,7.34],[34.31,7.41],[35.26,6.91],[35.58,7.37],[35.88,7.41],[36,7.12],[o,6.8],[o,0]],64,.92),it(n.trim,s,r,[[35.62,7.41],[35.75,7.49],[35.88,7.44]],64,.93);const p=e%3===0?n.gold:e%2?n.copper:n.brass,a=e===1||e===3;for(let u=0;u<12;u++){const k=t+u*nt/12,d=vt(s,r,5.63,k,o),E=d[0],S=d[2],f=Lt(E,S,k),m=o+c;if(a&&u>=2&&u<=7){const y=i(1.08,c*.73);it(n.trim,E,S,[[o-.02,.68],[o+.44,.68],[o+.61,.42],[o+y,.36],[o+y+.096,0]],12,.71),Qe(n.dark,f,0,o+y-.133,0,.64,.294,.65,.78,i,.32);for(let I=0;I<18;I++){const R=i(.18,.89);Qe(I%3?n.shell:n.moss,f,i(-1.53,1.41),o-.08,i(-3.34,.51),R,i(.16,.58),R*i(.67,1.51),i(.48,.83),i,.35)}continue}if(it(n.trim,E,S,[[o-.07,.68],[o+.36,.68],[o+.49,.55],[o+.62,.49],[o+.77,.39],[m-1.2,.32],[m-.96,.36],[m-.69,.57],[m-.57,.68],[m-.24,.76]],12,.82),it(n.brass,E,S,[[o+.56,.54],[o+.68,.55],[o+.73,.46]],12,.86),it(n.gold,E,S,[[m-1.29,.35],[m-1.12,.39],[m-.98,.38]],12,.88),P(n.trim,f,0,m-.36,0,1.68,.54,1.64,.87,1.18,0,1.18),a&&u===1)continue;const J=Lt(s,r,k+Lo/12);for(let y=-3;y<=3;y++)P(n.trim,J,y*.392,o,5.53,.153,.82,.166,.84);if(P(n.trim,J,0,o+.82,5.53,3.08,.18,.35,.82),u%2===0){const y=J(0,0,5.53);cA(n,y[0],o+1.01,y[2],1.44,k)}for(let y=0;y<10;y++){const I=(y+.5)*Lo/10,R=(g,x,T)=>J(g*mn(I)-x*zn(I)-1.36*zn(I),m-1.75+g*zn(I)+x*mn(I)+1.36*mn(I),5.46+T);P(n.shell,R,0,0,0,.57,.51,1.17,.89,1.17)}}const l=o+c;if(a){const u=t+8*nt/12,k=t+13*nt/12;it(n.trim,s,r,[[l-.38,4.94],[l-.38,6.44],[l+.21,6.72],[l+.69,6.88],[l+.76,4.67],[l-.38,4.94]],27,.81,u,k);for(let d=0;d<22;d++){const E=u+(k-u)*(d+.5)/22,S=vt(s,r,5.86,E,l);Qe(d%5?n.dark:n.moss,Lt(S[0],S[2],E),0,l+.68,0,.67,i(.23,1.29),1.38,.94,i,.29),d%2===1&&at(n.brass,S,vt(s,r,i(1.3,4.27),E+.16,l+i(2.1,4.98)),.14,.074,.61,6)}return}it(n.trim,s,r,[[l-.29,0],[l-.29,6.17],[l-.15,6.54],[l+.09,6.71],[l+.44,6.68],[l+.77,7.11],[l+1.05,7.11],[l+1.17,6.91]],60,.87),it(n.brass,s,r,[[l+.37,6.74],[l+.59,6.99]],60,.99);const h=[[1.01,6.86],[1.23,7.17],[1.55,6.76],[1.94,6.42],[2.6,6.15],[3.26,5.81],[4.31,5.03],[5.22,4.01],[6,2.64],[6.58,1.54],[6.98,.7],[7.12,0]];it(p,s,r,h.map(([u,k])=>[l+u,k]),72,1.08);for(let u=0;u<24;u++){const k=t+u*nt/24;for(let d=1;d<h.length;d++){const E=S=>vt(s,r,h[S][1]+.043,k,l+h[S][0]+.028);at(n.brass,E(d-1),E(d),.075,.071,u%2?.78:1.13,5)}}it(n.brass,s,r,[[l+6.91,.76],[l+7.17,.64],[l+7.26,.31],[l+7.73,.13],[l+8.1,.43],[l+8.51,.27],[l+9.68,0]],18,.88);for(let u=0;u<165;u++){const k=t+i(0,nt),d=i(.52,4.2)*(.67+.44*mn(5*k)),E=vt(s,r,7.43,k,35.96),S=vt(s,r,7.57,k+.024*mn(k*12),36-d);at(n.moss,E,S,i(.09,.26),.012,i(.68,1.22),5)}}function sR(n,t,e){const i=new Bh,A=new Oa(1);i.setAttribute("position",A.getAttribute("position"));const s=7200,r=new Float32Array(s*4);for(let p=0;p<s;p++)r.set([e(-1,1),e(),e(-1,1),e()],p*4);i.instanceCount=s,i.setAttribute("seed",new ro(r,4));const o=new Ue({depthWrite:!1,transparent:!0,uniforms:{time:n.time},vertexShader:`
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
    `}),c=new ye(i,o);c.frustumCulled=!1,c.renderOrder=4,c.rotation.y=t,c.name="Spillway • fine cascade droplets",n.scene.add(c)}const{sin:Jl,cos:Eu,min:rR,max:bd}=Math;function mu(n,t,e=0){return(i,A,s)=>Ge(n.a(t+i*n.dir),n.R+s,A+e)}function oR(n,t,e){for(const i of t.run){const{from:A,to:s,y:r,deep:o,i:c}=i,p=(A+s)*.5,a=s-A,l=mu(t,p),h=.22*Jl(3.14*c/5)+e(-.42,.42),u=c%2?[-2.24,h,2.24]:[-2.24,h*.74-.77,h*.71+.77,2.24];for(let k=1;k<u.length;k++){const d=u[k-1],E=u[k],S=(d+E)*.5,f=e()<.046,m=r-e(0,.006)-(f?.018:0),J=e(.72,1.02);P(n.dark,l,0,m-t.rise-.165,S,a+.008,t.rise+.096,E-d-.007,.98),P(n.terrace,l,.001*t.dir,m-.059,S,a-.003,.059,E-d-.009,J);const y=f?.21:0;P(n.trim,l,(-a/2+.003)*t.dir,m-.038,S+y/2,.023,.031,E-d-.013-y,J*.73,.83,.004*t.dir),o&&k===1&&P(n.brass,l,0,r+.002,0,.029,.006,3.25,.56)}for(const k of[-1,1]){const d=k*(t.half-.16),E=o?0:t.rise/a,S=(f,m,J)=>l(f,m+E*t.dir*f,J);if(P(n.dark,S,0,r-.64,d,a+.011,.72,.437,.98),P(n.trim,S,0,r+.067,d,a+.004,.119,.513,e(.66,.9)),P(n.trim,S,0,r+.322,d,a+.004,.076,.253,.86),P(n.brass,S,0,r+.398,d,a+.005,.019,.147,.72),c%oA===1||o){const[f,,m]=l(0,0,d);it(n.trim,f,m,[[r+.155,.099],[r+.199,.095],[r+.228,.054],[r+.278,.051],[r+.304,.089],[r+.337,.091]],8,.87)}if(c===1||c===t.run.length||o||c%(18*oA)===0){P(n.dark,l,0,r-.11,d,.58,.56,.628,.86,.83),P(n.shell,l,0,r+.32,d,.454,.78,.472,.84,.87),P(n.trim,l,0,r+1.044,d,.523,.172,.54,.93,1.09),P(n.brass,l,0,r+1.213,d,.35,.047,.38,.78);const[f,,m]=l(0,0,d);c===1||c===t.run.length||o?cA(n,f,r+1.26,m,1.29,t.a(p)):it(n.trim,f,m,[[r+1.22,.173],[r+1.31,.19],[r+1.46,.082],[r+1.54,0]],8,.81)}if(e()<.26/oA){const f=e(.19,1.24);at(n.moss,l(0,r+.119,k*2.36),l(.13,r-f,k*2.45),.086,.01,.78,6)}}}}function aR(n,t,e,i){const A=ce(4832+Math.floor(t.R*584)+t.dir);for(let s=0;s<t.length/.76;s++){const r=A(1.21,t.length-.16),o=t.y(r)-.31;if(o-e<1.77||A()<.43)continue;const c=A()>.18?1:-1,p=t.R+c*2.08;Zn(n,{x:0,z:0,r:p},t.a(r),o,rR(o-e-.67,A(.52,3.14)),A(.4,1.29),.217*c,A,!1)}for(const{x:s,span:r,height:o,center:c}of t.bays){const p=mu(t,c,e);if(o){i(n,p,r+.018,0,3.75,r-1.83,o,!1);for(const a of[-1,1])P(n.moss,p,0,o-.18,a*2.083,r+.039,.13,.33,.836),P(n.dark,p,0,o+.344,a*2.097,r+.024,.21,.36,.97);for(const a of[-1,1])P(n.dark,p,r*.487,0,a*1.82,.986,o-.38,.51,.83,.74),P(n.trim,p,r*.487,.045,a*1.88,1.37,.92,.92,.66,.85)}for(let a=0;a<6;a++){const l=s+(a+.5)*r/6,h=bd(t.y(l-r/12)-e-.198,.025),u=bd(t.y(l+r/12)-e-.198,.025),k=mu(t,l,e),d=(E,S,f)=>k(E,o-.07+S*((h+u)*.5-o+.07+E*t.dir*(u-h)*6/r),f);P(n.dark,d,0,0,0,r/6+.014,1,3.98,.92);for(const E of[-1,1]){const S=(f,m,J)=>k(f,(h+u)*.5+m+f*t.dir*(u-h)*6/r,J);P(n.trim,S,0,-.6,E*1.99,r/6+.011,.215,.31,.65),P(n.moss,S,0,-.41,E*1.96,r/6+.009,.12,.29,.78)}}}}function Ju(n,t,e,i,A){const[s,,r]=t;it(n.dark,s,r,[[e-.24,.42],[e+.21,.44],[e+.37,.29],[e+.83,.253],[e+1.01,.34]],8,.8),it(n.trim,s,r,[[e+.99,.31],[e+1.13,.424],[e+1.24,.409],[e+1.32,.295],[e+1.32,0]],8,.94),A&&cA(n,s,e+1.323,r,1.24,i)}function lR(n,t,e,i){const A=t.angle,s=(t.inner+t.outer)*.5,r=t.y,o=t.outer-t.inner,c=t.half*2*s,p=(u,k,d)=>Ge(A+u/s,s+d,k),a=t.exit?r+.054:r;P(n.dark,p,0,r-1.09,0,c+.06,1.04,o,.86);for(let u=0;u<3;u++)for(let k=0;k<8;k++)P(n.terrace,p,(u-1)*c/3,a-.135,((k+.5)/8-.5)*o,c/3-.013,.137,o/8-.013,i(.76,1.08));for(const u of[-1,1]){const k=u*(o/2-.184);if(!(u===-1&&t.exit)){P(n.dark,p,0,r-.78,k,c,.41,.74,.83),P(n.trim,p,0,a,k,c,.14,.43,.86),P(n.trim,p,0,a+.322,k,c,.09,.29,.91);for(let d=-4;d<=4;d++)P(n.shell,p,d*c/10,a+.089,k,.176,.253,.211,.96,.68);for(const d of[-1,1])Ju(n,p(d*(c/2-.21),r,k),a,A,!0)}}for(let u=0;u<2;u++){const k=u===0?t.dir:-t.dir,d=k*(c/2-.16),E=t.exit?-o*.5+2.28:-o*.5,S=o*.5-(k===t.dir?0:4.38);if(!t.exit&&k===-t.dir)continue;const f=(E+S)/2;P(n.dark,p,d,a-.76,f,.62,.73,S-E,.84),P(n.trim,p,d,a,f,.455,.17,S-E,.93),P(n.trim,p,d,a+.322,f,.268,.077,S-E,.93),P(n.brass,p,d,a+.399,f,.163,.018,S-E,.82);for(let m=E+.19;m<S;m+=.49)P(n.trim,p,d,a+.16,m,.188,.176,.183,.87,.86);Ju(n,p(d,r,E),a,A,!0),k!==t.dir&&Ju(n,p(d,r,S),a,A,!1)}const l=r-.99;for(const u of[-1,1])for(const k of[-1,1]){const d=k*(o/2-.94);if(t.exit&&k<0)continue;const[E,,S]=p(u*(c*.5-.84),0,d);it(n.dark,E,S,[[e-.14,1.18],[e+.74,1.12],[e+.94,.91],[e+1.31,.75],[l-1.84,.65],[l-.48,1.12],[l,1.37]],10,.88),it(n.trim,E,S,[[e+.62,1.19],[e+.85,1.18],[e+1.05,.91]],10,.73),it(n.trim,E,S,[[l-1.32,.91],[l-1.1,1.12],[l-.55,1.26],[l-.39,1.17]],10,.68)}const h=p(0,a+.004,0);for(const u of[1.22,1.278,1.54])it(n.brass,h[0],h[2],[[a+.004,u],[a+.012,u],[a+.012,u-.041],[a,u-.041]],48,.83);for(let u=0;u<12;u++){const k=u*nt/12;n.brass.tri(p(Jl(k-.19)*.28,a+.012,Eu(k-.19)*.28),p(Jl(k+.19)*.28,a+.012,Eu(k+.19)*.28),p(Jl(k)*(u%3?.73:1.11),a+.012,Eu(k)*(u%3?.73:1.11)),.86)}}function cR(n,t,e){t.flush();const i=new hn;i.name="The pilgrim stairs • stone flights and vaulted landings";for(const s of Object.values(t))s.parent&&(s.parent=i);const A=ce(24881);for(const s of xn){const r=s.first.bottom;for(const o of s.parts)o.type==="stairs"?(aR(t,o,r,e),oR(t,o,A)):lR(t,o,r,A);t.flush()}n.scene.add(i)}function pR(n,t){const e=new jA({vertexColors:!0,roughness:.94});return e.name="Willow bark • furrows, lichens and rain moss",e.customProgramCacheKey=()=>"oak-wood-v2",e.onBeforeCompile=i=>{Object.assign(i.uniforms,{oakBark:{value:n.map},oakRelief:{value:n.normalMap},oakMoss:{value:t.map},oakLichen:{value:t.normalMap}});const A=`varying vec3 vWoodP; varying vec3 vWoodN;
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
        `)},e}const uR=`
  uniform float uTreeClock;
  varying vec2 vOakUV;
  float oakWave(float phase,float freq){return sin(phase+freq*uTreeClock)-sin(phase);}
`,hR=`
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
`;function Wr(n,t=!1,e=!1){const i=new jA({vertexColors:!0,side:t?Xi:Se,roughness:t?.94:e?.56:.69});return i.name=t?"Young twigs • gust response":e?"Ivy • lobed leaves":"Live oak • translucent folded leaves",i.customProgramCacheKey=()=>t?"oak-tip-v2":e?"oak-ivy-v2":"oak-leaf-v2",i.onBeforeCompile=A=>{A.uniforms.uTreeClock=n,A.vertexShader=uR+A.vertexShader.replace("#include <begin_vertex>",hR),e&&(A.defines.OAK_IVY=1,A.vertexShader=A.vertexShader.replace("float weight=uv.y;","float weight=uv.y*.095;")),!t&&(A.fragmentShader=`varying vec2 vOakUV;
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
      `))},i}const{sin:Tn,cos:Gr,floor:qi,min:ri,max:cn,sqrt:Kr,abs:Cs,PI:SR}=Math,wr=N,oi=(n,t,e)=>n+(t-n)*e,fl=n=>cn(0,ri(1,n)),fu=n=>n*n*(3-2*n);function YA(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)*23283064365386963e-26}function Hi(n,t,e){const i=qi(n),A=qi(t),s=qi(e),r=i+173*A+31723*s;return n=fu(n-i),t=fu(t-A),e=fu(e-s),oi(oi(oi(YA(r),YA(r+1),n),oi(YA(r+173),YA(r+174),n),t),oi(oi(YA(r+31723),YA(r+31724),n),oi(YA(r+31896),YA(r+31897),n),t),e)}function dR(n,t,e){const i=n+.64*Tn(.49*e+.39*t)+.18*Tn(e*1.15+t*.78),A=e+.55*Tn(.19*t+.5*n)+.17*Tn(n*1.42-t*.92),s=Cs(Hi(i*.84,.146*t,A*.84)-.5),r=Cs(Hi(i*1.87,.29*t,A*1.87)-.5),o=Tn(n*1.3+e*.98+t*.28+Tn(n*.17+e*.42));return-.22*cn(0,1-s*7)-.12*cn(0,1-r*8)+o*.074}function qd(n,t,e){const i=Kr(n*n+e*e),A=.026*t+.081*Tn(.28*t),s=n*Gr(A)+e*Tn(A),r=e*Gr(A)-n*Tn(A),o=fl((24-i)*.09)*fl((45-t)*.09),c=Hi(.75*s,.18*t,.75*r),p=Hi(.38*s,.065*t,.38*r),a=Hi(1.9*s,.43*t,1.9*r),l=Hi(1.27*n,.9*t,1.27*e),h=dR(s,t,r);return[(.12+1.05*o)*(p-.5)+(.11+.44*o)*(c-.5)+(.072+.16*o)*(a-.5)+.13*(l-.5)+h*(o*.82+.09),.72+.25*c+.24*p+.2*a+h*.89+.12*l]}function yu(n,t=!1){const e=new fe;return e.setIndex(n.i),e.setAttribute("position",new $t(n.p,3)),e.setAttribute("color",new $t(n.c,3)),n.uv&&e.setAttribute("uv",new $t(n.uv,2)),t?e.setAttribute("normal",new $t(n.n,3)):e.computeVertexNormals(),e}class kR{constructor(t){this.step=t,this.origin=new wr(-33,-3,-33);const e=this.nx=Math.ceil(66/t)+1,i=this.ny=Math.ceil(64/t)+1;this.field=new Float32Array(e*i*e).fill(6)}skin(t,e){const{step:i,nx:A,ny:s,origin:r,field:o}=this,c=Tn(t),p=Gr(t),a=(e-r.y)/i,l=qi(a),h=a-l,u=A*s,k=S=>{const f=(S*c-r.x)/i,m=(S*p-r.z)/i,J=qi(f),y=qi(m),I=f-J,R=m-y,g=J+l*A+y*u;function x(T){return oi(oi(o[T],o[T+1],I),oi(o[T+A],o[T+A+1],I),h)}return oi(x(g),x(g+u),R)};let d=2;for(;d<29&&k(d)<0;)d+=.25;let E=d-.25;for(let S=0;S<7;S++){const f=.5*(d+E);k(f)<0?E=f:d=f}return new wr(c*d,e,p*d)}epiphyte(t,e){const i=this.skin(t,e),[A]=qd(i.x,i.y,i.z);return i.x+=A*Tn(t),i.z+=A*Gr(t),i}wound(t,e,i,A,s){const r=this.skin(t,e),{step:o,nx:c,ny:p,field:a,origin:l}=this,h=Tn(t),u=Gr(t),k=A+i+1.35,d=qi((r.x-l.x)/o),E=qi((e-l.y)/o),S=qi((r.z-l.z)/o),f=Math.ceil(k/o);for(let m=cn(0,S-f);m<ri(c,S+f);m++)for(let J=cn(0,E-f);J<ri(p,E+f);J++){const y=m*o+l.z-r.z,I=J*o+l.y-e;for(let R=cn(0,d-f);R<ri(c,d+f);R++){const g=R*o+l.x-r.x,x=R+c*(J+p*m),T=g*u-y*h-I*s,M=g*h+y*u+.24*I,b=.19*(Hi(g*1.3,I*.85,y*1.3)-.5),q=Kr(T*T+(i*I/A)**2)+b,U=Kr((q-i*1.32)**2+M*M)-i*.39,W=Kr(q*q+(.7*M-.18)**2)-i,O=i*.74,Q=ri(a[x],U)-cn(0,O-Cs(a[x]-U))**2*.25/O;a[x]=cn(Q,-W)+cn(0,O*.4-Cs(Q+W))**2*.625/O}}}graft(t,e,i=.4){const{step:A,field:s,nx:r,ny:o,origin:c}=this,p=r*o;for(let a=1;a<t.length;a++){const l=t[a-1].clone().sub(c),h=t[a].clone().sub(c),u=e[a-1],k=e[a]-u,d=h.x-l.x,E=h.y-l.y,S=h.z-l.z,f=1/cn(1e-6,d*d+E*E+S*S),m=ri(i,.42*cn(e[a],u)),J=cn(u,e[a])+m+2*A,y=(q,U)=>cn(0,qi((ri(q,U)-J)/A)),I=(q,U,W)=>ri(W-1,Math.ceil((cn(q,U)+J)/A)),R=y(l.x,h.x),g=I(l.x,h.x,r),x=y(l.y,h.y),T=I(l.y,h.y,o),M=y(l.z,h.z),b=I(l.z,h.z,r);for(let q=M;q<=b;q++){const U=q*A-l.z;for(let W=x;W<=T;W++){const O=W*A-l.y,Q=O*E+U*S;let w=q*p+W*r+R;for(let L=R;L<=g;L++,w++){const D=L*A-l.x,tt=cn(0,ri(1,(Q+D*d)*f)),At=D-d*tt,ft=O-E*tt,dt=U-S*tt,rt=Kr(At*At+ft*ft+dt*dt)-u-k*tt,v=s[w],z=cn(0,m-Cs(rt-v));s[w]=ri(v,rt)-z*z*.25/m}}}}}surface(){const{step:t,nx:e,ny:i,field:A,origin:s}=this,r=e*i,o=new Int32Array(2*r).fill(-1),c=[0,1,e,e+1,r,r+1,r+e,r+e+1],p=[];for(let E=0;E<8;E++)for(let S=1;S<=4;S*=2)E&S||p.push([E,E+S]);const a=Array.from({length:256},(E,S)=>p.filter(([f,m])=>(S>>f^S>>m)&1)),l=[],h=[],u=[],k=new Float32Array(8);function d(E,S,f,m,J){S<0||f<0||m<0||(J?u.push(E,m,f,f,S,E):u.push(E,S,f,f,m,E))}for(let E=0;E<e-1;E++){const S=(E&1)*r,f=r-S;o.fill(-1,S,S+r);for(let m=0;m<i-1;m++){let J=e*m,y=r*E+J;for(let I=0;I<e-1;I++,J++,y++){let R=0;if(A[y]<0&&(R=1),A[y+1]<0&&(R|=2),A[y+e]<0&&(R|=4),A[y+e+1]<0&&(R|=8),A[y+r]<0&&(R|=16),A[y+r+1]<0&&(R|=32),A[y+r+e]<0&&(R|=64),A[y+r+e+1]<0&&(R|=128),R===0||R===255)continue;for(let dt=0;dt<8;dt++)k[dt]=A[y+c[dt]];let g=0,x=0,T=0;const M=a[R];for(const[dt,rt]of M){const v=k[dt]/(k[dt]-k[rt]);g+=(dt&1)+(rt-dt===1?v:0),x+=(dt>>1&1)+(rt-dt===2?v:0),T+=(dt>>2&1)+(rt-dt===4?v:0)}const b=1/M.length;g=s.x+t*(I+g*b),x=s.y+t*(m+x*b),T=s.z+t*(E+T*b);const q=k;let U=q[1]-q[0]+q[3]-q[2]+q[5]-q[4]+q[7]-q[6],W=q[2]-q[0]+q[3]-q[1]+q[6]-q[4]+q[7]-q[5],O=q[4]-q[0]+q[5]-q[1]+q[6]-q[2]+q[7]-q[3];const Q=1/cn(1e-5,Kr(U*U+W*W+O*O));U*=Q,W*=Q,O*=Q;const[w,L]=qd(g,x,T);let D=1;for(let dt=1;dt<=3;dt++){const rt=dt*dt*1.75,v=I+Math.round(rt*U),z=m+Math.round(rt*W),ut=E+Math.round(rt*O);v>=0&&v<e&&z>=0&&z<i&&ut>=0&&ut<e&&(D*=.75+.25*fl((A[v+z*e+ut*r]+t*.7)/(t*rt)))}const tt=L*(.47+.53*fl(x*.72+.04))*D,At=l.length/3;o[S+J]=At,l.push(g+U*w,x+W*w,T+O*w),h.push(tt,tt*(.97+.06*L),tt*(.94+.08*L));const ft=!(R&1);m&&E&&(R^R>>1)&1&&d(At,o[S+J-e],o[f+J-e],o[f+J],ft),E&&I&&(R^R>>2)&1&&d(At,o[f+J],o[f+J-1],o[S+J-1],ft),I&&m&&(R^R>>4)&1&&d(At,o[S+J-1],o[S+J-1-e],o[S+J-e],ft)}}}return this.field=null,yu({p:l,c:h,i:u})}}class Bo{constructor(t=!1){this.p=[],this.c=[],this.i=[],this.close=t}tube(t,e,i,A=[1,1,1],s=.05,r=0){const o=this.p.length/3,c=new wr,p=new wr,a=new wr;for(let l=0;l<t.length;l++){const h=t[l];c.subVectors(t[ri(l+1,t.length-1)],t[cn(0,l-1)]).normalize(),l||p.set(0,Cs(c.y)>.9?0:1,Cs(c.y)>.9?1:0),a.crossVectors(c,p).normalize(),p.crossVectors(a,c).normalize();for(let u=0;u<i;u++){const k=2*SR*u/i,d=s*(.63*Tn(k*3+r+l*.11)+.48*Tn(k*5+l*.14-r)+.26*Tn(k*7-l*.19)),E=e[l]*(1+d),S=Gr(k)*E,f=Tn(k)*E;this.p.push(h.x+p.x*S+a.x*f,h.y+p.y*S+a.y*f,h.z+p.z*S+a.z*f);const m=(1+d)*(.87+.13*ri(1,l*.8));if(this.c.push(A[0]*m,A[1]*m,A[2]*m),l){const J=o+l*i+u,y=o+l*i+(u+1)%i;this.i.push(J-i,y-i,J,J,y-i,y)}}}if(this.close)for(const l of[0,t.length-1]){const h=t[l],u=e[l];if(u<.046)continue;const k=new wr().subVectors(h,t[l?l-1:1]).normalize();let d=o+l*i;if(u>.32){const f=this.p.length/3,m=h.clone().addScaledVector(k,u*.55);for(let J=0;J<i;J++){const y=(d+J)*3;this.p.push(m.x+.71*(this.p[y]-h.x),m.y+.71*(this.p[y+1]-h.y),m.z+.71*(this.p[y+2]-h.z)),this.c.push(...A);const I=(J+1)%i;l?this.i.push(d+J,d+I,f+J,f+J,d+I,f+I):this.i.push(d+J,f+J,d+I,f+J,f+I,d+I)}d=f}const E=this.p.length/3,S=h.clone().addScaledVector(k,u*.82);this.p.push(S.x,S.y,S.z),this.c.push(...A);for(let f=0;f<i;f++){const m=(f+1)%i;l?this.i.push(E,d+f,d+m):this.i.push(E,d+m,d+f)}}}finish(){return yu(this)}}function ai(n,t,e){const i=new cp(n),A=[],s=[],r=(n.length-1)*e;for(let o=0;o<r;o++){const c=qi(o/e),p=o/e-c;A.push(i.getPoint(o/r)),s.push(oi(t[c],t[c+1],p))}return A.push(n.at(-1)),s.push(t.at(-1)),[A,s]}const{sin:li,cos:ER,sqrt:Vd,min:mR,max:Cd,PI:ci}=Math,Qn=N,pi=new Qn(0,1,0),vo=ci*(3-Vd(5)),Vi=(n,t,e)=>new Qn(li(n)*t,e,ER(n)*t),Ho=(n,t)=>Vi(n,Vd(Cd(0,1-t*t)),t),JR=n=>Cd(0,mR(1,n)),FA=["#35703b","#3a6f32","#25653d","#418138","#5a8d37","#296b41","#4f8035","#63933e"].map(n=>new Qt(n));class Yo{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}add(t,e,i,A,s,r,o=1,c=.25,p=1){const a=this.p.length/3;e.normalize();const l=new Qn().crossVectors(i,e).normalize(),h=new Qn().crossVectors(e,l).normalize(),u=t.clone().addScaledVector(e,.45*A).addScaledVector(h,-c*s*.5),k=t.clone().addScaledVector(e,A),d=u.clone().addScaledVector(l,s*.5),E=u.clone().addScaledVector(l,-s*.5),S=(f,m,J,y,I)=>{this.p.push(f.x,f.y,f.z),this.n.push(m.x,m.y,m.z);const R=o*J;this.c.push(r.r*R,r.g*R,r.b*R),this.uv.push(y,I*p)};S(t,h.clone().addScaledVector(e,.12).normalize(),.73,.5,0),S(k,h.clone().addScaledVector(e,-.23).normalize(),1.18,.5,1),S(d,h.clone().addScaledVector(l,c).normalize(),.99,1,.45),S(E,h.clone().addScaledVector(l,-c).normalize(),1.03,0,.45),this.i.push(a,a+1,a+2,a,a+3,a+1)}helix(t,e,i,A,s,r,o,c){const p=this.p.length/3;e.normalize();const a=new Qn().crossVectors(i,e).normalize(),l=new Qn().crossVectors(e,a).normalize(),h=(d,E)=>{const S=d*(1+c*.2),f=t.clone().addScaledVector(e,E*A).addScaledVector(a,(S+c*E*E*.24)*s);f.addScaledVector(l,s*(.089*li(ci*E)-.13*d*d-.28*E*E+.22*d*c));const m=l.clone().addScaledVector(e,.61*E-.18).addScaledVector(a,.35*d-.16*c).normalize(),J=o*(.81+.28*E+.19*Math.abs(d));this.p.push(f.x,f.y,f.z),this.n.push(m.x,m.y,m.z),this.c.push(r.r*J*(1+.23*E),r.g*J,r.b*J),this.uv.push(.5+d*.85,E)};h(0,.25);const u=[[0,0],[-.17,-.083],[-.36,-.024],[-.39,.102],[-.33,.186],[-.57,.467],[-.36,.435],[-.19,.396],[-.12,.719],[0,1],[.163,.634],[.21,.388],[.381,.43],[.56,.48],[.32,.178],[.39,.058],[.336,-.056],[.153,-.083]];for(const[d,E]of u)h(d,E);const k=u.length;for(let d=0;d<k;d++)this.i.push(p,p+d+1,p+(d+1)%k+1)}finish(){return yu(this,!0)}}function fR(n,t){const e=new Yo,i=new Bo,A=n(0,2*ci),s=[new Qn,Vi(A,.1,.91),Vi(A-.83,.32,1.94),Vi(A,.28,2.86)],r=[.086,.062,.026];i.tube(s,[.042,.033,.019,.006],3,r);const o=t?6:8;for(let p=0;p<o;p++){const a=p/(o-1),l=A+vo*p+n(-.21,.22),h=s[0].clone().lerp(s[2],a*.86+.095),u=.47*a+n(-.26,.39);let k=h.clone().addScaledVector(Ho(l,u),n(1.61,2.22)*(1-a*.21));p===o-1?k=s[3]:i.tube([h,k],[.026,.007],3,r);const d=k.clone().sub(h).normalize(),E=new Qn().crossVectors(d,pi).normalize(),S=new Qn().crossVectors(E,d).normalize(),f=t?11:16;for(let m=0;m<f;m++){const J=(m+.51)/f,y=h.clone().lerp(k,J);let I=E.clone().multiplyScalar((m%2===0?-1:1)*n(.61,1.18));I.addScaledVector(S,n(-.79,.7)).addScaledVector(d,n(.12,.81)+.46*J);const R=S.clone().addScaledVector(E,n(-.58,.62)).addScaledVector(d,n(-.46,.37)),g=n(.56,.93)*(t?1.34:1)*(.81+.21*li(J*ci)),x=g*n(.43,.64),T=m/f,M=new Qt(n(.8,1.28)+.16*T,n(.87,1.1),n(.8,1.17)-.07*T);e.add(y,I,R,g,x,M,n(.69,1.24),n(.16,.38))}}const c=i.finish();return c.setAttribute("uv",new Xe(new Float32Array(c.attributes.position.count*2),2)),[e.finish(),c]}function yl(n,t,e,i,A,s,r){const o=r(new UA(t,e,i.length),A);for(let c=0;c<i.length;c++)o.setMatrixAt(c,i[c][0]),s&&o.setColorAt(c,i[c][1]);o.computeBoundingSphere(),n.add(o)}function yR(n,t,e,i,A,s,r,o){const c=Array.from({length:5},()=>[]);for(const{point:p,reach:a,small:l}of n){const h=s(0,2*ci),u=s(.96,1.36)*(l||1),k=FA[Math.floor(s(0,FA.length))],E=.75+.39*JR((p.y-40)/49)+.23*Hi(p.x*.18,p.y*.15,p.z*.18);for(let S=0;S<4;S++){const f=h+S*vo+s(-.31,.31),J=Ho(f,S===3?s(.76,.97):s(-.1,.48)),y=p.clone().addScaledVector(J,s(2.28,3.88)*u).addScaledVector(a,.31),I=p.clone().lerp(y,.56).add(Vi(f+1.2,.28,-.27));t.tube([p,I,y],[.156,.111,.049],4,[.77,.76,.72],.067,f);const R=k.clone().lerp(FA[Math.floor(s(0,FA.length))],.29);R.multiplyScalar(E*s(.86,1.13));const g=l||o?3:4;for(let x=0;x<g;x++){const T=Ho(f+x*vo,s(-.69,.79)).addScaledVector(J,.51).addScaledVector(pi,.21).normalize(),M=new ve().setFromUnitVectors(pi,T).multiply(new ve().setFromAxisAngle(pi,s(0,2*ci))),b=u*(o?1.12:1),q=new Qn(s(.84,1.14),s(.83,1.21),s(.82,1.19)).multiplyScalar(b),U=new te().compose(y,M,q),W=R.clone().multiplyScalar(s(.82,1.18));c[Math.floor(s(0,c.length))].push([U,W])}}}for(let p=0;p<c.length;p++){const[a,l]=fR(s,o);yl(e,a,i,c[p],"Crown • folded evergreen leaves "+(p+1),!0,r),yl(e,l,A,c[p],"Crown • petioles and terminal twigs "+(p+1),!1,r)}}function IR(n,t,e,i,A,s,r){const o=new Yo,c=new Bo;c.uv=[];const p=["#748053","#69784f","#81885d","#4f723e","#5d823e"].map(a=>new Qt(a));for(const{point:a,size:l,close:h}of n){if(!h&&A()<(r?.6:.26))continue;const u=h?A(3.64,10.13):A(1.35,7.79),k=Math.floor(h?A(5,11):A(3,8)),d=p[Math.floor(A(0,p.length))];for(let E=0;E<k;E++){const S=u*A(.51,1.33),f=A(0,ci*2),m=A(.16,.78)*l,J=a.clone().add(Vi(f,m*.69,-.37*l)),y=Math.ceil(S*1.13)+2,I=[],R=[];let g;for(let x=0;x<=y;x++){const T=x/y,M=J.clone().add(Vi(f+T*8,.18*li(T*8+E)*T,-S*T));M.x-=T*T*.46,M.z+=li(f)*T*1.13,I.push(M),R.push((h?.035:.022)*(1.1-.88*T));for(let b=0;b<3;b++)c.uv.push(.5,T);if(g)for(let b=0;b<(r?1:h?5:2);b++){const q=g.clone().lerp(M,A()),U=Vi(A(0,2*ci),A(.32,.95),A(-1.43,-.54)),W=A(.14,.48)*(h?1.32:1);o.add(q,U,pi,W,W*A(.18,.46),d,A(.74,1.28),.2,T)}g=M}c.tube(I,R,3,[.089,.113,.035])}}t.add(s(new ye(c.finish(),i),"Tillandsia • tendrils")),t.add(s(new ye(o.finish(),e),"Tillandsia • pendent leaves"))}function xR(n,t,e,i,A,s,r){const o=new Yo;for(let c=0;c<18;c++){const p=vo*c+A(-.19,.18),a=A()<.54?-1:1,l=A(4.5,10),h=l+A(6.11,19.26),u=A(.42,1.08),k=r?3:6;for(let d=0;d<k;d++){const E=l+A(-.96,3.6),S=h-E,f=p+A(-.18,.18)*d/k,m=Math.ceil(S*A(2.6,4.1)),J=[],y=[],I=FA[Math.floor(A(0,FA.length))].clone().multiplyScalar(A(.91,1.56)),R=d===0?.18:.068,g=A(0,4);for(let x=0;x<=m;x++){const T=x/m,M=E+S*T,b=f+(.11+.26*u)*li(T*2.95)*a+.058*li(M*1.1+p)+.019*li(M*2.39+g),q=n.epiphyte(b,M),U=Ho(b,0),W=Ho(b+ci/2,0);if(x&&J.at(-1).distanceTo(q)>1.58)break;q.addScaledVector(U,.044),x||q.addScaledVector(U,-.31);const O=R*(1-T*.79)*u;if(J.push(q),y.push(O),!x||A()<.16+.27*(li(T*18+p)*.5+.5))continue;const Q=r?2:5;for(let w=0;w<Q;w++){const L=A(.115,.423)*u,D=W.clone().multiplyScalar(A(-.74,.74)).addScaledVector(U,A(.17,1.23)).addScaledVector(pi,A(-1.24,.36)),tt=U.clone().multiplyScalar(.44).addScaledVector(pi,1).addScaledVector(W,A(-.7,.7)),At=q.clone().lerp(J.at(-2),A()),ft=L*A(.61,.87),dt=A(.53,1.09);r?o.add(At,D,tt,L,ft,I,dt,.38,.29):w<4&&o.helix(At,D,tt,L,ft,I,dt,li(x+c*.86+w*2.47))}}if(J.length>2){const x=J.at(-1);J.push(x.clone().add(new Qn(-x.x*.052,.12,-x.z*.052))),y.push(.008),e.tube(J,y,d===0?8:5,[.69,.89,.62],.117,p)}}}t.add(s(new ye(o.finish(),i),"Epiphytes • climbing ivy"))}function Ud(n){const t=new Yo,e=new Bo,i=9;for(let s=0;s<i;s++){const r=s*vo+n(-.29,.23),o=n(.47,.87),c=n(.43,.91),p=Vi(r,1,0),a=Vi(r+ci/2,1,0),l=[],h=[],u=n(-.32,.48),k=new Qt(n(.76,1.29),n(.81,1.29),n(.64,1.03));for(let d=0;d<=10;d++){const E=d*.1,S=Vi(r+E*u,o*(.4*E+.6*E*E),c*li(E*2.32));if(d){const f=.174*(1.15-E)*(.69+.62*li(ci*E));for(const m of[-1,1]){const J=S.clone().lerp(l[d-1],m<0?.28:.69),y=a.clone().multiplyScalar(m).addScaledVector(p,.43+E*.27).addScaledVector(pi,.31-E*.45);t.add(J,y,pi,f,f*.44,k,.79+.38*E,.27)}}l.push(S),h.push(.011*(1.05-E))}e.tube(l.filter((d,E)=>E%2===0),h.filter((d,E)=>E%2===0),3,[.12,.17,.038])}const A=e.finish();return A.setAttribute("uv",new Xe(new Float32Array(A.attributes.position.count*2),2)),[t.finish(),A]}function RR(n,t,e,i,A,s,r){const o=n.attributes.position,c=n.attributes.normal,p=[];for(let h=0;h<5500&&p.length<(r?67:193);h++){const u=Math.floor(A(0,o.count)),k=new Qn().fromBufferAttribute(o,u),d=new Qn().fromBufferAttribute(c,u);if(k.y<.02||k.y>19.4||d.y<.56||Hi(k.x*.18,.24*k.y,k.z*.18)<.42||k.z<0&&A()<.66)continue;const E=d.clone().lerp(pi,.46).normalize(),S=new ve().setFromUnitVectors(pi,E).multiply(new ve().setFromAxisAngle(pi,A(0,ci*2))),f=new Qn(A(.71,1.28),A(.69,1.2),A(.7,1.3)).multiplyScalar(A(.39,1.46));k.addScaledVector(d,-.026);const m=FA[Math.floor(A(0,FA.length))].clone().multiplyScalar(A(1.1,1.67));p.push([new te().compose(k,S,f),m])}const[a,l]=Ud(A);yl(t,a,e,p,"Epiphytes • fern banks",!0,s),yl(t,l,i,p,"Epiphytes • rachises",!1,s)}const{sin:DA,cos:zA,abs:jd,hypot:TR,max:gR,floor:MR}=Math,Wd=new N(0,1,0),Us=[0,1,0],Il=(n,t)=>t[MR(n(0,t.length))],bR=[7704889,5538869,7905860,4486448,5600567,9741372].map(Re),Gd=[6915887,5010985,7771699,4680753,9937210].map(Re),qR=[3830328,7311419,7704894,9083714].map(Re),VR=[16773595,16771804,16243415,15128793].map(Re),CR=[0,0,1,.23,1,.99,0,.96];function UR(n,t,e,i,A,s){const r=A(0,nt),o=Lt(t,e,r),c=Xt(Il(A,bR),A(.757,1.33)),p=Zi+A(.011,.025),a=o(0,p,0);let l;for(let d=0;d<=26;d++){const E=.154+d*(nt-.308)/26,S=i*(.928+.086*DA(5*E+.317*r)+.057*zA(9*E+r)),f=.14*i*gR(0,zA(E*2-.32))**3,m=o(DA(E)*S,p+f+A(-.007,.006),zA(E)*S*1.033),J=o(DA(E)*S*.637,p+.007+f*.32,zA(E)*S*.671);if(l){const y=Xt(c,d%2?.917:1);n.grass.tri(a,l.k,J,y,[Us,Us,Us],[Xt(y,.846),y,y],[0,.07,1,.67,0,.67]),n.grass.face(l.k,l.q,m,J,y,CR,[Us,Us,Us,Us]),d%3===0&&at(n.grass,a,Ye(J,[0,.004,0]),.005,.001,Xt(y,1.42),3)}l={q:m,k:J}}if(!s)return;const h=vt(t,e,i*.39,r,p+.059);at(n.grass,[t,p-.13,e],h,.022,.015,Gd[3],4);const u=Il(A,VR),k=A(.116,.173);for(let d=0;d<23;d++){const E=d*2.39996,S=d/23,f=k*(1-.74*S),m=k*(.43+.51*S),J=Lt(h[0],h[2],E),y=J(0,h[1]-.012,0),I=J(0,h[1]+m,f),R=J(-k*.223,h[1]+m*.28,f*.625),g=J(0,h[1]+m*.157,f*.59),x=J(k*.223,h[1]+m*.28,f*.625),T=Xt(u,A(1.11,1.92));n.grass.tri(y,R,g,T,null,null,[.5,0,0,.63,.5,.55]),n.grass.tri(R,I,g,T,null,null,[0,.63,.5,1,.5,.55]),n.grass.tri(y,g,x,T,null,null,[.5,0,.5,.55,1,.56]),n.grass.tri(g,I,x,T,null,null,[.5,.55,.5,1,1,.56])}for(let d=0;d<15;d++){const E=vt(h[0],h[2],A(.009,.031),d*2.39996,h[1]+k*A(.49,.93));at(n.grass,h,E,.011,.006,Re(16758306),3)}}function jR(n,t){const e=[],i=[[-.338,2.48],[.24,1.73],[.711,2.87],[1.153,3.42],[1.863,1.32],[2.712,1.82],[3.36,2.37],[3.62,3.03],[3.98,2.37],[4.78,1.98],[5.06,3.96],[5.67,3.74]];for(const[A,s]of i){const r=Pe(A)-s;for(let o=0;o<t(21,46);o++){const[c,,p]=vt(r*DA(A),r*zA(A),t(.22,2.93),t(0,nt),0),a=t(.126,.348);on(c,p)>Zi-.23||p>26&&jd(c)<5.9||e.some(l=>(l.x-c)**2+(l.z-p)**2<(.85*(a+l.r))**2)||(e.push({x:c,z:p,r:a}),UR(n,c,p,a,t,t()<.215&&a>.179))}}}function WR(n,t,e,i){const A=e(.536,1.27),s=Il(e,qR);for(let r=0;r<9;r++){const o=r*2.399963+e(-.29,.27),c=Lt(t[0],t[2],o),p=Xt(s,e(.741,1.216)),a=e(.56,1.32)*A,l=e(.19,.89),h=l*e(.42,.924);let u;for(let k=0;k<5;k++){const d=k/4,E=.022+A*.011,S=.042*DA(d*3-o),f=E*(1-d**2.02),m=.052+a*l*d**1.72,J=t[1]+a*(d-h*d**2.71),y=c(S-f,J,m),I=c(S+f,J,m);u&&n.grass.face(u.L,u.R,I,y,p,[0,d-.25,1,d-.25,1,d,0,d]),u={L:y,R:I}}}if(i){const r=[t[0]+.11,t[1]+1.29*A,t[2]+.054],o=Ye(r,[.03,.195,.011]);at(n.bark,t,r,.011,.009,[.78,1.37,.39],4),at(n.bark,r,o,.033,.028,[1.49,.72,.36],6),at(n.bark,o,Ye(o,[.01,.055,0]),.011,.004,1.74,4)}}function GR(n,t,e,i){const A=[],s=[],r=(c,p,a)=>{const l=on(c,p);if(l<Zi+.036||p>24&&jd(c)<5.53||yr(c,p)<1.26||TR(c,p)>46)return;const h=new N(on(c-.3,p)-on(c+.3,p),.921,on(c,p-.3)-on(c,p+.3)).normalize(),u=new ve().setFromUnitVectors(Wd,h).multiply(new ve().setFromAxisAngle(Wd,i(0,nt))),k=new N(a,a*i(.75,1.396),a*i(.77,1.16));A.push(new te().compose(new N(c,l-.062,p),u,k)),s.push(new Qt(...Il(i,Gd)).multiplyScalar(i(1.14,1.84)))};for(const{x:c,z:p,r:a}of e.solids)if(a>.35)for(let l=0;l<4;l++){const h=i(0,nt),u=a+i(.14,.83);r(c+DA(h)*u,p+zA(h)*u,i(.65,1.48))}for(let c=0;c<480;c++){const p=i(0,nt),a=Pe(p)+i(.09,11.31);r(a*DA(p),a*zA(p),i(.53,1.38))}const o=Ud(i);for(let c=0;c<2;c++){const p=new UA(o[c],Wr(n.time,!!c),A.length);for(let a=0;a<A.length;a++)p.setMatrixAt(a,A[a]),c||p.setColorAt(a,s[a]);p.name=c?"Wood fern • stems":"Wood fern • pinnate leaves",p.castShadow=!c,p.receiveShadow=!0,p.userData.noBake=!0,p.computeBoundingSphere(),t.add(p)}}function KR(n,t,e,i){const A=ce(5492734);jR(t,A);for(let s=0;s<133;s++){const r=A(.243,nt-.23),c=s%6===0?SA(r):Pe(r);for(let p=0;p<A(5,22);p++){const[a,,l]=vt(c*DA(r),c*zA(r),A(.15,1.35),A(0,nt),0),h=on(a,l);h<Zi-.366||h>Zi+.35||WR(t,[a,h-.035,l],A,s%5===0&&A()>.57)}}GR(n,e,i,A)}const{PI:Iu,sin:Ci,cos:Or,min:Fo,max:Kd,hypot:xl,abs:wR,floor:wd}=Math,Yi=Iu*2,xu=2.39996323,mA=N,Zr=new mA(0,1,0),Ru=(n,t)=>t[wd(n(0,t.length))],Od=[{name:"Alder",range:[5211448,4551476,4618562,3761453,6917433],radius:.024,reach:.345},{name:"Birch",range:[9022783,8624689,6068279,8891221],radius:.015,reach:.223},{name:"Willow",range:[6261827,7708740,6522936,6917171],radius:.039,reach:.436},{name:"Maple",range:[12606492,12212e3,13140258,14261543,12670756],radius:.026,reach:.401}];function Tu(n,t,e,i,A,s=7){let r,o=0;const c=A(0,Yi);let p=[1,0,0];for(let a=0;a<t.length;a++){const l=t[a],h=e[a],u=r;r=[];const k=nn(ni(t[Fo(a+1,t.length-1)],t[Kd(0,a-1)])),d=nn(lA(p,k));p=nn(lA(k,d));const E=a?xl(...ni(l,t[a-1])):0,S=Yi*.5*(e[0]+e[Fo(1,e.length-1)]);for(let f=0;f<=s;f++){const m=f*Yi/s,J=1+.128*Ci(m*3+c-.23*a)+.082*Or(m*7+.4*a),y=Ye(en(p,Ci(m)),en(d,Or(m))),I=Ye(l,en(y,h*J)),R=Xt(i,J*(.75+.235*qe(-.02,.69,I[1])));if(r.push({m:I,norm:y,c:R}),f&&a){const g=[u[f-1],u[f],r[f],r[f-1]],x=(f-1)*S/s,T=f*S/s;n.face(...g.map(M=>M.m),1,[x,o,T,o,T,o+E,x,o+E],g.map(M=>M.norm),g.map(M=>M.c))}}o+=E}}function OR(n,t,e=!1){const i=new Yo,A=new Bo,s=n(0,Yi),r=[.103,.068,.025],o=e?1:t===1?7:9;e||A.tube([new mA,new mA(0,.7,0)],[.033,.012],4,r);for(let p=0;p<o;p++){const a=s+xu*p,l=n(.83,1.21),h=new mA(Ci(a),0,Or(a)),u=new mA(Or(a),0,-Ci(a)),k=new mA(0,e?0:(p+.21)/o*.71,0),d=e?-2.19:t===2?n(-.5,.33):n(-.083,.53),E=J=>k.clone().addScaledVector(h,l*J*(e?.225:1)).addScaledVector(u,.126*Ci(2.04*J)).addScaledVector(Zr,d*J+(e?.172:.21)*Ci(Iu*J)),S=e?6:3,f=Array.from({length:S+1},(J,y)=>E(y/S));A.tube(f,f.map((J,y)=>.016*(1.18-y/S)),3,r);const m=e?21:t===1?11:13;for(let J=0;J<m;J++){const y=(J+n(.21,.74))/m,I=E(y),R=u.clone().multiplyScalar((J%2?-1:1)*n(.55,1.16)).addScaledVector(h,n(.16,.83)+.39*y).addScaledVector(Zr,e?n(-2.22,-.76):t===2?n(-1.14,-.13):n(-.61,.33)),g=Zr.clone().addScaledVector(h,n(-.72,.61)).addScaledVector(u,n(-.7,.7)),x=n(.174,.354)*(t===2?1.23:t===1?.852:1)*(1-.255*y),T=x*(t===2?.26:n(.49,.74)),M=new Qt(n(.83,1.26),n(.944,1.2),n(.76,1.22));i.add(I,R,g,x,T,M,n(.67,1.33)*(.9+.41*y),n(.17,.354))}}const c=A.finish();return c.setAttribute("uv",new Xe(new Float32Array(c.attributes.position.count*2),2)),[i.finish(),c]}function ZR(n,t,e,i){const{x:A,z:s,y:r,h:o,type:c,a:p}=t,a=Od[c],l=c===2,h=c===1?n.birch:n.bark,u=a.radius*o*i(.82,1.19),k=l?i(.13,.302):i(.03,.148),d=l?p+Iu+i(-.52,.52):i(0,Yi),E=i(.871,1.47),S=[],f=[];let m=0;for(const x of[-.026,.028,.133,.285,.416,.548,.646,.721,.84,.923]){const T=vt(A,s,o*Kd(0,x)*(k+.043*Ci(x*6.2)),d+.34*Ci(10*x),r+x*o);m>1&&(T[2]+=i(-.009,.009)*o,T[0]+=i(-.009,.009)*o),S.push(T),f.push(u*[1.92,1.34,1,.92,.815,.739,.628,.446,.31,.061][m++])}Tu(h,S,f,E,i,o>9?11:7),t.r=u;for(let x=0;x<(l?9:5);x++){const T=x*xu+i(-.23,.23),M=u*i(3.46,6.55),b=[S[1]];for(const q of[.29,.61,1]){const U=vt(A,s,q*M,T+.27*Ci(q*4),0);U[1]=on(U[0],U[2])+u*(.53-.91*q),b.push(U)}Tu(n.bark,b,[.77*u,.494*u,.275*u,.028*u],E,i,6)}const J=new Qt(Ru(i,a.range)),y=o<6?7:c===1?13:16,I=o*a.reach,R=i(0,Yi),g=(x,T,M,b,q=!1)=>{const U=q?Zr:new mA(...T).normalize(),W=new ve().setFromUnitVectors(Zr,U).multiply(new ve().setFromAxisAngle(Zr,i(0,Yi))),O=new mA(i(.82,1.25),q?i(.6,1.73):i(.62,1.03),i(.82,1.21)).multiplyScalar(M),Q=new te().compose(new mA(...x),W,O);e[q?4:c].push([Q,b.clone().multiplyScalar(i(.75,1.28))])};for(let x=0;x<y;x++){const T=x/(y-1),M=R+x*xu+i(-.39,.39),b=Fo(8,3+wd(5.63*T)),q=S[b],U=I*(1-T*.632)*i(.69,1.16),W=vt(q[0],q[2],U,M,r+o*(.53+.438*T+i(-.08,.04))),O=vt(q[0],q[2],U*.43,M+i(-.41,.41),q[1]+(W[1]-q[1])*.44),Q=vt(q[0],q[2],U*.755,M+i(-.22,.22),W[1]-(l?-.46:.19)),w=f[b]*i(.291,.536);Tu(h,[q,O,Q,W],[w,.71*w,.47*w,.114*w],E,i,5);const L=o<6?3:4,D=J.clone().multiplyScalar((.91+.41*T)*i(.85,1.207));for(let tt=0;tt<L;tt++){const At=tt?M+i(.56,1.64)*(tt%2?1:-1):M,ft=tt===1?O:Q,dt=tt?vt(ft[0],ft[2],I*i(.18,.415),At,ft[1]+I*i(-.08,.29)):W;tt&&at(h,ft,dt,w*.45,w*.067,E,4);const rt=(.216+Fo(.91,.053*o))*i(.87,1.21),v=[Ci(At)*.56,i(.45,.93),Or(At)*.56];if(g(dt,v,rt,D),l&&tt<3)for(let z=0;z<i(2,5);z++){const ut=vt(dt[0],dt[2],i(.08,.84),i(0,Yi),dt[1]+i(-.04,.42));at(n.bark,dt,ut,.027,.009,E,3),g(ut,null,rt*i(.85,1.46),D,!0)}}}g(S.at(-1),[.15,1,.13],Fo(1.33,o*.124),J)}function QR(n,t,e,i){const A=ce(2658553),s=(c,p,a,l)=>{const h=p*Ci(c),u=p*Or(c),k=on(h,u,p,c);return k<-.09||u>25&&wR(h)<7.7||yr(h,u,p,c)<1.51||n.rooms.some(d=>xl(d.x-h,d.z-u)<d.r+(a>8?2.87:1.9))||i.trees.some(d=>xl(d.x-h,d.z-u)<.15*(a+d.h)+.48)||i.solids.some(d=>xl(d.x-h,d.z-u)<d.r*.78)?!1:(i.trees.push({x:h,y:k,z:u,h:a,a:c,type:l}),!0)};for(const c of[.52,1.59,2.86,3.63,4.97,5.87])for(let p=0;p<24;p++){const a=c+A(-.113,.115);if(s(a,Pe(a)+A(.18,1.83),A(9.6,14.08),2))break}for(let c=0;c<680&&i.trees.length<108;c++){const p=A(.208,Yi-.212),a=c%3===0,l=a?Pe(p)+A(.41,2.635):A(38.9,50.83),h=Ru(A,[0,0,0,1,1,1,1,1,3]),u=(a?A(5.04,12.2):A(8.27,19.47))*(h===3?.782:1);s(p,l,u,h)}for(let c=0;c<320&&i.trees.length<180;c++){const p=A(.233,Yi-.243),a=c%2?Pe(p)+A(.84,10.68):A(38,54);s(p,a,A(2.73,6.8),Ru(A,[0,0,1,1,3]))}const r=Array.from({length:5},()=>[]);for(const c of i.trees)ZR(t,c,r,A),i.solids.push({x:c.x,z:c.z,r:c.r*1.48+.265});const o=[Wr(n.time),Wr(n.time,!0)];for(const[c,p]of r.entries()){if(!p.length)continue;const a=OR(A,c===4?2:c,c===4);for(let l=0;l<2;l++){const h=new UA(a[l],o[l],p.length);h.name=(c===4?"Willow skirts":Od[c].name)+(l?" • twigs":" • leaf sprays");for(const[u,[k,d]]of p.entries())h.setMatrixAt(u,k),l||h.setColorAt(u,d);h.castShadow=!l,h.receiveShadow=!0,h.userData.noBake=!!l,h.computeBoundingSphere(),e.add(h)}}console.log("Pool grove: "+i.trees.length+" trees • "+r.map(c=>c.length).join("/")+" shoots")}const gu=(n,t,e)=>n.map((i,A)=>Vn(i,t[A],e));function NR(n){let i;for(let A=0;A<=136;A++){const s=[];for(let r=0;r<=480;r++){const o=nt*r/480,c=47.45*A/136,p=c*Wt(o),a=c*Yt(o),l=on(p,a,c,o),h=[p,l,a],u=nn([on(p-.16,a)-on(p+.16,a),.32,on(p,a-.16)-on(p,a+.16)]),k=1-qe(-.28,.28,l),d=1-qe(.52,1.27,yr(p,a,c,o)+.18*Wt(3*p+1.4*a)),f=Xt(gu(gu([.99,1.12,.994],[1.64,.856,.714],d),[.67,.926,1.131],k),.94+.16*Wt(p*1.73+a)*Yt(p*.47-a*.78));if(s.push({p:h,norm:u,tint:f}),!i||!r)continue;const m=[i[r-1],s[r-1],s[r],i[r]];(l<-.18?n.dark:n.bed).face(...m.map(y=>y.p),1,null,m.map(y=>y.norm),m.map(y=>y.tint))}i=s}}function Zd(n,t,e,i,A,s,r,o=!1,c=1,p=!1,a=1){const l=A>.66?10:A>.23?7:5,h=r(0,nt),u=Lt(t,i,h),k=r(.54,.98),d=r(-.18,.18),E=Array.from({length:l},(J,y)=>[nt*(y+r(-.16,.16))/l,r(.84,1.16),r(-.085,.08)]),S=p?[[-.4,.79],[.15,1],[.43,.91],[.49,.52],[.48,0]]:A>.203?[[-.74,.87],[-.08,1],[.57,.86],[.919,.526],[1,0]]:[[-.51,.87],[.41,1],[.86,.59],[.98,0]];A*=a,s*=a;let f;const m=Xt([.77,.82,.888],c*r(.65,1.34));for(const[J,y]of S){const I=E.map(([R,g,x])=>{const T=Wt(R)*g*y*r(.935,1.063),M=Yt(R)*g*y,b=u(A*(T+J*d),e+s*(J+(p?.29:1)*y*(x+d*M)),A*k*M),q=nn([Wt(h+R)*y,J*1.34,Yt(h+R)*y]);return{p:b,norm:q}});if(f)for(let R=0;R<l;R++){const g=(R+1)%l,x=[f[R],f[g],I[g],I[R]],T=o&&(J>.89||J>.53&&r()<.3),M=T?n.moss:n.dark,b=nn(lA(ni(x[1].p,x[0].p),ni(x[3].p,x[0].p))),q=Xt(T?[.83,1.248,.514]:m,r(.846,1.08)),U=x.map(W=>Xt(q,.53+.47*qe(Zi-.149,Zi+.31,W.p[1])));M.face(...x.map(W=>W.p),1,null,x.map(W=>nn(gu(W.norm,b,.586))),U)}f=I}}function PR(n,t,e){for(let i=0;i<158;i++){const A=e(0,nt),s=e()<.33,r=e(.26,1.98)**1.25,o=(s?SA(A):Pe(A))+e(-1.87,1.29),c=o*Wt(A),p=o*Yt(A);if(!(p>25&&Sn(c)<7.7))for(let a=0;a<e(5,12);a++){const l=a===0?r:r*e(.119,.59),h=e(0,nt),u=a?r*e(.48,1.85):0,k=c+u*Wt(h),d=p+u*Yt(h);if(d>24&&Sn(k)<6.3||yr(k,d)<1.066)continue;const E=l*e(.446,1.15),S=on(k,d),f=n.trailScale?.(k,d,l*1.27)??1;Zd(n,k,S-.09*E*f,d,l,E,e,l>.46&&e()<.635,1,!1,f),E>.673&&S+E>.71&&t.solids.push({x:k,z:d,r:l*.83+.25,walkRadius:f*E>.54?l*f*.83+.25:0})}}for(let i=0;i<5100;i++){const A=e(0,nt),s=i%5===0?SA(A)+e(-.46,4.74):Pe(A)+e(-5.61,5.33),r=s*Wt(A),o=s*Yt(A);if(o>21&&Sn(r)<6.34)continue;const c=e(.018,1)**2.5*.21+.038;Zd(n,r,on(r,o),o,c,c*e(.526,.954),e,!1,e(1,2.7))}}function LR(n,t,e){const i=n.grove={solids:[],trees:[]};if(NR(t),PR(t,i,ce(341199)),QR(n,t,e,i),KR(n,t,e,i),t.trailScale){for(const A of i.solids)A.r=A.walkRadius??A.r;i.solids=i.solids.filter(A=>A.r>0)}t.flush()}const{sin:js,cos:Qr,min:BR,abs:Mu,PI:bu}=Math,vR=.82,Do=(n,t,e)=>Lt(n.x+e*js(t),n.z+e*Qr(t),t),HR=[.89,.69,.55];function zo(n,t,e,i,A,s,r,o,c,p=!1){const a=t(e,A,r),l=t(e,s,r),h=t(i,A,r),u=t(i,s,r),k=t(e,A,r-o),d=t(e,s,r-o),E=t(i,A,r-o),S=t(i,s,r-o),f=(i-e)*s,m=J=>Xt(c,J);n.face(a,l,u,h,c,p?[0,A,0,s,f,s,f,A]:null,null,[m(.72),c,c,m(.72)]),n.face(k,E,S,d,m(.56)),n.face(l,d,S,u,m(.78)),n.face(h,E,k,a,m(.51)),n.face(a,k,d,l,m(.85)),n.face(u,S,E,h,m(.68))}function Qd(n,t,e){const{x:i,z:A,hub:s,outer:r,steps:o,rise:c,floors:p,rot:a,H:l,r:h}=t,u=(f,m,J)=>vt(i,A,m,a+f,J),k=s+.015,d=r+.009,E=pA+(p-1)*c,S=t.damage?E+1.49:l+.15;it(n.dark,i,A,[[.23,k+.1],[1.02,k+.1],[1.17,k],[S,k],[S+.06,0]],20,.72);for(let f=0;f<p;f++){const m=pA+c*f,J=(I,R,g,x,T,M)=>it(I,i,t.z,[[g,R],[g+T,R],[g+T,R-x]],56,M),y=t.bays*5;for(let I=0;I<y;I++){const R=nt*I/y,g=nt*(I+1)/y,x=f&&t.damage&&Mu(We(a+R-t.damage.angle))<1.21,T=h-.66,M=f?r:s;if(x)for(let b=0;b<3;b++){const q=R+(g-R)*b/3;zo(n.bark,u,q,q+(g-R)/3-.001,M,T-e(.016,.244),m-e(0,.02),.17,Xt(HR,e(.93,1.63)),!0)}else zo(n.terrace,u,R,g,M,T,m-e(0,.008),.289,e(.76,1.041));if(f&&I%2===0){const b=Lt(i,A,a+R);P(n.bark,b,0,m-.518,(T+M)*.5,.19,.287,T-M+.11,.86),P(n.iron,b,0,m-.53,M+.115,.217,.312,.094,.64)}}if(f){for(let I=0;I<12;I++)zo(n.terrace,u,-rn+2*rn*I/12,-rn+2*rn*(I+1)/12,s,r,m,.26,.91);J(n.dark,d+.03,m-.35,.105,.335,.69),it(n.trim,i,A,[[m-.098,r-.028],[m+.01,r-.034],[m+.016,r+.12]],56,.83)}for(const I of[0,1]){const R=m+(I?.23:.038);it(I?n.brass:n.trim,i,A,[[R,k],[R+.033,k+.107],[R+.108,k+.091],[R+.137,k]],24,.78)}if(f||p>1){for(let I=0;I<30;I++){const R=rn+mr*I/30,g=R+mr/30,x=r+.057,T=I%5===0;at(n.iron,u(R,x,m),u(R,x,m+.985),T?.048:.026,T?.048:.024,vR,4),at(n.bark,u(R,x,m+.994),u(g,x,m+.994),.067,.067,1.09,6),I%5===0&&at(n.brass,u(R,x,m+.82),u(R,x,m+.91),.069,.069,.84,6)}at(n.iron,u(-rn,d,m),u(-rn,d,m+1.036),.056,.056,.83,6)}if(f===p-1){t.damage?(it(n.trim,i,A,[[S-.42,s+.057],[S-.211,s+.2],[S+.1,s+.18],[S+.115,0]],20,.89),it(n.moss,i,A,[[S+.088,s+.15],[S+.17,s+.06],[S+.196,0]],20,.93)):(it(n.dark,i,A,[[l-.08,s],[l-.075,h-.39],[l+.04,h+.04]],48,.86),J(n.trim,h-.91,l-.38,.28,.29,.72));continue}for(let I=0;I<o;I++){const R=rn+mr*I/o,g=R+mr/o,x=m+c*(I+1)/o;zo(n.trim,u,R-.003,g+.002,s-.016,d,x,.337,e(.64,.92)),zo(n.dark,u,R-.005,R+.005,s+.017,d+.01,x+.008,.057,.85),I%12===0&&at(n.dark,u(R,s-.006,x-.863),u(R,r-.47,x-.241),.152,.107,.83,5),I%6===0&&at(n.iron,u(R,r-.06,x-.05),u(R,r-.06,x+.857),.035,.029,.73,5),at(n.brass,u(R,r-.06,x+.842),u(g,r-.06,x+.842+c/o),.046,.046,.86,6)}}}function YR(n,t,e,i){const A=Do(t,t.rot,t.hub+.015),s=i+1.577,r=t.hub<1?.78:1,o=(u,k,d)=>A(u*r,s+k*r,d),c=(u,k,d)=>o(k*Qr(u),k*js(u),d);for(let u=0;u<16;u++){const k=nt*(u+.5)/16,d=k+nt/16;n.iron.tri(o(0,0,.051),c(k,.368,.051),c(d,.368,.051),.9);for(const[E,S,f,m,J,y]of[[n.brass,.287,.305,.049,.073,1.34],[n.brass,.305,.318,.073,.058,.92],[n.copper,.318,.391,.058,.067,.83],[n.brass,.391,.41,.067,.035,1.09],[n.dark,.41,.414,.035,-.129,.82]])E.face(c(k,S,m),c(k,f,J),c(d,f,J),c(d,S,m),y);if(!(u%2)){const E=c(k+bu/16,.357,.064);at(n.brass,E,c(k+bu/16,.357,.091),.022,.004,1.1,5)}}const p=["I","II","III","IV","V","VI"][e],a=(u,k,d,E,S=.013)=>at(n.brass,o(u,k,.068),o(d,E,.068),S,S,1.94,6),l=(u,k)=>a(u-.042,k,u+.042,k,.009);let h=-[...p].reduce((u,k)=>u+(k==="I"?.116:.231),0)*.5;for(const u of p)u==="I"?(h+=.058,a(h,-.133,h,.133,.018),l(h,.133),l(h,-.133),h+=.058):(h+=.1155,a(h-.093,.133,h,-.139,.019),a(h+.096,.133,h,-.139),l(h-.093,.133),l(h+.096,.133),h+=.1155)}function FR(n,t,e,i){const{x:A,z:s,r,bays:o,rot:c,rise:p,outer:a,H:l,damage:h,floors:u}=t,k=pA+e*p,d=k+p-.28,E=(S,f,m)=>vt(A,s,f,S,m);for(let S=0;S<o;S++){const f=c+nt*(S+.5)/o,m=Do(t,f,r-.82),J=p-.38,y=h&&(e===u-1||Mu(We(f-h.angle))<2.33*e/u+.96);if(y&&e<u-1){const I=Do(t,f,r-1.106),R=d-.165;P(n.bark,I,0,k,0,.238,R-k+.13,.236,.98),P(n.trim,I,0,k,0,.342,.231,.364,.633);for(const g of[k+.223,R-.19])P(n.iron,I,0,g,0,.272,.081,.272,.88);for(const g of[-1,1])at(n.bark,I(0,R-.914,0),I(g*.94,R+.136,-.097),.098,.083,.97,4);at(n.bark,I(0,R-1.22,0),I(0,R+.084,-BR(1.72,r-a-1.15)),.137,.12,.96,4),S%2===1&&Zn(n,{x:A,z:s,r:r-1.113},f,R,1.66,.56,-.093,i,!1)}if(y){if(e){const I=r-.66-.143,R=f+nt/o;for(let g=0;g<4;g++){const x=f+nt/o*g/4;at(n.bark,E(x,I,k),E(x,I,k+i(.318,.419)),.033,.023,.77,5)}at(n.bark,E(f,I,k+.347),E(R,I,k+.347),.036,.029,.85,5)}}else{const I=m(0,0,0),R=k+J-.68;if(it(n.trim,I[0],I[2],[[k,.273],[k+.172,.27],[k+.276,.184],[k+.39,.152],[R,.152],[R+.125,.222],[R+.27,.232],[R+.312,.289],[R+.469,.31]],8,i(.69,.85),f,f+nt,!1),P(n.dark,m,0,R+.451,0,.643,.205,.66,.919),r>5.9){let g=E(f,r-.904,d-1.72);for(let x=1;x<=8;x++){const T=x*bu/16,M=E(f,r-.904-(r-a-1.08)*(1-Qr(T)),d-1.72+1.65*js(T));at(n.trim,g,M,.147,.14,.72,6),g=M}}if((S+e)%3===0){const g=m(0,0,-.56);at(n.iron,m(0,k+2.173,-.081),m(0,k+2.309,-.56),.045,.041,.89),cA(n,g[0],k+2.309,g[2],.75,f)}}}if(!h)for(let S=0;S<o;S++){const f=c+nt*(S+.5)/o,m=Lt(A,s,f);P(n.bark,m,0,d-.29,(r+a-.74)*.5,.182,.29,r-a-.72,.84)}}const Nd=[6892839,3360581,9721901,3161426,7168827,4859941].map(Re);function DR(n,t,e,i){for(const s of[-1,1])P(n.bark,t,s*.783,e,0,.082,2.23,.446,.8);P(n.bark,t,0,e,.209,1.52,2.21,.054,.63),P(n.trim,t,0,e+.035,.004,1.78,.133,.548,.63);for(let s=0;s<5;s++){const r=e+.175+s*.494;if(P(n.bark,t,0,r,0,1.52+.14,.066,.491,1.2),s===4)break;let o=-.732;for(;o<.596;){const c=i(.063,.142),p=i(.192,.392),a=i(-.175,-.109),l=Nd[Math.floor(i(0,Nd.length))];i()>.15&&(P(n.iron,t,o+c*.5,r+.065,a+.125,c-.006,p,.261,Xt(l,7.4)),i()<.73&&P(n.brass,t,o+c*.5,r+p*.76,a-.008,c*.94,.022,.016,.74)),o+=c}}}function zR(n,t,e,i,A){if(A>3)return bx(n,t,e,A);if(A===0)return DR(n,t,e,i);if(A===1){const c=t(0,e,0);it(n.dark,c[0],c[2],[[e,.43],[e+.18,.42],[e+.25,.23],[e+.84,.205],[e+.919,.403],[e+1.036,.42],[e+1.037,0]],10,.861);const p=e+1.52;for(let a=0;a<3;a++){const l=h=>t(.49*Qr(h),p+.49*js(h)*Qr(a*1.13),.49*js(h)*js(a*1.13));for(let h=0;h<24;h++)at(a===1?n.copper:n.brass,l(nt*h/24),l(nt*(h+1)/24),.023,.023,1.1,4)}it(n.brass,c[0],c[2],[[p-.149,0],[p-.11,.103],[p,.146],[p+.11,.106],[p+.148,0]],10,.79);return}const s=A===2?.492:.839;for(const c of[-.73,.73])P(n.bark,t,c,e,0,.123,s,.411,.73,.83),P(n.dark,t,c,e,0,.209,.136,.531,.63);P(n.bark,t,0,e+.171,.079,1.56,.119,.091,.84);for(const c of[-1,1])P(n.bark,t,0,e+s,c*.159,1.92,.091,.313,1.09);if(A===2)return;for(let c=0;c<3;c++){const p=e+s+.091+c*.084,a=i(-.12,.04);P(n.bark,t,-.28,p,a,.49,.08,.32,Xt([1.13,.67,.29],i(.87,1.74))),P(n.trim,t,-.28,p+.016,a-.009,.45,.049,.312,.81)}const r=t(.51,0,0),o=e+s+.093;it(n.copper,r[0],r[2],[[o,.071],[o+.041,.139],[o+.211,.162],[o+.322,.081],[o+.385,.073],[o+.414,.096],[o+.42,.061],[o+.36,.061]],14,.93)}const Pd=[5338677,8558645,4346664,7426594].map(Re);function Ld(n,t,e,i,A){for(let s=0;s<8;s++){const r=2.4*s,o=i(.48,1.16)*A,c=A*i(.47,.96),p=js(r),a=Qr(r),l=(u,k)=>t(p*u*c+k*a,e+o*u*(1.98-1.39*u),a*u*c-k*p),h=Xt(Pd[s%3],i(.88,1.68));for(let u=0;u<7;u++){const k=(u+.75)/8,d=l(k,0),E=l(k+.12,0),S=(1-k*k)*.176*A;for(const f of[-1,1]){const m=l(k+.24,f*S),J=l(k+.095,f*S*.68);n.foliage.face(d,J,m,E,Xt(h,.57+k*.78),[0,0,.33,.63,.5,1,1,.11])}}}}function XR(n,t,e,i){const{x:A,z:s,bays:r,rot:o,r:c,outer:p,damage:a}=t,l=pA+t.rise*e,h=c-.79-p;for(let u=1;u<r;u++){const k=o+nt*u/r,d=a&&Mu(We(k-a.angle))<2.29,E=u%3===0&&h>2.57&&(!a||!d);if(E){const y=(t.id+e+Math.floor(u/3))%8,I=t.id===13&&e===1?y%4:y,R=Do(t,k,c-1.347);zR(n,R,l,i,I),t.props.push({floor:e,angle:k,inner:c-2.02,width:1.24})}if(!d&&i()>.24)continue;const S=k+(i()<.5?-1:1)*.235*nt/r,f=c-(h>2.86?1.46:1.14),m=Do(t,S,f);if(!E&&((!a||e===0||e<t.floors-2)&&Zn(n,{x:A,z:s,r:c-.863},S,l+t.rise-.322,i(1.066,t.rise-.64),i(.58,1.08),h<2.22?-.071:-.27,i,!1),Ld(n,m,l,i,i(.63,h<2.22?.84:1.17)),d))for(let y=0;y<3;y++){const I=m(i(-.91,.93),0,i(-.31,.19));Ld(n,Lt(I[0],I[2],k+y*1.25),l,i,i(.4,.82))}const J=d?31:7;for(let y=0;y<J;y++){const I=d&&h>2.85?.94:.51,R=i(.064,.53)*I,g=R*i(.25,.87),x=i(-1.05,1.05),T=i(-.66,.45)*I,M=m(x,0,T),b=Math.abs(Math.hypot(M[0]-A,M[2]-s)-(p+t.radius)*.5),q=Lt(M[0],M[2],k+i(-2,2)),U=d&&y<5?I*.27:0;Qe(y%4?n.dark:n.moss,q,0,l-.032,0,R,b<.72?Math.min(.137,g+U):g+U,R*i(.63,1.7),i(.56,1.09),i,.32)}for(let y=0;y<31;y++){const I=i(-1.5,1.5),R=i(-Math.min(2.83,h-.42),.37),g=m(I,0,R),x=Lt(g[0],g[2],i(0,nt)),T=i(.021,.065),M=l+.01,b=Xt(Pd[y%4],i(.64,1.36));n.foliage.face(x(0,M,-T*1.53),x(-T,M+.012,.04),x(0,M+.034,T*1.86),x(T,M+.018,0),b,[0,0,.33,.51,.5,.82,1,0])}}}function _R(n,t){const e=ce(67321+t.id*71);t.props=[],t.damage&&Qd(n,t,e),n.flush();const i=n.trim.parent,A=i.children.length;t.damage||Qd(n,t,e);for(let s=0;s<t.floors;s++)(!t.damage||s<t.floors-1)&&YR(n,t,s,pA+s*t.rise),FR(n,t,s,e),XR(n,t,s,e);n.flush(),t.furnishings=i.children.slice(A);for(const s of t.furnishings)s.userData.interiorDetail=!0}const{sin:$R,cos:t2,abs:Bd,ceil:vd,hypot:Xo,atan2:Hd}=Math;function Rl(n,t,e,i,A){const[s,,r]=t;Zn(n,{x:0,z:0,r:Xo(s,r)},Hd(s,r),t[1],e,i,.055,A,!0)}function e2(n,t,e){const{a:i,points:A,end:s}=t,r=Lt(0,0,i),o=p=>-1.03-1.27*(1-Bd(p-148)/19);function c(p,a){const[l,,h]=p,[u,,k]=a,d=Xo(l-u,h-k),E=o(Xo(l,h)),S=o(Xo(u,k));n.dark.face([l,E,h],[u,S,k],a,p,.65);const f=vd(d/.63);for(let m=0;m<f;m++){const J=(m+.5)/f,y=E+(S-E)*J,I=l+(u-l)*J,R=h+(k-h)*J,g=Lt(I,R,Hd(h-k,u-l)),x=4;for(let T=0;T<x;T++){const M=d/f*e(.94,1.33),b=e(.67,1.19)*(-y/x),q=y*(1-T/x);Qe(T===3&&e()<.34?n.moss:n.dark,g,0,q,-.067,M,b,.77,e(.59,1.04),e,.373)}if(e()<.26&&Xo(I,R)>149.5){Rl(n,[I,-.16,R],e(2.6,11.4),e(.47,1.36),e);let M=g(0,-1.04,0);for(let b=1;b<=7;b++){const q=g(.28*$R(1.3*b),-1.04-b*.81,.45+.38*t2(.92*b));at(n.bark,M,q,.034*(8-b),.034*(7.1-b),.711,6),M=q}}}}for(let p=1;p<A.length;p++){const[a,l,h]=A[p-1],[u,k,d]=A[p],E=r(l,0,a),S=r(h,0,a),f=r(k,0,u),m=r(d,0,u),J=Math.max(1,vd((u-a)/1.44));for(let y=0;y<J;y++){const I=M=>{const b=a+(u-a)*M;return[r(l+(k-l)*M,0,b),r(h+(d-h)*M,0,b)]},[R,g]=I(y/J),[x,T]=I((y+1)/J);n.terrace.face(R,x,T,g,e(.603,.845),[l,a,k,u,d,u,h,a])}n.dark.face(r(l,o(a),a),r(h,o(a),a),r(d,o(u),u),r(k,o(u),u),.59),c(E,f),c(m,S),p===A.length-1&&c(f,m)}for(const p of[-1,1]){at(n.dark,r(p*1.22,-16.35,138.1),r(p*1.15,-1.45,s-3.37),1.64,.877,.86,9),at(n.brass,r(p*1.36,-14.37,138.52),r(p*1.12,-1.54,s-3.362),.258,.178,1.08,7);for(let a=0;a<6;a++){const l=141+a*.825;if(a>2&&p===1)break;P(n.dark,r,p*2.28,-.3,l,.487,.661,.85,.843),Qe(n.trim,r,p*2.28,.321,l,.541,e(.12,.67),.83,.845,e,.271)}}for(let p=0;p<530;p++){const a=e(144,s-1),[l,h]=Jo(t,a),u=e(l+.24,h-.24),k=Bd(u)>2.04&&a>148,d=k?e(.106,.875):e(.028,.135),[E,,S]=r(u,0,a),f=Lt(E,S,e(0,nt));Qe(k&&p%4===1?n.moss:p%4?n.dark:n.trim,f,0,-d*.16,0,d,d*e(.333,k?.971:.438),d*e(.636,1.425),e(.421,.961),e,.259)}for(let p=0;p<32;p++){const a=e(143,s-3.67);let l=e(-2,2);for(let h=0;h<11;h++){const u=a+h*.199,[k,d]=Jo(t,u),E=.023*(1.04-h/12),S=l+e(-.233,.233);if(S<k+.38||S>d-.38)break;n.linen.face(r(l-E,.008,u),r(l+E,.008,u),r(S+E,.008,u+.199),r(S-E,.008,u+.199),[.051,.044,.026]),l=S}}}const{sin:qu,cos:Vu}=Math;function Tl(n,t,e,i,A,s,r){const o=i*3.55,[c,,p]=t(o,0,e);r.push({x:c,z:p,r:1.28});const a=A?6.84:2.71;for(let l=0;l<Math.ceil(a/.482);l++){const h=l===0?2.11:l<3?1.781:1.45;for(const u of[-1,1]){const k=l*.482;Qe(l%6===1?n.trim:n.dark,t,o+u*h*.242,k-.036,e,h*.504,.532,1.791,s(.61,.98),s,.091)}}for(const l of[-1,1]){const h=t(o+l*.467,0,e+.89);it(n.trim,h[0],h[2],[[0,.31],[.74,.272],[.88,.184],[a,.182],[a+.14,.243],[a+.247,.285]],9,.77),it(n.gold,h[0],h[2],[[.78,.287],[.85,.279],[.874,.21]],12,.88)}if(A){P(n.trim,t,o,a+.06,e,1.95,.437,2.27,.792),P(n.gold,t,o,a+.34,e,1.984,.095,2.31,.82);const l=i===1?4:7;for(let h=0;h<l;h++){const u=h*.133+.066,k=(E,S,f)=>t(i*((3.55+S)*Vu(u)-E*qu(u)),a+.51+(3.55+S)*qu(u)+E*Vu(u),e+f),d=(E,S,f)=>k(E,S,-i*f);Qe(h%3?n.trim:n.dark,d,0,-.731,0,.511,1.43,1.741,s(.65,1),s,h===l-1?.32:.089)}Rl(n,t(o,a+.35,e+1.16),s(4.3,6.77),2.04,s)}else{for(let l=0;l<8;l++)Qe(l%4?n.dark:n.moss,t,o+s(-.47,.47),a+.058,e+s(-.57,.57),.76,s(.35,1.047),.69,.711,s,.32);Rl(n,t(o,a+.41,e+.95),2.4,1.47,s)}}function Cu(n,t,e,i,A,s,r){const o=Lt(0,0,t),c=-8.81;at(n.dark,o(0,-20.14,137),o(0,c-1,e),1.89,1.321,.654,9),at(n.trim,o(.08,-4.56,139),o(.08,c-.315,e),1.246,.93,.721,9);const[p,,a]=o(0,0,e);it(n.dark,p,a,[[c-6.42,0],[c-5.86,1.3],[c-2.46,1.88],[c,2.11],[c+.34,2.84],[c+.67,2.69],[c+.71,0]],12,.763),it(n.gold,p,a,[[c-2.77,1.916],[c-2.48,1.962]],12,.66);for(let l=0;l<i;l++){const h=t+s*(l+.5)*.018,u=c-A*(l/i)**2,k=Lt(qu(h)*e,Vu(h)*e,h);Qe(l%5?n.dark:n.trim,k,0,u-1.56,0,.0195*e,1.956,2.27,r(.58,.85),r,l===i-1?.34:.093),l%3===1&&(at(n.brass,k(0,u,0),k(0,u-.27,r(1.411,3.147)),.14,.07,.99),l+3<i&&at(n.dark,k(0,u-.81,0),k(0,u-8.91,139-e),.659,.87,.69,7)),l%2===0&&Rl(n,k(0,u+.21,1.12),r(2.84,10.54),1.432,r)}}function n2(n,t){const e=ce(474703);n.streetObjects=[];for(const[i,A]of Xa.entries()){const s=Lt(0,0,A.a);e2(t,A,e),i===0&&(Tl(t,s,151.7,-1,!0,e,n.streetObjects),Tl(t,s,151.7,1,!0,e,n.streetObjects),Tl(t,s,157.8,-1,!1,e,n.streetObjects)),i===2&&Tl(t,s,153.25,-1,!1,e,n.streetObjects),i!==1&&Cu(t,A.a,A.end-4.5,i?5:9,1.63,i?-1:1,e),t.flush()}Cu(t,.419,161.33,6,2.04,-1,e),Cu(t,.946,154.74,4,.65,1,e)}const{sin:jn,cos:Xn,PI:JA,abs:Yd}=Math,i2=(n,t=0)=>Lt(jn(n)*t,Xn(n)*t,n),Nr=Ii(0,oe.r),ui=Lt(Nr[0],Nr[2],oe.a);function A2(n,t){const[e,,i]=Nr;function A(c,p,a,l,h=1,u=192){it(c,e,i,[[l,p],[l,p-a]],u,h)}A(n.dark,26.49,26.49,-.024,.424);for(let c=0;c<12;c++){const p=26.45-2.215*c,a=Math.max(7,Math.round(p*2.26));for(let l=0;l<a;l++){const h=(l+c*.437)*nt/a,u=t(-.007,.004);it(c<4&&l%17===0?n.moss:n.relic,e,i,[[u,p],[u,Math.max(0,p-2.176)]],4,t(.513,1.074),h,h+nt/a-.026/p)}}for(const[c,p]of[[26.56,.53],[23.17,.64],[21.35,2.323],[18.02,1.151],[13.36,.541],[4.45,.84],[2.03,.61]])A(n.enamel,c,p,.013,.604),A(n.gold,c,.097,.019,1.31),A(n.gold,c-p+.063,.076,.018,1.234);for(const c of[26.18,22.88,21.07,19.33,17.2,13.04,4.028,1.729])A(n.aether,c,.041,.021,.93);const s=(c,p,a)=>ui(p*jn(c),a,p*Xn(c)),r=(c,p,a,l,h,u,k,d,E=1)=>{const S=Math.atan2(h-a,u-l),f=Xn(S)*k*.5,m=-jn(S)*k*.5;c.face(p(a-f,d,l-m),p(h-f,d,u-m),p(h+f,d,u+m),p(a+f,d,l+m),E)},o=(c,p,a,l,h,u,k,d=1)=>c.face(p(a-h,k,l),p(a,k,l+u),p(a+h,k,l),p(a,k,l-u),d);for(let c=0;c<12;c++){const p=c*nt/12,a=le(ui,0,0,p),l=c%3===0,h=l?16.8:12.63;for(const k of[-1,1]){const d=(m,J=0)=>k*(1.891*jn(JA*m)**.87*(.59+.551*m)+J),E=m=>3.975+m*(h-3.975);for(let m=0;m<28;m++){const J=m/28,y=(m+1)/28;n.enamel.face(a(0,.024,E(J)),a(d(J),.024,E(J)),a(d(y),.024,E(y)),a(0,.024,E(y)),k<0?.232:.94),r(n.gold,a,d(J),E(J),d(y),E(y),.114,.031,1.39),r(n.aether,a,d(J)*.826,E(J),d(y)*.826,E(y),.034,.033)}const S=m=>{const J=.28+m*1.71*JA,y=.833*(1-m)+.081;return[k*(1.963-y*Xn(J)),10.19+y*jn(J)]};for(let m=0;m<20;m++)r(n.gold,a,...S(m/20),...S((m+1)/20),.07,.034,1.18);const f=l?7.98:7.19;n.gold.tri(a(0,.036,4.19),a(k*.826,.036,f),a(0,.036,h-.292),k>0?1.67:.691)}o(n.enamel,a,0,7.823,.474,1.773,.039,1.66),o(n.aether,a,0,7.823,.257,1.209,.042);const u=le(ui,0,0,p+JA/12);o(n.gold,u,0,14.84,1.308,1.927,.028),o(n.enamel,u,0,14.84,.991,1.645,.032),o(n.aether,u,0,14.84,.333,1.076,.036);for(let k=0;k<4;k++){const d=p+nt*k/48,E=le(ui,0,0,d),S=k%2?.71:1;r(n.gold,E,-1.176,20.016,0,20.93,.079,.032),r(n.gold,E,0,20.93,1.176,20.016,.079,.032),r(n.gold,E,-1.176,20.016,0,19.34,.079,.032),r(n.gold,E,0,19.34,1.176,20.016,.079,.032),o(n.aether,E,0,20.064,.27*S,.534*S,.035),o(n.gold,E,0,22.03,.26*S,.411*S,.028),o(n.gold,E,0,18.48,.193,.347,.024);for(let f=0;f<5;f++){const m=d+nt*(f+.5)/240,J=le(ui,0,0,m);r(n.gold,J,0,17.41,0,17.41+(f===2?.396:.225),.056,.027,1.23)}}}for(let c=0;c<24;c++){const p=le(ui,0,0,nt*c/24);o(n.gold,p,0,2.68,.27,.861,.029,1.42),o(n.aether,p,0,2.68,.084,.563,.033)}A(n.gold,1.471,1.471,.034,1.37,96),A(n.enamel,1.17,1.17,.037,.636,96);for(let c=0;c<8;c++){const p=c*nt/8,a=c%2?.621:1.18;n.aether.tri(s(p-.43,.227,.043),s(p,a,.043),s(p+.43,.227,.043),1)}A(n.aether,.25,.25,.045,1,40);for(let c=0;c<96;c++){const p=oe.a+c*nt/96;it(n.trim,e,i,[[.014,25.899],[.014,23.204]],2,t(.653,1.019),p,p+nt/96-.0011),c%4===0&&o(n.gold,le(ui,0,0,c*nt/96),0,24.585,.518,1.145,.023)}}function s2(n,t){const[e,,i]=Nr,A=[[-15.44,.01],[-14.25,3.91],[-11.26,6.73],[-9,12],[-7.61,16.72],[-6.34,19.84],[-4.81,22.45],[-3.41,24.85],[-3.07,25.91],[-2.69,26.24],[-1.23,26.61],[-.41,26.81],[-.19,27],[0,27],[0,26.16]];it(n.dark,e,i,A,144,.688);for(let s=0;s<24;s++){const r=le(ui,0,0,nt*s/24),o=r(0,0,24.472);it(n.trim,o[0],o[2],[[-8.4,.086],[-5.62,.638],[-5.04,1.071],[-4.51,.86],[-3.28,1.519],[-2.71,1.343]],8,t(.482,.81));let c;for(const[p,a]of A.slice(1,10)){const l=r(0,p-.334,a+.066);c&&at(n.trim,c,l,.447,.471,.735,8),c=l}for(let p=0;p<3;p++){const a=le(r,(p-1)*2.132,26.01);Qe(p===1?n.trim:n.dark,a,0,-2.77,0,2.252,t(2.3,2.643),1.374,t(.493,.916),t,.118)}s%3!==0&&Vs(n,r,0,-.56,26.838,t(3.57,10.35),t(1.84,4.26),t)}for(const[s,r]of[[-9.46,11.77],[-3.45,25.34],[-.68,26.95]])it(n.trim,e,i,[[s-.28,r-.58],[s,r+.28],[s+.29,r+.28],[s+.52,r-.13]],112,.646);A2({...n,enamel:n.relic,gold:n.brass,aether:n.gold},t);for(let s=0;s<44;s++){const r=le(ui,0,0,t(0,nt)),o=t(9,26),c=t(.024,.145);let p=t(-1,1);for(let h=0;h<16;h++){const u=o-.418*h,k=c*(1-h/16),d=p+t(-.264,.264);n.linen.face(r(p-k,.062,u),r(p+k,.062,u),r(d+k,.062,u-.435),r(d-k,.062,u-.435),[.044,.039,.027]),p=d}const a=s*nt/44;if(Xn(a)<-.85)continue;const l=le(ui,0,0,a);for(let h=0;h<21;h++){const u=t(22.62,26.67),k=t(.131,.785)*(Math.abs(jn(a))<.091?.274:1);Qe(h%3?n.dark:n.moss,l,t(-1.42,1.42),-.073,u,k,k*t(.34,.89),k*.834,.633,t,.323)}}}function r2(n,t){const e=le(ui,0,0,t),i=le(e,0,24.68),[A,,s]=i(0,0,0),r=Yd(Xn(t))<.32?5.64:4.21;it(n.trim,A,s,[[0,1.274],[.274,1.263],[.332,1.061],[.627,1.086],[.72,.79],[1.165,.622],[1.417,.526],[1.84,.494],[2.12,.729],[2.243,.866],[2.391,.881],[2.492,0]],12,.904),it(n.enamel,A,s,[[.683,.898],[1.179,.693],[1.566,.592],[1.956,.641]],12,1.376);for(const[p,a]of[[.3,1.168],[.66,.941],[1.41,.634],[1.941,.723],[2.196,.906]])it(n.gold,A,s,[[p,a-.095],[p+.071,a],[p+.141,a],[p+.175,a-.147]],24,1.213);for(let p=0;p<8;p++){const a=le(i,0,0,nt*p/8);at(n.gold,a(0,.722,.856),a(0,1.57,.584),.049,.042,1.138),at(n.gold,a(0,1.57,.584),a(0,2.237,.877),.042,.067,1.256),at(n.gold,a(0,2.29,.824),a(0,2.864,.693),.112,.005,1.296)}const o=(p,a,l)=>i(a*jn(p*JA/3),l,a*Xn(p*JA/3));for(let p=0;p<6;p++){const a=o(p,.564,r+.297),l=o(p+1,.564,r+.297),h=o(p,.453,r-.354),u=o(p+1,.453,r-.354);n.prism.tri(a,l,i(0,r+1.916,0),p%2?.726:1.154),n.prism.face(h,u,l,a,p%3?.34:.983),n.prism.tri(u,h,i(0,r-1.244,0),p%2?.526:.92)}const c=(p,a,l,h)=>{const u=k=>{const d=p*jn(k),E=p*Xn(k)*Xn(a);return i(d*Xn(l)+E*jn(l),r+p*Xn(k)*jn(a),E*Xn(l)-d*jn(l))};for(let k=0;k<68;k++){const d=u(k*nt/68);at(n.gold,d,u((k+1)*nt/68),h,h,1.646,6),k%17===0&&it(n.aether,d[0],d[2],[[d[1]-.137,0],[d[1],.124],[d[1]+.137,0]],8,1.37)}};c(1.225,1.16,.333,.063),c(1.39,-.47,1.61,.043),c(1.09,.034,.16,.033);for(const p of[-1,1]){const a=l=>i(p*(.662+1.098*jn(l*JA*.939)),2.34+l*(r-.194),-.021+jn(JA*l)*.17);for(let l=0;l<26;l++)at(n.gold,a(l/26),a((l+1)/26),.184-l*.00692,.184-(l+1)*.00692,1.14,7)}}function o2(n,t){const e=i2(oe.a);for(const s of[-1,1]){const r=le(e,s*4.31,110.73),o=le(e,s*4.31,98.879,-JA/2);qs(n,r,-27.264,8.245,1.232,t),bs(n,o,-19.02,11.851,14.211,1.36,1.97,t,[1,1],24);for(const c of[-1,1]){const p=c*11.851;for(let a=0;a<12;a++){const l=(a+.5)/12,h=p*(1-l),u=14.449,k=-19.02+Math.sqrt(Math.max(0,u*u-(Yd(h)+u-11.851)**2)),d=c<0?-.89-2.389*(1-l):-1.608-4.635*(1-l);d>k&&P(n.dark,o,h,k,0,1.011,d-k,1.61,.679)}}for(const c of[-1,1]){const p=le(o,c*8.97,1.003*s);No(n,p,-7.47,2.346,c===s),Vs(n,p,0,-4.26,.211,t(4.59,9.89),2.55,t)}for(let c=0;c<5;c++){const p=89+c*2.28;at(n.trim,e(s*4.323,-5.24,p),e(s*2.892,-.464+Zp(p)-85,p),.393,.418,.664,7)}at(n.dark,e(s*4.31,-18.99,110.7),e(s*8.85,-3.92,117.4),1.049,.77,.75,9),at(n.trim,e(s*4.31,-19.3,110.7),e(s*3.76,-5.13,119.83),1.052,.933,.769,8),Vs(n,r,0,-4.21,1.31,11.46,2.41,t)}const i=le(e,0,110.73);bs(n,i,-19.02,4.31,6.41,.957,1.993,t),No(n,le(i,0,.433),-15.218,1.666);for(const s of[-1,1])at(n.trim,i(s*4.31,-18.822,0),i(0,-7.631,1.162),.631,1.122,.714,8);P(n.dark,e,0,-6.731,93.28,6.92,2.483,13.7,.718);const A=(s,r,o)=>e(s,r+Zp(o)-85,o);for(let s=0;s<38;s++){const r=80+(s+.5)*.5;P(n.dark,A,0,-3.61,r,6.611,3.281,.515,.81),P(n.terrace,A,0,-.376,r,7.2,.378,.497,t(.78,.956));for(const o of[-1,1])if(P(n.dark,A,o*3.278,-1.05,r,.461,1.187,.516,1.45),P(n.trim,A,o*3.302,1.036,r,.147,.109,.516,1.29),P(n.trim,A,o*2.811,.008,r,.082,.007,.498,1.08),s%4===0&&P(n.trim,A,o*3.302,0,r,.217,1.128,.211,1.12,.67),s%4===0){const c=(p,a)=>A(o*(3.332+jn(p*JA/2)*.158),a,r+p);at(n.brass,c(0,.865),c(1,.194),.048,.048,1.204,6),at(n.brass,c(1,.194),c(2,.865),.048,.048,1.204,6)}}}function a2(n,t){const i=new fe,A=ce(56531),s=[];for(let c=0;c<94;c++){const p=_a[c%_a.length],a=A(23.263,25.94),l=p+A(-.057,.057);s.push(...ui(a*jn(l),A(0,1),a*Xn(l)))}i.setAttribute("position",new $t(s,3)),i.computeBoundingSphere(),i.boundingSphere.radius+=10;const r=new Ue({uniforms:{seconds:n.time},blending:$A,depthWrite:!1,transparent:!0,vertexShader:`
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
    }`}),o=new lo(i,r);o.name="Pollen of the astrolabe",o.userData.noBake=!0,t.add(o)}function l2(n,t){const e=(s,r)=>{t.flush();const o=new hn;o.name=s,o.position.y=r;for(const c of Object.values(t))c.parent&&(c.parent=o);return n.scene.add(o),o};e("Lost market • fracture line",ms.y),n2(n,t),e("Flying buttresses and the ribbed approach",oe.y);const i=ce(871233);o2(t,i);const A=e("Stone astrolabe and fractured courses",oe.y);A.scale.setScalar(oe.scale),A.position.set(Nr[0]*(1-oe.scale),oe.y,Nr[2]*(1-oe.scale)),s2(t,i);for(const s of _a)r2({...t,enamel:t.dark,gold:t.brass},s);t.flush(),a2(n,A)}const c2=[[16,69.1,10,25,1],[42,61.8,9.2,28.1,2],[62.5,73.2,7.5,16.9,0],[87,65,10.7,23.4,0],[112,70.5,8,20,1],[138.3,61,10,27.7,2],[164,71.5,8.1,20,0],[191,65.5,11.2,26.8,1],[217,71,7.4,18.4,2],[243,64.8,10.5,26.3,0],[268.5,70,9.4,20.4,1],[291.5,61.8,9.7,26,2],[314,72,8.6,21.8,0],[344.2,66.1,9.1,28.2,1],...PS],p2=[3621450,2108209,3425613,2108726,2505279,3422510].map(Re),u2=[8409641,1194567,5780527,1722174,4207903].map(Re);function _o(n,t,e,i,A,s){const r=(i*i-1)*.5,o=1+r,c=Math.acos(r/o),p=[[n-A,t]];for(let a=0;a<=2*s;a++){const l=a<=s?a/s:(2*s-a)/s;p.push([n+(a<=s?-1:1)*A*(o*Yt(l*c)-r),e+A*o*Wt(l*c)])}return p.push([n+A,t]),p}function $o(n,t,e,i,A,s,r,o,c=0){let p;for(const[a,l,h]of o){const k=_o(c,e,i,s,A+a,r).map(([d,E])=>t(d,E,l));if(p)for(let d=1;d<k.length;d++)n.face(p[d-1],p[d],k[d],k[d-1],h);p=k}}function Uu(n,t,e,i,A,s,r,o,c=1){const[p,a]=o[0],l=A/2,h=(u,k,d,E,S,f,m=1,J=1)=>{if(k-u<1e-5||S<=d&&f<=E)return;const y=e(u),I=e(k);n.face(t(u,d,0),t(k,E,0),t(k,f,0),t(u,S,0),1,[i+u,d,i+k,E,i+k,f,i+u,S],[y,I,I,y],[m*c,m*c,J*c,J*c])};for(let u=0;u<2;u++){const k=Vn(-l,p,u*.5),d=Vn(-l,p,(u+1)*.5);h(k,d,s,s,r,r,.91,.88),h(-d,-k,s,s,r,r,.91,.88);const E=Vn(p,-p,u*.5),S=Vn(p,-p,(u+1)*.5);h(E,S,s,s,a,a,.93,.513)}for(let u=2;u<o.length-1;u++){const[k,d]=o[u-1],[E,S]=o[u];h(k,E,d,S,r,r,.99,.71)}}function XA(n,t,e,i,A,s,r,o,c=1){const p=o*.5/aA(s-i,A-e),a=(i-s)*p,l=(A-e)*p;n.face(t(e-a,i-l,r),t(A-a,s-l,r),t(A+a,s+l,r),t(e+a,i+l,r),c)}function h2(n,t,e,i,A,s,r,o){const c=(a,l,h)=>t(e+Yt(a)*l,i+Wt(a)*l,h),p=[[A*.71,s-.035],[A*.75,s+.012],[A*.82,r],[A,r],[A*1.07,s-.025]];for(let a=0;a<o;a++){const l=a*nt/o,h=(a+1)*nt/o;for(let u=1;u<p.length;u++){const[k,d]=p[u-1],[E,S]=p[u];n.trim.face(c(l,k,d),c(l,E,S),c(h,E,S),c(h,k,d),.91)}a%2===0&&n.glass.tri(t(e,i,s-.049),c(l,.73*A,s-.049),c(h,.73*A,s-.049),u2[a%5])}for(let a=0;a<3;a++){const l=a*nt/6,h=Yt(l)*A*.76,u=Wt(l)*A*.76;XA(n.brass,t,e-h,i-u,e+h,i+u,s,.017)}}function S2(n,t,e,i,A,s,r,o,c,p,a){const l=i/2,h=[1,1,1],u=n.glass,k=_o(0,A,s,r,l+.03,o);for(let E=2;E<k.length-1;E++){const[S,f]=k[E-1],[m,J]=k[E];u.face(t(S,A,-.473),t(m,A,-.473),t(m,J,-.473),t(S,f,-.473),h,[a+S/i,0,a+m/i,0,a+m/i,(J-A)/i,a+S/i,(f-A)/i])}if(!(s-A<1.5))for(let E=A+.89;E<s+.15;E+=.86)XA(n.iron,t,-l,E,l,E,-.39,.038,.72);if(!c){if(XA(n.iron,t,0,A,0,s+l*r,-.389,.042,.87),p)for(let E of[-1,1])XA(n.iron,t,E*l*.51,A,E*l*.51,s+l*.94,-.39,.023,.85);return}for(const E of[-1,1]){const S=E*.5*l;$o(n.trim,t,A,s,l*.424,1.39,p?5:3,[[0,-.409,.51],[.026,-.248,.75],[.058,-.215,.95],[.072,-.38,.68]],S),XA(n.iron,t,S,A,S,s+.571*l,-.39,.028,.77)}P(n.trim,e,0,A,-.289,.11,s-A+.166,.229,.85),p&&h2(n,t,0,s+.976*l,.269*l,-.37,-.24,12)}function Fd(n,t,e,i,A){const{x:s,z:r,r:o,hero:c,satellite:p}=t,{a,step:l,slot:h,base:u,top:k,door:d}=e,E=i==="gallery",S=(i==="hall"||i==="library")&&!d,f=d?dn(l*.673,2.47):E?dn(1.25,l*.34):S?dn(2.04,l*.47):dn(1.1,l*.259),m=f*.5,J=d?1.22:E?1.29:1.48,y=d?u+.02:u+(E?.294:S?.347:.395),I=E?.179:d?.36:.248,R=GA(y+(d?1.84:.5),k-(E?.47:.85)-(m+I)*J),g=c||S&&!p,x=g?6:4,T=(Q,w,L)=>vt(s,r,o+L,a+Q/o,w),M=Q=>[Wt(a+Q/o),0,Yt(a+Q/o)],b=Lt(s+o*Wt(a),r+o*Yt(a),a);Uu(n.shell,T,M,h*l,l,u,k,_o(0,y,R,J,m+I,x),t.color);const q=g||d?[[0,-.52,.29],[.032,-.37,.47],[.046,-.23,.64],[.07,-.16,.72],[.07,-.026,.73],[I*.53,.066,.9],[I*.55,.139,1.03],[I*.82,.139,1.07],[I,.084,.93],[I,0,.82]]:[[0,-.51,.29],[.062,-.09,.71],[.09,.105,.96],[I,.105,1.02],[I,0,.82]];if($o(n.trim,T,y,R,m,J,x,q),d||c||E&&t.id%3===1){const Q=g||d?.145:.113;$o(n.gold,T,y,R,m,J,x,[[I*.56,Q,.912],[I*.648,Q+.026,1.144],[I*.812,Q,1.146]]);for(const w of[-1,1]){const L=w*(m+I*.691);P(n.gold,b,L,R-.092,.151,.281,.139,.232,1.221)}}const U=.24+(.5*f+I)**2/(2*o);if(P(n.trim,b,0,y-.107,-U*.48,f+I*2+.16,.145,U+.47,.92),d){const Q=4*oA;for(let w=0;w<Q;w++){const L=w/Q,D=1.988-L*1.67;P(n.terrace,b,0,.728*L,(D-.486)/2,f+1.19-.89*L,.728/Q+.004,D+.486,.971)}for(const w of[-1,1]){const L=w*(m+.357);P(n.trim,b,L,.26,.09,.41,.65,.78,.83),P(n.trim,b,L,.9,.092,.301,R-.91,.55,1),P(n.trim,b,L,R-.22,.114,.445,.245,.74,.85)}}else if(g){P(n.trim,b,0,y-.237,.03,f+.41,.145,.303,.82,1.14,.053,1.29),P(n.trim,b,0,R+(m+I*.48)*J,.16,.248,.38,.254,1.051,1.56,.033,1.26);for(const Q of[-1,1])P(n.trim,b,Q*(m+.132),R-.085,.062,.274,.132,.279,.96)}const W=t.damage&&!d&&(h===0||Wt(h*14.743+u*2.731+s*.99)<-.124),O=2*((h+Math.floor(u+Math.abs(t.x)))%5);if(!W&&!d){S2(n,T,b,f,y,R,J,x,S,g,O);const Q=Math.round((u-.68)/t.rise);t.panes[Q*t.bays+h]=[f,y-.738-Q*t.rise,R-y,O+J*.5]}{const Q=(tt,At,ft)=>vt(s,r,o-.756-ft,a-tt/o,At),w=tt=>[-Wt(a-tt/o),0,-Yt(a-tt/o)],L=I*.72;Uu(n.dark,Q,w,h*l,l,u,k,_o(0,y,R,J,m+L,x),.794),$o(n.trim,Q,y,R,m,J,x,[[0,-.298,.52],[.032,-.17,.76],[.065,.04,.88],[L,.052,.86],[L,0,.72]]);const D=Lt(s+(o-.755)*Wt(a),r+(o-.755)*Yt(a),a+Math.PI);if(P(n.trim,D,0,y-.096,.001,f+L*2+.123,.128,.842,.716),W){const tt=Wt(h+u),At=(dt,rt,v)=>{const z=[dt,rt,v],ut=z.map(([bt,F])=>T(bt,F,-.476));n.glass.tri(...ut,1,null,null,z.flatMap(([bt,F])=>[O+bt/f,(F-y)/f]))};for(const dt of[-1,1]){const rt=m*dt,v=6;for(let z=0;z<v;z++){const ut=Vn(y,R,z/v),bt=Vn(y,R,(z+1)/v),F=.91+.074*Wt(dt*3.87+z*2.1+u);z!==3&&At([rt,ut],[rt,bt],[rt*(z===0?.56:F),Vn(ut,bt,.47+.38*Yt(z+u))])}At([rt*.42,y],[rt,y],[rt*.764,y+.227+.123*tt]),XA(n.iron,T,rt,y+.224,rt*(.67+dt*.133*tt),y+.138,-.46,.033,.76)}const ft=R+m*J;At([0,ft],[.34*m,ft-.61*m],[tt*m*.108,ft-.48*m]),XA(n.iron,T,0,ft,.037*tt,ft-m*.41,-.47,.03,.88),XA(n.iron,T,.037*tt,ft-m*.41,-.154*tt,ft-m*.68,-.47,.022,.8)}}if(d)for(const Q of[-1,1]){const w=(At,ft,dt)=>b(Q*(m+.037+At+.21*dt),ft,dt);for(let At=0;At<7;At++)P(n.bark,w,0,y,.113+At*.146,.088,2.34-.024*At,.143,.84+.09*Wt(At));for(let At=0;At<3;At++)P(n.iron,w,-.057,y+.16+At*.87,.545,.041,.107,1.053);const L=Q*(m+.397),D=y+2.723;P(n.iron,b,L,D,.38,.138,.365,.144),at(n.iron,b(L,D+.114,.319),b(L,D+.494,.981),.045,.036,1,6),at(n.brass,b(L,D+.38,.365),b(L,D+.452,1.088),.031,.028,.94,5);const tt=b(L,D+.438,.943);cA(n,tt[0],D-.166,tt[2],.83,a)}}function ju(n,t,e,i,A,s,r=!0){P(n.trim,t,0,e,i,A,.154,.32,.9);const o=Math.max(2,Math.round(A/(r?.5:1.25)));for(let c=0;c<=o;c++){const p=Vn(-A*.5,A*.5,c/o);c===0||c===o||c%4===0?(P(n.trim,t,p,e+.122,i,.226,s-.213,.243,.97,.77),P(n.trim,t,p,e+s-.188,i,.251,.084,.272,.9,1.18)):P(n.iron,t,p,e+.13,i,.047,s-.182,.048,1)}P(n.trim,t,0,e+s-.11,i,A+.22,.176,.361,.99),P(n.brass,t,0,e+s+.054,i,A+.21,.023,.218,.61)}function d2(n,t,e,i,A){const{x:s,z:r,r:o}=t,c=Lt(s+o*Wt(e),r+o*Yt(e),e);for(const p of[-1,1])P(n.trim,c,p*A*.31,i-1.02,.151,.37,.82,.62,.75,1.35,.408,2.22),P(n.trim,c,p*A*.31,i-.33,.53,.58,.169,1.53,.94);P(n.trim,c,0,i-.206,.597,A+.22,.248,1.995,.93),ju(n,c,i,1.445,A,.985);for(const p of[-1,1]){const a=(l,h,u)=>c(p*A/2+u,h,.617+l);ju(n,(l,h,u)=>a(-l,h,u),i,0,1.614,.985)}}function Dd(n,t,e,i,A){const{x:s,z:r,r:o}=t,c=Lt(s+o*Wt(e),r+o*Yt(e),e);if(P(n.dark,c,0,.17,.246,1.133,2.2,1.672,1,.855,-.13,.75),P(n.trim,c,0,2.37,.197,1.033,.234,1.317,.917,.812,-.086,.79),P(n.shell,c,0,2.604,.165,.844,i-2.92,1.005,.882,.75,-.121,.58),P(n.trim,c,0,i-.338,.112,.752,.361,.652,.94,1.37,.014,1.42),P(n.trim,c,0,i,.13,1.088,.155,.989,.97),A){const p=c(0,0,.49),a=i-.397;it(n.trim,p[0],p[2],[[2.49,.19],[2.69,.211],[2.9,.143],[a-.22,.123],[a,.206],[a+.11,.265]],8,.78),it(n.brass,p[0],p[2],[[2.94,.148],[3.018,.148]],8,.82);for(let l=5.5;l<a-.7;l+=5.23)P(n.trim,c,0,l,.112,.852,.164,.918,.939)}}function k2(n,t,e){const{x:i,z:A,r:s,H:r,dome:o,bays:c,satellite:p}=t,a=c*6,l=s+.644,h=o===2?s*.98:o===1?s*.723:s*.56,k=[[0,1],[.043,1.023],[.093,.983],[.154,.957],[.246,.945],[.391,.895],[.528,.813],[.661,.703],[.774,.569],[.87,.426],[.94,.296],[1,.111]].map(([J,y])=>[r+h*J,l*y]),d=t.hero||o===2&&t.id%3!==1||t.id===4;it(d?n.gold:n.copper,i,A,k,a,e(.87,1.16)),it(n.gold,i,A,[[r+.029,l+.011],[r+.041*h,l*1.027],[r+.052*h,l*1.026],[r+.06*h,l]],a,.74);const E=t.hero?.053:.061;for(let J=0;J<c*2;J++){const y=nt*J/(c*2);for(let I=1;I<k.length;I++){const[R,g]=k[I-1],[x,T]=k[I],M=vt(i,A,g,y,R+.026),b=vt(i,A,T,y,x+.026);at(J%4&&!d?n.copper:n.gold,M,b,E,E,J%4?.83:.73,4)}}for(let J=3;J<k.length-1;J+=3){const[y,I]=k[J];it(n.copper,i,A,[[y-.058,I+.027],[y,I+.065],[y+.049,I+.026]],a,.73)}const S=r+h,f=s*.118;it(n.brass,i,A,[[S-.09,f*1.57],[S+.18,f*1.34],[S+.27,f*.87]],a/2,.91);let m=S+.31;if(o===1&&!p){it(n.trim,i,A,[[S-.38,.92],[S+.13,1.464],[S+.37,1.566],[S+.49,1.526],[S+.53,1.13]],32,.82),it(n.glass,i,A,[[S+.44,.979],[S+2.34,.979]],16,p2[2]);for(let y=0;y<8;y++){const I=nt*y/8,R=vt(i,A,1.31,I,S+.447);it(n.trim,R[0],R[2],[[S+.4,.19],[S+.79,.121],[S+2.03,.121],[S+2.26,.215]],8,.94)}it(n.trim,i,A,[[S+2.19,.955],[S+2.28,1.498],[S+2.43,1.614]],32,.94),it(n.copper,i,A,[[S+2.42,1.674],[S+2.61,1.4],[S+2.99,1.01],[S+3.68,.547],[S+4.21,.14]],32,.91),m=S+4.154}it(n.gold,i,A,[[m-.156,f*.92],[m+.138,f*.48],[m+.389,.113],[m+.58,.253],[m+.78,.202],[m+.861,.087],[m+(o===0?.946:1.815),0]],12,.977)}function zd(n,t,e){const{halls:i}=n,A=i.length,s=n.shell.parent.position.y;if(Ny(t,s===81?2:s===58?1:0,s,A),t.remote=t.level===0&&s<30,t.panes=[],Id(n,t,!0),i.push(t),t.damage?vx(n,t,Fd,Dd):E2(n,t,e),t.remote){const r=Lt(t.x,t.z,t.rot);P(n.dark,r,0,-.59,t.r+.916,4.88,.74,3.57,.79);for(const o of[-1,1])P(n.trim,r,1.97*o,.123,t.r+1.27,.29,.81,2.61,.8);P(n.trim,r,0,.123,t.r+2.61,4.21,.83,.28,.8)}Id(n,t,!1),Vx(n,t),_R(n,t)}function E2(n,t,e){const{x:i,z:A,r:s,H:r,bays:o,rot:c,satellite:p,hero:a}=t,l=o*6,h=nt*s/o;it(n.dark,i,A,[[-.25,s+.92,.56],[.17,s+.91,.72],[.23,s+.78],[.36,s+.73],[.48,s+.45],[.631,s+.18]],l,.96,c-h/(2*s),c-h/(2*s)+nt),it(n.trim,i,A,[[.456,s+.47],[.505,s+.478],[.577,s+.337],[.648,s+.237],[.683,s-.026,.73]],l,.85);const u=t.floors,k=Array.from({length:u+1},(E,S)=>.68+t.rise*S),d=k[u-1];for(let E=0;E<u;E++){const S=k[E],f=k[E+1],m=E===u-1;if(E>0){const J=m?.261:.149;it(n.trim,i,A,[[S-.254,s-.05,.79],[S-.227,s+J*.655,.84],[S-.167,s+J,.968],[S-.029,s+J,.997],[S+.074,s+.057,.89],[S+.112,s-.057,.69]],l,.962),m&&it(n.gold,i,A,[[S-.184,s+J+.007],[S-.073,s+J+.007]],l,.69)}for(let J=0;J<o;J++){const y=c+J*nt/o,I=J===0&&E===0,R=m?"gallery":E===0?"crypt":E===1||J%2===0?"hall":"slit";Fd(n,t,{a:y,step:h,slot:J,base:S,top:f,door:I},R),!p&&!m&&E===1&&J%4===0&&d2(n,t,y,S+.684,h*.81)}}for(let E=0;E<o;E++){const S=c+(E+.5)*nt/o;(E%2===0||a)&&Dd(n,t,S,d-.204,a||!p&&E%4===0);const f=Lt(i+s*Wt(S),A+s*Yt(S),S);if(P(n.trim,f,0,r-1.85,.089,.466,.973,.37,.788,1.477,.151,2.45),P(n.trim,f,0,r-1.03,.229,.74,.288,1.03,.923,1.282,.044,1.15),!p){const m=f(0,0,.632);it(n.trim,m[0],m[2],[[r-1.16,.094],[r-.941,.167],[r-.76,.193]],8,.87)}}it(n.trim,i,A,[[r-.85,s-.064,.538],[r-.747,s+.535,.703],[r-.694,s+.619,.95],[r-.585,s+.627],[r-.54,s+.532],[r-.24,s+.532,.93],[r-.191,s+.68],[r-.046,s+.72],[r+.031,s+.62]],l,.948),it(n.gold,i,A,[[r-.569,s+.548],[r-.464,s+.548]],l,1.04);for(let E=0;E<o*3;E++){const S=c+nt*E/(o*3),f=Lt(i+s*Wt(S),A+s*Yt(S),S),m=r-.354,J=.582;n.gold.face(f(-.267,m,J),f(0,m-.103,J),f(.267,m,J),f(0,m+.116,J),.994),E%3===1&&P(n.gold,f,0,r-1.094,.725,.676,.209,.064,1.067)}k2(n,t,e)}function Wu(n,t,e,i,A,s,r,o){const p=s*.5,a=.29,l=r-(p+a)*1.236-1.153;for(const h of[-1,1]){const u=(m,J,y)=>t(h*m,J,h*(A*.5+y)),k=u(0,0,0),d=u(0,0,1),E=()=>[d[0]-k[0],0,d[2]-k[2]],S=_o(0,i,l,1.236,p+a,7);Uu(n.shell,u,E,0,e,i,r,S,.865),$o(n.trim,u,i,l,p,1.236,7,[[0,-A*.5,.38],[0,-.39,.58],[.07,-.268,.73],[.07,-.095,.829],[.146,.112,.995],[.238,.121,.922],[a,0,.816]]);const f=e/2-.088;P(n.trim,u,f,.02,.042,.641,.507,.617,.77,.86),P(n.trim,u,f,.541,.031,.443,l-.701,.459,.875),P(n.trim,u,f,l-.244,.089,.689,.31,.672,.957,1.28),P(n.trim,u,0,r-.382,.021,e,.359,.486,.892),o?(P(n.trim,u,0,r-1.479,.109,.345,.853,.554,.893,1.83),ju(n,u,r+.066,.109,e,.966)):P(n.trim,u,0,r,.059,e,.846,.423,.85)}P(n.terrace,t,0,r-.107,0,e,.191,A+.312,.96)}function m2(n,t,e){for(let i=0;i<13;i++){const A=t[i],s=t[i+1],r=s.x-A.x,o=s.z-A.z,c=aA(r,o),p=Math.atan2(-o,r),a=Lt(A.x,A.z,p),l=c-(A.r+s.r)+1.59;if(l<2.5)continue;const h=Math.ceil(l/8.1),u=l/h,k=e(7.4,10.13),d=3.228;for(let E=0;E<h;E++){const S=A.r-.795+(E+.5)*u;Wu(n,(m,J,y)=>a(S+m,J,y),u,-.04,d,u-1.34,k,i%3!==1)}}}async function J2(n){const t=new hn;t.name="The high city · cloisters, gatehouses & gardens",t.position.y=81;const e=await xy(n,t);n.quality==="live"&&(e.trailScale=Hy),n.halls=e.halls=[],n.porches=[];const i=ce(931264),A=c2.map(([s,r,o,c,p],a)=>{const l=s*nt/360,h=r*Wt(l),u=r*Yt(l),k=a===0||a===13,d=a>=14,E=k?Math.atan2(-h,63-u):l+Math.PI+(d?.86:0);return{x:h,z:u,r:o,H:c,dome:p,a:l,rot:E,hero:k,satellite:d,damage:Td(2,a),color:i(.88,1.113),bays:Math.round(nt*o/(d?3.745:4.521))}});n.rooms=A;for(let s=0;s<A.length;s++)zd(e,A[s],i),(s===3||s===9||s===13)&&e.flush();m2(e,A,i),e.flush(),Zx(e,A,n.quality),e.flush(),LR(n,e,t),e.flush();for(const s of Object.values(e))s.parent&&(s.parent=t);return _x(e),e.flush(),n.scene.add(t),nR(n,e,zd,Wu),cR(n,e,Wu),xx(n,e),zx(n,e),l2(n,e),Ty(n,e),Rx(n,e),n.updates.push((s,r)=>{const o=r.position;for(const c of n.halls){const a=(c.x-o.x)**2+(c.z-o.z)**2+(c.datum+c.H*.5-o.y)**2<(c.r+(c.damage?41:68))**2;for(const l of c.furnishings)l.visible=a}}),t}const f2=Object.freeze(Object.defineProperty({__proto__:null,buildTowers:J2},Symbol.toStringTag,{value:"Module"})),Ui=N,{PI:ta,sin:gn,cos:Gu,sqrt:ea,max:Pr,min:Lr,abs:Ku,atan2:na}=Math,gl=ta*(3-ea(5)),Te=(n,t,e)=>new Ui(gn(n)*t,e,Gu(n)*t),wu=n=>Pr(0,Lr(1,n));function Fi(n){return(t=0,e=1)=>{n|=0,n=n+1831565813|0;let i=Math.imul(n^n>>>15,1|n);return i=i+Math.imul(i^i>>>7,61|i)^i,t+(e-t)*(((i^i>>>14)>>>0)/4294967296)}}function y2(n,t,e,i){const A=[[0,-4,0,13.1],[-.5,1,-.3,11.45],[-1.35,5,-.5,9.45],[-1.55,10,.02,8.75],[-.86,15,.77,8.4],[.57,20,1.42,8.05],[1.62,24,1.05,7.94],[1.77,28,.23,7.61],[1.46,32,-.76,6.8],[.78,36,-1.44,5.87],[-.18,40,-1.31,5.11],[-1.4,44,-.56,3.54],[-2.8,47,.16,.9]];n.graft(A.map(r=>new Ui(...r)),A.map(r=>r[3]),1.02);function s(r,o,c){const p=Te(r,o,c);p.z>19&&Ku(p.x)<5.1&&(p.x+=(p.x<0?-1:1)*(5.1-Ku(p.x))*wu((p.z-19)/7));const a=1.135*p.x,l=1.095*p.z,h=Math.hypot(a,l),u=na(a,l);return p.y-=(2.45+.42*gn(4*r))*qe(SA(u)-1.3,SA(u)+7.5,h)*(1-qe(Pe(u)-.7,Pe(u)+5,h)),p.y-=1.69*qe(17.4,22.5,l)*(1-qe(28,31,l))*(1-qe(1.4,4.75,Ku(a))),p}for(let r=0;r<19;r++){const o=r*gl+.14+e(-.116,.116),c=e(.7,1.15),p=e(.13,.53)*(e()<.79?1:-1),a=e(-.2,.2),l=e(-.26,.25),h=e(8.7,16.8),u=e(32,45),k=[s(o-p*1.75,5.9,h+6),s(o-p*1.52,7.1,h),s(o-p*.94,8.2,7.2+e(-1.7,1.15)),s(o-p*.54,10.2,5.4+e(-.8,1)),s(o-p*.38,13.1,3.72+e(-.7,.8)),s(o-p*.16,15.8,1.79+e(-.5,.67)),s(o,18.35,e(.64,1.4)),s(o+a*.45,21,e(.23,1.12)),s(o+a,23.9,e(-.22,1.1)),s(o+a+l*.61,26.25,e(-.28,.62)),s(o+a+l,29.2,e(-.32,.7)),s(o+a+l*.85,u*.93,e(-.3,.25)),s(o+a+l+e(-.13,.13),u,-.64)],d=[1.7,2.21,2.76,3.33,2.94,2.35,1.99,1.5,1.15,.94,.65,.36,.08].map(S=>S*c);n.graft(...ai(k.slice(0,10),d.slice(0,10),2),.73);const E=d.slice(8);E[0]*=.8,t.tube(...ai(k.slice(8),E,4),i?8:12,[.88,.9,.81],.12,o);for(let S=0;S<5;S++){const f=5+S%5,m=k[f],J=Math.hypot(m.x,m.z),y=na(m.x,m.z),I=e(.13,.53)*(S%2?-1:1),R=e(7,14),g=d[f]*e(.24,.54),x=[m],T=[g];for(let M=1;M<6;M++){const b=M*.2,q=y+I*b+gn(b*7)*I*.26+e(-.06,.06),U=M===5?-.39:(1-b)**3*m.y+e(-.25,.59)+.15*gn(9*b+o);x.push(s(q,J+b*R,U)),T.push(g*(1.02-b)**1.2)}if(t.tube(...ai(x,T,3),i?5:8,[.85,.91,.8],.14,S+o),!(S>2))for(let M=1;M<=3;M++){const b=x[M],q=na(b.x,b.z),U=e(.04,.2)*(e()<.5?1:-1),W=Math.hypot(b.x,b.z),O=[b,s(q+U*.49,W+.71,e(.05,.36)),s(q+U,W+e(1.2,2.6),e(.02,.14)),s(q+U*1.37,W+e(3,5),-.21)];t.tube(...ai(O,[T[M]*.42,T[M]*.31,.07,.012],2),5,[.8,.83,.72],.08,S)}}}for(let r=0;r<16;r++){const o=r*gl+e(-.13,.13),c=e(-.48,1.06),p=e(.7,1.52),a=[],l=[];for(let h=2;h<A.length-1;h++){const[u,k,d,E]=A[h],S=h/A.length,f=o-c*S+.17*gn(k*.28+o),m=(.75+.42*gn(k*.37+r)+.2*e())*p;a.push(Te(f,E-.31+gn(o+k*.42)*.47,k).add(new Ui(u,0,d))),l.push(h===2||h===A.length-2?.26:m)}n.graft(a,l,.91)}}function I2(n,t,e,i){for(let A=0;A<74;A++){const s=A*gl+e(-.18,.18),r=e(-.23,.23),o=e(0,ta*2),c=e(5.9,15.2),p=e(.157,.483),a=[],l=[],h=18;for(let f=0;f<=h;f++){const m=f/h,J=s+r*m+.041*gn(m*9+o)+.017*gn(14*m+o*2),y=c*(1-m)+.174,I=n.epiphyte(J,y),R=p*(.78+.214*gn(ta*m)+.077*Gu(17*m)),g=f?a.at(-1):null;if(g){const x=I.clone().sub(g);x.length()>2.48&&I.copy(g).addScaledVector(x,2.48/x.length())}I.addScaledVector(Te(J,1,0),R*(.323-.85*(1-wu(m*5)))),a.push(I),l.push(R*(.62+.39*wu(m*6)))}const u=a.at(-1),k=Math.hypot(u.x,u.z),d=na(u.x,u.z),E=e(-.24,.24);for(let f=0;f<5;f++){const m=(f+1)*.2,J=k+m*(1.63+4*p);a.push(Te(d+E*m+.023*gn(7*m),J,.175+.36*gn(5*m)-1.47*m)),l.push(.73*p*(1.01-m))}const S=e(.55,.89);t.tube(...ai(a,l,2),i?7:10,[S,S*.89,S*.82],.145,o);for(let f=0;f<4;f++){const m=9+Math.floor(e(0,10)),J=(f%2?1:-1)*e(.03,.12),y=[],I=[];for(let R=0;R<=6;R++){const g=R/6,x=a[m],T=na(x.x,x.z)+J*g,M=x.y-g*e(1.7,2.22),b=n.epiphyte(T,Pr(.01,M));b.y=M,R?b.lerp(y[R-1],.34):b.copy(x),y.push(b),I.push(p*.4*(1.014-g))}t.tube(...ai(y,I,2),5,[.61,.61,.53],.127,o+f)}}}function x2(n,t){const e=[];for(const[i,A,s,r,o,c]of[[9,.085,39,47,49,76],[7,.443,56,39,68,68],[4,.91,73,24,88,27]])for(let p=0;p<i;p++){const a=A+(p+t(-.255,.255))*2*ta/i,l=t(.24,.98)*(t()<.69?-1:1),h=t(-.26,.26),u=i===9,k=i===4,d=u?t(13,23):k?t(30,37):t(23,31),E=s+t(-3.7,4.3),S=r*t(.88,1.1),f=t(.78,1.17),m=k?0:1,J=[Te(a+l*1.55,2.8,d),Te(a+l*1.37,6.9,d+(E-d)*.22),Te(a+l*1.02,k?7.7:11,d+(E-d)*.46+m*1.88),Te(a+l*.72,k?9.7:15.5,d+(E-d)*.56+m*2.24),Te(a+l*.52+h*.22,k?10.55:20.8,d+(E-d)*.71+2.72*m),Te(a+l*.32+h*.42,S*.63,E*.83+2.9*m),Te(a+l*.19+h*.71,S*.74,E*.91+t(-1.8,1.6)),Te(a+l*.069+h*.45,S*.88,E-.7+t(-1.2,1.25)),Te(a,S,E)];for(const R of J)Math.hypot(R.x,R.z)>41&&(R.y=Pr(R.y,37));const y=k?2:i===7?3:4,I=[4.19,4.35,3.72,3.44,2.98,2.64,2.11,1.87,1.67].map(R=>R*f);n.graft(...ai(J.slice(0,y+1),I.slice(0,y+1),2),1.1),J.splice(0,y-1),I.splice(0,y-1),I[0]*=.78,e.push({path:J,rs:I,focus:Te(a,c,o+t(-2,2)),buds:[],angle:a,low:u})}return e}function R2(n,t){const e=[[9,5,7.65],[1,13,5.35],[14,21,5.7],[-2,-4,4.8]];for(const[i,A,s]of[[327,.002,0],[187,.46,1],[105,.81,2]])for(let r=0;r<i;r++){const o=(r+s*.25)*gl+t(-.038,.038),c=ea(A*A+(1-A*A)*(r+.5)/i),p=91+3.9*Gu(3*o)+3.65*gn(5*o+.12)+1.75*gn(11*o-.71),a=c*p,l=Te(o,a,0),h=(Hi(l.x*.032,s,l.z*.032)-.5)*11,u=94-34*c**2.22+h+gn(5*o+3)*c*2.01,k=62.5-17.5*c+h*.62+gn(7*o-.5)*2.33;l.y=(s===0?u:s===1?k:(u+k)*.5)+t(-2.4,2.95),l.x+=4*(1-c);let d=!1;for(const[f,m,J]of e){const y=(l.y-10)/.57;Math.hypot(l.x-f-.812*y,l.z-m-.2*y)<J&&(d=!0)}if(d)continue;let E=1/0,S;for(const f of n){const m=l.distanceToSquared(f.focus)+(l.y-f.focus.y)**2*1.17;m<E&&(S=f,E=m)}S.buds.push(l)}}const Xd=n=>n.reduce((t,e)=>t.add(e),new Ui).multiplyScalar(1/n.length);function T2(n){const t=Xd(n);let e=new Ui(1,.47,.77);for(let A=0;A<3;A++){const s=new Ui;for(const r of n){const o=r.clone().sub(t);s.addScaledVector(o,o.dot(e))}e=s.normalize()}n.sort((A,s)=>A.dot(e)-s.dot(e));const i=Math.floor(n.length/2);return[n.slice(0,i),n.slice(i)]}function g2(n,t,e,i){const A=[],s=[];function r(o,c,p,a,l){if(p.length)for(const h of p.length>1?T2(p):[p]){const u=h.length,k=Xd(h);let d;u===1?(d=k.clone(),d.y-=1.9):(d=o.clone().lerp(k,e(.28,.54)+.034*l),d.y-=Lr(3,.21*d.distanceTo(o))),Math.hypot(d.x,d.z)>49&&(d.y=Pr(d.y,40.18));const E=d.distanceTo(o),S=c.clone().normalize().multiplyScalar(Lr(E*.25,3.3)),f=Te(e(0,2*ta),Lr(E*.17,2.64),Lr(E*.18,2.7)*e(-1,1)),m=o.clone().lerp(d,.2).add(S).addScaledVector(f,.77),J=o.clone().lerp(d,.69).addScaledVector(f,e(-1.24,.52)),y=.229*ea(u)*e(.92,1.19),I=[o,m,J,d],R=[Pr(y*1.16,a*ea(u/p.length)*1.03),y*1.04,y*.97,y],g=u>10?12:u>3?9:u>1?7:5,x=u>5?4:u>1?3:2,[T,M]=ai(I,R,i?2:x);t.tube(T,M,i?Lr(6,g):g,[.86,.9,.84],.095,e(0,6));const b=T[Math.floor(T.length*.59)].clone();b.y<56&&b.y>31&&u>1&&E>3.6&&s.push({point:b,size:y}),u>1?r(d,d.clone().sub(J),h,y,l+1):A.push({point:d,reach:d.clone().sub(J).normalize()})}}for(const{path:o,rs:c,buds:p}of n){if(!p.length)continue;const a=o.at(-1);c[c.length-1]=Pr(.93,.274*ea(p.length));const[l,h]=ai(o,c,i?3:6);t.tube(l,h,i?12:27,[.96,.94,.9],.16,e(0,6));for(let u=7;u<l.length-1;u+=5)l[u].y<54&&s.push({point:l[u],size:h[u]});r(a,a.clone().sub(o.at(-2)),p,c.at(-1),0)}return{tips:A,hang:s}}function M2(n,t,e,i,A,s){const r=[];for(const{path:o,rs:c,angle:p,low:a}of n){if(!a)continue;const l=new cp(o);for(let h=0;h<3;h++){const u=.08+.27*h+A(-.042,.04),k=l.getPoint(u),d=(h%2===0?-1:1)*A(.46,1.26),E=p+d,S=A(.81,1.12),f=k.clone().add(Te(E-.26*d,5.2,A(-2.15,2.4))),m=f.clone().add(Te(E,6.4*S,A(-2.1,3.1))),J=m.clone().add(Te(E+.42*d,4.8*S,A(.55,4.93))),y=J.clone().add(Te(E+.33*d,3.1*S,A(1.4,3.2))),I=[k,f,m,J,y],R=c[Math.round(u*(c.length-1))]*.46,[g,x]=ai(I,[R,R*.82,R*.61,R*.34,.21],4);t.tube(g,x,s?7:11,[.86,.94,.79],.15,E),r.push({point:m,size:R*.61}),i.push({point:f,size:R*.82,close:!0},{point:m,size:R*.61,close:!0}),A()>.34?e.push({point:y,reach:y.clone().sub(J).normalize(),small:.74}):t.tube([y,y.clone().add(Te(E,1.43,1.4)),y.clone().add(Te(E+.34,2.5,2.28))],[.22,.13,.028],6,[.7,.66,.63]);for(let T=0;T<3;T++){const M=g[5+T*3],b=E+(T%2===0?-1:1)*A(.58,1.7),q=Te(b,A(5.4,10),A(1.87,5.81)),U=M.clone().addScaledVector(q,.44).add(Te(b+.9,1.24,-1)),W=M.clone().add(q),O=[M,U,W.clone().lerp(U,.41).addScaledVector(new Ui(0,1,0),A(-1.4,1.4)),W];if(t.tube(...ai(O,[.46,.37,.21,.106],2),6,[.82,.87,.84],.11,b),T===1&&A()>.33)e.push({point:W,reach:q.normalize(),small:.6});else for(let Q=0;Q<3;Q++){const w=Q===2?O[2]:W,L=Te(b+A(-1.1,1.1),A(2.15,4),A(-.2,2.86));t.tube([w,w.clone().addScaledVector(L,.56).add(Te(b+1.7,.59,.26)),w.clone().add(L)],[.125,.07,.011],4,[.82,.8,.74])}}}}for(const o of[new Ui(36,32,15),new Ui(39,33,18),new Ui(42,35,14),new Ui(34,34,16)]){const p=r.slice().sort((l,h)=>l.point.distanceToSquared(o)-h.point.distanceToSquared(o))[0].point,a=p.clone().lerp(o,.42).add(Te(1.7,1.67,-1.2));t.tube(...ai([p,a,o],[.39,.25,.116],3),7,[.77,.78,.69]),e.push({point:o,reach:o.clone().sub(a).normalize(),small:.47})}}function Br(n,t){return n.name=t,n.castShadow=!0,n.receiveShadow=!0,n}async function b2({scene:n,tex:t,time:e,quality:i}){const A=i==="live",[s,r]=await Promise.all([t("bark"),t("moss")]),o=new hn;o.name="Quercus • the sanctuary oak",o.position.y=81,o.scale.set(1.135,1.064,1.095);const c=pR(s,r),p=Wr(e),a=Wr(e,!0),l=new kR(A?.4:.242),h=new Bo(!0);y2(l,h,Fi(12607),A);const u=x2(l,Fi(3192));for(const S of[[-.49,14.9,.79,1.31,.12],[.73,17,.58,1.16,-.25],[1.38,9.6,.84,1.21,.08],[-2.8,14.5,1.25,1.52,-.34]])l.wound(...S);xR(l,o,h,Wr(e,!1,!0),Fi(71475),Br,A),I2(l,h,Fi(2257),A);const k=l.surface();o.add(Br(new ye(k,c),"Bole • fluted buttresses and grafts")),R2(u,Fi(622));const{tips:d,hang:E}=g2(u,h,Fi(2802),A);return M2(u,h,d,E,Fi(88541),A),yR(d,h,o,p,a,Fi(72407),Br,A),IR(E,o,p,a,Fi(4811),Br,A),RR(k,o,p,a,Fi(2067),Br,A),o.add(Br(new ye(h.finish(),c),"Scaffolds • branch forks and surface roots")),n.add(o),o}const q2=Object.freeze(Object.defineProperty({__proto__:null,buildTree:b2},Symbol.toStringTag,{value:"Module"}));function V2(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),A=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,c=new fe;let p=0;for(let a=0;a<n.length;++a){const l=n[a];let h=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in l.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(l.attributes[u]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in l.morphAttributes){if(!A.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(l.morphAttributes[u])}if(t){let u;if(e)u=l.index.count;else if(l.attributes.position!==void 0)u=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". The geometry must have either an index or a position attribute"),null;c.addGroup(p,u,a),p+=u}}if(e){let a=0;const l=[];for(let h=0;h<n.length;++h){const u=n[h].index;for(let k=0;k<u.count;++k)l.push(u.getX(k)+a);a+=n[h].attributes.position.count}c.setIndex(l)}for(const a in s){const l=_d(s[a]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;c.setAttribute(a,l)}for(const a in r){const l=r[a][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[a]=[];for(let h=0;h<l;++h){const u=[];for(let d=0;d<r[a].length;++d)u.push(r[a][d][h]);const k=_d(u);if(!k)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;c.morphAttributes[a].push(k)}}return c}function _d(n){let t,e,i,A=-1,s=0;for(let p=0;p<n.length;++p){const a=n[p];if(t===void 0&&(t=a.array.constructor),t!==a.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=a.itemSize),e!==a.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=a.normalized),i!==a.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(A===-1&&(A=a.gpuType),A!==a.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=a.count*e}const r=new t(s),o=new Xe(r,e,i);let c=0;for(let p=0;p<n.length;++p){const a=n[p];if(a.isInterleavedBufferAttribute){const l=c/e;for(let h=0,u=a.count;h<u;h++)for(let k=0;k<e;k++){const d=a.getComponent(h,k);o.setComponent(h+l,k,d)}}else r.set(a.array,c);c+=a.count*e}return A!==void 0&&(o.gpuType=A),o}const ia=new N;function hi(n,t,e,i,A,s){const r=2*Math.PI*A/4,o=Math.max(s-2*A,0),c=Math.PI/4;ia.copy(t),ia[i]=0,ia.normalize();const p=.5*r/(r+o),a=1-ia.angleTo(n)/c;return Math.sign(ia[e])===1?a*p:o/(r+o)+p+p*(1-a)}class Ml extends tr{constructor(t=1,e=1,i=1,A=2,s=.1){const r=A*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:A,radius:s},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new N,p=new N,a=new N(t,e,i).divideScalar(2).subScalar(s),l=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,k=l.length/6,d=new N,E=.5/r;for(let S=0,f=0;S<l.length;S+=3,f+=2)switch(c.fromArray(l,S),p.copy(c),p.x-=Math.sign(p.x)*E,p.y-=Math.sign(p.y)*E,p.z-=Math.sign(p.z)*E,p.normalize(),l[S+0]=a.x*Math.sign(c.x)+p.x*s,l[S+1]=a.y*Math.sign(c.y)+p.y*s,l[S+2]=a.z*Math.sign(c.z)+p.z*s,h[S+0]=p.x,h[S+1]=p.y,h[S+2]=p.z,Math.floor(S/k)){case 0:d.set(1,0,0),u[f+0]=hi(d,p,"z","y",s,i),u[f+1]=1-hi(d,p,"y","z",s,e);break;case 1:d.set(-1,0,0),u[f+0]=1-hi(d,p,"z","y",s,i),u[f+1]=1-hi(d,p,"y","z",s,e);break;case 2:d.set(0,1,0),u[f+0]=1-hi(d,p,"x","z",s,t),u[f+1]=hi(d,p,"z","x",s,i);break;case 3:d.set(0,-1,0),u[f+0]=1-hi(d,p,"x","z",s,t),u[f+1]=1-hi(d,p,"z","x",s,i);break;case 4:d.set(0,0,1),u[f+0]=1-hi(d,p,"x","y",s,t),u[f+1]=1-hi(d,p,"y","x",s,e);break;case 5:d.set(0,0,-1),u[f+0]=hi(d,p,"x","y",s,t),u[f+1]=1-hi(d,p,"y","x",s,e);break}}static fromJSON(t){return new Ml(t.width,t.height,t.depth,t.segments,t.radius)}}const C2=-.65,{sin:vr,cos:bl,PI:U2}=Math,_A=(n,t,e)=>new N(n,t,e);let ql=225;function Le(){return ql=Math.imul(1664525,ql)+1013904223|0,(ql>>>0)/4294967296}function j2(n,t,e,i,A,s){const r=new Map;function o(a,l,h=1){const u=a.getAttribute("position"),k=a.getAttribute("normal"),d=new Float32Array(u.count*3),E=new Float32Array(u.count*2),S=Le()*2,f=Le()*2;for(let m=0;m<u.count;m++){const J=u.getX(m),y=u.getY(m),I=u.getZ(m),R=1-.22*Le()*.08-.09*vr(I*.63+J)+.024*bl(J*18+y),g=De.smoothstep(y,31.1,33.6),x=R*h*(y>30?.75+.25*g:.84);d.set([x*.93,x*.96,x],m*3);const T=Math.abs(k.getY(m))>.65,M=Math.abs(k.getX(m))>.62;E.set([S+(M?I:J)*.34,f+(T?I:y)*.34],m*2)}a.setAttribute("color",new Xe(d,3)),a.setAttribute("uv",new Xe(E,2)),r.has(l)||r.set(l,[]),r.get(l).push(a.index?a.toNonIndexed():a)}function c(a,l,h,u,k,d,E,S=.03,f=0,m=1){const J=new Ml(u,k,d,1,S);J.rotateX(f),J.translate(a,l,h),o(J,E,m)}function p(a,l,h,u,k,d=1){const E=l.clone().sub(a),S=a.clone().lerp(l,.5),f=new Ml(h,u,E.length()+.01,1,.05);f.applyQuaternion(new ve().setFromUnitVectors(_A(0,0,1),E.normalize())),f.translate(...S.toArray()),o(f,k,d)}c(0,30.87,152.9,6.93,1.12,26.9,t,.13),c(0,31.57,140.5,5.84,.76,52,i,.06);for(const a of[-1,1]){const l=a*3.08;c(l,32.61,121.85,1,1.6,13.6,e,.12),c(l,32.61,152.41,1,1.6,25.1,e,.12);for(let u=0;u<32;u++){const k=115.9+u*1.58;if(k>128.6&&k<140.3)continue;const d=u>27;if(d&&Le()<.23)continue;const E=d?Le()*.31:0,S=d?Le()*.45:.03*Le();c(l+a*E,33.44-S,k,1.3,.36,1.57,Le()<.25?A:t,.064,S*.3,1.02+Le()*.24)}for(let u=0;u<8;u++){const k=117.3+u*6.25;k>128.6&&k<140.3||(c(l,33.21,k,1.62,2.48,1.48,t,.09),c(l,34.4,k,1.9,.25,1.76,i,.04),c(l,34.75,k,1.51,.58,1.34,Le()<.46?A:t,.13),c(l,35.11,k,.89,.33,.92,s,.15))}c(a*3.33,31.27,153.16,.7,.57,26.1,t,.05),c(a*3.25,30.12,152.88,.59,.41,25.3,i,.045),c(a*2.46,18.81,143.35,3.66,25.61,5.58,e,.14),c(a*2.39,8.4,143,4.1,1.45,6.2,t,.13),p(_A(a*2.44,-1.03,137),_A(a*2.44,8.2,143.5),3.84,4.91,t);const h=_A(a*2.55,10.55,165.35);for(let u=0;u<22;u++){const k=(u+.5)/22*U2*.503,d=19.09;c(h.x,h.y+vr(k)*d,h.z-bl(k)*d,2.14,1.41,1.58,t,.035,-k,1.06+Le()*.4);const E=_A(h.x,h.y+vr(k)*(d-.73),h.z-bl(k)*(d-.73)),S=_A(h.x,h.y+vr(k+.072)*(d-.73),h.z-bl(k+.072)*(d-.73));p(S,E,2.38,.42,i,1.13)}for(let u=0;u<10;u++){const k=146.1+u*1.59,d=30.75-(10.55+Math.sqrt(Math.max(0,19**2-(k-165.35)**2)));c(h.x,30.7-.5*d,k,1.51,d,1.39,e,.06)}for(let u=0;u<4;u++)c(h.x,10+u*5.9,143.29,4.02,.29,5.98,s,.021)}for(let a=0;a<42;a++){const l=Le()<.5?1:-1,h=140.8+Le()*23.2,u=l*(3.36+Le()*.18);let k=_A(u,33.51,h);const d=1+Le()**2*7;for(let E=1;E<9;E++){let S=_A(u+l*.28*vr(E*.42),33.56-E*d/8,h+.2*vr(2*E+h));p(k,S,.14+Le()*.19,.24,A,.73+Le()*.4),k=S}}for(const[a,l]of r){const h=new ye(V2(l),a);h.castShadow=h.receiveShadow=!0,n.add(h);for(const u of l)u.dispose()}}const $d=`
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
}`,W2=$d+`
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
}`,G2=`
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
}`;function K2(n,t,e){const i=[],A=[];function s(p,a,l,h){for(const k of h){const d=i.length/3;for(let E=0;E<=l;E++){const S=p+E*(a-p)/l;for(let f=0;f<49;f++){if(i.push(f/48*2-1,S,k),E===l||f===48)continue;const m=d+E*49+f;A.push(m,m+49,m+1,m+49,m+49+1,m+1)}}}}s(-9.4,-6.53,76,[0]),s(0,7.4,272,[.68,.92,.32,0]);const r=new fe;r.setAttribute("position",new $t(i,3)),r.setIndex(A);const o=new Ue({uniforms:{time:t,sun:{value:e}},vertexShader:W2,fragmentShader:G2,side:Se,transparent:!0,depthWrite:!1,forceSinglePass:!0}),c=new ye(r,o);c.frustumCulled=!1,c.renderOrder=1,n.add(c)}function w2(n,t,e){const i=new Bh,A=new Oa(1,0);i.setAttribute("position",A.getAttribute("position"));const s=e?6500:36e3,r=new Float32Array(s*4);for(let p=0;p<s;p++)r.set([Le(),Le(),Le(),Le()],4*p);i.setAttribute("seed",new ro(r,4)),i.instanceCount=s;const o=new Ue({uniforms:{time:t},transparent:!0,depthWrite:!1,vertexShader:$d+`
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
  `}),c=new ye(i,o);c.frustumCulled=!1,c.renderOrder=2,n.add(c)}async function O2(n){const t=new hn;t.name="The fractured aqueduct",t.rotation.y=C2,ql=225;const[e,i,A,s]=await Promise.all(["stone","brick","floor","moss"].map(async o=>new jA({...await n.tex(o),vertexColors:!0,color:o==="moss"?7508801:16777215,roughness:.86}))),r=new jA({color:3820867,metalness:.72,roughness:.49,vertexColors:!0});j2(t,e,i,A,s,r),K2(t,n.time,n.sun),w2(t,n.time,n.quality==="live"),n.scene.add(t)}const Z2=Object.freeze(Object.defineProperty({__proto__:null,buildWater:O2},Symbol.toStringTag,{value:"Module"}))})();
