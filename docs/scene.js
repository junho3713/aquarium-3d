(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hu=0,Jc=1,Gu=2;var Kc=1,Wu=2,ni=3,_i=0,ln=1,mn=2,bi=0,ys=1,Cs=2,jc=3,Qc=4,Xu=5,Vi=100,qu=101,Yu=102,Zu=103,$u=104,Ju=200,Ku=201,ju=202,Qu=203,ma=204,ga=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,ka=0,Va=1,Ha=2,Ms=3,Ga=4,Wa=5,Xa=6,qa=7,th=0,hf=1,uf=2,Si=0,ff=1,df=2,pf=3,mf=4,gf=5,xf=6,_f=7;var eh=300,Rs=301,Is=302,Ya=303,Za=304,po=306,Hi=1e3,ki=1001,xa=1002,pn=1003,vf=1004;var mo=1005;var wn=1006,$a=1007;var Zi=1008,Ja=1008,ii=1009,nh=1010,ih=1011,br=1012,Ka=1013,$i=1014,$n=1015,Sr=1016,ja=1017,Qa=1018,wr=1020,sh=35902,rh=35899,oh=1021,ah=1022,Nn=1023,dr=1026,Tr=1027,tl=1028,el=1029,lh=1030,nl=1031;var il=1033,go=33776,xo=33777,_o=33778,vo=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,vl=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,Tl=36492,Al=36494,El=36495,Cl=36283,Rl=36284,Il=36285,Pl=36286;var Zr=2300,_a=2301,da=2302,Gc=2400,Wc=2401,Xc=2402;var yf=3200,Mf=3201;var bf=0,Sf=1,wi="",Sn="srgb",bs="srgb-linear",$r="linear",xe="srgb";var _s=7680;var qc=519,wf=512,Tf=513,Af=514,ch=515,Ef=516,Cf=517,Rf=518,If=519,Yc=35044,Ll=35048;var hh="300 es",Yn=2e3,Jr=2001;var vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,va=180/Math.PI;function yo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Fp(i,t){return(i%t+t)%t}function _c(i,t,e){return(1-e)*i+e*t}function Vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),T=Math.atan2(w,p*S);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let _=a*S;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new U,Mu=new Dn,$t=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],M=s[4],_=s[7],w=s[2],T=s[5],E=s[8];return r[0]=o*x+a*S+c*w,r[3]=o*m+a*M+c*T,r[6]=o*p+a*_+c*E,r[1]=l*x+h*S+u*w,r[4]=l*m+h*M+u*T,r[7]=l*p+h*_+u*E,r[2]=f*x+d*S+g*w,r[5]=f*m+d*M+g*T,r[8]=f*p+d*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new $t;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=pr("canvas");return i.style.display="block",i}var bu={};function mr(i){i in bu||(bu[i]=!0,console.warn(i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Su=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var he=Bp();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=pr("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mc(s[o].image)):r.push(Mc(s[o]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,bc=new U,an=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=wn,o=Zi,a=Nn,c=ii,l=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=yo(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=eh;an.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,w=(p+1)/2,T=(h+f)/4,E=(u+x)/4,C=(g+m)/4;return M>_&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=E/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=C/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new an(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),qo.subVectors(this.max,Hr),Qs.subVectors(t.a,Hr),tr.subVectors(t.b,Hr),er.subVectors(t.c,Hr),Di.subVectors(tr,Qs),Ui.subVectors(er,tr),ps.subVectors(Qs,er);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ps.z,ps.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ps.z,0,-ps.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ps.y,ps.x,0];return!Sc(e,Qs,tr,er,qo)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Qs,tr,er,qo))?!1:(Yo.crossVectors(Di,Ui),e=[Yo.x,Yo.y,Yo.z],Sc(e,Qs,tr,er,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new U,new U,new U,new U,new U,new U,new U,new U],Wn=new U,Xo=new Un,Qs=new U,tr=new U,er=new U,Di=new U,Ui=new U,ps=new U,Hr=new U,qo=new U,Yo=new U,ms=new U;function Sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var kp=new Un,Gr=new U,wc=new U,Zn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(wc)),this.expandByPoint(Gr.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},di=new U,Tc=new U,Zo=new U,Ni=new U,Ac=new U,$o=new U,Ec=new U,jr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=Ni.dot(this.direction),c=-Ni.dot(Zo),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(Zo,f),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Ac.subVectors(e,t),$o.subVectors(n,t),Ec.crossVectors(Ac,$o);let o=this.direction.dot(Ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot($o.crossVectors(Ni,$o));if(c<0)return null;let l=a*this.direction.dot(Ac.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(Ec);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Hp)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Fi.crossVectors(n,Mn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Fi.crossVectors(n,Mn)),Fi.normalize(),Jo.crossVectors(Mn,Fi),s[0]=Fi.x,s[4]=Jo.x,s[8]=Mn.x,s[1]=Fi.y,s[5]=Jo.y,s[9]=Mn.y,s[2]=Fi.z,s[6]=Jo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],M=n[7],_=n[11],w=n[15],T=s[0],E=s[4],C=s[8],v=s[12],y=s[1],I=s[5],D=s[9],z=s[13],B=s[2],Y=s[6],W=s[10],J=s[14],H=s[3],et=s[7],lt=s[11],yt=s[15];return r[0]=o*T+a*y+c*B+l*H,r[4]=o*E+a*I+c*Y+l*et,r[8]=o*C+a*D+c*W+l*lt,r[12]=o*v+a*z+c*J+l*yt,r[1]=h*T+u*y+f*B+d*H,r[5]=h*E+u*I+f*Y+d*et,r[9]=h*C+u*D+f*W+d*lt,r[13]=h*v+u*z+f*J+d*yt,r[2]=g*T+x*y+m*B+p*H,r[6]=g*E+x*I+m*Y+p*et,r[10]=g*C+x*D+m*W+p*lt,r[14]=g*v+x*z+m*J+p*yt,r[3]=S*T+M*y+_*B+w*H,r[7]=S*E+M*I+_*Y+w*et,r[11]=S*C+M*D+_*W+w*lt,r[15]=S*v+M*z+_*J+w*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,w=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=e*S+n*M+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=S*E,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=M*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=w*E,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=c*l,M=c*h,_=c*u,w=n.x,T=n.y,E=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+M)*E,s[9]=(m-S)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,h=1/o,u=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Jr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Yn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Jr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new U,Xn=new Ae,Vp=new U(0,0,0),Hp=new U(1,1,1),Fi=new U,Jo=new U,Mn=new U,Tu=new Ae,Au=new Dn,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Eu=new U,ir=new Dn,pi=new Ae,Ko=new U,Wr=new U,Wp=new U,Xp=new Dn,Cu=new U(1,0,0),Ru=new U(0,1,0),Iu=new U(0,0,1),Pu={type:"added"},qp={type:"removed"},sr={type:"childadded",child:null},Cc={type:"childremoved",child:null},en=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new ei,n=new Dn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new $t}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Wr,Ko,this.up):pi.lookAt(Ko,Wr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(pi),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new U,mi=new U,Rc=new U,gi=new U,rr=new U,or=new U,Lu=new U,Ic=new U,Pc=new U,Lc=new U,Dc=new Se,Uc=new Se,Nc=new Se,Oi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),mi.subVectors(n,e),Rc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(mi),c=qn.dot(Rc),l=mi.dot(mi),h=mi.dot(Rc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Dc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Nc,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),mi.subVectors(t,e),qn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),Ic.subVectors(t,n);let c=rr.dot(Ic),l=or.dot(Ic);if(c<=0&&l<=0)return e.copy(n);Pc.subVectors(t,s);let h=rr.dot(Pc),u=or.dot(Pc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rr,o);Lc.subVectors(t,r);let d=rr.dot(Lc),g=or.dot(Lc);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(or,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Lu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Lu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Fp(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return he.workingToColorSpace(Qe.copy(this),t),Math.round(te(Qe.r*255,0,255))*65536+Math.round(te(Qe.g*255,0,255))*256+Math.round(te(Qe.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Sn){he.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(jo);let n=_c(Bi.h,jo.h,e),s=_c(Bi.s,jo.s,e),r=_c(Bi.l,jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new fe;fe.NAMES=Df;var Yp=0,Gi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=ys,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},to=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new U,Qo=new ie,Zp=0,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}};var eo=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},$p=0,Ln=new Ae,Bc=new en,ar=new U,bn=new Un,Xr=new Un,Ze=new U,Ve=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(bn.min,Xr.min),bn.expandByPoint(Ze),Ze.addVectors(bn.max,Xr.max),bn.expandByPoint(Ze)):(bn.expandByPoint(Xr.min),bn.expandByPoint(Xr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),Ze.add(ar)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;let l=new U,h=new U,u=new U,f=new ie,d=new ie,g=new ie,x=new U,m=new U;function p(C,v,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[v].add(x),a[y].add(x),c[C].add(m),c[v].add(m),c[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,v=S.length;C<v;++C){let y=S[C],I=y.start,D=y.count;for(let z=I,B=I+D;z<B;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new U,_=new U,w=new U,T=new U;function E(C){w.fromBufferAttribute(s,C),T.copy(w);let v=a[C];M.copy(v),M.sub(w.multiplyScalar(w.dot(v))).normalize(),_.crossVectors(T,v);let I=_.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,v=S.length;C<v;++C){let y=S[C],I=y.start,D=y.count;for(let z=I,B=I+D;z<B;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Ae,gs=new jr,ta=new Zn,Uu=new U,ea=new U,na=new U,ia=new U,zc=new U,sa=new U,Nu=new U,ra=new U,nn=class extends en{constructor(t=new Ve,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(zc.fromBufferAttribute(u,t),o?sa.addScaledVector(zc,h):sa.addScaledVector(zc.sub(e),h))}e.add(sa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(ta.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ta,Uu)===null||gs.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,w=M;_<w;_+=3){let T=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);s=oa(this,p,t,n,l,h,u,T,E,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=oa(this,o,t,n,l,h,u,S,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,w=M;_<w;_+=3){let T=_,E=_+1,C=_+2;s=oa(this,p,t,n,l,h,u,T,E,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,M=m+1,_=m+2;s=oa(this,o,t,n,l,h,u,S,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jp(i,t,e,n,s,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_i,a),c===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ra);return l<e.near||l>e.far?null:{distance:l,point:ra.clone(),object:i}}function oa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ea),i.getVertexPosition(c,na),i.getVertexPosition(l,ia);let h=Jp(i,t,e,n,ea,na,ia,Nu);if(h){let u=new U;Oi.getBarycoord(Nu,ea,na,ia,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,c,l,u,new ie)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,c,l,u,new ie)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Oi.getNormal(ea,na,ia,f.normal),h.face=f,h.barycoord=u}return h}var yi=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,m,p,S,M,_,w,T,E,C,v){let y=_/E,I=w/C,D=_/2,z=w/2,B=T/2,Y=E+1,W=C+1,J=0,H=0,et=new U;for(let lt=0;lt<W;lt++){let yt=lt*I-z;for(let Xt=0;Xt<Y;Xt++){let ce=Xt*y-D;et[x]=ce*S,et[m]=yt*M,et[p]=B,l.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[p]=T>0?1:-1,h.push(et.x,et.y,et.z),u.push(Xt/E),u.push(1-lt/C),J+=1}}for(let lt=0;lt<C;lt++)for(let yt=0;yt<E;yt++){let Xt=f+yt+Y*lt,ce=f+yt+Y*(lt+1),de=f+(yt+1)+Y*(lt+1),nt=f+(yt+1)+Y*lt;c.push(Xt,ce,nt),c.push(ce,de,nt),H+=6}a.addGroup(d,H,v),d+=H,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Uf={clone:Ps,merge:rn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ss=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new U,Fu=new ie,Bu=new ie,tn=class extends Ss{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Bu),e.subVectors(Bu,Fu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,cr=1,Sa=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new tn(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new tn(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new tn(lr,cr,t,e);a.layers=this.layers,this.add(a);let c=new tn(lr,cr,t,e);c.layers=this.layers,this.add(c);let l=new tn(lr,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},io=class extends an{constructor(t=[],e=Rs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:bi});r.uniforms.tEquirect.value=e;let o=new nn(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=wn),new Sa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vs=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var _r=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vr=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,h=pn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Ae,zu=new Ae,aa=[],Ou=new Un,em=new Ae,qr=new nn,Yr=new Zn,so=class extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Ou.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Yr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),zu.multiplyMatrices(n,hr),qr.matrixWorld=zu,qr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){let c=aa[o];c.instanceId=r,c.object=this,e.push(c)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,tl,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oc=new U,nm=new U,im=new $t,ti=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Zn,sm=new ie(.5,.5),la=new U,ws=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,p-g,w-S).normalize(),s[1].setComponents(l+o,d+h,p+g,w+S).normalize(),s[2].setComponents(l+a,d+u,p+x,w+M).normalize(),s[3].setComponents(l-a,d-u,p-x,w-M).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,w-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,w-_).normalize(),e===Yn)s[5].setComponents(l+c,d+f,p+m,w+_).normalize();else if(e===Jr)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=sm.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ta=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ku=new Ae,Zc=new jr,ca=new Zn,ha=new U,yr=class extends en{constructor(t=new Ve,e=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;ku.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);ha.fromBufferAttribute(u,m),Vu(ha,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ha.fromBufferAttribute(u,g),Vu(ha,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vu(i,t,e,n,s,r,o){let a=Zc.distanceSqToPoint(i);if(a<e){let c=new U;Zc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends an{constructor(t,e,n=$i,s,r,o,a=pn,c=pn,l,h=dr,u=1){if(h!==dr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oo=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mi=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function S(){let _=new U,w=new U,T=0,E=(e-t)/n;for(let C=0;C<=r;C++){let v=[],y=C/r,I=y*(e-t)+t;for(let D=0;D<=s;D++){let z=D/s,B=z*c+a,Y=Math.sin(B),W=Math.cos(B);w.x=I*Y,w.y=-y*n+m,w.z=I*W,u.push(w.x,w.y,w.z),_.set(Y,E,W).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-y),v.push(g++)}x.push(v)}for(let C=0;C<s;C++)for(let v=0;v<r;v++){let y=x[v][C],I=x[v+1][C],D=x[v+1][C+1],z=x[v][C+1];(t>0||v!==0)&&(h.push(y,I,z),T+=3),(e>0||v!==r-1)&&(h.push(I,D,z),T+=3)}l.addGroup(p,T,0),p+=T}function M(_){let w=g,T=new ie,E=new U,C=0,v=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let B=D/s*c+a,Y=Math.cos(B),W=Math.sin(B);E.x=v*W,E.y=m*y,E.z=v*Y,u.push(E.x,E.y,E.z),f.push(0,y,0),T.x=Y*.5+.5,T.y=W*.5*y+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){let z=w+D,B=I+D;_===!0?h.push(B,B+1,z):h.push(B+1,B,z),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ao=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new U,_=new U,w=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],_),d(e[T+2],w),c(M,_,w,S)}function c(S,M,_,w){let T=w+1,E=[];for(let C=0;C<=T;C++){E[C]=[];let v=S.clone().lerp(_,C/T),y=M.clone().lerp(_,C/T),I=T-C;for(let D=0;D<=I;D++)D===0&&C===T?E[C][D]=v:E[C][D]=v.clone().lerp(y,D/I)}for(let C=0;C<T;C++)for(let v=0;v<2*(T-C)-1;v++){let y=Math.floor(v/2);v%2===0?(f(E[C][y+1]),f(E[C+1][y]),f(E[C][y])):(f(E[C][y+1]),f(E[C+1][y+1]),f(E[C+1][y]))}}function l(S){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(S),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let S=new U;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let _=m(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(_,1-w)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let M=o[S+0],_=o[S+2],w=o[S+4],T=Math.max(M,_,w),E=Math.min(M,_,w);T>.9&&E<.1&&(M<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,M){let _=S*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let S=new U,M=new U,_=new U,w=new U,T=new ie,E=new ie,C=new ie;for(let v=0,y=0;v<r.length;v+=9,y+=6){S.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),T.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),w.copy(S).add(M).add(_).divideScalar(3);let I=m(w);x(T,y+0,S,I),x(E,y+2,M,I),x(C,y+4,_,I)}}function x(S,M,_,w){w<0&&S.x===1&&(o[M]=S.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},lo=class i extends ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Aa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ie:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new Ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ua=new U,kc=new dh,Vc=new dh,Hc=new dh,Ts=class extends Aa{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ua.subVectors(s[0],s[1]).add(s[0]),l=ua);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),kc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Vc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Hc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Vc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Hc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(kc.calc(c),Vc.calc(c),Hc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var co=class i extends ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xi=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let M=0;M<l;M++){let _=M*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let M=S+l*p,_=S+l*(p+1),w=S+1+l*(p+1),T=S+1+l*p;d.push(M,_,T),d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var As=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],M=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let M=h[p][S+1],_=h[p][S],w=h[p+1][S],T=h[p+1][S+1];(p!==0||o>0)&&d.push(M,_,T),(p!==n-1||c<Math.PI)&&d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ho=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ea=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ra=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,a=2*e-n;break;case Xc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wc:o=t,c=2*n-e;break;case Xc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+S*o[l+w]+M*o[c+w]+_*o[u+w];return r}},Ia=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Pa=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=_a;var qi=class extends An{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="number";var Ua=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},uo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends An{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Zr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nf=new Fa,Mr=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=new WeakMap,Ba=class extends Mr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=pa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ur.get(o);u===void 0&&(u=[],ur.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=pr("img");function c(){h(),e&&e(this);let u=ur.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ur.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),pa.remove(`image:${t}`);let f=ur.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var fo=class extends Mr{constructor(t){super(t)}load(t,e,n,s){let r=new an,o=new Ba(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var za=class extends Ss{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Oa=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ph="\\[\\]\\.:\\/",om=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",am="[^"+ph.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",mh),cm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),fm=new RegExp("^"+lm+cm+hm+um+"$"),dm=["material","materials","bones","map"],$c=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=$c;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);function gh(i,t,e,n){let s=pm(n);switch(e){case oh:return i*t;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case lh:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Il:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(i){switch(i){case ii:case nh:return{byteLength:1,components:1};case br:case ih:case Sr:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case $i:case Ka:case $n:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,b0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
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
}`,Eg=`uniform samplerCube tCube;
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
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
}`,Fg=`#include <common>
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Cm,aomap_fragment:Rm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:km,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:$m,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:S0,lights_fragment_end:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphinstance_vertex:N0,morphcolor_vertex:F0,morphnormal_vertex:B0,morphtarget_pars_vertex:z0,morphtarget_vertex:O0,normal_fragment_begin:k0,normal_fragment_maps:V0,normal_pars_fragment:H0,normal_pars_vertex:G0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:$0,opaque_fragment:J0,packing:K0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:bg,background_frag:Sg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Eg,depth_vert:Cg,depth_frag:Rg,distanceRGBA_vert:Ig,distanceRGBA_frag:Pg,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Bg,meshlambert_vert:zg,meshlambert_frag:Og,meshmatcap_vert:kg,meshmatcap_frag:Vg,meshnormal_vert:Hg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:$g,points_vert:Jg,points_frag:Kg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:t1,sprite_frag:e1},dt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},si={basic:{uniforms:rn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:rn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:rn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:rn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:rn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:rn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:rn([dt.points,dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:rn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:rn([dt.common,dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:rn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:rn([dt.sprite,dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:rn([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:rn([dt.lights,dt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};si.physical={uniforms:rn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Dl={r:0,b:0,g:0},Ls=new ei,n1=new Ae;function i1(i,t,e,n,s,r,o){let a=new fe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,w=g(M);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===po)?(h===void 0&&(h=new nn(new yi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ps(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ls.copy(_.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(Ls)),h.material.toneMapped=he.getTransfer(w.colorSpace)!==xe,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new nn(new Xi(2,2),new sn({name:"BackgroundMaterial",uniforms:Ps(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=he.getTransfer(w.colorSpace)!==xe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Dl,fh(i)),n.buffers.color.setClear(Dl.r,Dl.g,Dl.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:S}}function s1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,I,D,z,B){let Y=!1,W=u(z,D,I);r!==W&&(r=W,l(r.object)),Y=d(y,z,D,B),Y&&g(y,z,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(y,I,D,z),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,D){let z=D.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let Y=B[I.id];Y===void 0&&(Y={},B[I.id]=Y);let W=Y[z];return W===void 0&&(W=f(c()),Y[z]=W),W}function f(y){let I=[],D=[],z=[];for(let B=0;B<e;B++)I[B]=0,D[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,I,D,z){let B=r.attributes,Y=I.attributes,W=0,J=D.getAttributes();for(let H in J)if(J[H].location>=0){let lt=B[H],yt=Y[H];if(yt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(y,I,D,z){let B={},Y=I.attributes,W=0,J=D.getAttributes();for(let H in J)if(J[H].location>=0){let lt=Y[H];lt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),B[H]=yt,W++}r.attributes=B,r.attributesNum=W,r.index=z}function x(){let y=r.newAttributes;for(let I=0,D=y.length;I<D;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let D=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;D[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),B[y]!==I&&(i.vertexAttribDivisor(y,I),B[y]=I)}function S(){let y=r.newAttributes,I=r.enabledAttributes;for(let D=0,z=I.length;D<z;D++)I[D]!==y[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function M(y,I,D,z,B,Y,W){W===!0?i.vertexAttribIPointer(y,I,D,B,Y):i.vertexAttribPointer(y,I,D,z,B,Y)}function _(y,I,D,z){x();let B=z.attributes,Y=D.getAttributes(),W=I.defaultAttributeValues;for(let J in Y){let H=Y[J];if(H.location>=0){let et=B[J];if(et===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){let lt=et.normalized,yt=et.itemSize,Xt=t.get(et);if(Xt===void 0)continue;let ce=Xt.buffer,de=Xt.type,nt=Xt.bytesPerElement,V=de===i.INT||de===i.UNSIGNED_INT||et.gpuType===Ka;if(et.isInterleavedBufferAttribute){let G=et.data,Q=G.stride,it=et.offset;if(G.isInstancedInterleavedBuffer){for(let at=0;at<H.locationSize;at++)p(H.location+at,G.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let at=0;at<H.locationSize;at++)m(H.location+at);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let at=0;at<H.locationSize;at++)M(H.location+at,yt/H.locationSize,de,lt,Q*nt,(it+yt/H.locationSize*at)*nt,V)}else{if(et.isInstancedBufferAttribute){for(let G=0;G<H.locationSize;G++)p(H.location+G,et.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let G=0;G<H.locationSize;G++)m(H.location+G);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let G=0;G<H.locationSize;G++)M(H.location+G,yt/H.locationSize,de,lt,yt*nt,yt/H.locationSize*G*nt,V)}}else if(W!==void 0){let lt=W[J];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(H.location,lt);break;case 3:i.vertexAttrib3fv(H.location,lt);break;case 4:i.vertexAttrib4fv(H.location,lt);break;default:i.vertexAttrib1fv(H.location,lt)}}}}S()}function w(){C();for(let y in n){let I=n[y];for(let D in I){let z=I[D];for(let B in z)h(z[B].object),delete z[B];delete I[D]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let D in I){let z=I[D];for(let B in z)h(z[B].object),delete z[B];delete I[D]}delete n[y.id]}function E(y){for(let I in n){let D=n[I];if(D[y.id]===void 0)continue;let z=D[y.id];for(let B in z)h(z[B].object),delete z[B];delete D[y.id]}}function C(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function r1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$n&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function a1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,M=S*4,_=p.clippingState||null;c.value=_,_=h(g,f,M,d);for(let w=0;w!==M;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function l1(i){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=Rs:a===Za&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ya||a===Za)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=4,Ff=[.125,.215,.35,.446,.526,.582],Ns=20,xh=new za,Bf=new fe,_h=null,vh=0,yh=0,Mh=!1,Us=(1+Math.sqrt(5))/2,Ar=1/Us,zf=[new U(-Us,Ar,0),new U(Us,Ar,0),new U(-Ar,0,Us),new U(Ar,0,Us),new U(0,Us,-Ar),new U(0,Us,Ar),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],c1=new U,Fl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=c1}=r;_h=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_h,vh,yh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,Ul(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_h=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Sr,format:Nn,colorSpace:bs,depthBuffer:!1},s=Of(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h1(r)),this._blurMaterial=u1(r,t,e)}return s}_compileMaterial(t){let e=new nn(this._lodPlanes[0],t);this._renderer.compile(e,xh)}_sceneToCubeUV(t,e,n,s,r){let c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Bf),u.toneMapping=Si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new to({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new nn(new yi,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(Bf),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let w=this._cubeSize;Ul(s,_*w,M>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rs||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ul(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,xh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zf[(s-r-1)%zf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nn(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let p=[],S=0;for(let E=0;E<Ns;++E){let C=E/x,v=Math.exp(-C*C/2);p.push(v),E===0?S+=v:E<m&&(S+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[s],w=3*_*(s>M-Er?s-M+Er:0),T=4*(this._cubeSize-_);Ul(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(u,xh)}};function h1(i){let t=[],e=[],n=[],s=i,r=i-Er+1+Ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Er?c=Ff[o-i+Er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,C=T>2?0:-1,v=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(v,x*g*T),M.set(f,m*g*T);let y=[T,T,T,T,T,T];_.set(y,p*g*T)}let w=new Ve;w.setAttribute("position",new ke(S,x)),w.setAttribute("uv",new ke(M,m)),w.setAttribute("faceIndex",new ke(_,p)),t.push(w),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Of(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u1(i,t,e){let n=new Float32Array(Ns),s=new U(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function kf(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Vf(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function f1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ya||c===Za,h=c===Rs||c===Is;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Fl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function d1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let M=0,_=S.length;M<_;M+=3){let w=S[M+0],T=S[M+1],E=S[M+2];f.push(w,T,T,E,E,w)}}else if(g!==void 0){let S=g.array;x=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){let w=M+0,T=M+1,E=M+2;f.push(w,T,T,E,E,w)}}else return;let m=new(uh(f)?no:eo)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function m1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x1(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*w*4*u),E=new Kr(T,_,w,u);E.type=$n,E.needsUpdate=!0;let C=M*4;for(let y=0;y<u;y++){let I=m[y],D=p[y],z=S[y],B=_*w*4*y;for(let Y=0;Y<I.count;Y++){let W=Y*C;d===!0&&(s.fromBufferAttribute(I,Y),T[B+W+0]=s.x,T[B+W+1]=s.y,T[B+W+2]=s.z,T[B+W+3]=0),g===!0&&(s.fromBufferAttribute(D,Y),T[B+W+4]=s.x,T[B+W+5]=s.y,T[B+W+6]=s.z,T[B+W+7]=0),x===!0&&(s.fromBufferAttribute(z,Y),T[B+W+8]=s.x,T[B+W+9]=s.y,T[B+W+10]=s.z,T[B+W+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ie(_,w)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var od=new an,Hf=new ro(1,1),ad=new Kr,ld=new ba,cd=new io,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),Ye(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),Ye(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),Ye(e,n)}}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hf.compareFunction=ch,r=Hf):r=od,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ld,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cd,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function z1(i){switch(i){case 5126:return v1;case 35664:return y1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return E1;case 35668:case 35672:return C1;case 35669:case 35673:return R1;case 5125:return I1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return B1}}function O1(i,t){i.uniform1fv(this.addr,t)}function k1(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function V1(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function G1(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W1(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X1(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function Y1(i,t){i.uniform2iv(this.addr,t)}function Z1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function Q1(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ld,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cd,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ad,r[o])}function sx(i){switch(i){case 5126:return O1;case 35664:return k1;case 35665:return V1;case 35666:return H1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z1(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(e,l===void 0?new Sh(a,i,t):new wh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Th(a),Zf(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);rx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ox=37297,ax=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new $t;function cx(i){he._getMatrix(Jf,he.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),a)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ux(i,t){let e;switch(t){case ff:e="Linear";break;case df:e="Reinhard";break;case pf:e="Cineon";break;case mf:e="ACESFilmic";break;case xf:e="AgX";break;case _f:e="Neutral";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new U;function fx(){he.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function px(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mo(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(gx,_x)}var xx=new Map;function _x(i,t){let e=Qt[t];if(e===void 0){let n=xx.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ah(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(vx,yx)}function yx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function bx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Is:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function wx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function Tx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ax(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Mx(e),l=bx(e),h=Sx(e),u=wx(e),f=Tx(e),d=dx(e),g=px(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Si?ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Ah(o),o=jf(o,e),o=Qf(o,e),a=Ah(a),a=jf(a,e),a=Qf(a,e),o=td(o),a=td(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+o,_=S+p+a,w=$f(s,s.VERTEX_SHADER,M),T=$f(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(T)||"",Y=D.trim(),W=z.trim(),J=B.trim(),H=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let lt=Kf(s,w,"vertex"),yt=Kf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+lt+`
`+yt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||J==="")&&(et=!1);et&&(I.diagnostics={runnable:H,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(w),s.deleteShader(T),C=new Cr(s,x),v=mx(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ox)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var Ex=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}};function Cx(i,t,e,n,s,r,o){let a=new Qr,c=new Eh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,I,D,z){let B=D.fog,Y=z.geometry,W=v.isMeshStandardMaterial?D.environment:null,J=(v.isMeshStandardMaterial?e:t).get(v.envMap||W),H=J&&J.mapping===po?J.image.height:null,et=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=lt!==void 0?lt.length:0,Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let ce,de,nt,V;if(et){let me=si[et];ce=me.vertexShader,de=me.fragmentShader}else ce=v.vertexShader,de=v.fragmentShader,c.update(v),nt=c.getVertexShaderID(v),V=c.getFragmentShaderID(v);let G=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),it=z.isInstancedMesh===!0,at=z.isBatchedMesh===!0,bt=!!v.map,Kt=!!v.matcap,P=!!J,qt=!!v.aoMap,Ct=!!v.lightMap,Mt=!!v.bumpMap,mt=!!v.normalMap,oe=!!v.displacementMap,xt=!!v.emissiveMap,zt=!!v.metalnessMap,Pe=!!v.roughnessMap,Ce=v.anisotropy>0,R=v.clearcoat>0,b=v.dispersion>0,k=v.iridescence>0,Z=v.sheen>0,tt=v.transmission>0,$=Ce&&!!v.anisotropyMap,Rt=R&&!!v.clearcoatMap,ut=R&&!!v.clearcoatNormalMap,Lt=R&&!!v.clearcoatRoughnessMap,Ut=k&&!!v.iridescenceMap,ct=k&&!!v.iridescenceThicknessMap,vt=Z&&!!v.sheenColorMap,Ht=Z&&!!v.sheenRoughnessMap,Nt=!!v.specularMap,gt=!!v.specularColorMap,Jt=!!v.specularIntensityMap,N=tt&&!!v.transmissionMap,ht=tt&&!!v.thicknessMap,ft=!!v.gradientMap,wt=!!v.alphaMap,st=v.alphaTest>0,j=!!v.alphaHash,At=!!v.extensions,Zt=Si;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Te={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:de,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:V,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:at,batchingColor:at&&z._colorsTexture!==null,instancing:it,instancingColor:it&&z.instanceColor!==null,instancingMorph:it&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:bs,alphaToCoverage:!!v.alphaToCoverage,map:bt,matcap:Kt,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:H,aoMap:qt,lightMap:Ct,bumpMap:Mt,normalMap:mt,displacementMap:f&&oe,emissiveMap:xt,normalMapObjectSpace:mt&&v.normalMapType===Sf,normalMapTangentSpace:mt&&v.normalMapType===bf,metalnessMap:zt,roughnessMap:Pe,anisotropy:Ce,anisotropyMap:$,clearcoat:R,clearcoatMap:Rt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Lt,dispersion:b,iridescence:k,iridescenceMap:Ut,iridescenceThicknessMap:ct,sheen:Z,sheenColorMap:vt,sheenRoughnessMap:Ht,specularMap:Nt,specularColorMap:gt,specularIntensityMap:Jt,transmission:tt,transmissionMap:N,thicknessMap:ht,gradientMap:ft,opaque:v.transparent===!1&&v.blending===ys&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:st,alphaHash:j,combine:v.combine,mapUv:bt&&x(v.map.channel),aoMapUv:qt&&x(v.aoMap.channel),lightMapUv:Ct&&x(v.lightMap.channel),bumpMapUv:Mt&&x(v.bumpMap.channel),normalMapUv:mt&&x(v.normalMap.channel),displacementMapUv:oe&&x(v.displacementMap.channel),emissiveMapUv:xt&&x(v.emissiveMap.channel),metalnessMapUv:zt&&x(v.metalnessMap.channel),roughnessMapUv:Pe&&x(v.roughnessMap.channel),anisotropyMapUv:$&&x(v.anisotropyMap.channel),clearcoatMapUv:Rt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(v.sheenRoughnessMap.channel),specularMapUv:Nt&&x(v.specularMap.channel),specularColorMapUv:gt&&x(v.specularColorMap.channel),specularIntensityMapUv:Jt&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:ht&&x(v.thicknessMap.channel),alphaMapUv:wt&&x(v.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(mt||Ce),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(bt||wt),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:bt&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===xe,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===xe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:At&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&v.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)y.push(I),y.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(S(y,v),M(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function S(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function M(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=g[v.type],I;if(y){let D=si[y];I=Uf.clone(D.uniforms)}else I=v.uniforms;return I}function w(v,y){let I;for(let D=0,z=h.length;D<z;D++){let B=h[D];if(B.cacheKey===y){I=B,++I.usedTimes;break}}return I===void 0&&(I=new Ax(i,y,v,r),h.push(I)),I}function T(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function E(v){c.remove(v)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function Rx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Ix),n.length>1&&n.sort(f||nd),s.length>1&&s.sort(f||nd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Px(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new id,i.set(n,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new fe};break;case"SpotLight":e={position:new U,direction:new U,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ux=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){let t=new Lx,e=Dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Ae,o=new Ae;function a(l){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,M=0,_=0,w=0,T=0,E=0;l.sort(Nx);for(let v=0,y=l.length;v<y;v++){let I=l[v],D=I.color,z=I.intensity,B=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*z,u+=D.g*z,f+=D.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);E++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,H=e.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(D).multiplyScalar(z),W.distance=B,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[x]=W;let J=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,J.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=J.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(D).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let J=I.shadow,H=e.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=E,n.version=Ux++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function sd(i){let t=new Fx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sd(i),t.set(s,[a])):r>=o.length?(a=new sd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`;function kx(i,t,e){let n=new ws,s=new ie,r=new ie,o=new Se,a=new Ea({depthPacking:Mf}),c=new Ca,l={},h=e.maxTextureSize,u={[_i]:ln,[ln]:_i,[mn]:mn},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:zx,fragmentShader:Ox}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let p=this.type;this.render=function(T,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(bi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==ni&&this.type===ni,B=p===ni&&this.type!==ni;for(let Y=0,W=T.length;Y<W;Y++){let J=T[Y],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();if(s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||z===!0||B===!0){let yt=this.type!==ni?{minFilter:pn,magFilter:pn}:{};H.map!==null&&H.map.dispose(),H.map=new Tn(s.x,s.y,yt),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let lt=H.getViewportCount();for(let yt=0;yt<lt;yt++){let Xt=H.getViewport(yt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),D.viewport(o),H.updateMatrices(J,yt),n=H.getFrustum(),_(E,C,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===ni&&S(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,I)};function S(T,E){let C=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,C,d,x,null)}function M(T,E,C,v){let y=null,I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=y.uuid,z=E.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let Y=B[z];Y===void 0&&(Y=y.clone(),B[z]=Y,E.addEventListener("dispose",w)),y=Y}if(y.visible=E.visible,y.wireframe=E.wireframe,v===ni?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=C}return y}function _(T,E,C,v,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===ni)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let z=t.update(T),B=T.material;if(Array.isArray(B)){let Y=z.groups;for(let W=0,J=Y.length;W<J;W++){let H=Y[W],et=B[H.materialIndex];if(et&&et.visible){let lt=M(T,et,v,y);T.onBeforeShadow(i,T,E,C,z,lt,H),i.renderBufferDirect(C,null,z,lt,T,H),T.onAfterShadow(i,T,E,C,z,lt,H)}}}else if(B.visible){let Y=M(T,B,v,y);T.onBeforeShadow(i,T,E,C,z,Y,null),i.renderBufferDirect(C,null,z,Y,T,null),T.onAfterShadow(i,T,E,C,z,Y,null)}}let D=T.children;for(let z=0,B=D.length;z<B;z++)_(D[z],E,C,v,y)}function w(T){T.target.removeEventListener("dispose",w);for(let C in l){let v=l[C],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Vx={[ka]:Va,[Ha]:Xa,[Ga]:qa,[Ms]:Wa,[Va]:ka,[Xa]:Ha,[qa]:Ga,[Wa]:Ms};function Hx(i,t){function e(){let N=!1,ht=new Se,ft=null,wt=new Se(0,0,0,0);return{setMask:function(st){ft!==st&&!N&&(i.colorMask(st,st,st,st),ft=st)},setLocked:function(st){N=st},setClear:function(st,j,At,Zt,Te){Te===!0&&(st*=Zt,j*=Zt,At*=Zt),ht.set(st,j,At,Zt),wt.equals(ht)===!1&&(i.clearColor(st,j,At,Zt),wt.copy(ht))},reset:function(){N=!1,ft=null,wt.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,ft=null,wt=null,st=null;return{setReversed:function(j){if(ht!==j){let At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ht=j;let Zt=st;st=null,this.setClear(Zt)}},getReversed:function(){return ht},setTest:function(j){j?G(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(j){ft!==j&&!N&&(i.depthMask(j),ft=j)},setFunc:function(j){if(ht&&(j=Vx[j]),wt!==j){switch(j){case ka:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=j}},setLocked:function(j){N=j},setClear:function(j){st!==j&&(ht&&(j=1-j),i.clearDepth(j),st=j)},reset:function(){N=!1,ft=null,wt=null,st=null,ht=!1}}}function s(){let N=!1,ht=null,ft=null,wt=null,st=null,j=null,At=null,Zt=null,Te=null;return{setTest:function(me){N||(me?G(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(me){ht!==me&&!N&&(i.stencilMask(me),ht=me)},setFunc:function(me,ui,Qn){(ft!==me||wt!==ui||st!==Qn)&&(i.stencilFunc(me,ui,Qn),ft=me,wt=ui,st=Qn)},setOp:function(me,ui,Qn){(j!==me||At!==ui||Zt!==Qn)&&(i.stencilOp(me,ui,Qn),j=me,At=ui,Zt=Qn)},setLocked:function(me){N=me},setClear:function(me){Te!==me&&(i.clearStencil(me),Te=me)},reset:function(){N=!1,ht=null,ft=null,wt=null,st=null,j=null,At=null,Zt=null,Te=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,M=null,_=null,w=null,T=null,E=new fe(0,0,0),C=0,v=!1,y=null,I=null,D=null,z=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=J>=2);let et=null,lt={},yt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),ce=new Se().fromArray(yt),de=new Se().fromArray(Xt);function nt(N,ht,ft,wt){let st=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<ft;At++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(ht+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return j}let V={};V[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Ms),Mt(!1),mt(Jc),G(i.CULL_FACE),qt(bi);function G(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Q(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function it(N,ht){return u[N]!==ht?(i.bindFramebuffer(N,ht),u[N]=ht,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function at(N,ht){let ft=d,wt=!1;if(N){ft=f.get(ht),ft===void 0&&(ft=[],f.set(ht,ft));let st=N.textures;if(ft.length!==st.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let j=0,At=st.length;j<At;j++)ft[j]=i.COLOR_ATTACHMENT0+j;ft.length=st.length,wt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ft)}function bt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Kt={[Vi]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};Kt[Zu]=i.MIN,Kt[$u]=i.MAX;let P={[Ju]:i.ZERO,[Ku]:i.ONE,[ju]:i.SRC_COLOR,[ma]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(N,ht,ft,wt,st,j,At,Zt,Te,me){if(N===bi){x===!0&&(Q(i.BLEND),x=!1);return}if(x===!1&&(G(i.BLEND),x=!0),N!==Xu){if(N!==m||me!==v){if((p!==Vi||_!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,_=Vi),me)switch(N){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,M=null,w=null,T=null,E.set(0,0,0),C=0,m=N,v=me}return}st=st||ht,j=j||ft,At=At||wt,(ht!==p||st!==_)&&(i.blendEquationSeparate(Kt[ht],Kt[st]),p=ht,_=st),(ft!==S||wt!==M||j!==w||At!==T)&&(i.blendFuncSeparate(P[ft],P[wt],P[j],P[At]),S=ft,M=wt,w=j,T=At),(Zt.equals(E)===!1||Te!==C)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Te),E.copy(Zt),C=Te),m=N,v=!1}function Ct(N,ht){N.side===mn?Q(i.CULL_FACE):G(i.CULL_FACE);let ft=N.side===ln;ht&&(ft=!ft),Mt(ft),N.blending===ys&&N.transparent===!1?qt(bi):qt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let wt=N.stencilWrite;a.setTest(wt),wt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function mt(N){N!==Hu?(G(i.CULL_FACE),N!==I&&(N===Jc?i.cullFace(i.BACK):N===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),I=N}function oe(N){N!==D&&(W&&i.lineWidth(N),D=N)}function xt(N,ht,ft){N?(G(i.POLYGON_OFFSET_FILL),(z!==ht||B!==ft)&&(i.polygonOffset(ht,ft),z=ht,B=ft)):Q(i.POLYGON_OFFSET_FILL)}function zt(N){N?G(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function Pe(N){N===void 0&&(N=i.TEXTURE0+Y-1),et!==N&&(i.activeTexture(N),et=N)}function Ce(N,ht,ft){ft===void 0&&(et===null?ft=i.TEXTURE0+Y-1:ft=et);let wt=lt[ft];wt===void 0&&(wt={type:void 0,texture:void 0},lt[ft]=wt),(wt.type!==N||wt.texture!==ht)&&(et!==ft&&(i.activeTexture(ft),et=ft),i.bindTexture(N,ht||V[N]),wt.type=N,wt.texture=ht)}function R(){let N=lt[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(N){ce.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ce.copy(N))}function Ht(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function Nt(N,ht){let ft=l.get(ht);ft===void 0&&(ft=new WeakMap,l.set(ht,ft));let wt=ft.get(N);wt===void 0&&(wt=i.getUniformBlockIndex(ht,N.name),ft.set(N,wt))}function gt(N,ht){let wt=l.get(ht).get(N);c.get(ht)!==wt&&(i.uniformBlockBinding(ht,wt,N.__bindingPointIndex),c.set(ht,wt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,lt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,M=null,_=null,w=null,T=null,E=new fe(0,0,0),C=0,v=!1,y=null,I=null,D=null,z=null,B=null,ce.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:Q,bindFramebuffer:it,drawBuffers:at,useProgram:bt,setBlending:qt,setMaterial:Ct,setFlipSided:Mt,setCullFace:mt,setLineWidth:oe,setPolygonOffset:xt,setScissorTest:zt,activeTexture:Pe,bindTexture:Ce,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Ut,texImage3D:ct,updateUBOMapping:Nt,uniformBlockBinding:gt,texStorage2D:ut,texStorage3D:Lt,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:Rt,scissor:vt,viewport:Ht,reset:Jt}}function Gx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):pr("canvas")}function x(R,b,k){let Z=1,tt=Ce(R);if((tt.width>k||tt.height>k)&&(Z=k/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(Z*tt.width),Rt=Math.floor(Z*tt.height);u===void 0&&(u=g($,Rt));let ut=b?g($,Rt):u;return ut.width=$,ut.height=Rt,ut.getContext("2d").drawImage(R,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Rt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,k,Z,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),b===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let Rt=tt?$r:he.getTransfer(Z);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Rt===xe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,b){let k;return R?b===null||b===$i||b===wr?k=i.DEPTH24_STENCIL8:b===$n?k=i.DEPTH32F_STENCIL8:b===br&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===wr?k=i.DEPTH_COMPONENT24:b===$n?k=i.DEPTH_COMPONENT32F:b===br&&(k=i.DEPTH_COMPONENT16),k}function w(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){let b=R.target;b.removeEventListener("dispose",T),C(b),b.isVideoTexture&&h.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),y(b)}function C(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,Z=f.get(k);if(Z){let tt=Z[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(R),Object.keys(Z).length===0&&f.delete(k)}n.remove(R)}function v(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,Z=f.get(k);delete Z[b.__cacheKey],o.memory.textures--}function y(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let tt=0;tt<b.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=R.textures;for(let Z=0,tt=k.length;Z<tt;Z++){let $=n.get(k[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(R)}let I=0;function D(){I=0}function z(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function B(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){let k=n.get(R);if(R.isVideoTexture&&zt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function W(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){V(k,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function J(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){V(k,R,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function H(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){G(k,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let et={[Hi]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},lt={[pn]:i.NEAREST,[vf]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},yt={[wf]:i.NEVER,[If]:i.ALWAYS,[Tf]:i.LESS,[ch]:i.LEQUAL,[Af]:i.EQUAL,[Rf]:i.GEQUAL,[Ef]:i.GREATER,[Cf]:i.NOTEQUAL};function Xt(R,b){if(b.type===$n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===wn||b.magFilter===$a||b.magFilter===mo||b.magFilter===Zi||b.minFilter===wn||b.minFilter===$a||b.minFilter===mo||b.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,et[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==mo&&b.minFilter!==Zi||b.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));let Z=b.source,tt=f.get(Z);tt===void 0&&(tt={},f.set(Z,tt));let $=B(b);if($!==R.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[$].usedTimes++;let Rt=tt[R.__cacheKey];Rt!==void 0&&(tt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&v(b)),R.__cacheKey=$,R.__webglTexture=tt[$].texture}return k}function de(R,b,k){return Math.floor(Math.floor(R/k)/b)}function nt(R,b,k,Z){let $=R.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,Z,b.data);else{$.sort((ct,vt)=>ct.start-vt.start);let Rt=0;for(let ct=1;ct<$.length;ct++){let vt=$[Rt],Ht=$[ct],Nt=vt.start+vt.count,gt=de(Ht.start,b.width,4),Jt=de(vt.start,b.width,4);Ht.start<=Nt+1&&gt===Jt&&de(Ht.start+Ht.count-1,b.width,4)===gt?vt.count=Math.max(vt.count,Ht.start+Ht.count-vt.start):(++Rt,$[Rt]=Ht)}$.length=Rt+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ct=0,vt=$.length;ct<vt;ct++){let Ht=$[ct],Nt=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),Jt=Nt%b.width,N=Math.floor(Nt/b.width),ht=gt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Jt,N,ht,ft,k,Z,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function V(R,b,k){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=ce(R,b),$=b.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+k);let Rt=n.get($);if($.version!==Rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let ut=he.getPrimaries(he.workingColorSpace),Lt=b.colorSpace===wi?null:he.getPrimaries(b.colorSpace),Ut=b.colorSpace===wi||ut===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ct=x(b.image,!1,s.maxTextureSize);ct=Pe(b,ct);let vt=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type),Nt=M(b.internalFormat,vt,Ht,b.colorSpace,b.isVideoTexture);Xt(Z,b);let gt,Jt=b.mipmaps,N=b.isVideoTexture!==!0,ht=Rt.__version===void 0||tt===!0,ft=$.dataReady,wt=w(b,ct);if(b.isDepthTexture)Nt=_(b.format===Tr,b.type),ht&&(N?e.texStorage2D(i.TEXTURE_2D,1,Nt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,vt,Ht,null));else if(b.isDataTexture)if(Jt.length>0){N&&ht&&e.texStorage2D(i.TEXTURE_2D,wt,Nt,Jt[0].width,Jt[0].height);for(let st=0,j=Jt.length;st<j;st++)gt=Jt[st],N?ft&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(i.TEXTURE_2D,st,Nt,gt.width,gt.height,0,vt,Ht,gt.data);b.generateMipmaps=!1}else N?(ht&&e.texStorage2D(i.TEXTURE_2D,wt,Nt,ct.width,ct.height),ft&&nt(b,ct,vt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,vt,Ht,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Nt,Jt[0].width,Jt[0].height,ct.depth);for(let st=0,j=Jt.length;st<j;st++)if(gt=Jt[st],b.format!==Nn)if(vt!==null)if(N){if(ft)if(b.layerUpdates.size>0){let At=gh(gt.width,gt.height,b.format,b.type);for(let Zt of b.layerUpdates){let Te=gt.data.subarray(Zt*At/gt.data.BYTES_PER_ELEMENT,(Zt+1)*At/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Zt,gt.width,gt.height,1,vt,Te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,ct.depth,vt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Nt,gt.width,gt.height,ct.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,ct.depth,vt,Ht,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Nt,gt.width,gt.height,ct.depth,0,vt,Ht,gt.data)}else{N&&ht&&e.texStorage2D(i.TEXTURE_2D,wt,Nt,Jt[0].width,Jt[0].height);for(let st=0,j=Jt.length;st<j;st++)gt=Jt[st],b.format!==Nn?vt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Nt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ft&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(i.TEXTURE_2D,st,Nt,gt.width,gt.height,0,vt,Ht,gt.data)}else if(b.isDataArrayTexture)if(N){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Nt,ct.width,ct.height,ct.depth),ft)if(b.layerUpdates.size>0){let st=gh(ct.width,ct.height,b.format,b.type);for(let j of b.layerUpdates){let At=ct.data.subarray(j*st/ct.data.BYTES_PER_ELEMENT,(j+1)*st/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ct.width,ct.height,1,vt,Ht,At)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,vt,Ht,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ct.width,ct.height,ct.depth,0,vt,Ht,ct.data);else if(b.isData3DTexture)N?(ht&&e.texStorage3D(i.TEXTURE_3D,wt,Nt,ct.width,ct.height,ct.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,vt,Ht,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ct.width,ct.height,ct.depth,0,vt,Ht,ct.data);else if(b.isFramebufferTexture){if(ht)if(N)e.texStorage2D(i.TEXTURE_2D,wt,Nt,ct.width,ct.height);else{let st=ct.width,j=ct.height;for(let At=0;At<wt;At++)e.texImage2D(i.TEXTURE_2D,At,Nt,st,j,0,vt,Ht,null),st>>=1,j>>=1}}else if(Jt.length>0){if(N&&ht){let st=Ce(Jt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Nt,st.width,st.height)}for(let st=0,j=Jt.length;st<j;st++)gt=Jt[st],N?ft&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,vt,Ht,gt):e.texImage2D(i.TEXTURE_2D,st,Nt,vt,Ht,gt);b.generateMipmaps=!1}else if(N){if(ht){let st=Ce(ct);e.texStorage2D(i.TEXTURE_2D,wt,Nt,st.width,st.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ht,ct)}else e.texImage2D(i.TEXTURE_2D,0,Nt,vt,Ht,ct);m(b)&&p(Z),Rt.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function G(R,b,k){if(b.image.length!==6)return;let Z=ce(R,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let $=n.get(tt);if(tt.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);let Rt=he.getPrimaries(he.workingColorSpace),ut=b.colorSpace===wi?null:he.getPrimaries(b.colorSpace),Lt=b.colorSpace===wi||Rt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ut=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!Ut&&!ct?vt[j]=x(b.image[j],!0,s.maxCubemapSize):vt[j]=ct?b.image[j].image:b.image[j],vt[j]=Pe(b,vt[j]);let Ht=vt[0],Nt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Jt=M(b.internalFormat,Nt,gt,b.colorSpace),N=b.isVideoTexture!==!0,ht=$.__version===void 0||Z===!0,ft=tt.dataReady,wt=w(b,Ht);Xt(i.TEXTURE_CUBE_MAP,b);let st;if(Ut){N&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Jt,Ht.width,Ht.height);for(let j=0;j<6;j++){st=vt[j].mipmaps;for(let At=0;At<st.length;At++){let Zt=st[At];b.format!==Nn?Nt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Zt.width,Zt.height,Nt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Zt.width,Zt.height,Nt,gt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Jt,Zt.width,Zt.height,0,Nt,gt,Zt.data)}}}else{if(st=b.mipmaps,N&&ht){st.length>0&&wt++;let j=Ce(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(ct){N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Nt,gt,vt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,vt[j].width,vt[j].height,0,Nt,gt,vt[j].data);for(let At=0;At<st.length;At++){let Te=st[At].image[j].image;N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Te.width,Te.height,Nt,gt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Jt,Te.width,Te.height,0,Nt,gt,Te.data)}}else{N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,gt,vt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Nt,gt,vt[j]);for(let At=0;At<st.length;At++){let Zt=st[At];N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Nt,gt,Zt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Jt,Nt,gt,Zt.image[j])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,k,Z,tt,$){let Rt=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),Lt=M(k.internalFormat,Rt,ut,k.colorSpace),Ut=n.get(b),ct=n.get(k);if(ct.__renderTarget=b,!Ut.__hasExternalTextures){let vt=Math.max(1,b.width>>$),Ht=Math.max(1,b.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,Lt,vt,Ht,b.depth,0,Rt,ut,null):e.texImage2D(tt,$,Lt,vt,Ht,0,Rt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,ct.__webglTexture,0,oe(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,ct.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let Z=b.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,$=_(b.stencilBuffer,tt),Rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=oe(b);xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,R)}else{let Z=b.textures;for(let tt=0;tt<Z.length;tt++){let $=Z[tt],Rt=r.convert($.format,$.colorSpace),ut=r.convert($.type),Lt=M($.internalFormat,Rt,ut,$.colorSpace),Ut=oe(b);k&&xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Lt,b.width,b.height):xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let tt=Z.__webglTexture,$=oe(b);if(b.depthTexture.format===dr)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Tr)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function bt(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?at(b.__webglFramebuffer[0],R):at(b.__webglFramebuffer,R)}else if(k){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),it(b.__webglDepthbuffer[Z],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(R,b,k){let Z=n.get(R);b!==void 0&&Q(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&bt(R)}function P(R){let b=R.texture,k=n.get(R),Z=n.get(b);R.addEventListener("dispose",E);let tt=R.textures,$=R.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)k.__webglFramebuffer[ut][Lt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ut=0,Lt=tt.length;ut<Lt;ut++){let Ut=n.get(tt[ut]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&xt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){let Lt=tt[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let Ut=r.convert(Lt.format,Lt.colorSpace),ct=r.convert(Lt.type),vt=M(Lt.internalFormat,Ut,ct,Lt.colorSpace,R.isXRRenderTarget===!0),Ht=oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,vt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),it(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Q(k.__webglFramebuffer[ut][Lt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt);else Q(k.__webglFramebuffer[ut],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,Lt=tt.length;ut<Lt;ut++){let Ut=tt[ut],ct=n.get(Ut),vt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,ct.__webglTexture),Xt(vt,Ut),Q(k.__webglFramebuffer,R,Ut,i.COLOR_ATTACHMENT0+ut,vt,0),m(Ut)&&p(vt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),Xt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Q(k.__webglFramebuffer[Lt],R,b,i.COLOR_ATTACHMENT0,ut,Lt);else Q(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ut,0);m(b)&&p(ut),e.unbindTexture()}R.depthBuffer&&bt(R)}function qt(R){let b=R.textures;for(let k=0,Z=b.length;k<Z;k++){let tt=b[k];if(m(tt)){let $=S(R),Rt=n.get(tt).__webglTexture;e.bindTexture($,Rt),p($),e.unbindTexture()}}}let Ct=[],Mt=[];function mt(R){if(R.samples>0){if(xt(R)===!1){let b=R.textures,k=R.width,Z=R.height,tt=i.COLOR_BUFFER_BIT,$=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(R),ut=b.length>1;if(ut)for(let Ut=0;Ut<b.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Lt=R.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ut=0;Ut<b.length;Ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ut]);let ct=n.get(b[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,tt,i.NEAREST),c===!0&&(Ct.length=0,Mt.length=0,Ct.push(i.COLOR_ATTACHMENT0+Ut),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ct.push($),Mt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Ut=0;Ut<b.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ut]);let ct=n.get(b[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function zt(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Pe(R,b){let k=R.colorSpace,Z=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==bs&&k!==wi&&(he.getTransfer(k)===xe?(Z!==Nn||tt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Kt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=xt}function Wx(i,t){function e(n,s=wi){let r,o=he.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Nn)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===lh)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===go||n===xo||n===_o||n===vo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Rl||n===Il||n===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Rh,p={},S=e.getContextAttributes(),M=null,_=null,w=[],T=[],E=new ie,C=null,v=new tn;v.viewport=new Se;let y=new tn;y.viewport=new Se;let I=[v,y],D=new Oa,z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let G=w[V];return G===void 0&&(G=new xr,w[V]=G),G.getTargetRaySpace()},this.getControllerGrip=function(V){let G=w[V];return G===void 0&&(G=new xr,w[V]=G),G.getGripSpace()},this.getHand=function(V){let G=w[V];return G===void 0&&(G=new xr,w[V]=G),G.getHandSpace()};function Y(V){let G=T.indexOf(V.inputSource);if(G===-1)return;let Q=w[G];Q!==void 0&&(Q.update(V.inputSource,V.frame,l||o),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let V=0;V<w.length;V++){let G=T[V];G!==null&&(T[V]=null,w[V].disconnect(G))}z=null,B=null,m.reset();for(let V in p)delete p[V];t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,it=null,at=null;S.depth&&(at=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=S.stencil?Tr:dr,it=S.stencil?wr:$i);let bt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Tn(f.textureWidth,f.textureHeight,{format:Nn,type:ii,depthTexture:new ro(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(V){for(let G=0;G<V.removed.length;G++){let Q=V.removed[G],it=T.indexOf(Q);it>=0&&(T[it]=null,w[it].disconnect(Q))}for(let G=0;G<V.added.length;G++){let Q=V.added[G],it=T.indexOf(Q);if(it===-1){for(let bt=0;bt<w.length;bt++)if(bt>=T.length){T.push(Q),it=bt;break}else if(T[bt]===null){T[bt]=Q,it=bt;break}if(it===-1)break}let at=w[it];at&&at.connect(Q)}}let H=new U,et=new U;function lt(V,G,Q){H.setFromMatrixPosition(G.matrixWorld),et.setFromMatrixPosition(Q.matrixWorld);let it=H.distanceTo(et),at=G.projectionMatrix.elements,bt=Q.projectionMatrix.elements,Kt=at[14]/(at[10]-1),P=at[14]/(at[10]+1),qt=(at[9]+1)/at[5],Ct=(at[9]-1)/at[5],Mt=(at[8]-1)/at[0],mt=(bt[8]+1)/bt[0],oe=Kt*Mt,xt=Kt*mt,zt=it/(-Mt+mt),Pe=zt*-Mt;if(G.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Pe),V.translateZ(zt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),at[10]===-1)V.projectionMatrix.copy(G.projectionMatrix),V.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Ce=Kt+zt,R=P+zt,b=oe-Pe,k=xt+(it-Pe),Z=qt*P/R*Ce,tt=Ct*P/R*Ce;V.projectionMatrix.makePerspective(b,k,Z,tt,Ce,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function yt(V,G){G===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(G.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let G=V.near,Q=V.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),D.near=y.near=v.near=G,D.far=y.far=v.far=Q,(z!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,B=D.far),D.layers.mask=V.layers.mask|6,v.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let it=V.parent,at=D.cameras;yt(D,it);for(let bt=0;bt<at.length;bt++)yt(at[bt],it);at.length===2?lt(D,v,y):D.projectionMatrix.copy(v.projectionMatrix),Xt(V,D,it)};function Xt(V,G,Q){Q===null?V.matrix.copy(G.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(G.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(G.projectionMatrix),V.projectionMatrixInverse.copy(G.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=va*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(V){return p[V]};let ce=null;function de(V,G){if(h=G.getViewerPose(l||o),g=G,h!==null){let Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let it=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,it=!0);for(let P=0;P<Q.length;P++){let qt=Q[P],Ct=null;if(d!==null)Ct=d.getViewport(qt);else{let mt=u.getViewSubImage(f,qt);Ct=mt.viewport,P===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let Mt=I[P];Mt===void 0&&(Mt=new tn,Mt.layers.enable(P),Mt.viewport=new Se,I[P]=Mt),Mt.matrix.fromArray(qt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(qt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),P===0&&(D.matrix.copy(Mt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),it===!0&&D.cameras.push(Mt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(Q[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<Q.length;P++){let qt=Q[P].camera;if(qt){let Ct=p[qt];Ct||(Ct=new oo,p[qt]=Ct);let Mt=u.getCameraImage(qt);Ct.sourceTexture=Mt}}}}for(let Q=0;Q<w.length;Q++){let it=T[Q],at=w[Q];it!==null&&at!==void 0&&at.update(it,G,l||o)}ce&&ce(V,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let nt=new rd;nt.setAnimationLoop(de),this.setAnimationLoop=function(V){ce=V},this.dispose=function(){}}},Ds=new ei,Yx=new Ae;function Zx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,_=S.envMapRotation;M&&(m.envMap.value=M,Ds.copy(_),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Ds)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let _=M.program;n.uniformBlockBinding(S,_)}function l(S,M){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(S,w);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function h(S){let M=u();S.__bindingPointIndex=M;let _=i.createBuffer(),w=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],_=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,E=_.length;T<E;T++){let C=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,y=C.length;v<y;v++){let I=C[v];if(d(I,T,v,w)===!0){let D=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],B=0;for(let Y=0;Y<z.length;Y++){let W=z[Y],J=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,D+B,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,_,w){let T=S.value,E=M+"_"+_;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let C=w[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(S){let M=S.uniforms,_=0,w=16;for(let E=0,C=M.length;E<C;E++){let v=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,I=v.length;y<I;y++){let D=v[y],z=Array.isArray(D.value)?D.value:[D.value];for(let B=0,Y=z.length;B<Y;B++){let W=z[B],J=x(W),H=_%w,et=H%J.boundary,lt=H+et;_+=et,lt!==0&&w-lt<J.storage&&(_+=w-lt),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=J.storage}}}let T=_%w;return T>0&&(_+=w-T),S.__size=_,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Bl=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Sn;let T=0,E=0,C=null,v=-1,y=null,I=new Se,D=new Se,z=null,B=new fe(0),Y=0,W=e.width,J=e.height,H=1,et=null,lt=null,yt=new Se(0,0,W,J),Xt=new Se(0,0,W,J),ce=!1,de=new ws,nt=!1,V=!1,G=new Ae,Q=new U,it=new Se,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Kt(){return C===null?H:1}let P=n;function qt(A,F){return e.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),P===null){let F="webgl2";if(P=qt(F,A),P===null)throw qt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ct,Mt,mt,oe,xt,zt,Pe,Ce,R,b,k,Z,tt,$,Rt,ut,Lt,Ut,ct,vt,Ht,Nt,gt,Jt;function N(){Ct=new d1(P),Ct.init(),Nt=new Wx(P,Ct),Mt=new o1(P,Ct,t,Nt),mt=new Hx(P,Ct),Mt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),oe=new g1(P),xt=new Rx,zt=new Gx(P,Ct,mt,xt,Mt,Nt,oe),Pe=new l1(_),Ce=new f1(_),R=new bm(P),gt=new s1(P,R),b=new p1(P,R,oe,gt),k=new _1(P,b,R,oe),ct=new x1(P,Mt,zt),ut=new a1(xt),Z=new Cx(_,Pe,Ce,Ct,Mt,gt,ut),tt=new Zx(_,xt),$=new Px,Rt=new Bx(Ct),Ut=new i1(_,Pe,Ce,mt,k,d,c),Lt=new kx(_,k,Mt),Jt=new $x(P,oe,Mt,mt),vt=new r1(P,Ct,oe),Ht=new m1(P,Ct,oe),oe.programs=Z.programs,_.capabilities=Mt,_.extensions=Ct,_.properties=xt,_.renderLists=$,_.shadowMap=Lt,_.state=mt,_.info=oe}N();let ht=new Ih(_,P);this.xr=ht,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(W,J,!1))},this.getSize=function(A){return A.set(W,J)},this.setSize=function(A,F,X=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,J=F,e.width=Math.floor(A*H),e.height=Math.floor(F*H),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(W*H,J*H).floor()},this.setDrawingBufferSize=function(A,F,X){W=A,J=F,H=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,F,X,q){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,F,X,q),mt.viewport(I.copy(yt).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,F,X,q){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,F,X,q),mt.scissor(D.copy(Xt).multiplyScalar(H).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){mt.setScissorTest(ce=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let q=0;if(A){let O=!1;if(C!==null){let rt=C.texture.format;O=rt===il||rt===nl||rt===el}if(O){let rt=C.texture.type,_t=rt===ii||rt===$i||rt===br||rt===wr||rt===ja||rt===Qa,Tt=Ut.getClearColor(),St=Ut.getClearAlpha(),Vt=Tt.r,Gt=Tt.g,Ot=Tt.b;_t?(g[0]=Vt,g[1]=Gt,g[2]=Ot,g[3]=St,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Vt,x[1]=Gt,x[2]=Ot,x[3]=St,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ut.dispose(),$.dispose(),Rt.dispose(),xt.dispose(),Pe.dispose(),Ce.dispose(),k.dispose(),gt.dispose(),Jt.dispose(),Z.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Qn),ht.removeEventListener("sessionend",mu),fs.stop()};function ft(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=oe.autoReset,F=Lt.enabled,X=Lt.autoUpdate,q=Lt.needsUpdate,O=Lt.type;N(),oe.autoReset=A,Lt.enabled=F,Lt.autoUpdate=X,Lt.needsUpdate=q,Lt.type=O}function st(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){let F=A.target;F.removeEventListener("dispose",j),At(F)}function At(A){Zt(A),xt.remove(A)}function Zt(A){let F=xt.get(A).programs;F!==void 0&&(F.forEach(function(X){Z.releaseProgram(X)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,q,O,rt){F===null&&(F=at);let _t=O.isMesh&&O.matrixWorld.determinant()<0,Tt=Ip(A,F,X,q,O);mt.setMaterial(q,_t);let St=X.index,Vt=1;if(q.wireframe===!0){if(St=b.getWireframeAttribute(X),St===void 0)return;Vt=2}let Gt=X.drawRange,Ot=X.attributes.position,ne=Gt.start*Vt,ve=(Gt.start+Gt.count)*Vt;rt!==null&&(ne=Math.max(ne,rt.start*Vt),ve=Math.min(ve,(rt.start+rt.count)*Vt)),St!==null?(ne=Math.max(ne,0),ve=Math.min(ve,St.count)):Ot!=null&&(ne=Math.max(ne,0),ve=Math.min(ve,Ot.count));let Fe=ve-ne;if(Fe<0||Fe===1/0)return;gt.setup(O,q,Tt,X,St);let Re,be=vt;if(St!==null&&(Re=R.get(St),be=Ht,be.setIndex(Re)),O.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*Kt()),be.setMode(P.LINES)):be.setMode(P.TRIANGLES);else if(O.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),mt.setLineWidth(kt*Kt()),O.isLineSegments?be.setMode(P.LINES):O.isLineLoop?be.setMode(P.LINE_LOOP):be.setMode(P.LINE_STRIP)}else O.isPoints?be.setMode(P.POINTS):O.isSprite&&be.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))be.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let kt=O._multiDrawStarts,Le=O._multiDrawCounts,ue=O._multiDrawCount,vn=St?R.get(St).bytesPerElement:1,Ks=xt.get(q).currentProgram.getUniforms();for(let yn=0;yn<ue;yn++)Ks.setValue(P,"_gl_DrawID",yn),be.render(kt[yn]/vn,Le[yn])}else if(O.isInstancedMesh)be.renderInstances(ne,Fe,O.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,kt);be.renderInstances(ne,Fe,Le)}else be.render(ne,Fe)};function Te(A,F,X){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Wo(A,F,X),A.side=_i,A.needsUpdate=!0,Wo(A,F,X),A.side=mn):Wo(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),p=Rt.get(X),p.init(F),M.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==X&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let q=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){let Tt=rt[_t];Te(Tt,X,O),q.add(Tt)}else Te(rt,X,O),q.add(rt)}),p=M.pop(),q},this.compileAsync=function(A,F,X=null){let q=this.compile(A,F,X);return new Promise(O=>{function rt(){if(q.forEach(function(_t){xt.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){O(A);return}setTimeout(rt,10)}Ct.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let me=null;function ui(A){me&&me(A)}function Qn(){fs.stop()}function mu(){fs.start()}let fs=new rd;fs.setAnimationLoop(ui),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(A){me=A,ht.setAnimationLoop(A),A===null?fs.stop():fs.start()},ht.addEventListener("sessionstart",Qn),ht.addEventListener("sessionend",mu),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,C),p=Rt.get(A,M.length),p.init(F),M.push(p),G.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),de.setFromProjectionMatrix(G,Yn,F.reversedDepth),V=this.localClippingEnabled,nt=ut.init(this.clippingPlanes,V),m=$.get(A,S.length),m.init(),S.push(m),ht.enabled===!0&&ht.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();rt!==null&&mc(rt,F,-1/0,_.sortObjects)}mc(A,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,lt),bt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,bt&&Ut.addToRenderList(m,A),this.info.render.frame++,nt===!0&&ut.beginShadows();let X=p.state.shadowsArray;Lt.render(X,A,F),nt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let rt=F.cameras;if(O.length>0)for(let _t=0,Tt=rt.length;_t<Tt;_t++){let St=rt[_t];xu(q,O,A,St)}bt&&Ut.render(A);for(let _t=0,Tt=rt.length;_t<Tt;_t++){let St=rt[_t];gu(m,A,St,St.viewport)}}else O.length>0&&xu(q,O,A,F),bt&&Ut.render(A),gu(m,A,F);C!==null&&E===0&&(zt.updateMultisampleRenderTarget(C),zt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,F),gt.resetDefaultState(),v=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],nt===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function mc(A,F,X,q){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||de.intersectsSprite(A)){q&&it.setFromMatrixPosition(A.matrixWorld).applyMatrix4(G);let _t=k.update(A),Tt=A.material;Tt.visible&&m.push(A,_t,Tt,X,it.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||de.intersectsObject(A))){let _t=k.update(A),Tt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),it.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),it.copy(_t.boundingSphere.center)),it.applyMatrix4(A.matrixWorld).applyMatrix4(G)),Array.isArray(Tt)){let St=_t.groups;for(let Vt=0,Gt=St.length;Vt<Gt;Vt++){let Ot=St[Vt],ne=Tt[Ot.materialIndex];ne&&ne.visible&&m.push(A,_t,ne,X,it.z,Ot)}}else Tt.visible&&m.push(A,_t,Tt,X,it.z,null)}}let rt=A.children;for(let _t=0,Tt=rt.length;_t<Tt;_t++)mc(rt[_t],F,X,q)}function gu(A,F,X,q){let O=A.opaque,rt=A.transmissive,_t=A.transparent;p.setupLightsView(X),nt===!0&&ut.setGlobalState(_.clippingPlanes,X),q&&mt.viewport(I.copy(q)),O.length>0&&Go(O,F,X),rt.length>0&&Go(rt,F,X),_t.length>0&&Go(_t,F,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function xu(A,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?Sr:ii,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],_t=q.viewport||I;rt.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);let Tt=_.getRenderTarget(),St=_.getActiveCubeFace(),Vt=_.getActiveMipmapLevel();_.setRenderTarget(rt),_.getClearColor(B),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),bt&&Ut.render(X);let Gt=_.toneMapping;_.toneMapping=Si;let Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),nt===!0&&ut.setGlobalState(_.clippingPlanes,q),Go(A,X,q),zt.updateMultisampleRenderTarget(rt),zt.updateRenderTargetMipmap(rt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ve=0,Fe=F.length;ve<Fe;ve++){let Re=F[ve],be=Re.object,kt=Re.geometry,Le=Re.material,ue=Re.group;if(Le.side===mn&&be.layers.test(q.layers)){let vn=Le.side;Le.side=ln,Le.needsUpdate=!0,_u(be,X,q,kt,Le,ue),Le.side=vn,Le.needsUpdate=!0,ne=!0}}ne===!0&&(zt.updateMultisampleRenderTarget(rt),zt.updateRenderTargetMipmap(rt))}_.setRenderTarget(Tt,St,Vt),_.setClearColor(B,Y),Ot!==void 0&&(q.viewport=Ot),_.toneMapping=Gt}function Go(A,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,rt=A.length;O<rt;O++){let _t=A[O],Tt=_t.object,St=_t.geometry,Vt=_t.group,Gt=_t.material;Gt.allowOverride===!0&&q!==null&&(Gt=q),Tt.layers.test(X.layers)&&_u(Tt,F,X,St,Gt,Vt)}}function _u(A,F,X,q,O,rt){A.onBeforeRender(_,F,X,q,O,rt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,F,X,q,A,rt),O.transparent===!0&&O.side===mn&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,_.renderBufferDirect(X,F,q,O,A,rt),O.side=_i,O.needsUpdate=!0,_.renderBufferDirect(X,F,q,O,A,rt),O.side=mn):_.renderBufferDirect(X,F,q,O,A,rt),A.onAfterRender(_,F,X,q,O,rt)}function Wo(A,F,X){F.isScene!==!0&&(F=at);let q=xt.get(A),O=p.state.lights,rt=p.state.shadowsArray,_t=O.state.version,Tt=Z.getParameters(A,O.state,rt,F,X),St=Z.getProgramCacheKey(Tt),Vt=q.programs;q.environment=A.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(A.isMeshStandardMaterial?Ce:Pe).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",j),Vt=new Map,q.programs=Vt);let Gt=Vt.get(St);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===_t)return yu(A,Tt),Gt}else Tt.uniforms=Z.getUniforms(A),A.onBeforeCompile(Tt,_),Gt=Z.acquireProgram(Tt,St),Vt.set(St,Gt),q.uniforms=Tt.uniforms;let Ot=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=ut.uniform),yu(A,Tt),q.needsLights=Lp(A),q.lightsStateVersion=_t,q.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function vu(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function yu(A,F){let X=xt.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ip(A,F,X,q,O){F.isScene!==!0&&(F=at),zt.resetTextureUnits();let rt=F.fog,_t=q.isMeshStandardMaterial?F.environment:null,Tt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bs,St=(q.isMeshStandardMaterial?Ce:Pe).get(q.envMap||_t),Vt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color,Fe=Si;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let Re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=Re!==void 0?Re.length:0,kt=xt.get(q),Le=p.state.lights;if(nt===!0&&(V===!0||A!==y)){let on=A===y&&q.id===v;ut.setState(q,A,on)}let ue=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Le.state.version||kt.outputColorSpace!==Tt||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==St||q.fog===!0&&kt.fog!==rt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==Ot||kt.morphNormals!==ne||kt.morphColors!==ve||kt.toneMapping!==Fe||kt.morphTargetsCount!==be)&&(ue=!0):(ue=!0,kt.__version=q.version);let vn=kt.currentProgram;ue===!0&&(vn=Wo(q,F,O));let Ks=!1,yn=!1,kr=!1,De=vn.getUniforms(),In=kt.uniforms;if(mt.useProgram(vn.program)&&(Ks=!0,yn=!0,kr=!0),q.id!==v&&(v=q.id,yn=!0),Ks||y!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),De.setValue(P,"projectionMatrix",A.projectionMatrix),De.setValue(P,"viewMatrix",A.matrixWorldInverse);let fn=De.map.cameraPosition;fn!==void 0&&fn.setValue(P,Q.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&De.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&De.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,yn=!0,kr=!0)}if(O.isSkinnedMesh){De.setOptional(P,O,"bindMatrix"),De.setOptional(P,O,"bindMatrixInverse");let on=O.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),De.setValue(P,"boneTexture",on.boneTexture,zt))}O.isBatchedMesh&&(De.setOptional(P,O,"batchingTexture"),De.setValue(P,"batchingTexture",O._matricesTexture,zt),De.setOptional(P,O,"batchingIdTexture"),De.setValue(P,"batchingIdTexture",O._indirectTexture,zt),De.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&De.setValue(P,"batchingColorTexture",O._colorsTexture,zt));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ct.update(O,X,vn),(yn||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,De.setValue(P,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(In.envMap.value=St,In.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(In.envMapIntensity.value=F.environmentIntensity),yn&&(De.setValue(P,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Pp(In,kr),rt&&q.fog===!0&&tt.refreshFogUniforms(In,rt),tt.refreshMaterialUniforms(In,q,H,J,p.state.transmissionRenderTarget[A.id]),Cr.upload(P,vu(kt),In,zt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cr.upload(P,vu(kt),In,zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&De.setValue(P,"center",O.center),De.setValue(P,"modelViewMatrix",O.modelViewMatrix),De.setValue(P,"normalMatrix",O.normalMatrix),De.setValue(P,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let on=q.uniformsGroups;for(let fn=0,gc=on.length;fn<gc;fn++){let ds=on[fn];Jt.update(ds,vn),Jt.bind(ds,vn)}}return vn}function Pp(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Lp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,X){let q=xt.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),xt.get(A.texture).__webglTexture=F,xt.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=xt.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Dp=P.createFramebuffer();this.setRenderTarget=function(A,F=0,X=0){C=A,T=F,E=X;let q=!0,O=null,rt=!1,_t=!1;if(A){let St=xt.get(A);if(St.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)zt.setupRenderTarget(A);else if(St.__hasExternalTextures)zt.rebindTextures(A,xt.get(A.texture).__webglTexture,xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(St.__boundDepthTexture!==Ot){if(Ot!==null&&xt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(A)}}let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);let Gt=xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][X]:O=Gt[F],rt=!0):A.samples>0&&zt.useMultisampledRTT(A)===!1?O=xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[X]:O=Gt,I.copy(A.viewport),D.copy(A.scissor),z=A.scissorTest}else I.copy(yt).multiplyScalar(H).floor(),D.copy(Xt).multiplyScalar(H).floor(),z=ce;if(X!==0&&(O=Dp),mt.bindFramebuffer(P.FRAMEBUFFER,O)&&q&&mt.drawBuffers(A,O),mt.viewport(I),mt.scissor(D),mt.setScissorTest(z),rt){let St=xt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,X)}else if(_t){let St=F;for(let Vt=0;Vt<A.textures.length;Vt++){let Gt=xt.get(A.textures[Vt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,X,St)}}else if(A!==null&&X!==0){let St=xt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,St.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(A,F,X,q,O,rt,_t,Tt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){mt.bindFramebuffer(P.FRAMEBUFFER,St);try{let Vt=A.textures[Tt],Gt=Vt.format,Ot=Vt.type;if(!Mt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-q&&X>=0&&X<=A.height-O&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(F,X,q,O,Nt.convert(Gt),Nt.convert(Ot),rt))}finally{let Vt=C!==null?xt.get(C).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,q,O,rt,_t,Tt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St)if(F>=0&&F<=A.width-q&&X>=0&&X<=A.height-O){mt.bindFramebuffer(P.FRAMEBUFFER,St);let Vt=A.textures[Tt],Gt=Vt.format,Ot=Vt.type;if(!Mt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.bufferData(P.PIXEL_PACK_BUFFER,rt.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(F,X,q,O,Nt.convert(Gt),Nt.convert(Ot),0);let ve=C!==null?xt.get(C).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,ve);let Fe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lf(P,Fe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,rt),P.deleteBuffer(ne),P.deleteSync(Fe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let q=Math.pow(2,-X),O=Math.floor(A.image.width*q),rt=Math.floor(A.image.height*q),_t=F!==null?F.x:0,Tt=F!==null?F.y:0;zt.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,_t,Tt,O,rt),mt.unbindTexture()};let Up=P.createFramebuffer(),Np=P.createFramebuffer();this.copyTextureToTexture=function(A,F,X=null,q=null,O=0,rt=null){rt===null&&(O!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let _t,Tt,St,Vt,Gt,Ot,ne,ve,Fe,Re=A.isCompressedTexture?A.mipmaps[rt]:A.image;if(X!==null)_t=X.max.x-X.min.x,Tt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Vt=X.min.x,Gt=X.min.y,Ot=X.isBox3?X.min.z:0;else{let Pn=Math.pow(2,-O);_t=Math.floor(Re.width*Pn),Tt=Math.floor(Re.height*Pn),A.isDataArrayTexture?St=Re.depth:A.isData3DTexture?St=Math.floor(Re.depth*Pn):St=1,Vt=0,Gt=0,Ot=0}q!==null?(ne=q.x,ve=q.y,Fe=q.z):(ne=0,ve=0,Fe=0);let be=Nt.convert(F.format),kt=Nt.convert(F.type),Le;F.isData3DTexture?(zt.setTexture3D(F,0),Le=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(zt.setTexture2DArray(F,0),Le=P.TEXTURE_2D_ARRAY):(zt.setTexture2D(F,0),Le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let ue=P.getParameter(P.UNPACK_ROW_LENGTH),vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ks=P.getParameter(P.UNPACK_SKIP_PIXELS),yn=P.getParameter(P.UNPACK_SKIP_ROWS),kr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ot);let De=A.isDataArrayTexture||A.isData3DTexture,In=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let Pn=xt.get(A),on=xt.get(F),fn=xt.get(Pn.__renderTarget),gc=xt.get(on.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let ds=0;ds<St;ds++)De&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(A).__webglTexture,O,Ot+ds),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,rt,Fe+ds)),P.blitFramebuffer(Vt,Gt,_t,Tt,ne,ve,_t,Tt,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||xt.has(A)){let Pn=xt.get(A),on=xt.get(F);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Up),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Np);for(let fn=0;fn<St;fn++)De?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pn.__webglTexture,O,Ot+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pn.__webglTexture,O),In?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,rt,Fe+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,rt),O!==0?P.blitFramebuffer(Vt,Gt,_t,Tt,ne,ve,_t,Tt,P.COLOR_BUFFER_BIT,P.NEAREST):In?P.copyTexSubImage3D(Le,rt,ne,ve,Fe+fn,Vt,Gt,_t,Tt):P.copyTexSubImage2D(Le,rt,ne,ve,Vt,Gt,_t,Tt);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Le,rt,ne,ve,Fe,_t,Tt,St,be,kt,Re.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,rt,ne,ve,Fe,_t,Tt,St,be,Re.data):P.texSubImage3D(Le,rt,ne,ve,Fe,_t,Tt,St,be,kt,Re):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,rt,ne,ve,_t,Tt,be,kt,Re.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,rt,ne,ve,Re.width,Re.height,be,Re.data):P.texSubImage2D(P.TEXTURE_2D,rt,ne,ve,_t,Tt,be,kt,Re);P.pixelStorei(P.UNPACK_ROW_LENGTH,ue),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ks),P.pixelStorei(P.UNPACK_SKIP_ROWS,yn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,kr),rt===0&&F.generateMipmaps&&P.generateMipmap(Le),mt.unbindTexture()},this.initRenderTarget=function(A){xt.get(A).__webglFramebuffer===void 0&&zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?zt.setTextureCube(A,0):A.isData3DTexture?zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?zt.setTexture2DArray(A,0):zt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var hd={reef:{file:"sunlit-coral-reefs",title:"Sunlit Coral Reefs \u2460",start:1,end:124.64,gain:.86},reef2:{file:"sunlit-coral-reefs-2",title:"Sunlit Coral Reefs \u2461",start:.9,end:85.2,gain:.95},abyss:{file:"sunlit-abyss",title:"Sunlit Abyss",start:2.84,end:214.64,gain:.81},arc:{file:"blue-arc-reef",title:"Blue Arc \xB7 \uC0B0\uD638 \uC815\uC6D0",start:.24,end:72.24,gain:.73},open:{file:"blue-arc-sea",title:"Blue Arc \xB7 \uBA3C\uBC14\uB2E4",start:.24,end:72.24,gain:.81}};function ud(i,t,e){return i!=="auto"?i:e==="night"||["\uACE0\uB300 \uBC14\uB2E4","\uBA3C\uBC14\uB2E4","\uACE0\uB798 \uD574\uC5ED"].includes(t)?"abyss":"reef"}function fd(i,t,e){let n=i.createGain();n.connect(t);let s=null,r=null;function o(){if(!s)return;let{source:c,gain:l}=s;l.gain.setTargetAtTime(0,i.currentTime,.34),c.stop(i.currentTime+2.5),s=null}async function a(c){if(r?.key===c)return;if(r?.abort.abort(),r=null,c==="water"){o(),e("\uBC14\uB2E4 \uC18C\uB9AC\uB9CC",!1);return}if(s?.key===c){e(hd[c].title,!0);return}let l=hd[c],h={key:c,abort:new AbortController};r=h,e(l.title+" \uBD88\uB7EC\uC624\uB294 \uC911",!!s);try{let u=await fetch("./assets/"+l.file+".mp3",{signal:h.abort.signal});if(!u.ok)throw new Error("HTTP "+u.status);let f=await u.arrayBuffer();if(r!==h)return;let d=await i.decodeAudioData(f);if(r!==h)return;if(d.duration<l.end)throw new Error("Incomplete music file");let g=i.createBufferSource(),x=i.createGain();g.buffer=d,g.loop=!0,g.loopStart=l.start,g.loopEnd=l.end,g.connect(x).connect(n),g.onended=()=>{g.disconnect(),x.disconnect()};let m=i.currentTime;x.gain.value=0,x.gain.setTargetAtTime(l.gain,m,s?.54:.17),g.start(m,.24),o(),s={key:c,source:g,gain:x},e(l.title,!0)}catch(u){if(r!==h)return;console.warn(l.title,u),o(),e("\uC7AC\uC0DD \uC2E4\uD328 \xB7 \uACE1\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD558\uC138\uC694",!1)}finally{r===h&&(r=null)}}return{select:a,volume(c){n.gain.setTargetAtTime(c,i.currentTime,.06)}}}var{floor:Ki,min:Xe,max:ae,sqrt:Ji,abs:Os,sin:He,cos:Fn}=Math;function ks(i,t,e){let n=Xe(1,ae(0,(e-i)/(t-i)));return n*n*(3-2*n)}var bo=4,We=512,Ol=We/2,kl=class{constructor(t,e){this.sand=t,this.center=e,this.columns=[],this.heights=new Float32Array(We*We).fill(t-10)}column(t,e,n,s,r){this.columns.push({x:t,z:e,y:n,hi:s,r,owner:this})}add(t,e=t.geometry.index?.count??t.geometry.attributes.position.count){t.updateMatrix();let n=t.geometry.attributes.position.array,s=t.matrix.elements,r=this.heights,o=t.geometry.index?.array;for(let a=0;a<e;a+=3){let c=o?ae(n[3*o[a]+1],n[3*o[a+1]+1],n[3*o[a+2]+1]):ae(n[3*a+1],n[3*a+4],n[3*a+7]);if(c<=this.sand)continue;let l=We,h=0,u=We,f=0;for(let d=a;d<a+3;d++){let g=3*(o?o[d]:d),x=Ki((s[0]*n[g]+s[8]*n[g+2]+s[12]-this.center)*bo)+Ol,m=Ki((s[2]*n[g]+s[10]*n[g+2]+s[14])*bo)+Ol;l=Xe(l,x),h=ae(h,x),u=Xe(u,m),f=ae(f,m)}l=ae(0,l),h=Xe(h,We-1);for(let d=ae(0,u);d<=Xe(f,We-1);d++)for(let g=d*We+l;g<=d*We+h;g++)r[g]=ae(r[g],c)}}bake(){let t=this.heights,e=1/bo,n=Math.SQRT2*e;for(let s of[1,-1]){let r=s>0?We+1:t.length-We-2;for(let o=r;o>=We+1&&o<t.length-We-1;o+=s){let a=o-s*We;t[o]=ae(t[o],ae(t[o-s],t[a])-e,ae(t[a-1],t[a+1])-n)}}}at(t,e){let n=(t-this.center)*bo+Ol-.5,s=e*bo+Ol-.5,r=Ki(n),o=Ki(s);if(r<0||o<0||r>=We-1||o>=We-1)return this.sand-10;let a=o*We+r,c=this.heights,l=c[a]+(n-r)*(c[a+1]-c[a]),h=c[a+We]+(n-r)*(c[a+We+1]-c[a+We]);return l+(s-o)*(h-l)}},Lh=new WeakMap;function Kx(i,t){if(Lh.has(i))return Lh.get(i);let e=i.attributes.position.array,n=i.boundingBox,s=t==="turtle"?i.attributes.tint.array:null,r=n.max.x-n.min.x,o=r/(t==="ribbon"?20:t==="ray"||t==="marlin"?15:t==="mola"?6:11),a=new Map;for(let l=0;l<e.length;l+=3){let h=e[l],u=e[l+1],f=e[l+2],d=s&&s[l]===3,g=Math.round(h/o)+64*Math.round(u/o)+4096*Math.round(f/o)+(d?1e6:0),x=a.get(g);x||(x={x:h,y:u,z:f,u:h,v:u,w:f,q:0,n:0},a.set(g,x)),d&&(x.q+=s[l+2],x.n++),x.x=Xe(x.x,h),x.y=Xe(x.y,u),x.z=Xe(x.z,f),x.u=ae(x.u,h),x.v=ae(x.v,u),x.w=ae(x.w,f)}let c=[];for(let{x:l,y:h,z:u,u:f,v:d,w:g,q:x,n:m}of a.values()){let p=.5*Math.hypot(f-l,d-h,g-u)+r*.012;c.push({x:(l+f)/2,y:(h+d)/2,z:(u+g)/2,r:p,flipper:m?x/m:null})}return Lh.set(i,c),c}function pd(i,t){let{o:e}=i,n=Kx(e.geometry,t).map(s=>md(s,s.r*e.scale.x+.05));return gd(t,n,i.length)}function md(i,t){return{local:i,r:t,offset:new U,x:0,y:0,z:0,hi:0,owner:null}}var jx=0;function gd(i,t,e){let n=t.reduce((o,a)=>ae(o,a.r),0),s=i==="fish"?n:i==="turtle"||i==="mola"?e*.37:i==="ray"?e*.34:.055+e*(i==="marlin"?.079:i==="ribbon"?.042:.127),r={kind:i,balls:t,shift:new U,drift:new U,time:-1,length:e,girth:s,half:ae(0,e*.48-s*.68),position:new U,cruise:new U,velocity:new U,axis:new U,bend:new U,lane:new U,partner:null,next:null,avoid:new U,target:new U,facing:new Dn,planAt:0,phase:jx++%5/5,margin:Xe(.24,.023+n*.6)};for(let o of t)o.owner=r;return r}function Dh(i,t=.235){return gd("fish",[-.38,-.035,.31].map((e,n)=>md({x:e*i,y:0,z:0},i*(n===1?t:ae(.219,t*.9))+.024)),i)}function Qx(i,t,e,n){let s=e*21,r=n*(1.86+.093*Fn(s))+s,o=Math.sign(i.z),a=r+.106*o+.18*He(r*.51),c=.08+.92*ks(-.79,.33,He(r*.296+.8)),l=ks(.08,.52,t),h=a-.76*t*t,u=(-.1+.64*c*Fn(h-.42))*l,f=.2+.06*He(t*3)-.155*t*t,d=i.x-f,g=i.y+.028;i.x=f+d*Fn(u)-g*He(u),i.y=-.028+d*He(u)+g*Fn(u);for(let S=3;S>=0;S--){let M=.094+.385*S/4,_=a-1.26*S/4,w=S===0?-.19+c*(.87*He(_)+.095*He(2*_)):.061-c*.26*Fn(_),T=o*w*ks(-.036,.04,Os(i.z)-M),E=i.y+.026,C=i.z-o*M;i.y=-.026+E*Fn(T)+C*He(T),i.z=o*M-E*He(T)+C*Fn(T)}let x=o*l*(.12+.24*c*Fn(h-.3)),m=i.x-.194,p=i.z-.09*o;i.x=.194+m*Fn(x)-p*He(x),i.z=.09*o+m*He(x)+p*Fn(x)}function t_(i,t,e){let n=i.kind,s=t.scale.x,r=t.userData.spine;if(n==="fish"){let{x,y:m,z:p,w:S}=t.quaternion,M=1-2*(m*m+p*p),_=2*(x*m+S*p),w=2*(x*p-S*m);for(let T of i.balls)T.offset.set(M*T.local.x,_*T.local.x,w*T.local.x);return}let o=t.geometry.userData.stroke,a=t.userData.attack,c=n==="whale",l=n==="blue",h=n==="orca",u=n==="mega",f=n==="shark"||c||l||n==="ribbon",d=0,g=0;if(o)d=e*o[0]*(.98+.056*He(s*47))+s*194+.34*He(e*1.36+s);else if(f){let x=a?2.42:c?.89:l?.66:2.74;g=a?.104*(1+a.y*.63):c?.099:l?.071:.086,d=e*x*(.92+.12*He(44*s))+s*188+.37*He(.99*e+s*22)}else(u||h||n==="liv")&&(d=e*(h?1.65:u?1.17:.92)+.54*He(.53*e)+(h?1.3:u?2.7:.7),g=(u?.082:h?.102:.078)*(.74+.26*Fn(.47*e)));for(let x of i.balls){let{x:m,y:p,z:S}=x.local,M=x.offset.set(m,p,S);if(o){let _=.5-m,w=ae(0,_-o[2]);M.z+=o[1]*(w*w+.009)*He(d-o[3]*_)}else if(n==="turtle"&&x.local.flipper!==null)Qx(M,x.local.flipper,s,e);else if(n==="ray"){let _=Os(S)/1.79,w=ae(0,-m);M.y+=.758*_*_*He(e*1.19-2.7*_+m*.72+t.position.x*.11)+r.z*w*w*.13,M.z+=r.w*w*w*.15+.24*ks(.9,3.6,w)*Fn(e*1.2+m)}else if(f){let _=.5-m,w=g*(ae(0,_-.125)**2+.035)*He(d-_*(n==="ribbon"?11.2:5.5)+(a?.z||0));if(a){let T=m>0?r.x:r.z,E=m>0?r.y:r.w;M.x-=2*m*(T*p+E*(S+w))+4*m*m*m*(T*T+E*E)/6,M.y+=m*m*T,M.z+=w+m*m*E}else n==="ribbon"?M.z+=w+.028*He(5*e-_*21)*_:M.y+=w}else if(u||h||n==="liv"){let _=.5-m,w=g*ae(0,_-.22)**2*He(d-_*5.5+(a?.z||0));u?M.z+=w*(1+.49*a.y):M.y+=w}M.multiplyScalar(s),M.applyQuaternion(t.quaternion)}}var dd=.32,Pr=72,Ir=Pr*Pr,Fs=i=>Ki((i-26)/2)+36,Bs=i=>Ki(i/2)+36,zs=i=>Ki(i/2)+3,Vl=class{constructor(t,e,n,s,r){this.terrain=t,this.radius=e,this.base=n,this.wall=s,this.surface=r,this.bins=new Array(Ir*10).fill(null),this.used=[],this.push=new U,this.home=new U,this.start=new U,this.best=new U,this.step=new U,this.traffic=new Array(Ir*10).fill(null),this.occupied=[],this.large=[],this.active=[],this.heading=new U,this.turn=new Dn,this.normal=new U,this.goal=new U,this.lane=new U}begin(t){for(let n of this.used)n.length=0;this.used.length=0;for(let n of this.occupied)this.traffic[n]=null;this.occupied.length=0,this.large.length=0;let e=ae(0,t-(this.time??t));if(e<.16)for(let n of this.active)if(n.kind!=="fish")this.large.push(n);else{let s=n.position,r=zs(s.y)*Ir+Bs(s.z)*Pr+Fs(s.x);this.traffic[r]||this.occupied.push(r),n.next=this.traffic[r],this.traffic[r]=n}this.active.length=0,this.time=t,this.dt=e,this.decay=Math.exp(-6*e),this.blend=1-Math.exp(-10*e),this.cruiseBlend=1-Math.exp(-12*e),this.velocityBlend=1-Math.exp(-9*e),this.targetBlend=1-Math.exp(-8*e),this.bendBlend=1-Math.exp(-5*e),this.slowBlend=1-Math.exp(-3.5*e);for(let n of this.terrain.columns)this.insert(n)}encounter(t,e,n){if(t===e||e.length<t.length*.46)return;let s=t.partner===e,r=e.partner===t||s,o=n.x-e.position.x+(r?e.shift.x:0),a=n.y-e.position.y+(r?e.shift.y:0),c=n.z-e.position.z+(r?e.shift.z:0),l=this.range+e.half+e.girth;if(o*o+a*a+c*c>l*l)return;let h=r?e.cruise:e.velocity,u=t.cruise.x-h.x,f=t.cruise.y-h.y,d=t.cruise.z-h.z,g=-(o*u+a*f+c*d);if(!s&&g<0)return;let x=u*u+f*f+d*d;if(x<.0064)return;let m=Ji(x),p=u/m,S=f/m,M=d/m,_=-(o*p+a*S+c*M),w=t.half+e.half,T=t.girth+e.girth;if(_<-(s?w+T*.8:0)||_>w+T+this.horizon*m)return;let E=o+p*_,C=a+S*_,v=c+M*_,y=E*E+C*C+v*v;if(y>(T+w+.15)**2)return;let I=p*t.axis.x+S*t.axis.y+M*t.axis.z,D=p*e.axis.x+S*e.axis.y+M*e.axis.z,z=t.half*Ji(ae(0,1-I*I))+e.half*Ji(ae(0,1-D*D)),B=T+Xe(z,t.half+.48)+.018+Xe(.13,T*.19);if(y>=B*B)return;let Y=Ji(y),W=(_-t.half*Os(I)-e.half*Os(D)-T)/m,J=ks(this.horizon,.46,W)*ks(.13,.59,m),H=ks(.46,1.55,e.length/t.length),et=Xe(this.limit,B-Y)*J*(.27+.73*H);this.pressure+=et;let lt=et*(s?2.1:1);if(lt<=this.score)return;this.score=lt,this.partner=e;let yt=this.lane;s&&Y<B*.8?yt.copy(t.lane):Y>.025?yt.set(E,C,v).multiplyScalar(1/Y):yt.set(M,p<0?.43:-.43,-p).normalize(),this.goal.copy(yt).multiplyScalar(et)}plan(t,e){this.goal.set(0,0,0),this.score=1e-4,this.partner=null,this.pressure=0,this.horizon=Xe(1.65,1.03+.38*t.length),this.limit=Xe(1.2,.115+.73*t.length),this.range=t.half+t.girth+this.horizon*(t.cruise.length()+1.8);for(let a of this.large)a.length<=ae(t.school?1.25:4.6,t.length*3.6)&&this.encounter(t,a,e);let n=Xe(2.65,this.range+.42),s=Fs(e.x+n),r=zs(e.y+n),o=Bs(e.z+n);for(let a=zs(e.y-n);a<=r;a++)for(let c=Bs(e.z-n);c<=o;c++){let l=a*Ir+c*Pr;for(let h=l+Fs(e.x-n);h<=l+s;h++)for(let u=this.traffic[h];u;u=u.next)this.encounter(t,u,e)}if(t.partner=this.partner,t.partner){t.lane.copy(this.lane);let a=ae(0,this.pressure-this.goal.length());this.goal.multiplyScalar(1/(1+4*a))}}insert(t){let{x:e,y:n,z:s}=t,r=t.r+dd,o=Fs(e+r),a=Bs(s+r),c=zs(t.hi+r);for(let l=zs(n-r);l<=c;l++)for(let h=Bs(s-r);h<=a;h++){let u=l*Ir+h*Pr;for(let f=Fs(e-r);f<=o;f++){let d=this.bins[u+f]??=[];d.length||this.used.push(d),d.push(t)}}}reserve(t,e){for(let n of t.balls)n.x=e.x+n.offset.x,n.hi=n.y=e.y+n.offset.y,n.z=e.z+n.offset.z,this.insert(n)}altitude(t,e){let n=-1/0,s=1/0;for(let r of t.balls){let o=e.x+r.offset.x,a=e.z+r.offset.z,c=r.r,l=this.terrain.at(o,a),h=ae(this.terrain.sand+c+.1,l+.21+1.48*c)-r.offset.y;h>n&&(n=h,this.support=r.offset),s=Xe(s,this.surface-c-r.offset.y)}return this.bottom=n,e.y=Xe(s,ae(n,e.y)),s}bounds(t,e){let n=this.altitude(t,e),s=e.x,r=e.z;for(let o of t.balls){let a=e.x+o.offset.x-this.radius,c=e.z+o.offset.z,l=Ji(a*a+c*c),h=l-this.radius,u=ae(0,e.y+o.offset.y-this.base),f=this.wall+o.r;if(h*h+u*u>=f*f)continue;let d=Ji(f*f-h*h)-u;if(u>Os(h)*.65&&e.y+d<=n)e.y+=d;else{let g=(Math.sign(h)||1)*(Ji(f*f-u*u)-Os(h))/l;e.x+=a*g,e.z+=c*g}}(e.x!==s||e.z!==r)&&this.altitude(t,e)}contact(t,e,n,s=0){let r=0;for(let o of t.balls){let a=o.r+s,c=e.x+o.offset.x,l=e.y+o.offset.y,h=e.z+o.offset.z,u=ae(0,a-dd),f=Fs(c+u),d=Bs(h+u),g=zs(l+u);for(let x=zs(l-u);x<=g;x++)for(let m=Bs(h-u);m<=d;m++){let p=x*Ir+m*Pr;for(let S=Fs(c-u);S<=f;S++){let M=this.bins[p+S];if(M)for(let _=0;_<M.length;_++){let w=M[_];if(w.owner===n)continue;let T=c-w.x,E=l-Xe(w.hi,ae(w.y,l)),C=h-w.z,v=a+w.r-r,y=T*T+E*E+C*C;if(v<=0||y>=v*v)continue;let I=Ji(y);r=a+w.r-I,I<1e-7?this.push.set(0,1,0):this.push.set(T/I,E/I,C/I)}}}}return r}separate(t,e,n,s=0,r=0){for(let o=0;o<14;o++){this.bounds(t,e);let a=this.contact(t,e,n,s);if(a<1e-4||o===13)return a;if(e.y-this.bottom<.035&&this.push.y<0){let c=e.x+this.support.x,l=e.z+this.support.z,h=this.terrain,u=this.normal.set(h.at(c-.1,l)-h.at(c+.1,l),.2,h.at(c,l-.1)-h.at(c,l+.1)).normalize(),f=this.push.dot(u);f<0&&this.push.addScaledVector(u,-f).normalize()}if(s){e.addScaledVector(this.push,ae(a-s+.001,Xe(a,s)*r)),s=0;continue}e.addScaledVector(this.push,a+.006)}}detour(t,e,n,s){this.best.copy(e);let r=ae(.026,s*.7,t.balls[0].r*.32),o=s<1e-4?e.distanceToSquared(this.start):1/0;for(let a=0;a<36;a++){let c=r*2**Ki(a/6),l=a%2?1:-1;if(c*c>o)break;e.copy(this.start),a%6<2?e.x+=l*c:a%6<4?e.z+=l*c:e.y+=l*c;let h=this.separate(t,e,n);if(h<1e-4){let u=e.distanceToSquared(this.start);if(u<o&&(o=u,this.best.copy(e)),u<r*r*1.2)break}else o===1/0&&h<s&&(this.best.copy(e),s=h)}e.copy(this.best)}place(t,e,n=null,s=!1){let r=e.position,o=this.time-t.time;this.home.copy(r);let a=o>=0&&o<.16,c=a&&o>0,l=!s&&!n&&t.length<4.6;if(t.axis.set(1,0,0).applyQuaternion(e.quaternion),!a)t.partner=null,t.cruise.set(0,0,0),t.velocity.set(0,0,0),t.bend.set(0,0,0),t.avoid.set(0,0,0),t.target.set(0,0,0),t.planAt=this.time+t.phase*.07;else if(c){let d=this.step.subVectors(r,t.position).add(t.shift).multiplyScalar(1/o);if(t.cruise.lerp(d,o===this.dt?this.cruiseBlend:1-Math.exp(-o*12)),l&&this.time>=t.planAt?(this.plan(t,r),t.target.copy(this.goal),t.planAt=this.time+.075):l||(t.target.set(0,0,0),t.partner=null),t.avoid.lerp(t.target,o===this.dt?this.targetBlend:1-Math.exp(-o*8)),l&&(t.avoid.lengthSq()>1e-9||t.shift.lengthSq()>1e-9||t.drift.lengthSq()>1e-9)){d.subVectors(t.avoid,t.shift).multiplyScalar(.51).addScaledVector(t.drift,.64),d.addScaledVector(t.axis,-d.dot(t.axis)),d.multiplyScalar(1/ae(.42,t.cruise.length()));let g=t.length<1?.52:.25;d.lengthSq()>g*g&&d.setLength(g)}else d.set(0,0,0);t.bend.lerp(d,t.length<1?this.bendBlend:this.slowBlend)}if(t.bend.lengthSq()>1e-7&&(this.heading.copy(t.axis).add(t.bend).normalize(),e.quaternion.premultiply(this.turn.setFromUnitVectors(t.axis,this.heading))),l&&a&&t.kind==="fish"){let d=3.74*o;Os(t.facing.dot(e.quaternion))<1-d*d*.125&&e.quaternion.copy(t.facing.rotateTowards(e.quaternion,d))}if(t.facing.copy(e.quaternion),t_(t,e,this.time),a&&(t.partner||t.shift.lengthSq()>1e-12||t.drift.lengthSq()>1e-10)){let d=n?16:6,g=!n&&this.dt===o?this.decay:Math.exp(-o*d);this.step.subVectors(t.shift,t.avoid).multiplyScalar((1+d*o)*g-1).addScaledVector(t.drift,o*g);let x=o*(n?8:Xe(1.65,.7+t.length*1.04));this.step.lengthSq()>x*x&&this.step.setLength(x),r.add(t.shift).add(this.step)}this.start.copy(r);let h=a&&o>0&&!n?t.margin:0,u=o===this.dt?this.blend:h?1-Math.exp(-o*10):0,f=this.separate(t,r,n,h,u);(f>=1e-4||c&&!n&&r.distanceToSquared(this.start)>(.009+2.25*o)**2)&&this.detour(t,r,n,f),t.time=this.time,a?o>0&&(t.drift.subVectors(r,this.home).sub(t.shift).multiplyScalar(1/o),t.drift.lengthSq()>4&&t.drift.setLength(2),t.velocity.lerp(this.step.subVectors(r,t.position).multiplyScalar(1/o),o===this.dt?this.velocityBlend:1-Math.exp(-o*9))):t.drift.set(0,0,0),t.shift.subVectors(r,this.home),t.position.copy(r),this.active.push(t),this.reserve(t,r)}};function Bn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ve,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=xd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=xd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function xd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Hl=i=>new Ts(i.map(t=>new U(...t)),!1,"catmullrom",.32),{PI:Uh,sin:Nh,cos:Fh,exp:_d}=Math,vd={clown:{origin:[263,1058,752],eye:[329,1022,21],stroke:[13.2,.152,.18,5.9],body:[[264,1048,1056,1],[271,1033,1076,16],[286,1013,1096,32],[309,990,1119,52],[337,976,1137,66],[379,951,1154,79],[420,929,1167,87],[469,908,1176,90],[534,892,1173,86],[595,893,1169,79],[653,906,1177,68],[717,907,1154,54],[764,973,1129,39],[807,1e3,1115,26],[845,1001,1121,18],[874,1019,1108,5]],fins:[[[458,918,648,922],[473,886,632,892],[495,862,604,868],[534,850,565,852]],[[676,933,812,1001],[714,902,839,974],[758,888,823,917],[784,890,804,899]],[[608,1157,772,1110],[657,1180,816,1142],[706,1209,802,1190],[745,1216,770,1211]],[[836,1008,836,1117],[879,991,879,1138],[929,962,929,1163],[967,966,967,1161],[996,999,996,1122],[1013,1057,1013,1079]]],paired:[[[437,1073,78,461,1125,65],[487,1044,99,499,1144,88],[547,1011,118,547,1148,113],[572,1036,131,574,1126,129],[584,1072,137,584,1099,137]],[[454,1162,542,1157],[481,1213,571,1190],[516,1240,564,1231],[534,1245,549,1245]]]},marlin:{origin:[6,242,1243],eye:[281,240,12],stroke:[5.56,.164,.29,5.8],body:[[6,251,252,1],[72,248,253,2.1],[145,244,253,3.9],[187,239,254,7],[218,234,260,12],[256,224,277,21],[284,213,289,31],[316,193,299,41],[356,168,307,53],[422,154,312,60],[505,156,315,62],[584,165,318,59],[682,174,313,51],[766,182,311,43],[862,191,291,32],[952,201,274,22],[1008,213,260,16],[1059,218,254,12],[1100,214,256,5]],fins:[[[345,174,949,202],[364,132,772,166],[389,73,586,132],[414,27,478,90],[433,10,433,24]],[[948,204,1001,213],[966,193,977,201],[979,189,976,194]],[[765,307,857,290],[798,329,827,313],[849,354,838,341]],[[944,272,1007,260],[966,279,978,272],[980,282,976,278]],[[1050,235,1134,235],[1080,205,1134,210],[1126,143,1160,150],[1185,81,1208,87],[1246,52,1237,57]],[[1050,236,1134,235],[1084,275,1138,265],[1136,333,1164,318],[1181,373,1212,379],[1246,406,1233,399]]],paired:[[[392,265,46,411,278,47],[434,266,95,453,290,86],[501,271,148,512,289,144],[568,287,203,562,288,197]]]},tuna:{origin:[37,641,1203],eye:[154,635,24],stroke:[7.71,.184,.315,5.21],body:[[39,644,649,2],[48,635,678,15],[71,618,696,30],[100,596,717,46],[136,573,736,63],[167,558,747,76],[225,534,765,93],[302,507,782,111],[389,487,795,123],[472,475,798,125],[560,477,794,120],[658,487,783,109],[743,511,768,92],[839,548,736,67],[940,590,695,43],[1027,621,663,25],[1067,626,657,21],[1110,620,663,8]],fins:[[[398,489,668,489],[424,448,570,457],[451,413,516,421],[486,388,490,400]],[[697,502,802,534],[738,476,782,495],[776,453,792,470],[807,444,800,453]],[[744,763,847,731],[784,786,820,762],[851,815,838,802]],[[1059,640,1163,641],[1095,610,1174,598],[1144,526,1194,536],[1196,476,1218,485],[1237,457,1227,466]],[[1060,640,1163,640],[1097,681,1171,686],[1150,773,1186,754],[1202,829,1217,824],[1232,849,1224,838]]],paired:[[[358,641,106,385,658,108],[424,625,161,441,681,157],[498,623,192,510,651,187],[560,638,215,555,638,212]],[[398,788,475,787],[439,804,473,798],[507,814,494,809]]]}};function e_(i,t,e,n){let{origin:[s,r,o],eye:[a,c,l],body:h,fins:u,paired:f,stroke:d}=vd[i],g=i==="clown",x=i==="marlin",m=[];function p(E,C,v,y){let I=[],D=[],z=t(C,v,(B,Y)=>{let[W,J,H,et=W,lt=J]=y(B,Y);return D.push(et/1254,lt/1254),I.push(E,B,Y),[(s+.5*o-W)/o,(r-J)/o,H/o]});z.setAttribute("uv",new jt(D,2)),z.setAttribute("tint",new jt(I,3)),m.push(z)}let S=Hl(h.map(([E,C,v])=>[E,C,v])),M=Hl(h.map(E=>[E[3],0,0]));p(0,140,52,(E,C)=>{let{x:v,y,z:I}=S.getPoint(E),D=2*Uh*C,z=(y+I+(y-I)*Fh(D))*.5,B=((v-a)**2+(z-c)**2)/(l*l),Y=l*(.215*_d(-B*1.42)-.066*_d(-((B-1.08)**2)*3.6)),W=M.getPoint(E).x*Nh(D)+Y*Math.sign(Nh(D)),J=Math.min((I-y)*.26,g?3:x&&v<212?1.6:4.5),H=Math.max(s+(x?14:7),v),et=z-J*Fh(D);return!g&&!x&&v<85&&(et+=Math.min(11,Math.max(0,657-et)*.27)*(1-(v-39)/46)),[v,z,W,H,et]});function _(E,C,v,y,I=24){let D=Hl(E.map(B=>B.length===6?B.slice(0,3):[B[0],B[1],C?o*.025:0])),z=Hl(E.map(B=>B.length===6?B.slice(3):[B[2],B[3],C?o*.048:0]));p(v,I,v===3?6:16,(B,Y)=>{let W=.5-.5*Fh(2*Uh*Y),J=D.getPoint(B),H=z.getPoint(B),et=J.clone().lerp(H,W),lt=J.clone().lerp(H,.078+W*.844),yt=y*Nh(2*Uh*Y)*(1-.91*B);return[et.x,et.y+(C?yt:0),C?C*et.z:yt,lt.x,lt.y]})}for(let E of u)_(E,0,1,o*.005);for(let E of[-1,1]){for(let C of f)_(C,E,2,o*.0064);x&&_([[403,297,16,431,297,9],[503,328,41,517,322,39],[658,328,62,652,325,61]],E,4,2.8)}i==="tuna"&&[[[811,535],[845,549],[881,563],[914,578],[946,591],[977,603],[1005,615],[1031,621],[1051,626]],[[847,733],[878,721],[917,704],[951,692],[981,679],[1008,669],[1034,663],[1053,659]]].forEach((C,v)=>C.forEach(([y,I],D)=>{let z=1-D/C.length,B=(v?1:-1)*(5+12*z);_([[y-14*z-5,I-.37*B,y+12*z+3,I-.64*B],[y,I+B*.62,y+6*z,I+B*.25],[y+6*z,I+B,y+5*z,I+.83*B]],0,3,2.3,6)}));let w=Bn(m);w.userData.stroke=d,w.computeBoundingSphere(),w.boundingSphere.radius+=.085;let T={hideMap:{value:n}};return[w,e(i_(g,x,a,c,l),n_(d,g),{},T,"uniform sampler2D hideMap;")]}function yd(i,t,e){return Object.keys(vd).map(n=>e_(n,i,t,e))}function n_(i,t){let[e,n,s,r]=i;return`
 float scale=length(modelMatrix[0].xyz);
 float cycle=t*${e}*(.98+.056*sin(scale*47.))+scale*194.+.34*sin(t*1.36+scale);
 float along=.5-p.x;
 float q=max(0.,along-${s});
 float arg=cycle-${r}*along;
 float flex=${n}*(q*q+.009);
 float slope=${n}*2.*q*sin(arg)-${r}*flex*cos(arg);
 p.z+=flex*sin(arg);
 norm.x+=slope*norm.z;
 if(B.x>1.5 && B.x<2.5){
  float pulse=sin(cycle*${t?".71":".36"}-1.3*B.y+sign(L.z)*.21);
  p.z+=sign(L.z)*B.y*B.y*pulse*${t?".045":".013"};
  p.y+=B.y*pulse*${t?".019":".008"};
 }
 `}function i_(i,t,e,n,s){return`
 vec2 px=U*1254.;
 vec3 base=texture(hideMap,U).rgb;
 float iris=0.;
 float shade=1.;
 if(B.x<.5){
  ${i?`
  float f=sat((px.x-440.)/147.);
  vec2 ray=vec2((px.x-529.)/58.,(px.y-1080.)/78.);
  float mask=max(1.-smoothstep(.84,1.13,length(ray)),
    (1.-smoothstep(18.,39.,abs(px.y-1095.)))*smoothstep(433.,506.,px.x)*(1.-smoothstep(544.,577.,px.x)));
  vec3 under=texture(hideMap,vec2(464.+.50*(px.x-440.),952.+.53*(px.y-998.))/1254.).rgb;
  base=mix(base,under*(.86+.12*f),mask);
 `:t?`
  float f=sat((px.x-394.)/176.);
  float mask=(1.-smoothstep(9.,19.,abs(px.y-(275.+12.*f))))*smoothstep(392.,412.,px.x)*(1.-smoothstep(559.,575.,px.x));
  base=mix(base,texture(hideMap,vec2(px.x,296.+(px.y-282.)*.29)/1254.).rgb,mask*.93);
 `:`
  float f=sat((px.x-358.)/210.);
  float mask=(1.-smoothstep(.79,1.08,length(vec2((px.x-460.)/112.,(px.y-649.)/41.))));
  base=mix(base,texture(hideMap,vec2(px.x,698.+(px.y-650.)*.44)/1254.).rgb,mask);
 `}
  vec2 eye=(px-vec2(${e}.,${n}.))/${s}.;
  iris=1.-smoothstep(.74,1.15,length(eye));
  // Preserve the pigment of the iris and the dark pupil in bright water.
  base*=1.-iris*.13;
  shade-=.13*exp(-abs(length(eye)-1.06)*8.);
 }else{
  if(B.x>3.5)base=vec3(.086,.149,.162);
  else if(B.x>2.5){
   float edge=abs(sin(B.z*6.283185));
   base=mix(vec3(.206,.162,.08),vec3(.885,.642,.165),.95*edge+.05);
  }else{
   // Small, translucent fin edges can pick up the white background of the
   // reference at low mip levels. Tint those edges in the submerged colour.
   float fade=smoothstep(.78,.96,min(base.r,min(base.g,base.b)));
   base=mix(base,${i?"vec3(.183,.119,.094)":t?"vec3(.075,.129,.218)":"vec3(.186,.214,.232)"},fade);
   shade=.78+.22*B.y;
  }
 }
 // The reflective layer is view dependent. Break up the sheen at the scale
 // level and attenuate the red channel with the length of the water path.
 float grain=ns(px*.51).g-.5;
 float ripple=caustic(P,1.99);
 float up=.5+.5*norm.y;
 float rim=pow(sat(1.-abs(dot(norm,rd))),3.);
 vec3 ref=reflect(rd,norm);
 float sheen=pow(sat(dot(ref,normalize(vec3(-sun.x,.69,-sun.z)))),17.);
 float sparkle=pow(sat(dot(ref,sun)),42.);
 float light=.53+.38*up+.195*facing+.072*fb(P.xz*1.6-P.y*.4);
 col=base*shade*(1.+.074*grain)*vec3(${i?"1.06,.98,.94":".865,.978,1.066"})*(light+ripple*(.096+.65*facing));
 col+=vec3(.62,.868,1.)*(.13*rim+sheen*${i?".054":".177"}+sparkle*.162)*(1.-iris*.8);
 col+=vec3(.64,.83,.91)*iris*pow(sat(dot(ref,sun)),89.)*.26;
 col=bounceLight(col,norm,rd);
 vec3 transmission=exp(-vec3(.082,.046,.033)*max(0.,d-2.47));
 col=mix(water(rd),col,transmission)+rays(rd,d)*.79;
 `}var Pt=i=>document.getElementById(i),Ri=Pt("ocean"),Ud=Ri.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!Ud)throw Pt("loading").hidden=!0,Pt("fail").hidden=!1,Error("WebGL 2");var En=new Bl({canvas:Ri,context:Ud,antialias:!0}),Ii=new _r,Wt=new tn(66,1,.035,85),{sin:L,cos:K,PI:_e,abs:Bt,pow:gn,sqrt:xn,exp:Ue,max:se,min:Ee}=Math,Dt=2*_e,s_=U,Ft=(...i)=>new s_(...i),Nd=(...i)=>new ie(...i),r_=[1,1,1],Md=113,Rn=()=>(Md=Math.imul(1664525,Md)+1013904223>>>0)/4294967296,pt=(i,t)=>i+(t-i)*Rn(),$e=i=>i[Math.floor(Rn()*i.length)],nc=(i,t)=>i.map(e=>e*t),Yt=(i,t,e)=>i+(t-i)*e,Et=(i,t,e)=>se(i,Ee(t,e)),ot=26,Me=ot*Dt,ge=(i,t,e)=>Ft(ot-(ot-t)*K(i/ot),e,-(ot-t)*L(i/ot));function On(i,t,e){let n=[],s=[],r=[],o=new Ve;for(let a=0;a<=t;a++)for(let c=0;c<=i;c++){let l=n.length/3;n.push(...e(c/i,a/t)),s.push(c/i,a/t),c*a&&r.push(l-i-2,l-i-1,l,l-i-2,l,l-1)}return o.setAttribute("position",new jt(n,3)),o.setAttribute("uv",new jt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function kn(i,t=r_){let e=i.attributes.position,n=[];for(let s=0;s<e.count;s++)n.push(...typeof t=="function"?t(e.getX(s),e.getY(s),e.getZ(s),s):t);return i.setAttribute("tint",new jt(n,3)),i}function hs(i,t,e=Ii){let n=new nn(i,t);return e.add(n),n}function o_(){let t=new Uint8Array(1048576);for(let n=0;n<t.length;n++)t[n]=Rn()*256;let e=new vr(t,512,512);return e.wrapS=e.wrapT=Hi,e.generateMipmaps=!0,e.minFilter=Ja,e.magFilter=wn,e.needsUpdate=!0,e}var a_=o_(),Jh={value:0},Gh={value:Nd(0,0)},Lo={mood:Gh,t:Jh,randomMap:{value:a_},lightMap:{value:null}},Fd=`
uniform sampler2D randomMap,lightMap;
uniform float t;
float sat(float a){return clamp(a,0.,1.);}
vec4 ns(vec2 p){
 vec2 f=fract(p);return textureLod(randomMap,(floor(p)+f*f*(3.-2.*f)+.5)/512.,0.);
}
float n(vec2 p){return ns(p).r;}
float fb(vec2 p){return n(p)*.5+n(p*2.07)*.26+n(p*4.15)*.14+n(p*8.42)*.07+n(p*17.1)*.035;}
vec2 wave(vec2 p){
 return ns(p+vec2(.23,.08)*t).rg*.51+ns(2.14*p-vec2(.32,.24)*t).ba*.29+ns(4.33*p+vec2(-.24,.43)*t).rg*.14+ns(p*9.45-t*.66).ba*.06-.5;
}
`,Bd=new Tn(768,768,{wrapS:Hi,wrapT:Hi,depthBuffer:!1,generateMipmaps:!0,minFilter:Ja}),Kh=new _r,zd=new Ss,Od=new sn({uniforms:{t:Jh,randomMap:Lo.randomMap},vertexShader:Fd+`
varying vec2 src,dst;
vec2 slope(vec2 p){
 float a=n(p);
 return vec2(n(p+vec2(.03,0)),n(p+vec2(0,.03)))-a;
}
void main(){
 vec2 p=uv*1.22-.11;
 src=p;
 vec2 q=p*6.283185;
 vec2 a=vec2(sin(q.y*4.+cos(q.x*5.+t*.35)+.43*t)+.42*sin(7.*q.x+sin(q.y*6.)-t*.48),
 cos(q.x*5.+sin(q.y*4.+t*.44)-t*.38)+.34*sin(9.*q.y+sin(q.x*3.)+t*.58));
 vec2 b=vec2(sin(q.x*8.+q.y*6.+a.y*1.7+t*.45),cos(q.y*7.-q.x*6.+a.x*1.65+t*.29));
 vec2 c=vec2(cos(q.x*13.+q.y*11.+a.x+t*.37),sin(q.y*17.-q.x*8.+a.y-t*.63));
 dst=p+a*.027+b*.013+c*.005;
 gl_Position=vec4(dst*2.-1.,0.,1.);
}`,fragmentShader:`
varying vec2 src,dst;
void main(){
 vec2 a=dFdx(dst),b=dFdy(dst),c=dFdx(src),d=dFdy(src);
 float l=abs(c.x*d.y-c.y*d.x)/abs(a.x*b.y-a.y*b.x);
 gl_FragColor=vec4(vec3(.17*l),1.);
}`,transparent:!0,blending:Cs,side:mn,depthWrite:!1});Od.forceSinglePass=!0;hs(new Xi(2,2,300,300),Od,Kh).frustumCulled=!1;Lo.lightMap.value=Bd.texture;var l_=Fd+`
uniform vec2 mood;
varying vec3 P,N,L,B;
varying vec2 U;
// A second skylight illuminates the open-water gallery.
float gallery(){return smoothstep(.18,.84,(cameraPosition.x-26.)/max(1.,length(cameraPosition.xz-vec2(26.,0.))));}
vec3 keyLight(){return normalize(mix(vec3(-.53,.71,-.46),vec3(.72,.72,-.41),gallery())+vec3(.12,-.28,.2)*mood.x+vec3(.08,.38,-.17)*mood.y);}
#define sun keyLight()
float caustic(vec3 p,float lod){
 vec2 q=p.xz-p.y*sun.xz/sun.y;
 return textureLod(lightMap,q*.124+wave(q*.34)*.065+vec2(.012,.008)*t,lod).r;
}
float radial(vec3 p){return 26.-length(p.xz-vec2(26.,0.));}
// Light scattered back through the tank, strongest opposite the skylight.
float shadeSide(vec3 rd){
 return (1.-smoothstep(-.18,.76,dot(rd,sun)))*(1.-.36*mood.x-.28*mood.y);
}
vec3 bounceLight(vec3 color,vec3 normal,vec3 rd){
 float value=dot(color,vec3(.27,.60,.13));
 float shade=1.-smoothstep(.14,.74,value);
 float fill=sat(dot(normal,normalize(vec3(-sun.x,.54,-sun.z))));
 float weight=shade*(.32+.31*fill+.37*shadeSide(rd));
 return color*(1.+weight*vec3(.46,.48,.52));
}
vec3 water(vec3 rd){
 float h=smoothstep(-.46,.76,rd.y);
 float s=sat(dot(rd,sun));
 vec3 sea=mix(vec3(.003,.042,.099),vec3(.013,.49,.68),h)+gallery()*vec3(.005,.092,.025)*(.33+h)+vec3(.06,.29,.33)*pow(s,4.)+vec3(.48,.76,.87)*pow(s,29.);
 float depthLight=.38+.62*smoothstep(-.38,.14,rd.y);
 sea+=vec3(.006,.148,.237)*shadeSide(rd)*depthLight;
 sea+=mood.x*vec3(.56,.18,.071)*pow(s,3.);
 return sea+mood.y*vec3(.015,.11,.27)*pow(s,7.);
}
vec3 mist(vec3 col,vec3 rd,float d){
 float dist=max(0.,d-2.35);
 vec3 att=exp(-vec3(.145,.079,.056)*dist);
 return col*att+water(rd)*(1.-att);
}
vec3 rays(vec3 rd,float d){
 float len=min(26.,min(d,(8.8-cameraPosition.y)/max(.01,rd.y)));
 float phase=texture(randomMap,gl_FragCoord.xy/512.).b*.59;
 vec2 a=cameraPosition.xz+(8.8-cameraPosition.y)*sun.xz/sun.y;
 vec2 b=rd.xz-rd.y*sun.xz/sun.y;
 float shaft=0.;
 for(int i=0;i<15;i++){
 float k=(float(i)+phase)/15.;
 float s=len*k;
 vec2 p=a+b*s;
 float l=textureLod(randomMap,(p*.66+vec2(.11,-.04)*t+.5)/512.,0.).g;
 l=.7*l+.3*textureLod(randomMap,(p*2.3-.13*t)/512.,0.).b;
 shaft+=max(0.,l-.42)*smoothstep(2.3,4.,s)*exp(-s*.038);
 }
 vec2 axis=normalize(b+vec2(.0001));
 float k=dot(rd,sun);
 float stripe=fb(axis*vec2(24.,19.)+t*.087);
 float streak=pow(sat(stripe+.13),4.)+.23*pow(sat(.12+n(axis*92.-t*.15)),4.);
 // Long pools of diffuse light between the direct beams.
 float skylight=shadeSide(rd)*smoothstep(-.22,.56,rd.y)*smoothstep(2.,15.,len);
 vec3 fill=vec3(.115,.24,.28)*skylight*(.21+streak);
 return fill+vec3(.48,.93,1.)*(shaft/15.)*len*.096*(.34+1.85*pow(sat(k),3.))+
 vec3(.48,.87,1.)*smoothstep(.16,.91,k)*smoothstep(2.,13.,len)*streak*(.43+.14*gallery());
}
`,Yl={value:0};function Hn(i,t="",e={},n={},s=""){return new sn({uniforms:{...Lo,...n,picking:Yl,pickKey:{value:0}},side:mn,vertexShader:`
attribute vec3 tint;
uniform float pickKey;
flat varying float objectKey;
uniform float t;
varying vec3 P,N,L,B;
varying vec2 U;
void main(){
 objectKey=pickKey;
 #ifdef USE_INSTANCING
 objectKey=4096.+float(gl_InstanceID);
 #endif
 U=uv;B=tint;vec3 p=position;L=p;vec3 norm=normal;
 ${t}
 P=(modelMatrix*vec4(p,1.)).xyz;
 N=normalize(mat3(modelMatrix)*norm);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:l_+s+`
uniform float picking;
flat varying float objectKey;
void main(){
 vec3 rd=normalize(P-cameraPosition),norm=normalize(N);
 if(dot(norm,rd)>0.)norm=-norm;
 float d=distance(P,cameraPosition);
 float top=sat(norm.y);
 float facing=max(0.,dot(norm,sun));
 vec3 col=B;float alpha=1.;
 ${i}
 if(picking>.5){
  if(alpha<.35)discard;
  gl_FragColor=vec4(mod(objectKey,256.),floor(objectKey/256.),0.,255.)/255.;
 }else{
  float high=smoothstep(.15,.95,rd.y+.3*max(0.,dot(sun,rd)));
  float intensity=dot(col,vec3(.27,.6,.13));
  vec3 sunset=col*vec3(1.15,.73,.71)+vec3(.92,.236,.048)*intensity*(.12+high);
  vec3 night=col*vec3(.23,.396,.67)*(.8+.27*high);
  night+=vec3(.08,.4,.61)*smoothstep(.52,1.11,intensity);
  gl_FragColor=vec4(col+(sunset-col)*mood.x+(night-col)*mood.y,alpha);
 }
}`,...e})}var kd=hs(new As(60,48,30),Hn(`
 col=water(rd);
 if(rd.y>.09){
 vec2 q=cameraPosition.xz+rd.xz*(8.8-cameraPosition.y)/rd.y;
 vec2 texP=mat2(.9,.44,-.44,.9)*q;
 vec2 v=wave(texP*.68);
 vec2 ripple=texP*vec2(1.45,3.4)+v*2.79;
 vec2 sl=.74*wave(ripple)+.67*v+.33*wave(2.35*ripple+v*6.)+.12*wave(q*16.);
 float streaks=textureLod(lightMap,texP*vec2(.093,.2)+sl*.065+t*.013,1.).r;
 vec3 normalW=normalize(vec3(sl.x*1.18,1.,sl.y*1.18));
 float c=dot(normalW,rd);
 float glint=sat(dot(normalize(rd+vec3(sl.x,.0,sl.y)*.81),sun));
 vec3 surf=mix(vec3(.006,.088,.19),vec3(.03,.46,.63),sat(.5+.9*sl.x+sl.y));
 surf+=smoothstep(.63,.72,c)*vec3(.195,.281,.33)+vec3(.05,.39,.44)*pow(glint,5.)+vec3(.61,.74,.79)*pow(glint,36.);
 surf+=streaks*vec3(.23,.41,.5)*(.54+glint)+vec3(.6,.81,.89)*smoothstep(.22,.52,sl.x-sl.y)*(.3+glint);
 surf+=vec3(.008,.085,.156)*shadeSide(rd)*(1.-smoothstep(.3,.79,surf.g));
 surf=surf/(1.+.36*max(0.,surf.b-.72));
 col=mix(col,surf,smoothstep(.09,.52,rd.y)*.98);
 }
 col+=rays(rd,36.)*(1.+1.27*mood.y);
`));kd.renderOrder=2;var c_=Hn(`
 vec2 st=U;
 vec3 dir=normalize(P-vec3(26.,P.y,0.));
 float x=radial(P);
 float h=P.y;
 vec2 q=vec2(st.x,st.y);
 float marb=fb(q*4.+fb(q*1.8)*2.);
 float grain=texture(randomMap,q*.32).r-.5;
 float l=caustic(P,2.45);
 float w=fb((P.xz-sun.xz*P.y)*1.06+t*.12);
 float m=.37+.92*w+.47*l;
 vec3 light=vec3(.41,.82,1.)*(l*.27+smoothstep(.51,.74,w)*.23);
 if(B.r<.1){
 float shadow=abs(fract((q.x-4.64+1.58+sin(x*.91)*.42)/5.269+.5)-.5);
 float ao=smoothstep(0.,.7,2.24-abs(x));
 float seam=min(abs(fract(q.x/1.55+.5)-.5),abs(fract((x+.75)/1.5)-.5));
 vec3 base=vec3(.27,.35,.406)*(.73+.54*marb+grain*.24);
 base*=.81+.19*smoothstep(.0,.0025,seam);
 col=(base*m+light*.84)*(.45+.55*ao);
 col+=vec3(.38,.57,.67)*pow(1.-abs(rd.y),4.)*(.5+.55*w);
 col*=.79+.21*smoothstep(.003,.046,shadow);
 col+=vec3(.61,.51,.32)*.4*exp(-pow((abs(x)-2.07)*50.,2.));
 }else if(B.r<.3){
 float seam=min(abs(fract(q.x/1.48+.5)-.5),abs(fract(h*1.9)-.5));
 float streak=fb(q*vec2(8.,1.1));
 vec3 rock=vec3(.105,.177,.21)*(.51+.6*marb+.46*streak+.28*grain);
 col=(rock+light*.15)*(.62+.47*m+.35*facing);
 col*=.61+.39*smoothstep(0.,.004,seam);
 col*=.43+.57*smoothstep(0.,.19,h)*smoothstep(.0,.125,.96-h);
 float bulb=length(vec2(mod(q.x+2.2,4.4)-2.2,h-.29));
 col+=vec3(.76,.87,.86)*.35*exp(-bulb*6.);
 }else if(B.r<.9){
 float refl=dot(reflect(rd,norm),sun);
 float fres=pow(1.-abs(dot(rd,norm)),3.);
 col=(vec3(.045,.091,.141)+vec3(.12,.21,.27)*top+vec3(.26,.41,.5)*fres)*(.7+.48*w)+vec3(.81,.93,1.)*pow(sat(refl),15.)+light*.33;
 col+=vec3(.18,.36,.43)*pow(abs(norm.y),9.)*top*.54;
 if(h>.98) {
 float border=abs(dot(norm,rd));
 col+=vec3(.32,.64,.81)*pow(sat(1.-abs(border-.64)),14.)*(.3+.7*w);
 col+=vec3(.42,.7,.91)*pow(sat(1.-abs(border-.21)),18.)*(.4+.4*w);
 }
 col+=grain*.052;
 col+=vec3(.09,.18,.22)*smoothstep(.986,1.,abs(dot(norm,normalize(vec3(.84,.51,.15)))));
 }else col=vec3(.87,1.,1.);
 col=mix(col,vec3(.04,.185,.265),1.-exp(-.018*max(0.,d-3.)));
`),Vd=Hn(`
 float spec=pow(1.-abs(dot(norm,rd)),3.);
 vec3 r=reflect(rd,norm);
 float shine=pow(sat(dot(normalize(r),sun)),18.);
 float s=fb(P.xz*.8+P.y);
 col=vec3(.19,.68,.84)*(.13+s*.46)+vec3(.5,.87,1.)*shine;
 alpha=min(.64,.036+spec*.69+.13*shine);
`,"",{transparent:!0,depthWrite:!1,side:mn});Vd.forceSinglePass=!0;var qs=[],Wh=2.55,ic=.96,Hd=31,ze=Me/Hd,Oe=3.44;function Lr(i,t,e,n,s){qs.push(kn(On(600,1,(a,c)=>ge(a*Me,Yt(i,e,c),Yt(t,n,c))),[s,0,0]));let r=qs.at(-1),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*Me+1.2,o.getY(a)*Math.hypot(e-i,n-t))}Lr(-2.32,0,2.32,0,0);function bd(i,t,e,n,s,r,o,a){let c=new yi(n,s,r).translate(i,t,e).rotateY(-a/ot);c.translate(...ge(a,0,0)),qs.push(kn(c,[o,0,0]))}for(let i of[-1,1]){let t=2.27*i;Lr(t,-.1,t,.92,.2),Lr(t,.92,i*2.69,.92,.5),Lr(i*2.69,.92,i*2.69,-3.8,.2),Lr(t,.035,t-i*.018,.04,.5),Lr(t,.86,t-i*.02,.876,.5);for(let[e,n,s]of[[2.27,.94,.042],[2.53,.97,.032],[2.635,.965,.042],[2.26,.064,.013]])qs.push(kn(On(600,10,(r,o)=>ge(r*Me,i*e+s*K(o*Dt),n+s*L(o*Dt))),[.5,0,0]));for(let e=-1.2;e<Me-1.2;e+=4.4)bd(t-i*.02,.29,0,.048,.17,.246,.6,e),bd(t-i*.049,.29,0,.016,.103,.188,1,e)}for(let i=0;i<Hd;i++){let t=i*ze+Oe;for(let[e,n,s,r]of[[2.545,0,.034,.042],[2.517,.036,.009,.009],[2.517,-.036,.009,.009]]){let o=On(90,10,(a,c)=>{let l=e+s*K(c*Dt);return ge(t+r*L(c*Dt),l*K(a*_e),ic+l*L(a*_e))});qs.push(kn(o,[.5,0,0]))}}function h_(){let i=Array.from({length:16},()=>[]);for(let t of qs){let e=t.attributes.position,n=t.index.array,s=new Map;for(let r=0;r<n.length;r+=3){let o=n[r],a=Math.atan2(-e.getZ(o),ot-e.getX(o)),c=Math.floor((a/Dt+1)*i.length)%i.length,l=s.get(c);l||(l={ids:new Map,triangles:[]},s.set(c,l));for(let h=r;h<r+3;h++){let u=n[h];l.ids.has(u)||l.ids.set(u,l.ids.size),l.triangles.push(l.ids.get(u))}}for(let[r,{ids:o,triangles:a}]of s){let c=new Ve;for(let[l,h]of Object.entries(t.attributes)){let u=h.itemSize,f=new Float32Array(u*o.size);for(let[d,g]of o)for(let x=0;x<u;x++)f[u*g+x]=h.array[u*d+x];c.setAttribute(l,new ke(f,u))}i[r].push(c.setIndex(a))}}for(let t of i)hs(Bn(t),c_);qs.length=0}h_();hs(On(400,76,(i,t)=>ge(i*Me,2.55*K(t*_e),ic+2.55*L(t*_e))),Vd).renderOrder=5;function Je(i){let t=new Ts(i.map(([e,n,s=0])=>Ft(e,n,s)),!1,"catmullrom",.43);return e=>t.getPoint(e)}function u_(i,t,e,n,s,r,o,a,c=0){let l=new As(1,18,12).scale(s,r,o).rotateZ(c).translate(t,e,n);i.push(kn(l,a))}var f_=[.108,.206,.279];var d_=[.018,.044,.063],Gd=(i,t,e)=>i.map((n,s)=>Yt(n,t[s],e)),p_=`
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float l=caustic(P,1.68);
 float glitter=pow(sat(dot(reflect(rd,norm),sun)),13.);
 float g=texture(randomMap,L.xy*.39+L.z*.16).g-.5;
 col=col*(vec3(.278,.467,.55)+vec3(.52,.58,.55)*(facing+.4*top)+(.10+.79*facing)*l+g*.085);
 col+=vec3(.36,.8,.94)*rim*(.14+.6*top)+vec3(.67,.92,1.)*glitter*.64;
 col+=vec3(.53,.72,.84)*pow(sat(.57*top+.81*facing),3.)*(.36+l*.78);
 col*=.77+.36*smoothstep(.17,.79,fb(P.xz*2.-t*.16));
 float sheen=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.2,1.,.21)))),9.);
 col+=vec3(.23,.46,.59)*sheen;
 col=bounceLight(col,norm,rd);
 col=mist(col,rd,d)+rays(rd,d)*.61;
`;function m_(){let i=[],t=Je([[0,1.04,-.91],[.14,.993,-.84],[.28,.75,-.712],[.52,.377,-.51],[.73,-.022,-.395],[.94,-.379,-.47],[1,-.48,-.48]]);function e(o,a){let{x:c,y:l,z:h}=t(Bt(o)),u=Yt(h,l,.5+.5*K(a)),f=.022*(1-c)+.191*Ue(-c*c*28)+.065*(1-c);return Ft(u,f*L(a)+.085*(1-c)*K(a)+.09*c*c,Math.sign(o)*1.79*c)}let n=196,s=208,r=On(n,s,(o,a)=>{let c=o*2-1,l=a*Dt,h=e(c*(.56+.44*c*c),l);if(L(l)<0&&h.x>.05){let u=Bt(h.z),f=h.x,d=f-(.775-.009*K(u*31)-.018*(u/.143)**2),g=se(0,1-(u/.151)**2);h.y+=.025*Ue(-(d*d)/76e-5)*g,h.y+=.016*Ue(-((f-.848)**2/59e-5+(u-.106)**2/87e-5));for(let x=0;x<5;x++){let m=(u-(.213-.008*x))/(.108-.009*x),p=f-(.592-.091*x-.018*m+.013*m*m);h.y+=.009*Ue(-p*p/32e-5)*se(0,1-m*m)}}return h});i.push(kn(r,(o,a,c,l)=>{let h=L(Dt*Math.floor(l/(n+1))/s);return Gd([.843,.867,.816],[.082,.17,.221],Et(0,1,.68+h*3.1+Bt(c)*.11))}));for(let o of[-1,1])u_(i,.739,.147,o*.242,.08,.055,.052,d_);return i.push(kn(On(54,9,(o,a)=>Ft(-.56-o*2.93,-.092+.11*L(5*o)+.14*o,(.009+.076*gn(1-o,6))*L(a*Dt)+.17*L(6*o)*o).add(Ft(0,(.009+.076*gn(1-o,6))*K(a*Dt),0))),f_)),Bn(i)}var g_=m_(),Xh=Hn(`
 float x=L.x,z=abs(L.z);
 float patches=fb(L.xz*6.);
 float grain=n(L.xz*270.);
 col*=.76+.42*patches+.085*(grain-.5);
 if(B.r>.6 && x>-.94){
   // Soft irregular pigmentation on the margins, clean ventral centre.
   vec2 uv=L.xz*8.;
   vec2 pr=ns(floor(uv)).rg;
   float rr=length(fract(uv)-.5+(pr-.5)*.6);
   col*=1.-.62*(1.-smoothstep(.04,.19,rr))*smoothstep(.48,.76,patches)*smoothstep(.22,.78,z);
   col*=.94+.07*smoothstep(.0,.34,z);
   if(x>.045 && z<.48){
     // Concentric folds taper at both ends of each opening.
     float grainOffset=(grain-.5)*.0013;
     for(int i=0;i<5;i++){
       float k=float(i);
       float h=(z-(.213-.008*k))/(.108-.009*k);
       float width=max(.0,1.-h*h);
       float q=x-(.592-.091*k-.018*h+.013*h*h)+grainOffset;
       float aperture=1.-smoothstep(.001,.004+.006*width,abs(q));
       float shade=exp(-q*q/.0007);
       float lip=exp(-(q+.012)*(q+.012)/.00007);
       col*=1.-(.415*aperture+.215*shade-.154*lip)*smoothstep(.0,.72,width);
     }
     float m=x-(.775-.009*cos(z*31.)-.018*(z/.143)*(z/.143));
     float h=1.-smoothstep(.075,.15,z);
     float ridge=exp(-m*m/.0018);
     float aperture=1.-smoothstep(.001,.006+.011*h,abs(m+grainOffset));
     col*=1.-(.48*aperture+.22*ridge)*h;
     col+=vec3(.068,.061,.047)*exp(-pow(abs(m+.027)*85.,2.))*h;
     vec2 naris=vec2((x-.851)+.38*(z-.106),z-.106)*vec2(67.,35.);
     float rad=length(naris);
     col*=1.-.53*(1.-smoothstep(.19,1.26,rad))-.11*exp(-rad*rad*.31);
     col*=1.-.092*exp(-abs(x-.823+.20*z)*89.)*h;
   }
 }else{
   vec2 cell=L.xz*7.;
   float dotR=length(fract(cell)-.5+(ns(floor(cell)).rg-.5)*.61);
   col+=vec3(.68,.77,.82)*smoothstep(.04,.12,L.y)*(1.-smoothstep(.094,.15,dotR));
 }
 `+p_,`
float a=abs(p.z)/1.79;
float arg=t*1.19-2.7*a+p.x*.72+modelMatrix[3].x*.11;
p.y+=.758*a*a*sin(arg);
norm.z-=sign(p.z)*norm.y*.424*(2.*a*sin(arg)-2.7*a*a*cos(arg));
p.z+=smoothstep(.9,3.6,-p.x)*.24*cos(t*1.2+p.x);
float trail=max(0.,-p.x);
p.z+=spine.w*trail*trail*.15;
p.y+=spine.z*trail*trail*.13;
norm.x+=.30*trail*(spine.w*norm.z+spine.z*norm.y);
`,{},{spine:{value:new Se}});Xh.vertexShader=`uniform vec4 spine;
`+Xh.vertexShader;var x_="./assets/tip.png",__="./assets/reef.png",v_="./assets/sharks.png",y_="./assets/mola.png",M_="./assets/oceanic.png",Wd=[],b_=new fo;function Gn(i,t,e){let n;return Wd.push(new Promise((s,r)=>{n=b_.load(i,o=>{Pt("loaded").value++,s(o)},void 0,r)})),n.flipY=!1,n.anisotropy=4,{tex:n,w:t,h:e}}var Xd=Gn(__,1254,1254),jh=Gn(x_,2172,724),qd=Gn(v_,1774,887),Yd=Gn(y_,1536,1024),Zd=Gn(M_,2172,724),S_="./assets/turtle.png",w_="./assets/chelonia.png",T_=Gn(w_,1254,1254),A_=Gn(S_,1254,1254),E_="./assets/blue.png",C_=Gn(E_,2172,724),R_="./assets/giants.png",I_="./assets/liv.png",$d=Gn(R_,1774,887),P_=Gn(I_,2172,724),L_="./assets/livhead.png",D_=Gn(L_,1536,1024),U_=Gn("./assets/gallery-fish.png",1254,1254),N_=Promise.all(Wd);function Jd(i,t,e,n,s,r,o,a,c,l){let h={white:[.65,.045,[[144,308],[148,304],[156,300],[166,297],[180,293],[196,290],[210,287],[217,287.5],[229,292],[241,297],[254,301]]],hammer:[.58,.03,[[133,760],[139,756],[154,753],[171,751],[184,752],[197,754],[213,759],[225,763]]],tip:[.59,.032,[[135,474],[151,474],[170,475],[192,476],[216,480],[235,483],[253,486],[273,491],[288,495]]],mega:[.58,.052,[[114,739],[120,738],[145,734],[169,732],[184,733],[201,737],[218,744],[234,748]]]}[a],[u,f,d]=h,[g,x]=d[0],[m,p]=d.at(-1),S=(s-m)/o,M=(r-p)/o,_=[S,M,u,f,(s-g)/o,(r-x)/o,{white:.031,tip:.021,hammer:.014,mega:.021}[a],a==="mega"?.012:0],w=a==="mega";function T(nt){let V=0,G=1;for(let Q=0;Q<24;Q++){let it=(V+G)/2;e(it).x<nt?V=it:G=it}return(V+G)/2}let E=T(g),C=T(m),v=32,y=v+48,I=[];for(let nt=0;nt<=y+c;nt++){let V=nt<v?E*nt/v:nt<=y?Yt(E,C,((nt-v)/(y-v))**1.65):Yt(C,1,(nt-y)/c),{x:G,y:Q,z:it}=e(V),at=it,bt=G-g;if(bt<0)w?at=Yt(it,x+.52*bt,It(-62,0,bt)):at+=(x-e(E).z)*se(0,1+bt/38)**2;else if(bt<78){let xt=bt/78;at=Yt(x+xn(bt)*(w?7.5:a==="tip"?5.75:4.75),it,xt*xt*(3-2*xt))}let Kt=1;for(;Kt<d.length-1&&d[Kt][0]<G;)Kt++;let[P,qt]=d[Kt-1],[Ct,Mt]=d[Kt],mt=Yt(qt,Mt,Et(0,1,(G-P)/(Ct-P))),oe=nt<=v?.5:Yt(Math.acos(Et(-1,1,1-2*(mt-Q)/se(.01,at-Q)))/Dt,.25,Et(0,1,(G-m)/120));I.push({u:V,x:G,top:Q,base:it,bottom:at,seam:mt,cut:oe})}function D(nt,V,G){let{u:Q,x:it,top:at,base:bt,bottom:Kt,seam:P}=I[nt],qt=n(Q,V),Ct=Yt(at,Kt,.5-.5*K(V*Dt)),Mt=Bt(Ct-P),mt=nt<v?0:Et(0,1,(m+4-it)/12),xt=(w&&nt<v?It(g-27,g,it):mt)*se(0,1-Mt/(w?22:6)),zt=w?Et(0,1,(it-232)/225)*Et(0,1,(1100-it)/470):0;if(qt[1]=Ct+(Ct-681)*zt*.165,w&&G<0){let Pe=.53*Mt*Ue(-Mt/23);qt[0]-=Pe*(1-It(g,g+54,it))}return qt[6]=it,qt[7]=Ee(bt-1,Ct-G*xt*(w?13:4.5)),w&&Ct>708&&it<211&&(qt[6]+=(211-it)*It(708,734,Ct)*.91),qt[4]=mt*se(0,1-Mt/(w?4.7:3.4)),qt}let z=nt=>{t.at(-1).userData.jaw=nt},B=I.length-1;for(let nt of[1,-1]){let V=nt>0?0:v;i(B-V,l,(G,Q)=>{let it=V+Math.round((B-V)*G),at=I[it].cut;return D(it,nt>0?(2*Q-1)*at:at+(1-2*at)*Q,nt)},!1),z(nt)}let Y=t.at(-1),W=[],J=Y.attributes.position;for(let nt=0;nt<J.count;nt++){let V=Math.floor(nt/(B-v+1))/l,G=J.getX(nt),Q=Et(0,1,(_[4]-G)/.054),it=L(_e*V);W.push(gn(se(0,it),1.25)*Q*Q*(3-2*Q))}Y.userData.throat=W;let H=t.at(-2).attributes.normal,et=t.at(-1).attributes.normal;for(let nt=y;nt<=B;nt++)for(let V of[0,1]){let G=nt+V*l*(B+1),Q=nt-v+(1-V)*l*(B-v+1),it=Ft().fromBufferAttribute(H,G).add(Ft().fromBufferAttribute(et,Q)).normalize();H.setXYZ(G,...it),et.setXYZ(Q,...it)}let lt=[],yt=0;for(let nt=v;nt<=y;nt++){let[V,G,Q]=D(nt,I[nt].cut,1),it=lt.at(-1);it&&(yt+=Math.hypot(V-it.x,Q-it.z)),lt.push({x:V,y:G,z:Q,distance:yt})}for(let nt of[1,-1])i(y-v,w?48:32,(V,G)=>{let{x:Q,y:it,z:at}=lt[Math.round(V*(y-v))],bt=2*G-1,Kt=(1-bt*bt)*L(_e*V),P=w?1.85*L(55*V+4.4*bt*bt)*Kt:0;return[Q,it-nt*(Bt(at)*.15*Kt+P),at*bt,5,V,bt,s,r]},!1),z(nt);for(let nt of[1,-1])for(let V of[-1,1])i(y-v,w?8:12,(G,Q)=>{let it=Math.round(G*(y-v)),{x:at,y:bt,z:Kt,distance:P}=lt[it],qt=lt[se(it-1,0)],Ct=lt[Ee(it+1,y-v)],Mt=w&&it===0?0:Math.atan2(Ct.x-qt.x,Ct.z-qt.z);if(w){let xt=1-.55*G*G,zt=7.6*xt*Q,Pe=.45*K(.38*P+.3*nt)+.15*L(.83*P),Ce=L(_e*Q)*(1.65+Pe)*xt;return[at+zt*K(Mt),bt+nt*(Ce+.74*Q),V*(Kt-zt*L(Mt)),7,G,Q,s,r]}let mt=(a==="white"?3.6:2.5)*(1-.57*G*G),oe=mt*(.62+K(Dt*Q));return[at+oe*K(Mt),bt+nt*mt*(.14+.78*L(Dt*Q)),V*(Kt-oe*L(Mt)),7,G,L(Dt*Q),s,r]},!1),z(nt);let Xt=Math.round((y-v)*.44),ce=lt.slice();for(let nt=y+1;nt<=y+2;nt++){let[V,G,Q]=D(nt,I[nt].cut,1);ce.push({x:V,y:G,z:Q})}for(let nt of[-1,1])i(Xt+2,24,(V,G)=>{let Q=Math.round(V*(Xt+2)),it=4*G*(1-G),at=.11*(y-v)*gn(it,.56)*se(0,1-Q/Xt),bt=y-v-Xt+Q+at,Kt=Ee(ce.length-2,Math.floor(bt)),P=ce[Kt],qt=ce[Kt+1],Ct=Yt(P.x,qt.x,bt-Kt),Mt=Yt(P.y,qt.y,bt-Kt),mt=Yt(P.z,qt.z,bt-Kt),oe=it*(.035+.021*L(V*18-5*G)),xt=.012*se(0,Q-Xt);return[Ct,Mt,nt*mt*(1-oe-xt),8,G,V,s,r]},!1),z(2);let de=w?9:a==="hammer"?13:11;for(let nt of[-1,1])for(let V=-de;V<=de;V++){let G=(V+(nt<0?.42:0))*.74/(de+.5),Q=Bt(G)*yt,it=1;for(;it<lt.length-1&&lt[it].distance<Q;)it++;let at=lt[it-1],bt=lt[it],Kt=(Q-at.distance)/(bt.distance-at.distance),P=Yt(at.x,bt.x,Kt),qt=Yt(at.z,bt.z,Kt),Ct=Yt(at.y,bt.y,Kt),Mt=Math.atan2(bt.x-at.x,bt.z-at.z),mt=G<0?-1:1,oe=nt>0?1:.76,xt=gn(1-.72*Bt(G),1.15),zt=yt*(w?.4:.39)/de*oe*xt*(1+.068*L(V*2.4+nt)),Pe=w?nt>0?2.55:2.1:a==="white"?2.6:1.85,Ce=zt*Pe*(.94+.11*K(2*V+.4*nt)),R=w?1.62:1.68;w&&(i(14,6,(b,k)=>{let Z=Dt*b,tt=1-.14*k,$=K(Z)*zt*.97*tt,Rt=zt*(R+.69*L(Z)*tt),ut=zt*(.88*k-.15-.185*K(2*Z)*k);return[P+$*L(Mt)+Rt*K(Mt),Ct+nt*ut,mt*(qt+$*K(Mt)-Rt*L(Mt)),9,k,K(Z),s,r]},!1),z(nt)),i(w?22:10,w?14:10,(b,k)=>{let Z=zt*gn(1-b,w?.73:.81)*K(Dt*k)*(w?1+.031*L(b*59)+.16*L(b*_e):1),tt=zt*(R+.35*L(Dt*k)*(1-b*b)+.8*b*b);return[P+Z*L(Mt)+tt*K(Mt)+(w?b*b*zt*(.25+.56*Bt(G)):0),Ct+nt*(b*Ce-zt*.27),mt*(qt+Z*K(Mt)-tt*L(Mt)),6,b,w?K(Dt*k):L(Dt*k),s,r]},!1),z(nt)}return _}function Zl(i,t,e,n,s,r,o=0){let[a,c,l,h,u,f,d,g]=i,x=u-a,m=at=>(at=Et(0,1,at),at*at*(3-2*at)),p=Et(0,1,(t-a)/x),S=m((t-a)/(x*.34)),M=Et(0,1,Bt(n)/h),_=1-M*M,w=m((t-a+.068)/.108),T=h*2*r*w,E=a-.061,C=t-E,v=C*L(T)+e*(K(T)-1),y=C*(K(T)-1)-e*L(T),I=1-m((e-f-.006)/.038),D=r*I*p,z=Et(0,1,(t-u)/(.5-u)),B=d*.55*r*D*(1-.97*z),Y=y+B,W=v+(h*.14*_-d*.35)*D,J=l*r,H=t-a,et=e-c,lt=g*r*(2.7-1.7*r),yt=(d*.22+h*.06)*r-lt,Xt=H*(K(J)-1)+et*L(J),ce=Yt(y,Xt+yt*p,S),de=Yt(v,-H*L(J)+et*(K(J)-1)+h*.09*M*M*r,S),nt=a-.185,V=Et(0,1,(t-nt)/(u-nt)),G=V*V*(1.84-.84*V),Q=V*(yt+x*(K(J)-1))*.62,it=-G*(x*L(J)+h*.036*r);return[Yt(Yt(Y,ce,s),Q,o),Yt(Yt(W,de,s),it,o),n*r*(.04*p+.105*V*o)]}function Kd(i,t){for(let n of i){let s=n.userData.jaw||0,{position:r,tint:o,normal:a}=n.attributes,c=new Float32Array(r.count*3),l=c.slice();if(s)for(let u=0;u<r.count;u++){let f=s===2?o.getY(u):s<0?1:0,d=r.getX(u),g=r.getY(u),x=r.getZ(u);if(d<t[0]-.19)continue;let m=n.userData.throat?.[u]||0,p=Zl(t,d,g,x,f,1,m),S=Zl(t,d,g,x,f,.5,m);c.set(p,u*3);for(let M=0;M<3;M++)l[u*3+M]=4*S[M]-2*p[M]}n.setAttribute("jawTravel",new ke(c,3)),n.setAttribute("jawArc",new ke(l,3));let h=a.clone();if(s){let u=r.clone();for(let f=0;f<c.length;f++)u.array[f]+=c[f];n.setAttribute("position",u),n.setAttribute("normal",h),n.computeVertexNormals(),n.setAttribute("position",r),n.setAttribute("normal",a);for(let f=0;f<r.count;f++)r.getX(f)<t[0]-.18&&h.copyAt(f,a,f)}n.setAttribute("jawNormal",h)}let e=Bn(i);return e.userData.jaw=t,e}var jd=`
 p+=(jawTravel+jawArc*(1.-attack.x))*attack.x;
 norm=normalize(mix(norm,jawNormal,attack.x)+vec3(0.,.00001,0.));
`,F_=`
 if(B.x>4.5){
   if(attack.x<.018)discard;
   float gum=smoothstep(.66,.99,abs(B.z));
   float grainLip=fb(L.xy*140.+L.z*57.);
   float wet=.08*pow(abs(dot(reflect(rd,norm),normalize(vec3(-.5,1.,-.27)))),19.);
   vec3 enamel=mix(vec3(.36,.208,.164),vec3(.889,.801,.66),smoothstep(.09,.65,B.y));
   enamel*=.96+.16*grainLip+.08*abs(B.z)+.032*cos(32.*B.z);
   float throat=smoothstep(.33,.92,B.y);
   float rugae=.5+.5*sin(B.y*71.+3.6*cos(B.z*2.4)+2.*grainLip);
   float folds=.70+.30*rugae;
   vec3 tissue=mix(vec3(.32,.094,.088),vec3(.60,.274,.245),gum);
   tissue*=mix(1.,.17,throat)*folds*(.68+.61*grainLip);
   if(B.x>5.5)tissue=enamel;
   if(B.x>6.5){
    float ripple=.5+.5*cos(102.*B.y+3.*grainLip);
    tissue=mix(vec3(.18,.055,.058),vec3(.44,.18,.165),clamp(.48-.38*B.z,0.,1.));
    tissue*=.58+.42*grainLip+.14*ripple;
   }
   if(B.x>7.5){
    float crease=clamp(B.z+.085*sin(B.z*22.+B.y*6.),0.,1.);
    tissue=mix(vec3(.32,.146,.129),vec3(.106,.043,.048),smoothstep(.0,.87,crease));
    tissue*=.63+.54*grainLip+.12*sin(B.z*28.+4.*grainLip);
   }
   vec3 inside=(tissue+wet)*vec3(.87,.92,.98)*(.68+.32*top);
   col=mix(water(rd),inside,exp(-.047*max(0.,d-2.)));
 }
`;function Qd(i){return i.uniforms.attack={value:Ft()},i.vertexShader=`attribute vec3 jawTravel,jawArc,jawNormal; uniform vec3 attack;
`+i.vertexShader,i.fragmentShader=`uniform vec3 attack;
`+i.fragmentShader,i}var Bh=new Map;function B_(i,t){let e=i.tex.uuid+t;if(Bh.has(e))return Bh.get(e);let n=["whale","blue"].includes(t),s={shark:2.42,reef:7.3,mola:1.78,puff:11.7,blue:.66,whale:.89,oar:2.74}[t],r={shark:.104,reef:.154,mola:.016,puff:.032,blue:.071,whale:.099,oar:.086}[t],a=Hn(`
 vec4 skin=texture(pattern,U);
 if(B.r>.2){
   float aa=max(.085,fwidth(skin.a)*.68);
   alpha=smoothstep(.26-aa,.26+aa,skin.a);
   if(alpha<.06)discard;
 }
 if(skin.a<.7&&B.r<.2){
   vec4 edge=texture(pattern,U+vec2(.0,.006*sign(L.y)));
   if(edge.a>skin.a)skin=edge;
 }
 vec3 base=skin.rgb;
 ${t==="shark"?`
 float station=.50-L.x;
 float pigment=fb(L.xz*59.);
 float pore=n(L.xz*1100.);
 if(B.r<.5){
   base*=1.-.71*B.g;
   float ventral=B.b;
   float joint=${i===jh?".23":"(U.y<.5?.278:.222)"};
   float root=smoothstep(joint-.019,joint+.002,station)*(1.-smoothstep(.41,.45,station));
   float lower=smoothstep(.46,.56,station)*(1.-smoothstep(.73,.81,station));
   float belt=mix(.65,.303,root);
   belt=mix(belt,.46,lower);
   float cover=smoothstep(belt-.105,belt+.041,ventral+.046*(pigment-.5));
   cover*=smoothstep(.125,.213,station)*(1.-smoothstep(.765,.824,station));
   vec3 cream=vec3(.868,.853,.811)+.089*(pigment-.5)+.053*(pore-.5);
   cream*=.935+.063*ventral+.046*(fb(L.xz*22.)-.5);
   cream*=1.-.105*root*exp(-abs(ventral-.412)*8.);
   // At the chin and across the cephalofoil use local skin detail.
   // A side projection otherwise stretches the lip pigment into stripes.
   float chin=smoothstep(.343,.401,L.x)*smoothstep(.54,.93,ventral);
   base=mix(base,cream,max(cover,.83*chin*(1.-B.g)));
   if(B.b>1.5){
    float value=B.b-3.;
    float fade=smoothstep(-.15,.48,value+.23*(pigment-.5));
    base=mix(vec3(.237,.264,.29),cream*.93,fade)*(.90+.19*pigment+.07*(pore-.5));
   }
 }else if(B.r<1.5 && station>.565 && station<.745 && L.y<0.){
   base=mix(base,vec3(.72,.72,.712)+.07*(pigment-.5),.86);
 }else if(B.r>1.5&&B.r<2.5){
   float edge=smoothstep(.58,.99,abs(B.g));
   float pale=smoothstep(-.17,.19,B.b)*(1.-.93*edge);
   vec3 web=vec3(.77,.765,.74)+.104*(pigment-.5)+.045*(pore-.5);
   base=mix(base,web,pale*.93);
 }
 `:n?`
 if(B.r<.5){
   float station=.5-L.x;
   float throat=smoothstep(.09,.21,station)*(1.-smoothstep(.47,.636,station));
   float weight=smoothstep(.58-.24*throat,.87-.19*throat,B.b);
   weight*=smoothstep(.037,.104,station)*(1.-smoothstep(.57,.78,station));
   float span=.074+.065*sin(4.44*station+.069);
   float ridges=cos((L.z/span+.021*sin(L.x*12.)+.011*(fb(L.xz*28.)-.5))*87.);
   vec3 pleats=vec3(.575,.59,.60)+.143*(fb(L.xz*63.)-.5)-.158*pow(.5-.5*ridges,4.)+.071*(fb(L.xz*164.)-.5);
   base=mix(base,pleats,weight);
   ${t==="blue"?`
   // Keep the textured flipper on the projecting fin only.
   float root=smoothstep(.285,.33,station)*(1.-smoothstep(.387,.445,station))*smoothstep(.0,.49,B.b);
   base=mix(base,mix(texture(pattern,vec2(U.x,.447)).rgb,pleats,.53),root);
   `:""}
 }
 ${t==="blue"?`
 if(B.r>2.5)base=texture(pattern,vec2(.51+L.z*.76,.4+.12*B.b)).rgb;
 base=mix(base,vec3(.35,.446,.53),.095);
 `:""}
 `:""}
 float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.45,1.,-.34)))),15.);
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float k=caustic(P,1.54);
 float oc=fb(P.xz*.91-P.y*.36+t*.126);
 float illum=.51+.47*oc+.35*top+.41*facing;
 float grain=texture(randomMap,U*9.).r;
 base*=.945+grain*.096;
 col=base*vec3(.855,.97,1.06)*illum*(.94+(.16+facing*.82)*k);
 col+=vec3(.43,.83,.98)*(.18*rim+.31*shine)*(.42+.58*top);
 col+=vec3(.08,.17,.23)*(.24+.37*top);
 float dist=max(.0,d-3.);
 vec3 att=exp(-vec3(.088,.057,.041)*dist);
  col=bounceLight(col,norm,rd);
 col=col*att+water(rd)*(1.-att)+rays(rd,d)*.62;
 ${t==="shark"?F_:""}
 `,`
 float len=length(modelMatrix[0].xyz);
 float phase=t*${s.toFixed(2)}*(.92+.12*sin(44.*len))+len*188.+.37*sin(t*.99+len*22.);
 float u=.5-p.x;
 float arg=phase-u*${t==="oar"?"11.2":"5.5"};
 float amp=${r.toFixed(3)};
 ${t==="shark"?"arg+=attack.z; amp*=1.+attack.y*.63;":""}
 float w=pow(max(.0,u-.125),2.)+.035;
 float sw=sin(arg)*amp*w;
 float grad=amp*(2.*max(.0,u-.125)*sin(arg)-5.5*w*cos(arg));
 ${n?"p.y+=sw;norm.x+=norm.y*grad;":"p.z+=sw;norm.x+=norm.z*grad;"}
 ${t==="shark"?`
 ${jd}
 // The tail follows the previous track while the head enters the next turn.
 // Rotate the cross sections with the tangent and compensate for arc length.
 vec2 curve=p.x>0.?spine.xy:spine.zw;
 vec2 slope=2.*p.x*curve;
 float axial=p.x;
 p.x-=dot(slope,p.yz)+axial*dot(slope,slope)/6.;
 p.yz+=axial*axial*curve;
 norm=normalize(vec3(norm.x-dot(slope,norm.yz),norm.yz+norm.x*slope));
 if(B.r>1.5&&B.r<2.5){
   float reach=abs(B.g);
   p.y+=reach*reach*(.029*spine.x+.006*cos(phase*.51+sign(B.g)*.32));
   p.z+=.003*B.g*sin(phase*.53);
 }
 `:`
 p.z+=B.g*sin(phase-.54*B.g)*${t==="puff"?".075":t==="reef"?".052":".019"};
 p.y+=abs(B.g)*.016*cos(phase+.51);
 `}
 ${t==="mola"?"p.z+=B.b*.131*sin(phase-abs(p.y)*1.5);":""}
 ${t==="oar"?"p.z+=.028*sin(5.*t-u*21.)*u;p.x+=.008*sin(arg*2.);":""}
 `,{alphaToCoverage:!0},{pattern:{value:i.tex}},"uniform sampler2D pattern;");return t==="shark"&&(Qd(a),a.uniforms.spine={value:new Se},a.vertexShader=`uniform vec4 spine;
`+a.vertexShader),Bh.set(e,a),a}function Li(i,t,e,n,s=[],r=[],o){let[a,c,l]=e,h=[],u=t==="reef"||t==="puff";function f(p,S,M){let _=[],w=[],T=On(p,S,(E,C)=>{let[v,y,I=0,D=0,z=0,B=0,Y=v,W=y]=M(E,C);return _.push(Y/i.w,W/i.h),w.push(D,z,B),Ft((a-v)/l,(c-y)/l,I/l)});T.setAttribute("uv",new jt(_,2)),T.setAttribute("tint",new jt(w,3)),h.push(T)}let d=Je(n),g=Je(n.map(p=>[p[3],0])),x=(p,S)=>{let{x:M,y:_,z:w}=d(p),T=g(p).x,E=Yt(_,w,.5-.5*K(S*Dt)),C=T*L(S*Dt);return[M,E,C,0,0,["shark","blue","whale"].includes(t)?-K(S*Dt):0]},m;t==="shark"?m=Jd(f,h,d,x,a,c,l,i===jh?"tip":c>500?"hammer":"white",168,36):f(u?33:104,u?18:44,x);for(let[p,S,M=0]of s){let _=Je(p),w=Je(S);f(u?9:42,u?8:22,(T,E)=>{let C=_(T).lerp(w(T),.5-.5*K(Dt*E));return[C.x,C.y,C.z+l*(u?.006:.011)*L(Dt*E)*gn(1-T,.58),1,0,M*T*T]})}for(let[p,S,M,_]of r)for(let w of[-1,1]){let T=Je(p),E=Je(S);f(u?8:23,u?8:14,(v,y)=>{let I=.5-.5*K(Dt*y),D=T(v).lerp(E(v),I),z=L(Dt*y)*l*(u?.005:.009)*xn(1-v),B=w*(D.z+M*v+z);return[D.x,D.y,B,2,w*v,t==="shark"?-L(Dt*y):0]});let C=h.at(-1).attributes.position;for(let v=0;v<C.count;v++){let y=v%((u?8:23)+1)/(u?8:23),I=L(Dt*Math.floor(v/(u?9:24))/(u?8:14));t==="shark"&&C.setY(v,C.getY(v)+.011*I*xn(1-y)),C.setY(v,C.getY(v)*(1-y*(1-_))+L(y*_e)*.009-(t==="shark"?.078:0)*y)}h.at(-1).computeVertexNormals()}if(o){let p=h.length;if(o(f),m)for(let S of h.slice(p))S.userData.jaw=1}return[m?Kd(h,m):Bn(h),B_(i,t)]}var _n=Li(jh,"shark",[1085,400,2150],[[14,408,413,1],[41,389,438,49],[180,341,494,97],[436,269,529,137],[680,234,540,149],[840,227,543,152],[1120,261,513,112],[1430,309,469,68],[1708,359,446,41],[1810,357,448,18],[1901,402,410,1]],[[[[698,253],[785,188],[906,56],[978,15]],[[1056,262],[985,169],[981,56],[978,15]]],[[[1430,327],[1510,292],[1579,252]],[[1620,353],[1584,311],[1579,252]]],[[[1454,458],[1556,526]],[[1620,448],[1556,526]]],[[[1674,386],[1869,273],[2144,121]],[[1891,447],[2012,298],[2144,121]]],[[[1696,427],[1843,570],[1970,652]],[[1894,409],[1901,492],[1970,652]]]],[[[[522,491,111],[642,615,116],[787,703,111]],[[753,518,75],[769,617,100],[787,703,111]],425,.48],[[[1156,494,57],[1301,555,54]],[[1327,477,45],[1301,555,54]],104,.76]]),Vn=Li(qd,"shark",[887,242,1730],[[26,246,254,1],[55,232,272,54],[147,198,309,91],[273,162,355,126],[458,122,370,143],[657,111,375,138],[835,121,369,133],[1090,173,339,92],[1272,205,296,48],[1425,218,269,29],[1530,207,287,15],[1586,245,249,1]],[[[[646,139],[738,75],[802,22],[842,6]],[[908,155],[857,92],[846,45],[842,6]]],[[[1234,213],[1319,181]],[[1337,218],[1319,181]]],[[[1234,290],[1289,310]],[[1320,285],[1289,310]]],[[[1405,240],[1518,154],[1647,76],[1738,34]],[[1586,273],[1610,183],[1671,100],[1738,34]]],[[[1425,250],[1516,334],[1651,429]],[[1584,227],[1602,338],[1651,429]]]],[[[[502,316,112],[600,391,118],[701,428,134]],[[684,323,91],[681,381,124],[701,428,134]],337,.55],[[[1042,330,42],[1144,366,40]],[[1165,302,47],[1144,366,40]],102,.65]]),Kn=Li(qd,"shark",[883,724,1745],[[34,719,725,1],[89,697,747,41],[206,688,782,62],[337,654,808,83],[534,620,813,97],[741,636,811,83],[900,661,781,57],[1091,670,769,44],[1257,690,740,27],[1345,699,730,8],[1358,710,718,1]],[[[[486,652],[595,565],[699,463],[775,435]],[[785,649],[721,567],[747,486],[775,435]]],[[[1077,682],[1170,630]],[[1199,692],[1170,630]]],[[[1079,764],[1146,796]],[[1180,751],[1146,796]]],[[[1224,713],[1398,615],[1612,525],[1754,475]],[[1354,740],[1487,644],[1630,538],[1754,475]]],[[[1241,725],[1312,794],[1385,847]],[[1365,691],[1363,787],[1385,847]]]],[[[[412,777,69],[493,841,72],[565,870,76]],[[557,791,48],[547,833,55],[565,870,76]],303,.61],[[[855,768,38],[991,821,34]],[[1012,757,30],[991,821,34]],104,.65]],i=>{for(let t of[-1,1])i(44,32,(e,n)=>{let s=n*Dt,r=1-.095*L(_e*e)-.97*gn(e,35),o=84+18*L(_e*(e+.3))-17*e;return[108+24*e+K(s)*o*r,721-31*e*e+L(s)*31*r,t*245*e,0,0,3+L(s),213+K(s)*27,721+L(s)*36]}),i(32,22,(e,n)=>{let s=L(n*_e),r=14*K(e*Dt)*s,o=14*L(e*Dt)*s;return[133+r,691+o,t*(235+15*K(n*_e))]})}),sc=Li(Yd,"mola",[381,511,711],[[31,475,521,2],[64,431,577,52],[136,375,656,84],[250,313,721,106],[404,278,751,110],[539,298,721,71],[615,321,706,33],[686,394,655,14],[706,470,554,2]],[[[[380,303],[457,234],[516,115],[584,25]],[[586,327],[592,237],[597,94],[584,25]],1],[[[369,727],[417,789],[461,932],[512,998]],[[573,690],[561,846],[537,961],[512,998]],-1],[[[582,349],[668,360],[705,409],[733,464],[734,537]],[[571,681],[647,694],[686,651],[723,595],[734,537]]]],[[[[279,534,94],[344,460,101]],[[315,545,92],[364,520,105],[344,460,101]],64,1]]),Qh=Li(Yd,"puff",[1156,535,720],[[801,534,554,1],[829,506,579,52],[899,458,610,97],[1048,421,653,124],[1173,435,630,103],[1306,494,583,48],[1387,509,572,16],[1416,527,551,2]],[[[[1360,514],[1456,460],[1483,454],[1515,538]],[[1366,568],[1463,626],[1482,632],[1515,538]]],[[[1205,472],[1289,384]],[[1315,490],[1316,418],[1289,384]]],[[[1201,612],[1289,672]],[[1304,578],[1310,637],[1289,672]]]],[[[[1026,524,111],[1088,483,112],[1111,535,114]],[[1026,572,110],[1088,589,117],[1111,535,114]],62,1]]),Do=Li(Zd,"whale",[1081,197,2160],[[8,170,186,5],[60,134,237,91],[214,105,259,156],[515,65,352,190],[754,44,375,180],[987,35,358,164],[1281,53,316,118],[1651,120,256,70],[1897,182,233,39],[2016,198,215,5]],[[[[1275,69],[1419,5]],[[1460,86],[1411,38],[1419,5]]]],[[[[609,211,150],[745,356,184],[914,448,186],[1111,501,178]],[[753,231,142],[872,296,166],[1006,421,179],[1111,501,178]],481,.69]],i=>{for(let t of[-1,1])i(32,14,(e,n)=>{let s=Dt*n,r=(1-K(s))*.5,o=1891+171*e+94*e*e+199*r*(1-e*e),a=206-11*e+13*(1-e)*L(s);return[o,a,t*413*e,0,0,0,Ee(2132,o),207+t*(8+102*e)]})}),rc=Li(Zd,"oar",[1090,622,2160],[[20,635,645,2],[67,596,662,36],[168,582,675,39],[384,591,677,35],[958,606,659,27],[1488,622,650,20],[1940,638,645,4],[2130,638,640,1]],[[[[45,597],[201,551],[942,581],[1506,604],[2121,637]],[[51,611],[209,607],[941,615],[1506,632],[2121,641]]],[[[46,590],[144,491],[326,472],[501,518]],[[95,594],[157,529],[321,492],[501,518]]]]),Nr=[];function zr(i,t,e,n,s,r=[]){Nr.push(Li(Xd,"reef",[i,t,604],e,[n,...s],r))}zr(323,233,[[27,259,274,1],[67,200,313,37],[153,137,351,59],[268,104,363,65],[373,129,334,51],[465,207,262,20],[503,218,242,4]],[[[451,231],[553,196],[613,166],[612,230]],[[452,240],[547,264],[611,299],[612,230]]],[[[[119,166],[202,85],[312,74],[438,122],[496,185]],[[148,165],[208,126],[312,126],[442,165],[496,185]]],[[[245,342],[372,380],[501,268]],[[252,349],[378,319],[501,268]]]],[[[[174,276,59],[246,210,58]],[[194,290,58],[233,282,63],[246,210,58]],32,1]]);zr(938,237,[[644,279,286,2],[718,274,291,14],[758,244,304,29],[822,148,333,55],[917,84,351,66],[1011,72,362,57],[1086,177,317,27],[1114,229,264,9]],[[[1100,231],[1210,167],[1229,244]],[[1102,263],[1193,325],[1229,244]]],[[[[831,158],[931,51],[1112,70],[1123,215]],[[858,180],[968,117],[1052,118],[1123,215]]],[[[850,328],[1014,384],[1130,380],[1121,275]],[[863,303],[1031,311],[1107,302],[1121,275]]]]);zr(319,619,[[20,636,659,2],[54,602,678,34],[131,558,700,56],[247,528,711,67],[359,538,690,57],[458,591,650,23],[509,603,648,11]],[[[476,605],[557,572],[612,531],[589,629]],[[475,639],[549,672],[615,716],[589,629]]],[[[[145,575],[249,490],[409,514],[474,578]],[[164,567],[274,539],[394,559],[474,578]]],[[[341,680],[467,714]],[[444,647],[467,714]]],[[[206,700],[282,759]],[[256,699],[282,759]]]]);zr(936,615,[[635,632,651,2],[700,566,691,47],[801,524,707,58],[905,509,714,55],[1004,559,659,36],[1089,601,619,12],[1121,605,616,5]],[[[1072,605],[1157,560],[1234,496]],[[1102,618],[1165,594],[1234,496]]],[[[[1085,606],[1156,636],[1236,741]],[[1091,619],[1158,681],[1236,741]]],[[[862,524],[969,452]],[[1043,580],[958,490],[969,452]]],[[[876,685],[993,762]],[[1065,629],[976,711],[993,762]]]]);zr(318,1010,[[21,1043,1064,2],[81,968,1110,38],[152,912,1141,61],[266,863,1159,75],[400,872,1118,55],[468,982,1052,16],[503,995,1040,9]],[[[458,992],[589,944],[617,1026]],[[465,1044],[593,1099],[617,1026]]],[[[[146,938],[274,839],[470,841],[532,878]],[[231,945],[388,938],[478,965],[532,878]]],[[[264,1120],[412,1190],[521,1151]],[[374,1086],[465,1064],[521,1151]]]]);zr(949,1020,[[655,1065,1081,3],[706,1018,1105,36],[825,886,1160,57],[945,853,1172,68],[1060,888,1129,47],[1126,997,1054,13]],[[[1112,1008],[1211,939],[1235,1019]],[[1115,1046],[1210,1110],[1235,1019]]],[[[[758,934],[891,821],[1062,855],[1130,988]],[[831,947],[979,894],[1091,972],[1130,988]]],[[[921,1144],[1082,1189],[1140,1104]],[[1003,1108],[1101,1025],[1140,1104]]]]);var oc=Li(C_,"blue",[1086,341,2172],[[5,298,310,6],[23,281,328,62],[92,263,373,112],[231,242,425,133],[441,222,469,147],[660,222,487,148],[877,223,490,137],[1120,224,477,126],[1358,225,445,100],[1534,228,406,72],[1678,238,381,46],[1842,278,366,28],[1950,320,354,15],[2010,332,348,3]],[[[[1532,232],[1580,220],[1627,207],[1652,206]],[[1677,241],[1640,227],[1642,214],[1652,206]]]],[[[[661,364,124],[735,426,136],[844,491,119],[960,519,101],[1010,528,88]],[[743,376,115],[827,427,113],[902,476,110],[958,509,96],[1010,528,88]],216,.89]],i=>{for(let t of[-1,1])i(48,20,(e,n)=>{let s=Dt*n,r=(1-K(s))*.5,o=1882+39*e+242*e*e,a=2057+80*xn(e)-51*e+77*e*e;return[Yt(o,a,r),337-21*e*e+16*(1-e)*L(s),t*311*e,3,0,K(s),1086+t*402*e,292+L(s)*32]})}),It=(i,t,e)=>{let n=Et(0,1,(e-i)/(t-i));return n*n*(3-2*n)},ee=i=>Ue(-i*i);function tu(i,t,e,n,s,r,o,a){let c=[],l=Je(r),h=Je(r.map(p=>[p[3],0]));function u(p,S,M,_=!0){let w=[],T=[],E=On(p,S,(C,v)=>{let[y,I,D,z=0,B=0,Y=0,W=y,J=I]=M(C,v);return w.push(W/t.w,J/t.h),T.push(z,B,Y),Ft((e-y)/s,(n-I)/s,D/s)});if(_){let C=E.attributes.normal;for(let v=0;v<=p;v++){let y=v+(p+1)*S,I=Ft().fromBufferAttribute(C,v).add(Ft().fromBufferAttribute(C,y)).normalize();C.setXYZ(v,...I),C.setXYZ(y,...I)}}E.setAttribute("uv",new jt(w,2)),E.setAttribute("tint",new jt(T,3)),c.push(E)}let f=(p,S)=>{let{x:M,y:_,z:w}=l(p),T=h(p).x,E=K(Dt*S),C=L(Dt*S),v=Yt(_,w,.5-.5*E);return o(M,v,T,E,C,p)},d;i==="mega"?d=Jd(u,c,l,f,e,n,s,"mega",286,64):u(286,128,f);function g(p,S,M={}){let _=Je(S),w=Je(S.map(T=>[T[3],T[4]||0]));for(let T of p===1?[1]:[-1,1])u(50,24,(E,C)=>{let v=K(Dt*C),y=L(Dt*C),{x:I,y:D,z}=_(E),{x:B,y:Y}=w(E),W=Yt(I,D,.5-.5*v),J=B*y*(1+.29*v),H=p===1?z:z+J,et=p===1?J:T*(Y-.24*J);return p!==1&&(H+=E*(M.twist||0)*v*(D-I)/150),[W,H,et,p,T*E,y,W,z]})}function x(p,S,M){for(let _ of[-1,1])u(58,28,(w,T)=>{let E=K(Dt*T),C=L(Dt*T),v=p+M*(.22*w+.77*w*w-.052*L(w*_e)),y=p+M*(.635+.32*xn(w)+.035*w*w-.097*L(w*_e)),I=y-v,D=Yt(v,y,.5-.5*E),z=S+M*(.032*L(_e*w)-.119*w*w)+C*I*(.104+.043*E)+I*.036*E;return[D,z,_*w*M,3,_*w,C,e+M*w,n+.21*M*C]})}a(u,g,x,l,h,c);let m=O_(i,t,e,n,s);return d?[Kd(c,d),Qd(m)]:[Bn(c),m]}function eu(i,t,e,n,s,r){let o=(i-e)/s,a=(t-n)/s-o*r,c=Math.hypot(o,a*1.23);return s*(.3*ee(c*.99)+.17*ee((c-1.16)*3.45)-.26*ee(c*.56)+.1*ee((a+1.7)*2.75)*ee(o*.49))}var z_=`
 if(B.x>4.5){
   if(attack.x<.018)discard;
   float mottled=fb(91.*skinCoord+vec2(17.,39.));
   float relief=.74+.29*grain+.17*mottled;
   float shine=pow(abs(dot(reflect(rd,norm),normalize(vec3(-.39,1.,-.18)))),22.);
   float edgeLight=.49+.35*top+.30*facing;
   float depth=clamp(B.y,0.,1.);
   float lateral=abs(B.z);
   vec3 tissue;
   if(B.x<5.5){
    // Cross folds lose light as they recede into the pharynx.
    // Open space recedes along the centreline. Leave the layers along
    // the walls visible at the very back, including in a frontal view.
    float span=clamp(lateral+.036*(mottled-.5),0.,1.);
    float recess=depth*(1.-.49*span*span);
    float ridge=sin(52.*depth+6.*span*span+grain*2.);
    float arch=depth-.29*span*span+.016*mottled;
    float rolls=.5+.5*sin(53.*arch+1.35*grain);
    float shadow=1.-smoothstep(.45,1.045,recess);
    float rimlight=pow(smoothstep(.18,.97,span),2.);
    float fold=pow(rolls,2.)*(.29+.71*span);
    tissue=vec3(.008,.011,.015)+vec3(.156,.139,.14)*shadow*(.66+.34*ridge);
    tissue+=vec3(.23,.219,.21)*fold*(.23+.77*shadow);
    tissue+=vec3(.126,.12,.116)*rimlight;
    tissue=tissue*relief+.018*shine*shadow;
   }else if(B.x<6.5){
    // Mineral enamel with a shaded neck and fine longitudinal ridging.
    float neck=smoothstep(.25,.63,depth+.12*B.z*B.z+.095*(grain-.5));
    float flute=.033*cos(39.*B.z+grain*2.7)+.035*sin(8.*B.z+3.*depth);
    float bevel=1.-smoothstep(.47,.98,lateral);
    vec3 enamel=mix(vec3(.27,.249,.215),vec3(.90,.88,.792),neck);
    tissue=enamel*(.49+.34*bevel+.16*grain+.13*B.z+flute)*(.74+.2*top+.29*facing);
    tissue+=.11*shine*neck;
   }else if(B.x<7.5){
    // A short roll from the weathered skin to the shadow under the edge.
    float occlusion=smoothstep(.01,.97,lateral);
    tissue=mix(vec3(.288,.232,.212),vec3(.081,.065,.068),occlusion);
    tissue*=relief*edgeLight*(1.-.43*smoothstep(.63,1.,depth));
   }else if(B.x<8.5){
    float crease=smoothstep(.0,.83,lateral+.07*sin(lateral*25.+4.*depth));
    tissue=mix(vec3(.255,.277,.27),vec3(.046,.044,.053),crease)*relief*edgeLight;
   }else{
    float saddle=.16+.78*smoothstep(.0,.74,depth)*(1.-.75*lateral*lateral);
    tissue=mix(vec3(.163,.126,.108),vec3(.51,.392,.332),saddle);
    tissue*=relief*(.78+.24*top+.25*facing);
   }
   col=mix(water(rd),tissue*vec3(.83,.94,1.),exp(-.059*max(0.,d-2.)));
 }
`;function O_(i,t,e,n,s){let r=i==="mega",o=i==="orca",a=i==="liv"?`
 vec2 uvHead=(U*vec2(2172.,724.)-vec2(0.,107.))*vec2(2.,2.1)/vec2(1536.,1024.);
 uvHead.x+=.011*(grain-.5)*(1.-smoothstep(97.,215.,x));
 vec3 head=texture(portrait,uvHead).rgb;
 float face=1.-smoothstep(63.,158.,1085.-2150.*L.x);
 vec2 frontUV=vec2(.155+abs(L.z)*2.33,clamp(uvHead.y,.12,.837));
 head=mix(head,texture(portrait,frontUV).rgb,face*.84);
 head*=1.+.43*(grain-.49)*face;
 if(B.x<.5){
   float joint=smoothstep(657.,716.,x)*(1.-smoothstep(917.,972.,x))*smoothstep(386.,426.,y);
   base=mix(base,texture(pattern,vec2(.462+(x-823.)*.00014,U.y*.83+.047)).rgb,joint);
   base=mix(base,head*vec3(1.,1.07,1.12),1.-smoothstep(567.,745.,x+23.*grain));
   base*=1.-.55*B.z;
   base+=.033*(grain-.49);
   base=mix(base,vec3(.41,.418,.41)*(.74+.43*grain),smoothstep(.72,.96,-B.y)*smoothstep(529.,930.,x));
 }else if(B.x>2.5)base=vec3(.305,.318,.329)*(.75+.43*grain);
 `:r?`
 float countershade=0.;
 if(B.x<.5){
   float joint=smoothstep(488.,526.,x)*(1.-smoothstep(765.,818.,x));
   // Fractured countershading, healed abrasions and a recessed dark eye.
   float pores=fb(skinCoord*51.);
   float mottling=.63*fb(skinCoord*24.)+.37*grain;
   float frost=smoothstep(.50,.75,mottling);
   // Raise the white field along the cheek and carry it under the gills.
   float boundary=696.+18.*smoothstep(220.,480.,x)+16.*joint-32.*smoothstep(810.,1440.,x);
   boundary+=6.*sin(x*.018)+57.*(mottling-.5)+16.*(pores-.5);
   countershade=smoothstep(boundary-9.,boundary+12.,y)*(1.-smoothstep(1270.,1530.,x));
   vec3 slate=base*vec3(.49,.565,.606)*(.72+.37*pores+.14*grain)+vec3(.056,.082,.091)*frost;
   vec3 ivory=mix(base,vec3(1.,.978,.922),.83)*(.86+.25*pores+.092*frost);
   base=mix(slate,ivory,countershade);
   float wrinkle=(y-708.)+4.*sin(.04*x)+3.*mottling;
   float snout=smoothstep(38.,92.,x)*(1.-smoothstep(117.,175.,x));
   base*=1.-snout*.24*(exp(-abs(wrinkle)*.71)+.7*exp(-abs(wrinkle-6.)*.62));
   vec2 socket=(pixel-vec2(138.,668.))/vec2(26.,18.);
   base*=1.-.58*exp(-dot(socket,socket));
   float brow=(y-655.)+.18*(x-137.);
   base+=vec3(.094,.099,.086)*exp(-brow*brow*.059)*exp(-pow(abs(x-141.)/34.,2.));
   float rift=y-685.+.78*(x-214.)+3.*sin(.085*x)+5.*(grain-.5);
   float scar=(1.-smoothstep(30.,70.,abs(x-218.)))*exp(-abs(rift)*.7);
   float nick=y-701.+.56*(x-266.)+2.3*sin(.12*x)+2.*(grain-.5);
   scar+=.64*(1.-smoothstep(11.,35.,abs(x-263.)))*exp(-abs(nick)*.64);
   base+=scar*vec3(.32,.282,.23);
   base*=1.-.71*B.z;
   base*=1.-.31*B.y;
   // Ambient occlusion inside the skin fold and under the jaw.
   float chin=(1.-smoothstep(240.,341.,x))*smoothstep(723.,757.,y);
   base*=1.-.105*chin-.065*joint;
   base*=.78+.35*grain;

 }else if(B.x>1.5){
   countershade=smoothstep(-.23,.36,B.z)*(1.-smoothstep(.54,.97,abs(B.y)));
   base=mix(base,vec3(.875,.86,.819)+.11*(grain-.5),countershade);
 }
 `:`
 if(B.x<.5){
  float fin=smoothstep(289.,337.,x)*(1.-smoothstep(491.,557.,x))*smoothstep(334.,366.,y);
  float border=mix(.48,.92,smoothstep(246.,489.,x))- .13*smoothstep(735.,951.,x);
  vec3 ink=vec3(.062,.071,.088)+.044*(grain-.5);
  base=mix(base,ink,fin);
  float throat=smoothstep(border-.057,border+.049,-B.y)*smoothstep(223.,300.,x)*(1.-smoothstep(1050.,1274.,x));
  base=mix(base,vec3(.856,.856,.831)+.069*(grain-.5),throat);
  base*=1.-.68*B.z;
 }else if(B.x>2.5)base=vec3(.092,.103,.123)*(.83+.32*grain);
 `;return Hn(`
 vec2 pixel=U*vec2(${t.w}.,${t.h}.);
 float x=pixel.x,y=pixel.y;
 vec4 source=texture(pattern,U);
 vec2 skinCoord=L.xy+vec2(.17,.61)*abs(L.z);
 ${r?"skinCoord+=vec2(.24,-.15)*L.z;":""}
 float grain=fb(skinCoord*86.)*.65+.35*n(skinCoord*612.);
 vec3 base=mix(vec3(${o?".087":".345"})*(.83+.32*grain),source.rgb,smoothstep(.32,.94,source.a));
 ${a}
 // Small relief from skin luminance. Fade before the microstructure aliases.
 if(B.x>3.5&&B.x<4.5){
   float root=B.y-.09*B.z*B.z+.08*(grain-.5);
   vec3 enamel=mix(vec3(.35,.235,.18),vec3(.77,.704,.586),smoothstep(.12,.85,root));
   base=enamel*(.81+.24*grain+.09*abs(B.z)+.018*cos(B.z*39.));
 }
 float detail=dot(base,vec3(.3,.52,.18))+.086*grain;
 vec3 tangent=dFdx(P),bitangent=dFdy(P);
 vec3 grad=cross(bitangent,norm)*dFdx(detail)+cross(norm,tangent)*dFdy(detail);
 float orient=dot(tangent,cross(bitangent,norm));
 norm=normalize(norm-sign(orient)*grad*min(520.,.014/max(.000005,abs(orient))));
 top=sat(norm.y);facing=sat(dot(norm,sun));
 float l=caustic(P,1.56);
 float sheen=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.39,1.,-.18)))),18.);
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float lum=.58+.34*top+.43*facing+(.14+.94*top)*l;
 ${r?`
 // Soft reflected light on the belly, falling off under the chin.
 float down=max(0.,-norm.y);
 lum+=countershade*(.265-.143*down*down)*(1.-smoothstep(.0,.6,top));
 `:""}
 col=base*vec3(.84,.97,1.035)*lum;
 col+=vec3(.52,.84,1.)*(.17*rim+sheen*${o?".33":".215"}+.19*top*top)*(.29+.71*top);
 if(B.x<.5){
  vec2 eye=(pixel-vec2(${r?"137.,668.":o?"216.,320.":"496.,360."}))/vec2(${r?"9.75,8.55":o?"7.6,6.8":"9.6,6.7"});
  float r=length(eye);
  vec3 lens=vec3(.011,.018,.024)+vec3(.128,.094,.065)*smoothstep(.51,.82,r);
  lens+=vec3(.36,.52,.59)*exp(-44.*dot(eye+vec2(.28,.34),eye+vec2(.28,.34)));
  col=mix(col,lens,1.-smoothstep(.77,1.15,r));
 }
 vec3 att=exp(-vec3(.058,.043,.033)*max(0.,d-3.));
 col=bounceLight(col,norm,rd);
 col=mix(water(rd),col,att)+rays(rd,d)*${r?".24":".53"};
 ${r?z_:""}
 `,`
 float u=.5-p.x;
 float phase=t*${o?"1.65":r?"1.17":".92"}+.54*sin(t*.53)+${o?"1.3":r?"2.7":".7"};
 float strength=${r?".082":o?".102":".078"}*(.74+.26*cos(.47*t));
 ${r?jd+"phase+=attack.z;strength*=1.+.49*attack.y;":""}
 float trailing=max(0.,u-.22);
 float arg=phase-u*5.5;
 float sway=strength*trailing*trailing*sin(arg);
 float slope=strength*trailing*(2.*sin(arg)-5.5*trailing*cos(arg));
 float span=abs(B.y);
 if(B.x>1.5&&B.x<2.5){
   float roll=.68*sin(.67*phase+sign(B.y)*.46)+.32*sin(phase-1.3*span);
   p.y+=span*span*roll*${r?".012":".027"};
   p.x+=.009*span*span*cos(phase-.4);
   norm.z-=sign(B.y)*span*roll*${r?".075":".22"}*norm.y;
 }
 ${r?"p.z+=sway;p.x+=.14*trailing*slope*slope;norm.x+=norm.z*slope;":`
 p.y+=sway;p.x+=.14*trailing*slope*slope;norm.x+=norm.y*slope;
 if(B.x>2.5)p.y+=.016*span*span*sin(arg-.8);
 p.z+=.009*trailing*sin(.54*phase-4.*u);`}
 `,{},{pattern:{value:t.tex},portrait:{value:D_.tex}},"uniform sampler2D pattern,portrait;")}var jn=tu("orca",$d,901,309,1690,[[56,324,324,0],[60,309,340,26],[72,288,359,48],[98,265,376,69],[152,241,395,91],[209,228,409,105],[297,211,422,120],[395,198,432,128],[556,188,435,134],[734,183,432,128],[845,185,427,116],[981,198,423,104],[1136,218,405,82],[1260,242,387,66],[1389,265,370,48],[1491,296,355,32],[1578,320,346,20],[1630,333,333,0]],(i,t,e,n,s)=>{let r=t-343+6*ee((i-158)/56),o=ee(r/3.8)*It(222,170,i),a=eu(i,t,216,320,9,0)+3.5*ee((i-143)/61)*ee((t-303)/16);return[i+3*o,t,(e+a-4.5*o)*s,0,n,o]},(i,t,e)=>{t(1,[[650,973,211,49],[748,904,168,33],[790,883,103,25],[838,879,42,13],[863,882,17,5],[880,880,11,0]]),t(2,[[296,445,355,37,73],[327,411,370,36,119],[348,476,396,28,167],[385,522,422,23,211],[435,547,449,16,243],[494,546,467,10,257],[526,526,473,0,261]],{twist:-9}),e(1484,333,267)}),hn=tu("mega",$d,887,681,1725,[[27,674,674,0],[33,665,689,26],[45,658,700,44],[56,651,711,52],[74,645,726,63],[99,637,741,86],[145,625,797,104],[197,615,804,123],[265,603,812,145],[356,587,818,157],[425,579,821,164],[505,569,823,167],[611,562,824,166],[771,558,816,148],[915,576,800,118],[1078,597,775,92],[1193,616,747,70],[1305,621,724,54],[1402,636,707,40],[1480,640,703,31],[1577,658,688,18],[1620,672,672,0]],(i,t,e,n,s)=>{let r=eu(i,t,137,668,11,-.1)+6*ee((i-132)/30)*ee((t-654)/6)-4*ee((i-78)/5)*ee((t-689)/7),o=0;for(let c of[386,416,445,472,498]){let l=i-c+.0021*(t-687)**2,h=It(608,643,t)*It(789,752,t);r+=h*(6.4*ee((l+9)/8)-10.2*ee(l/4.8)),o+=h*ee(l/4)}let a=(e+r)*s;return[i,t,a,0,0,o,i,t]},(i,t,e,n,s,r)=>{t(1,[[640,964,591,51],[727,899,540,30],[801,885,477,17],[854,881,452,8],[874,874,450,0]]),t(1,[[1230,1362,643,19],[1292,1332,608,10],[1325,1325,599,0]]),t(1,[[1311,1383,712,13],[1355,1379,735,6],[1377,1377,737,0]]),t(1,[[1450,1643,676,31],[1524,1655,619,23],[1620,1697,535,15],[1703,1735,483,7],[1745,1745,472,0]]),t(1,[[1450,1643,676,31],[1531,1665,740,22],[1610,1701,811,15],[1691,1734,858,6],[1734,1734,870,0]]),t(2,[[486,679,744,44,74],[508,648,760,34,134],[578,731,786,27,240],[671,790,827,19,326],[777,843,856,8,406],[862,862,870,0,447]],{twist:-10}),t(2,[[1095,1190,745,21,31],[1153,1209,769,14,81],[1220,1220,793,0,139]])}),Uo=tu("liv",P_,1085,337,2150,[[10,291,291,0],[12,252,341,34],[20,219,390,66],[34,195,422,92],[52,182,460,115],[78,169,501,138],[115,163,523,153],[190,156,539,170],[290,148,555,183],[410,143,566,195],[514,135,572,206],[639,129,573,212],[755,130,572,208],[909,138,567,189],[1072,149,551,166],[1205,154,522,140],[1310,165,488,121],[1434,186,459,108],[1500,201,445,98],[1560,204,425,90],[1610,221,408,82],[1711,248,391,68],[1820,280,359,49],[1915,305,350,31],[1965,319,341,13],[1991,331,331,0]],(i,t,e,n,s)=>{let r=107+(692-20*ee((i-382)/103)+35*It(402,516,i))/2.1,o=t-r,a=It(525,373,i),c=a*(14*ee(o/6)+4*ee(o/17)+10*It(-1,12,o)),l=eu(i,t,496,360,11,-.085)+8*ee((t-333)/19)*ee((i-486)/71),h=i+22*L(t/52);l-=It(410,560,i)*It(795,651,i)*(3*ee((h-592)/7)+4*ee((h-623)/8)+2.7*ee((h-650)/10));let u=gn(Bt(s),.72+.31*It(520,1080,i))*(e+l-c);return[i+c*It(163,26,i),t,Math.sign(s)*u,0,n,a*ee(o/3.6),i+It(158,26,i)*(62+22*ee((t-460)/61)+.32*Bt(u)),t]},(i,t,e,n,s)=>{for(let r of[-1,1])for(let[o,a,c,l]of[[111,8,6.1,1],[144,6,3.2,-1],[191,7,2.6,1],[227,9.1,6.8,1],[282,8.4,6.1,-1],[342,5.4,3.1,-1]]){let h=0,u=.48;for(let m=0;m<16;m++){let p=(h+u)/2;n(p).x<o?h=p:u=p}let{y:f,z:d}=n(u),g=s(u).x,x=107+(692-20*ee((o-382)/103))/2.1;i(14,16,(m,p)=>{let S=x+l*Yt(-14,c,m),M=1-2*(S-f)/(d-f),_=a*gn(1-m*m,.55),w=gn(1-M*M,.36)*(g-25+7.7*L(_e*m*.86))+.64*_*L(p*Dt);return[o+_*K(p*Dt)+2*m*m,S,r*w,4,m,K(p*Dt),o,S]})}t(1,[[1100,1441,202,64],[1192,1373,155,45],[1253,1346,119,25],[1305,1336,96,12],[1323,1323,93,0]]),t(2,[[670,845,425,51,131],[698,824,447,46,190],[729,881,484,36,247],[785,935,538,26,307],[846,956,587,17,354],[907,953,623,9,381],[940,940,632,0,387]],{twist:-12}),e(1850,330,314)}),ac=[],Ao={},us=[null];function tp(i,t,e,n,s,r,o){let a=t(e+.35).sub(t(e-.35)).multiplyScalar(1.4285714285714286),c=Et(.62,3.2,s*.46/se(.3,a.length())),l=t(e+c).sub(n).normalize(),h=n.clone().sub(t(e-c)).normalize(),u=l.clone().add(h).normalize().lerp(a.normalize(),.46).normalize(),f=h.z*l.x-h.x*l.z,d=.316*Math.tanh(f*1.43)+.018*L(e*.45+s),g=Math.asin(Et(-1,1,u.y))*.91;if(i.rotation.set(r+d,Math.atan2(-u.z,u.x),g,"YZX"),!o)return;let x=i.quaternion.clone().invert();l.applyQuaternion(x),h.applyQuaternion(x),o.set(.13*Math.tanh(l.y*4),.18*Math.tanh(l.z*4),-.23*Math.tanh(h.y*4),-.34*Math.tanh(h.z*4))}function ep(i,t,e,n,s=0){let r=e-i.poseTime;if(i.heading||(i.heading=t.quaternion.clone(),i.lastPos=t.position.clone()),r>=0&&r<=.14){let o=i.heading.angleTo(t.quaternion),a=Ee(1-Ue(-r*n*2.5),n*r/se(o,1e-5));if(t.quaternion.copy(i.heading.slerp(t.quaternion,a)),s>0){t.position.lerp(i.lastPos,s*Ue(-r*15));let c=t.position.distanceTo(i.lastPos),l=r*(i.chase?7.5:1.84);c>l&&t.position.lerp(i.lastPos,s*(1-l/c))}}i.poseTime=e,i.heading.copy(t.quaternion),i.lastPos.copy(t.position)}function np(i,t){let e=Math.asin(Et(-1,1,t));if(i<12)return e;let n=2.45/i;return n*Math.tanh(e/n)}function pe(i,t,e,n=0,s=""){let r=hs(...i),o=r.geometry;o.boundingBox||o.computeBoundingBox();let a=o.boundingBox.getSize(Ft()),c=i===oi||o.userData.naturalScale?t:t/a.x;r.scale.setScalar(c);let l=i===Vn||i===Kn||i===_n;(l||i===oi)&&(r.userData.spine=new Se);let h=e,u={o:r,model:i,length:c*(i===oi?a.z:a.x),basePath:h,tilt:n,jaw:o.userData.jaw};u.jaw&&(r.userData.attack=Ft(),e=f=>u.hunt?j_(u.hunt,f):h(f)),u.route=e,r.userData.pickId=us.push(u)-1,s&&(Ao[s]=e),ac.push(f=>{let d=e(f);if(u.jaw&&Q_(u,f),r.visible=d.distanceToSquared(Wt.position)<(t>=6?44:28)**2,!r.visible)return;if(r.position.copy(d),l||i===oi){tp(r,e,f,d,u.length,n,r.userData.spine);return}let g=t<1?.15:.045,x=e(f+g).sub(e(f-g)).normalize(),m=.067*L(.72*f+t*27);if(i===jn||i===Uo||i===hn){let p=e(f+1.6).sub(d).normalize();m=Et(-.24,.24,(x.z*p.x-x.x*p.z)*1.42)+.029*L(.45*f+t)}r.rotation.set(n+m,Math.atan2(-x.z,x.x),np(t,x.y),"YZX"),t<1&&ep(u,r,f,3.55)})}var oi=[g_,Xh];function lc(i,t,e,n,s,r,o,a=.24){return c=>ge(i+s*K(o+c*r),t+n*L(o+c*r),e+a*L(2*o+c*r*2.7)+.062*L(c*.78+o))}var k_=Math.random()*Dt;function zn(i,t,e,n,s,r=!1){return o=>{let a=r?.08*o+.16*L(.037*o)+.056*L(.103*o):e*o+.24*L(.061*o+s),c=It(0,19,o)*L(.052*o+k_+s),l=n+a+(r?.037:.13)*L(.123*o+s)+(r?.028:.27)*c,h=r?l+.51*K(l):l,u=-L(h),f=K(h),d=i+t*f+.79*L(.054*o+s)+.29*L(.11*o+s*.73)+.66*c,x=(5.56+.53*L(.109*o+2.3*s)+.23*K(.041*o+s))*u*(1.36-.38*u*u),m=It(.42,.92,Bt(u)),p=L(4.65*h+.41*L(2*h+s)+s);x+=m*(r?.76:.88)*p;let S=Bt(ot*Math.atan2(L((d-4)/ot),K((d-4)/ot))),M=It(20,11,S);x*=1-.105*M*It(0,2,-x);let _=u*u*(1.55-.55*u*u),w=5.49+.18*K(o*.16+s),T=.32*L(.118*o+s)+.19*K(.069*o+2*s),E=x<0?(r?2.19:2.91)+T+.18*c:4.39+.68*T,C=Yt(w,E,_);return x<0&&(C+=_*It(10,20,S)*It(32,20,S)*1.29),C+=m*.23*L(3.1*h+s),ge(d,x,C)}}var cc=[zn(-4.63,10.84,0,-.202,0,!0),zn(75.43,11.46,0,-.202+Dt/3,2.97,!0),zn(115.8,11.19,0,-.202+2*Dt/3,5.36,!0)];pe(Vn,4.64,cc[0],-.025,"white");pe(oi,1.04,zn(15.2,9.8,.085,3.42,2),.06,"ray");pe(Kn,4.14,zn(36,9.46,.094,2.42,4.2),.04,"hammer");pe(_n,1.7,zn(133,8.62,-.117,1.83,2.74),-.04,"tip");pe(oi,.82,zn(103,7.41,.096,3.6,5),.02);pe(sc,1.65,lc(31,-6.22,2.96,1.26,6.32,.073,1.48,1.06),.022,"mola");function ip(i){let t=86.2/ot;return e=>{let n=.068*e-(i?3.79:.24),s=ot+(i?27.5:19.05)-(i?6.2:5.35)*K(n),r=(i?22.4:14.2)*L(n),o=i?1.49+.21*K(n*2):5.36+.39*L(n*2+.9)+.27*L(.115*e);return Ft(ot-s*K(t)+r*L(t),o,-s*L(t)-r*K(t))}}pe(Do,16.6,ip(!1),-.098,"whale");pe(oc,28.4,i=>{let t=133.2/ot,e=.051*i-.18,n=ot+22.85-6.4*K(e),s=16*L(e);return Ft(ot-n*K(t)+s*L(t),3.86+.72*L(2*e+.8)+.22*L(.121*i),-n*L(t)-s*K(t))},.055,"blue");function No(i,t,e,n,s,r){return o=>{let a=i/ot,c=s*o+r,l=ot+t+4.2*(1-K(c)),h=e*L(c);return Ft(ot-l*K(a)+h*L(a),n+.78*L(2*c+.6)+.44*L(.097*o+r*3.4),-l*L(a)-h*K(a))}}pe(jn,7.6,No(39,8.9,9.5,3.56,.126,-.32),-.11,"orca");pe(jn,6.55,No(39,13.5,10.2,5.58,.126,-.81),.035);pe(jn,4.75,No(39,13.9,10.8,2.26,.126,-1.12),-.058);pe(hn,16,No(63,10.75,10.4,3.43,.081,-.91),-.057,"mega");pe(Uo,20,No(107.8,10.8,10.4,3.63,.073,-.6),-.049,"liv");pe(rc,6.15,lc(83,-7.61,2.02,2.55,9.16,.072,-.49,.78),.057,"oar");function sp(i,t,e,n,s=!1){let r=s?1.34:1.78+.42*K(n),o=s?.57:.73+.09*L(n),a=(s?.192:.29)*(1+.13*L(n*5)),c=s?3.94:4.19;return l=>{let h=a*l+n,u=2*h+n*.87,f=h+.369*L(u)+.056*L(2*u)+.06*L(h*.79+n),d=i+r*L(f)+.18*L(f*.71+n),g=t*(c+o*L(2*f+.18)+.11*K(f+n)),x=e+.32*K(f+.31)+.16*L(2*f+n)+.036*L(1.27*l+n);return ru(ge(d,g,x),e)}}for(let i=0;i<11;i++)pe(Qh,pt(.28,.435),sp(4.8+Me*i/11,i%2?-1:1,1.68+L(2*i)*.54,2.46*i+1.57,!0),.015,i?"":"puff");function $s(i,t,e,n,s,r,o,a,c=1){let l=Rn()*6;for(let h=0;h<t;h++){let u=h*2.39996+l,f=xn(h/t),d=pt(-.34,.34),g=c*(.9*K(u)*f+d),x=c*(.77*L(u)*f+.48*d),m=c*(h/t-.5)*5.3,p=a*pt(.69,1.08);if((i===0||i===1||i===4||i===5)&&h%4!==3){let S=n+m*.58;pe(Nr[i],p,sp(S,e,Et(1.35,3.58,s+x),u),.06*L(u));continue}pe(Nr[i],p,S=>{let M=S*.47+u,_=n+m+o*S+.41*L(.43*S+l)+.113*L(.96*S+u),w=S*.215+_*.25,T=e*(r+g+.56*L(w)+.16*L(M)),E=ot*Math.atan2(L((_-6)/ot),K((_-6)/ot));T<0&&(T=Yt(T,se(T,-4.82),Et(0,1,(14-Bt(E))*.25)));let C=(_%Me+Me)%Me,v=T<0?se(ee((C-37)/6),ee((C-61)/10),ee((C-108)/6.4)):0,y=s+x+v*(s+x>3.15?1.39:-1.47);return T<0&&(y+=se(ee((C-75)/5),ee(Ee(C,Me-C)/7))*(s+x>2.3?1.12:-1.24)),ru(ge(_,T,se(.64,y)+.31*L(w*1.46+l)+.156*L(.88*M)+.038*L(1.84*S+u)),s+x)},.06*L(u))}}$s(2,33,-1,9.2,3.15,5.66,-.68,.526,1.24);$s(0,7,-1,5.41,1.89,4.35,.43,.476,.95);$s(1,6,1,8.5,2.55,4.22,-.46,.475,.89);$s(3,42,1,14.3,4.37,6.1,-.83,.54,1.76);$s(4,7,1,3.98,1.53,4.52,.32,.325,.71);$s(5,7,-1,14,1.58,4.13,-.37,.46,.74);for(let i=0;i<49;i++){let t=$e([0,1,2,2,3,3,4,5]),e=t===3||t===2;$s(t,e?19:7,i%2?-1:1,19+i*2.7,e?pt(2.74,5.58):pt(1.18,3.05),e?pt(5.48,8.65):4.18,$e([-1,1])*pt(.43,.79),e?pt(.39,.79):pt(.28,.5),e?1.53:.81)}var V_=Hn(`
 vec2 uv=P.xz+P.y*vec2(.36,.75);
 vec2 uvB=vec2(P.x+P.z*.54,P.y);
 float a=fb(uv*2.3)+.42*fb(uvB*4.4);
 float b=fb(uvB*18.+a*3.8);
 float c=texture(randomMap,uv*.36).r;
 vec2 faces=P.xz+vec2(P.y*.52,P.y*.83);
 float pores=fb(faces*89.+uvB*24.+a*1.4);
 float ridge=abs(fb(uvB*8.+faces*3.+b)-.48);
 vec3 rough=ns(uvB*25.+a*2.).rgb-.5;
 float h=(b*.57+pores*.34+ridge*.84)*.019;
 vec3 dx=dFdx(P),dy=dFdy(P),r=cross(dy,norm),q=cross(norm,dx);
 float det=dot(dx,r);
 vec3 relief=(r*dFdx(h)+q*dFdy(h))*sign(det)/max(abs(det),1.e-9);
 vec3 nn=normalize(norm+rough*.38-clamp(relief,vec3(-.36),vec3(.36)));
 float y=sat(nn.y);
 float oc=.47+.53*smoothstep(-2.2,2.1,P.y);
 float l=caustic(P,1.8);
 float k=sat(dot(nn,sun));
 float moss=smoothstep(.75,1.02,a+.25*y);
 vec3 albedo=mix(B,B*vec3(1.02,1.24,.76)+vec3(.03,.042,0.),moss);
 float shade=(.31+.41*y+.51*k)*(.36+.6*a+.41*b+.22*(c-.5));
 col=albedo*shade*oc*vec3(.95,1.05,1.23)*(.36+1.22*b);
 col*=.75+.43*pores+.3*ridge;
 col+=albedo*(.14+k)*l*1.41*oc;
 col+=vec3(.025,.093,.13)*pow(1.-abs(dot(norm,rd)),2.)*y;
 if(B.r>B.g*1.1){col+=B*vec3(.36,.28,.18)*(.43+.63*k);}
 col=bounceLight(col,nn,rd);
 col=mist(col,rd,d)+rays(rd,d);
`),is=[],rp=[],Fr=new kl(-1.42,ot);function Gl(i,t,e,n,s,r=3){let o=new co(1,r+1),a=o.attributes.position,c=pt(0,50),l=pt(-.36,.36);for(let u=0;u<a.count;u++){let f=a.getX(u),d=a.getY(u),g=a.getZ(u),x=1+.124*L(5*f+c)*K(5*g-d)+.081*L(7*d-2*g)*L(7*g+c)+.042*K(f*21-d*11+g*9);a.setXYZ(u,f*t*x,(d*x*.91+.09*L(3*d)+f*l)*e,n*g*x)}o.rotateY(c).translate(...i),o.computeVertexNormals();let h=o.attributes.normal;for(let u=0;u<a.count;u++){let f=Ft().fromBufferAttribute(h,u),d=Ft().fromBufferAttribute(a,u).sub(i);f.lerp(Ft(d.x/(t*t),d.y/(e*e),d.z/(n*n)).normalize(),.51).normalize(),h.setXYZ(u,...f)}is.push(kn(o,(u,f,d)=>nc(s,.72+.29*(f-i.y)/e+.15*L(u*6+d)*K(d*7))))}function nu(i,t,e,n){let s=[],r=[],o=[],a=[];function c(h,u,f,d,g){let x=h.clone().addScaledVector(u,f),m=s.length/3,p=u.clone().cross(Ft(0,0,1)).normalize(),S=u.clone().cross(p);for(let M=0;M<2;M++){let _=Gd(e,[.94,.81,.53],g===0&&M?.54:.046*(4-g+M));for(let w=0;w<5;w++){let T=Dt*w/5,E=d*(M?.69:1);if(s.push(...(M?x:h).clone().addScaledVector(p,E*K(T)).addScaledVector(S,E*L(T))),r.push(..._),a.push(0,0),M){let C=m+w,v=m+(w+1)%5;o.push(C,v,v+5,v+5,C+5,C)}}}if(g>0){let M=g===4?4:2;for(let _=0;_<M;_++){let w=u.clone().add(Ft((_%2?1:-1)*pt(.19,.95),pt(-.18,.54),pt(-1,1)*(n?.19:.74))).normalize();c(x,w,f*pt(.65,.96),d*.68,g-1)}}else o.push(m+5,m+6,m+7,m+5,m+7,m+8,m+5,m+8,m+9)}c(Ft(),Ft(0,1,0),t*.25,t*(n?.036:.067),4);let l=new Ve;for(let[h,u,f]of[["position",s,3],["tint",r,3],["uv",a,2]])l.setAttribute(h,new jt(u,f));l.setIndex(o),l.computeVertexNormals(),l.rotateY(pt(-1.6,1.6)).translate(...i),is.push(l)}function iu(i,t,e){let n=Rn()*6,s=On(29,10,(r,o)=>{let a=L(_e*o),c=.052*K(_e*o)*(1.18-.54*a),l=r*Dt,h=a*t*(.92+.08*L(7*l+n)+.054*K(l*11));return Ft(h*K(l),t*(c+a*a*.19+.04*a*L(5*l)+.023*L(11*l)*a+.145*K(l)*a),h*L(l))});s.translate(...i),is.push(kn(s,(r,o,a,c)=>nc(e,c>=180?.57:c>=120?1.14:.94)))}function zh(i,t){for(let s of is)if(!s.index){let r=new Uint16Array(s.attributes.position.count);for(let o=0;o<r.length;o++)r[o]=o;s.setIndex(new ke(r,1))}let e=Bn(is).translate(-ot,0,0);is.length=0;let n;for(let s=0;s<4;s++){let r=t<0&&(s===0&&i>=4||s===1||s===2||s===3&&i<=4);if(r&&!n){n=e.clone();let l=n.attributes.position;for(let h=0;h<l.count;h++)l.setY(h,l.getY(h)*.4-1.78)}let o=hs(r?n:e,V_);o.position.x=ot,o.rotation.y=-s*_e/2,Fr.add(o);let a=ge(Me*i/28+3+Me*s/4,0,0),c=new Un().setFromBufferAttribute(o.geometry.attributes.position).applyMatrix4(o.matrix);o.frustumCulled=!1,rp.push({batch:o,center:a,bounds:c})}}var Wl=[[.25,.347,.305],[.205,.331,.29],[.27,.28,.29],[.186,.24,.24],[.322,.304,.227]],Co=[[.95,.321,.145],[.901,.54,.169],[.8,.26,.292],[.81,.686,.392],[.34,.66,.398],[.62,.3,.47]];for(let i=0;i<7;i++){let t=Me*i/28;for(let e of[-1,1])if(!(e<0&&(i<=2||i===6))){for(let n=0;n<4;n++){let s=t+n*1.5,r=pt(2.8,5.4);Gl(ge(s,e*pt(13.2,16.2),-.9),pt(2.8,4.1),r,3.71,$e(Wl),4)}zh(i,e);for(let n=0;n<5;n++){let s=t+pt(0,Me/28),r=pt(5.66,9.55),o=pt(-.43,2.16)+.87*L(s*.65+e),a=Ee(r-3.48,pt(1.24,2.18));i===1&&n===0&&(r=6.95,o=2.32,a=2.03);let c=ge(s,r*e,(o-3.8)*.5);Gl(c,a,(o+3.8)*.5,a*.87,$e(Wl),5);for(let l=0;l<5;l++){let h=pt(-.68,.68),u=pt(-.69,.69),f=pt(.42,1.17),d=o-.1-(h*h+u*u)*1.17,g=c.clone().add(Ft(a*h,0,a*u));if(g.y=d-.24,Gl(g,f,.71*f,f*.87,$e(Wl),3),g.y+=.45*f,l%3===0){let x=$e(Co);for(let m=0;m<pt(4,10);m++)iu(g.clone().add(Ft(pt(-.35,.35),m*.055,pt(-.35,.35))),pt(.19,.54)*f,x)}else l<3&&nu(g,pt(.69,1.32),$e(Co),Rn()<.5)}zh(i,e)}for(let n=0;n<18;n++){let s=ge(t+pt(0,6),e*pt(3.5,5.2),pt(-2.62,-1.51));Gl(s,.678,pt(.4,.84),.61,$e(Wl),2)}zh(i,e)}}var H_=Hn(`
 vec2 p=P.xz;
 float n1=fb(p*.73),l=caustic(P,1.87);
 float ripple=sin(p.x*16.+n1*12.+fb(p*1.6)*2.);
 float oc=smoothstep(2.51,4.5,abs(radial(P)));
 float grain=texture(randomMap,p*.31).r;
 col=vec3(.43,.796,.83)*(.716+grain*.29+n1*.44+.054*ripple+.87*l)*oc;
 col=mix(mist(col,rd,d),water(rd),smoothstep(16.,36.,d))+rays(rd,d);
`);hs(kn(new Xi(125,125).rotateX(-_e/2).translate(26,-1.42,0)),H_).renderOrder=1;var G_=Hn(`
 vec2 uv=vec2(P.x+.81*P.z,.37*P.x+P.y);
 float a=fb(uv*2.6+fb(P.xz*3.5)),b=fb(uv*19.+P.xz*5.);
 float fleck=texture(randomMap,uv*.54).r;
 float l=caustic(P,1.6),moss=smoothstep(.41,.71,a+.25*b-.14*fleck+.08*top);
 vec3 surf=mix(B,vec3(.21,.385,.268),.63*moss);
 float ao=smoothstep(-1.61,-.81,P.y);
 col=surf*(.56+.5*a+.36*fleck)*(.39+.64*b)*(.69+.55*facing+.78*top)*(.91+1.37*l)*vec3(.66,.94,1.05)*ao;
 col+=vec3(.42,.76,.79)*(.53+l)*smoothstep(.66,.86,b*.6+fleck*.25+a*.22)*ao;
 col=bounceLight(col,norm,rd);
 col=mist(col,rd,d)+rays(rd,d);
`),Br=[],op=[],ap=[],hc=[.515,.566,.552],su=[.673,.417,.191];function Ei(i,t,e,n,s=hc,r=0){i.index?i=kn(i.toNonIndexed(),s):i=kn(i,s),Br.push(i.rotateY(r).translate(t,e,n))}function Ro(i,t,e,n,s,r,o=0){Ei(new yi(n,s,r),i,t,e,nc(hc,pt(.77,1.13)),o)}function lp(i,t,e,n){Ro(i,-1.21,t,n*3.24,.5,n*3.24,.04);let s=-1;for(let[a,c,l]of[[1.46,1.45,.19],[1.39,1.17,.14],[1.17,1.08,.24],[1.21,1.21,.076]])Ei(new Mi(n*c,n*a,l,24),i,s+l/2,t),s+=l;let r=Br.length;ap.push({x:i,z:t,y:s,h:e,r:n});let o=Math.ceil(e/.91);for(let a=0;a<o;a++){let c=e/o;Ei(new Mi(n*(.997-.075*(a+1)/o),n*(1-.075*a/o),c-.014,24),i,s+c*.5,t,nc(hc,pt(.83,1.16))),s+=c}if(e>3.5){for(let[a,c,l]of[[1.05,1.05,.102],[1.025,1.36,.27],[1.38,1.38,.14]])Ei(new Mi(c*n,a*n,l,24),i,s+l*.5,t),s+=l;Ro(i,s+.11,t,2.86*n,.22,2.86*n)}op.push(...Br.splice(r))}for(let i=0;i<9;i++){let t=(i+1)*.186;Ro(.29,t*.5-1.43,-5.67-i*.473,3.42,t,.476);for(let e of[-1,1])Ro(.29+1.934*e,.5*t-1.29,-5.64-i*.47,.45,t+.26,.49,.024*L(i))}Ro(.31,-.609,-11,6.74,1.69,3.24);for(let[i,t,e,n]of[[-5.83,-7.81,6.6,.51],[-3.9,-11.3,4.72,.496],[4.3,-9.6,5.95,.54],[6.86,-6.6,2.81,.43],[-2.67,-6.61,1.79,.41],[2.91,-6.45,1.33,.38],[7.49,-13,6.76,.49],[-7.56,-14.8,7.6,.54]])lp(i,t,e,n);for(let i=0;i<10;i++)lp(-14+i*3.17,-17.8+L(1.8*i),pt(2.7,7.6),pt(.37,.65));for(let i=0;i<3;i++)Ei(new Mi(1.12-i*.24,1.31-i*.24,.211,32),.34,.31+.21*i,-10.6);for(let i=0;i<5;i++){let t=new ho(1.49-i*.052,.046+i%2*.023,10,92);t.rotateX(i===4?1.16:i*.16).rotateY(i===4?.36:i*1.02).rotateZ(.42),Ei(t,.34,2.15,-10.6,su)}Ei(new As(.369,28,20),.34,2.15,-10.6,su);Ei(new Mi(.053,.053,3.71,16).rotateZ(-.43),.34,2.15,-10.6,su);for(let i=0;i<145;i++){let t=pt(2.79,11.9)*$e([-1,1]),e=pt(-14.32,-3.97),n=Rn()**2,s=new lo(.11+.73*n,1).scale(1,.42+Rn()*.29,1).rotateZ(pt(-.39,.39));Ei(s,t,-1.42+n*.18,e,hc,Rn()*6)}for(let i=0;i<48;i++){let t=$e([-1,1])*pt(2.68,7.9),e=pt(-10.5,-4.08),n=$e(Co),s=Ft(t,-1.36,e);if(i%2)nu(s,pt(.43,1.02),n,!0);else for(let r=0;r<5;r++)iu(s.clone().add(Ft(pt(-.22,.22),pt(.07,.46),pt(-.18,.18))),pt(.17,.37),n)}for(let i=0;i<9;i++){let t=Ft(.29+(i%2?1:-1)*1.97,(i+1)*.186-1.21,-5.66-.47*i);if(i%3===2)nu(t,.37,$e(Co),!0);else for(let e=0;e<3;e++)iu(t.clone().add(Ft(.07*e,.048*e,.06*e)),.18,$e(Co))}Br.push(...is.map(i=>i.toNonIndexed()));is.length=0;var uc=hs(Bn(Br.concat(op)),G_);uc.rotation.y=_e*.5;uc.position.z=-6.85;Fr.add(uc,Br.reduce((i,t)=>i+t.attributes.position.count,0));for(let{x:i,z:t,y:e,h:n,r:s}of ap){let r=Ft(i,e,t).applyMatrix4(uc.matrix);Fr.column(r.x,r.z,e,e+n,s+.05),n>3.5&&Fr.column(r.x,r.z,e+n,e+n+.732,s*2.03)}Fr.bake();var cp=new Ve,hp=[];for(let i=0;i<14800;i++){let t=pt(0,Me),e=pt(-2.3,8.8),n=pt(-15,15);Bt(n)<3&&e<4.2||hp.push(...ge(t,n,e))}cp.setAttribute("position",new jt(hp,3));var W_=new yr(cp,new sn({uniforms:Lo,transparent:!0,depthWrite:!1,blending:Cs,vertexShader:`uniform float t;
 varying float light;
 void main(){
 vec3 p=position+.144*sin(t*.42+position.zyx);
 vec4 q=modelViewMatrix*vec4(p,1.);
 float k=fract(48.31*position.x);
 gl_PointSize=clamp((6.+19.*k*k)/-q.z,1.,4.5);
 gl_Position=projectionMatrix*q;
 light=(.06+.44*pow(k,4.))*(1.-smoothstep(3.,19.,-q.z))*(.57+.43*sin(t*1.6+p.y*11.));
 }`,fragmentShader:`varying float light;
 void main(){float f=1.-smoothstep(.04,.51,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.74,.96,1.,light*f);}`}));Ii.add(W_);var up=[];for(let i=0;i<28;i++)for(let t=0;t<55;t++)up.push(...ge(5.6+i*Me/28+pt(-.13,.13),(i%2?1:-1)*pt(4.8,5.12),pt(0,10)));var fp=new Ve;fp.setAttribute("position",new jt(up,3));var X_=new yr(fp,new sn({uniforms:Lo,transparent:!0,depthWrite:!1,blending:Cs,vertexShader:`
 uniform float t;varying float v;
 void main(){
 vec3 p=position;
 float k=fract(position.x*39.);
 p.y=mod(p.y+t*(.27+k*.215),10.)-1.38;
 p.xz+=.105*sin(p.y*2.6+vec2(t,t*.69)+p.xz)+vec2(.061,-.042)*p.y;
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;
 gl_PointSize=clamp((10.+42.*k*k)/-q.z,1.,14.);
 v=(1.-smoothstep(4.,16.,-q.z))*.57;
 }`,fragmentShader:`
 varying float v;void main(){
 vec2 a=gl_PointCoord-.5;float r=length(a);
 float l=(1.-smoothstep(.38,.5,r))*(smoothstep(.16,.4,r)*.58+.8*(1.-smoothstep(.06,.23,length(a+vec2(.18)))));
 gl_FragColor=vec4(.53,.86,1.,l*v);}`}));Ii.add(X_);function q_(){let i=[];function t(c,l,h,u=46){let f=Je(l),d=[],g=[],x=On(u,c===1?128:c===2?80:48,(m,p)=>{let S=Dt*p,M=K(S),_=L(S),[w,T,E,C=w,v=E,y=m]=h(f(m),M,_,m);return d.push(C/1254,(627+v)/1254),g.push(c,M,y),Ft((w-614)/1220,T/1220,E/1220)});x.setAttribute("uv",new jt(d,2)),x.setAttribute("tint",new jt(g,3)),i.push(x)}let e=[[[175,626],[191,573],[222,509],[267,471],[289,433],[362,380],[443,360],[505,339],[550,335],[631,342],[656,356],[708,356],[799,414],[839,474],[865,493],[892,546],[901,614]],[[175,626],[190,686],[221,744],[262,785],[289,822],[377,878],[445,901],[541,929],[627,922],[666,905],[712,899],[808,811],[842,753],[867,739],[896,684],[901,614]],[[191,573],[261,621],[198,692]],[[267,471],[304,510],[345,541],[310,584],[261,621],[262,642],[317,676],[345,707],[289,750],[262,785]],[[345,541],[376,559],[424,571],[411,610],[414,676],[374,688],[345,707]],[[443,360],[472,421],[497,504],[474,533],[424,571]],[[414,676],[475,709],[500,738],[474,839],[445,901]],[[497,504],[542,536],[606,556],[594,580],[602,641],[597,686],[545,711],[500,738]],[[656,356],[658,458],[676,509],[651,532],[606,556]],[[597,686],[648,705],[679,735],[668,811],[666,905]],[[676,509],[779,559],[839,474]],[[779,559],[795,613],[785,679],[842,753]],[[785,679],[679,735]]].flatMap(c=>c.slice(1).map(([l,h],u)=>{let[f,d]=c[u],g=l-f,x=h-d;return[f,d,g,x,1/(g*g+x*x)]}));function n(c,l){let h=8100;for(let[u,f,d,g,x]of e){let m=Et(0,1,((c-u)*d+(l-f)*g)*x);h=Ee(h,(c-u-m*d)**2+(l-f-m*g)**2)}return xn(h)}t(1,[[82,.1,.1],[111,48,14],[150,101,28],[236,184,61],[353,256,101],[451,296,125],[549,312,136],[660,302,134],[749,266,117],[818,213,98],[878,156,72],[916,96,48],[938,51,23],[947,.1,.1]],({x:c,y:l,z:h},u,f,d)=>{let g=gn(Bt(f),18),x=1+g*(.005*K(d*71)+.0029*L(d*103)),m=l*f*x*(u<0?1-.125*(1-Ue(u*7)):1),p=u>0?h*gn(u,1.62):-h*(.54*gn(-u,.73)+.035*Ee(1,-u*12)),S=527+(112+(c-82)*.94-527)*.966,M=m*1.006,_=u>0?n(S,M+627):90,w=6.7*(1-Ue(-_*.041))-2.5*Ue(-_*_/49),T=4*Ue(-m*m/1760)*L(_e*d),E=p+7-19*d+5*g+2*K(d*14)+1.8*K(d*71)*g+Ee(1,se(0,u)*3.5)*Ee(1,h/34)*(w+T+1.3*L(c*.032+m*.029));return[c,E,m,S,M,_]},155);let s=[[-660,311,922,27],[-510,233,1064,95],[-350,293,1051,88],[-165,310,1037,72],[0,276,1064,76],[154,288,1044,84],[357,279,1028,90],[547,271,1026,93],[730,288,985,86],[842,304,965,78],[941,339,929,67],[1050,384,894,55],[1134,431,833,42],[1184,488,764,32],[1211,561,777,23],[1232,644,732,12],[1242,686,690,.2]],r=Je(s.map(([c,l,h,u])=>[c,u]));t(2,s.map(([c,l,h])=>[c,l,h]),({x:c,y:l,z:h},u,f,d)=>{let g=Yt(h,l,.5+.5*u),x=Math.hypot((c-840)/85,(g-505-.27*(c-840))/51),m=Math.hypot((c-1168)/24,(g-527)/30),p=3.1*Ue(-(((x-1.17)*3)**2))-2.3*Ue(-(((x-1.69)*2.7)**2))+3.6*Ue(-x*x),S=(1.6*L(c*.12+g*.027)+1.2*L(c*.054+g*.019))*Et(0,1,(226-c)/240),M=r(d).y+S+p-4.1*Ue(-m*m),_=983+c*.214,w=(645-g)*.217+S*u+Et(-27,15,(c-430)*.034),T=c<0?4+Bt(159*L(c*.009)):c;return[_,w,M*f,T,g-627]},126),t(5,[[36,.1,.1],[89,13,11],[127,23,19],[174,32,26]],({x:c,y:l,z:h},u,f)=>[c,h*u-13,l*f,c+10,l*f*.74],15);for(let c of[-1,1])for(let l of[!0,!1])t(l?3:4,l?[[68,823,25],[121,833,64],[168,861,82],[213,884,83],[282,889,86],[362,866,94],[449,826,88],[531,777,66],[590,738,32],[608,727,.1]]:[[29,231,23],[51,195,59],[94,166,73],[142,147,90],[180,135,92],[222,108,72],[244,87,44],[250,82,.1]],({x:u,y:f,z:d},g,x,m)=>{let p=f+x*d*(l?1.12:1),S=u,M;if(l){p+=36*L(_e*m)-53*m*m,S+=72*m*m;let _=d*(.69-.54*Ee(1,m*1.24))*(1+.25*x);M=-38+18*L(m*4.1)-22*m+_*g+x*d*(.3-.46*m)-6*x*x*Ee(1,d/18)}else M=-24-24*m+d*g*(.52-.32*m)+x*Ee(15,d*.35),p+=43*(1-m)-12*L(m*3);return[p,M,S*c,f+x*d*.875,-u*.974]},52);let a=Hn(`
 vec4 pattern=texture(turtleSkin,U);
 vec3 base=mix(vec3(.39,.34,.19),pattern.rgb,pattern.a);
 float grain=fb(L.xz*105.+L.y*73.);
 vec3 ivory=vec3(.88,.811,.643)*(.77+.29*grain);
 float ao=1.,gloss=.06;
 if(B.x<1.5){
  float line=abs(fract((L.x+.13)*9.+.2*abs(L.z)+grain*.037)-.5);
  float seam=min(abs(L.z+.002*sin(L.x*91.)),min(line*.1,abs(abs(L.z)-.161+.57*L.x*L.x)));
  ivory*=.79+.21*smoothstep(.0,.005,seam);
  float tone=dot(base,vec3(.35,.51,.14));
  float moss=fb(L.xz*12.+grain*.048);
  float patina=fb(L.xz*43.+vec2(1.72,5.3)*moss);
  float weather=clamp(moss*.92+patina*.67-.2,.0,1.);
  float depth=1.-smoothstep(.7,8.,B.z);
  // Temper bright atlas seams and variegate the keratin with olive and amber.
  float amber=smoothstep(.15,.81,tone);
  vec3 horn=mix(vec3(.194,.156,.101),vec3(.65,.478,.276),amber);
  vec3 olive=mix(vec3(.118,.145,.079),vec3(.44,.438,.264),amber);
  base=mix(mix(horn,olive,weather),base,.19);
  base=mix(base,vec3(.264,.227,.143),.69*smoothstep(.44,.73,base.b));
  base*=.82+.34*patina+.14*grain;
  base=mix(base,vec3(.122,.109,.071),.68*depth);
  base=mix(base,ivory*.67,.42*(1.-smoothstep(.013,.11,abs(B.y))));
  col=mix(ivory,base,smoothstep(-.21,-.015,B.y));
  ao=.75+.25*smoothstep(-.43,.45,B.y);
  float relief=(tone*.19+grain*.22+patina*.34-depth*.37)*.0013;
  vec3 dx=dFdx(P),dy=dFdy(P),r=cross(dy,norm),q=cross(norm,dx);
  float det=dot(dx,r);
  norm=normalize(norm-clamp((r*dFdx(relief)+q*dFdy(relief))*sign(det)/max(abs(det),1.e-10),vec3(-.15),vec3(.15)));
  gloss=.11+.105*patina;
  col+=vec3(.102,.138,.143)*pow(sat(dot(reflect(rd,norm),normalize(vec3(-.05,1.,.1)))),6.)*(.55+patina);
 }else if(B.x<2.5){
  vec3 cheek=texture(chelonia,U).rgb;
  float brow=smoothstep(.67,.985,B.y)*smoothstep(.30,.352,L.x)*(1.-smoothstep(.431,.481,L.x));
  vec3 crown=texture(turtleSkin,vec2(.861+(L.x-.411)*.78,.495-abs(L.z)*.78)).rgb;
  col=mix(cheek,crown,brow*.82);
  ao=.58+.42*smoothstep(.22,.35,L.x);
  vec2 socket=(U*1254.-vec2(840.,505.));
  socket.y-=socket.x*.27;
  gloss=.042+.53*(1.-smoothstep(.57,1.,length(socket/vec2(86.,46.))));
 }else{
  vec3 folded=texture(chelonia,vec2(.044+.041*sin(L.x*104.+L.y*52.),.46+.16*B.y)).rgb;
  float edge=1.-smoothstep(.035,.39,abs(B.y));
  float root=1.-smoothstep(.24,.45,B.z);
  base=mix(base,folded,max(.66*edge,root));
  base=mix(base,vec3(.39,.355,.235),.15);
  col=mix(mix(ivory,base,.23),base,smoothstep(-.62,.38,B.y));
  ao=.45+.55*smoothstep(.12,.46,B.z);
  if(B.x>4.5)ao=.72;
 }
 float ca=caustic(P,1.57);
 float light=sat(dot(norm,sun));
 float skyLight=.5+.5*norm.y;
 col*=ao*(vec3(.287,.435,.49)+vec3(.41,.44,.38)*skyLight+.36*light+(.092+.65*light)*ca);
 col+=vec3(.42,.71,.75)*gloss*pow(sat(dot(reflect(rd,norm),sun)),23.);
 col+=vec3(.08,.23,.26)*pow(1.-abs(dot(norm,rd)),3.)*(.34+skyLight*.43);
 col=mix(col,vec3(.031,.297,.381),.083);
 col=bounceLight(col,norm,rd);
 col=mist(col,rd,d)+rays(rd,d)*.59;
 `,`
 float seed=length(modelMatrix[0].xyz)*21.;
 float cycle=t*(1.86+.093*cos(seed))+seed;
 float effort=.08+.92*smoothstep(-.79,.33,sin(cycle*.296+.8));
 if(B.x>2.5&&B.x<4.5){
  float side=sign(p.z),q=B.z;
  float phase=cycle+.106*side+.18*sin(cycle*.51);
  if(B.x<3.5){
   float w=smoothstep(.08,.52,q);
   float a=phase-.76*q*q;
   float twist=(-.10+.64*effort*cos(a-.42))*w;
   float mid=.2+.06*sin(q*3.)-.155*q*q;
   mat2 blade=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
   p.xy=blade*(p.xy-vec2(mid,-.028))+vec2(mid,-.028);
   norm.xy=blade*norm.xy;
   // Starting at the tip, fold each span about the joint nearer the body.
   for(int j=3;j>=0;j--){
    float f=float(j)/4.;
    float joint=.094+.385*f;
    float lag=phase-1.26*f;
    float bend=j==0?-.19+effort*(.87*sin(lag)+.095*sin(2.*lag)):
      .061-effort*.26*cos(lag);
    float delta=side*bend*smoothstep(-.036,.04,abs(p.z)-joint);
    mat2 flap=mat2(cos(delta),-sin(delta),sin(delta),cos(delta));
    p.yz=flap*(p.yz-vec2(-.026,side*joint))+vec2(-.026,side*joint);
    norm.yz=flap*norm.yz;
   }
   float sweep=side*w*(.12+.24*effort*cos(a-.3));
   mat2 sweepTurn=mat2(cos(sweep),sin(sweep),-sin(sweep),cos(sweep));
   p.xz=sweepTurn*(p.xz-vec2(.194,.09*side))+vec2(.194,.09*side);
   norm.xz=sweepTurn*norm.xz;
  }else{
   p.y+=q*q*(.02*sin(.51*phase+side)+.019*sin(phase-.75));
   p.z+=q*.023*cos(.58*phase+side);
  }
 }else if(B.x>1.5&&p.x>.18){
  float w=smoothstep(.21,.477,p.x);
  p.y+=w*(.018+.009*sin(.32*cycle)-effort*.006*sin(cycle-.65));
  p.z+=w*.019*sin(.46*cycle);
 }`,{},{turtleSkin:{value:A_.tex},chelonia:{value:T_.tex}},"uniform sampler2D turtleSkin,chelonia;");return[Bn(i),a]}var Fo=q_(),dp=[];Fo[0].userData.naturalScale=!0;function ru(i,t){for(let e of dp){let n=i.y-e.y;if(Bt(n)>2.14||Bt(i.x-e.x)>2.14)continue;let s=(i.x-e.x)**2+(i.z-e.z)**2;if(s>4.41)continue;let r=Et(0,1,(4.41-s)/3.96),o=t<e.home?-1:1,a=se(0,1.06-o*n)*(1-It(1.25,2.14,Bt(n)));i.y+=o*r*r*(3-2*r)*a}return i}function ou(i,t,e,n,s,r,o,a,c,l,h){let u=i*21,f=g=>{let x=g*(1.86+.093*K(u))+u,m=a+o*(g-.108*L(x)-.23*K(.296*x+.8));return ge(t+r*K(m),e+s*L(m),n+c*L(1.9*m+.13)+.023*L(x-.68))},d=Ft();d.home=n,dp.push(d),ac.unshift(g=>d.copy(f(g))),pe(Fo,i,f,l,h)}ou(1.43,8.24,4.58,2.43,-.78,3.49,.115,1.72,.14,.098,"turtle");ou(1.12,51,4.66,3.25,1.01,5.2,-.122,2.1,.47,-.19);ou(1.57,91,-5.3,2.71,1.17,5.43,.093,3.71,.55,.16);pe(Vn,4.15,cc[1],-.07);pe(Kn,3.55,zn(92,9.86,-.101,4.17,4.29),.05);pe(_n,1.56,zn(23.9,6.64,.116,2.13,7.83),.072);pe(Vn,3.79,cc[2],.11);pe(Kn,3.17,zn(144,8.41,-.107,.71,7.1),-.059);pe(_n,1.42,zn(55.2,6.95,.128,3.61,3.5),.087);pe(oi,.91,zn(46.3,6.43,-.106,2.31,6.59),-.054);pe(Do,13,ip(!0),.072);pe(sc,1.32,lc(124.5,-5.98,3.02,1.14,5.31,-.091,2.62,1.05),-.037);pe(rc,4.76,lc(75,-8.95,4.86,2.15,6.11,-.098,1.05,.59),.081);var[Ys,Bo,Ai]=yd(On,Hn,U_.tex);for(let[i,t]of[Oe+.5*ze,19.7,44.2,68.7,97.6,122.9,151.4].entries())for(let e=0;e<(i?2:3);e++){let n=i*2.49+e*1.78,s=i%2?-1:1;pe(Ys,[.11,.092,.08][e],r=>{let o=r*(.68+.035*e)+n+.18*L(1.77*r+n),a=t+.145*L(o)+[0,-.206,.224][e],c=s*(3.035+.104*e+.077*K(2*o+.42));return ge(a,c,1.71+[0,.106,-.081][e]+.056*L(1.68*o)+.015*L(3.5*r+n))},.018*K(n),!i&&!e?"clown":"")}for(let i=0;i<3;i++){let t=i*Dt/3;pe(Bo,3.11-.235*i,e=>{let n=.231*e+t;return ge(18+Me*i/3+2.14*e+1.03*L(n),4.96+.54*K(.74*n+t),3.33+.53*L(n)+.154*K(2.24*n+.51))},.04*L(t),i?"":"marlin")}for(let i=0;i<2;i++){let t=[[0,0,0,1.94],[1.53,1.08,.59,1.65],[2.11,-.91,-.53,1.51],[3.47,1.51,-.29,1.72],[4.12,-.15,.49,1.42]];for(let[e,[n,s,r,o]]of t.entries())pe(Ai,o-.07*i,a=>{let c=(a-n*.59)*.204+i*_e,l=26+Me*i/2-1.86*a+n-.72*L(c),h=5.74+s+.49*L(c)+.146*L(2.2*c+e);return ge(l,h,3.23+r+.52*K(c+.67)+.18*L(1.9*c+e))},.05*K(e),!e&&!i?"tuna":"")}function Y_(){let i=[];function t(r,o,a){let c=[],l=On(r,o,(h,u)=>{let f=a(h,u);return c.push(f.x/1254,f.y/1254),Ft((936-f.x)/604,(615-f.y)/604,f.z/604)});l.setAttribute("uv",new jt(c,2)),i.push(l)}let e=Je([[637,631,650],[667,592,672],[724,555,696],[788,530,705],[870,510,710],[938,525,693],[1042,585,645],[1091,603,622],[1114,607,615]]),n=Je([[3,0],[27,0],[47,0],[56,0],[54,0],[45,0],[22,0],[11,0],[2,0]]);t(13,8,(r,o)=>{let a=e(r);return Ft(a.x,Yt(a.y,a.z,.5-.5*K(Dt*o)),n(r).x*L(Dt*o))});function s(r,o){let a=Je(r),c=Je(o);t(4,4,(l,h)=>{let u=a(l).lerp(c(l),.5-.5*K(Dt*h));return u.z=4*L(Dt*h)*(1-l),u})}return s([[1067,604],[1143,574],[1228,501]],[[1110,619],[1164,589],[1228,501]]),s([[1070,604],[1153,637],[1231,739]],[[1098,618],[1157,675],[1231,739]]),s([[862,536],[969,452]],[[1037,581],[951,495],[969,452]]),s([[862,689],[987,756]],[[1065,628],[974,710],[987,756]]),Bn(i)}var Z_=Hn(`
 vec4 skin=texture(pattern,U);
 if(skin.a<.15) discard;
 float bar=smoothstep(.05,.76,cos(48.*L.x+.9*L.y+sin(19.*L.x)*.32));
 float shoulder=smoothstep(-.14,.086,L.y)*(1.-smoothstep(.27,.38,L.x));
 float fork=1.-smoothstep(-.355,-.248,L.x);
 float flash=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.34,1.,.19)))),8.);
 float light=caustic(P,2.85);
 float variation=fract(B.x*.153);
 float gold=B.z;
 vec3 silver=mix(skin.rgb,vec3(dot(skin.rgb,vec3(.299,.587,.114))),.62);
 silver*=mix(vec3(.79,.93,1.),vec3(1.,.984,.76),gold*.7+variation*.19);
 silver*=1.-bar*shoulder*gold*.65;
 silver=mix(silver,vec3(.96,.831,.19)*(.62+.67*skin.g),gold*fork);
 silver+=vec3(.12,.083,.01)*gold*exp(-abs(L.y-.008)*86.);
 col=silver*vec3(.8,.955,1.02)*(.67+.44*top+.25*facing+.12*variation+.43*light);
 col+=vec3(.44,.72,.84)*(.54*flash+.14*pow(1.-abs(dot(norm,rd)),3.));
 col=bounceLight(col,norm,rd);
 vec3 haze=water(rd);
 vec3 transmission=exp(-vec3(.112,.081,.064)*max(0.,d-3.8));
 col=mix(haze,col,transmission);
 col+=vec3(.06,.126,.144)*pow(sat(dot(rd,sun)),3.);
`,`
 float u=.5-p.x;
 float phase=B.x+t*B.y-u*5.62+.26*sin(t*1.7+B.x);
 float side=max(.0,u-.13);
 p.z+=.144*(side*side+.024)*sin(phase);
 norm.x+=.144*norm.z*(2.*side*sin(phase)-5.62*side*side*cos(phase));
 p=(instanceMatrix*vec4(p,1.)).xyz;
 norm=normalize(mat3(instanceMatrix)*(norm/vec3(1.,.49+.51*B.z,.87)));
`,{},{pattern:{value:Xd.tex}},"uniform sampler2D pattern;"),Js=[];function Ci(i,t,e,n,s,r,o,a,c,l,h=!1){let u={s0:t,x0:e,y0:n,speed:s,span:o,depth:a,height:c,over:h,phase:pt(0,Dt),members:[]};for(let f=0;f<i;f++){let d=((f+Rn())/i-.5)*2,g=f*2.399963+u.phase+pt(-.27,.27),x=xn(Rn()*(1-d*d)),m=r*pt(.69,1.19);u.members.push({u:d*o,x:K(g)*x*a,y:L(g)*x*c,len:m,phase:pt(0,Dt),beat:pt(5.6,8.1)*(.78+.079/m),gold:l*pt(.83,1)})}Js.push(u)}for(let i of[-1,1])for(let t=0;t<16;t++){let e=(t+.45)*Me/16+(i>0?2.86:0);Ci(40,e,i*pt(4.76,6.4),pt(2.45,4.47),$e([-1,1])*pt(.52,.81),pt(.245,.382),pt(3.11,4.93),1.02,.79,.18),Ci(14,e+4.2,i*3.74,pt(1.35,2.91),$e([-1,1])*pt(.43,.75),pt(.43,.648),3.29,.59,.73,.99),Ci(17,e+2.19,i*3.43,pt(.02,.85),$e([-1,1])*pt(.29,.47),pt(.209,.354),2.58,.46,.48,.59)}for(let i=0;i<12;i++)Ci(47,Me*(i+.81)/12,0,5.23+1.57*Rn(),$e([-1,1])*pt(.74,.92),pt(.275,.439),4.16,.69,.74,i%3?.26:.91,!0);Ci(57,85,-9.81,1.26,.57,.34,5.43,1.67,.97,.69);Ci(43,7,-4.29,1.05,-.43,.27,3.71,.6,.54,.28);Ci(74,12.36,0,5.57,-.37,.328,3.5,.81,.55,.44,!0);Js.at(-1).crossing=!0;for(let i=0;i<10;i++)Ci(13,16.34*i,-11.55,3.14+.88*L(i),i%2?.55:-.57,.68,5.2,1.37,1.11,.81);for(let[i,t,e,n]of[[7.8,-5.78,3.94,75],[31.7,-6.32,3.1,93],[82.4,-7.35,3.05,98],[132.4,-6.56,3.2,86]]){Ci(n,i,t,e,0,.322,2.18,1.15,1.02,.82);let s=Js.at(-1);s.whirl=!0,s.members.forEach((r,o)=>{r.angle=o*2.399963,r.radius=.52+.52*xn(Rn()),r.delay=.51*r.u+.32*r.x})}var au=Js.reduce((i,t)=>i+t.members.length,0),pp=Y_(),Ur=new Wi(new Float32Array(3*au),3);Ur.setUsage(Ll);pp.setAttribute("tint",Ur);var mp=new Float32Array(au),ss=new so(pp,Z_,au);ss.frustumCulled=!1;ss.instanceMatrix.setUsage(Ll);Ii.add(ss);var Ti=new en,ri=Ft(),Vs=Ft(),gp=Ft(),lu=new ws,$_=new Ae,Oh=new Zn;function So(i,t){return Oh.center.copy(i),Oh.radius=t,lu.intersectsSphere(Oh)}function Sd(){Wt.getWorldDirection(gp),lu.setFromProjectionMatrix($_.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse))}var kh=new Vl(Fr,ot,ic,se(Wh,2.69)+.045,8.75),J_=new Map([[Vn,"shark"],[Kn,"shark"],[_n,"shark"],[oi,"ray"],[rc,"ribbon"],[Fo,"turtle"],[sc,"mola"],[oc,"blue"],[Do,"whale"],[jn,"orca"],[hn,"mega"],[Uo,"liv"],[Bo,"marlin"],[Ai,"tuna"]]),cu=us.slice(1).sort((i,t)=>t.length-i.length),xp=cu.filter(i=>i.model===jn);for(let i of cu){let t=J_.get(i.model),e=i.model===Nr[2]||i.model===Nr[3];i.body=t?pd(i,t):Dh(i.length,e?.25:.34)}var wd=[Vn,Kn,_n,oi,Do,oc,jn,hn,Uo,Bo,Ai].flatMap(([i])=>Ii.children.filter(t=>t.geometry===i).map(t=>({o:t,axis:Ft(),predator:!!t.userData.attack,radius:t.userData.attack?Et(1.45,3.8,.39*t.scale.x+.58):Et(.87,2.32,.31*t.scale.x)}))),Be=Ft(),qh=[];function Td(i,t,e){for(let{o:n,axis:s,radius:r,predator:o}of qh){Be.subVectors(e,n.position);let a=n.scale.x;if(Be.lengthSq()>(a*.65+r)**2)continue;let c=Be.dot(s);Be.addScaledVector(s,-Et(-a*.38,a*(o?.65:.49),c));let l=Be.length();if(l>=r)continue;let h=1-l/r,u=h*h*(3-2*h)*r*(o?1.05:.71);if(o){let f=.63*Math.tanh((Be.x*s.z-Be.z*s.x)*3+.51*K(t.phase));Be.x+=s.z*f,Be.z-=s.x*f}if(Be.y+=.26*L(t.phase),Be.multiplyScalar(u/xn(.19+Be.lengthSq())),e.y+Be.y<4.06){let f=Math.hypot(e.x+Be.x-ot,e.z+Be.z),d=1-(1-It(3.06,3.74,Bt(f-ot)))*(1-It(3.55,4.06,e.y+Be.y));Be.x*=d,Be.z*=d,Be.y<0&&(Be.y*=d)}e.add(Be)}}function Yh(i,t,e,n,s=!1){let r=i.s0+i.speed*e+t.u,o=i.phase+.55*t.u+.34*e,a=.67*e+t.phase,c,l;if(i.whirl){let h=e-t.delay,u=.36*h+.17*L(.39*h+i.phase)+i.phase,f=u+t.angle+.045*L(t.phase+.69*e),d=t.radius+.073*L(.59*h+t.phase);r=i.s0+2.13*d*K(f)+.36*L(u*.78),c=i.x0+1.46*d*L(f)+.28*L(.51*h+i.phase),l=i.y0+t.y*.85+.5*L(f+.44*L(.21*h))+.17*K(o)}else if(i.over){let h=i.crossing?-.31+.124*e+.219*t.u:.139*e+.12*i.s0+.12*t.u;c=7.9*L(h)+t.x+.42*L(o)+.12*K(a),l=i.y0+t.y+.31*K(o)+.16*L(a),r+=.42*K(h)}else{let h=i.x0>0?1:-1,f=Math.abs(i.x0)>4.5?.83:.25;c=i.x0+t.x+f*K(o)+.092*L(a);let d=ot*Math.atan2(L((r-6)/ot),K((r-6)/ot));h<0&&Bt(d)<15&&(c=Yt(c,se(-4.9,c),Et(0,1,(15-Bt(d))*.25))),c=h*se(3.04,Bt(c)),l=i.y0+t.y+.23*L(o*.93)+.115*K(a)+.047*L(t.phase*3+e*1.12)}if(r+=.127*L(a)+.19*L(o),!i.whirl&&c<0&&c>-10){let h=(r%Me+Me)%Me,u=se(ee((h-37)/6),ee((h-61)/10),ee((h-106)/9));u=se(u,ee((h-75)/6),ee(Ee(h,Me-h)/6));let f=i.y0+t.y>2.61?1.51:-1.48;l=Yt(l,Et(.51,7.65,l+f),u*It(-10,-8,c)*It(0,-3.8,c))}n.set(ot-(ot-c)*K(r/ot),l,-(ot-c)*L(r/ot)),ru(n,i.y0+t.y),s||_p(i,t,e,n)}function _p(i,t,e,n){if(t.chase){Td(i,t,n),iv(t.chase,e,n);return}for(let s of ai)sv(s,t,e,n);Td(i,t,n)}ac.push(i=>{let t=0,e=le?.specimen;e||Sd(),kh.begin(i);for(let n of cu)if(n.o.visible){if(!e&&n.length<1&&n.body.kind==="fish"&&!So(n.o.position,5)){n.o.visible=!1;continue}kh.place(n.body,n.o,null,!!n.hunt)}e&&(_v(e),Sd());for(let{o:n,axis:s}of wd)n.visible&&s.set(1,0,0).applyQuaternion(n.quaternion);for(let{batch:n,center:s,bounds:r}of rp)n.visible=s.distanceToSquared(Wt.position)<784&&lu.intersectsBox(r);for(let n of Js){let s=(n.s0+n.speed*i)/ot,r=ri.set(ot-(ot-n.x0)*K(s),n.y0,-(ot-n.x0)*L(s)),o=n.over?13:n.whirl?6:n.span*1.5+4;if((r.distanceToSquared(Wt.position)>1225||!So(r,o+5))&&!ai.some(a=>a.group===n)){for(let a of n.members)a.eaten=!1;continue}qh.length=0;for(let a of wd){let{o:c,radius:l}=a;c.visible&&r.distanceToSquared(c.position)<(c.scale.x*.65+l+o+5)**2&&qh.push(a)}for(let a of n.members){if(a.chase&&i>a.chase.caught+.29*a.chase.tempo||(Yh(n,a,i,ri,!0),!a.chase&&!a.eaten&&!So(ri,ai.length?8:5)))continue;if(_p(n,a,i,ri),a.eaten){if(ri.distanceToSquared(Wt.position)<676&&Vs.copy(ri).sub(Wt.position).dot(gp)>-1)continue;a.eaten=!1}let c=ri.distanceToSquared(Wt.position);if(c>676||!So(ri,3.3))continue;Yh(n,a,i+.099,Vs),Vs.sub(ri).normalize();let l=a.chase,h=l?It(-2.5,-.8,(i-l.hit)/l.tempo)*(1-It(.35,2.7,(i-l.hit)/l.tempo)):0;l&&i+.1>=l.caught&&Vs.copy(l.forward),Ti.position.copy(ri),Ti.rotation.set(.126*L(n.phase+a.u*.51+i*.69)+.074*L(a.phase+i*1.72),Math.atan2(-Vs.z,Vs.x),Math.asin(Vs.y),"YZX"),ep(a,Ti,i,l?6.4:3.85,1-h);let u=a.len*Et(.01,1,(26-xn(c))*.24);Ti.scale.set(u,u*(.64+.36*a.gold),u*.89),a.body||(a.body=Dh(a.len),a.body.school=!0);let f=l&&isFinite(l.caught)&&i>l.caught-.45*l.tempo;l&&l.fish.o.visible&&Ti.position.addScaledVector(l.fish.body.shift,h),kh.place(a.body,Ti,f?l.fish.body:null,!!l),So(Ti.position,u*.72)&&(Ti.updateMatrix(),ss.setMatrixAt(t,Ti.matrix),mp[t]=a.len,Ur.setXYZ(t++,a.phase,a.beat,a.gold))}}if(ss.count=t,t){let n=ss.instanceMatrix;n.clearUpdateRanges(),n.addUpdateRange(0,16*t),Ur.clearUpdateRanges(),Ur.addUpdateRange(0,3*t),n.needsUpdate=Ur.needsUpdate=!0}});var $l=us.filter(i=>i?.jaw),K_={white:Vn,tip:_n,hammer:Kn,mega:hn},Jl=9,Kl=0,le=null,ai=[];function vp(i,t){let e=t/i.tempo;return i.burst*(It(-1.25,.49,e)+.31*It(.12,2.75,e))*(1-It(2.8,14,e))}function j_(i,t){let e=t-i.hit,n=e/i.tempo,s=i.fish.basePath(t+vp(i,e)),r=It(-4.4,-.28,n)*(1-It(.58,4.6,n));return s.addScaledVector(i.steer,r),s.addScaledVector(i.flank,i.sweep*It(-4.6,-2.35,n)*(1-It(-2.35,.05,n))),s.y+=i.lift*It(-1.5,.31,n)*(1-It(.31,3.5,n)),s}function Zh(i,t,e){let n=i.model===hn,s=0;if(n||i.model===Vn){let a=t*(n?.73:.92)+i.length*2.3;s=(n?.52:.46)+.024*L(a)+.009*L(.47*a)}if(e===void 0)return s;let r=n?e*.82:e;if(r<.075)return Yt(s,1,It(-.66,-.11,r));let o=Ee(.05,s);return r<.41?Yt(1,o,It(.075,.41,r)):Yt(o,s,It(.41,1.4,r))}function Q_(i,t){let e=i.hunt,n=i.o.userData.attack;if(!e){n.set(Zh(i,t),0,0);return}let s=(t-e.hit)/e.tempo,r=It(-2,-.65,s)*(1-It(.15,1.85,s));n.set(Zh(i,t,s),r,Dt*It(-1.65,1.1,s))}function rs(i,t){let{fish:e}=i,n=e.route,[s,r,o,a,c,l]=e.jaw,h=new en,u=new Se,f=n(t),d=e.o.scale.x,g=Zh(e,t,(t-i.hit)/i.tempo);if(e.model===hn){let _=n(t+.045).sub(n(t-.045)).normalize(),w=n(t+1.6).sub(f).normalize(),T=Et(-.24,.24,(_.z*w.x-_.x*w.z)*1.42)+.029*L(.45*t+e.length);h.rotation.set(e.tilt+T,Math.atan2(-_.z,_.x),np(e.length,_.y),"YZX")}else tp(h,n,t,f,e.length,e.tilt,u);let x=Zl(e.jaw,c,l,0,0,g),m=Zl(e.jaw,c,l,0,1,g),p=x[1]-m[1],S=c+(x[0]+m[0])*.5,M=Ft(S,l+(x[1]+m[1])*.5,0);if(e.model!==hn){let _=t*2.42*(.92+.12*L(44*d))+d*188+.37*L(t*.99+d*22),w=(t-i.hit)/i.tempo,T=Dt*It(-1.65,1.1,w),E=It(-2,-.65,w)*(1-It(.15,1.85,w));M.z=.104*.035*(1+E*.63)*L(_-(.5-c)*5.5+T),M.x-=2*S*(u.x*M.y+u.y*M.z)+S*4*S*S*(u.x**2+u.y**2)/6,M.y+=u.x*S*S,M.z+=u.y*S*S}return{point:M.multiplyScalar(d).applyQuaternion(h.quaternion).add(f),rotation:h.quaternion,halfHeight:d*p*.5,halfWidth:d*a,forward:Ft(1,0,0).applyQuaternion(h.quaternion)}}function yp(i,t,e){let n=t-i.hit,s=n/i.tempo;return e.copy(i.aim).addScaledVector(i.forward,n*i.flee*(.44+.56*It(-1.8,-.1,s))),e.addScaledVector(i.flank,i.jink*It(-.54,.05,s)),e.y+=.21*L(n*2.35)*It(-.18,-1.8,s)+Bt(i.jink)*.59*It(-.51,.03,s),s>0&&(e.y+=It(0,1.22,s)*.91),e}function tv(i){for(let t=-18;t<=9;t++){let e=i.hit+i.tempo*t/60,n=rs(i,e),s=yp(i,e,Ft());hu(s);let r=s.sub(n.point).applyQuaternion(n.rotation.invert());if(Bt(r.x)<.047*i.prey.len+.022&&Bt(r.y)+.06*i.prey.len<n.halfHeight&&Bt(r.z)<n.halfWidth*.68)return e}return 1/0}function Mp(i,t,e){let n=i===hn,s=i===_n,r=i===Kn,o=n?1.42:s?.76:1,a=t+4.65*o,c=$l.filter(E=>E.model===i&&!E.hunt);if(!c.length)return ai.find(E=>E.fish.model===i);let l=-1/0,h;for(let E of c){let C=E.basePath(a+2),v=ot-Math.hypot(C.x-ot,C.z),y=C.distanceTo(Wt.position),I=(e===E?100:0)-.48*Ee(y,31)-(E.bites||0)*2.7-Bt(C.y-2.65)-.61*Bt(v+5.43);I>l&&(h=E,l=I)}let f={fish:h,tempo:o,hit:a,burst:n?3.35:s?1.86:2.79,steer:Ft(),flank:Ft(),sweep:0,lift:n?.37:s?.08:.19};h.hunt=f;let d=rs(f,a);f.flank.crossVectors(d.forward,Ft(0,1,0)).normalize();let g=rs(f,t),x=d.point.clone().addScaledVector(d.forward,-1.44*o),m=1/0,p=Ft();for(let E of Js){let C=(E.s0+E.speed*t)/ot;if(!(ge(C*ot,E.x0,E.y0).distanceToSquared(x)>441))for(let v of E.members){if(v.chase||v.eaten)continue;Yh(E,v,t,p,!0);let y=n?.68:s?.23:r?.34:.46,I=p.distanceTo(g.point),D=p.distanceTo(x)+(n?15:8)*Bt(y-v.len)+se(0,1.38-I)*3;D<m&&(m=D,f.group=E,f.prey=v,f.origin=p.clone())}}if(!f.prey)return h.hunt=null,null;f.prey.chase=f;let S=Et(-1,1,f.origin.clone().sub(x).dot(f.flank)),M=Math.sign(S)||1;f.sweep=-M*(r?.69:s?.18:n?.48:.34),f.steer.addScaledVector(f.flank,S*(r?.53:n?.62:.27)),f.steer.y=Et(-.29,.33,(f.origin.y-x.y)*.21);let _=rs(f,a);f.aim=_.point,f.forward=_.forward,f.flee=s?.67:n?1.07:.79;let w=$l.reduce((E,C)=>E+(C.model===i&&C.bites||0),0),T=w>0&&(w%3===2||L(t*3.61+Kl*4.02)>.86);return h.bites=(h.bites||0)+1,f.jink=M*(T?_.halfWidth+.49:.06*_.halfWidth),f.caught=tv(f),ai.push(f),Kl++,f}function bp(i){for(let t=ai.length-1;t>=0;t--){let e=ai[t];i-e.hit>14*e.tempo&&(e.fish.hunt=null,e.prey.chase=null,isFinite(e.caught)&&(e.prey.eaten=!0),ai.splice(t,1))}}function ev(i){if(bp(i),i>=Jl){let t=[Vn,Kn,_n,hn,Vn,_n,Kn];Mp(t[Kl%t.length],i),Jl=i+15+5*(.5+.5*L(i*7.73))}}function nv(){for(let i of ai)i.prey.chase=null,i.fish.hunt=null;for(let i of Js)for(let t of i.members)t.eaten=!1;for(let i of $l)i.bites=0;ai.length=0,le=null,Kl=0,Jl=9}function iv(i,t,e){let n=(t-i.hit)/i.tempo;if(t>=i.caught){let r=rs(i,t),o=It(0,.28*i.tempo,t-i.caught);return e.copy(r.point).addScaledVector(r.forward,-o*(.135*i.fish.length+.4*i.prey.len)),!0}if(n>=5)return!1;let s=It(-4.65,-1.15,n)*(1-It(.7,5,n));return e.lerp(yp(i,t,Ft()),s),hu(e),n<1}function hu(i){let t=Math.hypot(i.x-ot,i.z),e=ot-t;Bt(e)<3.07&&i.y<4.07&&(i.y=se(i.y,.94+xn(se(0,3.07**2-e**2)))),i.y=Et(.28,8.82,i.y)}function sv(i,t,e,n){let s=(e-i.hit)/i.tempo;if(s<-1.8||s>4.8)return;let r=n.distanceToSquared(i.aim),o=i.fish.model===hn?7.34:5.42;if(r>o*o)return;let a=xn(r),c=.17*L(t.phase*13.1)+.09*a,h=It(-1.48+c,-.12+c,s)*(1-It(.56+c,4.6,s))*(1-It(.32,o,a))*(o*.52);if(h<=0)return;let u=Be.subVectors(n,i.aim),f=u.dot(i.forward);u.addScaledVector(i.forward,.32-f*.75),u.y+=.55*L(t.phase+3*t.u);let d=u.dot(i.flank);u.addScaledVector(i.flank,.74*Math.tanh(d*3.2+.16*L(t.phase))),n.addScaledVector(u,h/xn(.28+u.lengthSq())),hu(n)}var as=1.58,ye=0,Ne=0,re=0,Ke=0,Jn=0,ji=1,cn=1;function Qi(){return le?.specimen?.model!==jn?1:Et(.54,1,Wt.aspect*Math.tan(Wt.fov*_e/360)/.68)}function uu(){let i=cn===Qi();Wt.aspect=innerWidth/innerHeight,Wt.fov=60+se(0,1.18-Wt.aspect)*24,ji=Et(Qi(),Zs(),ji),cn=i?Qi():Et(Qi(),Zs(),cn),Wt.zoom=ji,Wt.updateProjectionMatrix();let t=Gs*Ee(devicePixelRatio,Math.sqrt(4e6/(innerWidth*innerHeight)));En.setDrawingBufferSize(innerWidth,innerHeight,t)}addEventListener("resize",uu);var Ad=-1/0;function rv(){if(ev(Ne),le?.specimen){let i=le.specimen;if(i.model!==Ys&&i.model!==jn){let t=i.route(Ne);re=ot*Math.atan2(-t.z,ot-t.x)+le.lead}}else le&&Rp();fu(),Wt.position.copy(ge(re,ye,as)),Wt.rotation.set(.17+Jn,-re/ot+.026+Ke,0,"YXZ"),kd.position.copy(Wt.position),Jh.value=Ne;for(let i of ac)i(Ne);cv(),Ne!==Ad&&(En.setRenderTarget(Bd),En.render(Kh,zd),En.setRenderTarget(null),Ad=Ne),En.render(Ii,Wt)}var jl=new Map([[Ys,["\uD770\uB3D9\uAC00\uB9AC","\uC8FC\uD669\uC0C9 \uBAB8\uC5D0 \uD770 \uB760\uAC00 \uC138 \uC904 \uC788\uC5B4\uC694. \uAC00\uC6B4\uB370 \uB760\uB294 \uBA38\uB9AC \uCABD\uC73C\uB85C \uBCFC\uB85D\uD569\uB2C8\uB2E4. \uBC14\uB2E4\uC5D0\uC11C\uB294 \uB9D0\uBBF8\uC798\uC758 \uCD09\uC218 \uC0AC\uC774\uC5D0 \uBAB8\uC744 \uC228\uACA8\uC694."]],[Bo,["\uCCAD\uC0C8\uCE58","\uCC3D\uCC98\uB7FC \uAE38\uAC8C \uBED7\uC740 \uC704\uD131\uACFC \uC55E\uCABD\uC774 \uB192\uC774 \uC19F\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uD2B9\uC9D5\uC774\uC5D0\uC694. \uD478\uB978 \uB4F1 \uC544\uB798\uB85C \uC605\uC740 \uC904\uBB34\uB2AC\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4."]],[Ai,["\uCC38\uCE58 \xB7 \uCC38\uB2E4\uB791\uC5B4","\uB4F1\uC740 \uC9D9\uC740 \uCCAD\uC0C9\uC774\uACE0 \uBC30\uB294 \uC740\uBE5B\uC774\uC5D0\uC694. \uCD08\uC2B9\uB2EC \uBAA8\uC591\uC758 \uAF2C\uB9AC \uC55E\uC5D0 \uC791\uC740 \uB178\uB780 \uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC904\uC9C0\uC5B4 \uC788\uC2B5\uB2C8\uB2E4."]],[Vn,["\uBC31\uC0C1\uC544\uB9AC","\uBE60\uB978 \uC21C\uAC04 \uAC00\uC18D\uC73C\uB85C \uBB3C\uAC1C\uB098 \uBB3C\uACE0\uAE30\uC5D0 \uC811\uADFC\uD574\uC694. \uB4F1\uACFC \uBC30\uC758 \uC0C9\uC774 \uB2EC\uB77C \uC704\uC544\uB798\uC5D0\uC11C \uBAB8\uC744 \uC228\uAE30\uAE30 \uC88B\uC2B5\uB2C8\uB2E4."]],[Kn,["\uADC0\uC0C1\uC5B4","\uB113\uC740 \uBA38\uB9AC \uC591\uB05D\uC5D0 \uB208\uC774 \uC788\uC5B4\uC694. \uBA38\uB9AC \uC544\uB798\uC758 \uAC10\uAC01 \uAE30\uAD00\uC73C\uB85C \uBAA8\uB798\uC5D0 \uC228\uC740 \uBA39\uC774\uC758 \uBBF8\uC57D\uD55C \uC804\uAE30 \uC2E0\uD638\uB3C4 \uAC10\uC9C0\uD569\uB2C8\uB2E4."]],[_n,["\uBE14\uB799\uD301 \uC0C1\uC5B4","\uB4F1\uC9C0\uB290\uB7EC\uBBF8 \uB05D\uC758 \uAC80\uC740 \uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAC80\uC740\uC9C0\uB290\uB7EC\uBBF8\uCD08\uC0C1\uC5B4\uC785\uB2C8\uB2E4. \uC595\uC740 \uC0B0\uD638\uCD08 \uC8FC\uBCC0\uC5D0\uC11C \uC791\uC740 \uBB3C\uACE0\uAE30\uB97C \uC0AC\uB0E5\uD574\uC694."]],[hn,["\uBA54\uAC08\uB85C\uB3C8","\uBA78\uC885\uD55C \uAC70\uB300 \uC0C1\uC5B4\uC785\uB2C8\uB2E4. \uB0A8\uC544 \uC788\uB294 \uC774\uBE68\uACFC \uCC99\uCD94\uBF08\uB97C \uBC14\uD0D5\uC73C\uB85C \uD06C\uAE30\uC640 \uC0DD\uAE40\uC0C8\uB97C \uCD94\uC815\uD569\uB2C8\uB2E4.","\uCD94\uC815 \uBCF5\uC6D0"]],[Uo,["\uB9AC\uBE44\uC544\uD0C4","\uB9AC\uBE44\uC544\uD0C4 \uBA5C\uBE4C\uB808\uC774\uB294 \uD398\uB8E8\uC5D0\uC11C \uD654\uC11D\uC774 \uBC1C\uACAC\uB41C \uACE0\uB300 \uD5A5\uC720\uACE0\uB798\uB958\uC785\uB2C8\uB2E4. \uC704\uC544\uB798 \uD131\uC5D0 \uBAA8\uB450 \uD070 \uC774\uBE68\uC774 \uC788\uC5C8\uC5B4\uC694.","\uAC00\uC0C1 \uC804\uC2DC"]],[jn,["\uBC94\uACE0\uB798","\uB208\uCC98\uB7FC \uBCF4\uC774\uB294 \uD770 \uBC18\uC810 \uC55E\uCABD\uC5D0 \uC791\uC740 \uB208\uC774 \uC788\uC5B4\uC694. \uAC00\uC871 \uBB34\uB9AC\uC640 \uC18C\uB9AC\uB85C \uC5F0\uB77D\uD558\uACE0 \uD568\uAED8 \uC0AC\uB0E5\uD569\uB2C8\uB2E4."]],[Do,["\uD639\uB4F1\uACE0\uB798","\uBAB8\uAE38\uC774\uC758 \uC57D 3\uBD84\uC758 1\uC5D0 \uC774\uB974\uB294 \uAE34 \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uD2B9\uC9D5\uC785\uB2C8\uB2E4. \uC218\uCEF7\uC740 \uAE34 \uB178\uB798\uB97C \uBC18\uBCF5\uD574\uC11C \uBD88\uB7EC\uC694."]],[oc,["\uD770\uAE34\uC218\uC5FC\uACE0\uB798","\uB300\uC655\uACE0\uB798\uB77C\uACE0\uB3C4 \uBD88\uB9BD\uB2C8\uB2E4. \uAC70\uB300\uD55C \uC785\uC73C\uB85C \uBC14\uB2F7\uBB3C\uACFC \uD06C\uB9B4\uC744 \uC0BC\uD0A8 \uB4A4 \uC218\uC5FC\uD310\uC73C\uB85C \uD06C\uB9B4\uC744 \uAC78\uB7EC \uBA39\uC5B4\uC694."]],[oi,["\uAC00\uC624\uB9AC","\uB0A0\uAC1C\uCC98\uB7FC \uB113\uC740 \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uB97C \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4. \uBC30 \uCABD\uC5D0\uB294 \uBB3C\uC774 \uBE60\uC838\uB098\uAC00\uB294 \uC544\uAC00\uBBF8\uAD6C\uBA4D\uC774 \uC788\uC5B4\uC694.","\uB108\uBE44"]],[Fo,["\uBC14\uB2E4\uAC70\uBD81","\uD478\uB978\uBC14\uB2E4\uAC70\uBD81\uC740 \uC55E\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBB3C\uC744 \uBC00\uACE0 \uB4B7\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBC29\uD5A5\uC744 \uC7A1\uC2B5\uB2C8\uB2E4. \uC228\uC744 \uC26C\uB7EC \uC218\uBA74\uC5D0 \uC62C\uB77C\uC640\uC694."]],[sc,["\uAC1C\uBCF5\uCE58","\uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC640 \uB4B7\uC9C0\uB290\uB7EC\uBBF8\uB97C \uD568\uAED8 \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4. \uD574\uD30C\uB9AC\uC640 \uC0B4\uD30C \uAC19\uC740 \uB3D9\uBB3C\uB3C4 \uBA39\uC5B4\uC694."]],[Qh,["\uBCF5\uC5B4","\uC704\uD611\uC744 \uBC1B\uC73C\uBA74 \uBB3C\uC744 \uC0BC\uCF1C \uBAB8\uC744 \uD06C\uAC8C \uBD80\uD480\uB9BD\uB2C8\uB2E4. \uD3C9\uC18C\uC5D0\uB294 \uC791\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB97C \uBE60\uB974\uAC8C \uC6C0\uC9C1\uC5EC\uC694."]],[rc,["\uC0B0\uAC08\uCE58","\uAC00\uB298\uACE0 \uAE34 \uC740\uBE5B \uBAB8 \uC704\uB85C \uBD89\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC774\uC5B4\uC838\uC694. \uC774 \uC9C0\uB290\uB7EC\uBBF8\uB97C \uBB3C\uACB0\uCC98\uB7FC \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4."]],[ss,["\uC804\uAC31\uC774\uB958","\uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uC6C0\uC9C1\uC774\uBA70 \uC774\uC6C3\uD55C \uBB3C\uACE0\uAE30\uC640 \uAC04\uACA9\uACFC \uC9C4\uD589 \uBC29\uD5A5\uC744 \uB9DE\uCDA5\uB2C8\uB2E4."]],...Nr.map((i,t)=>[i,[["\uB098\uBE44\uACE0\uAE30\uB958","\uC904\uBB34\uB2AC \uB098\uBE44\uACE0\uAE30\uB958","\uC740\uBE5B \uC804\uAC31\uC774\uB958","\uB178\uB791\uAF2C\uB9AC \uC804\uAC31\uC774\uB958","\uC8FC\uD669\uBE5B \uC0B0\uD638\uCD08 \uBB3C\uACE0\uAE30","\uD30C\uB780 \uC0B0\uD638\uCD08 \uBB3C\uACE0\uAE30"][t],t<2?"\uB0A9\uC791\uD55C \uBAB8\uACFC \uBFB0\uC871\uD55C \uC8FC\uB465\uC774\uAC00 \uC0B0\uD638 \uD2C8\uC5D0\uC11C \uBA39\uC774\uB97C \uCC3E\uB294 \uB370 \uC720\uB9AC\uD569\uB2C8\uB2E4.":t<4?"\uAC08\uB77C\uC9C4 \uAF2C\uB9AC\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBB3C\uC744 \uBC00\uC5B4 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCE69\uB2C8\uB2E4.":"\uC0B0\uD638\uC640 \uBC14\uC704 \uC0AC\uC774\uB97C \uC624\uAC00\uBA70 \uBA39\uC774\uB97C \uCC3E\uACE0 \uBAB8\uC744 \uC228\uAE41\uB2C8\uB2E4."]])]),Ed=Pt("guide"),Cd=new Tn(7,7,{depthBuffer:!0}),Vh=new Uint8Array(196);for(let i of us.slice(1)){let t=i.o;t.onBeforeRender=()=>{i.jaw&&(t.material.uniforms.attack.value.copy(t.userData.attack),t.material.uniformsNeedUpdate=!0),t.userData.spine&&(t.material.uniforms.spine.value.copy(t.userData.spine),t.material.uniformsNeedUpdate=!0),Yl.value&&(t.material.uniforms.pickKey.value=t.userData.pickId,t.material.uniformsNeedUpdate=!0)}}function Sp(i,t){let e=Wt.clone(),n=innerWidth,s=innerHeight;e.setViewOffset(n,s,Math.round(i)-3,Math.round(t)-3,7,7);let r=Ii.children.filter(l=>l.visible&&(l.material?.transparent||!l.material?.uniforms?.picking)),o=En.getRenderTarget();try{r.forEach(l=>l.visible=!1),Yl.value=1,En.setRenderTarget(Cd),En.render(Ii,e),En.readRenderTargetPixels(Cd,0,0,7,7,Vh)}finally{En.setRenderTarget(o),Yl.value=0,r.forEach(l=>l.visible=!0)}let a=0,c=99;for(let l=0;l<49;l++){let h=Vh[l*4]+256*Vh[4*l+1],u=(l%7-3)**2+(Math.floor(l/7)-3)**2;h&&u<c&&(a=h,c=u)}return a>=4096?{model:ss,length:mp[a-4096]}:us[a]}function Pi(i){if(!i||!jl.has(i.model)){Ed.hidden=!0;return}let[t,e,n]=jl.get(i.model);Pt("animal").textContent=t,Pt("facts").textContent=e,Pt("measure").textContent=(n==="\uCD94\uC815 \uBCF5\uC6D0"||n==="\uAC00\uC0C1 \uC804\uC2DC"?n+"  \xB7  ":"")+(n==="\uB108\uBE44"?"\uC591 \uB0A0\uAC1C \uB108\uBE44":"\uBAB8\uAE38\uC774")+" \uC57D "+(i.length<1?Math.round(i.length*100)+" cm":Math.round(i.length*100)/100+" m"),Ed.hidden=!1}Pt("dismiss").onclick=()=>Pi(null);var we=null,Ql="auto",ls=Pt("musicPanel"),zo=Pt("musicButton"),Rd=[...ls.querySelectorAll("[data-track]")];function Oo(i){ls.hidden=!i,zo.setAttribute("aria-expanded",String(i)),i&&(cs(!1),Pi(null),ls.querySelector("[aria-pressed=true]").focus({preventScroll:!0})),un()}zo.onclick=()=>Oo(ls.hidden);Pt("closeMusic").onclick=()=>{Oo(!1),zo.focus()};document.addEventListener("pointerdown",i=>{!ls.hidden&&!ls.contains(i.target)&&!zo.contains(i.target)&&!Pt("sound").contains(i.target)&&Oo(!1)});function ko(){if(!we)return;let{ctx:i,water:t,environment:e,music:n,playing:s}=we,r=i.currentTime,o=Ql==="water"||Pt("withWater").checked;e.gain.setTargetAtTime(o?1:0,r,.08),t.gain.setTargetAtTime(s?.54:1,r,.32),n.volume(Number(Pt("musicLevel").value)/100)}function Id(i,t){we.playing=t,ko(),Pt("nowPlaying").textContent=we.enabled?i:"\uC18C\uB9AC \uAEBC\uC9D0",Pt("sound").title=we.enabled?i+" / \uC18C\uB9AC \uB044\uAE30 (M)":"\uC18C\uB9AC \uCF1C\uAE30 (M)"}function fc(){we?.enabled&&we.music.select(ud(Ql,Pt("zone").textContent,ts.value))}for(let i of Rd)i.onclick=()=>{Ql=i.dataset.track;for(let t of Rd)t.setAttribute("aria-pressed",String(t===i));Pt("musicMix").hidden=Ql==="water",ko(),we?.enabled?fc():wp(!0)};Pt("withWater").onchange=ko;Pt("musicLevel").oninput=ko;async function ov(i){if(!we){let n=new AudioContext,s=n.createGain();s.gain.value=0,s.connect(n.destination);let r=n.createGain(),o=n.createGain();r.connect(o).connect(s);let a=n.createBuffer(2,n.sampleRate*6,n.sampleRate);for(let f=0;f<2;f++){let d=a.getChannelData(f),g=0;for(let x=0;x<d.length;x++)g=.977*g+.064*(Math.random()-.5),d[x]=g}let c=n.createBufferSource(),l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=415,c.buffer=a,c.loop=!0,c.connect(l).connect(r),c.start();let h=n.createOscillator(),u=n.createGain();h.frequency.value=.077,u.gain.value=135,h.connect(u).connect(l.frequency),h.start(),we={ctx:n,master:s,water:r,environment:o,enabled:!1,next:0,call:0,playing:!1,music:fd(n,s,Id)}}let{ctx:t,master:e}=we;if(we.enabled=i,clearTimeout(we.suspendTimer),i){if(await t.resume(),!we.enabled)return;ko(),fc()}else Id("",we.playing),we.suspendTimer=setTimeout(()=>{we.enabled||t.suspend()},420);e.gain.setTargetAtTime(i?.68:0,t.currentTime,.09),Pt("sound").setAttribute("aria-pressed",String(i)),Pt("soundWave").setAttribute("d",i?"M16 8q4 4 0 8m3-11q7 7 0 14":"M16 9l6 6m0-6-6 6"),un()}function wp(i){ov(i).catch(()=>{we&&(we.enabled=!1),Pt("nowPlaying").textContent=Pt("sound").title="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC624\uB514\uC624\uB97C \uC7AC\uC0DD\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"})}Pt("sound").onclick=()=>wp(!we?.enabled);function av(){if(!we?.enabled)return;let{ctx:i,environment:t}=we,e=i.currentTime;function n(s,r,o,a,c,l,h=t){let u=i.createOscillator(),f=i.createGain();u.frequency.setValueAtTime(o,s),u.frequency.exponentialRampToValueAtTime(a,s+r*.46),u.frequency.exponentialRampToValueAtTime(c,s+r),f.gain.setValueAtTime(1e-5,s),f.gain.linearRampToValueAtTime(l,s+r*.22),f.gain.exponentialRampToValueAtTime(1e-5,s+r),u.connect(f).connect(h),u.start(s),u.stop(s+r+.03)}if(e>we.next){we.next=e+1.4+Math.random()*4;for(let s=0;s<4;s++){let r=315+Math.random()*610;n(e+.16*s,.115,r,1.29*r,1.34*r,.012,we.water)}}if(e>we.call){let s=Et(0,1,1-Wt.position.distanceTo(ge(86.2,-3,2))/23);if(s>.08){for(let r=1;r<=3;r++)n(e,4.85,112*r,183*r,81*r,.069*s/(r*r)),n(e+3.06,3.06,229*r,137*r,106*r,.035*s/(r*r));we.call=e+12+Math.random()*8}}}var Hh=matchMedia("(prefers-reduced-motion: reduce)").matches,Or=!1,Ws=!1,Io=performance.now(),Pd,os=0,ci=0,hi=0,Cn=!0,dc=Pt("keys");function cs(i){dc.hidden=!i,Pt("help").setAttribute("aria-expanded",String(i)),i&&(Oo(!1),Pi(null)),un()}Pt("help").onclick=()=>cs(dc.hidden);function fu(){ye=Et(-1.78,1.78,ye)}var ts=Pt("lightMode"),$h=Nd();ts.onchange=()=>{$h.set(+(ts.value==="dusk"),+(ts.value==="night")),fc(),ts.blur(),Cn=!0,un()};function Zs(){let i=le?.specimen?.model,t=i===Ys?16:i===Ai?36:45;return Math.tan(Wt.fov*_e/360)/Math.tan(t*_e/360)}var lv=us.slice(1).filter(i=>i.length>1||i.model===Fo||i.model===Qh||i.model===Ys),Hs=null;Pt("nearby").onclick=()=>{cs(!1),Pi(Hs)};function cv(){let i=(re%Me+Me)%Me,t=i<15||i>=151?"\uC0B0\uD638 \uC815\uC6D0":i<50?"\uC0C1\uC5B4 \uD130\uB110":i<75?"\uACE0\uB300 \uBC14\uB2E4":i<98?"\uBA3C\uBC14\uB2E4":i<117?"\uACE0\uB300 \uBC14\uB2E4":i<145?"\uACE0\uB798 \uD574\uC5ED":"\uC0B0\uD638 \uC815\uC6D0";Pt("zone").textContent!==t&&(Pt("zone").textContent=t,fc());let e=null,n=0,s=Wt.getWorldDirection(Ft()),r=Ft();for(let o of lv){if(!o.o.visible||!jl.has(o.model))continue;r.copy(o.o.position).sub(Wt.position);let a=r.length(),c=s.dot(r.normalize());if(c<.86||a>32)continue;let l=(c-.85)*Math.sqrt(o.length/a)*(o===Hs?1.18:1);l>n&&(n=l,e=o)}le?.specimen&&(e=le.specimen),Hs!==e&&(Hs=e,Pt("nearby").hidden=!Hs,Pt("nearby").textContent=Hs?jl.get(Hs.model)[0]:"")}function Eo(i){cn=Et(Qi(),Zs(),cn*i),Cn=!0,un()}var pc=new Set,li=new Map;function un(){document.body.classList.remove("quiet"),clearTimeout(Pd),!Or&&dc.hidden&&ls.hidden&&(Pd=setTimeout(()=>document.body.classList.add("quiet"),4600))}function Vo(i){Or=i,Pt("pause").setAttribute("aria-label",i?"\uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0"),Pt("pause").title=(i?"\uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0")+" (Space)",Pt("pause").querySelector("path").setAttribute("d",i?"M7 5v14l11-7z":"M8 5v14M16 5v14"),un()}function Ho(i){i&&(le=null),Ws=i,Pt("walk").setAttribute("aria-pressed",i),Pt("walk").querySelector("span").textContent=i?"\uC0B0\uCC45 \uC911\uC9C0":"\uC790\uB3D9 \uC0B0\uCC45",i&&(os=0,es=ns=0,Vo(!1),Ke=Math.atan2(L(Ke),K(Ke)),ci=hi=0,pu=!0),un()}function du(){nv(),Pi(null),cs(!1),cn=1,Ho(!1),re=Ne=os=es=ns=ye=Ke=Jn=ci=hi=0,Cn=!0}Pt("walk").onclick=()=>Ho(!Ws);Pt("pause").onclick=()=>Vo(!Or);Pt("reset").onclick=du;Pt("full").hidden=!document.fullscreenEnabled;Pt("full").hidden||(Pt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.addEventListener("fullscreenchange",()=>{let i=document.fullscreenElement?"\uC804\uCCB4 \uD654\uBA74 \uC885\uB8CC":"\uC804\uCCB4 \uD654\uBA74";Pt("full").setAttribute("aria-label",i),Pt("full").title=i+" (F)",Pt("full").querySelector("path").setAttribute("d",document.fullscreenElement?"M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5":"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5")}));var es=0,ns=0,tc=0,ec=0,pu=!1,Po=null;function Tp(i){le=null,Ws&&Ho(!1),os=Et(-3,3,os+i)}var Xs=Pt("pad");function Ap(i){if(i.pointerId!==Po)return;let t=Xs.getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=t.top+t.height/2-i.clientY,s=se(33,Math.hypot(e,n));tc=e/s,ec=n/s,Pt("knob").style.transform="translate("+33*tc+"px,"+-33*ec+"px)"}Xs.onpointerdown=i=>{Po=i.pointerId,Xs.setPointerCapture(Po),Tp(0),Ap(i)};Xs.onpointermove=Ap;Xs.onlostpointercapture=Xs.onpointercancel=Xs.onpointerup=i=>{Po===i.pointerId&&(tc=ec=0,Po=null,Pt("knob").style.transform="")};function hv(i,t){let e=.026+Ke-re/ot,n=-L(e)*i+K(e)*t,s=-K(e)*i-L(e)*t,r=re/ot,o=ot-(ot-ye)*K(r)+n,a=-(ot-ye)*L(r)+s,c=Math.atan2(-a,ot-o),l=Math.atan2(L(c-r),K(c-r));re+=ot*l,Ke+=l,ci+=l,ye=ot-Math.hypot(o-ot,a),fu(),Cn=!0}Ri.onwheel=i=>{i.preventDefault(),Eo(Ue(Et(-.36,.36,-i.deltaY*(i.deltaMode===1?.044:i.deltaMode===2?.55:.00165))))};function Ld(){let[i,t]=li.values();return se(3,Math.hypot(i.x-t.x,i.y-t.y))}Ri.onpointerdown=i=>{if(i.button===0){if(Ri.setPointerCapture(i.pointerId),li.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),li.size>1)for(let t of li.values())t.moved=!0;un()}};Ri.onpointermove=i=>{let t=li.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y,s=li.size>1?Ld():0;if(Math.hypot(i.clientX-t.x0,i.clientY-t.y0)>5&&(t.moved=!0),t.x=i.clientX,t.y=i.clientY,s)Eo(Ld()/s);else if(t.moved){le=null,pu=!1;let r=1.94/(innerHeight*ji);ci+=e*r,hi=Et(-1.66,1.34,hi+n*r)}};Ri.onlostpointercapture=Ri.onpointercancel=i=>li.delete(i.pointerId);Ri.onpointerup=i=>{let t=li.get(i.pointerId);li.delete(i.pointerId),t&&!t.moved&&Math.hypot(t.x0-i.clientX,t.y0-i.clientY)<6&&(cs(!1),Pi(Sp(i.clientX,i.clientY)))};addEventListener("pointermove",un);for(let i of document.querySelectorAll("button"))i.addEventListener("click",t=>{t.detail&&i.blur()});addEventListener("keydown",i=>{if(i.target.tagName!=="SELECT"&&!(i.altKey||i.ctrlKey||i.metaKey)){if(i.code==="Escape"&&!ls.hidden){Oo(!1),zo.focus();return}i.target.tagName==="INPUT"&&i.code!=="KeyM"||(un(),!(i.code==="Space"&&document.activeElement.tagName==="BUTTON")&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","Space"].includes(i.code)&&i.preventDefault(),!i.repeat&&(pc.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","KeyA","KeyD"].includes(i.code)&&(Tp(0),["ArrowUp","ArrowDown","KeyW","KeyS"].includes(i.code)&&(ns+=["ArrowUp","KeyW"].includes(i.code)?.36:-.36),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&(es+=["ArrowRight","KeyD"].includes(i.code)?.36:-.36)),i.code==="Enter"&&i.target.tagName!=="BUTTON"&&Pi(Sp(innerWidth/2,innerHeight/2)),i.code==="KeyL"&&(ts.selectedIndex=(ts.selectedIndex+1)%3,ts.onchange()),i.code==="KeyM"&&Pt("sound").click(),i.code==="Slash"&&cs(dc.hidden),i.code==="Escape"&&(le=null,Pi(null),cs(!1)),(i.code==="Equal"||i.code==="NumpadAdd")&&Eo(1.22),(i.code==="Minus"||i.code==="NumpadSubtract")&&Eo(1/1.22),i.code==="Digit0"&&Eo(Qi()/cn),i.code==="KeyG"&&Ho(!Ws),i.code==="Space"&&Vo(!Or),i.code==="KeyR"&&du(),i.code==="KeyF"&&document.fullscreenEnabled&&Pt("full").click())))}});addEventListener("keyup",i=>pc.delete(i.code));addEventListener("blur",()=>{pc.clear(),li.clear()});addEventListener("resize",()=>Cn=!0);var Xl=0,wo=0,Gs=1,To=0,Dr=0,ql=6;function uv(i){if(ql>0){ql--;return}if(wo+=Ee(.06,i),++Xl<15||wo<.9)return;let t=wo/Xl,e=Gs;t>.022?(e=se(.55,Gs*(t>.033?.81:.91)),To=0):t<.0178&&Gs<1?++To>=10&&(e=Ee(1,Gs*1.065),To=0):To=0,e!==Gs&&(Gs=e,uu(),ql=3),wo=Xl=0}document.addEventListener("visibilitychange",()=>{Io=performance.now(),Dr=wo=Xl=To=0,ql=6});function Ep(i){let t=Et(0,.1,(i-Io)*.001);Io=i;let e=!Or&&!document.hidden;if(!e)Dr=0;else if(t>0){let h=Ee(.046,t);Dr=Dr?Yt(Dr,h,.28):Ee(h,1/60)}let n=e?Dr:Ee(t,.046);e&&(Ne+=n,Ws&&(re+=n*.68,ye*=Ue(-n*2.1)),uv(t));let s=h=>Number(pc.has(h)),r=ec+s("ArrowUp")+s("KeyW")-s("ArrowDown")-s("KeyS"),o=tc+s("ArrowRight")+s("KeyD")-s("ArrowLeft")-s("KeyA");(r||o)&&(le=null);let c=(s("ShiftLeft")||s("ShiftRight")?3.8:1.97)/se(1,Math.hypot(r,o));if(!Ws){let h=1-Ue(-n*14);ns=Yt(ns,r*c,h),es=Yt(es,o*c,h),Bt(ns)+Bt(es)+Bt(os)>5e-4&&hv(ns*n+os*h,es*n),os*=1-h}cn=Et(Qi(),Zs(),cn),Bt(cn-ji)>1e-5&&(ji=Yt(ji,cn,Hh?1:1-Ue(-n*13)),Wt.zoom=ji,Wt.updateProjectionMatrix(),Cn=!0),Gh.value.distanceToSquared($h)>1e-6&&(Gh.value.lerp($h,Hh?1:1-Ue(-n*5)),Cn=!0),av();let l=Hh?1:1-Ue(-n*(Ws&&pu?2.4:15));(e||Cn||Bt(ci-Ke)+Bt(hi-Jn)>5e-5)&&(Ke+=(ci-Ke)*l,Jn+=(hi-Jn)*l,rv(),Cn=!1),requestAnimationFrame(Ep)}function fv(i){let t=-1/0,e;for(let n of cc){let s=n(i),r=n(i+1.9),o=r.clone().sub(s).normalize(),a=Math.atan2(-s.z,ot-s.x),c=ot*a,l=ot-Math.hypot(s.x-ot,s.z),h=Oe+(Math.floor((c-Oe)/ze)+.5)*ze,u=Wt.aspect<.87?.56:1.14,f=Et(h-u,h+u,c+.82*Math.sign(o.dot(Ft(L(a),0,-K(a))))),d=Et(-.92,1.28,(1.35-Wt.aspect)*2.2-.54),g=ge(f,d,as),x=s.clone().sub(g).normalize(),m=-2.35*Bt(n(i+.12).sub(s).normalize().y)-1.62*Bt(o.y)-Bt(s.y-2.05)-.87*Bt(r.y-2.05)-2.7*Bt(o.dot(x))-.75*Bt(l+5.55);m>t&&(t=m,e={station:f,side:d,route:n,target:s.lerp(r,Et(.08,.36,Wt.aspect*.24))})}return e}var Cp=us.slice(1).filter(i=>i.length>2);function dv(i){let t=i===hn,e=i===_n,n=t?1.42:e?.76:1,s=t?3.35:e?1.86:2.79,r=1/0,o;for(let a of $l)if(a.model===i)for(let c=0;c<=78;c+=2){let l=Ne+c;if(a.hunt&&l<=a.hunt.hit+14*n)continue;let h=l+4.65*n,u=h+vp({burst:s,tempo:n},0),f=a.basePath(u),d=a.basePath(u+.25).sub(a.basePath(u-.25)).normalize(),g=f.clone().addScaledVector(d,a.length*.455),x=ot-Math.hypot(g.x-ot,g.z),m=ot*Math.atan2(-g.z,ot-g.x),p=Oe+(Math.floor((m-Oe)/ze)+.5)*ze,S=ge(Et(p-.95,p+.95,m),Math.sign(x)*1.2,as),M=g.clone().sub(S),_=M.length();M.normalize();let w=Bt(x+(t?11.5:5.25))*.65+Bt(g.y-2.5)+4*Bt(d.y)+5*Bt(d.dot(M))+.035*c;if(!(w>=r)){for(let T of Cp){if(T===a)continue;let E=T.basePath(h).sub(S),C=T.basePath(h+.18).sub(T.basePath(h-.18)).normalize();for(let v of[-.34,0,.34]){let y=E.clone().addScaledVector(C,v*T.length);y.addScaledVector(M,-Et(0,_,y.dot(M))),w+=se(0,1.15+.13*T.length-y.length())*3}}w<r&&(r=w,o={start:l,fish:a})}}return o}function pv(i,t,e){let n=rs(i,i.hit-.41*i.tempo),s=[i.aim,n.point,n.point.clone().addScaledVector(n.forward,-.19*i.fish.length),rs(i,i.hit+.27*i.tempo).point],r=1/0,o=t;for(let a=-32;a<=32;a++){let c=t+.12*a,l=ge(c,e,as),h=Bt(a)*.022;for(let u of s){let f=Ft(),d=0,g=1;for(let p=0;p<11;p++){let S=.5*(d+g);f.lerpVectors(l,u,S);let M=ot-Math.hypot(f.x-ot,f.z);M*M+(f.y-ic)**2>Wh*Wh?g=S:d=S}let x=ot*Math.atan2(-f.z,ot-f.x),m=Bt(x-Oe-ze*Math.round((x-Oe)/ze));h+=se(0,1.18-m)**2*3.3}h<r&&(r=h,o=c)}return o}function mv(i){let t=K_[i];if(!t)return;let e=dv(t);if(!e||(Ne=e.start,bp(Ne),Jl=Ne+30,le=Mp(t,Ne,e.fish),!le))return;let{aim:n}=le,s=ot*Math.atan2(-n.z,ot-n.x),r=le.forward.dot(Ft(L(s/ot),0,-K(s/ot))),o=s+(t===hn?Math.sign(r)*5.85:0),a=Oe+(Math.floor((o-Oe)/ze)+.5)*ze;re=Et(a-.95,a+.95,o),ye=Math.sign(ot-Math.hypot(n.x-ot,n.z))*(Wt.aspect<.87?-.98:t===_n?1.76:1.21),re=pv(le,o,ye),(Wt.aspect>=.87||t===_n)&&(cn=t===Vn?1.17:Zs()),Rp(),Vo(!1),Cn=!0,un()}function Rp(){let i=le,t=(Ne-i.hit)/i.tempo;if(t>2.1){le=null;return}let e=rs(i,Ne),n=i.fish.body;Ne>=n.time&&Ne-n.time<.16&&e.point.add(n.shift);let s=Et(.035,.19,.105*Wt.aspect)*(i.fish.model===hn?.7:1),o=e.point.addScaledVector(e.forward,-s*i.fish.length+.47*(1-It(-2,0,t))).sub(ge(re,ye,as)).normalize(),a=1-It(1.24,2.1,t),c=Math.atan2(-o.x,-o.z)+re/ot-.026-Ke;Ke=ci=Ke+a*Math.atan2(L(c),K(c)),Jn=hi=Yt(Jn,Et(-1.43,1.34,Math.asin(o.y)-.17),a)}var gv=Ft(),Dd=Ft();function xv(){let i=1/0,t=-1/0,e=1/0,n=-1/0;for(let{o:s,length:r}of xp){Dd.set(.5*r,0,0).applyQuaternion(s.quaternion);for(let o=-1;o<=1;o+=2){let a=gv.copy(s.position).addScaledVector(Dd,o).sub(Wt.position),c=Math.atan2(-a.x,-a.z),l=Math.atan2(a.y,Math.hypot(a.x,a.z));i=Ee(i,c),t=se(t,c),e=Ee(e,l),n=se(n,l)}}Ke=ci=(i+t)/2+re/ot-.026,Jn=hi=(e+n)/2-.17}function _v(i){if(i.model===jn)xv();else{let t=i.o.position,e=i.body.shift,n=Ne-le.time;le.offset?n>=0&&n<.16?le.offset.lerp(e,1-Ue(-n*8)):le.offset.copy(e):le.offset=e.clone(),le.time=Ne;let s=t.x-Wt.position.x+le.offset.x-e.x,r=t.y-as+le.offset.y-e.y,o=t.z-Wt.position.z+le.offset.z-e.z;Ke=ci=Math.atan2(-s,-o)+re/ot-.026,Jn=hi=Math.atan2(r,Math.hypot(s,o))-.17}Wt.rotation.set(.17+Jn,-re/ot+.026+Ke,0,"YXZ")}function vv(i){let t={clown:Ys,marlin:Bo,tuna:Ai}[i],e=t===Ys,n=e?0:t===Ai?-.66:.18,s=-1/0;for(let r of us){if(r?.model!==t||e&&r.route!==Ao.clown)continue;let o=r.route(Ne),a=ot*Math.atan2(-o.z,ot-o.x),c=Oe+ze*Math.round((a-Oe)/ze),l=Bt(a-c)+r.length*.91-Bt(o.y-3.12)*.62;l>s&&(s=l,le={specimen:r,lead:n},re=e?Oe+.5*ze:a+n)}ye=e?1.78:Wt.aspect<.92?-.8:t===Ai?1.33:.71,cn=e?Zs():Et(1,Zs(),Wt.aspect*(t===Ai?1.47:1.22)),Cn=!0,un()}function yv(i){if(le=null,cs(!1),Pi(null),cn=1,i==="entry"){du();return}if(Ho(!1),ye=os=es=ns=0,i==="orca"){le={specimen:xp[0]},re=Oe+6.5*ze,ye=Wt.aspect<1.28?1.64:-.48,cn=Qi(),Cn=!0,un();return}if(["clown","marlin","tuna"].includes(i)){vv(i);return}if(i.startsWith("hunt-")){mv(i.slice(5));return}let t;if(i==="ruin")re=6,t=Ft(-10.6,1.86,-7.19),ye=-1.51;else if(i==="bait")re=Oe+5.5*ze,t=ge(31.7,-6.32,3.1),ye=-.45;else if(i==="reefFish")re=Oe+.5*ze,t=ge(8.25,4.19,2.43),ye=.53;else if(i==="white"){let n=fv(Ne);re=n.station,ye=n.side,t=n.target}else{t=Ao[i](Ne);let n=Math.atan2(-t.z,ot-t.x),s=ot-Math.hypot(t.x-ot,t.z);if(re=n*ot,(i==="puff"||i==="mola")&&(ye=1.74*Math.sign(s)),i==="oar"&&(ye=-1.67),["blue","whale","mega","liv"].includes(i)){re=Oe+(Math.floor((re-Oe)/ze)+.5)*ze,ye=(i==="mega"?-.23:.09)+.8*Et(0,1,(1.8-Wt.aspect)*3.2);let o=Ao[i](Ne+.05).sub(t).normalize(),a=Cp.find(d=>d.route===Ao[i]).length;if((i==="mega"||i==="liv")&&(i==="liv"&&(ye=Et(.42,1.74,.55+4*(1.86-Wt.aspect))),Wt.aspect<1.2)){let d=t.clone().addScaledVector(o,a*.405),g=ot*Math.atan2(-d.z,ot-d.x);re=Oe+(Math.floor((g-Oe)/ze)+.5)*ze}let c=ge(re,ye,as),l=t.clone().addScaledVector(o,a*.5).distanceTo(c),h=t.clone().addScaledVector(o,-a*.5).distanceTo(c),u=.5*(h-l)/(l+h),f=Et(0,1,(1.55-Wt.aspect)*1.1);t.addScaledVector(o,Yt(u+(i==="mega"?.042:0),.389,f)*a)}["hammer","tip","ray"].includes(i)&&(ye=Et(-1.41,1.41,s*.6),Bt(s)<2.5&&(re-=1.76)),i==="mola"&&(ye=-.83),i==="turtle"&&(ye=Math.sign(s)*1.72,re-=1.09),i==="hammer"&&(re-=1.23),i==="tip"&&(ye=Et(-1.74,1.74,s*.79));let r=Math.round((re-Oe)/ze)*ze+Oe-re;Bt(r)<.61&&(re-=Math.sign(r||1)*(.61-Bt(r)))}fu();let e=t.clone().sub(ge(re,ye,as));Ke=ci=Math.atan2(-e.x,-e.z)+re/ot-.026,Jn=hi=Et(-1.43,1.34,Math.asin(e.y/e.length())-.17),Cn=!0,un()}Pt("stops").onchange=i=>{let t=i.target.value;t&&yv(t),i.target.selectedIndex=0,i.target.blur()};Vo(Or);uu();Promise.all([N_,En.compileAsync(Ii,Wt),En.compileAsync(Kh,zd)]).then(([i])=>{for(let t of i)En.initTexture(t);Io=performance.now(),Ep(Io),Pt("loading").hidden=!0,un()}).catch(i=>{Pt("loading").hidden=!0,Pt("fail").textContent="\uC7A5\uBA74\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.",Pt("fail").hidden=!1,console.error(i)});})();
